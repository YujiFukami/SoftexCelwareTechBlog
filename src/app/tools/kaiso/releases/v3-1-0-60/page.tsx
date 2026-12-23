import type { Metadata } from "next";
import Link from "next/link";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection, KaisoVideo } from "@/components/KaisoToolNav";
import { FeatureEditionBadges } from "@/components/KaisoEditionBadges";

const downloadUrl = "https://yujifukami.github.io/IKI-Kaiso-VSTO/";

export const metadata: Metadata = {
  title: "階層化フォーム v3.1.0.60 更新内容",
  description:
    "階層化フォーム v3.1.0.60 の更新内容です。選んだセルを決めた色で塗る「セルの色」と、Excel から Web ページ・フォルダ・ファイルをすぐ開ける「ブックマーク」を追加し、リボンのタブの名前を「階層化」に短くしました。",
};

const newFeatures = [
  {
    label: "セルの色",
    href: "/tools/kaiso/features/cell-color",
    text: "選んだセルを、登録した色（入力・計算式・外部参照など）でワンクリックで塗る。直前の塗りを 10 回まで戻せる。色は自由に登録でき、リボンの四角もその色になる",
  },
  {
    label: "ブックマーク",
    href: "/tools/kaiso/features/bookmark",
    text: "数式バーの下に Chrome のようなブックマークバーを出し、Web ページ・フォルダ・Excel ファイルをすぐ開く。フォルダにまとめ、ドラッグで並べ替え、名前で探せる。Ctrl+Shift+B で出る",
  },
];

export default function KaisoReleaseV31060Page() {
  return (
    <KaisoGuidePage
      eyebrow="Release Notes"
      title="階層化フォーム v3.1.0.60 更新内容"
      lead={
        <>
          <p>
            v3.1.0.60 では、セルの色の使い分けをすぐ塗れる「セルの色」と、よく使うページやファイルを Excel からすぐ開ける「ブックマーク」を追加しました。リボンのタブの名前も、短く「階層化」にしました。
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
      <KaisoSection title="新しい機能">
        <div className="grid gap-3 md:grid-cols-2">
          {newFeatures.map((f) => (
            <Link key={f.href} href={f.href} className="rounded-lg border border-gray-200 bg-white p-4 hover:border-blue-300 hover:bg-blue-50">
              <p className="mb-1 flex flex-wrap items-center gap-2 font-bold text-blue-700">{f.label}<FeatureEditionBadges href={f.href} /></p>
              <p className="text-sm leading-6 text-gray-700">{f.text}</p>
            </Link>
          ))}
        </div>
        <KaisoVideo src="/tools/kaiso/videos/cell-color.mp4" poster="/tools/kaiso/images/cell-color-movie-poster.png" caption="セルの色：セルを選んで［入力］を押すと黄色に塗られ、［戻す］で元に戻ります（見本のデータ）。" />
        <KaisoImage src="/tools/kaiso/images/cell-color-result.png" alt="見積の表を入力・外部参照・計算式の色で塗り分けた例" caption="セルの色の塗り分けの例。" />
        <KaisoVideo src="/tools/kaiso/videos/bookmark.mp4" poster="/tools/kaiso/images/bookmark-movie-poster.png" caption="ブックマーク：Ctrl+Shift+B でバーを出し、フォルダから見積のブックを開きます（見本のデータ）。" />
        <KaisoImage src="/tools/kaiso/images/bookmark-bar.png" alt="数式バーの下に出たブックマークバー" caption="数式バーのすぐ下に出るブックマークのバー。" />
      </KaisoSection>

      <KaisoSection title="タブの名前を短くしました" edition="#shared">
        <p>リボンのタブの名前を「階層化フォーム」から「階層化」にしました。ほかのタブの場所を取りすぎないようにするためです。中のボタンは変わりません。</p>
        <KaisoImage src="/tools/kaiso/images/cell-color-ribbon.png" alt="リボンの「階層化」タブ。セルの色のグループが見える" caption="「階層化」タブ。「便利な道具」の隣に「セルの色」が増えました。" />
      </KaisoSection>

      <KaisoSection title="リボンの場所" edition="#shared">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>セルの色</strong>：「階層化」タブの「セルの色」グループ（「便利な道具」の隣）</li>
          <li><strong>ブックマーク</strong>：「階層化」タブの「便利な道具」グループ</li>
        </ul>
        <p>どちらも、コマンド呼び出し（Ctrl+Shift+P）からも使えます（セルの色は in・calc・ref・back・color、ブックマークは bm や登録した名前）。</p>
      </KaisoSection>

      <KaisoSection title="更新のしかた" edition="/tools/kaiso/install">
        <p>
          Excel を起動すると自動で新しい版を確かめます。すぐ更新したいときは、リボンの「階層化」タブの「更新確認」を押してください。更新の後は Excel を開き直します。
        </p>
        <KaisoNote title="以前の更新情報">
          <Link href="/tools/kaiso/releases/v3-1-0-59" className="text-blue-700 hover:underline">v3.1.0.59 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-58" className="text-blue-700 hover:underline">v3.1.0.58 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-54" className="text-blue-700 hover:underline">v3.1.0.54 更新内容</Link>
        </KaisoNote>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
