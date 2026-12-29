import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react'
import { useProgress } from '../context/ProgressContext'
import { QUIZ_QUESTIONS } from '../data/quizzes'
import type { QuizQuestion } from '../types'

const TOPICS = ['All Topics', 'Government', 'Elections', 'Rights & Law', 'Local Civics', 'Media Literacy']
const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard'] as const

export function QuizzesView() {
  const { recordQuiz, state } = useProgress()
  const [topic, setTopic] = useState('All Topics')
  const [difficulty, setDifficulty] = useState<(typeof DIFFICULTIES)[number]>('All')
  const [phase, setPhase] = useState<'setup' | 'playing' | 'summary'>('setup')
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [answers, setAnswers] = useState<{ q: QuizQuestion; picked: number }[]>([])

  const filteredPool = useMemo(
    () =>
      QUIZ_QUESTIONS.filter((q) => {
        const matchTopic = topic === 'All Topics' || q.topic === topic
        const matchDiff = difficulty === 'All' || q.difficulty === difficulty
        return matchTopic && matchDiff
      }),
    [topic, difficulty],
  )

  const availableCount = filteredPool.length

  const startQuiz = () => {
    const pool = [...filteredPool]
    if (pool.length === 0) return
    // Shuffle simply
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      const tmp = pool[i]
      pool[i] = pool[j]
      pool[j] = tmp
    }
    setQuestions(pool.slice(0, Math.min(6, pool.length)))
    setCurrentIdx(0)
    setPicked(null)
    setAnswers([])
    setPhase('playing')
  }

  const handleSelectOption = (idx: number) => {
    if (picked !== null) return
    setPicked(idx)
    setAnswers((prev) => [...prev, { q: questions[currentIdx], picked: idx }])
  }

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      const score = answers.filter((a) => a.picked === a.q.correctIndex).length
      const xpEarned = score * 20 + (score === questions.length ? 30 : 0)
      recordQuiz({ topic, score, total: questions.length }, xpEarned)
      setPhase('summary')
    } else {
      setCurrentIdx((i) => i + 1)
      setPicked(null)
    }
  }

  if (phase === 'playing' && questions[currentIdx]) {
    const q = questions[currentIdx]
    const pct = Math.round(((currentIdx + (picked !== null ? 1 : 0)) / questions.length) * 100)

    return (
      <div className="mx-auto max-w-2xl space-y-5 animate-fade-in-up">
        <div className="flex items-center justify-between text-xs font-bold text-[#14213D]/60 dark:text-slate-400">
          <span>
            Question {currentIdx + 1} of {questions.length} · {q.topic}
          </span>
          <span className="rounded-full bg-[#E9C46A]/30 px-2.5 py-0.5 text-[#14213D] dark:text-[#E9C46A]">
            {q.difficulty}
          </span>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-[#14213D]/10 dark:bg-white/10">
          <div
            className="h-full rounded-full bg-[#2A9D8F] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-slate-900">
          <h2 className="font-display text-xl leading-snug font-bold text-[#14213D] sm:text-2xl dark:text-white">
            {q.question}
          </h2>

          <div className="mt-6 space-y-3">
            {q.options.map((opt, idx) => {
              const isSelected = picked === idx
              const isCorrect = idx === q.correctIndex
              let cls =
                'border-[#14213D]/12 bg-[#F7F5F0]/70 text-[#14213D] hover:border-[#D95D39] dark:border-white/10 dark:bg-slate-800 dark:text-slate-200'
              if (picked !== null) {
                if (isCorrect) {
                  cls = 'border-[#2A9D8F] bg-[#2A9D8F]/15 text-[#14213D] dark:text-white'
                } else if (isSelected) {
                  cls = 'border-red-400 bg-red-50 text-red-900 dark:bg-red-500/15 dark:text-red-200'
                } else {
                  cls = 'border-[#14213D]/8 opacity-55 dark:border-white/5'
                }
              }
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border p-4 text-left text-sm font-semibold transition ${cls}`}
                >
                  <span>{opt}</span>
                  {picked !== null && isCorrect && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2A9D8F]" />
                  )}
                  {picked !== null && isSelected && !isCorrect && (
                    <XCircle className="h-5 w-5 shrink-0 text-red-500" />
                  )}
                </button>
              )
            })}
          </div>

          {picked !== null && (
            <div className="mt-6 space-y-4 rounded-2xl border border-[#14213D]/10 bg-[#F7F5F0] p-4 dark:border-white/10 dark:bg-slate-800">
              <div className="text-xs font-bold tracking-wider uppercase text-[#2A9D8F]">
                {picked === q.correctIndex ? 'Spot on! +20 XP' : 'Good to know'}
              </div>
              <p className="text-sm leading-relaxed text-[#14213D]/85 dark:text-slate-200">
                {q.explanation}
              </p>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#14213D] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#D95D39] dark:bg-[#D95D39]"
                >
                  <span>
                    {currentIdx + 1 >= questions.length ? 'View Results' : 'Next Question'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  if (phase === 'summary') {
    const score = answers.filter((a) => a.picked === a.q.correctIndex).length
    const total = answers.length
    const pct = Math.round((score / total) * 100)
    const xpEarned = score * 20 + (score === total ? 30 : 0)

    return (
      <div className="mx-auto max-w-2xl space-y-6 animate-fade-in-up">
        <div className="rounded-3xl bg-[#14213D] p-7 text-center text-white shadow-lg dark:border dark:border-white/10 dark:bg-slate-900">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9C46A] text-[#14213D]">
            <Award className="h-8 w-8" />
          </div>
          <h2 className="font-display mt-4 text-3xl font-bold">
            {score} / {total} ({pct}%)
          </h2>
          <p className="mt-1.5 text-sm text-white/80">
            You earned <strong className="text-[#E9C46A]">+{xpEarned} XP</strong> in {topic}.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={startQuiz}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#D95D39] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#B94828]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Retry Quiz</span>
            </button>
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="cursor-pointer rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/20"
            >
              Choose Another Topic
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white">
            Answer Review
          </h3>
          {answers.map((a) => {
            const ok = a.picked === a.q.correctIndex
            return (
              <div
                key={a.q.id}
                className="rounded-2xl border border-[#14213D]/10 bg-white p-4 dark:border-white/10 dark:bg-slate-900"
              >
                <div className="flex items-start gap-2.5">
                  {ok ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2A9D8F]" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                  )}
                  <div>
                    <div className="text-sm font-bold text-[#14213D] dark:text-white">
                      {a.q.question}
                    </div>
                    {!ok && (
                      <div className="mt-1 text-xs font-semibold text-red-600 dark:text-red-400">
                        Your answer: {a.q.options[a.picked]}
                      </div>
                    )}
                    <div className="mt-1 text-xs font-semibold text-[#2A9D8F]">
                      Correct answer: {a.q.options[a.q.correctIndex]}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#14213D]/65 dark:text-slate-400">
                      {a.q.explanation}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <p className="text-xs font-bold tracking-[0.14em] text-[#D95D39] uppercase">
          Knowledge Check
        </p>
        <h1 className="font-display mt-1 text-3xl font-bold text-[#14213D] dark:text-white">
          Civic Quizzes
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[#14213D]/70 dark:text-slate-400">
          Pick a topic and sharpen your understanding with instant, jargon-free explanations.
          Perfect scores earn a +30 XP bonus.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm sm:p-7 lg:col-span-8 dark:border-white/10 dark:bg-slate-900">
          <div className="text-xs font-bold tracking-wider text-[#14213D]/55 uppercase dark:text-slate-400">
            Select Topic
          </div>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {TOPICS.map((t) => {
              const active = topic === t
              const count =
                t === 'All Topics'
                  ? QUIZ_QUESTIONS.length
                  : QUIZ_QUESTIONS.filter((q) => q.topic === t).length
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition ${
                    active
                      ? 'border-[#14213D] bg-[#14213D] text-white shadow-xs dark:border-[#D95D39] dark:bg-[#D95D39]'
                      : 'border-[#14213D]/12 bg-[#F7F5F0]/70 text-[#14213D] hover:border-[#14213D]/30 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <span className="text-sm font-bold">{t}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      active ? 'bg-white/20 text-white' : 'bg-white text-[#14213D]/60 dark:bg-slate-900 dark:text-slate-400'
                    }`}
                  >
                    {count} Qs
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-6">
            <div className="text-xs font-bold tracking-wider text-[#14213D]/55 uppercase dark:text-slate-400">
              Select Difficulty
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {DIFFICULTIES.map((d) => {
                const active = difficulty === d
                const colorClass =
                  d === 'Easy'
                    ? 'border-[#2A9D8F]/40 bg-[#2A9D8F]/10 text-[#1B6B61] dark:text-[#6EE7D8]'
                    : d === 'Medium'
                      ? 'border-[#E9C46A]/60 bg-[#E9C46A]/20 text-[#8A6100] dark:text-[#E9C46A]'
                      : d === 'Hard'
                        ? 'border-red-400/50 bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300'
                        : 'border-[#14213D]/15 bg-[#F7F5F0]/70 text-[#14213D] dark:border-white/10 dark:bg-slate-800 dark:text-slate-200'
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDifficulty(d)}
                    className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'border-[#14213D] bg-[#14213D] text-white shadow-xs dark:border-[#D95D39] dark:bg-[#D95D39]'
                        : colorClass
                    }`}
                  >
                    {d}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#14213D]/10 pt-5 dark:border-white/10">
            <div className="text-xs font-semibold text-[#14213D]/65 dark:text-slate-400">
              {availableCount === 0
                ? 'No questions match this filter.'
                : `Session length: ${Math.min(6, availableCount)} of ${availableCount} questions · +20 XP each`}
            </div>
            <button
              type="button"
              disabled={availableCount === 0}
              onClick={startQuiz}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D95D39] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#B94828] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Start Quiz</span>
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-[#14213D]/10 bg-white p-6 shadow-sm lg:col-span-4 dark:border-white/10 dark:bg-slate-900">
          <div className="text-xs font-bold tracking-wider text-[#2A9D8F] uppercase">
            Recent Attempts
          </div>
          {state.quizHistory.length === 0 ? (
            <p className="mt-3 text-sm leading-relaxed text-[#14213D]/60 dark:text-slate-400">
              No quizzes completed yet. Finish your first session to track accuracy and unlock the{' '}
              <strong>Sharp Mind</strong> badge.
            </p>
          ) : (
            <div className="mt-4 space-y-2.5">
              {state.quizHistory.slice(0, 5).map((q) => (
                <div
                  key={q.id}
                  className="flex items-center justify-between rounded-xl border border-[#14213D]/8 bg-[#F7F5F0]/70 px-3.5 py-2.5 text-sm dark:border-white/10 dark:bg-slate-800"
                >
                  <div>
                    <div className="font-bold text-[#14213D] dark:text-white">{q.topic}</div>
                    <div className="text-[11px] text-[#14213D]/50 dark:text-slate-400">{q.date}</div>
                  </div>
                  <div className="font-bold text-[#2A9D8F]">
                    {Math.round((q.score / q.total) * 100)}%
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
