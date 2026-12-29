import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Layers,
  List,
  RotateCw,
  Search,
} from 'lucide-react'
import { useProgress } from '../context/ProgressContext'
import { GLOSSARY_TERMS } from '../data/glossary'

const CATEGORIES = ['All', 'Bookmarked', 'Government', 'Law & Rights', 'Elections', 'Local Action', 'Media']

export function GlossaryView() {
  const { state, toggleBookmark } = useProgress()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [mode, setMode] = useState<'list' | 'cards'>('list')
  const [cardIdx, setCardIdx] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return GLOSSARY_TERMS.filter((t) => {
      if (category === 'Bookmarked' && !state.bookmarkedTerms.includes(t.id)) return false
      if (category !== 'All' && category !== 'Bookmarked' && t.category !== category) return false
      if (!q) return true
      return (
        t.term.toLowerCase().includes(q) ||
        t.definition.toLowerCase().includes(q) ||
        t.example.toLowerCase().includes(q)
      )
    })
  }, [category, query, state.bookmarkedTerms])

  const safeCardIdx = filtered.length > 0 ? cardIdx % filtered.length : 0
  const currentCard = filtered[safeCardIdx]

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold tracking-[0.14em] text-[#2A9D8F] uppercase">
            Reference & Study
          </p>
          <h1 className="font-display mt-1 text-3xl font-bold text-[#14213D] dark:text-white">
            Civic Glossary
          </h1>
          <p className="mt-1.5 text-sm text-[#14213D]/70 dark:text-slate-400">
            Search {GLOSSARY_TERMS.length} essential democracy terms, bookmark favorites, or flip
            into flashcard mode.
          </p>
        </div>

        {/* View Toggle */}
        <div className="inline-flex self-start rounded-full border border-[#14213D]/12 bg-white p-1 shadow-xs dark:border-white/10 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setMode('list')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              mode === 'list'
                ? 'bg-[#14213D] text-white dark:bg-[#D95D39]'
                : 'text-[#14213D]/70 dark:text-slate-300'
            }`}
          >
            <List className="h-3.5 w-3.5" />
            <span>Dictionary</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('cards')
              setFlipped(false)
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              mode === 'cards'
                ? 'bg-[#14213D] text-white dark:bg-[#D95D39]'
                : 'text-[#14213D]/70 dark:text-slate-300'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Flashcards</span>
          </button>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="space-y-3 rounded-3xl border border-[#14213D]/10 bg-white p-4 shadow-xs dark:border-white/10 dark:bg-slate-900">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#14213D]/45 dark:text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setCardIdx(0)
              setFlipped(false)
            }}
            placeholder="Search terms like referendum, due process, zoning..."
            className="w-full rounded-2xl border border-[#14213D]/12 bg-[#F7F5F0]/70 py-2.5 pr-4 pl-10 text-sm text-[#14213D] placeholder:text-[#14213D]/45 focus:border-[#D95D39] focus:outline-none dark:border-white/10 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat)
                setCardIdx(0)
                setFlipped(false)
              }}
              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition ${
                category === cat
                  ? 'bg-[#14213D] text-white dark:bg-[#D95D39]'
                  : 'bg-[#F7F5F0] text-[#14213D]/70 hover:bg-[#14213D]/10 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {cat}
              {cat === 'Bookmarked' && ` (${state.bookmarkedTerms.length})`}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-[#14213D]/10 bg-white p-10 text-center text-sm text-[#14213D]/60 dark:border-white/10 dark:bg-slate-900 dark:text-slate-400">
          No glossary terms match your current search or filter.
        </div>
      ) : mode === 'list' ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((item) => {
            const saved = state.bookmarkedTerms.includes(item.id)
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#14213D]/10 bg-white p-5 shadow-xs dark:border-white/10 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold tracking-wider text-[#2A9D8F] uppercase">
                        {item.category}
                      </span>
                      <h2 className="font-display mt-0.5 text-xl font-bold text-[#14213D] dark:text-white">
                        {item.term}
                      </h2>
                    </div>
                    <button
                      type="button"
                      aria-label={saved ? 'Remove bookmark' : 'Bookmark term'}
                      onClick={() => toggleBookmark(item.id)}
                      className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition ${
                        saved
                          ? 'border-[#E9C46A] bg-[#E9C46A]/25 text-[#B97A00] dark:text-[#E9C46A]'
                          : 'border-[#14213D]/10 text-[#14213D]/40 hover:text-[#14213D] dark:border-white/10 dark:text-slate-400'
                      }`}
                    >
                      <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#14213D]/80 dark:text-slate-300">
                    {item.definition}
                  </p>
                </div>
                <div className="mt-4 rounded-xl bg-[#F7F5F0] px-3.5 py-2.5 text-xs leading-relaxed text-[#14213D]/70 dark:bg-slate-800 dark:text-slate-300">
                  <strong className="text-[#14213D] dark:text-white">In action:</strong>{' '}
                  {item.example}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="mx-auto max-w-xl space-y-5">
          <div className="text-center text-xs font-bold text-[#14213D]/55 dark:text-slate-400">
            Card {safeCardIdx + 1} of {filtered.length} · Click the card to flip
          </div>

          <div className="perspective-1000 h-72 w-full">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className={`preserve-3d relative h-full w-full cursor-pointer transition-transform duration-500 ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front */}
              <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-[#14213D]/12 bg-[#14213D] p-8 text-center text-white shadow-lg dark:border-white/10 dark:bg-slate-900">
                <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold tracking-wider text-[#E9C46A] uppercase">
                  {currentCard.category}
                </span>
                <h2 className="font-display mt-4 text-3xl font-bold sm:text-4xl">
                  {currentCard.term}
                </h2>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-white/60">
                  <RotateCw className="h-3.5 w-3.5" />
                  Tap to reveal definition
                </span>
              </div>

              {/* Back */}
              <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-[#2A9D8F]/40 bg-white p-8 text-center shadow-lg dark:bg-slate-800">
                <span className="text-[11px] font-bold tracking-wider text-[#2A9D8F] uppercase">
                  {currentCard.term}
                </span>
                <p className="mt-3 text-base leading-relaxed font-semibold text-[#14213D] dark:text-white">
                  {currentCard.definition}
                </p>
                <p className="mt-4 rounded-xl bg-[#F7F5F0] px-4 py-2.5 text-xs leading-relaxed text-[#14213D]/75 dark:bg-slate-900 dark:text-slate-300">
                  <strong>Example:</strong> {currentCard.example}
                </p>
              </div>
            </button>
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setFlipped(false)
                setCardIdx((i) => (i - 1 + filtered.length) % filtered.length)
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#14213D]/15 bg-white px-4 py-2 text-xs font-bold text-[#14213D] hover:bg-[#14213D]/5 dark:border-white/15 dark:bg-slate-900 dark:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={() => toggleBookmark(currentCard.id)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition ${
                state.bookmarkedTerms.includes(currentCard.id)
                  ? 'border-[#E9C46A] bg-[#E9C46A]/25 text-[#14213D] dark:text-[#E9C46A]'
                  : 'border-[#14213D]/15 bg-white text-[#14213D]/70 dark:border-white/15 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${
                  state.bookmarkedTerms.includes(currentCard.id) ? 'fill-current' : ''
                }`}
              />
              <span>
                {state.bookmarkedTerms.includes(currentCard.id) ? 'Saved' : 'Bookmark'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setFlipped(false)
                setCardIdx((i) => (i + 1) % filtered.length)
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#14213D] px-4 py-2 text-xs font-bold text-white hover:bg-[#D95D39] dark:bg-[#D95D39]"
            >
              <span>Next</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
