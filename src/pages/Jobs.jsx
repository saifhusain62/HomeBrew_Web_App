import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CalendarDays, Clock3, CircleCheck, Wallet, Search, Download, CirclePlus, ChevronRight, ChevronLeft, MoreHorizontal, CalendarRange,
  MapPin, ExternalLink, UsersRound, Receipt, Plus, Info, ClipboardList, Pencil, MessageSquare, Check, ImagePlus, Plus as PlusIcon,
} from 'lucide-react'
import { Card, HoneyPanel, StatCard, Badge, AvatarStack, Avatar, Button, SegmentedTabs, Select, HexMeter, cx, money, PageHeader, fadeUp, ease } from '../components/ui'
import { jobsList, upcomingJobs, crews, team, jobChecklists } from '../data'
import { useApp } from '../components/AppLayout'

const all = [...jobsList, ...upcomingJobs, { id: 'JOB-3172', customer: 'Park Slope Dental', city: 'Brooklyn', service: 'Office Cleaning', detail: 'Commercial · 1,800 sq ft', jobTime: 'Fri, Dec 18 · 6:00 PM', dur: '2 hrs', status: 'Cancelled', crew: 'B', amount: 0, plan: 'Created Dec 10' }]
const PER = 12

function JobDetail({ job }) {
  const { toast } = useApp()
  const list = jobChecklists[job.service] || jobChecklists.default
  const [done, setDone] = useState(() => list.map((_, i) => job.status === 'Completed' || (job.status === 'In progress' && i < 3)))
  const [tasks, setTasks] = useState(list)
  const [photos, setPhotos] = useState({ before: false, after: false })
  const count = done.filter(Boolean).length
  const lead = job.crew ? team.find((t) => t.crew === crews[job.crew].name && t.role === 'Team lead') || team.find((t) => t.crew === crews[job.crew].name) : null

  return (
    <motion.div key={job.id} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, ease }} className="space-y-3">
      <div className="flex items-start justify-between px-1">
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full bg-white px-2 py-0.5 text-[11.5px] font-semibold shadow-card">{job.id}</span>
            <Badge status={job.status} />
            {job.plan?.includes('plan') && <span className="rounded-full bg-white px-2 py-0.5 text-[11.5px] font-medium shadow-card">Recurring</span>}
          </div>
          <h2 className="mt-3 font-display text-[26px] font-semibold leading-tight">{job.service}</h2>
          <p className="text-[13px] text-ink-700">{job.customer} · {job.commercial ? 'Commercial' : 'Residential'}</p>
        </div>
        <Button size="icon" className="border-white bg-white/80"><MoreHorizontal className="size-4" /></Button>
      </div>

      <div className="divide-y divide-line-soft rounded-inner bg-white px-4 shadow-card">
        {[
          [CalendarRange, job.jobTime.replace(', ', ' · '), `${job.dur}${job.status === 'In progress' ? ' · started 9:32 AM' : ''}`, CalendarDays],
          [MapPin, job.address?.split(',')[0] || `${job.city}`, `${job.city} · ${job.detail}`, ExternalLink],
          lead ? [() => <Avatar name={lead.name} size={26} ring={false} />, lead.name, `${lead.role} · ${crews[job.crew].name}${job.status === 'In progress' ? ' · on site' : ''}`, UsersRound] : [UsersRound, 'No crew yet', 'Assign a crew to dispatch', UsersRound],
          [Receipt, `${money(job.amount, 2)}${job.plan?.includes('plan') ? ` · ${job.plan.toLowerCase()}` : ''}`, job.status === 'Completed' ? 'Invoice sent' : 'Invoice drafts on completion', null],
        ].map(([Icon, t, s, Right], i) => (
          <div key={i} className="flex items-center gap-3 py-3">
            <span className="grid w-7 place-items-center text-ink-700"><Icon className="size-4" strokeWidth={1.8} /></span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13.5px] font-medium">{t}</p>
              <p className="truncate text-[11.5px] text-muted">{s}</p>
            </div>
            {Right && <Right className="size-4 text-subtle" strokeWidth={1.8} />}
          </div>
        ))}
      </div>

      <div className="rounded-inner bg-white p-4 shadow-card">
        <div className="flex items-baseline justify-between">
          <p className="font-display text-[16px] font-semibold">Checklist</p>
          <p className="text-[12px] text-muted">{count} of {tasks.length} done</p>
        </div>
        <HexMeter value={count / tasks.length} perRow={tasks.length} rows={1} size={18} className="mt-2" faded="#efefeb" key={count} />
        <div className="mt-2 space-y-0.5">
          {tasks.map((t, i) => (
            <button key={t + i} onClick={() => setDone((d) => d.map((x, j) => (j === i ? !x : x)))} className="flex w-full items-center gap-2.5 rounded-lg py-1.5 text-left text-[13px]">
              <motion.span animate={{ scale: done[i] ? [1, 1.2, 1] : 1 }} className={cx('grid size-[18px] shrink-0 place-items-center rounded-full border', done[i] ? 'border-success bg-success text-white' : 'border-faint')}>
                {done[i] && <Check className="size-3" strokeWidth={3} />}
              </motion.span>
              <span className={cx(done[i] && 'text-muted line-through')}>{t}</span>
            </button>
          ))}
          <button
            onClick={() => {
              setTasks((t) => [...t, 'New task'])
              setDone((d) => [...d, false])
            }}
            className="flex items-center gap-2 pt-1.5 text-[13px] text-ink-700 hover:text-ink"
          >
            <Plus className="size-4" /> Add a task
          </button>
        </div>
      </div>

      <div className="rounded-inner bg-white p-4 shadow-card">
        <div className="flex items-baseline justify-between">
          <p className="font-display text-[16px] font-semibold">Before & after</p>
          <p className="text-[12px] text-muted">{+photos.before + +photos.after} photos · {2 - photos.before - photos.after} pending</p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {['before', 'after'].map((k) => (
            <div key={k}>
              <button
                onClick={() => setPhotos((p) => ({ ...p, [k]: !p[k] }))}
                className={cx(
                  'grid h-[100px] w-full place-items-center rounded-2xl border border-dashed text-[12px] font-medium transition',
                  photos[k] ? 'border-transparent bg-gradient-to-br from-sky-100 via-honey-50 to-emerald-100 text-ink-700' : 'border-honey-300 bg-honey-50 text-honey-800 hover:bg-honey-100',
                )}
              >
                <span className="flex flex-col items-center gap-1.5">
                  {photos[k] ? <ImagePlus className="size-5" /> : <span className="grid size-6 place-items-center rounded-full bg-white"><PlusIcon className="size-3.5" /></span>}
                  {photos[k] ? `${k === 'before' ? 'Before' : 'After'} photo added` : `Add ${k} photo`}
                </span>
              </button>
              <p className="mt-1.5 text-[12px] text-muted">{k === 'before' ? 'Before' : 'After'} · {photos[k] ? 'uploaded' : 'pending'}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3 rounded-inner bg-white p-4 text-[13px] shadow-card">
        <p className="flex gap-2.5"><Info className="mt-0.5 size-4 shrink-0 text-subtle" /> {job.commercial ? 'Alarm code shared with crew lead only. Keep operatory 3 closed until 11 AM.' : 'Spare key in the lockbox — code shared with the crew lead.'}</p>
        <div className="flex gap-2.5">
          <ClipboardList className="mt-0.5 size-4 shrink-0 text-subtle" />
          <p className="flex-1">{job.commercial ? 'Use the rear entrance — front desk opens at 10. Sanitise the waiting-room toys last.' : 'Friendly dog on site. Use eco products in the nursery.'}</p>
          <button className="flex h-fit items-center gap-1 text-[12px] text-subtle hover:text-ink"><Pencil className="size-3" /> Edit</button>
        </div>
      </div>

      <div className="flex gap-2 px-1">
        <Button className="h-10 border-white bg-white" onClick={() => toast(`Message sent to ${job.crew ? crews[job.crew].name : 'dispatch'}`)}>Message crew <MessageSquare className="size-4" /></Button>
        <Button variant="dark" className="h-10" onClick={() => toast(`${job.id} marked complete`)} disabled={job.status === 'Completed'}>
          <Check className="size-4 text-honey-400" /> {job.status === 'Completed' ? 'Completed' : 'Mark complete'}
        </Button>
      </div>
    </motion.div>
  )
}

export default function Jobs() {
  const { openNewJob, toast } = useApp()
  const [tab, setTab] = useState('all')
  const [q, setQ] = useState('')
  const [range, setRange] = useState('This month')
  const [service, setService] = useState('Service')
  const [crew, setCrew] = useState('Crew')
  const [page, setPage] = useState(0)
  const [selected, setSelected] = useState('JOB-3184')

  const counts = {
    all: all.length,
    scheduled: all.filter((j) => ['Scheduled', 'Unassigned', 'En route'].includes(j.status)).length,
    progress: all.filter((j) => j.status === 'In progress').length,
    done: all.filter((j) => j.status === 'Completed').length,
    cancelled: all.filter((j) => j.status === 'Cancelled').length,
  }
  const filtered = useMemo(
    () =>
      all.filter((j) => {
        const t = tab === 'all' || (tab === 'scheduled' && ['Scheduled', 'Unassigned', 'En route'].includes(j.status)) || (tab === 'progress' && j.status === 'In progress') || (tab === 'done' && j.status === 'Completed') || (tab === 'cancelled' && j.status === 'Cancelled')
        const s = !q || `${j.id} ${j.customer} ${j.service}`.toLowerCase().includes(q.toLowerCase())
        const sv = service === 'Service' || service === 'All services' || j.service === service
        const cr = crew === 'Crew' || crew === 'All crews' || (j.crew && crews[j.crew].name === crew)
        return t && s && sv && cr
      }),
    [tab, q, service, crew],
  )
  const pages = Math.max(1, Math.ceil(filtered.length / PER))
  const rows = filtered.slice(page * PER, page * PER + PER)
  const job = all.find((j) => j.id === selected)

  return (
    <>
      <PageHeader
        title="Jobs"
        meta={['December 2026', '221 jobs', '14 today']}
        actions={
          <>
            <Button className="h-10" onClick={() => toast('Exported jobs-december-2026.csv')}>Export <Download className="size-4" /></Button>
            <Button variant="dark" className="h-10" onClick={openNewJob}><CirclePlus className="size-4 text-honey-400" /> New job</Button>
          </>
        }
      />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_352px] 2xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard delay={0} icon={CalendarDays} tone="blue" label="Scheduled" value="51" delta="5.6%" up={false} foot="Next 7 days" />
            <StatCard delay={0.05} icon={Clock3} tone="honey" label="In progress" value="3" foot="2 on site · 1 en route" />
            <StatCard delay={0.1} icon={CircleCheck} tone="green" label="Completed" value="136" delta="16.2%" foot="This month" />
            <StatCard delay={0.15} icon={Wallet} tone="honey" label="Avg. job value" value="$303" delta="3.7%" up={false} foot="vs last month" />
          </div>
          <Card delay={0.12} className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-[19px] font-semibold">All jobs</h2>
                <p className="mt-0.5 text-[13px] text-muted">Every work order across your crews.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle" />
                  <input value={q} onChange={(e) => { setQ(e.target.value); setPage(0) }} placeholder="Search jobs or customers" className="h-9 w-[200px] rounded-full border border-line bg-white pl-9 pr-3 text-[13px] outline-none focus:border-honey-400" />
                </div>
                <Select value={range} onChange={setRange} options={['Today', 'This week', 'This month', 'Last month']} />
                <Select value={service} onChange={(v) => { setService(v); setPage(0) }} options={['All services', 'Deep Cleaning', 'Standard Clean', 'Recurring Clean', 'Office Cleaning', 'Window Cleaning', 'Move-out Cleaning', 'Move-in Clean', 'Carpet Cleaning', 'Commercial Clean']} />
                <Select value={crew} onChange={(v) => { setCrew(v); setPage(0) }} options={['All crews', ...Object.values(crews).map((c) => c.name)]} />
              </div>
            </div>
            <SegmentedTabs
              className="mt-4"
              id="jobs"
              value={tab}
              onChange={(t) => { setTab(t); setPage(0) }}
              tabs={[
                { key: 'all', label: 'All', count: counts.all },
                { key: 'scheduled', label: 'Scheduled', count: counts.scheduled },
                { key: 'progress', label: 'In progress', count: counts.progress },
                { key: 'done', label: 'Completed', count: counts.done },
                { key: 'cancelled', label: 'Cancelled', count: counts.cancelled },
              ]}
            />
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[860px] text-left">
                <thead>
                  <tr className="text-[12.5px] text-subtle">
                    {['Job', 'Customer', 'Service', 'Scheduled', 'Crew', 'Status'].map((h) => (
                      <th key={h} className="px-2.5 py-2.5 font-medium">{h}</th>
                    ))}
                    <th className="px-2.5 py-2.5 text-right font-medium">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((j, i) => (
                    <motion.tr
                      key={j.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.02 }}
                      onClick={() => setSelected(j.id)} data-cursor="Open"
                      className={cx('cursor-pointer border-t border-line-soft transition-colors', selected === j.id ? 'bg-honey-50' : 'hover:bg-canvas')}
                    >
                      <td className="rounded-l-2xl px-2.5 py-2.5">
                        <p className="text-[13.5px] font-semibold">{j.id}</p>
                        <p className="text-[12px] text-muted">{j.plan}</p>
                      </td>
                      <td className="px-2.5 py-2.5">
                        <p className="text-[13.5px] font-medium">{j.customer}</p>
                        <p className="text-[12px] text-muted">{j.city}</p>
                      </td>
                      <td className="px-2.5 py-2.5">
                        <p className="text-[13.5px] font-medium">{j.service}</p>
                        <p className="text-[12px] text-muted">{j.detail}</p>
                      </td>
                      <td className="px-2.5 py-2.5">
                        <p className="text-[13.5px] font-medium">{j.jobTime}</p>
                        <p className="text-[12px] text-muted">{j.dur}</p>
                      </td>
                      <td className="px-2.5 py-2.5">
                        {j.crew ? <AvatarStack list={crews[j.crew].members} /> : <span className="grid size-[26px] place-items-center rounded-full border border-dashed border-faint text-subtle"><Plus className="size-3.5" /></span>}
                      </td>
                      <td className="px-2.5 py-2.5"><Badge status={j.status} /></td>
                      <td className="rounded-r-2xl px-2.5 py-2.5">
                        <span className="flex items-center justify-end gap-2 text-[13.5px] font-semibold tabular">
                          {money(j.amount)} <ChevronRight className="size-4 text-faint" />
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
              {rows.length === 0 && <p className="py-12 text-center text-[13px] text-muted">No jobs match these filters.</p>}
            </div>
            <div className="mt-4 flex items-center justify-between text-[13px] text-subtle">
              <span>Showing {filtered.length ? page * PER + 1 : 0}–{Math.min(filtered.length, (page + 1) * PER)} of {filtered.length}</span>
              <span className="flex items-center gap-2">
                Page {page + 1} of {pages}
                <Button size="iconSm" disabled={page === 0} onClick={() => setPage((p) => p - 1)}><ChevronLeft className="size-4" /></Button>
                <Button size="iconSm" disabled={page >= pages - 1} onClick={() => setPage((p) => p + 1)}><ChevronRight className="size-4" /></Button>
              </span>
            </div>
          </Card>
        </div>
        <HoneyPanel className="p-4">
          <AnimatePresence mode="wait">{job && <JobDetail key={job.id} job={job} />}</AnimatePresence>
        </HoneyPanel>
      </div>
    </>
  )
}
