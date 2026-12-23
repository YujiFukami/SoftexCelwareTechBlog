import type { Metadata } from "next";
import Link from "next/link";
import {
  KaisoGuidePage,
  KaisoImage,
  KaisoInstallSwitch,
  KaisoNote,
  KaisoSection,
  KaisoSteps,
} from "@/components/KaisoToolNav";
import { editions } from "@/lib/kaisoEditions";
import { KaisoDnaStatus } from "@/components/KaisoDnaStatus";

const dna = editions.dna;
const vsto = editions.vsto;

export const metadata: Metadata = {
  title: "階層化フォームのインストール手順（Excel-DNA 版）",
  description:
    "階層化フォームの Excel-DNA 版の入れ方です。xll ファイルを 1 つ置いて、Excel の［アドイン］で選ぶだけで使えます。Excel のビット数の見方、ダウンロードしたファイルのブロックの外し方、更新、外し方、VSTO 版と両方入れたときの動きをまとめました。",
};

const requirements = [
  "Windows 10 / 11",
  "Windows 版の Microsoft Excel（Excel 2016 以降、Microsoft 365 を含む）",
  ".NET Framework 4.8（Windows 10 / 11 にはふつう入っています）",
  "VBA プロジェクト オブジェクト モデルへのアクセスの許可（VBA を読むため。VSTO 版と同じ）",
];

export default function KaisoInstallDnaPage() {
  return (
    <KaisoGuidePage
      eyebrow="Install"
      title="階層化フォームのインストール手順（Excel-DNA 版）"
      lead={
        <p>
          {dna.longName}は、<strong>xll ファイルを 1 つ置いて、Excel の［アドイン］で選ぶだけ</strong>で使えます。
          setup.exe も証明書の登録も要りません。会社の PC などでインストールしにくいときや、試しに使いたいときに向いています。
          機能は {vsto.name}と同じです。
        </p>
      }
    >
      <KaisoInstallSwitch current="dna" />

      <KaisoSection id="requirements" title="動作要件">
        <ul className="list-disc space-y-2 pl-5">
          {requirements.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </KaisoSection>

      <KaisoSection id="bitness" title="STEP 1：Excel のビット数を確かめる">
        <p>
          {dna.name}のファイルは、<strong>64 ビットの Excel 用と 32 ビットの Excel 用の 2 つ</strong>があります。
          お使いの Excel に合う方を選びます（合わない方は読み込めません）。
          Windows のビット数ではなく、<strong>Excel のビット数</strong>で選んでください。
        </p>
        <KaisoSteps
          steps={[
            <>Excel を開き、［ファイル］→［アカウント］を押します。</>,
            <>［Excel のバージョン情報］を押します。</>,
            <>出てきた窓の一番上の行の終わりに「64 ビット」か「32 ビット」と書いてあります。</>,
          ]}
        />
        <KaisoImage
          src="/tools/kaiso/images/dna-bitness.png"
          alt="Excel のバージョン情報の窓。一番上の行の終わりに「64 ビット」と書いてある"
          caption="［ファイル］→［アカウント］→［Excel のバージョン情報］で出る窓。この例は 64 ビットの Excel です。"
        />
      </KaisoSection>

      <KaisoSection id="download" title="STEP 2：ダウンロードする">
        <KaisoDnaStatus />
        <p>
          <a href={dna.downloadUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
            配布ページ（{dna.longName}）
          </a>
          から、STEP 1 で確かめたビット数のファイル（拡張子 .xll）をダウンロードします。
        </p>
        <p>
          ダウンロードしたファイルは、<strong>消さない場所</strong>に置きます（たとえば［ドキュメント］の中に「階層化」というフォルダを作って入れる）。
          Excel は起動するたびにこの場所からファイルを読み込むので、入れた後は動かさないでください。
        </p>
      </KaisoSection>

      <KaisoSection id="unblock" title="STEP 3：ブロックを外す">
        <p>
          インターネットからダウンロードした xll には「よそから来たファイル」の印が付いていて、そのままでは Excel が読み込みを止めます。
          入れる前に、ファイルのブロックを外します。
        </p>
        <KaisoSteps
          steps={[
            <>エクスプローラーで xll ファイルを右クリックし、［プロパティ］を押します。</>,
            <>［全般］の一番下の「セキュリティ」にある［許可する］にチェックを入れます。</>,
            <>［OK］を押します。</>,
          ]}
        />
        <KaisoImage
          src="/tools/kaiso/images/dna-install-unblock.png"
          alt="xll ファイルのプロパティの窓。［全般］の一番下の「セキュリティ」に［許可する］のチェックがあり、その下に［OK］がある"
          caption="［許可する］にチェックを入れて［OK］を押します（ファイルの場所は隠しています）。"
        />
        <p>ブロックを外さずに入れると、Excel を開いたときに次の知らせが出て、読み込まれません。</p>
        <KaisoImage
          src="/tools/kaiso/images/dna-install-blocked.png"
          alt="Microsoft Excel のセキュリティに関する通知。アドインのソースが信頼されていないため、アドインがブロックされました。ボタンは［このアドインを無効なままにする］だけ"
          caption="ブロックを外していないときの知らせ。［このアドインを無効なままにする］で閉じ、STEP 3 でブロックを外してから Excel を開き直します（ファイルの場所は隠しています）。"
        />
        <KaisoNote title="会社の PC で止められるとき">
          会社のネットワークの共有フォルダに置いた xll は、会社の設定で止められることがあります。自分の PC の中のフォルダに置いてください。
          それでも止められるときは、会社の PC の管理の方に相談してください。
        </KaisoNote>
      </KaisoSection>

      <KaisoSection id="vba-access" title="STEP 4：VBA プロジェクトへのアクセスを許可する">
        <p>
          階層化フォームは VBA プロジェクトを読むので、Excel で「VBA プロジェクト オブジェクト モデルへのアクセスを信頼する」を有効にします。
          {vsto.name}を入れたことがある PC では、もう有効になっています。
        </p>
        <KaisoImage
          src="/tools/kaiso/images/02-10.jpg"
          alt="マクロのセキュリティ設定"
          caption="［開発］タブ →［マクロのセキュリティ］で、VBA プロジェクトへのアクセスを信頼します（［開発］タブの出し方は VSTO 版のページの STEP 2 と同じです）。"
        />
      </KaisoSection>

      <KaisoSection id="add" title="STEP 5：Excel に入れる">
        <KaisoSteps
          steps={[
            <>Excel の［開発］タブ →［Excel アドイン］を押します（［ファイル］→［オプション］→［アドイン］→ 下の「管理」で［Excel アドイン］を選んで［設定］でも同じ窓が出ます）。</>,
            <>［参照］を押し、STEP 2 で置いた xll ファイルを選んで［OK］を押します。</>,
            <>一覧に「{dna.tabName}」が足され、チェックが付いていることを確かめて［OK］を押します。</>,
            <>リボンに「{dna.tabName}」タブが出れば、入れ終わりです。次からは Excel を起動すると自動で読み込まれます。</>,
          ]}
        />
        <KaisoImage
          src="/tools/kaiso/images/dna-addins.png"
          alt="アドインの窓。右に［OK］［キャンセル］［参照］［オートメーション］のボタン、左に有効なアドインの一覧"
          caption="［参照］で xll ファイルを選ぶと、左の一覧に「階層化 DNA」が足されます（写真の一覧はぼかしています）。"
        />
        <KaisoImage
          src="/tools/kaiso/images/dna-ribbon.png"
          alt="リボンに「階層化」タブと「階層化 DNA」タブが並び、「階層化 DNA」タブを選んだところ"
          caption={`「${dna.tabName}」タブが出れば入れ終わりです。この例は VSTO 版も入れている PC なので、「${vsto.tabName}」タブも並んでいます。`}
        />
      </KaisoSection>

      <KaisoSection id="update" title="更新">
        <p>
          {dna.name}には、{vsto.name}のような自動の更新はありません。リボンの［更新確認］を押すと、配布ページが開くだけです。
          新しい版が出ていたら、次の手順で置き換えます。
        </p>
        <KaisoSteps
          steps={[
            <>配布ページから、新しい xll（同じビット数）をダウンロードし、STEP 3 と同じようにブロックを外します。</>,
            <>Excel をすべて閉じます。</>,
            <>今の xll を、新しい xll で上書きします（ファイルの名前と場所は同じにします）。</>,
            <>Excel を起動します。</>,
          ]}
        />
        <p>
          新しい版が出たときの知らせは、Excel を起動したときに出ます（同じ Excel に {vsto.name}も入っているときは、{vsto.name}の知らせだけが出ます）。
        </p>
      </KaisoSection>

      <KaisoSection id="uninstall" title="外し方">
        <KaisoSteps
          steps={[
            <>Excel の［開発］タブ →［Excel アドイン］で、「{dna.tabName}」のチェックを外して［OK］を押します。</>,
            <>Excel を閉じてから、xll ファイルを消します。</>,
          ]}
        />
        <p>
          一覧から名前も消したいときは、ファイルを消した後に［Excel アドイン］で「{dna.tabName}」にチェックを入れます。
          「見つかりません。一覧から削除しますか」と聞かれるので、［はい］を押します。
        </p>
      </KaisoSection>

      <KaisoSection id="both" title={`${vsto.name}と両方入れたとき`}>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            リボンに「{vsto.tabName}」と「{dna.tabName}」の 2 つのタブが出ます。どちらのボタンも使えます。
          </li>
          <li>
            キー（コマンド呼び出し・ブックマーク・範囲ずらし）は、{vsto.name}が受けます。{vsto.name}を外すと、{dna.name}が受けます。
          </li>
          <li>
            VBA から呼ぶ名前が違います（{vsto.name}は <code>{vsto.vbaName}</code>、{dna.name}は <code>{dna.vbaName}</code>）。
            <Link href="/tools/kaiso/vba-api#names" className="text-blue-700 underline">
              VBA 連携
            </Link>
            を見てください。
          </li>
        </ul>
        <p>
          ほかの違いは{" "}
          <Link href="/tools/kaiso/editions" className="text-blue-700 underline">
            VSTO 版と DNA 版の違い
          </Link>{" "}
          にまとめています。
        </p>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
