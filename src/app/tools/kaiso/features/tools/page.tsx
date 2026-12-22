import type { Metadata } from "next";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection } from "@/components/KaisoToolNav";

export const metadata: Metadata = {
  title: "階層化フォームの便利な道具（列の番号・イベント・範囲の画像）",
  description:
    "Excel の列の番号を見る、イベント（EnableEvents）のオン・オフを切り替える、選んだ範囲を画像（PNG・JPEG など）で保存する、の3つの小さな道具の使い方です。",
};

export default function KaisoToolsPage() {
  return (
    <KaisoGuidePage
      eyebrow="Tools"
      title="便利な道具"
      lead={
        <p>
          リボンの「階層化」タブにある、ボタン一つで使える小さな道具です。「列の番号」は「シートを見る」グループに、「イベントのオン・オフ」と「範囲を画像で保存」は「便利な道具」グループにあります。
          VBA を書くときや、Excel の作業中によく使う操作をまとめています。
        </p>
      }
    >
      <KaisoSection id="column-numbers" title="列の番号">
        <p>
          見えている列の見出しのすぐ下に、列の番号（A=1、B=2…）を出します。VBA で <code>Cells(行, 列)</code> の列の番号を確かめたいときに使います。
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>「列の番号」を押すと出て、もう一度押すと消えます。</li>
          <li>表示形式（R1C1 形式）は切り替えないので、数式の見た目は変わりません。</li>
        </ul>
        <KaisoImage src="/tools/kaiso/images/tools-column-numbers.png" alt="列の見出しの下に列の番号が出ている画面" caption="列の見出しのすぐ下に、黄色の小さな札で番号が出ます。" />
      </KaisoSection>

      <KaisoSection id="events" title="イベントのオン・オフ">
        <p>
          Excel のイベント（<code>Application.EnableEvents</code>）を切り替えます。マクロが途中で止まってイベントがオフのままになったときに、すぐ戻せます。
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>ボタンの絵と文字で、今の状態が分かります。オンのときは色の付いた稲妻にチェック、オフのときは灰色の稲妻に赤い斜線が付きます。</li>
          <li>マクロや VBA から切り替えた場合も、ボタンの表示が追いかけて変わります。</li>
        </ul>
        <KaisoNote title="こんなときに">
          「シートを変えても Worksheet_Change が動かない」というときは、イベントがオフのままになっていることがあります。ボタンの絵を見れば、すぐ確かめられます。
        </KaisoNote>
        <KaisoImage src="/tools/kaiso/images/tools-events-onoff.png" alt="イベントのボタン。左がオン（色の付いた稲妻とチェック）、右がオフ（灰色の稲妻と赤い斜線）" caption="左：イベントがオンのとき。右：オフのとき。ボタンの文字も「オン中」「オフ中」に変わります。" />
      </KaisoSection>

      <KaisoSection id="range-image" title="範囲を画像で保存">
        <p>
          選んだセルの範囲を、画面の見た目のとおりに画像で保存します。資料や説明書に表を貼るときに使います。
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>範囲を選んで「範囲を画像で保存」を押すと、保存の前に確かめる画面が出ます。画像の見本と、ファイル名の候補が出ます。</li>
          <li>ファイル名の候補には、日付などのあとに 1、2、3… と、まだ使われていない番号が付きます。名前はその場で直せます。</li>
          <li>名前の右で、画像の形式（PNG・JPEG・BMP・GIF・TIFF）を選べます。選んだ形式は次から最初に選ばれます。</li>
          <li>「保存」を押すと保存して画面が閉じます。保存した場所は、Excel の下のステータスバーに出ます。</li>
          <li>ボタンの［▼］→［設定…］で、保存先のフォルダ、ファイル名の付け方、画像の形式、まわりの白い余白（既定 10 ピクセル、0 で余白なし）を決めます。</li>
          <li>［▼］→［保存先のフォルダを開く］で、保存した画像のフォルダを開けます。</li>
        </ul>
        <KaisoNote title="v3.1.0.64 で直しました">
          Windows の表示の拡大率が 125% 以上などのとき、設定の画面で「余白」のピクセル数の欄が文字の後ろに隠れていたのを直しました（ご意見箱でのご指摘による）。
        </KaisoNote>
        <KaisoImage src="/tools/kaiso/images/rangeimage-settings-margin.png" alt="範囲を画像で保存の設定の画面。余白の欄が見えている" caption="拡大率 125% の画面での設定の画面。余白の欄が見えます。" />
      </KaisoSection>
    </KaisoGuidePage>
  );
}
