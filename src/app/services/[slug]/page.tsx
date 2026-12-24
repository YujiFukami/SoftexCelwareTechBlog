import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllServices, getServiceBySlug } from "@/lib/services";
import { getCaseBySlug } from "@/lib/cases";
import { getAllArticles } from "@/lib/articles";
import { SITE_URL } from "@/lib/seo";
import { PriceAndSteps, ServiceBreadcrumb, ServiceCTA } from "@/components/ServiceParts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const cases = service.caseSlugs
    .map((s) => getCaseBySlug(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const all = getAllArticles();
  const articles = service.articlePaths
    .map((p) => all.find((a) => `${a.category}/${a.slug}` === p))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  const others = getAllServices().filter((s) => s.slug !== service.slug);

  const pageUrl = `${SITE_URL}/services/${service.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.description,
      url: pageUrl,
      areaServed: "JP",
      provider: {
        "@type": "ProfessionalService",
        name: "Softex Celware",
        url: "https://www.softex-celware.com/",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "ご依頼・ご相談", item: `${SITE_URL}/services` },
        { "@type": "ListItem", position: 3, name: service.name, item: pageUrl },
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ServiceBreadcrumb current={service.name} />

      <header className="mb-10">
        <h1 className="mb-4 text-2xl font-bold text-gray-900 md:text-3xl">{service.title}</h1>
        <div className="space-y-3 text-base leading-8 text-gray-700">
          {service.lead.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
      </header>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-bold text-gray-900">こんな困りごとはありませんか</h2>
        <ul className="list-disc space-y-1 pl-6 text-gray-700">
          {service.troubles.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-bold text-gray-900">できること</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {service.canDo.map((c) => (
            <div key={c.title} className="rounded-lg border border-gray-200 p-4">
              <h3 className="font-semibold text-gray-800">{c.title}</h3>
              <p className="mt-1 text-sm leading-7 text-gray-600">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-bold text-gray-900">向いている場面・別の道具を勧める場面</h2>
        <p className="leading-8 text-gray-700">{service.fit}</p>
        <p className="mt-3 leading-8 text-gray-700">{service.notFit}</p>
        <p className="mt-3 text-sm">
          <Link prefetch={false} href="/services" className="text-blue-600 hover:underline">
            どれで作るのがよいかの目安を見る &rarr;
          </Link>
        </p>
      </section>

      <ServiceCTA campaign={`service_${service.slug}`} />

      {cases.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-bold text-gray-900">開発事例</h2>
          <ul className="space-y-3">
            {cases.map((c) => (
              <li key={c.slug}>
                <Link prefetch={false} href={`/cases/${c.slug}`} className="group block rounded-lg border border-gray-200 p-4 hover:border-blue-300">
                  <span className="font-semibold text-gray-900 group-hover:text-blue-700">{c.title}</span>
                  <span className="mt-1 block text-sm leading-7 text-gray-600">{c.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mb-10">
        <h2 className="mb-2 text-xl font-bold text-gray-900">この分野の技術記事</h2>
        <p className="mb-4 text-sm leading-7 text-gray-600">
          実際の開発で使っている技術を、コード付きで公開しています。
        </p>
        <ul className="list-disc space-y-2 pl-6">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link prefetch={false} href={`/articles/${a.category}/${a.slug}`} className="text-blue-600 hover:underline">
                {a.title}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          {service.articleCategories.map((c) => (
            <Link prefetch={false} key={c.href} href={c.href} className="rounded bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700">
              {c.label} &rarr;
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-bold text-gray-900">よくあるご質問</h2>
        <dl className="space-y-5">
          {service.faq.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold text-gray-800">Q. {f.q}</dt>
              <dd className="mt-1 leading-8 text-gray-700">A. {f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <PriceAndSteps />
      <ServiceCTA campaign={`service_${service.slug}`} />

      <section className="mt-10">
        <h2 className="mb-3 text-lg font-bold text-gray-900">ほかのご依頼</h2>
        <div className="flex flex-wrap gap-2">
          {others.map((s) => (
            <Link prefetch={false} key={s.slug} href={`/services/${s.slug}`} className="rounded border border-gray-200 px-3 py-1 text-sm text-gray-700 hover:border-blue-300 hover:text-blue-700">
              {s.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
