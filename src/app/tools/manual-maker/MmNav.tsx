"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// 配布ページ (左の一覧の「ダウンロード」の行き先)
const MM_DOWNLOAD_URL = "https://yujifukami.github.io/IKI-ManualMaker/";

// マニュアルメーカーの解説ページの並び (原稿の左の一覧と同じ順)
export const mmPages = [
  { name: "index", href: "/tools/manual-maker", label: "概要" },
  { name: "install", href: "/tools/manual-maker/install", label: "導入・更新・外し方" },
  { name: "quickstart", href: "/tools/manual-maker/quickstart", label: "クイックスタート" },
  { name: "screenshot", href: "/tools/manual-maker/screenshot", label: "スクショを貼る" },
  { name: "shapes", href: "/tools/manual-maker/shapes", label: "赤枠・吹き出し・図形" },
  { name: "toc", href: "/tools/manual-maker/toc", label: "目次・区切り線・地図" },
  { name: "export", href: "/tools/manual-maker/export", label: "PDF・画像にして渡す" },
  { name: "keys", href: "/tools/manual-maker/keys", label: "キーの一覧・設定・困ったとき" },
] as const;

export function MmSideNav() {
  const pathname = usePathname();
  return (
    <nav className="mm-side" aria-label="ページ一覧">
      <b>マニュアルメーカー</b>
      <a className="get" href={MM_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer">
        ダウンロード
      </a>
      {mmPages.map((p) => {
        const now = pathname === p.href;
        return (
          <Link key={p.name} href={p.href} className={now ? "now" : undefined} aria-current={now ? "page" : undefined}>
            {p.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function MmPager({ current }: { current: string }) {
  const i = mmPages.findIndex((p) => p.name === current);
  const prev = i > 0 ? mmPages[i - 1] : null;
  const next = i >= 0 && i < mmPages.length - 1 ? mmPages[i + 1] : null;
  return (
    <div className="mm-pn">
      <span>{prev && <>← <Link href={prev.href}>{prev.label}</Link></>}</span>
      <span>{next && <><Link href={next.href}>{next.label}</Link> →</>}</span>
    </div>
  );
}
