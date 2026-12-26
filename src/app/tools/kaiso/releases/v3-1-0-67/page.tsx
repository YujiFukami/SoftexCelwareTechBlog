import type { Metadata } from "next";
import Link from "next/link";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection } from "@/components/KaisoToolNav";
import { editions } from "@/lib/kaisoEditions";

const { vsto, dna } = editions;

export const metadata: Metadata = {
  title: "階層化フォーム v3.1.0.67 更新内容",
  description:
    "階層化フォーム v3.1.0.67 の更新内容です。リボンエディターで、ボタンのアイコンに好きな画像を使えるようになりました。リボンの「ヘルプ」に［更新情報］ボタンを足し、新しいボタンを指して教える案内も見られるようにしました。",
};

export default function KaisoReleaseV31067Page() {
  return (
    <KaisoGuidePage
      eyebrow="Release Notes"
      title="階層化フォーム v3.1.0.67 更新内容"
      lead={
        <p>
          v3.1.0.67 では、<strong>リボンエディターで、ボタンのアイコンに好きな画像を使える</strong>ようになりました。
          また、リボンの「ヘルプ」に<strong>［更新情報］ボタン</strong>を足しました。更新のときに出る知らせを、あとからもう一度見られます。
        </p>
      }
    >
      <KaisoSection id="custom-image" title="リボンエディター：好きな画像をアイコンにできるようになりました" edition="/tools/kaiso/features/ribbon-editor">
        <p>
          ボタンのアイコンに、手元の画像（PNG・JPEG・GIF・BMP・ICO）を使えるようになりました。
          設定欄の［画像から…］で選ぶと、画像はブックの中に入ります。ほかの PC でブックを開いても、同じ絵が出ます。
        </p>
        <KaisoImage
          src="/tools/kaiso/images/ribbon-editor-custom-image.png"
          alt="リボンエディターで、ボタンのアイコンに手元の画像を選んだところ。見本のボタンとツリーに選んだ絵が出ている"
          caption="「PDFで保存」のボタンに、手元の画像をアイコンにしたところ（見本のファイル）。"
        />
        <p>
          使い方は <Link href="/tools/kaiso/features/ribbon-editor#custom-image" className="text-blue-700 hover:underline">リボンエディターの「好きな画像をアイコンにする」</Link> を見てください。
        </p>
      </KaisoSection>

      <KaisoSection id="whats-new" title="「ヘルプ」に［更新情報］ボタンを足しました" edition="/tools/kaiso/features/whats-new">
        <p>
          リボンの「ヘルプ」の［ご意見・ご要望］の下に、［更新情報］ボタンを足しました。
          更新のときに出る知らせを、あとからもう一度見られます。
        </p>
        <p>
          新しいボタンがあるときは、知らせの［見る］で、画面を少し暗くして新しいボタンを 1 つずつ指す案内も見られます。
          案内を出したままでも Excel は使えます。ブックには何も書き込みません。
        </p>
        <KaisoImage
          src="/tools/kaiso/images/whatsnew-tour.png"
          alt="画面が暗くなり、リボンの新しいボタンだけが青い枠で明るく出ている。下に説明のカードと「2／2」、［やめる］［戻る］［終わる］"
          caption="新しいボタンを青い枠で囲み、何が変わったかを教える案内（試しの版で撮った写真です）。"
        />
        <p>
          使い方は <Link href="/tools/kaiso/features/whats-new" className="text-blue-700 hover:underline">更新情報と新しい機能の案内</Link> を見てください。
        </p>
      </KaisoSection>

      <KaisoSection title="更新のしかた" edition="/tools/kaiso/install#update">
        <p>
          Excel を起動すると自動で新しい版を確かめます。すぐ更新したいときは、リボンの「{vsto.tabName}」タブの「更新確認」を押してください。更新の後は Excel を開き直します。
        </p>
        <p>
          {dna.name}には自動の更新はありません。新しい版が出たら、
          <Link href="/tools/kaiso/install/dna#update" className="text-blue-700 hover:underline">{dna.name}の更新の手順</Link>
          で xll ファイルを置き換えます。
        </p>
        <p className="text-sm text-gray-600">v3.1.0.66 は、中身の変わらない版です（v3.1.0.65 と同じです）。</p>
        <KaisoNote title="以前の更新情報">
          <Link href="/tools/kaiso/releases/v3-1-0-65" className="text-blue-700 hover:underline">v3.1.0.65 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-64" className="text-blue-700 hover:underline">v3.1.0.64 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-63" className="text-blue-700 hover:underline">v3.1.0.63 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-62" className="text-blue-700 hover:underline">v3.1.0.62 更新内容</Link>
        </KaisoNote>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
