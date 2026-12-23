"use client";

import { usePathname } from "next/navigation";
import { editionsForPage } from "@/lib/kaisoEditions";
import { EditionBadges } from "./KaisoEditionBadges";

// ページの題の横の札。今のページの場所で src/lib/kaisoEditions.ts の表を引く (表に無いページは出さない)
export function PageEditionBadges({ className = "" }: { className?: string }) {
  const ids = editionsForPage(usePathname() ?? "");
  if (!ids) return null;
  return <EditionBadges ids={ids} size="md" className={className} />;
}
