import type { Metadata } from "next";
import { KaisoCode, KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection, KaisoSteps, KaisoVideo } from "@/components/KaisoToolNav";

export const metadata: Metadata = {
  title: "シートの地図（Excelのミニマップ）",
  description:
    "シート全体を縮めた地図をシートの右端に出し、クリックでその場所へ移動できる機能の使い方です。VS Code のミニマップのように、大きな表の全体と今見ている位置を確認できます。",
};

export default function KaisoSheetMapPage() {
  return (
    <KaisoGuidePage
      eyebrow="Sheet Map"
      title="シートの地図"
      lead={
        <p>
          今のシート全体を縮めた地図を、シートの右端に出します。VS Code の右端に出る「ミニマップ」と同じ考え方です。
          大きな表のどこに何があるか、今どこを見ているかがひと目で分かり、地図をクリックするとその場所へ動けます。ブックには何も書きません。
        </p>
      }
    >
      <KaisoSection title="使い方">
        <KaisoSteps
          steps={[
            <>リボンの「階層化フォーム」タブ →「シートを見る」の「シートの地図」を押すと、シートの右端に地図が出ます。</>,
            <>地図をクリックすると、その場所が画面の真ん中に来るように動きます。ドラッグすると、続けて動かせます。</>,
            <>地図をダブルクリックすると、そのセルを選びます。</>,
            <>地図の上でマウスのホイールを回すと、シートが上下に動きます。</>,
            <>もう一度「シートの地図」を押すと閉じます。</>,
          ]}
        />
        <KaisoVideo src="/tools/kaiso/videos/sheet-map.mp4" poster="/tools/kaiso/images/sheet-map.png" caption="地図をクリックすると、その所へ画面が動きます（見本のデータ）。" />
      </KaisoSection>

      <KaisoSection title="地図の見方">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>青い枠</strong>：今画面に見えている範囲です。</li>
          <li><strong>赤い点</strong>：今選んでいるセルです。</li>
          <li><strong>短い線</strong>：値の入ったセルです。文字・数値・数式・エラーで色が変わります。</li>
          <li><strong>色の面</strong>：セルの塗りつぶしの色、テーブル（ListObject）の範囲です。図形も描きます。</li>
        </ul>
        <p>地図を右クリックすると「色の見方」で色の意味を確かめられます。</p>
        <KaisoImage src="/tools/kaiso/images/sheet-map.png" alt="シートの右端に出たシートの地図" caption="右端の縦長の窓が地図です。青い枠が今見えている所、赤い点が選んでいるセルです。" />
      </KaisoSection>

      <KaisoSection title="動き">
        <ul className="list-disc space-y-2 pl-5">
          <li>シートを切り替えたり、セルに書き込んだりすると、地図は自動で作り直されます。右クリックの「作り直す」でも作り直せます。</li>
          <li>地図は Excel の窓に合わせて、シートの右端に付いて動きます。ドラッグで好きな場所に離すこともでき、右クリックの「シートの右端に寄せる」で戻せます。</li>
          <li>ウィンドウ枠の固定をしているシートでも、固定していない側を動かします。</li>
        </ul>
        <KaisoNote title="大きなシートのとき">
          10 万行ほどのシートでも、地図ができるまで 1〜2 秒ほどです。とても大きなシートでは、値の読み取りを省いて形だけを描くことがあります。
        </KaisoNote>
      </KaisoSection>

      <KaisoSection title="VBAから切り替える">
        <KaisoCode>{`Application.COMAddIns("IkiKaiso").Object.ToggleSheetMap`}</KaisoCode>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
