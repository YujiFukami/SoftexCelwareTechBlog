using System;
using System.Runtime.InteropServices;
using VBIDE = Microsoft.Vbe.Interop;

public static class VbeJump
{
    // projectName の moduleName の startLine 行目を、VBE の画面上端に表示する
    public static bool JumpTo(VBIDE.VBE vbe, string projectName, string moduleName, int startLine)
    {
        foreach (VBIDE.VBProject project in vbe.VBProjects)
        {
            if (project.Name != projectName) continue;

            // パスワードで保護されたプロジェクトは中を読めないのでスキップする
            if (project.Protection == VBIDE.vbext_ProjectProtection.vbext_pp_locked) return false;

            VBIDE.VBComponent comp;
            try { comp = project.VBComponents.Item(moduleName); }
            catch (Exception) { return false; } // そのモジュールがない（IndexOutOfRangeException になる）

            var code = comp.CodeModule;
            if (startLine < 1 || startLine > code.CountOfLines) return false;
            var pane = code.CodePane;

            // 1. VBE本体を表示し、対象のコード画面を前に出す
            vbe.MainWindow.Visible = true;
            pane.Show();

            // 2. 範囲選択せず、開始行の1列目へカーソルだけを置く
            pane.SetSelection(startLine, 1, startLine, 1);

            // 3. 開始行を画面の一番上にする
            try { pane.TopLine = startLine; }
            catch (COMException) { } // 設定できない状態なら、カーソル位置だけで済ませる

            return true;
        }
        return false;
    }
}
