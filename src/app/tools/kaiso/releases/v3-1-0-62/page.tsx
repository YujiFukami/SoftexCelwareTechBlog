import type { Metadata } from "next";
import Link from "next/link";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection, KaisoVideo } from "@/components/KaisoToolNav";

const downloadUrl = "https://yujifukami.github.io/IKI-Kaiso-VSTO/";

export const metadata: Metadata = {
  title: "階層化フォーム v3.1.0.62 更新内容",
  description:
    "階層化フォーム v3.1.0.62 の更新内容です。選んでいるセル範囲を、形のまま上下左右へ 1 つずらして選び直せる「範囲ずらし」を追加しました。Ctrl+Shift+Alt+矢印でも動きます。",
};

export default function KaisoReleaseV31062Page() {
  return (
    <KaisoGuidePage
      eyebrow="Release Notes"
      title="階層化フォーム v3.1.0.62 更新内容"
      lead={
        <>
          <p>
            v3.1.0.62 では、リボンに新しいグループ「セル操作」を作り、選んでいる範囲を形のまま上下左右へ 1 つずらして選び直せる「範囲ずらし」を追加しました。
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              配布ページを開く
            </a>
          </div>
        </>
      }
    >
      <KaisoSection title="新しい機能：範囲ずらし" edition="/tools/kaiso/features/cell-slide">
        <Link href="/tools/kaiso/features/cell-slide" className="block rounded-lg border border-gray-200 bg-white p-4 hover:border-blue-300 hover:bg-blue-50">
          <p className="mb-1 font-bold text-blue-700">範囲ずらし</p>
          <p className="text-sm leading-6 text-gray-700">
            A1:D1 を選んで［↓］を押すと A2:D2 が選ばれる、というように、範囲の形と大きさはそのままで 1 つずらします。動くのは選択だけで、セルの中身は変わりません。
          </p>
        </Link>
        <KaisoImage src="/tools/kaiso/images/cellslide-down.png" alt="A2:E2 を選んで［↓］を押すと A3:E3 が選ばれる" caption="横 1 行の範囲を下へずらしたところ（見本のデータ）。" />
        <KaisoVideo src="/tools/kaiso/videos/cellslide-slide.mp4" poster="/tools/kaiso/images/cellslide-movie-poster.png" caption="1 行の範囲を下へ、1 列の範囲を右へずらしています。" />
        <p>
          リボンの「階層化」タブ →「セル操作」の矢印で動きます。ショートカットキー Ctrl+Shift+Alt+矢印でも動き、押し続けると続けて進みます（キーは［キー］で変えられます）。
          コマンド呼び出し（Ctrl+Shift+P）で up・down・left・right と打っても動きます。
        </p>
      </KaisoSection>

      <KaisoSection title="配布ページ：PowerShell の 1 行で入れる・外す" edition="/tools/kaiso/install">
        <p>
          <a href={downloadUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">配布ページ</a>に、PowerShell に 1 行貼るだけでインストール・アンインストールできる方法を足しました。これまでのファイルをダウンロードする方法も、そのまま使えます。
        </p>
      </KaisoSection>

      <KaisoSection title="更新のしかた" edition="/tools/kaiso/install">
        <p>
          Excel を起動すると自動で新しい版を確かめます。すぐ更新したいときは、リボンの「階層化」タブの「更新確認」を押してください。更新の後は Excel を開き直します。
        </p>
        <KaisoNote title="以前の更新情報">
          <Link href="/tools/kaiso/releases/v3-1-0-61" className="text-blue-700 hover:underline">v3.1.0.61 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-60" className="text-blue-700 hover:underline">v3.1.0.60 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-59" className="text-blue-700 hover:underline">v3.1.0.59 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-58" className="text-blue-700 hover:underline">v3.1.0.58 更新内容</Link>
        </KaisoNote>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
