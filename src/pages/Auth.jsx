import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CalendarDays, ClipboardList, Receipt, ArrowRight, Sparkles, Loader2, ChevronDown, Check } from 'lucide-react'
import { Logo, HexMeter, Field, inputCls, cx, ease, CountUp } from '../components/ui'

const features = [
  { icon: CalendarDays, title: 'Schedule & dispatch crews', text: 'A live week calendar with crew availability and smart assignment.' },
  { icon: ClipboardList, title: 'Jobs with proof of service', text: 'Checklists, before & after photos and live job status.' },
  { icon: Receipt, title: 'Quotes, invoices & payments', text: 'Get paid faster with reminders that chase overdue balances for you.' },
]

function AuthShell({ children }) {
  return (
    <div className="mx-auto grid min-h-dvh w-full max-w-[1550px] gap-4 p-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:p-3.5">
      <motion.section
        initial={{ opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease }}
        className="auth-hero relative hidden flex-col overflow-hidden rounded-[30px] p-8 lg:flex"
      >
        <div className="hex-pattern pointer-events-none absolute right-0 top-0 h-[320px] w-[420px]" />
        <Logo />
        <div className="mt-auto max-w-[460px]">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
            className="font-display text-[44px] font-semibold leading-[1.08] text-ink"
          >
            Run your service business. All in one place.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.2 }} className="mt-4 max-w-[350px] text-[15px] leading-relaxed text-subtle">
            Customers, bookings, crews, invoices and growth — the operating system built for cleaning and home service teams.
          </motion.p>
          <ul className="mt-6 space-y-3.5">
            {features.map((f, i) => (
              <motion.li key={f.title} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease, delay: 0.3 + i * 0.08 }} className="flex gap-3">
                <span className="grid size-[26px] shrink-0 place-items-center rounded-lg bg-white shadow-card">
                  <f.icon className="size-3.5 text-ink-700" strokeWidth={1.8} />
                </span>
                <span>
                  <span className="block text-[14px] font-semibold text-ink">{f.title}</span>
                  <span className="block text-[13px] text-subtle">{f.text}</span>
                </span>
              </motion.li>
            ))}
          </ul>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.55 }}
            className="mt-8 w-[360px] rounded-[22px] bg-white/80 p-4 shadow-card backdrop-blur"
          >
            <p className="text-[13px] text-ink-700">Collected this month</p>
            <div className="mt-1 flex items-end justify-between">
              <CountUp value={48260} format={(v) => '$' + Math.round(v).toLocaleString('en-US')} className="font-display text-[30px] font-semibold leading-none" />
              <span className="text-[13px] font-semibold text-honey-800">80% of goal</span>
            </div>
            <HexMeter value={0.8} perRow={10} rows={2} size={21} className="mt-3" faded="rgba(255,255,255,0)" />
          </motion.div>
        </div>
      </motion.section>
      <section className="flex items-center justify-center px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.15 }} className="w-full max-w-[338px]">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          {children}
        </motion.div>
      </section>
    </div>
  )
}

export function Login() {
  const navigate = useNavigate()
  const [demoLoading, setDemoLoading] = useState(false)
  const [loading, setLoading] = useState(false)

  const demo = () => {
    setDemoLoading(true)
    setTimeout(() => navigate('/dashboard'), 900)
  }
  const signIn = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => navigate('/dashboard'), 700)
  }

  return (
    <AuthShell>
      <h2 className="font-display text-[27px] font-semibold">Welcome back</h2>
      <p className="mt-1 text-[14px] text-subtle">Sign in to your HomeBrew workspace.</p>
      <form onSubmit={signIn} className="mt-6 space-y-3.5">
        <Field label="Email">
          <input type="email" placeholder="you@company.com" className={cx(inputCls, 'rounded-[14px]')} />
        </Field>
        <Field label="Password">
          <input type="password" placeholder="••••••••" className={cx(inputCls, 'rounded-[14px]')} />
        </Field>
        <motion.button whileTap={{ scale: 0.98 }} className="flex h-[38px] w-full items-center justify-center gap-2 rounded-full bg-ink text-[14px] font-medium text-white transition hover:bg-ink-700">
          {loading ? <Loader2 className="size-4 animate-spin" /> : <>Sign in <ArrowRight className="size-3.5 text-honey-400" /></>}
        </motion.button>
      </form>
      <div className="my-5 flex items-center gap-3 text-[11px] text-faint">
        <span className="h-px flex-1 bg-line" /> OR <span className="h-px flex-1 bg-line" />
      </div>
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={demo}
        disabled={demoLoading}
        className="flex h-[38px] w-full items-center justify-center gap-2 rounded-full bg-honey-500 text-[14px] font-medium text-ink transition hover:bg-honey-400 disabled:opacity-60"
      >
        {demoLoading ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
        Explore the live demo
      </motion.button>
      <p className="mt-3 text-center text-[12px] leading-relaxed text-subtle">
        No sign-up needed — opens your own private copy of BrightNest Cleaning, a sample cleaning company.
      </p>
      <p className="mt-10 text-center text-[13px] text-subtle">
        New to HomeBrew?{' '}
        <Link to="/signup" className="font-semibold text-ink hover:underline">
          Create your workspace
        </Link>
      </p>
    </AuthShell>
  )
}

export function Signup() {
  const navigate = useNavigate()
  const [sample, setSample] = useState(true)
  const [loading, setLoading] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => navigate('/dashboard'), 800)
  }
  return (
    <AuthShell>
      <h2 className="font-display text-[27px] font-semibold">Create your workspace</h2>
      <p className="mt-1 text-[14px] text-subtle">Free during the beta. No card required.</p>
      <form onSubmit={submit} className="mt-6 space-y-3.5">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Your name">
            <input placeholder="Daniel Carter" className={cx(inputCls, 'h-9 rounded-[14px] text-[13px]')} />
          </Field>
          <Field label="Business name">
            <input placeholder="BrightNest Cleaning" className={cx(inputCls, 'h-9 rounded-[14px] text-[13px]')} />
          </Field>
        </div>
        <Field label="Industry">
          <div className="relative">
            <select className={cx(inputCls, 'h-9 appearance-none rounded-[14px] text-[13px]')}>
              {['Cleaning', 'Lawn care', 'Pest control', 'Handyman', 'Pool service', 'Other home service'].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-subtle" />
          </div>
        </Field>
        <Field label="Work email">
          <input type="email" placeholder="you@company.com" className={cx(inputCls, 'h-9 rounded-[14px] text-[13px]')} />
        </Field>
        <Field label="Password" hint="At least 8 characters.">
          <input type="password" className={cx(inputCls, 'h-9 rounded-[14px] text-[13px]')} />
        </Field>
        <button type="button" onClick={() => setSample((s) => !s)} className="flex items-start gap-2 text-left text-[12px] text-ink-700">
          <span className={cx('mt-0.5 grid size-4 shrink-0 place-items-center rounded-[5px] transition', sample ? 'bg-ink text-white' : 'border border-line bg-white')}>
            {sample && <Check className="size-3" strokeWidth={3} />}
          </span>
          <span>
            Start with sample customers, jobs and invoices <span className="text-muted">(you can reset them later in Settings)</span>
          </span>
        </button>
        <motion.button whileTap={{ scale: 0.98 }} className="flex h-[38px] w-full items-center justify-center gap-2 rounded-full bg-ink text-[14px] font-medium text-white transition hover:bg-ink-700">
          {loading ? <Loader2 className="size-4 animate-spin" /> : <>Create workspace <ArrowRight className="size-3.5 text-honey-400" /></>}
        </motion.button>
      </form>
      <p className="mt-6 text-center text-[13px] text-subtle">
        Already using HomeBrew?{' '}
        <Link to="/login" className="font-semibold text-ink hover:underline">
          Sign in
        </Link>
      </p>
    </AuthShell>
  )
}
