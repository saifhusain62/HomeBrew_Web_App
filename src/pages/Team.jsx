import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HardHat, Clock, Star, TrendingUp, UserPlus, CirclePlus, Search, Plus, X, Check, Send, ArrowRight, Trophy } from 'lucide-react'
import { Card, HoneyPanel, StatCard, Badge, Avatar, AvatarStack, Button, SegmentedTabs, Select, Progress, cx, PageHeader, fadeUp } from '../components/ui'
import { team, crews } from '../data'
import { useApp } from '../components/AppLayout'

function Member({ m, i }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, delay: Math.min(i * 0.025, 0.4) }}
      whileHover={{ y: -2 }}
      className="rounded-[20px] border border-line-soft bg-white p-3.5 transition-shadow hover:shadow-pop"
    >
      <div className="flex items-start gap-3">
        <Avatar name={m.name} size={36} ring={false} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[14.5px] font-semibold">{m.name}</p>
          <p className="text-[12px] text-muted">{m.role}</p>
        </div>
        <Badge status={m.status} />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {[['Crew', m.crew], ['Today', m.today], ['Rating', m.rating.toFixed(1)]].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-fill px-2.5 py-2">
            <p className="text-[11px] text-muted">{k}</p>
            <p className="flex items-center gap-1 text-[13px] font-semibold">
              {k === 'Rating' && <Star className="size-3 text-honey-600" />}
              {v}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-between text-[12px]">
        <span className="text-subtle">Hours this week</span>
        <span className="font-semibold tabular">{m.hours} / 40h</span>
      </div>
      <Progress value={(m.hours / 40) * 100} className="mt-1.5" height={4} />
    </motion.div>
  )
}

export default function Team() {
  const { toast } = useApp()
  const [tab, setTab] = useState('all')
  const [q, setQ] = useState('')
  const [crew, setCrew] = useState('Crew')
  const [requests, setRequests] = useState([
    { name: 'Ava Mitchell', when: 'Mon, 21 Dec · personal day' },
    { name: 'Jake Parker', when: 'Jan 2 – 4 · holiday' },
  ])
  const [copied, setCopied] = useState(false)

  const groups = { cleaners: 'Cleaners', leads: 'Team leads', spec: 'Specialists', office: 'Office' }
  const list = team.filter(
    (m) =>
      (tab === 'all' || m.group === groups[tab]) &&
      (crew === 'Crew' || crew === 'All crews' || m.crew === crew) &&
      (!q || `${m.name} ${m.role}`.toLowerCase().includes(q.toLowerCase())),
  )
  const n = (g) => team.filter((m) => m.group === g).length

  const decide = (name, ok) => {
    setRequests((r) => r.filter((x) => x.name !== name))
    toast(`${name}'s time off ${ok ? 'approved' : 'declined'}`)
  }

  return (
    <>
      <PageHeader
        title="Team"
        meta={['22 members', '6 crews', '21 on duty today']}
        actions={
          <>
            <Button className="h-10" onClick={() => toast('Invite link copied')}>Invite member <UserPlus className="size-4" /></Button>
            <Button variant="dark" className="h-10" onClick={() => toast('New member form opened')}><CirclePlus className="size-4 text-honey-400" /> Add member</Button>
          </>
        }
      />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_352px] 2xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard delay={0} icon={HardHat} tone="honey" label="On duty today" value={<>21<span className="text-[16px] text-muted"> / 22</span></>} foot="1 off today or on leave" />
            <StatCard delay={0.05} icon={Clock} tone="blue" label="Hours this week" value="468h" delta="36.7%" foot="Across all crews" />
            <StatCard delay={0.1} icon={Star} tone="honey" label="Average rating" value={<>4.8<span className="text-[16px] text-muted"> / 5</span></>} foot="From 336 reviews" />
            <StatCard delay={0.15} icon={TrendingUp} tone="green" label="Utilization" value="62%" delta="16.5%" foot="Booked vs. available hours" />
          </div>
          <Card delay={0.12} className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-[19px] font-semibold">Team members</h2>
                <p className="mt-0.5 text-[13px] text-muted">Everyone in your workspace and what they are doing today.</p>
              </div>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle" />
                  <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search team" className="h-9 w-[160px] rounded-full border border-line bg-white pl-9 pr-3 text-[13px] outline-none focus:border-honey-400" />
                </div>
                <Select value={crew} onChange={setCrew} options={['All crews', ...Object.values(crews).map((c) => c.name), 'No crew']} />
              </div>
            </div>
            <SegmentedTabs
              className="mt-4"
              id="team"
              value={tab}
              onChange={setTab}
              tabs={[
                { key: 'all', label: 'All', count: team.length },
                { key: 'cleaners', label: 'Cleaners', count: n('Cleaners') },
                { key: 'leads', label: 'Team leads', count: n('Team leads') },
                { key: 'spec', label: 'Specialists', count: n('Specialists') },
                { key: 'office', label: 'Office', count: n('Office') },
              ]}
            />
            <motion.div layout className="mt-4 grid gap-3 sm:grid-cols-2 min-[1440px]:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {list.map((m, i) => (
                  <Member key={m.name} m={m} i={i} />
                ))}
              </AnimatePresence>
            </motion.div>
            {list.length === 0 && <p className="py-12 text-center text-[13px] text-muted">No one matches.</p>}
          </Card>
        </div>

        <HoneyPanel className="space-y-3 p-4">
          <motion.div {...fadeUp(0.1)} className="rounded-inner bg-white p-4 shadow-card">
            <div className="flex items-baseline justify-between">
              <p className="font-display text-[16px] font-semibold">Crews today</p>
              <p className="text-[11.5px] text-muted">Utilization</p>
            </div>
            <div className="mt-2 space-y-3">
              {Object.values(crews).map((c, i) => (
                <div key={c.name} className="flex items-center gap-3">
                  <AvatarStack list={c.members} max={2} size={24} />
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold">{c.name}</p>
                    <p className="truncate text-[11.5px] text-muted">{c.short}</p>
                  </div>
                  <div className="w-[60px] text-right">
                    <p className="text-[13px] font-semibold tabular">{c.util}%</p>
                    <Progress value={c.util} height={3} className="mt-1" gradient="linear-gradient(90deg,#f8cf63,#ef9a2a)" delay={0.3 + i * 0.05} />
                  </div>
                </div>
              ))}
            </div>
            <button onClick={() => toast('New crew created')} className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full border border-line py-2 text-[12.5px] font-medium hover:bg-fill">
              <Plus className="size-3.5" /> New crew
            </button>
          </motion.div>

          <motion.div {...fadeUp(0.16)} className="rounded-inner bg-white p-4 shadow-card">
            <p className="flex items-center gap-2 font-display text-[16px] font-semibold">
              Time-off requests
              {requests.length > 0 && <span className="grid size-[18px] place-items-center rounded-full bg-honey-500 text-[11px] text-ink">{requests.length}</span>}
            </p>
            <div className="mt-2">
              <AnimatePresence initial={false}>
                {requests.map((r) => (
                  <motion.div key={r.name} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                    <div className="flex items-center gap-3 py-2">
                      <Avatar name={r.name} size={30} ring={false} />
                      <div className="flex-1">
                        <p className="text-[13px] font-semibold">{r.name}</p>
                        <p className="text-[11.5px] text-muted">{r.when}</p>
                      </div>
                      <Button size="iconSm" className="size-7" onClick={() => decide(r.name, false)}><X className="size-3.5" /></Button>
                      <Button size="iconSm" variant="dark" className="size-7" onClick={() => decide(r.name, true)}><Check className="size-3.5" /></Button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {requests.length === 0 && <p className="py-2 text-[12.5px] text-muted">All caught up — no pending requests.</p>}
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.22)} className="flex items-center gap-3 rounded-inner bg-white p-4 shadow-card">
            <div className="relative">
              <Avatar name="Elena Rossi" size={44} ring={false} />
              <span className="absolute -bottom-1 -right-1 grid size-5 place-items-center rounded-full bg-honey-500 ring-2 ring-white"><Trophy className="size-3" /></span>
            </div>
            <div>
              <p className="flex items-center gap-1 text-[11.5px] font-medium text-honey-800"><Star className="size-3" /> Top performer · December</p>
              <p className="text-[15px] font-semibold">Elena Rossi</p>
              <p className="text-[11.5px] text-muted">4.9 rating · 23 jobs · always on time</p>
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.28)} className="rounded-inner bg-white p-4 shadow-card">
            <div className="flex gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-honey-100 text-honey-800"><Send className="size-4" /></span>
              <div>
                <p className="font-display text-[16px] font-semibold">Invite with a link</p>
                <p className="text-[12px] text-ink-700">Anyone with this link can create a login and join your workspace. It works for 14 days.</p>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <input readOnly value="homebrew.app/signup?invite=brightnest-7f3k" className="h-10 min-w-0 flex-1 rounded-full bg-fill px-3.5 text-[12.5px] text-ink-700 outline-none" />
              <Button
                className="h-10"
                onClick={() => {
                  navigator.clipboard?.writeText('homebrew.app/signup?invite=brightnest-7f3k')
                  setCopied(true)
                  setTimeout(() => setCopied(false), 1800)
                }}
              >
                {copied ? <>Copied <Check className="size-4 text-success" /></> : <>Copy <ArrowRight className="size-4" /></>}
              </Button>
            </div>
          </motion.div>
        </HoneyPanel>
      </div>
    </>
  )
}
