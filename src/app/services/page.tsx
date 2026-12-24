import type { Metadata } from "next";
import Link from "next/link";
import { getAllServices } from "@/lib/services";
import { SITE_URL } from "@/lib/seo";
import { PriceAndSteps, ServiceBreadcrumb, ServiceCTA } from "@/components/ServiceParts";

const TITLE = "業務の自動化・システム開発のご依頼・ご相談";
const DESCRIPTION =
  "業務の困りごとをお聞きして、Excel VBA・Googleスプレッドシート（GAS）・Webアプリ・デスクトップアプリ・Chrome拡張機能の中から合う道具を選んで作ります。AI活用のご相談にも対応。累計900件超の開発実績、ご相談とお見積りは無料です。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services" },
};

const choose = [
  { when: "社内の数人が、今もExcelで仕事をしている", tool: "Excel VBA・マクロ", slug: "excel-vba" },
  { when: "複数の人や拠点、スマホから入力したい", tool: "Googleスプレッドシート・GAS", slug: "gas" },
  { when: "社外の人も使う、利用者が多い", tool: "Webアプリ", slug: "web-app" },
  { when: "データを外に出せない、ファイルを大量に処理する", tool: "デスクトップアプリ", slug: "desktop-app" },
  { when: "ブラウザでの入力・転記を毎日繰り返している", tool: "Chrome拡張機能", slug: "chrome-extension" },
  { when: "AIをどこに使えばよいか分からない", tool: "AI活用・業務改善の相談", slug: "ai-consulting" },
];

export default function ServicesPage() {
  const services = getAllServices();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Softex Celware",
    url: "https://www.softex-celware.com/",
    description: DESCRIPTION,
    areaServed: "JP",
    founder: { "@type": "Person", name: "深見 祐士" },
    sameAs: [SITE_URL, "https://coconala.com/users/737430"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: TITLE,
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.description,
          url: `${SITE_URL}/services/${s.slug}`,
        },
      })),
    },
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ServiceBreadcrumb />

      <header className="mb-10">
        <h1 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
          業務の困りごとをお聞きして、合う道具で作ります
        </h1>
        <div className="space-y-3 text-base leading-8 text-gray-700">
          <p>
            「毎月の集計に何日もかかる」「同じ内容を何度も転記している」といった手作業を、自動化するお手伝いをしています。
          </p>
          <p>
            Excel VBA、Googleスプレッドシート（GAS）、Webアプリ、デスクトップアプリ、Chrome拡張機能の中から、
            使う人や業務に合うものを選んで作ります。どれで作るべきか分からない段階でも、今の作業をお聞きしながら一緒に決めます。
          </p>
          <p>
            これまでに900件を超える業務ツールの開発に対応してきました（2026年10月時点）。
          </p>
        </div>
      </header>

      <section className="mb-12">
        <h2 className="mb-4 text-xl font-bold text-gray-900">どれで作るのがよいか（目安）</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-gray-300 text-left text-gray-600">
                <th className="py-2 pr-4 font-medium">こんなとき</th>
                <th className="py-2 font-medium">向いている道具</th>
              </tr>
            </thead>
            <tbody>
              {choose.map((c) => (
                <tr key={c.slug} className="border-b border-gray-200">
                  <td className="py-3 pr-4 text-gray-700">{c.when}</td>
                  <td className="py-3">
                    <Link prefetch={false} href={`/services/${c.slug}`} className="font-medium text-blue-600 hover:underline">
                      {c.tool}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm leading-7 text-gray-600">
          あくまで目安です。実際には、使う人数、予算、今使っているファイルやシステムを伺ってから、
          いちばん手間とお金のかからない形をご提案します。
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 text-xl font-bold text-gray-900">対応しているご依頼</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((s) => (
            <Link prefetch={false}
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group block rounded-lg border border-gray-200 p-5 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
            >
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-700">{s.name}</h3>
              <p className="mt-2 text-sm leading-7 text-gray-600">{s.lead[0]}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 text-xl font-bold text-gray-900">これまでの実績</h2>
        <ul className="list-disc space-y-2 pl-6 text-sm leading-7 text-gray-700">
          <li>業務ツールの開発実績は累計900件超（2026年10月時点）。</li>
          <li>
            多いご依頼は、既存システムの改修・保守、作業の自動化、書類・帳票の作成、データの入力・転記、
            業務システムの新規開発、シフト・予定の管理など。
          </li>
          <li>
            スキルマーケット「ココナラ」のIT・プログラミング・開発カテゴリで、実績1位（約5000件中）。
          </li>
          <li>Excel VBAの開発で培った技術をまとめた書籍を、技術評論社から出版（2024年）。</li>
          <li>
            作ったものの一部は
            <Link prefetch={false} href="/cases" className="text-blue-600 hover:underline">開発事例</Link>
            で、使っている技術は
            <Link prefetch={false} href="/articles" className="text-blue-600 hover:underline">技術記事</Link>
            で公開しています。
          </li>
        </ul>
        <p className="mt-4 text-sm leading-7 text-gray-700">
          代表：深見 祐士（Softex Celware）
        </p>
      </section>

      <PriceAndSteps />
      <ServiceCTA campaign="service_top" />
    </div>
  );
}
