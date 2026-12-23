// IndexNow で、更新したページの URL を Bing などの検索エンジンへ知らせる。
//
// 使い方:
//   node scripts/indexnow/indexnow.mjs --from <commit> --to <commit> [--dry-run]
//     2つのコミットの差分から、変わったページの URL を作って送る
//   node scripts/indexnow/indexnow.mjs --urls /services /articles/gas/xxx [--dry-run]
//     指定した URL だけを送る
//
// GitHub Actions（.github/workflows/indexnow.yml）からは、
// Vercel の本番公開が終わったときに --from（前回の本番）--to（今回の本番）で呼ばれる。

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const HOST = "tech.softex-celware.com";
const SITE = `https://${HOST}`;
const KEY = "915046adf49a40fff630972f8d39ce33";
const KEY_LOCATION = `${SITE}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

function parseArgs(argv) {
  const args = { urls: [], dryRun: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--from") args.from = argv[++i];
    else if (a === "--to") args.to = argv[++i];
    else if (a === "--dry-run") args.dryRun = true;
    else if (a === "--urls") {
      while (argv[i + 1] && !argv[i + 1].startsWith("--")) args.urls.push(argv[++i]);
    }
  }
  return args;
}

function serviceSlugs() {
  const path = "src/lib/services.ts";
  if (!existsSync(path)) return [];
  const text = readFileSync(path, "utf8");
  return [...text.matchAll(/^\s{4}slug: "([a-z0-9-]+)"/gm)].map((m) => m[1]);
}

// 変わったファイルから、知らせるページのパスを作る
export function pathsFromFiles(files) {
  const paths = new Set();
  for (const file of files) {
    const article = file.match(/^content\/([^/]+)\/([^/]+)\.mdx$/);
    if (article) {
      paths.add(`/articles/${article[1]}/${article[2]}`);
      paths.add(`/articles/${article[1]}`);
      paths.add("/articles");
      paths.add("/");
      continue;
    }
    if (file === "src/lib/services.ts" || file.startsWith("src/app/services/")) {
      paths.add("/services");
      for (const slug of serviceSlugs()) paths.add(`/services/${slug}`);
      continue;
    }
    if (file === "src/lib/cases.ts") {
      paths.add("/cases");
      continue;
    }
    if (file === "src/lib/terms.ts") {
      paths.add("/terms");
      continue;
    }
    const page = file.match(/^src\/app\/((?:[a-z0-9-]+\/)*)page\.tsx$/);
    if (page && !page[1].includes("[")) {
      paths.add("/" + page[1].replace(/\/$/, ""));
    }
  }
  return [...paths];
}

function changedFiles(from, to) {
  const out = execFileSync("git", ["diff", "--name-only", `${from}..${to}`], { encoding: "utf8" });
  return out.split("\n").map((s) => s.trim()).filter(Boolean);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  let paths = args.urls;
  if (paths.length === 0) {
    if (!args.from || !args.to) {
      console.error("--from と --to、または --urls を指定してください");
      process.exit(2);
    }
    paths = pathsFromFiles(changedFiles(args.from, args.to));
  }
  const urlList = paths.map((p) => (p.startsWith("http") ? p : SITE + p));
  // Windows の Git Bash では "/services" が "C:/Program Files/Git/services" に書き換わる。
  // 手で --urls を渡すときは MSYS_NO_PATHCONV=1 を付けて実行する。
  const bad = urlList.filter((u) => !/^https:\/\/tech\.softex-celware\.com(\/[^\s:]*)?$/.test(u));
  if (bad.length > 0) {
    console.error("サイト外のURLが含まれています（Git Bash なら MSYS_NO_PATHCONV=1 を付けてください）:\n" + bad.join("\n"));
    process.exit(2);
  }
  if (urlList.length === 0) {
    console.log("知らせるページはありません");
    return;
  }
  console.log(`知らせるURL（${urlList.length}件）:\n` + urlList.join("\n"));
  if (args.dryRun) return;

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urlList.slice(0, 10000) }),
  });
  const body = await res.text();
  console.log(`IndexNow の応答: ${res.status} ${body}`);
  // 200 と 202（受付済み・鍵の確認待ち）は成功
  if (res.status !== 200 && res.status !== 202) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
