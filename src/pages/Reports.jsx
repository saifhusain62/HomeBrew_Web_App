import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Wallet, CircleCheck, Receipt, UserPlus, Download, ArrowUpRight, Sparkles, TrendingDown, CalendarDays, FileWarning, TriangleAlert, ArrowRight, SendHorizontal } from 'lucide-react'
import { Card, HoneyPanel, StatCard, Button, PillToggle, HexMeter, Progress, cx, PageHeader, fadeUp, ease } from '../components/ui'
import { monthlyRevenue } from '../data'
import { useApp } from '../components/AppLayout'

const datasets = {
  Month: { bars: monthlyRevenue.map((d) => ({ l: d.m, v: d.v })), target: 60, max: 75, ticks: [0, 25, 50, 75], cur: 11 },
  Quarter: { bars: [{ l: 'Q1', v: 112.6 }, { l: 'Q2', v: 141.2 }, { l: 'Q3', v: 148.9 }, { l: 'Q4', v: 157.9 }], target: 180, max: 225, ticks: [0, 75, 150, 225], cur: 3 },
  Year: { bars: [{ l: '2023', v: 402 }, { l: '2024', v: 468 }, { l: '2025', v: 521 }, { l: '2026', v: 560.6 }], target: 720, max: 900, ticks: [0, 300, 600, 900], cur: 3 },
}

function TargetChart({ period }) {
  const d = datasets[period]
  const [hover, setHover] = useState(null)
  const show = hover ?? d.cur
  return (
    <Card delay={0.12} className="p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-[19px] font-semibold">Revenue vs. target</h2>
          <p className="mt-0.5 text-[13px] text-muted">Collected revenue by {period.toLowerCase()} against your {period === 'Month' ? 'monthly' : period === 'Quarter' ? 'quarterly' : 'yearly'} goal.</p>
        </div>
        <div className="flex flex-wrap gap-4 text-[12px] text-ink-700">
          <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-[3px] bg-honey-500" /> Collected</span>
          <span className="flex items-center gap-1.5"><span className="dashed-target h-[2px] w-3 text-ink" /> Monthly target</span>
          <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-[3px] bg-[#fbd9c4]" /> Below target</span>
        </div>
      </div>
      <div className="relative mt-6 flex h-[230px]">
        <div className="relative w-11 shrink-0">
          <div className="absolute inset-x-0 bottom-7 top-0">
            {d.ticks.map((t) => (
              <span key={t} className="absolute left-0 translate-y-1/2 text-[11px] leading-none text-muted" style={{ bottom: `${(t / d.max) * 100}%` }}>
                ${t}K
              </span>
            ))}
          </div>
        </div>
        <div className="relative flex-1">
          <div className="absolute inset-x-0 bottom-7 top-0">
            {d.ticks.map((t) => (
              <span key={t} className="absolute inset-x-0 border-t border-line-soft" style={{ bottom: `${(t / d.max) * 100}%` }} />
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={period} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex">
              {d.bars.map((b, i) => {
                const above = b.v >= d.target
                const isCur = i === d.cur
                const h = (b.v / d.max) * 100
                const th = (d.target / d.max) * 100
                return (
                  <div key={b.l} className="relative flex flex-1 flex-col items-center" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
                    <div className="relative w-full flex-1">
                      {isCur && (
                        <span className="absolute left-1/2 w-[36%] max-w-[34px] -translate-x-1/2 rounded-t-lg border border-dashed border-honey-400 bg-honey-50" style={{ bottom: 0, height: `${th}%` }} />
                      )}
                      <motion.span
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.05 }}
                        className={cx('absolute bottom-0 left-1/2 w-[36%] max-w-[34px] -translate-x-1/2 rounded-t-lg', show === i && 'brightness-95')}
                        style={{
                          background: isCur ? '#f5be38' : above ? 'linear-gradient(180deg,#fbdd8c,#fef2cc)' : 'linear-gradient(180deg,#fbcfb3,#fdeee4)',
                        }}
                      />
                      <span className={cx('absolute left-1/2 h-[2px] w-[42%] max-w-[40px] -translate-x-1/2 rounded-full', i >= d.cur - 1 ? 'bg-ink' : 'bg-danger')} style={{ bottom: `${th}%` }} />
                      {show === i && (
                        <motion.span
                          layoutId="target-tip"
                          className="absolute left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold text-white"
                          style={{ bottom: `calc(${Math.max(h, th)}% + 10px)` }}
                        >
                          ${b.v.toFixed(1)}K · {Math.round((b.v / d.target) * 100)}% of goal
                        </motion.span>
                      )}
                    </div>
                    <span className={cx('h-7 pt-2.5 text-[12px]', isCur ? 'font-semibold text-ink' : 'text-muted')}>{b.l}</span>
                  </div>
                )
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Card>
  )
}

const svc = [
  ['Recurring standard', 43, '$15.6K', '#93c5fd'],
  ['Office cleaning', 26, '$9.2K', '#20201f'],
  ['Deep cleaning', 19, '$6.9K', '#f5be38'],
  ['Windows & carpets', 7, '$2.6K', '#fdba8c'],
  ['Move-in / move-out', 5, '$1.6K', '#86d38f'],
]
function Donut() {
  const r = 52
  const C = 2 * Math.PI * r
  let acc = 0
  return (
    <svg viewBox="0 0 140 140" className="size-[130px] shrink-0 -rotate-90">
      {svc.map(([l, p, , c], i) => {
        const len = (p / 100) * C - 3
        const off = acc
        acc += (p / 100) * C
        return (
          <motion.circle
            key={l}
            cx="70"
            cy="70"
            r={r}
            fill="none"
            stroke={c}
            strokeWidth="18"
            strokeDasharray={`${len} ${C}`}
            initial={{ strokeDashoffset: -off + len, opacity: 0 }}
            animate={{ strokeDashoffset: -off, opacity: 1 }}
            transition={{ duration: 0.9, ease, delay: 0.3 + i * 0.1 }}
          />
        )
      })}
    </svg>
  )
}

const leads = [
  ['Referrals', '38% · 34 leads', 96, 'linear-gradient(90deg,#fbdd8c,#f5be38)'],
  ['Google search', '24% · 22 leads', 62, 'linear-gradient(90deg,#f8cf63,#ef9a2a)'],
  ['Booking page', '14% · 13 leads', 37, 'linear-gradient(90deg,#dce9fd,#93c5fd)'],
  ['Repeat customers', '14% · 13 leads', 37, 'linear-gradient(90deg,#d7f5b8,#5cc46f)'],
  ['Facebook & Instagram', '9% · 8 leads', 23, 'linear-gradient(90deg,#fdd3a8,#f28b3b)'],
]

const insights = [
  { icon: TrendingDown, tone: 'bg-danger-soft text-danger-ink', title: 'Revenue is down 2.3%', text: '$35,975 collected so far this month vs. $36,820 by this point last month. Office cleaning dropped the most (−$5,080).' },
  { icon: CalendarDays, tone: 'bg-info-soft text-info', title: 'Saturdays are your busiest day', text: 'About 10 jobs every Saturday over the last 8 weeks. Add a crew or spread recurring visits to keep arrivals on time.', cta: 'Plan crews', to: '/team' },
  { icon: FileWarning, tone: 'bg-danger-soft text-danger-ink', title: '$2,965 is overdue', text: '7 invoices are past due. Automatic reminders are on — a personal nudge usually closes the rest.', cta: 'Send reminders', to: '/invoices' },
  { icon: TriangleAlert, tone: 'bg-honey-100 text-honey-800', title: '4 jobs this week have no crew', text: 'Assign a crew so the job lands on their schedule before the day starts.', cta: 'Assign crews', to: '/schedule' },
]

export default function Reports() {
  const { toast, openAI } = useApp()
  const [period, setPeriod] = useState('Month')
  return (
    <>
      <PageHeader
        title="Reports"
        meta={['Performance overview', '1 – 19 December 2026', 'All crews']}
        actions={
          <>
            <PillToggle id="period" options={['Month', 'Quarter', 'Year']} value={period} onChange={setPeriod} />
            <Button className="h-10" onClick={() => toast('report-december-2026.pdf exported')}>Export PDF <Download className="size-4" /></Button>
          </>
        }
      />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_352px] 2xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard delay={0} icon={Wallet} tone="honey" label="Revenue collected" value="$35,975" delta="2.3%" up={false} foot="vs. the same days in November" />
            <StatCard delay={0.05} icon={CircleCheck} tone="green" label="Jobs completed" value="130" delta="11.1%" foot="94% completion rate" />
            <StatCard delay={0.1} icon={Receipt} tone="honey" label="Avg. job value" value="$277" delta="12.1%" up={false} foot="Across all services" />
            <StatCard delay={0.15} icon={UserPlus} tone="blue" label="New customers" value="22" delta="10%" foot="Monthly target: 50" />
          </div>
          <TargetChart period={period} />
          <div className="grid gap-4 lg:grid-cols-2">
            <Card delay={0.18} className="p-5">
              <div className="flex items-start justify-between">
                <h2 className="font-display text-[19px] font-semibold">Revenue by service</h2>
                <Button size="iconSm" variant="soft"><ArrowUpRight className="size-4" /></Button>
              </div>
              <div className="mt-4 flex items-center gap-5">
                <div className="relative">
                  <Donut />
                  <div className="absolute inset-0 grid place-items-center text-center">
                    <div><p className="font-display text-[18px] font-semibold leading-none">$36K</p><p className="text-[11px] text-muted">collected</p></div>
                  </div>
                </div>
                <ul className="flex-1 space-y-2.5 text-[13px]">
                  {svc.map(([l, p, v, c]) => (
                    <li key={l} className="flex items-center gap-2">
                      <span className="size-2.5 rounded-[3px]" style={{ background: c }} />
                      <span className="flex-1 text-ink-700">{l}</span>
                      <span className="w-10 text-right font-semibold">{p}%</span>
                      <span className="w-12 text-right text-[12px] text-muted">{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
            <Card delay={0.22} className="p-5">
              <div className="flex items-start justify-between">
                <h2 className="font-display text-[19px] font-semibold">Lead sources</h2>
                <Button size="iconSm" variant="soft"><ArrowUpRight className="size-4" /></Button>
              </div>
              <div className="mt-3 space-y-3">
                {leads.map(([l, v, w, g], i) => (
                  <div key={l}>
                    <p className="flex justify-between text-[13px]"><span className="text-ink-700">{l}</span><span className="font-semibold">{v}</span></p>
                    <Progress value={w} gradient={g} height={6} className="mt-1.5" delay={0.3 + i * 0.07} />
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        <HoneyPanel className="space-y-3 p-4">
          <div className="flex items-center gap-3 px-1 pt-1">
            <span className="grid size-10 place-items-center rounded-xl bg-honey-500"><Sparkles className="size-5" /></span>
            <div>
              <p className="flex items-center gap-2 font-display text-[20px] font-semibold">HomeBrew AI <span className="rounded-full bg-ink px-1.5 py-0.5 font-sans text-[10px] font-semibold text-honey-400">Beta</span></p>
              <p className="text-[12px] text-ink-700">Insights for December, updated just now</p>
            </div>
          </div>
          <motion.div {...fadeUp(0.1)} className="rounded-inner bg-white p-4 shadow-card">
            <div className="flex items-baseline justify-between">
              <p className="font-display text-[16px] font-semibold">Monthly goal</p>
              <p className="text-[13px]"><b>$36,705</b> <span className="text-muted">of $60,000</span></p>
            </div>
            <HexMeter value={0.61} perRow={10} rows={2} size={21} className="mt-2.5" faded="#efefeb" />
            <p className="mt-2.5 text-[12px] text-ink-700">On track: 83 more jobs (about 6 a day) at your average value of $282 close the gap within the 13 days left.</p>
          </motion.div>
          {insights.map((it, i) => (
            <motion.div key={it.title} {...fadeUp(0.15 + i * 0.05)} className="flex gap-3 rounded-inner bg-white p-4 shadow-card">
              <span className={cx('grid size-8 shrink-0 place-items-center rounded-full', it.tone)}><it.icon className="size-4" /></span>
              <div>
                <p className="text-[14px] font-semibold">{it.title}</p>
                <p className="mt-0.5 text-[12px] leading-relaxed text-ink-700">{it.text}</p>
                {it.cta && (
                  <Link to={it.to} className="mt-1.5 inline-flex items-center gap-1 text-[12px] font-semibold hover:gap-1.5 transition-all">
                    {it.cta} <ArrowRight className="size-3" />
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
          <button onClick={openAI} className="flex w-full items-center gap-2 rounded-full bg-white py-2 pl-4 pr-2 text-left text-[13px] text-faint shadow-card">
            <Sparkles className="size-4 text-honey-600" />
            <span className="flex-1">Ask about revenue, crews or customers…</span>
            <span className="grid size-8 place-items-center rounded-full bg-ink/40 text-white"><SendHorizontal className="size-3.5" /></span>
          </button>
        </HoneyPanel>
      </div>
    </>
  )
}
