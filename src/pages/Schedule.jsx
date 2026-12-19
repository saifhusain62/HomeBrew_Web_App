import { useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, CirclePlus, GripVertical, TriangleAlert, MapPin, Sparkles, Check, ChevronDown, Clock, Users } from 'lucide-react'
import { Card, HoneyPanel, Badge, AvatarStack, Button, PillToggle, Select, Modal, cx, ease, PageHeader, fadeUp } from '../components/ui'
import { weekJobs, crews } from '../data'
import { useApp } from '../components/AppLayout'

const days = [
  ['MON', 14], ['TUE', 15], ['WED', 16], ['THU', 17], ['FRI', 18], ['SAT', 19], ['SUN', 20],
]
const START = 7
const END = 18
const HOUR = 61

const evStyle = {
  Completed: 'bg-[#d9f3c0] border-l-success text-success-ink',
  'In progress': 'bg-honey-100 border-l-honey-500 text-honey-800',
  'En route': 'bg-info-soft border-l-info text-info',
  Scheduled: 'bg-fill border-l-faint text-subtle',
  Unassigned: 'bg-white border border-dashed !border-danger/60 border-l-danger text-danger-ink',
}

const fmt = (h) => {
  const hh = Math.floor(h)
  const mm = Math.round((h - hh) * 60)
  return `${((hh + 11) % 12) + 1}:${String(mm).padStart(2, '0')}`
}

// Assign overlapping events to lanes so they cascade instead of hiding each other
function layout(jobs) {
  const byDay = {}
  jobs.forEach((j) => (byDay[j.day] ||= []).push(j))
  const out = {}
  Object.values(byDay).forEach((list) => {
    const lanes = []
    ;[...list].sort((a, b) => a.start - b.start || b.end - a.end).forEach((j) => {
      let lane = lanes.findIndex((end) => end <= j.start)
      if (lane === -1) lane = lanes.length
      lanes[lane] = j.end
      out[j.id] = lane
    })
  })
  return out
}

function WeekGrid({ jobs, setJobs, onOpen, view }) {
  const grid = useRef(null)
  const dragged = useRef(false)
  const lanes = useMemo(() => layout(jobs), [jobs])
  const visibleDays = view === 'Day' ? [5] : [0, 1, 2, 3, 4, 5, 6]
  const cols = visibleDays.length

  const onDragEnd = (job, info) => {
    dragged.current = true
    setTimeout(() => (dragged.current = false), 50)
    const w = grid.current.getBoundingClientRect().width / cols
    const dd = Math.round(info.offset.x / w)
    const dh = Math.round((info.offset.y / HOUR) * 2) / 2
    const dur = job.end - job.start
    const day = Math.min(5, Math.max(0, job.day + dd))
    const start = Math.min(END - dur, Math.max(START, job.start + dh))
    setJobs((all) => all.map((j) => (j.id === job.id ? { ...j, day, start, end: start + dur } : j)))
  }

  return (
    <div className="overflow-x-auto">
      <div className={cx('min-w-[760px]', view === 'Day' && 'min-w-0')}>
        <div className="flex pl-12">
          {visibleDays.map((d) => {
            const today = d === 5
            return (
              <div key={d} className={cx('flex-1 rounded-t-2xl pb-2 pt-1 text-center', today && 'bg-honey-50')}>
                <p className={cx('text-[11px] font-medium tracking-wide', today ? 'text-honey-800' : 'text-subtle')}>
                  {days[d][0]}
                  {today && ' · TODAY'}
                </p>
                {today ? (
                  <span className="mx-auto mt-1 grid size-7 place-items-center rounded-full bg-honey-500 font-display text-[15px] font-semibold">19</span>
                ) : (
                  <p className={cx('mt-1 font-display text-[19px] font-semibold', d === 6 ? 'text-faint' : 'text-ink')}>{days[d][1]}</p>
                )}
              </div>
            )
          })}
        </div>
        <div className="relative flex" style={{ height: (END - START) * HOUR }}>
          <div className="w-12 shrink-0">
            {Array.from({ length: END - START }).map((_, i) => (
              <div key={i} className="relative" style={{ height: HOUR }}>
                <span className="absolute -top-2 left-0 text-[10.5px] text-muted">{((START + i + 11) % 12) + 1} {START + i < 12 ? 'AM' : 'PM'}</span>
              </div>
            ))}
          </div>
          <div ref={grid} className="relative flex-1">
            {/* background columns + hour lines */}
            <div className="absolute inset-0 flex">
              {visibleDays.map((d) => (
                <div key={d} className={cx('relative flex-1 border-l border-line-soft', d === 5 && 'bg-honey-50')}>
                  {d === 6 && <span className="absolute inset-x-0 top-[38%] text-center text-[12px] text-muted">Closed</span>}
                </div>
              ))}
            </div>
            {Array.from({ length: END - START }).map((_, i) => (
              <div key={i} className="pointer-events-none absolute inset-x-0 border-t border-line-soft" style={{ top: i * HOUR }} />
            ))}
            {/* events */}
            {jobs
              .filter((j) => visibleDays.includes(j.day))
              .map((j, idx) => {
                const col = visibleDays.indexOf(j.day)
                const lane = view === 'Day' ? 0 : lanes[j.id]
                const off = view === 'Day' ? lanes[j.id] * 22 : Math.min(lane * 11, 66)
                const draggable = j.status === 'Scheduled' || j.status === 'Unassigned'
                const h = (j.end - j.start) * HOUR - 3
                return (
                  <motion.button
                    key={`${j.id}-${j.day}-${j.start}`}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease, delay: Math.min(idx * 0.008, 0.4) }}
                    drag={draggable}
                    dragMomentum={false}
                    dragSnapToOrigin={false}
                    onDragEnd={(e, info) => draggable && onDragEnd(j, info)}
                    whileDrag={{ scale: 1.03, zIndex: 50, boxShadow: '0 18px 40px -12px rgba(20,20,18,.3)' }}
                    onClick={() => !dragged.current && onOpen(j)}
                    data-cursor={draggable ? 'Drag' : undefined}
                    className={cx(
                      'absolute flex flex-col justify-start overflow-hidden rounded-[10px] border-l-[3px] px-2 py-1 text-left shadow-[0_0_0_1.5px_#fff] hover:z-40',
                      evStyle[j.status],
                      draggable && 'cursor-grab active:cursor-grabbing',
                    )}
                    style={{
                      top: (j.start - START) * HOUR + 1,
                      height: h,
                      left: `calc(${(col / visibleDays.length) * 100}% + ${off + 3}px)`,
                      width: `calc(${100 / visibleDays.length}% - ${off + 6}px)`,
                      zIndex: 10 + lane,
                    }}
                  >
                    <p className="truncate text-[12px] font-semibold text-ink">{j.customer}</p>
                    <p className="truncate text-[11px] opacity-80">{fmt(j.start)} – {fmt(j.end)}</p>
                    {h > 50 && <p className="truncate text-[11px] text-subtle">{j.service}</p>}
                    {h > 95 && j.crew && (
                      <span className="absolute bottom-1.5 left-2">
                        <AvatarStack list={crews[j.crew].members.slice(0, 3)} max={3} size={18} />
                      </span>
                    )}
                  </motion.button>
                )
              })}
          </div>
        </div>
      </div>
    </div>
  )
}

function MonthGrid({ jobs }) {
  const cells = Array.from({ length: 35 }, (_, i) => i - 1) // Mon Nov 30 → Sun Jan 3
  const counts = (d) => (d < 1 || d > 31 ? 0 : d === 19 ? jobs.filter((j) => j.day === 5).length : d % 7 === 6 ? 0 : 6 + ((d * 7) % 6))
  return (
    <div className="grid grid-cols-7 gap-1.5">
      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
        <p key={d} className="pb-1 text-center text-[11px] font-medium text-subtle">{d}</p>
      ))}
      {cells.map((d, i) => {
        const inMonth = d >= 1 && d <= 31
        const n = counts(d)
        return (
          <motion.div
            key={i}
            {...fadeUp(i * 0.01)}
            className={cx('min-h-[86px] rounded-2xl border p-2', d === 19 ? 'border-honey-300 bg-honey-50' : 'border-line-soft', !inMonth && 'opacity-40')}
          >
            <p className={cx('text-[13px] font-semibold', d === 19 && 'text-honey-800')}>{d < 1 ? 30 : d > 31 ? d - 31 : d}</p>
            {inMonth && n > 0 && (
              <div className="mt-2 space-y-1">
                <span className={cx('block rounded-md px-1.5 py-0.5 text-[11px]', d < 19 ? 'bg-[#d9f3c0] text-success-ink' : 'bg-fill text-subtle')}>{n} jobs</span>
                {d === 19 && <span className="block rounded-md bg-danger-soft px-1.5 py-0.5 text-[11px] text-danger-ink">1 unassigned</span>}
              </div>
            )}
            {inMonth && n === 0 && i % 7 === 6 && <p className="mt-2 text-[11px] text-faint">Closed</p>}
          </motion.div>
        )
      })}
    </div>
  )
}

function MiniCalendar() {
  const [sel, setSel] = useState(19)
  const cells = [30, ...Array.from({ length: 31 }, (_, i) => i + 1), 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  return (
    <div className="rounded-inner bg-white p-4 shadow-card">
      <div className="flex items-center justify-between">
        <p className="font-display text-[16px] font-semibold">December 2026</p>
        <div className="flex gap-1">
          <Button size="iconSm" variant="soft" className="size-7"><ChevronLeft className="size-3.5" /></Button>
          <Button size="iconSm" variant="soft" className="size-7"><ChevronRight className="size-3.5" /></Button>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-y-1 text-center text-[12.5px]">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <span key={i} className="pb-1 text-[11px] text-muted">{d}</span>
        ))}
        {cells.map((d, i) => {
          const out = i === 0 || i > 31
          const inWeek = i >= 14 && i <= 20
          return (
            <span key={i} className={cx('relative grid h-8 place-items-center', inWeek && 'bg-honey-100', i === 14 && 'rounded-l-full', i === 20 && 'rounded-r-full')}>
              <button
                onClick={() => !out && setSel(d)}
                className={cx(
                  'relative grid size-8 place-items-center rounded-full transition-colors',
                  out ? 'text-faint' : inWeek ? 'font-semibold text-honey-800' : 'text-ink-700 hover:bg-fill',
                  !out && sel === d && '!bg-ink !text-white',
                )}
              >
                {d}
              </button>
            </span>
          )
        })}
      </div>
    </div>
  )
}

export default function Schedule() {
  const { openNewJob, toast } = useApp()
  const [jobs, setJobs] = useState(weekJobs)
  const [view, setView] = useState('Week')
  const [crewFilter, setCrewFilter] = useState('All crews')
  const [open, setOpen] = useState(null)
  const [assigned, setAssigned] = useState(false)

  const filtered = crewFilter === 'All crews' ? jobs : jobs.filter((j) => j.crew && crews[j.crew].name === crewFilter)
  const legend = [['Completed', 'bg-success'], ['In progress', 'bg-honey-500'], ['En route', 'bg-info'], ['Scheduled', 'bg-faint'], ['Unassigned', 'bg-danger']]

  const assignF = () => {
    setJobs((all) => all.map((j) => (j.status === 'Unassigned' ? { ...j, status: 'Scheduled', crew: 'F', service: 'Carpet Cleaning' } : j)))
    setAssigned(true)
    toast('Grace Thompson assigned to Crew F · Mia & Marcus')
  }

  return (
    <>
      <PageHeader
        title="Schedule"
        meta={['Week of 14 – 20 December 2026', `${jobs.length} jobs`, '6 crews']}
        actions={
          <>
            <div className="flex items-center gap-1.5">
              <Button size="iconSm" className="size-9"><ChevronLeft className="size-4" /></Button>
              <Button size="sm" className="h-9 border-honey-300 bg-honey-50">Today</Button>
              <Button size="iconSm" className="size-9"><ChevronRight className="size-4" /></Button>
            </div>
            <PillToggle id="view" options={['Day', 'Week', 'Month']} value={view} onChange={setView} />
            <Select value={crewFilter} onChange={setCrewFilter} options={['All crews', ...Object.values(crews).map((c) => c.name)]} />
            <Button variant="dark" className="h-10" onClick={openNewJob}>
              <CirclePlus className="size-4 text-honey-400" /> New job
            </Button>
          </>
        }
      />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_352px] 2xl:grid-cols-[minmax(0,1fr)_380px]">
        <Card delay={0.05} className="min-w-0 self-start p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-baseline gap-2 font-display text-[19px] font-semibold">
              {view === 'Month' ? 'December 2026' : view === 'Day' ? 'Saturday, 19 December' : '14 – 20 December'}
              <span className="font-sans text-[12px] font-normal text-muted">Eastern Time</span>
            </p>
            <div className="flex flex-wrap gap-3 text-[12px] text-subtle">
              {legend.map(([l, c]) => (
                <span key={l} className="flex items-center gap-1.5"><span className={cx('size-2 rounded-full', c)} />{l}</span>
              ))}
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={view} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              {view === 'Month' ? <MonthGrid jobs={filtered} /> : <WeekGrid jobs={filtered} setJobs={setJobs} onOpen={setOpen} view={view} />}
            </motion.div>
          </AnimatePresence>
          <p className="mt-4 flex items-center gap-1.5 text-[12px] text-muted">
            <GripVertical className="size-3.5" /> Drag a scheduled job to move it to another day or time · click an empty slot to book.
          </p>
        </Card>

        <HoneyPanel className="space-y-3 p-3">
          <MiniCalendar />
          <motion.div {...fadeUp(0.15)} className="rounded-inner bg-white p-4 shadow-card">
            <div className="flex items-baseline justify-between">
              <p className="font-display text-[16px] font-semibold">Crews today</p>
              <p className="text-[11.5px] text-muted">6 crews · 19 on duty</p>
            </div>
            <div className="mt-2 divide-y divide-line-soft">
              {Object.values(crews).map((c) => (
                <button key={c.name} onClick={() => setCrewFilter(crewFilter === c.name ? 'All crews' : c.name)} className={cx('flex w-full items-center gap-3 rounded-xl px-1 py-2.5 text-left transition-colors', crewFilter === c.name ? 'bg-honey-50' : 'hover:bg-fill')}>
                  <AvatarStack list={c.members} size={26} />
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] leading-snug"><b className="font-semibold">{c.name}</b> · {c.lead}</p>
                    <p className="truncate text-[11.5px] text-muted">{c.jobs ? `${c.jobs} jobs · ${c.booked}${c.next ? ` · next ${c.next}` : ''}` : c.booked}</p>
                    {c.note && <p className="text-[11.5px] text-info">{c.note}</p>}
                  </div>
                  <Badge status={c.status} />
                </button>
              ))}
            </div>
          </motion.div>
          <AnimatePresence mode="wait">
            {!assigned ? (
              <motion.div key="un" {...fadeUp(0.2)} exit={{ opacity: 0, scale: 0.97 }} className="rounded-inner bg-white p-4 shadow-card">
                <div className="flex items-start gap-3">
                  <span className="grid size-9 place-items-center rounded-full bg-danger-soft text-danger-ink"><TriangleAlert className="size-4" /></span>
                  <div className="flex-1">
                    <p className="font-display text-[16px] font-semibold leading-tight">9 jobs need a crew</p>
                    <p className="text-[11.5px] text-muted">Today · 1:30 – 3:30 PM</p>
                  </div>
                  <Badge status="Unassigned" />
                </div>
                <p className="mt-3 text-[14px] font-semibold">Carpet Cleaning · Grace Thompson</p>
                <p className="mt-0.5 flex items-center gap-1 text-[12px] text-muted"><MapPin className="size-3" /> 9 Cedar Ln, Queens · 4 bed · 1 bath · 1,600 sq ft</p>
                <p className="mt-3 flex gap-2 rounded-xl bg-honey-50 p-3 text-[12.5px] text-ink-700">
                  <Sparkles className="mt-0.5 size-4 shrink-0 text-honey-600" /> Crew F has nothing booked that day — they're free the whole time.
                </p>
                <div className="mt-3 flex gap-2">
                  <Button variant="dark" size="sm" className="h-9" onClick={assignF}><Check className="size-4 text-honey-400" /> Assign Mia & Marcus</Button>
                  <Button size="sm" className="h-9">Other crew <ChevronDown className="size-4" /></Button>
                </div>
              </motion.div>
            ) : (
              <motion.div key="ok" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="rounded-inner bg-white p-4 shadow-card">
                <p className="flex items-center gap-2 font-display text-[16px] font-semibold"><span className="grid size-8 place-items-center rounded-full bg-success-soft text-success-ink"><Check className="size-4" /></span> All set for today</p>
                <p className="mt-2 text-[12.5px] text-muted">Grace Thompson is now on Crew F's schedule. 8 jobs later this week still need a crew.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </HoneyPanel>
      </div>

      <Modal
        open={!!open}
        onClose={() => setOpen(null)}
        title={open?.customer}
        subtitle={open && `${open.service} · ${days[open.day][0]} ${days[open.day][1]} Dec`}
        width="max-w-[440px]"
        footer={<><Button variant="ghost" onClick={() => setOpen(null)}>Close</Button><Button variant="dark" onClick={() => { setOpen(null); toast('Crew notified') }}>Message crew</Button></>}
      >
        {open && (
          <div className="space-y-3 text-[13.5px]">
            <p className="flex items-center gap-2"><Clock className="size-4 text-subtle" /> {fmt(open.start)} – {fmt(open.end)} · {open.end - open.start} hrs</p>
            <p className="flex items-center gap-2"><Users className="size-4 text-subtle" /> {open.crew ? `${crews[open.crew].name} · ${crews[open.crew].lead}` : 'No crew yet'}</p>
            <Badge status={open.status} />
          </div>
        )}
      </Modal>
    </>
  )
}
