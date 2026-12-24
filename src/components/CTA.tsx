import Link from "next/link";
import { contactHref } from "@/lib/services";

// 記事の最後の相談案内。記事の分野に合った入口ページ（/services/...）へ案内する。

type Guide = { slug: string | null; heading: string; body: string; button: string };

const guides: Record<string, Guide> = {
  "excel-vba": {
    slug: "excel-vba",
    heading: "Excelの手作業、自動化しませんか？",
    body: "今お使いのExcelを活かして、転記・集計・帳票作成などを自動化します。前任者が作ったマクロの修正や引き継ぎにも対応します。",
    button: "Excel VBA・マクロのご依頼について",
  },
  gas: {
    slug: "gas",
    heading: "Googleスプレッドシートで業務を回しませんか？",
    body: "複数人で使う入力管理・集計・通知や、スマホから使えるGAS Webアプリを作ります。",
    button: "スプレッドシート・GASのご依頼について",
  },
  "web-app": {
    slug: "web-app",
    heading: "業務用のWebアプリを作りませんか？",
    body: "予約・記録・集計など、Excelでは使いにくくなってきた業務を、ブラウザで使えるアプリにします。",
    button: "Webアプリのご依頼について",
  },
  "desktop-app": {
    slug: "desktop-app",
    heading: "パソコンの定型作業を、専用ツールにしませんか？",
    body: "ファイルの一括処理や、データを外に出さずに使う業務ツールを、Windows向けに作ります。",
    button: "デスクトップアプリのご依頼について",
  },
  "chrome-extension": {
    slug: "chrome-extension",
    heading: "ブラウザでの繰り返し作業を減らしませんか？",
    body: "毎日の入力・転記・確認の作業を、自社で使うChrome拡張機能で楽にします。大事な操作は人が確認する設計にします。",
    button: "Chrome拡張機能のご依頼について",
  },
  "ai-consulting": {
    slug: "ai-consulting",
    heading: "業務へのAI活用、相談してみませんか？",
    body: "どの作業をAIに任せ、どこを人が確認するかの整理から、AIを使った開発の進め方までご相談に応じます。",
    button: "AI活用・業務改善のご相談について",
  },
  general: {
    slug: null,
    heading: "この技術で業務改善しませんか？",
    body: "Excel VBA・GAS・Webアプリ・デスクトップアプリなどから、業務に合う道具を選んで自動化ツールを作ります。",
    button: "ご依頼・ご相談について",
  },
};

const categoryToService: Record<string, string> = {
  vba: "excel-vba",
  vsto: "excel-vba",
  gas: "gas",
  nextjs: "web-app",
  vanillajs: "web-app",
  wix: "web-app",
  seo: "web-app",
  electron: "desktop-app",
  wpf: "desktop-app",
  "python-windows": "desktop-app",
  powershell: "desktop-app",
  codex: "ai-consulting",
  "design-philosophy": "ai-consulting",
  "code-analysis": "ai-consulting",
};

function pickGuide(category?: string, tags: string[] = []): Guide {
  if (tags.includes("Chrome拡張機能") || tags.includes("ブックマークレット")) {
    return guides["chrome-extension"];
  }
  const key = category ? categoryToService[category] : undefined;
  return guides[key ?? "general"];
}

export default function CTA({ category, tags }: { category?: string; tags?: string[] }) {
  const guide = pickGuide(category, tags);
  const name = guide.slug ?? "general";
  const servicePath = guide.slug ? `/services/${guide.slug}` : "/services";

  return (
    <section className="bg-blue-50 border border-blue-100 rounded-lg p-6 my-8">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{guide.heading}</h3>
      <p className="text-sm text-gray-600 mb-2 leading-7">{guide.body}</p>
      <p className="text-sm text-gray-600 mb-4 leading-7">
        「こんなことできる？」というご相談だけでもお気軽にどうぞ。ご相談とお見積りは無料です。
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Link prefetch={false}
          href={servicePath}
          data-cta={`article_service_${name}`}
          className="inline-block text-sm text-white bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded transition-colors"
        >
          {guide.button} &rarr;
        </Link>
        <a
          href={contactHref(`article_${name}`, "article_cta")}
          data-cta={`article_consult_${name}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-blue-700 hover:underline"
        >
          すぐに無料相談する
        </a>
      </div>
    </section>
  );
}
