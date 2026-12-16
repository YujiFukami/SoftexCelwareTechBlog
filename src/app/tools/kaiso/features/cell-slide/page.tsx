import type { Metadata } from "next";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection, KaisoSteps, KaisoVideo } from "@/components/KaisoToolNav";

export const metadata: Metadata = {
  title: "範囲ずらし（選んだ範囲を形のまま上下左右へ）",
  description:
    "階層化フォームの「セル操作」の使い方です。選んでいるセル範囲を、形と大きさのまま上下左右へ 1 つずらして選び直します。ショートカットキー（Ctrl+Shift+Alt+矢印）でも動きます。",
};

export default function KaisoCellSlidePage() {
  return (
    <KaisoGuidePage
      eyebrow="Cell slide"
      title="範囲ずらし"
      lead={
        <p>
          A1:D1 を選んでいるときに「1 つ下の A2:D2 を選びたい」と思っても、Excel の矢印キーでは選択が 1 つのセルに戻ってしまいます。
          「範囲ずらし」を使うと、選んでいる範囲を<strong>形も大きさもそのまま</strong>、上下左右へ 1 つずらして選び直せます。
          動くのは選択だけで、セルの中身は変わりません。
        </p>
      }
    >
      <KaisoSection title="出し方">
        <KaisoImage
          src="/tools/kaiso/images/cellslide-ribbon.png"
          alt="リボンの「階層化」タブの「セル操作」グループ。上下左右の矢印と［キー］のボタン"
          caption="「階層化」タブの「セル操作」に、上下左右の矢印があります。"
        />
        <ul className="list-disc space-y-2 pl-5">
          <li>リボンの「階層化」タブ →「セル操作」→ 矢印のボタン（↑ ↓ ← →）</li>
          <li>
            ショートカットキー <strong>Ctrl+Shift+Alt+矢印キー</strong>（押し続けると、続けて動きます）
          </li>
          <li>
            <a href="/tools/kaiso/features/command-launcher" className="text-blue-700 hover:underline">コマンド呼び出し</a>で up・down・left・right（または「下へ」など）と打つ
          </li>
        </ul>
      </KaisoSection>

      <KaisoSection id="use" title="使い方">
        <KaisoSteps
          steps={[
            <>ずらしたい範囲を選びます（例：A2:E2 の 1 行）。</>,
            <>［↓］を押すか、Ctrl+Shift+Alt+↓ を押します。</>,
            <>同じ形のまま、1 つ下の A3:E3 が選ばれます。続けて押すと、さらに下へ進みます。</>,
          ]}
        />
        <KaisoImage
          src="/tools/kaiso/images/cellslide-down.png"
          alt="A2:E2 を選んで［↓］を押すと、A3:E3 が選ばれる"
          caption="横 1 行の範囲を下へずらしたところ（見本のデータ）。"
        />
        <KaisoImage
          src="/tools/kaiso/images/cellslide-right.png"
          alt="C2:C9 を選んで［→］を押すと、D2:D9 が選ばれる"
          caption="縦 1 列の範囲を右へずらしたところ。"
        />
        <KaisoVideo
          src="/tools/kaiso/videos/cellslide-slide.mp4"
          poster="/tools/kaiso/images/cellslide-movie-poster.png"
          caption="1 行の範囲を下へ 3 回、1 列の範囲を右へ 2 回ずらしています。"
        />
      </KaisoSection>

      <KaisoSection id="detail" title="こんなときは">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>シートの端</strong>（1 行目より上、A 列より左など）へは動きません。何も出さずに、そのままです。
          </li>
          <li>
            <strong>Ctrl を押しながら飛び飛びに選んだ範囲</strong>は、全部まとめて同じだけずれます。1 つでも端からはみ出すときは動きません。
          </li>
          <li>
            <strong>白いセル（アクティブセル）</strong>は、範囲の中の同じ位置に付いていきます。
          </li>
          <li>
            ずらした先が画面の外なら、見える所まで<strong>スクロール</strong>します。
          </li>
          <li>
            <strong>隠した行・列</strong>は飛ばします（Excel の矢印キーと同じです）。
          </li>
          <li>
            <strong>結合セル</strong>にかかると、Excel が選択を広げることがあります。そのまま続けてずらすと、元の形に戻ります。
          </li>
          <li>図形やグラフを選んでいるとき、保護されたシートで選べない所へ動くときは、何もしません。</li>
          <li>セルの中身・書式は変わりません。Ctrl+Z（元に戻す）の履歴もそのまま残ります。</li>
        </ul>
      </KaisoSection>

      <KaisoSection id="key" title="ショートカットキーを変える">
        <KaisoImage
          src="/tools/kaiso/images/cellslide-key.png"
          alt="範囲ずらしのキーを変える画面。今のキーと、新しいキーを押す欄"
          caption="「セル操作」の［キー］で開きます。"
        />
        <KaisoSteps
          steps={[
            <>「セル操作」の［キー］を押します。</>,
            <>「新しいキー」の欄で、使いたいキーを押します。矢印キーを 1 つ、Ctrl・Alt・Shift と一緒に押してください。</>,
            <>［保存］を押します。上下左右の 4 つ全部が、同じ組み合わせになります。</>,
          ]}
        />
        <KaisoNote title="使えない組み合わせ">
          Shift+矢印・Ctrl+矢印・Ctrl+Shift+矢印・Alt+Shift+矢印は、Excel が元から使っているので選べません。
          Alt+矢印（Alt+↓ でリストを開けなくなる）と Ctrl+Alt+矢印（PC によっては画面が回る）は、選べますが注意の文が出ます。
          ［元に戻す］で Ctrl+Shift+Alt+矢印 に戻せます。
        </KaisoNote>
        <p className="text-sm text-gray-600">キーの設定は %LOCALAPPDATA%\Kaiso\cell_slide.json に保存されます。</p>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
