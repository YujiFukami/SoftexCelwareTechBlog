export const SITE_NAME = "Softex Celware Tech Blog";
export const SITE_URL = "https://tech.softex-celware.com";
export const SITE_DESCRIPTION =
  "AIコーディングや実務開発で得た知見を、技術記事・用語集・開発事例として蓄積するテックブログです。";
export const SOCIAL_TITLE =
  "Softex Celware Tech Blog | 開発ノウハウを次の開発へ";
export const SOCIAL_DESCRIPTION =
  "AIコーディング、Webアプリ、デスクトップアプリ、Office開発で得た実践ノウハウを、記事・用語集・開発事例として整理しています。";

export const DEFAULT_OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Softex Celware Tech Blog - AIコーディングと実務開発の知見を記事・用語集・開発事例として整理",
};

export const TWITTER_CARD = "summary_large_image";

// Google アナリティクス（GA4）の測定 ID。空のときは計測タグを出さない。
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-KDNJSDZNGH";
