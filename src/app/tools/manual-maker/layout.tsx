import type { ReactNode } from "react";
import Link from "next/link";
import { MmSideNav } from "./MmNav";
import "./manual-maker.css";

// マニュアルメーカー (Excel-DNA アドイン) の解説ページ。見出しの id はアドインの使い方モードが直接開くので変えない
export default function ManualMakerLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav className="mb-6 flex items-center gap-1 text-sm text-gray-500">
        <Link href="/" className="hover:text-blue-600">Home</Link><span>/</span>
        <Link href="/tools" className="hover:text-blue-600">公開ツール</Link><span>/</span>
        <Link href="/tools/manual-maker" className="hover:text-blue-600">マニュアルメーカー</Link>
      </nav>
      <div className="mm-wrap">
        <MmSideNav />
        <main className="mm-doc">{children}</main>
      </div>
    </div>
  );
}
