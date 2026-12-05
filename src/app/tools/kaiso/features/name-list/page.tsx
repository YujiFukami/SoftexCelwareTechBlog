import type { Metadata } from "next";
import { KaisoCode, KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection, KaisoSteps, KaisoVideo } from "@/components/KaisoToolNav";

export const metadata: Metadata = {
  title: "名前定義の一覧（Excelの名前の範囲を色で確認）",
  description:
    "今のシートの名前定義を一覧にし、選んだ名前の範囲をシートの上に色の枠で示す機能の使い方です。名前の作成・削除・範囲の変更と、元に戻す方法も解説します。",
};

export default function KaisoNameListPage() {
  return (
    <KaisoGuidePage
      eyebrow="Name List"
      title="名前定義の一覧"
      lead={
        <p>
          今のシートにある名前定義を一覧にします。名前を選ぶと、その範囲をシートの上に色の枠で示します。
          セルの色や図形は使わず、選択しているセルも変えないので、ブックの中身は変わりません。
        </p>
      }
    >
      <KaisoSection title="使い方">
        <KaisoSteps
          steps={[
            <>リボンの「階層化フォーム」タブ →「シートを見る」の「名前定義の一覧」を押すと、一覧の窓が開きます。</>,
            <>一覧の名前を選ぶと、その範囲が見える所までシートが動き、範囲が色の枠で囲まれます。</>,
            <>枠は、別の名前を選ぶか、Esc を押すか、窓を閉じるまで残ります。スクロールや拡大率を変えても追いかけます。</>,
            <>シートやブックを切り替えると、一覧もそのシートの物に変わります。</>,
          ]}
        />
        <KaisoVideo src="/tools/kaiso/videos/name-list.mp4" poster="/tools/kaiso/images/name-list.png" caption="一覧で名前を選ぶと、その範囲が色の枠で囲まれます。セルの選択は変わりません（見本のデータ）。" />
      </KaisoSection>

      <KaisoSection title="一覧に出る名前">
        <ul className="list-disc space-y-2 pl-5">
          <li>そのシートの範囲（シート名!名前）の名前</li>
          <li>ブック全体の名前のうち、参照先がそのシートにある物</li>
          <li>
            非表示の名前や、印刷範囲（Print_Area・Print_Titles）などの特別な名前は、ふだんは出しません。「非表示・特別な名前も出す」で見られます（編集はできません）。
          </li>
        </ul>
        <p>名前の文字で検索したり、列の見出しで並べ替えたりできます。</p>
        <KaisoImage src="/tools/kaiso/images/name-list.png" alt="名前定義の一覧の画面。明細の範囲が紫の枠で囲まれている" caption="「明細」を選んだところ。シートの上で A4:D7 が紫の枠と名前で示されます。" />
      </KaisoSection>

      <KaisoSection title="名前を作る・消す・範囲を変える">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>新しく作る</strong>：シートで範囲を選んでから、名前を入れて作ります。</li>
          <li><strong>削除</strong>：一覧で選んだ名前を消します。</li>
          <li><strong>範囲の変更・追加・除去</strong>：今選んでいるセルで、名前の範囲を置き換えたり、足したり、範囲から外したりします。</li>
        </ul>
        <KaisoNote title="元に戻す">
          Excel の Ctrl+Z では、アドインが行った名前の変更は戻せません。そのため、一覧の窓に「元に戻す」を用意しています。
          削除や範囲の変更の前の状態を覚えておき、ブックを閉じるまでは戻せます。
        </KaisoNote>
      </KaisoSection>

      <KaisoSection title="VBAから開く">
        <KaisoCode>{`Application.COMAddIns("IkiKaiso").Object.ShowNameList`}</KaisoCode>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
