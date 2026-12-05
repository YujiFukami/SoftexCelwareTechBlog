import type { Metadata } from "next";
import { KaisoCode, KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection, KaisoSteps, KaisoVideo } from "@/components/KaisoToolNav";

export const metadata: Metadata = {
  title: "数式の流れ（Excelの参照元・参照先を矢印で表示）",
  description:
    "選んだセルの数式がどのセルから計算され、どのセルで使われているかを、シートの上に番号と矢印で重ねて見せる機能の使い方です。参照を今の値に置き換えた「作り方」も確認できます。",
};

export default function KaisoFormulaFlowPage() {
  return (
    <KaisoGuidePage
      eyebrow="Formula Flow"
      title="数式の流れ"
      lead={
        <p>
          選んだセルの数式が、どのセルから計算されているか（元）と、どのセルで使われているか（使われる先）を、シートの上に番号・矢印・動く点線で重ねて見せます。
          Excel の［参照元のトレース］［参照先のトレース］を、計算の順番が分かる形にしたものです。ブックには何も書きません。
        </p>
      }
    >
      <KaisoSection title="使い方">
        <KaisoSteps
          steps={[
            <>調べたいセルを選びます。</>,
            <>リボンの「階層化フォーム」タブ →「シートを見る」の「数式の流れ」を押します。</>,
            <>そのセルの計算に使われているセルに番号が付き、計算の向きに矢印と動く点線が出ます。横の窓には、元のセルの一覧が出ます。</>,
            <>別のセルを選ぶと、そのセルの流れに変わります。</>,
            <>もう一度「数式の流れ」を押すと閉じます。</>,
          ]}
        />
        <KaisoVideo src="/tools/kaiso/videos/formula-flow.mp4" poster="/tools/kaiso/images/formula-flow.png" caption="選ぶセルを 合計 → 消費税 → 小計 → 明細の小計 と変えていくと、番号と矢印がついてきます（見本のデータ）。" />
      </KaisoSection>

      <KaisoSection title="できること">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>元の元までさかのぼる</strong>：元のセルがさらに別のセルから計算されているときは、そこまでたどって見せます。</li>
          <li><strong>使われる先</strong>：選んだセルを使っている数式のセルも出します。</li>
          <li>
            <strong>作り方</strong>：数式の中のセルの参照を、今の値に置き換えた文を出します。例えば <code>=B2*C2</code> なら「=120*3」のように、何と何を計算しているのかがすぐ分かります。
          </li>
          <li>一覧の行を選ぶと、そのセルの所へ動きます。</li>
        </ul>
        <KaisoNote title="Excel 標準のトレースとの違い">
          Excel のトレースの矢印はセルに残り、消すまで表示されたままです。数式の流れはアドインの窓に重ねて描くだけなので、閉じれば何も残りません。
        </KaisoNote>
        <KaisoImage src="/tools/kaiso/images/formula-flow.png" alt="数式の流れの画面。合計のセルの元が番号と矢印で出ている" caption="合計（D11）を選んだところ。①小計と②消費税が元で、「作り方」に今の値で置き換えた式が出ます。" />
      </KaisoSection>

      <KaisoSection title="VBAから切り替える">
        <KaisoCode>{`Application.COMAddIns("IkiKaiso").Object.ToggleFormulaFlow`}</KaisoCode>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
