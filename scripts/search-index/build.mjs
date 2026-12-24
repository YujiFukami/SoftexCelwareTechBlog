// サイト内検索の索引を public/search-index.json に書き出す（npm run build の直前に実行）。
//
// 以前は索引（全記事の本文を含む）を検索ページに埋め込んでいたため、ページが約4.5MBになり、
// Vercel の ISR Reads を大きく使っていた。public/ のファイルはただの静的ファイルとして配信され、
// ISR Reads に数えられない。検索ページは開いたときにこのファイルを読み込む。
//
// 中身は src/lib/search.ts の getSearchItems() をそのまま使う（Node 22.6 以上の TypeScript 読み込みを使用）。
import { register } from "node:module";
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
register("./alias-loader.mjs", import.meta.url);

process.chdir(ROOT);
const { getSearchItems } = await import(pathToFileURL(join(ROOT, "src", "lib", "search.ts")).href);
const items = getSearchItems();
const out = join(ROOT, "public", "search-index.json");
writeFileSync(out, JSON.stringify(items), "utf8");
console.log(`search-index.json: ${items.length}件 / ${(JSON.stringify(items).length / 1024).toFixed(0)}KB`);
