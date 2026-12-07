"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type NavPage = { href: string; label: string };

// 今見ているページのボタンを塗りつぶして、どこを見ているか分かるようにする (2026-12-06 深見さんの要望)
function isCurrent(pathname: string, href: string) {
  const p = pathname.replace(/\/$/, "");
  if (href === "/tools/kaiso") return p === href;
  // 更新情報は、どの版のページを見ていても「更新情報」を今の場所にする
  if (href.startsWith("/tools/kaiso/releases/")) return p.startsWith("/tools/kaiso/releases/");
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

export function KaisoNavLinks({ pages, toolPages, downloadUrl }: { pages: NavPage[]; toolPages: NavPage[]; downloadUrl: string }) {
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
      <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-gray-200 pt-2 sm:gap-2">
        <span className="w-full px-1 text-xs font-medium text-gray-500 sm:w-auto">リボンの道具</span>
        {toolPages.map(button)}
      </div>
      {/* スマートフォン：一番下に横いっぱいで置く */}
      <DownloadButton url={downloadUrl} className="mt-3 flex w-full sm:hidden" />
    </nav>
  );
}
