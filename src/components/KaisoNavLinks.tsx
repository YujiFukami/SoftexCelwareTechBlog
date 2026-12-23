"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { editions, editionsOf, findEditionFeature } from "@/lib/kaisoEditions";
import { EditionBadges } from "./KaisoEditionBadges";

type NavPage = { href: string; label: string };
type ToolItem = NavPage & { icon: string };
type ToolGroup = { label: string; items: ToolItem[] };

// 今見ているページのボタンを塗りつぶして、どこを見ているか分かるようにする (2026-12-06 深見さんの要望)
function isCurrent(pathname: string, href: string) {
  const p = pathname.replace(/\/$/, "");
  if (href === "/tools/kaiso") return p === href;
  // 更新情報は、どの版のページを見ていても「更新情報」を今の場所にする
  if (href.startsWith("/tools/kaiso/releases/")) return p.startsWith("/tools/kaiso/releases/");
  // インストールは、VSTO 版・DNA 版のどちらのページでも「インストール」を今の場所にする
  if (href === "/tools/kaiso/install") return p === href || p.startsWith(href + "/");
  return p === href;
}

// ボタンの見た目 (2026-12-07 深見さんの要望)
// - スマートフォンでも縦に 1 列に並ばないよう、文字は折り返さず、狭い画面では小さめにする
// - カーソルを当てると少し浮き、押すと沈む。押してから次のページが出るまでは「読み込み中」の印を出す
const base =
  "relative inline-flex items-center whitespace-nowrap rounded border px-2.5 py-1 text-xs transition duration-150 ease-out sm:px-3 sm:py-1.5 sm:text-sm " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-1 active:translate-y-0 active:scale-95";
const normal =
  "border-gray-200 bg-white font-medium text-gray-700 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md";
const current = "border-blue-600 bg-blue-600 font-bold text-white shadow-sm";
const pendingCls = "border-blue-400 bg-blue-100 font-medium text-blue-700 animate-pulse";

function NavButton({
  page,
  isHere,
  pending,
  onGo,
}: {
  page: NavPage;
  isHere: boolean;
  pending: boolean;
  onGo: (href: string) => void;
}) {
  return (
    <Link
      href={page.href}
      aria-current={isHere ? "page" : undefined}
      onClick={(e) => {
        if (isHere || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        onGo(page.href);
      }}
      className={`${base} ${isHere ? current : pending ? pendingCls : normal}`}
    >
      {isHere && <span className="mr-1" aria-hidden>●</span>}
      {pending && (
        <span
          className="mr-1.5 inline-block h-3 w-3 animate-spin rounded-full border-2 border-blue-600 border-t-transparent"
          aria-hidden
        />
      )}
      {page.label}
    </Link>
  );
}

// リボンの道具のボタン：本物のリボンのように、上に絵・下に名前 (2026-12-22 深見さんの要望)
// 「便利な道具」のページの中の節 (#events など) へ行くボタンは、ページの場所だけで今の場所を決める
function toolIsHere(pathname: string, href: string) {
  return pathname.replace(/\/$/, "") === href.split("#")[0];
}

function ToolButton({
  item,
  isHere,
  pending,
  onGo,
}: {
  item: ToolItem;
  isHere: boolean;
  pending: boolean;
  onGo: (href: string) => void;
}) {
  return (
    <Link
      href={item.href}
      aria-current={isHere ? "page" : undefined}
      title={item.label.replace("\n", "")}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        if (!isHere) onGo(item.href);
      }}
      className={
        "group flex w-[4.25rem] flex-col items-center gap-1 rounded border px-1 pb-1 pt-1.5 text-center transition duration-150 ease-out sm:w-[4.75rem] " +
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 active:scale-95 " +
        (isHere
          ? "border-blue-500 bg-blue-100 text-blue-800 shadow-inner"
          : pending
            ? "animate-pulse border-blue-300 bg-blue-50 text-blue-700"
            : "border-transparent text-gray-700 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 hover:shadow-sm")
      }
    >
      <span className="flex h-8 w-8 items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.icon} alt="" width={32} height={32} className="max-h-8 max-w-8 object-contain" />
      </span>
      <span className={"whitespace-pre-line text-[11px] leading-[1.3] sm:text-xs " + (isHere ? "font-bold" : "font-medium")}>{item.label}</span>
      {/* 版の札 (小さく。ボタンの幅は変えない) */}
      <ToolEditionBadges href={item.href} />
    </Link>
  );
}

function ToolEditionBadges({ href }: { href: string }) {
  const f = findEditionFeature(href);
  if (!f) return null;
  return <EditionBadges ids={editionsOf(f)} size="xs" className="mt-auto pt-0.5" />;
}

function DownloadButton({ url, className }: { url: string; className: string }) {
  // 外のサイト (配布ページ) へ行くボタン。ページのボタンと見間違えないよう、緑の枠と ↗ を付ける
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={
        "items-center justify-center gap-1 whitespace-nowrap rounded border-2 border-emerald-600 bg-white px-3 py-1.5 text-sm font-bold text-emerald-700 " +
        "transition duration-150 ease-out hover:-translate-y-0.5 hover:bg-emerald-50 hover:shadow-md active:translate-y-0 active:scale-95 " +
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-1 " +
        className
      }
    >
      ダウンロード（配布ページ）<span aria-hidden>↗</span>
    </a>
  );
}

export function KaisoNavLinks({ pages, toolGroups, downloadUrl }: { pages: NavPage[]; toolGroups: ToolGroup[]; downloadUrl: string }) {
  const pathname = usePathname() ?? "";
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  // ページが変わったら「読み込み中」の印を消す
  useEffect(() => setPendingHref(null), [pathname]);

  const button = (page: NavPage) => (
    <NavButton
      key={page.href}
      page={page}
      isHere={isCurrent(pathname, page.href)}
      pending={pendingHref === page.href}
      onGo={setPendingHref}
    />
  );

  return (
    <nav className="mb-8 rounded-lg border border-gray-200 bg-gray-50 p-2.5 sm:p-3" aria-label="階層化フォームの使い方のページ">
      <div className="flex items-start gap-3">
        <div className="flex flex-1 flex-wrap gap-1.5 sm:gap-2">{pages.map(button)}</div>
        {/* パソコン：右上に置く */}
        <DownloadButton url={downloadUrl} className="hidden shrink-0 sm:inline-flex" />
      </div>
      <div className="mt-2 border-t border-gray-200 pt-2">
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-1">
          <p className="text-xs font-medium text-gray-500">リボンの道具（Excel の「階層化」「階層化 DNA」タブと同じ並び。押すと使い方のページへ）</p>
          {/* 札の見方。札の色・字は src/lib/kaisoEditions.ts */}
          <Link href="/tools/kaiso/editions" className="inline-flex items-center gap-1.5 text-[11px] text-gray-500 hover:text-blue-700">
            <span className="inline-flex items-center gap-1">
              <EditionBadges ids={["vsto"]} size="xs" />
              {editions.vsto.name}
            </span>
            <span className="inline-flex items-center gap-1">
              <EditionBadges ids={["dna"]} size="xs" />
              {editions.dna.name}
            </span>
            <span className="underline">で使えます（違い）</span>
          </Link>
        </div>
        <div className="flex flex-wrap gap-y-2 rounded-md border border-gray-200 bg-white py-1.5">
          {toolGroups.map((g) => (
            <div key={g.label} className="flex flex-col border-r border-gray-200 px-1 last:border-r-0">
              <div className="flex flex-1 items-stretch gap-0.5">
                {g.items.map((item) => (
                  <ToolButton
                    key={item.href}
                    item={item}
                    isHere={toolIsHere(pathname, item.href)}
                    pending={pendingHref === item.href}
                    onGo={setPendingHref}
                  />
                ))}
              </div>
              <p className="mt-1 text-center text-[11px] text-gray-500">{g.label}</p>
            </div>
          ))}
        </div>
      </div>
      {/* スマートフォン：一番下に横いっぱいで置く */}
      <DownloadButton url={downloadUrl} className="mt-3 flex w-full sm:hidden" />
    </nav>
  );
}
