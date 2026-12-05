import Link from "next/link";
import type { ReactNode } from "react";

const pages = [
  { href: "/tools/kaiso", label: "概要" },
  { href: "/tools/kaiso/install", label: "インストール" },
  { href: "/tools/kaiso/quickstart", label: "クイックスタート" },
  { href: "/tools/kaiso/features/overview", label: "画面構成" },
  { href: "/tools/kaiso/features/analysis", label: "解析" },
  { href: "/tools/kaiso/features/hierarchy", label: "階層ビュー" },
  { href: "/tools/kaiso/features/search", label: "検索" },
  { href: "/tools/kaiso/features/external-ref", label: "外部参照" },
  { href: "/tools/kaiso/features/analytics", label: "分析" },
  { href: "/tools/kaiso/features/module-graph", label: "関係図" },
  { href: "/tools/kaiso/features/command", label: "コマンド欄" },
  { href: "/tools/kaiso/customize", label: "設定" },
  { href: "/tools/kaiso/vba-api", label: "VBA連携" },
  { href: "/tools/kaiso/troubleshoot", label: "FAQ" },
  { href: "/tools/kaiso/releases/v3-1-0-58", label: "更新情報" },
];

// リボンの「ツール」グループの機能 (v3.1.0.58〜)
const toolPages = [
  { href: "/tools/kaiso/features/ribbon-editor", label: "リボンエディター" },
  { href: "/tools/kaiso/features/name-list", label: "名前定義の一覧" },
  { href: "/tools/kaiso/features/formula-flow", label: "数式の流れ" },
  { href: "/tools/kaiso/features/sheet-map", label: "シートの地図" },
  { href: "/tools/kaiso/features/tools", label: "便利な道具" },
];

export function KaisoToolNav() {
  return (
    <nav className="mb-8 rounded-lg border border-gray-200 bg-gray-50 p-3">
      <div className="flex flex-wrap gap-2">
        {pages.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            className="rounded border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
          >
            {page.label}
          </Link>
        ))}
        <a
          href="https://yujifukami.github.io/IKI-Kaiso-VSTO/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          ダウンロード
        </a>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-gray-200 pt-2">
        <span className="px-1 text-xs font-medium text-gray-500">ツール</span>
        {toolPages.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            className="rounded border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
          >
            {page.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function KaisoImage({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      <a href={src} target="_blank" rel="noopener noreferrer">
        <img src={src} alt={alt} className="h-auto w-full" />
      </a>
      <figcaption className="border-t border-gray-100 px-4 py-3 text-sm leading-6 text-gray-600">
        {caption}
      </figcaption>
    </figure>
  );
}

// 使い方ページの共通の枠 (v3.1.0.58 で足したページで使う)
export function KaisoGuidePage({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav className="mb-6 flex items-center gap-1 text-sm text-gray-500">
        <Link href="/" className="hover:text-blue-600">Home</Link><span>/</span>
        <Link href="/tools" className="hover:text-blue-600">公開ツール</Link><span>/</span>
        <Link href="/tools/kaiso" className="hover:text-blue-600">階層化フォーム</Link>
      </nav>
      <header className="mb-8">
        <p className="mb-2 text-sm font-medium text-blue-600">{eyebrow}</p>
        <h1 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">{title}</h1>
        <div className="max-w-3xl text-base leading-8 text-gray-700">{lead}</div>
      </header>
      <KaisoToolNav />
      {children}
    </div>
  );
}

export function KaisoSection({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mb-10 scroll-mt-24">
      <h2 className="mb-4 border-l-4 border-blue-600 pl-3 text-2xl font-bold text-gray-900">{title}</h2>
      <div className="space-y-4 text-base leading-8 text-gray-700">{children}</div>
    </section>
  );
}

export function KaisoSteps({ steps }: { steps: ReactNode[] }) {
  return (
    <ol className="space-y-3">
      {steps.map((step, i) => (
        <li key={i} className="flex gap-3 rounded-lg border border-gray-200 bg-white p-4">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">{i + 1}</span>
          <div className="text-sm leading-7 text-gray-700">{step}</div>
        </li>
      ))}
    </ol>
  );
}

export function KaisoNote({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-lg border border-blue-100 bg-blue-50 p-5">
      <h3 className="mb-2 text-base font-bold text-gray-900">{title}</h3>
      <div className="text-sm leading-7 text-gray-700">{children}</div>
    </div>
  );
}

export function KaisoCode({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto rounded-lg bg-gray-900 p-4 text-sm leading-6 text-gray-100"><code>{children}</code></pre>
  );
}

// 操作の様子の短い動画 (音なし・くり返し)。poster は動画の最初の絵の代わりの静止画
export function KaisoVideo({ src, poster, caption }: { src: string; poster?: string; caption: string }) {
  return (
    <figure className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      <video
        src={src}
        poster={poster}
        className="h-auto w-full"
        autoPlay
        loop
        muted
        playsInline
        controls
        preload="metadata"
      />
      <figcaption className="border-t border-gray-100 px-4 py-3 text-sm leading-6 text-gray-600">{caption}</figcaption>
    </figure>
  );
}
