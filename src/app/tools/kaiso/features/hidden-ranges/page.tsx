import type { Metadata } from "next";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection, KaisoSteps } from "@/components/KaisoToolNav";

export const metadata: Metadata = {
  title: "隠した行・列（隠れている所を三角で見せる）",
  description:
    "階層化フォームの「隠した行・列」の使い方です。手で隠した行・列の境目の見出しに青い三角を出し、押すと隠れた所を表示します。表示した所はオレンジの三角で、また隠せます。",
};

export default function KaisoHiddenRangesPage() {
  return (
    <KaisoGuidePage
      eyebrow="Hidden rows and columns"
      title="隠した行・列"
      lead={
        <p>
          人から受け取ったブックで、列の記号が B の次に E になっている…そんな隠れた行・列は見落としがちです。
          ［隠した行・列］を押すと、<strong>隠れている所の見出しに青い三角</strong>が出ます。三角を押すと、隠れた所が出てきます。
        </p>
      }
    >
      <KaisoSection title="出し方">
        <ul className="list-disc space-y-2 pl-5">
          <li>リボンの「階層化」タブ →「シートを見る」→［隠した行・列］</li>
        </ul>
        <p>押している間はボタンが押された形（黄色とチェック）になり、三角が出ます。もう一度押すと消えます。</p>
        <KaisoImage
          src="/tools/kaiso/images/hiddenranges-on.png"
          alt="列の見出しの B と E の間、G と I の間に青い三角。行の見出しにも青い三角"
          caption="C〜D 列、H 列、5〜8 行目などが隠れている所に、青い三角が出ています（見本のデータ）。"
        />
      </KaisoSection>

      <KaisoSection id="use" title="使い方">
        <KaisoSteps
          steps={[
            <>列の見出しの青い三角（◀▶）か、行の見出しの青い三角（▲▼）を押します。</>,
            <>隠れていた列・行が表示されます。表示した所の両端には、オレンジの三角が出ます。</>,
            <>オレンジの三角を押すと、また隠れます。</>,
          ]}
        />
        <KaisoImage
          src="/tools/kaiso/images/hiddenranges-shown.png"
          alt="C〜D 列を表示したところ。B 列と D 列の右にオレンジの三角"
          caption="C〜D 列を表示したところ。オレンジの三角を押すと、元のように隠れます。"
        />
      </KaisoSection>

      <KaisoSection id="detail" title="こんなときは">
        <ul className="list-disc space-y-2 pl-5">
          <li>オレンジの三角で隠し直せるのは、アドインがその場で表示した所だけです（ブックを開き直すと覚えていません）。</li>
          <li><strong>フィルターで隠れた行</strong>には三角を出しません。手で隠した行・列だけが対象です。</li>
          <li>
            <strong>保護されたシート</strong>では三角が灰色になり、押すと「変えられません」と出ます。アドインが保護を外すことはありません。
          </li>
          <li>標準の表示で、行列の見出しを出しているときに使えます（改ページプレビューなどでは出ません）。</li>
        </ul>
        <KaisoNote title="元に戻す（Ctrl+Z）について">
          三角で表示・非表示を変えると、Excel の元に戻す（Ctrl+Z）の履歴は消えます。戻したいときは、もう一度三角を押してください。
        </KaisoNote>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
