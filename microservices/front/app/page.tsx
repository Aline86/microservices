"use client";
import { useState, useRef } from "react";

// ─── Sidebar ────────────────────────────────────────────────────────────────

function Sidebar({ open, onClose }) {
  const categories = [
    "Électronique",
    "Vêtements",
    "Maison & Jardin",
    "Sport & Loisirs",
    "Livres & Médias",
    "Jeux & Jouets",
    "Beauté & Santé",
    "Auto & Moto",
  ];

  return (
    <nav
      className={`fixed start-0 top-0 bottom-0 z-50 flex h-full w-64 flex-col bg-zinc-100 transition-transform duration-500 ease-out
        ${open ? "translate-x-0 border-e border-zinc-200 shadow-lg" : "-translate-x-full lg:translate-x-0"}`}
      aria-label="Sidebar Navigation"
    >
      {/* Header */}
      <div className="flex h-14 w-full flex-none items-center justify-between px-3">
        <a
          href="#"
          className="flex h-9 items-center justify-center rounded-lg px-2 text-zinc-700 hover:bg-zinc-200/75"
        >
          <span>Tail</span>
          <span className="font-bold text-zinc-800">AI</span>
        </a>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="flex size-9 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-200/75 hover:text-zinc-600 lg:hidden"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-5"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>

      {/* Nav */}
      <div className="flex grow flex-col gap-1 overflow-y-auto px-3 pb-3">
        {/* Nouvelle recherche */}
        <a
          href="#"
          className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-200/75 hover:text-zinc-900"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
          >
            <path d="M5 12h14" />
            <path d="M12 5v14" />
          </svg>
          <span>Nouvelle recherche</span>
        </a>

        <hr className="mx-2.5 my-2 border-zinc-200" />

        <h3 className="mb-1 px-3 py-1.5 text-xs font-medium tracking-wide text-zinc-500 uppercase">
          Catégories
        </h3>

        {categories.map((cat) => (
          <a
            key={cat}
            href="#"
            className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-medium text-zinc-600 hover:bg-zinc-200/75 hover:text-zinc-900"
          >
            <span>{cat}</span>
          </a>
        ))}
      </div>

      {/* User */}
      <div className="flex h-20 w-full flex-none items-center gap-2 border-t border-zinc-200 p-3">
        <a
          href="#"
          className="flex grow items-center gap-3 rounded-xl px-3 py-2 font-medium text-zinc-700 hover:bg-white hover:shadow-xs"
        >
          <div className="flex size-8 flex-none items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
            JD
          </div>
          <div className="flex flex-col">
            <span className="truncate text-sm font-semibold">John</span>
            <span className="truncate text-xs text-zinc-500">Free Plan</span>
          </div>
        </a>
        <a
          href="#"
          className="flex flex-none items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-1.5 py-1 text-xs font-semibold text-indigo-700 hover:border-indigo-300 hover:bg-indigo-100"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4 opacity-75"
          >
            <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
          </svg>
          <span>Upgrade</span>
        </a>
      </div>
    </nav>
  );
}

// ─── Search Bar ──────────────────────────────────────────────────────────────

function SearchBar({ value, onChange, onSearch }) {
  return (
    <div className="relative rounded-full border border-zinc-200 bg-white shadow-lg shadow-zinc-200/50 transition-shadow focus-within:border-zinc-300 focus-within:shadow-xl">
      <div className="flex items-center gap-2 px-4 py-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5 flex-none text-zinc-400"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSearch()}
          className="min-w-0 grow border-0 bg-transparent text-zinc-800 placeholder-zinc-400 focus:ring-0 focus:outline-none text-sm"
          placeholder="Rechercher des éléments similaires..."
        />
        <button
          type="button"
          onClick={onSearch}
          disabled={!value.trim()}
          aria-label="Rechercher"
          className={`flex size-9 flex-none items-center justify-center rounded-full bg-zinc-800 text-white transition hover:bg-zinc-700 ${!value.trim() ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-5"
          >
            <path d="m5 12 7-7 7 7" />
            <path d="M12 19V5" />
          </svg>
        </button>
      </div>
    </div>
  );
}

// ─── Results placeholder ─────────────────────────────────────────────────────

function ResultsArea({ query }) {
  if (!query) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-zinc-400">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-12 mb-4 opacity-30"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <p className="text-sm">Lancez une recherche pour voir les résultats</p>
      </div>
    );
  }

  return (
    <div className="py-6">
      <p className="text-sm text-zinc-500 mb-4">
        Résultats pour{" "}
        <span className="font-semibold text-zinc-800">"{query}"</span>
      </p>
      {/* 👇 Remplace ce bloc par ton composant d'affichage */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-zinc-100 bg-zinc-50 p-4 flex flex-col gap-2 animate-pulse"
          >
            <div className="h-32 rounded-xl bg-zinc-200" />
            <div className="h-3 w-3/4 rounded bg-zinc-200" />
            <div className="h-3 w-1/2 rounded bg-zinc-200" />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main ────────────────────────────────────────────────────────────────────

export default function Home() {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSearch = () => {
    if (!input.trim()) return;
    setQuery(input.trim());
  };

  return (
    <div className="flex min-h-screen bg-zinc-100">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main */}
      <div className="flex min-h-screen w-full flex-col bg-white lg:ms-64 lg:border-s lg:border-zinc-200">
        {/* Mobile header */}
        <header className="fixed start-0 end-0 top-0 z-30 flex h-14 items-center bg-white/95 shadow-xs backdrop-blur-xs lg:hidden">
          <div className="flex w-full items-center justify-between px-4">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Menu"
              className="flex size-9 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
              >
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <path d="M9 3v18" />
              </svg>
            </button>
            <a
              href="#"
              className="flex h-9 items-center justify-center rounded-lg px-2 text-zinc-700"
            >
              <span>Tail</span>
              <span className="font-bold text-zinc-800">AI</span>
            </a>
            <div className="size-9" />
          </div>
        </header>

        {/* Content */}
        <main className="flex flex-auto flex-col pt-14 lg:pt-0">
          <div className="mx-auto w-full max-w-3xl px-4 pt-8 pb-6">
            {/* Title */}
            <h1 className="mb-6 text-2xl font-bold text-zinc-800 md:text-3xl">
              Éléments similaires
            </h1>

            {/* Search bar */}
            <SearchBar
              value={input}
              onChange={setInput}
              onSearch={handleSearch}
            />

            {/* Results */}
            <ResultsArea query={query} />
          </div>
        </main>
      </div>
    </div>
  );
}
