import Link from "next/link";
import { dnaTestStatus, kaisoReportHref } from "@/lib/kaisoEditions";
import { EditionBadges } from "@/components/KaisoEditionBadges";

/** DNA 版の動作確認の状況。中身は src/lib/kaisoEditions.ts の dnaTestStatus */
export function KaisoDnaStatus() {
  const { asOf, tested, notYet } = dnaTestStatus;

  if (notYet.length === 0) {
    return (
      <p className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
        <EditionBadges ids={["dna"]} />
        動作確認済み（{asOf} 時点）：{tested.join("、")}
      </p>
    );
  }

  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 p-5">
      <h3 className="mb-2 flex flex-wrap items-center gap-2 text-base font-bold text-gray-900">
        <EditionBadges ids={["dna"]} />
        動作確認の状況（{asOf} 時点）
      </h3>
      <div className="space-y-2 text-sm leading-7 text-gray-700">
        <p>
          <span className="font-bold">確かめた環境：</span>
          {tested.join("、")}
        </p>
        <div>
          <p className="font-bold">まだ確かめていない環境：</p>
          <ul className="list-disc pl-5">
            {notYet.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
        <p>
          これらの環境での動作は保証していません。うまく動かないときは、お手数ですが
          <Link href={kaisoReportHref} className="text-blue-700 underline hover:text-blue-900">
            お問い合わせ（ご意見・ご要望）
          </Link>
          からご報告ください。いただいた報告をもとに直します。確かめが済んだら、この案内を書き直します。
        </p>
      </div>
    </div>
  );
}
