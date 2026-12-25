import Link from "next/link";
import type { ReactNode } from "react";
import { KaisoNavLinks } from "./KaisoNavLinks";
import { PageEditionBadges } from "./KaisoPageEditionBadges";
import { distributionTopUrl, editions, type EditionId } from "@/lib/kaisoEditions";
import { EditionBadges, FeatureEditionBadges } from "./KaisoEditionBadges";

const pages = [
  { href: "/tools/kaiso", label: "概要" },
  { href: "/tools/kaiso/editions", label: "2つの版" },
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
  { href: "/tools/kaiso/releases/v3-1-0-65", label: "更新情報" },
];

// リボンの「階層化」タブの道具。本物のリボンと同じグループ・順番・絵で並べる (2026-12-22 深見さんの要望)
// 絵は public/tools/kaiso/ribbon-icons/ (アドインの RibbonIcons の案C。リボンエディター・範囲ずらしはリボンの写真から切り出し、セルの色は 3 色の札)
const I = (name: string) => `/tools/kaiso/ribbon-icons/${name}.png`;
const toolGroups = [
  {
    label: "VBA",
    items: [
      { href: "/tools/kaiso/features/ribbon-editor", label: "リボン\nエディター", icon: I("ribbonEditor") },
      { href: "/tools/kaiso/features/button-macros", label: "ボタンの\nマクロ", icon: I("buttonMacros") },
      { href: "/tools/kaiso/features/command-launcher", label: "コマンド\n呼び出し", icon: I("commandLauncher") },
    ],
  },
  {
    label: "ウィンドウ",
    items: [{ href: "/tools/kaiso/features/window-tools", label: "ウィンドウ", icon: I("window") }],
  },
  {
    label: "シートを見る",
    items: [
      { href: "/tools/kaiso/features/formula-flow", label: "数式の\n流れ", icon: I("formulaFlow") },
      { href: "/tools/kaiso/features/sheet-map", label: "シートの\n地図", icon: I("sheetMap") },
      { href: "/tools/kaiso/features/sheet-links", label: "シートの\nつながり", icon: I("sheetLinks") },
      { href: "/tools/kaiso/features/name-list", label: "名前定義の\n一覧", icon: I("nameList") },
      { href: "/tools/kaiso/features/tools#column-numbers", label: "列の\n番号", icon: I("columnNumbers") },
      { href: "/tools/kaiso/features/cell-locks", label: "ロックした\nセル", icon: I("cellLocks") },
      { href: "/tools/kaiso/features/hidden-ranges", label: "隠した\n行・列", icon: I("hiddenRanges") },
    ],
  },
  {
    label: "便利な道具",
    items: [
      { href: "/tools/kaiso/features/tools#events", label: "イベント", icon: I("events") },
      { href: "/tools/kaiso/features/tools#range-image", label: "範囲を画像\nで保存", icon: I("rangeImage") },
      { href: "/tools/kaiso/features/bookmark", label: "ブック\nマーク", icon: I("bookmark") },
    ],
  },
  {
    label: "セル操作",
    items: [{ href: "/tools/kaiso/features/cell-slide", label: "範囲\nずらし", icon: I("cellSlide") }],
  },
  {
    label: "セルの色",
    items: [{ href: "/tools/kaiso/features/cell-color", label: "セルの色", icon: I("cellColor") }],
  },
  {
    label: "ヘルプ",
    items: [
      { href: "/tools/kaiso/releases/v3-1-0-59#help-mode", label: "使い方\nモード", icon: I("helpMode") },
      { href: "/tools/kaiso/features/feedback", label: "ご意見・\nご要望", icon: I("feedback") },
      { href: "/tools/kaiso/features/whats-new", label: "更新\n情報", icon: I("whatsNew") },
    ],
  },
];

export function KaisoToolNav() {
  return <KaisoNavLinks pages={pages} toolGroups={toolGroups} downloadUrl={distributionTopUrl} />;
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
        <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2">
          <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">{title}</h1>
          {/* 版の札 (表 src/lib/kaisoEditions.ts にあるページだけ) */}
          <PageEditionBadges />
        </div>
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
  edition,
  children,
}: {
  id?: string;
  title: string;
  // 見出しの横に版の札を出すとき：src/lib/kaisoEditions.ts の表の行の場所 (更新情報の項目など。"#shared" は両方の版に共通の変更)
  edition?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mb-10 scroll-mt-24">
      <h2 className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-l-4 border-blue-600 pl-3 text-2xl font-bold text-gray-900">
        <span>{title}</span>
        {edition && <FeatureEditionBadges href={edition} />}
      </h2>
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

// インストールのページの上の切り替え (VSTO 版／DNA 版)。今のページの版を塗る
export function KaisoInstallSwitch({ current }: { current: EditionId }) {
  const items: { id: EditionId; href: string }[] = [
    { id: "vsto", href: "/tools/kaiso/install" },
    { id: "dna", href: "/tools/kaiso/install/dna" },
  ];
  return (
    <div className="mb-8">
      <div className="grid gap-3 sm:grid-cols-2" role="tablist" aria-label="版を選ぶ">
        {items.map(({ id, href }) => {
          const e = editions[id];
          const here = id === current;
          return (
            <Link
              key={id}
              href={href}
              role="tab"
              aria-selected={here}
              className={
                "flex items-center gap-3 rounded-lg border-2 p-4 transition " +
                (here ? e.softClass + " shadow-sm" : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50")
              }
            >
              <EditionBadges ids={[id]} size="md" />
              <span>
                <span className="block font-bold">{e.longName}のインストール</span>
                <span className="block text-xs text-gray-600">{e.downloadHint}</span>
              </span>
              {here && <span className="ml-auto text-xs font-bold" aria-hidden>表示中</span>}
            </Link>
          );
        })}
      </div>
      <p className="mt-2 text-xs text-gray-500">
        どちらを入れるか迷ったら <Link href="/tools/kaiso/editions" className="text-blue-700 underline">VSTO 版と DNA 版の違い</Link> を見てください。
      </p>
    </div>
  );
}

// 写真をまだ撮っていない所の印 (撮れたら KaisoImage に置き換える)
export function KaisoPhotoPending({ what }: { what: string }) {
  return (
    <div className="flex min-h-32 flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center">
      <p className="text-sm font-bold text-gray-500">写真は準備中です</p>
      <p className="text-xs text-gray-500">{what}</p>
    </div>
  );
}
