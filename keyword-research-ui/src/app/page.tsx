"use client";

import { useMemo, useState } from "react";

type Keyword = {
  term: string;
  volume: string;
  kd: string;
  cpc: string;
  intent: "Informational" | "Commercial" | "Transactional" | "Navigational";
  summary: string;
  serp: { rank: number; title: string; url: string }[];
};

// Demo dataset that mimics an API response for keyword metrics.
const keywordLibrary: Keyword[] = [
  {
    term: "AI marketing tools",
    volume: "12.3K",
    kd: "42",
    cpc: "$3.20",
    intent: "Commercial",
    summary: "Software that helps automate marketing workflows with machine learning.",
    serp: [
      { rank: 1, title: "Top AI Marketing Platforms", url: "https://example.com/top-ai" },
      { rank: 2, title: "Best AI Tools for Marketers", url: "https://example.com/ai-tools" },
      { rank: 3, title: "How to Automate Marketing with AI", url: "https://example.com/automate" },
      { rank: 4, title: "AI Marketing Strategies", url: "https://example.com/strategies" },
      { rank: 5, title: "AI Marketing Trends 2024", url: "https://example.com/trends" },
    ],
  },
  {
    term: "keyword clustering",
    volume: "2.1K",
    kd: "38",
    cpc: "$1.80",
    intent: "Informational",
    summary: "Grouping keywords to build topic-based content and PPC campaigns.",
    serp: [
      { rank: 1, title: "Keyword Clustering Guide", url: "https://example.com/cluster-guide" },
      { rank: 2, title: "Tools for Keyword Clustering", url: "https://example.com/tools" },
      { rank: 3, title: "SEO Clustering Strategies", url: "https://example.com/seo" },
      { rank: 4, title: "Automated Keyword Grouping", url: "https://example.com/grouping" },
      { rank: 5, title: "Building Content Hubs", url: "https://example.com/hubs" },
    ],
  },
  {
    term: "serp analysis software",
    volume: "950",
    kd: "46",
    cpc: "$4.50",
    intent: "Transactional",
    summary: "Platforms that deliver SERP insights, ranking data, and competitor metrics.",
    serp: [
      { rank: 1, title: "Best SERP Analysis Tools", url: "https://example.com/serp-tools" },
      { rank: 2, title: "SERP Tracking Comparison", url: "https://example.com/comparison" },
      { rank: 3, title: "Monitor SERP Features", url: "https://example.com/features" },
      { rank: 4, title: "SERP Tracking for Agencies", url: "https://example.com/agencies" },
      { rank: 5, title: "Understanding SERP Intent", url: "https://example.com/intent" },
    ],
  },
  {
    term: "programmatic seo tactics",
    volume: "1.4K",
    kd: "51",
    cpc: "$2.60",
    intent: "Informational",
    summary: "Techniques for generating large-scale landing pages backed by data sources.",
    serp: [
      { rank: 1, title: "Programmatic SEO Playbook", url: "https://example.com/playbook" },
      { rank: 2, title: "Automating Landing Pages", url: "https://example.com/landing" },
      { rank: 3, title: "Scaling SEO Content", url: "https://example.com/scaling" },
      { rank: 4, title: "Programmatic SEO Toolkit", url: "https://example.com/toolkit" },
      { rank: 5, title: "Programmatic SEO Examples", url: "https://example.com/examples" },
    ],
  },
];

// Controls the order and labels for overview statistic tiles.
const keywordStatLabels: { label: string; accessor: keyof Keyword }[] = [
  { label: "Keyword Title", accessor: "term" },
  { label: "Search Volume", accessor: "volume" },
  { label: "Keyword Difficulty", accessor: "kd" },
  { label: "Cost Per Click", accessor: "cpc" },
  { label: "Intent", accessor: "intent" },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [selectedKeyword, setSelectedKeyword] = useState<Keyword | null>(keywordLibrary[0] ?? null);

  const filteredKeywords = useMemo(() => {
    if (!query.trim()) {
      return keywordLibrary;
    }

    const normalizedQuery = query.toLowerCase();
    return keywordLibrary.filter((keyword) =>
      keyword.term.toLowerCase().includes(normalizedQuery),
    );
  }, [query]);

  // Fill the SERP grid with real data when available and pad the remainder to 20 slots.
  const serpRows = useMemo(() => {
    const base = selectedKeyword?.serp ?? [];
    const limited = base.slice(0, 20);

    if (limited.length >= 20) {
      return limited;
    }

    const fillerLabel = selectedKeyword ? "Awaiting crawl data" : "Awaiting keyword selection";

    return [
      ...limited,
      ...Array.from({ length: 20 - limited.length }, (_, offset) => ({
        rank: limited.length + offset + 1,
        title: fillerLabel,
        url: "—",
      })),
    ];
  }, [selectedKeyword]);

  return (
    <div className="min-h-screen w-full bg-transparent px-4 py-6 font-sans sm:px-6 lg:px-10">
      <div className="mx-auto flex h-full max-w-6xl flex-col gap-6 md:flex-row">
        <section className="flex flex-1 flex-col gap-6 rounded-2xl border border-slate-800/60 bg-slate-950/40 p-5 backdrop-blur-md md:max-w-sm lg:max-w-md">
          <header className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <h1 className="text-lg font-semibold text-slate-100 sm:text-xl">Keyword Explorer</h1>
              <span className="rounded-full bg-slate-900/80 px-3 py-1 text-xs tracking-wide text-slate-400 shadow-inner">
                Prototype
              </span>
            </div>
            <p className="text-sm text-slate-400">
              Enter a keyword to discover search volume, competition, and SERP signals at a glance.
            </p>
          </header>

          <div className="relative">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search keywords…"
              className="w-full rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition focus:border-indigo-500/70 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            />
            <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-slate-600">
              ⌘K
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs uppercase tracking-wide text-slate-500">
              <span>Related Keywords</span>
              <span>{filteredKeywords.length} Results</span>
            </div>
            <div className="flex flex-col gap-2">
              {filteredKeywords.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-800/80 bg-slate-950/40 px-4 py-6 text-center text-xs text-slate-500">
                  No matches found. Try another keyword or refine your search.
                </div>
              ) : (
                filteredKeywords.map((keyword) => {
                  const isActive = selectedKeyword?.term === keyword.term;
                  return (
                    <button
                      key={keyword.term}
                      type="button"
                      onClick={() => setSelectedKeyword(keyword)}
                      className={[
                        "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition",
                        "border-slate-900/80 bg-slate-950/50 hover:border-indigo-500/40 hover:bg-indigo-500/5",
                        isActive && "border-indigo-500/60 bg-indigo-500/10 shadow-[0_0_25px_-12px_rgba(99,102,241,0.7)]",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      <span className="text-sm font-medium text-slate-100">{keyword.term}</span>
                      <span className="text-xs text-slate-500">{keyword.volume}</span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </section>

        <section className="flex flex-1 flex-col gap-6 rounded-2xl border border-slate-800/60 bg-slate-950/50 p-6 backdrop-blur">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-slate-100 sm:text-2xl">
                {selectedKeyword?.term ?? "Keyword Overview"}
              </h2>
              <span className="rounded-lg border border-slate-800/80 px-3 py-1 text-xs uppercase tracking-wide text-slate-500">
                Overview
              </span>
            </div>
            <p className="text-sm text-slate-400">
              {selectedKeyword
                ? selectedKeyword.summary
                : "Select a keyword on the left to inspect performance and SERP visibility metrics."}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {selectedKeyword ? (
              keywordStatLabels.map(({ label, accessor }) => (
                <div
                  key={accessor}
                  className="rounded-2xl border border-slate-900/70 bg-slate-950/60 p-4 shadow-[0_20px_45px_-40px_rgba(99,102,241,0.9)]"
                >
                  <span className="text-[11px] uppercase tracking-wide text-slate-500">
                    {label}
                  </span>
                  <p className="mt-2 text-lg font-semibold text-slate-100">
                    {String(selectedKeyword[accessor])}
                  </p>
                </div>
              ))
            ) : (
              <div className="md:col-span-2 xl:col-span-4">
                <div className="rounded-2xl border border-dashed border-slate-800/80 bg-slate-950/40 p-6 text-center text-sm text-slate-400">
                  Choose a keyword to reveal search metrics.
                </div>
              </div>
            )}
          </div>

          <div className="flex-1 rounded-2xl border border-slate-900/70 bg-slate-950/60 p-5">
            <header className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-100">SERP Overview</h3>
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Top 20 results (sample data)
                </p>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-200 transition hover:border-indigo-400/70 hover:bg-indigo-500/20"
              >
                Export CSV
              </button>
            </header>
            <div className="grid gap-2 text-sm text-slate-300">
              <div className="grid grid-cols-[48px_2fr_1fr] gap-3 rounded-xl bg-slate-900/60 px-4 py-3 text-xs uppercase tracking-wide text-slate-500">
                <span>#</span>
                <span>Page Title</span>
                <span>URL</span>
              </div>
              <div className="space-y-2">
                {serpRows.map((result) => (
                  <div
                    key={result.rank}
                    className="grid grid-cols-[48px_2fr_1fr] items-center gap-3 rounded-xl border border-slate-900/80 bg-slate-950/50 px-4 py-3 transition hover:border-indigo-500/40 hover:bg-indigo-500/10"
                  >
                    <span className="text-xs font-semibold text-indigo-300/90">{result.rank}</span>
                    <span className="truncate font-medium text-slate-100">{result.title}</span>
                    <span className="truncate text-xs text-slate-500">{result.url}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
