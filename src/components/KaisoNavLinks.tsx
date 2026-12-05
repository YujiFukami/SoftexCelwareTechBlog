"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavPage = { href: string; label: string };

// 今見ているページのボタンを塗りつぶして、どこを見ているか分かるようにする (2026-12-06 深見さんの要望)
function isCurrent(pathname: string, href: string) {
  const p = pathname.replace(/\/$/, "");
  if (href === "/tools/kaiso") return p === href;
  // 更新情報は、どの版のページを見ていても「更新情報」を今の場所にする
  if (href.startsWith("/tools/kaiso/releases/")) return p.startsWith("/tools/kaiso/releases/");
  return p === href;
}

function NavButton({ page, current }: { page: NavPage; current: boolean }) {
  return (
    <Link
      href={page.href}
      aria-current={current ? "page" : undefined}
      className={
        current
          ? "rounded border border-blue-600 bg-blue-600 px-3 py-1.5 text-sm font-bold text-white shadow-sm"
          : "rounded border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
      }
    >
      {current && <span className="mr-1" aria-hidden>●</span>}
      {page.label}
    </Link>
  );
}

export function KaisoNavLinks({ pages, toolPages, downloadUrl }: { pages: NavPage[]; toolPages: NavPage[]; downloadUrl: string }) {
  const pathname = usePathname() ?? "";
  return (
    <nav className="mb-8 rounded-lg border border-gray-200 bg-gray-50 p-3" aria-label="階層化フォームの使い方のページ">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-1 flex-wrap gap-2">
          {pages.map((page) => (
            <NavButton key={page.href} page={page} current={isCurrent(pathname, page.href)} />
          ))}
        </div>
        {/* 外のサイト (配布ページ) へ行くボタン。ページのボタンと見間違えないよう、離して置き、緑の枠と ↗ を付ける */}
        <a
          href={downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded border-2 border-emerald-600 bg-white px-3 py-1 text-sm font-bold text-emerald-700 hover:bg-emerald-50"
        >
          ダウンロード（配布ページ）↗
        </a>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-gray-200 pt-2">
        <span className="px-1 text-xs font-medium text-gray-500">リボンの道具</span>
        {toolPages.map((page) => (
          <NavButton key={page.href} page={page} current={isCurrent(pathname, page.href)} />
        ))}
      </div>
    </nav>
  );
}
