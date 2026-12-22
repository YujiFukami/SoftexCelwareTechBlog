// SymbolTable / Resolver / ReferenceGraph の最小サンプル
// .NET 10 以降なら、このファイルだけを保存して `dotnet run Program.cs` で動きます。
// VBA のコードは、説明用の架空のものです。
using System.Text.RegularExpressions;

var project = new VbProject();

var module1 = new VbModule("Module1");
module1.Declarations.Add(new VbDeclaration("TAX_RATE", isPrivate: true));
module1.Procedures.Add(new VbProcedure("Main", isPrivate: false,
    "total = CalcTotal(100)\n" +
    "ShowResult total ' CalcTax はここでは呼ばない"));
module1.Procedures.Add(new VbProcedure("CalcTotal", isPrivate: false,
    "CalcTotal = price + CalcTax(price)"));
module1.Procedures.Add(new VbProcedure("CalcTax", isPrivate: true,
    "CalcTax = price * TAX_RATE"));
project.Modules.Add(module1);

var module2 = new VbModule("Module2");
module2.Procedures.Add(new VbProcedure("ShowResult", isPrivate: false,
    "MsgBox \"CalcTax: \" & value"));
module2.Procedures.Add(new VbProcedure("OldReport", isPrivate: false,
    "CalcTax 100"));   // Module1 の Private な CalcTax は見えないので、参照にならない
project.Modules.Add(module2);

var graph = Resolver.ResolveAll(project);

foreach (var p in project.Modules.SelectMany(m => m.Procedures))
{
    var calls = string.Join(", ", graph.GetCalls(p).Select(x => x.Name));
    var calledBy = string.Join(", ", graph.GetCalledBy(p).Select(x => x.Name));
    var uses = string.Join(", ", graph.GetDeclarationsUsedBy(p).Select(x => x.Name));
    Console.WriteLine($"{p.Name,-10} 呼ぶ先: [{calls}]  呼び元: [{calledBy}]  使う宣言: [{uses}]");
}

var reach = Analysis.ComputeTransitiveCalls(module1.Procedures[0], graph);
Console.WriteLine("Main からたどれる手続き: " + string.Join(", ", reach.Select(x => x.Name)));

// ---- データの形 ----
public sealed class VbProject { public List<VbModule> Modules { get; } = new(); }
public sealed class VbModule(string name)
{
    public string Name { get; } = name;
    public List<VbProcedure> Procedures { get; } = new();
    public List<VbDeclaration> Declarations { get; } = new();
}
// 辞書のキーにするので、record ではなく class にする（同じ名前・本文でも別物として扱うため）
public sealed class VbProcedure(string name, bool isPrivate, string body)
{
    public string Name { get; } = name;
    public bool IsPrivate { get; } = isPrivate;
    public string Body { get; } = body;
}
public sealed class VbDeclaration(string name, bool isPrivate)
{
    public string Name { get; } = name;
    public bool IsPrivate { get; } = isPrivate;
}

public abstract record Symbol(string Name, VbModule Module, bool IsPrivate);
public sealed record ProcedureSymbol(VbProcedure Procedure, VbModule Module)
    : Symbol(Procedure.Name, Module, Procedure.IsPrivate);
public sealed record DeclarationSymbol(VbDeclaration Declaration, VbModule Module)
    : Symbol(Declaration.Name, Module, Declaration.IsPrivate);

// ---- SymbolTable：名前 → 候補シンボル ----
public sealed class SymbolTable
{
    private readonly Dictionary<string, List<Symbol>> _byName =
        new(StringComparer.OrdinalIgnoreCase);   // VBA は大文字小文字を区別しない

    public static SymbolTable Build(VbProject project)
    {
        var table = new SymbolTable();
        foreach (var module in project.Modules)
        {
            foreach (var p in module.Procedures)
                table.Add(new ProcedureSymbol(p, module));

            foreach (var d in module.Declarations)
                table.Add(new DeclarationSymbol(d, module));
        }
        return table;
    }

    private void Add(Symbol symbol)
    {
        if (!_byName.TryGetValue(symbol.Name, out var list))
            _byName[symbol.Name] = list = new List<Symbol>();
        list.Add(symbol);
    }

    public IEnumerable<Symbol> Lookup(string name)
        => _byName.TryGetValue(name, out var list)
            ? list
            : Enumerable.Empty<Symbol>();
}

// ---- Resolver：本文の名前 → どのシンボルか ----
public static class Resolver
{
    public static ReferenceGraph ResolveAll(VbProject project)
    {
        var table = SymbolTable.Build(project);
        var graph = new ReferenceGraph();

        foreach (var module in project.Modules)
        {
            foreach (var proc in module.Procedures)
            {
                foreach (var name in ScanIdentifierNames(proc.Body))
                {
                    foreach (var symbol in table.Lookup(name))
                    {
                        if (!IsAccessibleFrom(symbol, module)) continue;
                        if (symbol is ProcedureSymbol ps && ps.Procedure == proc) continue;

                        if (symbol is ProcedureSymbol call)
                            graph.AddCall(proc, call.Procedure);
                        else if (symbol is DeclarationSymbol decl)
                            graph.AddDeclarationUse(proc, decl.Declaration);
                    }
                }
            }
        }

        return graph;
    }

    // Private は同じモジュールの中からだけ見える
    private static bool IsAccessibleFrom(Symbol symbol, VbModule from)
        => !symbol.IsPrivate || symbol.Module == from;

    // 簡易版の字句解析：文字列とコメントを飛ばし、単語（識別子）だけを取り出す
    private static IEnumerable<string> ScanIdentifierNames(string body)
    {
        foreach (var line in body.Split('\n'))
        {
            var code = Regex.Replace(line, "\"[^\"]*\"", " ");   // 文字列リテラルを消す
            var quote = code.IndexOf('\'');
            if (quote >= 0) code = code[..quote];               // ' 以降はコメント
            foreach (Match m in Regex.Matches(code, @"[A-Za-z_][A-Za-z0-9_]*"))
                yield return m.Value;
        }
    }
}

// ---- ReferenceGraph：参照関係を両方向に持つ ----
public sealed class ReferenceGraph
{
    private readonly Dictionary<VbProcedure, HashSet<VbProcedure>> _calls = new();
    private readonly Dictionary<VbProcedure, HashSet<VbProcedure>> _calledBy = new();
    private readonly Dictionary<VbProcedure, HashSet<VbDeclaration>> _declarationsUsedBy = new();
    private readonly Dictionary<VbDeclaration, HashSet<VbProcedure>> _usedBy = new();

    public void AddCall(VbProcedure caller, VbProcedure callee)
    {
        AddTo(_calls, caller, callee);
        AddTo(_calledBy, callee, caller);
    }

    public void AddDeclarationUse(VbProcedure user, VbDeclaration declaration)
    {
        AddTo(_declarationsUsedBy, user, declaration);
        AddTo(_usedBy, declaration, user);
    }

    public IEnumerable<VbProcedure> GetCalls(VbProcedure p)
        => _calls.TryGetValue(p, out var set) ? set : Enumerable.Empty<VbProcedure>();

    public IEnumerable<VbProcedure> GetCalledBy(VbProcedure p)
        => _calledBy.TryGetValue(p, out var set) ? set : Enumerable.Empty<VbProcedure>();

    public IEnumerable<VbDeclaration> GetDeclarationsUsedBy(VbProcedure p)
        => _declarationsUsedBy.TryGetValue(p, out var set) ? set : Enumerable.Empty<VbDeclaration>();

    public IEnumerable<VbProcedure> GetUsedBy(VbDeclaration d)
        => _usedBy.TryGetValue(d, out var set) ? set : Enumerable.Empty<VbProcedure>();

    private static void AddTo<TKey, TValue>(
        Dictionary<TKey, HashSet<TValue>> map, TKey key, TValue value) where TKey : notnull
    {
        if (!map.TryGetValue(key, out var set))
            map[key] = set = new HashSet<TValue>();
        set.Add(value);
    }
}

// ---- 影響範囲：呼ぶ先を幅優先でたどる ----
public static class Analysis
{
    public static HashSet<VbProcedure> ComputeTransitiveCalls(
        VbProcedure root,
        ReferenceGraph graph)
    {
        var visited = new HashSet<VbProcedure> { root };
        var queue = new Queue<VbProcedure>();
        queue.Enqueue(root);

        while (queue.Count > 0)
        {
            var current = queue.Dequeue();
            foreach (var next in graph.GetCalls(current))
            {
                if (visited.Add(next))
                    queue.Enqueue(next);
            }
        }

        return visited;
    }
}
