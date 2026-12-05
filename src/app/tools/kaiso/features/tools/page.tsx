import type { Metadata } from "next";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection } from "@/components/KaisoToolNav";

export const metadata: Metadata = {
  title: "階層化フォームの便利な道具（列の番号・イベント・範囲の画像）",
  description:
    "Excel の列の番号を見る、イベント（EnableEvents）のオン・オフを切り替える、選んだ範囲を PNG で保存する、の3つの小さな道具の使い方です。",
};

export default function KaisoToolsPage() {
  return (
    <KaisoGuidePage
      eyebrow="Tools"
      title="便利な道具"
      lead={
        <p>
          リボンの「階層化フォーム」タブの「ツール」グループにある、ボタン一つで使える小さな道具です。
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
          <li>ボタンの文字と色で、今の状態が分かります（オン＝赤、オフ＝青）。</li>
          <li>マクロや VBA から切り替えた場合も、ボタンの表示が追いかけて変わります。</li>
        </ul>
        <KaisoNote title="こんなときに">
          「シートを変えても Worksheet_Change が動かない」というときは、イベントがオフのままになっていることがあります。ボタンの色を見れば、すぐ確かめられます。
        </KaisoNote>
        <KaisoImage src="/tools/kaiso/images/tools-events-onoff.png" alt="イベントのボタン。左がオン（赤）、右がオフ（青）" caption="左：イベントがオンのとき（赤）。右：オフのとき（青）。ボタンの文字も「オン中」「オフ中」に変わります。" />
      </KaisoSection>

      <KaisoSection id="range-image" title="範囲を画像で保存">
        <p>
          選んだセルの範囲を、画面の見た目のとおりに PNG の画像で保存します。資料や説明書に表を貼るときに使います。
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>範囲を選んで「範囲を画像で保存」を押すと、すぐ保存されます。</li>
          <li>ボタンの［▼］→［設定…］で、保存先のフォルダとファイル名の付け方を決めます。</li>
          <li>［▼］→［保存先のフォルダを開く］で、保存した画像のフォルダを開けます。</li>
        </ul>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
