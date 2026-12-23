import type { Metadata } from "next";
import Link from "next/link";
import { KaisoGuidePage, KaisoNote, KaisoSection } from "@/components/KaisoToolNav";
import { KaisoDnaStatus } from "@/components/KaisoDnaStatus";
import { EditionBadges } from "@/components/KaisoEditionBadges";
import {
  editionFeatures,
  editionGroups,
  editionOrder,
  editions,
  type EditionId,
  type EditionSupport,
} from "@/lib/kaisoEditions";

const vsto = editions.vsto;
const dna = editions.dna;

export const metadata: Metadata = {
  title: "階層化フォームの VSTO 版と Excel-DNA 版の違い",
  description:
    "階層化フォームには VSTO 版と Excel-DNA 版の 2 つの版があります。機能は同じで、入れ方・更新・VBA から呼ぶ名前が違います。どちらを選ぶか、機能ごとにどちらの版で使えるかをまとめました。",
};

// かんたんな違い (計画メモの 3-3。配布ページの選ぶページと同じ中身)
const compareRows: { label: string; vsto: string; dna: string }[] = [
  { label: "入れ方", vsto: "PowerShell で 1 行、または setup.exe", dna: "xll ファイルを 1 つ置いて、Excel の［アドイン］で選ぶ" },
  { label: "更新", vsto: "自動（Excel を起動したときに知らせが出て、ボタンで更新）", dna: "手で（配布ページで新しいファイルに置き換える）" },
  { label: "必要な物", vsto: "VSTO の仕組み（無ければ setup.exe が入れる）・証明書の登録", dna: "無し（Excel だけ）" },
  { label: "32 / 64 ビット", vsto: "1 つで両方", dna: "Excel に合う方のファイルを選ぶ" },
  { label: "リボンのタブ", vsto: `「${vsto.tabName}」`, dna: `「${dna.tabName}」` },
  { label: "VBA から呼ぶ名前", vsto: vsto.vbaName, dna: dna.vbaName },
  { label: "機能", vsto: "下の表のとおり", dna: "同じ ＋ これから足すワークシート関数" },
  { label: "こんな方に", vsto: "ふだん使いの PC で、自動で更新したい", dna: "会社の PC などで、インストールしにくい・試しに使いたい" },
];

function SupportCell({ id, support }: { id: EditionId; support: EditionSupport }) {
  if (support === false) return <span className="text-gray-400">―</span>;
  return (
    <span className="inline-flex flex-wrap items-center gap-1.5">
      <EditionBadges ids={[id]} />
      {support.note && <span className="text-xs text-gray-600">{support.note}</span>}
    </span>
  );
}

export default function KaisoEditionsPage() {
  return (
    <KaisoGuidePage
      eyebrow="Editions"
      title="VSTO 版と DNA 版の違い"
      lead={
        <p>
          階層化フォームには、<strong>{vsto.longName}</strong>と<strong>{dna.longName}</strong>の 2 つの版があります。
          同じプログラムから作っているので、<strong>リボンのボタンと階層化フォームの機能は同じ</strong>です。
          違うのは、入れ方・更新のしかた・VBA から呼ぶ名前です。使い方のページでは、どちらの版で使えるかを札で示しています。
        </p>
      }
    >
      <KaisoSection id="download" title="ダウンロード">
        <div className="grid gap-3 sm:grid-cols-2">
          {editionOrder.map((id) => {
            const e = editions[id];
            return (
              <a
                key={id}
                href={e.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-3 rounded-lg border-2 p-4 transition hover:-translate-y-0.5 hover:shadow-md ${e.softClass}`}
              >
                <EditionBadges ids={[id]} size="md" />
                <span>
                  <span className="block font-bold">
                    {e.longName}をダウンロード <span aria-hidden>↗</span>
                  </span>
                  <span className="block text-xs">{e.downloadHint}</span>
                </span>
              </a>
            );
          })}
        </div>
        <KaisoDnaStatus />
        <p className="text-sm">
          入れ方は{" "}
          <Link href="/tools/kaiso/install" className="text-blue-700 underline">
            {vsto.name}のインストール
          </Link>
          ・
          <Link href="/tools/kaiso/install/dna" className="text-blue-700 underline">
            {dna.name}のインストール
          </Link>{" "}
          を見てください。
        </p>
      </KaisoSection>

      <KaisoSection id="compare" title="かんたんな違い">
        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="bg-gray-50 text-gray-700">
              <tr>
                <th className="w-32 px-4 py-3 font-semibold"></th>
                {editionOrder.map((id) => (
                  <th key={id} className="px-4 py-3 font-semibold">
                    <span className="inline-flex items-center gap-2">
                      <EditionBadges ids={[id]} />
                      {editions[id].longName}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {compareRows.map((r) => (
                <tr key={r.label}>
                  <th className="bg-gray-50/60 px-4 py-3 font-semibold text-gray-700">{r.label}</th>
                  <td className="px-4 py-3">{r.vsto}</td>
                  <td className="px-4 py-3">{r.dna}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </KaisoSection>

      <KaisoSection id="features" title="機能ごとの表">
        <p>
          札の見方：<EditionBadges ids={["vsto"]} /> は {vsto.name}、<EditionBadges ids={["dna"]} /> は {dna.name}で使えることを示します。
          両方で使える物には札が 2 つ並びます。
        </p>
        {editionGroups.map((g) => {
          const rows = editionFeatures.filter((f) => f.group === g && !f.pageOnly);
          if (rows.length === 0) return null;
          return (
            <div key={g}>
              <h3 className="mb-2 mt-6 text-lg font-bold text-gray-900">{g}</h3>
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="w-full min-w-[36rem] table-fixed text-left text-sm">
                  <thead className="bg-gray-50 text-gray-700">
                    <tr>
                      <th className="w-[40%] px-4 py-2 font-semibold">機能</th>
                      <th className="w-[30%] px-4 py-2 font-semibold">{vsto.name}</th>
                      <th className="w-[30%] px-4 py-2 font-semibold">{dna.name}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {rows.map((f) => (
                      <tr key={f.href}>
                        <td className="px-4 py-2">
                          {f.planned ? (
                            <span>{f.title}（これから）</span>
                          ) : (
                            <Link href={f.href} className="text-blue-700 hover:underline">
                              {f.title}
                            </Link>
                          )}
                          {f.note && <span className="block text-xs text-gray-500">{f.note}</span>}
                        </td>
                        <td className="px-4 py-2">
                          <SupportCell id="vsto" support={f.vsto} />
                        </td>
                        <td className="px-4 py-2">
                          <SupportCell id="dna" support={f.dna} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}
      </KaisoSection>

      <KaisoSection id="update-notice" title="更新の知らせと［更新確認］">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            新しい版が出ると、Excel を起動したときに知らせが出ます（どちらの版も）。
            同じ Excel に両方の版が入っているときは、{vsto.name}の知らせだけが出ます（2 つ重ならないように）。
          </li>
          <li>
            リボンの［更新確認］は、{vsto.name}では新しい setup.exe を落として入れ直します。
            {dna.name}では<strong>配布ページを開くだけ</strong>で、自動の更新はありません。新しい xll を手で置き換えます（
            <Link href="/tools/kaiso/install/dna#update" className="text-blue-700 underline">
              手順
            </Link>
            ）。
          </li>
        </ul>
      </KaisoSection>

      <KaisoSection id="both" title="両方入れたとき">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            リボンに「{vsto.tabName}」と「{dna.tabName}」の 2 つのタブが出ます。どちらのボタンも使えます。
          </li>
          <li>
            キー（コマンド呼び出し・ブックマーク・範囲ずらし）は {vsto.name}が受けます。同じキーを 2 つの版が取り合わないようにするためです。
          </li>
          <li>
            VBA から呼ぶ名前は、{vsto.name}が <code>{vsto.vbaName}</code>、{dna.name}が <code>{dna.vbaName}</code> です（
            <Link href="/tools/kaiso/vba-api#names" className="text-blue-700 underline">
              VBA 連携
            </Link>
            ）。
          </li>
        </ul>
        <KaisoNote title="ワークシート関数について（これから）">
          {dna.name}では、セルに書いて使う関数をこれから足していきます。
          関数を使ったブックを、{dna.name}が入っていない人が開くと、そのセルは <code>#NAME?</code> になります。ブックを人に渡すときは気を付けてください。
        </KaisoNote>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
