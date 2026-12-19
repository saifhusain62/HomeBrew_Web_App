import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CalendarCheck, UserPlus, Repeat, HardHat, ChevronDown, ChevronRight, ClipboardList, Clock3, CalendarDays, CircleCheck,
  Home, Building2, ArrowUpRight, Plus, FileText, Send, Info, CirclePlus, TriangleAlert, Receipt, ClipboardCheck, CalendarClock,
  Triangle,
} from 'lucide-react'
import {
  Card, HoneyPanel, IconBubble, Delta, Badge, AvatarStack, Button, SegmentedTabs, Select, HexMeter, Progress, CountUp, cx, money, ease, fadeUp,
} from '../components/ui'
import { todayJobs, crews } from '../data'
import { useApp } from '../components/AppLayout'

const stats = [
  { icon: CalendarCheck, tone: 'honey', label: 'Jobs Today', value: '14', delta: '40%', foot: 'vs last week', bar: 43, grad: 'linear-gradient(90deg,#f8d24a,#f5be38)', rows: [['Completed', '6 / 14'], ['On-time arrival', '97%', 'up']] },
  { icon: UserPlus, tone: 'blue', label: 'New Customers', value: '22', delta: '10%', foot: 'vs last month', bar: 44, grad: 'linear-gradient(90deg,#bcd7fb,#5d97ee)', rows: [['Monthly target', '22 / 50'], ['Repeat rate', '84%', 'up']] },
  { icon: Repeat, tone: 'green', label: 'Recurring Plans', value: '115', delta: '6.5%', foot: 'vs last month', bar: 85, grad: 'linear-gradient(90deg,#d6f2a4,#5cc46f)', rows: [['Visits this week', '23 / 27'], ['Renewal rate', '91%', 'down']] },
  { icon: HardHat, tone: 'red', label: 'Team Utilization', value: '62%', delta: '16.5%', foot: 'vs last week', bar: 62, grad: 'linear-gradient(90deg,#fdd3a8,#f28b3b)', rows: [['Staff on duty', '21 / 22'], ['Idle hours today', '36h', 'good-down']] },
]

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const weeksPer = [5, 4, 4, 5, 4, 4, 5, 4, 4, 5, 4, 4]
const monthTotals = [39880, 33420, 37150, 46210, 45980, 47630, 40120, 52510, 54860, 57940, 63715, 36705]
const revenue = months.map((m, mi) => {
  const n = weeksPer[mi]
  const weeks = Array.from({ length: n }, (_, w) => {
    const wobble = Math.sin((mi + 1) * 2.3 + w * 1.9) * 0.22
    return (monthTotals[mi] / n) * (1 + wobble)
  })
  if (mi === 10) return { m, total: monthTotals[mi], weeks: [11200, 17100, 12900, 16200], change: '10.1%' }
  if (mi === 11) return { m, total: monthTotals[mi], weeks: [14200, 9300, 13200, 0], future: true, change: '2.3%', down: true }
  return { m, total: monthTotals[mi], weeks, change: `${(3 + mi * 0.7).toFixed(1)}%` }
})

function RevenueChart() {
  const [active, setActive] = useState(10)
  const [service, setService] = useState('All services')
  const [year, setYear] = useState('2026')
  const max = 20000
  const cur = revenue[active]
  return (
    <Card delay={0.12} className="p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-[19px] font-semibold">Revenue Overview</h2>
          <p className="mt-0.5 text-[13px] text-muted">Weekly payments collected across all services and teams.</p>
        </div>
        <div className="flex gap-2">
          <Select value={service} onChange={setService} options={['All services', 'Recurring standard', 'Office cleaning', 'Deep cleaning', 'Windows & carpets', 'Move-in / move-out']} />
          <Select value={year} onChange={setYear} options={['2026', '2025']} />
        </div>
      </div>
      <div className="relative mt-5 flex h-[230px]">
        <div className="flex w-11 shrink-0 flex-col justify-between pb-7 pt-0 text-[11px] text-muted">
          {['$20K', '$15K', '$10K', '$5K', ''].map((l) => (
            <span key={l} className="h-0 leading-none">{l}</span>
          ))}
        </div>
        <div className="relative flex-1">
          <div className="pointer-events-none absolute inset-x-0 bottom-7 top-0 flex flex-col justify-between">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className={cx('border-t', i === 4 ? 'border-transparent' : 'border-dashed border-line')} />
            ))}
          </div>
          <div className="relative flex h-full gap-1">
            {revenue.map((mo, mi) => {
              const on = mi === active
              return (
                <div key={mo.m} onMouseEnter={() => setActive(mi)} className="relative flex flex-1 cursor-pointer flex-col">
                  {on && (
                    <motion.span layoutId="rev-col" className="absolute inset-x-0 -top-2 bottom-0 rounded-2xl bg-gradient-to-b from-honey-100 to-honey-50" transition={{ type: 'spring', stiffness: 400, damping: 36 }} />
                  )}
                  <div className="relative flex flex-1 items-end justify-center gap-[3px] px-1 sm:gap-[5px]">
                    {mo.weeks.map((v, wi) => {
                      const dashed = mo.future && v === 0
                      const h = dashed ? 78 : (v / max) * 100
                      return (
                        <motion.span
                          key={wi}
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ duration: 0.9, ease, delay: 0.2 + mi * 0.04 + wi * 0.02 }}
                          className={cx(
                            'w-full max-w-[10px] rounded-full transition-colors duration-300',
                            dashed ? 'border border-dashed border-honey-400 bg-transparent' : on ? '' : 'bg-line-soft',
                          )}
                          style={on && !dashed ? { background: `linear-gradient(180deg, ${wi % 2 ? '#f5b23a' : '#f8cf48'}, #f5be38)` } : undefined}
                        />
                      )
                    })}
                  </div>
                  <span className={cx('relative h-7 pt-2 text-center text-[12px]', on ? 'font-semibold text-ink' : 'text-muted')}>{mo.m}</span>
                </div>
              )
            })}
          </div>
          <AnimatePresence mode="popLayout">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-none absolute top-0 z-10 rounded-2xl bg-white px-3.5 py-2.5 shadow-pop"
              style={active >= 6 ? { left: `calc(${(active / 12) * 100}% - 8px)`, translate: '-100% 0' } : { left: `calc(${((active + 1) / 12) * 100}% + 8px)` }}
            >
              <p className="flex items-center gap-2 text-[12px] text-muted">
                <span className="h-3 w-[3px] rounded-full bg-honey-500" /> {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][active]} {year} · collected
              </p>
              <p className="mt-1 flex items-center gap-2">
                <span className="font-display text-[22px] font-semibold">{money(cur.total)}</span>
                <Delta value={cur.change} up={!cur.down} />
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Card>
  )
}

const tabs = (list) => [
  { key: 'all', label: 'All jobs', count: list.length, icon: ClipboardList },
  { key: 'progress', label: 'In progress', count: list.filter((j) => j.status === 'In progress').length, icon: Clock3 },
  { key: 'scheduled', label: 'Scheduled', count: list.filter((j) => ['Scheduled', 'Unassigned', 'En route'].includes(j.status)).length, icon: CalendarDays },
  { key: 'done', label: 'Completed', count: list.filter((j) => j.status === 'Completed').length, icon: CircleCheck },
]

function TodaysJobs() {
  const [tab, setTab] = useState('all')
  const list = useMemo(
    () =>
      todayJobs.filter((j) =>
        tab === 'all' ? true : tab === 'progress' ? j.status === 'In progress' : tab === 'done' ? j.status === 'Completed' : ['Scheduled', 'Unassigned', 'En route'].includes(j.status),
      ),
    [tab],
  )
  return (
    <Card delay={0.18} className="p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-[19px] font-semibold">Today's Jobs</h2>
          <p className="mt-0.5 text-[13px] text-muted">Live status of every job on today's schedule.</p>
        </div>
        <Link to="/schedule">
          <Button size="sm" className="h-9 px-4">
            View schedule <ChevronRight className="size-4" />
          </Button>
        </Link>
      </div>
      <SegmentedTabs className="mt-4" id="today" tabs={tabs(todayJobs)} value={tab} onChange={setTab} />
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[820px] text-left">
          <thead>
            <tr className="text-[12.5px] text-subtle">
              <th className="px-2.5 py-2.5 font-medium">Customer</th>
              <th className="py-2.5 font-medium">Service</th>
              <th className="py-2.5 font-medium">Time</th>
              <th className="py-2.5 font-medium">Status</th>
              <th className="py-2.5 font-medium">Team</th>
              <th className="py-2.5 pr-2.5 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {list.map((j, i) => (
                <motion.tr
                  key={j.id}
                  layout
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.02 }}
                  className="group border-t border-line-soft transition-colors hover:bg-canvas"
                >
                  <td className="px-2.5 py-2.5">
                    <div className="flex items-center gap-3">
                      <span className="grid size-8 place-items-center rounded-[10px] border border-line-soft bg-fill text-ink-700">
                        {j.commercial ? <Building2 className="size-4" strokeWidth={1.8} /> : <Home className="size-4" strokeWidth={1.8} />}
                      </span>
                      <div>
                        <p className="text-[14px] font-medium">{j.customer}</p>
                        <p className="text-[12px] text-muted">{j.address}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-2.5">
                    <p className="text-[14px] font-medium">{j.service}</p>
                    <p className="text-[12px] text-muted">{j.detail}</p>
                  </td>
                  <td className="py-2.5">
                    <p className="text-[14px] font-medium tabular">{j.time}</p>
                    <p className="text-[12px] text-muted">{j.dur}</p>
                  </td>
                  <td className="py-2.5">
                    <Badge status={j.status} />
                  </td>
                  <td className="py-2.5">
                    {j.crew ? (
                      <AvatarStack list={crews[j.crew].members} />
                    ) : (
                      <button className="grid size-[26px] place-items-center rounded-full border border-dashed border-faint text-subtle hover:border-ink hover:text-ink">
                        <Plus className="size-3.5" />
                      </button>
                    )}
                  </td>
                  <td className="py-2.5 pr-2.5">
                    <div className="flex items-center justify-end gap-3">
                      <span className="text-[14px] font-semibold tabular">{money(j.amount)}</span>
                      <Link to="/jobs" className="grid size-[26px] place-items-center rounded-full bg-fill text-ink-700 transition group-hover:bg-ink group-hover:text-white">
                        <ArrowUpRight className="size-3.5" />
                      </Link>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </Card>
  )
}

function SidePanel() {
  const { openNewJob, toast } = useApp()
  const attention = [
    { icon: TriangleAlert, tone: 'red', title: '1:30 PM job has no crew', sub: 'Carpet Cleaning · Grace Thompson', cta: 'Assign', to: '/schedule' },
    { icon: Receipt, tone: 'honey', title: '7 invoices are overdue', sub: '$2,965 unpaid for 1+ days', cta: 'Remind', action: () => toast('Reminders sent to 7 customers') },
    { icon: ClipboardCheck, tone: 'blue', title: '6 new booking requests', sub: '2 from your booking page today', cta: 'Review', to: '/jobs' },
    { icon: CalendarClock, tone: 'green', title: '2 time-off requests', sub: 'Ava, Jake · waiting for approval', cta: 'Review', to: '/team' },
  ]
  return (
    <HoneyPanel className="p-5">
      <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-[13px] text-ink-700 shadow-card">
        <CalendarDays className="size-3.5" /> Saturday, 19 December
      </span>
      <h2 className="mt-3.5 font-display text-[27px] font-semibold leading-tight">Good morning, Daniel!</h2>
      <p className="mt-1.5 text-[15px] leading-snug text-ink-700">You have 14 jobs scheduled today and 4 things that need your attention.</p>
      <div className="mt-3.5 flex flex-wrap gap-2">
        {[
          [FileText, 'Create quote', () => toast('Quote draft created')],
          [Send, 'Send invoice', () => toast('Invoice INV-4127 sent')],
          [UserPlus, 'Add customer', () => toast('New customer form opened')],
        ].map(([Icon, label, fn]) => (
          <Button key={label} size="sm" className="h-8 border-white bg-white/80" onClick={fn}>
            <Icon className="size-3.5" /> {label}
          </Button>
        ))}
      </div>
      <p className="mt-5 text-[13px] text-ink-700">Collected this month</p>
      <div className="mt-1 flex items-center justify-between gap-2">
        <CountUp value={36705} format={(v) => money(v)} className="font-display text-[38px] font-semibold leading-none tabular" />
        <div className="flex items-center gap-2">
          <Button size="icon" className="border-white bg-white/80" aria-label="Info">
            <Info className="size-4" />
          </Button>
          <Button variant="dark" className="h-10" onClick={openNewJob}>
            <CirclePlus className="size-4 text-honey-400" /> New Job
          </Button>
        </div>
      </div>
      <div className="mt-4 flex items-end justify-between">
        <HexMeter value={0.61} perRow={10} rows={2} size={20} />
        <div className="text-right">
          <p className="font-display text-[22px] font-semibold leading-none">61%</p>
          <p className="text-[11.5px] text-muted">of monthly goal</p>
        </div>
      </div>
      <div className="mt-2.5 flex justify-between text-[12.5px] text-ink-700">
        <span>13 days left · $23,295 to go</span>
        <span>
          Goal <b className="font-semibold">$60,000</b>
        </span>
      </div>

      <motion.div {...fadeUp(0.2)} className="mt-4 rounded-inner bg-white p-4 shadow-card">
        <p className="flex items-center gap-2 font-display text-[16px] font-semibold">
          Needs attention <span className="grid size-[18px] place-items-center rounded-full bg-honey-500 text-[11px] text-ink">4</span>
        </p>
        <div className="mt-2 divide-y divide-line-soft">
          {attention.map((a) => {
            const btn = (
              <Button size="sm" className="h-7 px-3 text-[12.5px]" onClick={a.action}>
                {a.cta}
              </Button>
            )
            return (
              <div key={a.title} className="flex items-center gap-3 py-2.5">
                <IconBubble icon={a.icon} tone={a.tone} size="sm" className="rounded-full" />
                <div className="min-w-0 flex-1">
                  <p className="text-[13.5px] font-medium leading-tight">{a.title}</p>
                  <p className="truncate text-[11.5px] text-muted">{a.sub}</p>
                </div>
                {a.to ? <Link to={a.to}>{btn}</Link> : btn}
              </div>
            )
          })}
        </div>
      </motion.div>

      <motion.div {...fadeUp(0.26)} className="mt-3 rounded-inner bg-white p-4 shadow-card">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-display text-[16px] font-semibold">Invoices & Payments</p>
            <p className="text-[12.5px] text-muted">Billing health for December</p>
          </div>
          <Link to="/invoices" className="grid size-7 place-items-center rounded-full bg-fill hover:bg-line">
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
        <Link to="/invoices" className="mt-3 flex items-center justify-between rounded-full border border-line px-3.5 py-2 text-[13px] hover:bg-fill">
          Outstanding balance <b className="font-semibold tabular">$10,355</b>
        </Link>
        <div className="mt-3 flex items-end justify-between">
          <div>
            <p className="text-[11.5px] text-muted">Paid invoices</p>
            <p className="font-display text-[18px] font-semibold">
              104 <span className="text-[13px] font-normal text-muted">of 134</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11.5px] text-muted">Overdue</p>
            <p className="font-display text-[18px] font-semibold text-danger">$2,965</p>
          </div>
        </div>
        <Progress value={78} height={6} className="mt-2" gradient="linear-gradient(90deg,#f8d24a,#a8d8a0,#8fb7f5,#a78bfa)" />
      </motion.div>

      <motion.div {...fadeUp(0.32)} className="mt-3 rounded-inner bg-white p-4 shadow-card">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-display text-[16px] font-semibold">Quotes & Bookings</p>
            <p className="text-[12.5px] text-muted">Requests converted into booked jobs</p>
          </div>
          <Link to="/invoices" className="grid size-7 place-items-center rounded-full bg-fill hover:bg-line">
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-full border border-line px-3.5 py-2 text-[13px]">
          Quote win rate
          <span className="flex items-center gap-2">
            <b className="font-semibold">55%</b> <Delta value="12.5%" up={false} />
          </span>
        </div>
        <div className="mt-3 flex items-end justify-between">
          <div>
            <p className="text-[11.5px] text-muted">Quotes sent</p>
            <p className="font-display text-[18px] font-semibold">$8,020</p>
          </div>
          <div className="text-right">
            <p className="text-[11.5px] text-muted">Approved</p>
            <p className="font-display text-[18px] font-semibold">7 / 23</p>
          </div>
        </div>
        <Progress value={30} height={6} className="mt-2" gradient="linear-gradient(90deg,#fdba8c,#f9a8d4,#93c5fd)" />
        <button className="mt-3 w-full rounded-full bg-fill py-2 text-[12.5px] font-medium hover:bg-line-soft">6 booking requests waiting</button>
      </motion.div>
    </HoneyPanel>
  )
}

export default function Dashboard() {
  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_352px] 2xl:grid-cols-[minmax(0,1fr)_380px]">
      <div className="min-w-0 space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((s, i) => (
            <Card key={s.label} hover delay={i * 0.05} className="flex flex-col gap-3 p-4">
              <div className="flex items-center gap-2.5">
                <IconBubble icon={s.icon} tone={s.tone} size="sm" className="rounded-full" />
                <span className="text-[14px] font-medium text-ink-700">{s.label}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-display text-[28px] font-semibold leading-none">{s.value}</span>
                <Delta value={s.delta} up />
              </div>
              <p className="-mt-1.5 text-[12.5px] text-muted">{s.foot}</p>
              <Progress value={s.bar} gradient={s.grad} delay={0.3 + i * 0.05} />
              <div className="space-y-1 text-[12.5px]">
                {s.rows.map(([k, v, t]) => (
                  <p key={k} className="flex justify-between text-subtle">
                    {k}
                    <span className={cx('flex items-center gap-1 font-semibold', t === 'up' || t === 'good-down' ? 'text-success' : t === 'down' ? 'text-danger' : 'text-ink')}>
                      {v}
                      {t && <Triangle className={cx('size-2 fill-current', t !== 'up' && 'rotate-180')} strokeWidth={0} />}
                    </span>
                  </p>
                ))}
              </div>
            </Card>
          ))}
        </div>
        <RevenueChart />
        <TodaysJobs />
      </div>
      <SidePanel />
    </div>
  )
}
