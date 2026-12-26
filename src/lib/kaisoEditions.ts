// 階層化フォームの 2 つの版 (VSTO 版・Excel-DNA 版) と、機能ごとに「どちらの版で使えるか」の表。
// 使い方ページの札 (題の横・リボンの道具の並び・更新情報・違いのページ) は、すべてこの表から作る。
// 機能が増えたり、片方の版だけになったりしたら、ここを 1 行直すだけで、どのページの札もそろう。
// (計画メモ_配布ページと使い方ページの2版対応_20261223.md の 4 章。表の中身は ●E3-8 の下書き 2026-12-23)

export type EditionId = "vsto" | "dna";

// 版の呼び方・札の色 (2026-12-23 深見さん決定：ボタン名は案 A、VSTO = 青・DNA = 緑、DNA 版のタブは「階層化 DNA」、版の数字は VSTO 版とそろえる)。変えるときはここだけ直す
export const editions: Record<
  EditionId,
  {
    badge: string; // 札の字
    name: string; // 文の中での呼び方
    longName: string; // ダウンロードのボタンなど
    vbaName: string; // VBA から呼ぶ名前 (COMAddIns の名前)
    tabName: string; // Excel のリボンのタブの名前
    badgeClass: string; // 札の色 (VSTO = 青、DNA = 緑)
    softClass: string; // 札の色の薄い版 (枠・背景)
    downloadUrl: string; // 配布ページ
    downloadHint: string; // ダウンロードのボタンの小さい字
  }
> = {
  vsto: {
    badge: "VSTO",
    name: "VSTO 版",
    longName: "VSTO 版",
    vbaName: "IkiKaiso",
    tabName: "階層化",
    badgeClass: "border-blue-700 bg-blue-600 text-white",
    softClass: "border-blue-200 bg-blue-50 text-blue-800",
    downloadUrl: "https://yujifukami.github.io/IKI-Kaiso-VSTO/vsto/",
    downloadHint: "インストールして使う・自動で更新",
  },
  dna: {
    badge: "DNA",
    name: "DNA 版",
    longName: "Excel-DNA 版",
    vbaName: "IkiKaisoDna",
    tabName: "階層化 DNA",
    badgeClass: "border-emerald-700 bg-emerald-600 text-white",
    softClass: "border-emerald-200 bg-emerald-50 text-emerald-800",
    downloadUrl: "https://yujifukami.github.io/IKI-Kaiso-VSTO/dna/",
    downloadHint: "ファイル 1 つで使う・インストール不要",
  },
};

export const editionOrder: EditionId[] = ["vsto", "dna"];

// 配布ページの一番上 (2 つの版から選ぶページ)
export const distributionTopUrl = "https://yujifukami.github.io/IKI-Kaiso-VSTO/";

// 1 つの版での使え方。since は使えるようになった版の数字 (分かっている物だけ)、note はその版だけの違い
export type EditionSupport = { since?: string; note?: string } | false;

export type EditionFeature = {
  href: string; // 使い方ページの場所 (#見出し 付きも可)。題の横の札は、ページの場所 (# の前) が同じ行から出す
  title: string;
  group: string; // 違いのページで分ける見出し
  vsto: EditionSupport;
  dna: EditionSupport;
  note?: string; // 両方の版にかかわる違い
  planned?: boolean; // これから作る物 (ページはまだ無い)
  pageOnly?: boolean; // 題の横の札のためだけの行 (違いのページの一覧には出さない。中の道具は別の行にある)
};

const both = { vsto: {}, dna: {} } as const;
const keyNote = "両方の版を入れた Excel では、キーは VSTO 版が受けます。";

export const editionFeatures: EditionFeature[] = [
  // 階層化フォームの本体
  { href: "/tools/kaiso/quickstart", title: "クイックスタート", group: "階層化フォームの本体", ...both, pageOnly: true },
  { href: "/tools/kaiso/features/overview", title: "画面構成", group: "階層化フォームの本体", ...both },
  { href: "/tools/kaiso/features/analysis", title: "解析", group: "階層化フォームの本体", ...both },
  { href: "/tools/kaiso/features/hierarchy", title: "階層ビュー", group: "階層化フォームの本体", ...both },
  { href: "/tools/kaiso/features/search", title: "検索", group: "階層化フォームの本体", ...both },
  { href: "/tools/kaiso/features/external-ref", title: "外部参照", group: "階層化フォームの本体", ...both },
  { href: "/tools/kaiso/features/analytics", title: "分析", group: "階層化フォームの本体", ...both },
  { href: "/tools/kaiso/features/module-graph", title: "関係図", group: "階層化フォームの本体", ...both },
  { href: "/tools/kaiso/features/command", title: "コマンド欄", group: "階層化フォームの本体", ...both },
  { href: "/tools/kaiso/customize", title: "設定", group: "階層化フォームの本体", ...both },

  // リボンの道具 (Excel の「階層化」タブ)
  { href: "/tools/kaiso/features/ribbon-editor", title: "リボンエディター", group: "リボンの道具", ...both },
  { href: "/tools/kaiso/features/button-macros", title: "ボタンのマクロ", group: "リボンの道具", vsto: { since: "3.1.0.64" }, dna: {} },
  { href: "/tools/kaiso/features/command-launcher", title: "コマンド呼び出し", group: "リボンの道具", ...both, note: keyNote },
  { href: "/tools/kaiso/features/window-tools", title: "ウィンドウ", group: "リボンの道具", ...both },
  { href: "/tools/kaiso/features/formula-flow", title: "数式の流れ", group: "リボンの道具", ...both },
  { href: "/tools/kaiso/features/sheet-map", title: "シートの地図", group: "リボンの道具", ...both },
  { href: "/tools/kaiso/features/sheet-links", title: "シートのつながり", group: "リボンの道具", vsto: { since: "3.1.0.64" }, dna: {} },
  { href: "/tools/kaiso/features/name-list", title: "名前定義の一覧", group: "リボンの道具", ...both },
  { href: "/tools/kaiso/features/tools#column-numbers", title: "列の番号", group: "リボンの道具", ...both },
  { href: "/tools/kaiso/features/cell-locks", title: "ロックしたセル", group: "リボンの道具", vsto: { since: "3.1.0.64" }, dna: {} },
  { href: "/tools/kaiso/features/hidden-ranges", title: "隠した行・列", group: "リボンの道具", vsto: { since: "3.1.0.64" }, dna: {} },
  { href: "/tools/kaiso/features/tools", title: "便利な道具", group: "リボンの道具", ...both, pageOnly: true },
  { href: "/tools/kaiso/features/tools#events", title: "イベント", group: "リボンの道具", ...both },
  { href: "/tools/kaiso/features/tools#range-image", title: "範囲を画像で保存", group: "リボンの道具", ...both },
  { href: "/tools/kaiso/features/bookmark", title: "ブックマーク", group: "リボンの道具", ...both, note: keyNote },
  { href: "/tools/kaiso/features/cell-slide", title: "範囲ずらし", group: "リボンの道具", ...both, note: keyNote },
  { href: "/tools/kaiso/features/cell-color", title: "セルの色", group: "リボンの道具", ...both },
  { href: "/tools/kaiso/releases/v3-1-0-59#help-mode", title: "使い方モード", group: "リボンの道具", ...both },
  { href: "/tools/kaiso/features/feedback", title: "ご意見・ご要望", group: "リボンの道具", ...both },
  { href: "/tools/kaiso/features/whats-new", title: "更新情報", group: "リボンの道具", vsto: { since: "3.1.0.67" }, dna: {} },

  // 入れ方・更新・VBA など (機能の外の所。版によって違う)
  {
    href: "/tools/kaiso/install",
    title: "インストール（VSTO 版）",
    group: "入れ方・更新・VBA",
    vsto: { note: "証明書を登録して setup.exe で入れる" },
    dna: false,
  },
  {
    href: "/tools/kaiso/install/dna",
    title: "インストール（DNA 版）",
    group: "入れ方・更新・VBA",
    vsto: false,
    dna: { note: "xll ファイルを 1 つ置いて、Excel の［アドイン］で選ぶ" },
  },
  {
    href: "/tools/kaiso/install#update",
    title: "更新確認ボタン",
    group: "入れ方・更新・VBA",
    vsto: { note: "新しい setup.exe を落として入れ直す" },
    dna: { note: "配布ページを開くだけ（自動の更新は無い。新しい xll に手で置き換える）" },
  },
  {
    href: "/tools/kaiso/editions#update-notice",
    title: "更新の知らせ",
    group: "入れ方・更新・VBA",
    vsto: {},
    dna: { note: "同じ Excel に VSTO 版が入っていないときだけ出す" },
  },
  {
    href: "/tools/kaiso/vba-api",
    title: "VBA 連携",
    group: "入れ方・更新・VBA",
    vsto: { note: "名前は IkiKaiso" },
    dna: { note: "名前は IkiKaisoDna" },
  },

  // 更新情報の項目で使う：リボン・画面など、同じプログラムから作るので両方の版にかかわる変更
  { href: "#shared", title: "両方の版に共通の変更", group: "更新情報", ...both, pageOnly: true },

  // これから (DNA 版だけ)
  {
    href: "/tools/kaiso/functions",
    title: "ワークシート関数",
    group: "これから",
    vsto: false,
    dna: { note: "セルに書いて使う関数を、これから足していきます" },
    planned: true,
  },
];

// 違いのページの一覧の見出しの順
export const editionGroups = ["階層化フォームの本体", "リボンの道具", "入れ方・更新・VBA", "これから"];

export function editionsOf(f: { vsto: EditionSupport; dna: EditionSupport }): EditionId[] {
  return editionOrder.filter((id) => f[id] !== false);
}

// ページの場所 (または #見出し 付きの場所) から、その行を探す
export function findEditionFeature(href: string): EditionFeature | undefined {
  const exact = editionFeatures.find((f) => f.href === href);
  if (exact) return exact;
  const path = href.split("#")[0].replace(/\/$/, "");
  return editionFeatures.find((f) => f.href === path);
}

// ページの題の横に出す札 (ページの場所が同じ行。無ければ札を出さない)
export function editionsForPage(pathname: string): EditionId[] | undefined {
  const path = pathname.replace(/\/$/, "");
  const f = editionFeatures.find((x) => x.href === path);
  return f ? editionsOf(f) : undefined;
}

/**
 * DNA 版の動作確認の状況（1 か所だけで持つ）。
 * 確かめが済んだ環境は notYet から tested へ移し、asOf の日付を直す。
 * notYet が空になると、案内の枠は「確認済み」の短い書き方に変わる（components/KaisoDnaStatus.tsx）。
 * 配布ページ（IKI-Kaiso-VSTO の dna/）にも同じ文がある。直すときは ●E3-8 とそろえる。
 */
export const dnaTestStatus: {
  asOf: string;
  tested: string[];
  notYet: string[];
} = {
  asOf: "2026年12月23日",
  tested: ["Windows 11", "64 ビットの Excel（Microsoft 365）", "VSTO 版と一緒に入れた状態"],
  notYet: ["VSTO 版を入れていない PC", "32 ビットの Excel"],
};

/** 動作の報告を受けるページ（ブログの中。GAS の URL は書かない） */
export const kaisoReportHref = "/tools/kaiso/features/feedback";
