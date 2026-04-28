import { useEffect, useRef, useState } from 'react'
import Quiz      from './components/Quiz'
import Today     from './components/Today'
import Session   from './components/Session'
import Roadmap   from './components/Roadmap'
import Reminders from './components/Reminders'
import Settings  from './components/Settings'
import Avatar    from './components/Avatar'
import { getSyncState, useStore } from './store/useStore'
import { supabase } from './lib/supabase'
import { loadUserState, saveUserState, upsertProfile } from './lib/db'

const TABS = [
  { id: 'quiz',      label: 'Quiz',     icon: '⚡' },
  { id: 'today',     label: 'Today',    icon: '◉' },
  { id: 'session',   label: 'Session',  icon: '▶' },
  { id: 'roadmap',   label: 'Syllabus', icon: '⬡' },
  { id: 'reminders', label: 'Alerts',   icon: '◎' },
]

const CONTENT = { quiz: Quiz, today: Today, session: Session, roadmap: Roadmap, reminders: Reminders, settings: Settings }
const IMPORT_KEY_PREFIX = 'cgpsc-imported-user:'
const SIGNIN_SNOOZE_KEY = 'cgpsc-signin-snooze-until'

const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj || {}, key)
const valueOrFallback = (remote, local, key) => (hasOwn(remote, key) ? remote[key] : local[key])
const asArray = (value, fallback = []) => (Array.isArray(value) ? value : fallback)
const asObject = (value, fallback = {}) => (value && typeof value === 'object' && !Array.isArray(value) ? value : fallback)
const safeStringify = (value) => {
  try {
    return JSON.stringify(value)
  } catch {
    return ''
  }
}

function mergeReminders(localReminders = [], remoteReminders = []) {
  const localMap = new Map(asArray(localReminders).map((r) => [r.id, r]))
  const remoteMap = new Map(asArray(remoteReminders).map((r) => [r.id, r]))
  const ids = new Set([...localMap.keys(), ...remoteMap.keys()])
  const merged = []
  for (const id of ids) {
    const local = asObject(localMap.get(id))
    const remote = asObject(remoteMap.get(id))
    merged.push({ ...local, ...remote, id })
  }
  return merged
}

function mergeSessionLog(localLog = [], remoteLog = []) {
  return [...new Set([...asArray(remoteLog), ...asArray(localLog)])].slice(0, 10)
}

function mergeQuizHistory(localHistory = [], remoteHistory = []) {
  const byKey = new Map()
  for (const item of [...asArray(remoteHistory), ...asArray(localHistory)]) {
    if (!item || typeof item !== 'object' || !item.date) continue
    const key = `${item.date}:${item.score}:${item.total}`
    if (!byKey.has(key)) byKey.set(key, { date: item.date, score: Number(item.score) || 0, total: Number(item.total) || 0 })
  }
  return [...byKey.values()]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 30)
}

function mergeUserState(localState, remoteState) {
  const remote = asObject(remoteState)
  const local = localState || {}
  return {
    checks: Array.isArray(valueOrFallback(remote, local, 'checks')) ? valueOrFallback(remote, local, 'checks') : local.checks,
    startDate: valueOrFallback(remote, local, 'startDate') || local.startDate,
    targetDate: valueOrFallback(remote, local, 'targetDate') || local.targetDate,
    pauseActive: Boolean(valueOrFallback(remote, local, 'pauseActive')),
    pauseFrom: valueOrFallback(remote, local, 'pauseFrom') || '',
    pauseUntil: valueOrFallback(remote, local, 'pauseUntil') || '',
    themeMode: valueOrFallback(remote, local, 'themeMode') || 'system',
    reminders: mergeReminders(local.reminders, remote.reminders),
    sessionLog: mergeSessionLog(local.sessionLog, remote.sessionLog),
    quizLevel: valueOrFallback(remote, local, 'quizLevel') || local.quizLevel,
    quizCategory: valueOrFallback(remote, local, 'quizCategory') || local.quizCategory,
    quizHistory: mergeQuizHistory(local.quizHistory, remote.quizHistory),
  }
}

export default function App() {
  const [active, setActive] = useState('today')
  const [session, setSession] = useState(null)
  const [showSignOut, setShowSignOut] = useState(false)
  const [authLoading, setAuthLoading] = useState(false)
  const [authError, setAuthError] = useState('')
  const [syncStatus, setSyncStatus] = useState('guest')
  const [syncReady, setSyncReady] = useState(false)
  const [notice, setNotice] = useState('')
  const [showSignInPrompt, setShowSignInPrompt] = useState(false)
  const [promptReason, setPromptReason] = useState('save your progress')
  const promptShownThisSession = useRef(false)
  const { pauseActive, resumeNow, targetDate, themeMode } = useStore()
  const syncSignature = useStore((s) => safeStringify(getSyncState(s)))
  const daysLeft = Math.max(0, Math.round((new Date(targetDate) - new Date()) / 86400000))

  const Content = CONTENT[active]
  const user = session?.user

  async function signInWithGoogle() {
    setAuthLoading(true)
    setAuthError('')
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    })
    if (error) {
      setAuthError(error.message)
      setAuthLoading(false)
    }
  }

  function shouldSnoozePrompt() {
    const snoozeUntil = Number(localStorage.getItem(SIGNIN_SNOOZE_KEY) || 0)
    return Number.isFinite(snoozeUntil) && snoozeUntil > Date.now()
  }

  function handleGuestMilestone(reason = 'save your progress') {
    if (user) return
    if (promptShownThisSession.current) return
    if (shouldSnoozePrompt()) return
    promptShownThisSession.current = true
    setPromptReason(reason)
    setShowSignInPrompt(true)
  }

  function dismissSignInPrompt() {
    const snoozeUntil = Date.now() + (24 * 60 * 60 * 1000)
    localStorage.setItem(SIGNIN_SNOOZE_KEY, String(snoozeUntil))
    setShowSignInPrompt(false)
  }

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data }) => setSession(data.session))
      .catch(() => setSession(null))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!user) {
      setSyncStatus('guest')
      setSyncReady(false)
      return
    }

    let cancelled = false

    const hydrateFromCloud = async () => {
      setSyncReady(false)
      setSyncStatus('syncing')
      try {
        const { id, user_metadata } = user
        await upsertProfile(id, user_metadata?.full_name || user_metadata?.name, user_metadata?.avatar_url)

        const importKey = `${IMPORT_KEY_PREFIX}${id}`
        const isFirstImport = !localStorage.getItem(importKey)
        const localState = getSyncState(useStore.getState())
        const remoteRow = await loadUserState(id)
        const merged = mergeUserState(localState, remoteRow?.state_json || {})
        useStore.getState().hydrateSyncedState(merged)
        await saveUserState(id, merged)
        localStorage.setItem(importKey, '1')

        if (!cancelled) {
          setSyncStatus('synced')
          setSyncReady(true)
          if (isFirstImport) setNotice('Local progress imported and synced.')
        }
      } catch (e) {
        if (!cancelled) {
          setSyncStatus('failed')
          setSyncReady(true)
        }
      }
    }

    hydrateFromCloud()
    return () => { cancelled = true }
  }, [user?.id])

  useEffect(() => {
    if (!notice) return
    const t = setTimeout(() => setNotice(''), 3500)
    return () => clearTimeout(t)
  }, [notice])

  useEffect(() => {
    if (!user || !syncReady) return
    const timer = setTimeout(async () => {
      setSyncStatus('syncing')
      try {
        await saveUserState(user.id, getSyncState(useStore.getState()))
        setSyncStatus('synced')
      } catch {
        setSyncStatus('failed')
      }
    }, 1200)
    return () => clearTimeout(timer)
  }, [user?.id, syncSignature, syncReady])

  useEffect(() => {
    if (!user || !syncReady) return
    let cancelled = false

    const pullLatest = async () => {
      try {
        const remote = await loadUserState(user.id)
        if (cancelled || !remote?.state_json) return
        const local = getSyncState(useStore.getState())
        const merged = mergeUserState(local, remote.state_json)
        if (JSON.stringify(merged) !== JSON.stringify(local)) {
          useStore.getState().hydrateSyncedState(merged)
        }
        setSyncStatus('synced')
      } catch {
        if (!cancelled) setSyncStatus('failed')
      }
    }

    const onFocus = () => {
      if (document.visibilityState === 'visible') pullLatest()
    }

    window.addEventListener('focus', onFocus)
    document.addEventListener('visibilitychange', onFocus)
    return () => {
      cancelled = true
      window.removeEventListener('focus', onFocus)
      document.removeEventListener('visibilitychange', onFocus)
    }
  }, [user?.id, syncReady])

  useEffect(() => {
    if (user) setShowSignInPrompt(false)
  }, [user?.id])

  useEffect(() => {
    const root = document.documentElement

    if (themeMode === 'system') {
      delete root.dataset.theme
      return
    }

    root.dataset.theme = themeMode
  }, [themeMode])

  return (
    <div className="flex flex-col h-full bg-surface-2 text-ink">
      {/* Header */}
      <header
        className="flex items-center justify-between px-5 bg-surface border-b border-[var(--border-soft-color)] flex-shrink-0"
        style={{ paddingTop: 'calc(14px + env(safe-area-inset-top, 0px))', paddingBottom: '12px' }}
      >
        <h1 className="font-mono text-[17px] font-bold text-ink tracking-tight">
          <span className="text-accent">//</span> cgpsc.prep
        </h1>
        <div className="flex items-center gap-2">
          {!user && (
            <button
              onClick={signInWithGoogle}
              disabled={authLoading}
              className="text-[11px] px-2.5 py-1 rounded-full bg-accent-pale text-accent border border-[rgba(91,84,232,0.20)] font-mono disabled:opacity-60"
            >
              {authLoading ? 'connecting...' : 'sign in'}
            </button>
          )}
          {pauseActive && (
            <button
              onClick={resumeNow}
              className="text-[11px] px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 font-mono"
            >
              ⏸ paused
            </button>
          )}
          <span className="text-[11px] font-mono text-ink-3">{daysLeft}d left</span>
          <span className={`text-[11px] font-mono ${syncStatus === 'failed' ? 'text-red-600' : 'text-ink-3'}`}>
            {user ? (syncStatus === 'failed' ? 'sync failed' : syncStatus === 'syncing' ? 'syncing...' : 'synced') : 'guest'}
          </span>
          {user && (
            <div className="relative">
              <button onClick={() => setShowSignOut(s => !s)}>
                <Avatar src={user.user_metadata?.avatar_url} name={user.user_metadata?.full_name || user.email} size="sm" />
              </button>
              {showSignOut && (
                <div className="absolute right-0 top-9 bg-surface border border-[var(--border-soft-color)] rounded-xl shadow-lg overflow-hidden z-50 min-w-[160px]">
                  <div className="px-3 py-2 text-[11px] text-ink-3 font-mono border-b border-[var(--border-soft-color)] truncate">
                    {user.email}
                  </div>
                  <button
                    onClick={() => { setActive('settings'); setShowSignOut(false) }}
                    className="w-full text-left px-3 py-2.5 text-sm text-ink-2 hover:bg-surface-3 transition-colors"
                  >
                    Settings
                  </button>
                  <button
                    onClick={() => { supabase.auth.signOut(); setShowSignOut(false) }}
                    className="w-full text-left px-3 py-2.5 text-sm text-red-600 hover:bg-surface-3 transition-colors border-t border-[var(--border-soft-color)]"
                  >
                    Sign out
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {(notice || authError) && (
        <div className="px-4 pt-2 md:px-8 md:pt-3">
          {notice && (
            <div className="max-w-2xl mx-auto mb-2 px-3 py-2 rounded-lg text-xs font-mono bg-green-50 text-green-700 border border-green-200">
              {notice}
            </div>
          )}
          {authError && (
            <div className="max-w-2xl mx-auto mb-2 px-3 py-2 rounded-lg text-xs font-mono bg-red-50 text-red-700 border border-red-200">
              {authError}
            </div>
          )}
        </div>
      )}

      {/* Body */}
      <div className="flex flex-1 min-h-0">
        {/* Desktop sidebar nav */}
        <aside className="hidden md:flex flex-col w-52 bg-surface border-r border-[var(--border-soft-color)] flex-shrink-0 py-3">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`flex items-center gap-3 px-5 py-3 text-sm font-medium transition-colors text-left border-l-2 ${
                active === tab.id
                  ? 'text-accent bg-accent-pale border-accent'
                  : 'text-ink-2 border-transparent hover:bg-surface-3 hover:text-ink'
              }`}
            >
              <span className="text-lg leading-none">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </aside>

        {/* Scrollable content */}
        <div className="flex-1 scrollable px-4 pt-4 md:px-8 md:pt-6 mobile-nav-pad">
          <div className="max-w-2xl mx-auto">
            {active === 'settings' ? (
              <Settings user={user} onGoogleSignIn={signInWithGoogle} authLoading={authLoading} syncStatus={syncStatus} />
            ) : active === 'quiz' ? (
              <Quiz user={user} onGoogleSignIn={signInWithGoogle} onGuestMilestone={handleGuestMilestone} />
            ) : active === 'session' ? (
              <Session user={user} onGuestMilestone={handleGuestMilestone} />
            ) : (
              <Content />
            )}
          </div>
        </div>
      </div>

      {/* Mobile bottom nav */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-[var(--border-soft-color)] flex items-start pt-2 z-50"
        style={{ height: 'calc(64px + env(safe-area-inset-bottom, 0px))' }}
      >
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`flex-1 flex flex-col items-center gap-1 pb-1 border-none bg-transparent cursor-pointer transition-colors ${
              active === tab.id ? 'text-accent' : 'text-ink-3'
            }`}
          >
            <span className="text-xl leading-none">{tab.icon}</span>
            <span className="text-[10px] font-medium">{tab.label}</span>
          </button>
        ))}
      </nav>

      {showSignInPrompt && !user && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/30 px-4">
          <div className="w-full max-w-sm rounded-xl border border-[var(--border-soft-color)] bg-surface p-4 shadow-xl">
            <div className="text-sm font-semibold text-ink">Save today&apos;s progress</div>
            <div className="mt-1 text-xs text-ink-3">
              Sign in with Google to {promptReason} and sync across devices.
            </div>
            <div className="mt-4 flex gap-2">
              <button
                onClick={dismissSignInPrompt}
                className="flex-1 rounded-lg border border-[var(--border-soft-color)] bg-surface-3 px-3 py-2 text-sm text-ink-3"
              >
                Later
              </button>
              <button
                onClick={signInWithGoogle}
                disabled={authLoading}
                className="flex-1 rounded-lg border border-[rgba(91,84,232,0.20)] bg-accent-pale px-3 py-2 text-sm font-semibold text-accent disabled:opacity-60"
              >
                {authLoading ? 'Connecting...' : 'Sign in'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
