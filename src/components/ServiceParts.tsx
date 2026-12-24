import Link from "next/link";
import { commonPeriod, commonPrice, contactHref, FLOW_URL, steps } from "@/lib/services";

export function ServiceCTA({ campaign, title }: { campaign: string; title?: string }) {
  return (
    <section className="my-10 rounded-lg border border-blue-100 bg-blue-50 p-6">
      <h2 className="mb-2 text-lg font-semibold text-gray-800">
        {title ?? "まずは「これ、自動化できますか？」から"}
      </h2>
      <p className="mb-4 text-sm leading-7 text-gray-600">
        整理してからでなくて大丈夫です。今の作業をお聞きして、自動化できるか、どこまでできるか、
        おおよその費用をお伝えします。ご相談とお見積りは無料で、無理な営業はしません。
      </p>
      <a
        href={contactHref(campaign)}
        data-cta={campaign}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block rounded bg-blue-600 px-5 py-2 text-sm text-white transition-colors hover:bg-blue-700"
      >
        無料で相談する（オンライン可） &rarr;
      </a>
    </section>
  );
}

export function PriceAndSteps() {
  return (
    <>
      <section className="mt-12">
        <h2 className="mb-4 text-xl font-bold text-gray-900">費用と期間の目安</h2>
        <table className="w-full text-sm">
          <tbody>
            {commonPrice.map((p) => (
              <tr key={p.label} className="border-b border-gray-200">
                <th className="py-3 pr-4 text-left font-medium text-gray-700">{p.label}</th>
                <td className="py-3 text-gray-900">{p.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-sm leading-7 text-gray-600">
          {commonPeriod}
          ご予算が決まっている場合は、その範囲でできることをご提案します。
        </p>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-xl font-bold text-gray-900">ご依頼の流れ</h2>
        <ol className="space-y-4">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                {i + 1}
              </span>
              <div>
                <p className="font-semibold text-gray-800">{s.title}</p>
                <p className="mt-1 text-sm leading-7 text-gray-600">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm">
          <a href={FLOW_URL} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
            詳しい取引の流れ（公式サイト） &rarr;
          </a>
        </p>
      </section>
    </>
  );
}

export function ServiceBreadcrumb({ current }: { current?: string }) {
  return (
    <nav className="mb-6 flex items-center gap-1 text-sm text-gray-500">
      <Link prefetch={false} href="/" className="hover:text-blue-600">Home</Link>
      <span>/</span>
      {current ? (
        <>
          <Link prefetch={false} href="/services" className="hover:text-blue-600">ご依頼・ご相談</Link>
          <span>/</span>
          <span className="text-gray-700">{current}</span>
        </>
      ) : (
        <span className="text-gray-700">ご依頼・ご相談</span>
      )}
    </nav>
  );
}
