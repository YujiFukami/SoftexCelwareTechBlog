"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { SearchItem, SearchItemType } from "@/lib/search";

const typeLabels: Record<SearchItemType, string> = {
  article: "技術記事",
  term: "用語集",
  case: "開発事例",
};

const typeStyles: Record<SearchItemType, string> = {
  article: "bg-blue-50 text-blue-700",
  term: "bg-emerald-50 text-emerald-700",
  case: "bg-amber-50 text-amber-700",
};

function normalizeQuery(value: string): string[] {
  return value
    .toLowerCase()
    .replace(/　/g, " ")
    .split(/\s+/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function scoreItem(item: SearchItem, terms: string[]): number {
  const title = item.title.toLowerCase();
  const description = item.description.toLowerCase();
  const tags = item.tags.join(" ").toLowerCase();
  const searchText = item.searchText.toLowerCase();

  return terms.reduce((score, term) => {
    if (title.includes(term)) return score + 8;
    if (tags.includes(term)) return score + 5;
    if (description.includes(term)) return score + 4;
    if (searchText.includes(term)) return score + 1;
    return score;
  }, 0);
}

// 索引（全記事の本文を含む）は public/search-index.json にある。
// ページに埋め込むとページが重くなり Vercel の ISR Reads を使うため、開いたときに読み込む。
export default function SearchClient() {
  const [items, setItems] = useState<SearchItem[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [query, setQuery] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetch("/search-index.json")
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json() as Promise<SearchItem[]>;
      })
      .then((data) => {
        if (cancelled) return;
        setItems(data);
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, []);
  const [type, setType] = useState<"all" | SearchItemType>("all");

  const queryTerms = useMemo(() => normalizeQuery(query), [query]);
  const visibleResults = useMemo(() => {
    // 種別の絞り込みを先にする（検索語が空のときも、選んだ種別の先頭20件を出す）
    const candidates = type === "all" ? items : items.filter((item) => item.type === type);
    if (queryTerms.length === 0) return candidates.slice(0, 20);

    return candidates
      .map((item) => ({ item, score: scoreItem(item, queryTerms) }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title, "ja"))
      .slice(0, 80)
      .map(({ item }) => item);
  }, [items, queryTerms, type]);

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
        <label htmlFor="site-search" className="block text-sm font-medium text-gray-700">
          サイト内検索
        </label>
        <div className="mt-2 flex flex-col gap-3 md:flex-row">
          <input
            id="site-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="例: ZIP PowerShell / GAS PDF / Codex AGENTS.md"
            className="min-h-11 flex-1 rounded-md border border-gray-300 px-3 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            autoComplete="off"
          />
          <select
            value={type}
            onChange={(event) => setType(event.target.value as "all" | SearchItemType)}
            className="min-h-11 rounded-md border border-gray-300 px-3 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            aria-label="検索対象"
          >
            <option value="all">すべて</option>
            <option value="article">技術記事</option>
            <option value="term">用語集</option>
            <option value="case">開発事例</option>
          </select>
        </div>
        <p className="mt-2 text-xs text-gray-500">
          複数語を空白で区切ると、タイトル、説明、タグ、本文、用語集、開発事例からまとめて探します。
        </p>
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-gray-600">
          {queryTerms.length === 0 ? "最近追加された項目" : `検索結果: ${visibleResults.length}件`}
        </p>
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            クリア
          </button>
        )}
      </div>

      {status === "loading" ? (
        <p className="rounded-lg border border-dashed border-gray-300 p-8 text-center text-sm text-gray-500">
          検索の準備をしています…
        </p>
      ) : status === "error" ? (
        <p className="rounded-lg border border-dashed border-red-200 p-8 text-center text-sm text-red-600">
          検索の準備に失敗しました。ページを読み込み直してください。
        </p>
      ) : visibleResults.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center">
          <p className="text-sm font-medium text-gray-700">一致する項目がありません。</p>
          <p className="mt-2 text-sm text-gray-500">
            用語を短くするか、カテゴリ名や技術名だけで検索してください。
          </p>
        </div>
      ) : (
        <div className="grid gap-3">
          {visibleResults.map((item) => (
            <Link prefetch={false}
              key={item.id}
              href={item.href}
              className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition hover:border-blue-300 hover:shadow-md"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded px-2 py-0.5 text-xs font-medium ${typeStyles[item.type]}`}>
                  {typeLabels[item.type]}
                </span>
                <span className="text-xs text-gray-500">{item.category}</span>
              </div>
              <h2 className="mt-2 text-base font-bold text-gray-900">{item.title}</h2>
              <p className="mt-1 text-sm leading-6 text-gray-600">{item.description}</p>
              {item.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tags.slice(0, 6).map((tag) => (
                    <span key={tag} className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
