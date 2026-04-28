import { useState, useCallback, useEffect } from 'react'
import { QUESTIONS, CATEGORIES } from '../data/questions'
import { useStore } from '../store/useStore'
import { supabase } from '../lib/supabase'
import { saveQuizResult } from '../lib/db'
import Leaderboard from './Leaderboard'
import Avatar from './Avatar'
import { getLeaderboard } from '../lib/db'

function shuffle(arr) {
  const r = [...arr]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

function buildSet(level, category) {
  let pool = category === 'all' ? QUESTIONS : QUESTIONS.filter(q => q.cat === category)
  if (level !== 'mixed') pool = pool.filter(q => q.level === level)
  return shuffle(pool).slice(0, 5)
}

const CAT_TAG = {
  history:   { label: 'History',   cls: 'quiz-tag-dsa' },
  geography: { label: 'Geography', cls: 'quiz-tag-sd' },
  polity:    { label: 'Polity',    cls: 'quiz-tag-go' },
  economy:   { label: 'Economy',   cls: 'quiz-tag-dsa' },
  science:   { label: 'Science',   cls: 'quiz-tag-sd' },
  cg:        { label: 'CG',        cls: 'quiz-tag-go' },
}

const LEVEL_TAG = {
  junior: { label: 'Junior', cls: 'quiz-level-junior' },
  mid:    { label: 'Mid',    cls: 'quiz-level-mid' },
  senior: { label: 'Senior', cls: 'quiz-level-senior' },
}

export default function Quiz({ user, onGoogleSignIn, onGuestMilestone }) {
  const { quizHistory, addQuizResult, quizLevel, quizCategory, setQuizCategory } = useStore()
  const [view, setView]           = useState('quiz')
  const [questions, setQuestions] = useState(() => buildSet(quizLevel, quizCategory))
  const [idx, setIdx]             = useState(0)
  const [selected, setSelected]   = useState(null)
  const [score, setScore]         = useState(0)
  const [done, setDone]           = useState(false)

  const q = questions[idx]

  useEffect(() => {
    setQuestions(buildSet(quizLevel, quizCategory))
    setIdx(0)
    setSelected(null)
    setScore(0)
    setDone(false)
  }, [quizLevel, quizCategory])

  const handleAnswer = useCallback((i) => {
    if (selected !== null) return
    setSelected(i)
    if (i === q.ans) setScore(s => s + 1)
  }, [selected, q])

  const handleNext = async () => {
    if (idx + 1 >= questions.length) {
      const finalScore = score + (selected === q.ans ? 1 : 0)
      addQuizResult(finalScore, questions.length)
      setScore(finalScore)
      setDone(true)
      const activeUser = user || (await supabase.auth.getUser()).data.user
      if (activeUser) {
        saveQuizResult(activeUser.id, finalScore, questions.length)
      } else if (onGuestMilestone) {
        onGuestMilestone('save this quiz result')
      }
    } else {
      setIdx(i => i + 1)
      setSelected(null)
    }
  }

  const restart = () => {
    setQuestions(buildSet(quizLevel, quizCategory))
    setIdx(0)
    setSelected(null)
    setScore(0)
    setDone(false)
  }

  const today      = new Date().toISOString().split('T')[0]
  const todayResult = quizHistory.find(h => h.date === today)
  const yesterday   = quizHistory.find(h => h.date !== today)
  const streak      = quizHistory.filter((h, i) => {
    const d = new Date(); d.setDate(d.getDate() - i)
    return h.date === d.toISOString().split('T')[0]
  }).length

  const TabToggle = () => (
    <div className="flex gap-1 p-1 bg-surface-3 rounded-xl mb-3">
      {['quiz', 'leaderboard'].map(v => (
        <button
          key={v}
          onClick={() => setView(v)}
          className={`flex-1 py-1.5 rounded-lg text-xs font-semibold font-mono transition-colors ${
            view === v ? 'bg-surface text-accent shadow-sm' : 'text-ink-3'
          }`}
        >
          {v === 'quiz' ? '⚡ Quiz' : '🏆 Board'}
        </button>
      ))}
    </div>
  )

  if (view === 'leaderboard') {
    return (
      <div className="pb-4">
        <TabToggle />
        <Leaderboard user={user} onGoogleSignIn={onGoogleSignIn} />
      </div>
    )
  }

  if (done) {
    const pct = Math.round((score / questions.length) * 100)
    const msg = pct === 100 ? 'Perfect score! Excellent preparation.' : pct >= 80 ? 'Strong — just one slip. Keep the daily habit.' : pct >= 60 ? 'Decent — review the missed topics.' : 'Some gaps. That\'s exactly what daily practice fixes.'
    return (
      <div className="pb-4">
        <TabToggle />
        <div className="card text-center py-6">
          <div className="text-6xl font-bold font-mono text-accent mb-1">{score}/{questions.length}</div>
          <div className="text-sm text-ink-3 font-mono mb-4">{pct}% correct</div>
          <div className="text-sm text-ink-2 bg-surface-3 rounded-lg p-3 mb-5 leading-relaxed">{msg}</div>
          <button onClick={restart} className="btn-ghost w-full">New set</button>
        </div>
        <QuizHistory todayResult={todayResult} yesterday={yesterday} streak={streak} />
      </div>
    )
  }

  if (!q) return null

  return (
    <div className="pb-4">
      <TabToggle />
      <div className="card">
        {/* Category filter */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <div className="card-title mb-0">Subject</div>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold font-mono ${LEVEL_TAG[quizLevel]?.cls ?? 'bg-surface-3 text-ink-3'}`}>
              {quizLevel}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {CATEGORIES.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => setQuizCategory(id)}
                className={`rounded-lg px-2 py-2 text-[10px] font-semibold font-mono border transition-colors ${
                  quizCategory === id
                    ? 'bg-accent-pale text-accent border-[rgba(91,84,232,0.20)]'
                    : 'bg-surface-3 text-ink-3 border-[rgba(91,84,232,0.10)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Progress dots + tag */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-1.5">
            {questions.map((_, i) => (
              <div key={i} className={`w-2 h-2 rounded-full transition-colors ${i < idx ? 'bg-accent' : i === idx ? 'bg-accent opacity-50' : 'bg-surface-4'}`} />
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-semibold font-mono ${CAT_TAG[q.cat]?.cls ?? 'bg-surface-3 text-ink-3'}`}>
              {CAT_TAG[q.cat]?.label ?? q.cat}
            </span>
            {quizLevel === 'mixed' && (
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold font-mono ${LEVEL_TAG[q.level]?.cls ?? 'bg-surface-3 text-ink-3'}`}>
                {LEVEL_TAG[q.level]?.label ?? q.level}
              </span>
            )}
          </div>
        </div>

        <div className="text-[11px] text-ink-3 font-mono mb-2.5">Q{idx + 1} of {questions.length}</div>
        <div className="text-[15px] font-medium text-ink leading-relaxed mb-4">{q.q}</div>

        <div className="flex flex-col gap-2">
          {q.opts.map((opt, i) => {
            let cls = 'quiz-option'
            if (selected !== null) {
              if (i === q.ans) cls = 'quiz-option-correct'
              else if (i === selected) cls = 'quiz-option-wrong'
            }
            return (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                disabled={selected !== null}
                className={`w-full text-left px-3.5 py-3 rounded-lg text-sm leading-snug transition-colors active:opacity-70 ${cls}`}
              >
                {opt}
              </button>
            )
          })}
        </div>

        {selected !== null && (
          <div className="mt-3 px-3.5 py-3 bg-surface-3 rounded-lg text-xs text-ink-3 leading-relaxed border-l-2 border-accent">
            <span className={selected === q.ans ? 'quiz-feedback-correct font-semibold' : 'quiz-feedback-wrong font-semibold'}>
              {selected === q.ans ? '✓ Correct. ' : '✗ Incorrect. '}
            </span>
            {q.exp}
          </div>
        )}

        {selected !== null && (
          <button onClick={handleNext} className="mt-3.5 w-full py-2.5 border border-accent rounded-lg bg-accent-pale text-accent text-sm font-semibold font-mono">
            {idx < questions.length - 1 ? 'Next →' : 'See results'}
          </button>
        )}
      </div>

      <TopThree />
      <QuizHistory todayResult={todayResult} yesterday={yesterday} streak={streak} />
    </div>
  )
}

const MEDALS = ['🥇', '🥈', '🥉']

function TopThree() {
  const [top, setTop] = useState([])

  useEffect(() => {
    getLeaderboard().then(data => setTop(data.slice(0, 3)))
  }, [])

  if (!top.length) return null

  return (
    <div className="card py-2.5">
      <div className="flex items-center gap-4">
        <span className="text-[10px] text-ink-3 font-mono flex-shrink-0">Top 3</span>
        <div className="flex items-center gap-4">
          {top.map((row, i) => (
            <div key={row.user_id} className="flex items-center gap-1.5">
              <span className="text-sm">{MEDALS[i]}</span>
              <Avatar src={row.avatar_url} name={row.full_name} size="sm" />
              <div>
                <div className="text-[11px] font-medium text-ink">
                  {row.full_name?.split(' ')[0] || 'Anon'}
                </div>
                <div className="text-[9px] text-ink-3 font-mono">{row.score}pts</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function QuizHistory({ todayResult, yesterday, streak }) {
  const items = [
    { label: 'Today',     value: todayResult ? `${todayResult.score}/${todayResult.total}` : '—', sub: todayResult ? `${Math.round(todayResult.score/todayResult.total*100)}%` : null },
    { label: 'Yesterday', value: yesterday   ? `${yesterday.score}/${yesterday.total}`     : '—', sub: yesterday   ? `${Math.round(yesterday.score/yesterday.total*100)}%`     : null },
    { label: 'Streak',    value: `${streak}d 🔥`, accent: true },
  ]
  return (
    <div className="card py-2.5">
      <div className="grid grid-cols-3 divide-x divide-[rgba(91,84,232,0.08)]">
        {items.map(({ label, value, sub, accent }) => (
          <div key={label} className="flex flex-col items-center gap-0.5 px-2">
            <span className="text-[9px] text-ink-3 font-mono uppercase tracking-wide">{label}</span>
            <span className={`text-sm font-bold font-mono ${accent ? 'text-accent' : 'text-ink'}`}>{value}</span>
            {sub && <span className="text-[9px] text-ink-3 font-mono">{sub}</span>}
          </div>
        ))}
      </div>
    </div>
  )
}
