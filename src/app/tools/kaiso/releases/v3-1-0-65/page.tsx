import type { Metadata } from "next";
import Link from "next/link";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection } from "@/components/KaisoToolNav";
import { KaisoDnaStatus } from "@/components/KaisoDnaStatus";
import { distributionTopUrl, editions } from "@/lib/kaisoEditions";

const { vsto, dna } = editions;

export const metadata: Metadata = {
  title: "階層化フォーム v3.1.0.65 更新内容",
  description:
    "階層化フォーム v3.1.0.65 の更新内容です。インストールの要らない Excel-DNA 版の配布を始めました。今の VSTO 版はこれまでどおり自動で更新されます。配布ページの一番上は、2 つの版から選ぶページになりました。",
};

export default function KaisoReleaseV31065Page() {
  return (
    <KaisoGuidePage
      eyebrow="Release Notes"
      title="階層化フォーム v3.1.0.65 更新内容"
      lead={
        <>
          <p>
            v3.1.0.65 では、インストールの要らない <strong>{dna.longName}</strong>の配布を始めました。
            今の {vsto.name}は、<strong>何もしなくてもこれまでどおり自動で更新</strong>されます。
            あわせて、配布ページの一番上を、2 つの版から選ぶページにしました。
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={distributionTopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              配布ページを開く
            </a>
            <Link
              href="/tools/kaiso/editions"
              className="rounded border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              {vsto.name}と {dna.name}の違い
            </Link>
          </div>
        </>
      }
    >
      <KaisoSection id="dna" title={`${dna.longName}の配布を始めました`} edition="/tools/kaiso/install/dna">
        <p>
          {dna.longName}は、<strong>xll ファイルを 1 つ置いて、Excel の［アドイン］で選ぶだけ</strong>で使えます。
          setup.exe も証明書の登録も要りません。会社の PC などでインストールしにくいときや、試しに使いたいときに向いています。
        </p>
        <p>
          リボンには「{dna.tabName}」タブが出ます。ボタンの並びと、階層化フォームの機能は {vsto.name}と同じです。
          違うのは、入れ方・更新のしかた・VBA から呼ぶ名前です。
        </p>
        <KaisoImage
          src="/tools/kaiso/images/dna-ribbon.png"
          alt={`Excel のリボンに「${vsto.tabName}」タブと「${dna.tabName}」タブが並んでいる`}
          caption={`「${dna.tabName}」タブ（この例は ${vsto.name}も入れている PC なので、「${vsto.tabName}」タブも並んでいます）。`}
        />
        <KaisoNote title={`今の ${vsto.name}をお使いの方へ`}>
          入れ替える必要はありません。{vsto.name}はこれまでどおり、Excel を起動したときに自動で更新されます。
          両方入れても動きます（そのときの違いは
          <Link href="/tools/kaiso/editions" className="text-blue-700 hover:underline">{vsto.name}と {dna.name}の違い</Link>
          にまとめています）。
        </KaisoNote>
        <KaisoDnaStatus />
        <p>
          入れ方は <Link href="/tools/kaiso/install/dna" className="text-blue-700 hover:underline">{dna.name}のインストール</Link> を見てください。
        </p>
      </KaisoSection>

      <KaisoSection id="download-page" title="配布ページの一番上が、版を選ぶページになりました" edition="/tools/kaiso/install">
        <p>
          <a href={distributionTopUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">配布ページ</a>
          を開くと、まず {vsto.name}と {dna.longName}のどちらかを選ぶページが出ます。
        </p>
        <p>
          {vsto.name}のリボンの［配布ページ］ボタンと、更新確認がうまくいかなかったときの案内は、
          <a href={vsto.downloadUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">{vsto.name}のページ</a>
          （選ぶページの［{vsto.longName}をダウンロード］の先）を開くようにしました。
          setup.exe の場所と自動で更新する仕組みは変わりません。
        </p>
        <KaisoImage
          src="/tools/kaiso/images/release65-download-top.png"
          alt="配布ページの一番上。VSTO 版をダウンロードと Excel-DNA 版をダウンロードの 2 つのボタンが並んでいる"
          caption="配布ページの一番上（写真は v3.1.0.65 を出す前に撮ったものです）。"
        />
      </KaisoSection>

      <KaisoSection id="fixes" title="そのほかの更新" edition="#shared">
        <p>中の作りを直しました。使い方や動きは変わりません。</p>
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
        <KaisoNote title="以前の更新情報">
          <Link href="/tools/kaiso/releases/v3-1-0-64" className="text-blue-700 hover:underline">v3.1.0.64 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-63" className="text-blue-700 hover:underline">v3.1.0.63 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-62" className="text-blue-700 hover:underline">v3.1.0.62 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-61" className="text-blue-700 hover:underline">v3.1.0.61 更新内容</Link>
        </KaisoNote>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
