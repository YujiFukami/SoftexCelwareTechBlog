import { editions, editionsOf, findEditionFeature, type EditionId } from "@/lib/kaisoEditions";

// 版の札 (VSTO = 青、DNA = 緑)。字だけで見分けられるよう、色に加えて「VSTO」「DNA」と書く。
// 札の中身は src/lib/kaisoEditions.ts の表から作る。ページに直接「両方」などと書かない
const sizes = {
  // リボンの道具の並びのボタンの下 (ボタンの幅を変えない小ささ)
  xs: "px-[3px] py-px text-[8px] leading-none tracking-tight",
  // 更新情報の項目・違いのページの表
  sm: "px-1.5 py-0.5 text-[11px] leading-none",
  // ページの題の横
  md: "px-2 py-1 text-xs leading-none",
} as const;

export function EditionBadges({
  ids,
  size = "sm",
  className = "",
}: {
  ids: EditionId[];
  size?: keyof typeof sizes;
  className?: string;
}) {
  if (ids.length === 0) return null;
  const label = ids.map((id) => editions[id].name).join("・") + "で使えます";
  return (
    <span className={`inline-flex items-center gap-0.5 align-middle ${className}`} title={label} aria-label={label} role="img">
      {ids.map((id) => (
        <span key={id} className={`rounded-sm border font-bold ${sizes[size]} ${editions[id].badgeClass}`} aria-hidden>
          {editions[id].badge}
        </span>
      ))}
    </span>
  );
}

// 表の行 (使い方ページの場所) から札を出す。更新情報の項目などで使う
export function FeatureEditionBadges({
  href,
  size = "sm",
  className = "",
}: {
  href: string;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const f = findEditionFeature(href);
  if (!f) return null;
  return <EditionBadges ids={editionsOf(f)} size={size} className={className} />;
}
