import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { NavLink, Link, useLocation, useNavigate, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  LayoutGrid, CalendarDays, ClipboardList, Users, Receipt, HardHat, BarChart3, Search, Bell, Sparkles,
  ChevronDown, Settings, User, RotateCcw, LogOut, CheckCheck, CreditCard, ClipboardCheck, CalendarPlus,
  FileWarning, UserRound, CornerDownLeft, X, SendHorizontal, CircleCheck,
} from 'lucide-react'
import { Logo, Avatar, Popover, Button, cx, ease, LogoMark } from './ui'
import { useLenis } from '../lib/smooth'
import { notifications as seedNotifications, customers, jobsList, invoices, workspace } from '../data'
import NewJobModal from './NewJobModal'

/* ------------------------------ App context ------------------------------ */
const AppCtx = createContext(null)
export const useApp = () => useContext(AppCtx)

const nav = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { to: '/schedule', label: 'Schedule', icon: CalendarDays },
  { to: '/jobs', label: 'Jobs', icon: ClipboardList },
  { to: '/customers', label: 'Customers', icon: Users },
  { to: '/invoices', label: 'Invoices', icon: Receipt, badge: 7 },
  { to: '/team', label: 'Team', icon: HardHat },
  { to: '/reports', label: 'Reports', icon: BarChart3 },
]

export default function AppLayout() {
  const [newJob, setNewJob] = useState(false)
  const [search, setSearch] = useState(false)
  const [ai, setAi] = useState(false)
  const [toasts, setToasts] = useState([])

  const toast = useCallback((text) => {
    const id = Math.random().toString(36).slice(2)
    setToasts((t) => [...t, { id, text }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600)
  }, [])

  useEffect(() => {
    const k = (e) => {
      const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearch(true)
      } else if (!typing && e.key.toLowerCase() === 'n' && !e.metaKey && !e.ctrlKey) {
        setNewJob(true)
      }
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])

  const value = useMemo(() => ({ openNewJob: () => setNewJob(true), openSearch: () => setSearch(true), openAI: () => setAi(true), toast }), [toast])

  return (
    <AppCtx.Provider value={value}>
      <>
        <div className="mx-auto min-h-dvh w-full max-w-[calc(1550px+4rem)] px-4 pb-10 pt-4 sm:px-6 lg:px-8">
          <Header onSearch={() => setSearch(true)} onAI={() => setAi(true)} />
          <AnimatedOutlet />
        </div>
        <NewJobModal open={newJob} onClose={() => setNewJob(false)} />
        <SearchPalette open={search} onClose={() => setSearch(false)} />
        <AIDrawer open={ai} onClose={() => setAi(false)} />
        <Toasts toasts={toasts} />
      </>
    </AppCtx.Provider>
  )
}

function AnimatedOutlet() {
  const outlet = useOutlet()
  const { pathname } = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.28, ease }}
        className="mt-5"
      >
        {outlet}
      </motion.main>
    </AnimatePresence>
  )
}

/* --------------------------------- Header -------------------------------- */
function Header({ onSearch, onAI }) {
  const [menu, setMenu] = useState(null)
  const [notes, setNotes] = useState(seedNotifications)
  const unread = notes.filter((n) => n.unread).length
  const navigate = useNavigate()
  const { toast } = useApp()

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <div className="flex min-w-0 max-w-full flex-wrap items-center gap-x-7 gap-y-3">
        <Link to="/dashboard" className="shrink-0">
          <Logo />
        </Link>
        <nav className="no-scrollbar order-last flex w-full max-w-full items-center sm:order-none sm:w-auto gap-0.5 overflow-x-auto rounded-full border border-line bg-white p-[5px]">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} className="relative">
              {({ isActive }) => (
                <span className={cx('relative flex h-[34px] items-center gap-2 rounded-full px-3.5 text-[14px] transition-colors', isActive ? 'text-white' : 'text-ink-700 hover:bg-fill')}>
                  {isActive && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />
                  )}
                  <span className="relative flex items-center gap-2">
                    {isActive && <n.icon className="size-4 text-honey-400" strokeWidth={1.8} />}
                    <span className="font-medium">{n.label}</span>
                    {n.badge && (
                      <span className={cx('grid h-[18px] min-w-[18px] place-items-center rounded-full px-1 text-[11px] font-semibold', isActive ? 'bg-honey-500 text-ink' : 'bg-danger-soft text-danger-ink')}>
                        {n.badge}
                      </span>
                    )}
                  </span>
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-2.5">
        <Button variant="outline" size="icon" onClick={onSearch} aria-label="Search">
          <Search className="size-[18px]" strokeWidth={1.8} />
        </Button>
        <motion.button
          whileHover={{ rotate: 12, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onAI}
          aria-label="HomeBrew AI"
          className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-honey-400 to-[#f39a2b] text-white shadow-[0_6px_18px_-6px_rgba(240,150,40,0.8)]"
        >
          <Sparkles className="size-[18px]" strokeWidth={2} />
        </motion.button>

        <Popover
          open={menu === 'bell'}
          onClose={() => setMenu(null)}
          className="w-[340px] p-0"
          trigger={
            <Button variant="outline" size="icon" className="relative" onClick={() => setMenu(menu === 'bell' ? null : 'bell')} aria-label="Notifications">
              <Bell className="size-[18px]" strokeWidth={1.8} />
              {unread > 0 && (
                <span className="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-danger px-1 text-[10px] font-semibold text-white ring-2 ring-canvas">{unread}</span>
              )}
            </Button>
          }
        >
          <div className="flex items-center justify-between px-4 py-3">
            <span className="flex items-center gap-2 text-[14px] font-semibold">
              Notifications
              {unread > 0 && <span className="rounded-full bg-honey-200 px-1.5 text-[11px] text-honey-800">{unread}</span>}
            </span>
            <button onClick={() => setNotes((n) => n.map((x) => ({ ...x, unread: false })))} className="flex items-center gap-1 text-[12px] text-subtle hover:text-ink">
              <CheckCheck className="size-3.5" /> Mark all as read
            </button>
          </div>
          <div data-lenis-prevent className="max-h-[360px] space-y-1 overflow-y-auto px-1.5 pb-1.5">
            {notes.map((n, i) => {
              const Icon = { pay: CreditCard, job: ClipboardCheck, booking: CalendarPlus, invoice: FileWarning, team: UserRound }[n.icon]
              return (
                <button
                  key={i}
                  onClick={() => setNotes((all) => all.map((x, j) => (j === i ? { ...x, unread: false } : x)))}
                  className={cx('flex w-full gap-3 rounded-xl px-3 py-2.5 text-left transition-colors', n.unread ? 'bg-honey-50 hover:bg-honey-100' : 'hover:bg-fill')}
                >
                  <span className={cx('mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg', n.icon === 'pay' ? 'bg-success-soft text-success-ink' : n.icon === 'invoice' ? 'bg-danger-soft text-danger-ink' : 'bg-honey-100 text-honey-800')}>
                    <Icon className="size-3.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-medium leading-snug text-ink">{n.title}</span>
                    <span className="mt-0.5 block text-[11.5px] text-muted">{n.cat} · {n.ago}</span>
                  </span>
                  {n.unread && <span className="mt-1.5 size-2 shrink-0 rounded-full bg-honey-500" />}
                </button>
              )
            })}
          </div>
        </Popover>

        <Popover
          open={menu === 'me'}
          onClose={() => setMenu(null)}
          className="w-[220px]"
          trigger={
            <button onClick={() => setMenu(menu === 'me' ? null : 'me')} className="flex items-center gap-2.5 rounded-full py-1 pl-1 pr-2 transition-colors hover:bg-white">
              <Avatar initials="DC" size={36} ring={false} className="!bg-honey-300" />
              <span className="hidden text-left sm:block">
                <span className="block text-[15px] font-semibold leading-tight">{workspace.owner}</span>
                <span className="block text-[12px] text-muted">Owner · {workspace.business}</span>
              </span>
              <ChevronDown className={cx('size-4 text-subtle transition-transform', menu === 'me' && 'rotate-180')} />
            </button>
          }
        >
          <p className="px-3 pb-1 pt-1.5 text-[11px] text-muted">Your private demo workspace</p>
          {[
            { icon: Settings, label: 'Workspace settings', go: () => navigate('/settings') },
            { icon: User, label: 'My account', go: () => navigate('/settings#account') },
            { icon: RotateCcw, label: 'Reset demo data', go: () => toast('Demo data reset to a fresh sample set') },
          ].map((it) => (
            <button key={it.label} onClick={() => { setMenu(null); it.go() }} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] hover:bg-fill">
              <it.icon className="size-4 text-subtle" strokeWidth={1.8} /> {it.label}
            </button>
          ))}
          <div className="my-1 h-px bg-line-soft" />
          <button onClick={() => navigate('/login')} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] text-danger hover:bg-danger-soft">
            <LogOut className="size-4" strokeWidth={1.8} /> Log out
          </button>
        </Popover>
      </div>
    </header>
  )
}

/* ------------------------------ Search (⌘K) ------------------------------ */
function SearchPalette({ open, onClose }) {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const input = useRef(null)
  useEffect(() => {
    if (open) {
      setQ('')
      setTimeout(() => input.current?.focus(), 50)
    }
  }, [open])
  useEffect(() => {
    if (!open) return
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, onClose])

  const go = (to) => { onClose(); navigate(to) }
  const jump = [
    { title: "Today's schedule", sub: 'Week calendar & crews', to: '/schedule' },
    { title: 'Jobs in progress', sub: 'Live crew status', to: '/jobs' },
    { title: 'Overdue invoices', sub: 'Follow up on late payments', to: '/invoices' },
    { title: 'Team', sub: 'Members, crews & time off', to: '/team' },
  ]
  const s = q.trim().toLowerCase()
  const results = s
    ? [
        ...customers.filter((c) => c.name.toLowerCase().includes(s)).slice(0, 4).map((c) => ({ title: c.name, sub: `Customer · ${c.phone}`, to: '/customers' })),
        ...jobsList.filter((j) => j.id.toLowerCase().includes(s) || j.service.toLowerCase().includes(s)).slice(0, 4).map((j) => ({ title: `${j.id} · ${j.service}`, sub: `Job · ${j.customer}`, to: '/jobs' })),
        ...invoices.filter((i) => i.id.toLowerCase().includes(s)).slice(0, 4).map((i) => ({ title: i.id, sub: `Invoice · ${i.customer}`, to: '/invoices' })),
      ]
    : jump

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] flex justify-center px-4 pt-[9vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-ink/20 backdrop-blur-[3px]" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease }}
            className="relative h-fit w-full max-w-[480px] overflow-hidden rounded-[22px] bg-white shadow-pop"
          >
            <div className="flex items-center gap-3 border-b border-line-soft px-4">
              <Search className="size-[18px] text-subtle" />
              <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search customers, jobs (e.g. 1052) or invoices…" className="h-14 flex-1 bg-transparent text-[14px] outline-none placeholder:text-faint" />
              <kbd className="rounded-md border border-line bg-fill px-1.5 py-0.5 text-[11px] text-subtle">Esc</kbd>
            </div>
            <div className="p-2">
              <p className="px-2 pb-1.5 pt-1 text-[11.5px] text-muted">{s ? `${results.length} results` : 'Jump to'}</p>
              {results.length === 0 && <p className="px-3 py-6 text-center text-[13px] text-muted">Nothing matches “{q}”.</p>}
              {results.map((r, i) => (
                <button key={r.title + i} onClick={() => go(r.to)} className="group flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left hover:bg-fill">
                  <span className="grid size-8 place-items-center rounded-lg border border-line bg-white text-subtle group-hover:text-ink">
                    <CornerDownLeft className="size-3.5" />
                  </span>
                  <span>
                    <span className="block text-[13.5px] font-medium">{r.title}</span>
                    <span className="block text-[12px] text-muted">{r.sub}</span>
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* -------------------------------- AI drawer ------------------------------ */
const answers = {
  'How is revenue this month?': "You've collected $36,705 of your $60,000 goal (61%) with 13 days left. That's 2.3% behind the same point in November — office cleaning dropped the most.",
  'Which invoices are overdue?': '7 invoices are overdue for $2,965 in total. The largest are Linh Nguyen ($740), Harper & Co. Studio ($520) and Rosa Rivera ($245). Automatic reminders are on.',
  'Who is free today?': 'Crew F (Mia & Marcus) has nothing booked today — 8 free hours. Crew D and Crew E each have about 30 minutes open after their last job.',
  'How many booking requests are waiting?': '6 booking requests are waiting — 2 came in from your booking page today. Noah Brooks (Deep Cleaning) and Sara Ahmed (Move-out) are the newest.',
}
function AIDrawer({ open, onClose }) {
  const [msgs, setMsgs] = useState([])
  const [text, setText] = useState('')
  const [thinking, setThinking] = useState(false)
  const lenis = useLenis()
  const end = useRef(null)
  useEffect(() => {
    open ? lenis?.stop() : lenis?.start()
  }, [open, lenis])
  useEffect(() => {
    end.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [msgs, thinking])
  useEffect(() => {
    if (!open) return
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, onClose])

  const ask = (q) => {
    if (!q.trim()) return
    setMsgs((m) => [...m, { from: 'me', text: q }])
    setText('')
    setThinking(true)
    setTimeout(() => {
      setThinking(false)
      setMsgs((m) => [...m, { from: 'ai', text: answers[q] || "Here's what I see: 14 jobs today, 3 in progress, $10,355 outstanding and 1 job without a crew (Grace Thompson, 1:30 PM). Want me to assign Crew F?" }])
    }, 900)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[85]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-ink/15" onClick={onClose} />
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 40, opacity: 0 }}
            transition={{ duration: 0.35, ease }}
            className="honey-panel absolute bottom-3 right-3 top-3 flex w-[min(370px,calc(100%-24px))] flex-col overflow-hidden rounded-[28px] shadow-pop"
          >
            <div className="hex-pattern pointer-events-none absolute right-0 top-0 h-56 w-72" />
            <div className="relative flex items-start gap-3 p-5">
              <span className="grid size-10 place-items-center rounded-xl bg-honey-500 text-ink"><Sparkles className="size-5" /></span>
              <div className="flex-1">
                <p className="flex items-center gap-2 font-display text-[19px] font-semibold">HomeBrew AI <span className="rounded-full bg-ink px-1.5 py-0.5 text-[10px] font-semibold text-honey-400">Beta</span></p>
                <p className="text-[12px] text-subtle">Answers with live numbers from your workspace</p>
              </div>
              <Button variant="outline" size="iconSm" onClick={onClose}><X className="size-4" /></Button>
            </div>
            <div data-lenis-prevent className="relative flex-1 space-y-3 overflow-y-auto px-4">
              {msgs.length === 0 &&
                [0, 1, 2].map((i) => (
                  <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }} className="h-[76px] rounded-2xl bg-white/50" />
                ))}
              {msgs.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={cx('max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed', m.from === 'me' ? 'ml-auto bg-ink text-white' : 'bg-white shadow-card')}>
                  {m.text}
                </motion.div>
              ))}
              {thinking && (
                <div className="flex w-16 gap-1 rounded-2xl bg-white px-3.5 py-3 shadow-card">
                  {[0, 1, 2].map((i) => (
                    <motion.span key={i} className="size-1.5 rounded-full bg-honey-600" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.7, delay: i * 0.12 }} />
                  ))}
                </div>
              )}
              <div ref={end} />
            </div>
            <div className="relative space-y-2 p-4">
              <div className="flex flex-wrap gap-1.5">
                {Object.keys(answers).map((q) => (
                  <button key={q} onClick={() => ask(q)} className="rounded-full bg-white px-2.5 py-1.5 text-[11.5px] text-ink-700 shadow-card hover:bg-honey-50">{q}</button>
                ))}
              </div>
              <form onSubmit={(e) => { e.preventDefault(); ask(text) }} className="flex items-center gap-2 rounded-full bg-white py-1.5 pl-4 pr-1.5 shadow-card">
                <Sparkles className="size-4 text-honey-600" />
                <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask about revenue, crews or customers…" className="flex-1 bg-transparent text-[13px] outline-none placeholder:text-faint" />
                <button className="grid size-8 place-items-center rounded-full bg-ink/40 text-white transition hover:bg-ink"><SendHorizontal className="size-3.5" /></button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Toasts({ toasts }) {
  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-[100] flex -translate-x-1/2 flex-col items-center gap-2">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div key={t.id} initial={{ opacity: 0, y: 16, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }} className="flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[13px] text-white shadow-pop">
            <CircleCheck className="size-4 text-honey-400" /> {t.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export { LogoMark }
