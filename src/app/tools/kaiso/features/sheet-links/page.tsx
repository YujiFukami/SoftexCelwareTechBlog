import type { Metadata } from "next";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection, KaisoSteps } from "@/components/KaisoToolNav";

export const metadata: Metadata = {
  title: "シートのつながり（どのシートの数式がどのシートを使うか）",
  description:
    "階層化フォームの「シートのつながり」の使い方です。ブックのシートを箱で並べ、どのシートの数式がどのシートを使っているかを矢印で見せます。名前定義・テーブル・別のブックを通した参照も数え、矢印から数式のセルへ移れます。",
};

export default function KaisoSheetLinksPage() {
  return (
    <KaisoGuidePage
      eyebrow="Sheet links"
      title="シートのつながり"
      lead={
        <p>
          「このシートを消しても大丈夫？」「集計シートはどこからデータを持ってきている？」を確かめたいときに使います。
          ブックのシートを箱で並べ、<strong>どのシートの数式が、どのシートを使っているか</strong>を矢印で見せます。
        </p>
      }
    >
      <KaisoSection title="出し方">
        <ul className="list-disc space-y-2 pl-5">
          <li>リボンの「階層化」タブ →「シートを見る」→［シートのつながり］</li>
          <li>
            <a href="/tools/kaiso/features/command-launcher" className="text-blue-700 hover:underline">コマンド呼び出し</a>で tsuna と打つ
          </li>
        </ul>
        <p>別の窓で開きます。Excel の作業はそのまま続けられます。</p>
      </KaisoSection>

      <KaisoSection id="view" title="図の見方">
        <KaisoImage
          src="/tools/kaiso/images/sheetlinks-all.png"
          alt="シートのつながりの窓。集計・単価・入力・報告・予備・メモの箱と矢印、別のブックの箱"
          caption="見本のブック。単価と入力のデータを集計が使い、集計を報告が使っています。"
        />
        <ul className="list-disc space-y-2 pl-5">
          <li>矢印は、<strong>使われるシートから、数式のあるシートへ</strong>向かいます。</li>
          <li>矢印の太さは、その数式のセルの数です。箱の「数式 N」は、そのシートにある数式の数です。</li>
          <li>箱は、シートのタブに付けた色で塗ります（文字は色の明るさで白か黒）。色を付けていないシートは薄い緑です。</li>
          <li>名前定義（5 段まで）・テーブル・3D 参照を通した参照も数えます。</li>
          <li>別のブックを使う数式は、灰色の点線でブック名の箱へつなぎます。</li>
          <li>隠したシートは、名前が斜めの字になります。ほかのシートとつながっていないシートは、下にまとめて出ます。</li>
        </ul>
      </KaisoSection>

      <KaisoSection id="use" title="使い方">
        <KaisoImage
          src="/tools/kaiso/images/sheetlinks-highlight.png"
          alt="集計の箱を選んだところ。入ってくる矢印が赤、出ていく矢印が青で光り、右に一覧"
          caption="箱をクリックすると、入ってくる矢印が赤、出ていく矢印が青で光り、右に一覧が出ます。"
        />
        <KaisoImage
          src="/tools/kaiso/images/sheetlinks-edge.png"
          alt="単価から集計への矢印を選んだところ。右に、その数式のセルと数式の一覧"
          caption="矢印をクリックすると、その数式のセルが右に並びます。行をクリックすると、そのセルへ移ります。"
        />
        <KaisoSteps
          steps={[
            <>箱をクリックすると、そのシートの出入りの矢印が光り、右に「数式 N 個（形 N 種類）」の一覧が出ます。</>,
            <>矢印か一覧の行をクリックすると、その数式のセルが並びます。</>,
            <>セルの行をクリックすると、Excel でそのセルへ移ります。箱をダブルクリックすると、そのシートへ移ります（隠したシートへは移りません）。</>,
          ]}
        />
      </KaisoSection>

      <KaisoSection id="detail" title="こんなときは">
        <ul className="list-disc space-y-2 pl-5">
          <li>箱はドラッグで動かせます。置いた場所はブックごとに覚えます（%LOCALAPPDATA%\Kaiso\sheet_map_layout.txt）。［自動で再配置］で並べ直せます。</li>
          <li>数式を変えたあとは［読み直す］を押してください。</li>
          <li>Ctrl+ホイールで拡大・縮小、［全体を表示］で全部が見える大きさに戻ります。</li>
          <li>Esc で光らせたのを消します。何も光っていないときは窓を閉じます。</li>
        </ul>
        <KaisoNote title="大きなブック">
          数式は 10 万個まで読みます。とても大きなブックでは、読み終わるまで少し時間がかかります。
        </KaisoNote>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
