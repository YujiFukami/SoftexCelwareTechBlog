import type { ReactNode } from "react";
import "./kaiso-ui.css";

// 階層化フォームの使い方のページだけに、ボタン・カードの動き (カーソルを当てる・押す) を付ける (2026-12-07 深見さんの要望)
export default function KaisoLayout({ children }: { children: ReactNode }) {
  return <div className="kaiso-ui">{children}</div>;
}
