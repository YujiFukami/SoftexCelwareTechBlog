import type { Metadata } from "next";
import { KaisoCode, KaisoGuidePage, KaisoNote, KaisoSection } from "@/components/KaisoToolNav";

export const metadata: Metadata = {
  title: "階層化フォームのコマンド欄（VBAを文字で調べる）",
  description:
    "階層化フォームの「コマンド」タブで、find・grep・callers などのコマンドを打ってVBAのコードを調べる方法を解説します。VBAのイミディエイトから同じコマンドを呼ぶ方法も紹介します。",
};

const commands = [
  { name: "find <名前>", summary: "名前で探す（プロシージャ・宣言・モジュール）", example: "find Init / find Sleep* / find *Click -proc" },
  { name: "grep <文字列>", summary: "コードの中身を探す（行番号つき）", example: "grep MsgBox / grep Sheet1 -word / grep Debug.Print -all" },
  { name: "callers <プロシージャ名>", summary: "そのプロシージャを呼んでいる所（呼び出し元）", example: "callers Main / callers Module1.Init" },
  { name: "callees <プロシージャ名>", summary: "そのプロシージャが呼んでいる所と、使っている宣言", example: "callees Main" },
  { name: "usedby <宣言名>", summary: "変数・定数・型・API などを使っている所", example: "usedby gCount / usedby Sleep" },
  { name: "unused", summary: "どこからも使われていないプロシージャ・宣言（不要なコードの候補）", example: "unused / unused -all" },
  { name: "stats [モジュール名]", summary: "行数・プロシージャ数などの集計", example: "stats / stats Module1" },
  { name: "help [コマンド名]", summary: "コマンドの一覧と使い方", example: "help / help callers" },
  { name: "clear", summary: "出力欄を消す", example: "clear" },
];

export default function KaisoCommandPage() {
  return (
    <KaisoGuidePage
      eyebrow="Command"
      title="コマンド欄でVBAを調べる"
      lead={
        <p>
          階層化フォームの「コマンド」タブでは、短いコマンドを打ってVBAのコードを調べられます。
          「この関数はどこから呼ばれている？」「使っていないコードはどれ？」といった確認を、画面を行き来せずに一行で行えます。
        </p>
      }
    >
      <KaisoSection title="使い始め方">
        <ol className="list-decimal space-y-2 pl-5">
          <li>リボンの「階層化フォーム」タブ →「フォームを開く」で階層化フォームを開き、解析します。</li>
          <li>フォームの「コマンド」タブを開きます。</li>
          <li>入力欄にコマンドを打って Enter を押します。結果は下の出力欄に出ます。</li>
          <li>結果の行をダブルクリックすると、VBE のその場所が開きます。</li>
        </ol>
        <p>
          入力欄で F1 を押すか「help」と打つと、コマンドの一覧と使い方が出ます。
        </p>
      </KaisoSection>

      <KaisoSection title="コマンドの一覧">
        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-2 font-medium">コマンド</th>
                <th className="px-4 py-2 font-medium">できること</th>
                <th className="px-4 py-2 font-medium">例</th>
              </tr>
            </thead>
            <tbody>
              {commands.map((c) => (
                <tr key={c.name} className="border-t border-gray-100">
                  <td className="whitespace-nowrap px-4 py-2 font-mono text-gray-900">{c.name}</td>
                  <td className="px-4 py-2 text-gray-700">{c.summary}</td>
                  <td className="px-4 py-2 font-mono text-xs text-gray-600">{c.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="list-disc space-y-1 pl-5 text-sm">
          <li>大文字・小文字は区別しません（grep に -case を付けると区別します）。</li>
          <li>名前には * と ? が使えます。記号や空白を含む文字列は "..." で囲みます。</li>
          <li>-all を付けると、開いているすべてのプロジェクトが対象になります。</li>
        </ul>
      </KaisoSection>

      <KaisoSection title="unused の結果の見方">
        <ul className="list-disc space-y-2 pl-5">
          <li>Private のもの：ほぼ確実に使われていません。</li>
          <li>Public のもの：ボタンへの登録、マクロの実行、ほかのブックから使われていることがあるので、消す前に確かめてください。</li>
          <li>イベント（Workbook_Open、CommandButton1_Click など）と、クラス・フォームの Public のメンバーは対象から外しています。</li>
        </ul>
      </KaisoSection>

      <KaisoSection title="VBAのイミディエイトから呼ぶ">
        <p>
          同じコマンドは、VBA からも呼べます。イミディエイトウィンドウに次のように打つと、結果が文字で返ります。
        </p>
        <KaisoCode>{`? Application.COMAddIns("IkiKaiso").Object.Run("callers Main")
? Application.COMAddIns("IkiKaiso").Object.Help("grep")`}</KaisoCode>
        <KaisoNote title="もっと詳しく">
          VBA からの呼び出し全般は「VBA連携」のページにまとめています。
        </KaisoNote>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
