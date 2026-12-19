import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, CalendarCheck, Repeat, Wallet, Upload, UserPlus, Search, ChevronRight, ChevronLeft, Phone, Mail, MessageSquare, MoreHorizontal, CirclePlus, Star, Home, Building2, ArrowUpRight } from 'lucide-react'
import { Card, HoneyPanel, StatCard, Badge, Avatar, Button, SegmentedTabs, Select, cx, money, PageHeader, ease } from '../components/ui'
import { customers, todayJobs, crews } from '../data'
import { useApp } from '../components/AppLayout'

const PER = 12

function Profile({ c }) {
  const { openNewJob } = useApp()
  const job = todayJobs.find((j) => j.customer === c.name)
  const activity = [
    c.balance ? { c: 'bg-info', t: `INV-4105 sent — ${money(c.balance)}`, d: 'Dec 17' } : { c: 'bg-success', t: 'Review left — 5 stars', d: 'Dec 18' },
    { c: 'bg-success', t: `${c.lastService} completed by ${job?.crew ? crews[job.crew].name : 'Crew C'}`, d: 'Dec 17' },
    { c: 'bg-success', t: 'Payment received — $300 by card (INV-3714)', d: 'Oct 26' },
    { c: 'bg-info', t: 'INV-3714 sent — $300', d: 'Oct 19' },
  ]
  return (
    <motion.div key={c.name} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease }} className="space-y-3">
      <div className="flex items-start gap-3 px-1">
        <Avatar name={c.name} size={48} className="ring-4" />
        <div>
          <h2 className="font-display text-[24px] font-semibold leading-tight">{c.name}</h2>
          <p className="text-[12.5px] text-ink-700">Customer since January 2026 · {c.address.split(', ')[1] || 'Brooklyn'}</p>
        </div>
      </div>
      <div className="flex gap-1.5 px-1">
        {c.recurring && <Badge status="Recurring" dot={false} />}
        <Badge status={c.type} />
        {c.overdue && <Badge status="Overdue">Balance overdue</Badge>}
      </div>
      <div className="flex items-center justify-between px-1">
        <div className="flex gap-1.5">
          {[Phone, Mail, MessageSquare, MoreHorizontal].map((I, i) => (
            <Button key={i} size="iconSm" className="size-9 border-white bg-white/80"><I className="size-4" /></Button>
          ))}
        </div>
        <Button variant="dark" className="h-10" onClick={openNewJob}><CirclePlus className="size-4 text-honey-400" /> New job</Button>
      </div>
      <div className="grid grid-cols-3 divide-x divide-line-soft rounded-inner bg-white py-3 text-center shadow-card">
        <div><p className="font-display text-[20px] font-semibold">{money(c.ltv)}</p><p className="text-[11.5px] text-muted">Lifetime value</p></div>
        <div><p className="font-display text-[20px] font-semibold">{c.jobs}</p><p className="text-[11.5px] text-muted">Jobs completed</p></div>
        <div><p className="flex items-center justify-center gap-1 font-display text-[20px] font-semibold"><Star className="size-4 text-honey-500" /> 4.6</p><p className="text-[11.5px] text-muted">Avg. of 8 ratings</p></div>
      </div>
      <div className="rounded-inner bg-white p-4 shadow-card">
        <div className="flex items-baseline justify-between">
          <p className="font-display text-[16px] font-semibold">Property</p>
          <p className="text-[12px] text-muted">{c.properties} propert{c.properties > 1 ? 'ies' : 'y'}</p>
        </div>
        <div className="mt-2.5 flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl bg-fill">{c.type === 'Commercial' ? <Building2 className="size-4" /> : <Home className="size-4" />}</span>
          <div>
            <p className="text-[13.5px] font-medium">{c.address}</p>
            <p className="text-[11.5px] text-muted">{c.detail} · Primary {c.type === 'Commercial' ? 'site' : 'home'}</p>
          </div>
        </div>
      </div>
      {c.recurring && (
        <div className="flex items-center gap-3 rounded-inner bg-white p-3.5 shadow-card">
          <span className="grid size-9 place-items-center rounded-xl bg-honey-100 text-honey-800"><Repeat className="size-4" /></span>
          <div className="flex-1">
            <p className="text-[13.5px] font-semibold">Bi-weekly {c.lastService} · {money(job?.amount || 160)}</p>
            <p className="text-[11.5px] text-muted">Next visit Today · {job?.time.replace(/^0/, '') || '4:00 PM'} · {job?.crew ? crews[job.crew].lead : 'Priya & Tom +1'}</p>
          </div>
          <Button size="iconSm" variant="soft"><ArrowUpRight className="size-4" /></Button>
        </div>
      )}
      <div className="rounded-inner bg-white p-4 shadow-card">
        <div className="flex items-baseline justify-between">
          <p className="font-display text-[16px] font-semibold">Recent activity</p>
          <button className="text-[12px] text-subtle hover:text-ink">View all</button>
        </div>
        <ol className="mt-3 space-y-3">
          {activity.map((a, i) => (
            <li key={i} className="relative flex gap-3 pl-1">
              <span className={cx('mt-1 h-3 w-[5px] shrink-0 rounded-full', a.c)} />
              <div>
                <p className="text-[13px] font-medium">{a.t}</p>
                <p className="text-[11.5px] text-muted">{a.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </motion.div>
  )
}

export default function Customers() {
  const { toast } = useApp()
  const [tab, setTab] = useState('all')
  const [q, setQ] = useState('')
  const [type, setType] = useState('Type')
  const [tags, setTags] = useState('Tags')
  const [page, setPage] = useState(0)
  const [selected, setSelected] = useState('Wei Chen')

  const filtered = useMemo(
    () =>
      customers.filter((c) => {
        const t = tab === 'all' || (tab === 'res' && c.type === 'Residential') || (tab === 'com' && c.type === 'Commercial') || (tab === 'rec' && c.recurring) || (tab === 'inactive' && c.jobs <= 1)
        const ty = type === 'Type' || type === 'All types' || c.type === type
        const tg = tags === 'Tags' || tags === 'All tags' || (tags === 'Overdue balance' ? c.overdue : tags === 'Recurring' ? c.recurring : true)
        return t && ty && tg && (!q || `${c.name} ${c.phone}`.toLowerCase().includes(q.toLowerCase()))
      }),
    [tab, q, type, tags],
  )
  const pages = Math.max(1, Math.ceil(filtered.length / PER))
  const rows = filtered.slice(page * PER, page * PER + PER)
  const cur = customers.find((c) => c.name === selected)
  const count = (fn) => customers.filter(fn).length

  return (
    <>
      <PageHeader
        title="Customers"
        meta={['477 customers', '21 new this month', '84% repeat rate']}
        actions={
          <>
            <Button className="h-10" onClick={() => toast('CSV import ready — drop a file to continue')}>Import CSV <Upload className="size-4" /></Button>
            <Button variant="dark" className="h-10" onClick={() => toast('New customer form opened')}><UserPlus className="size-4 text-honey-400" /> Add customer</Button>
          </>
        }
      />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_352px] 2xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard delay={0} icon={Users} tone="blue" label="Total customers" value="477" delta="4.6%" foot="All active accounts" />
            <StatCard delay={0.05} icon={CalendarCheck} tone="honey" label="Active this month" value="162" delta="13.2%" foot="Booked at least one job" />
            <StatCard delay={0.1} icon={Repeat} tone="green" label="Repeat rate" value="84%" delta="2.7 pts" foot="Last 90 days" />
            <StatCard delay={0.15} icon={Wallet} tone="honey" label="Avg. lifetime value" value="$1,628" delta="4.6%" foot="Per customer" />
          </div>
          <Card delay={0.12} className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-[19px] font-semibold">Customer list</h2>
                <p className="mt-0.5 text-[13px] text-muted">Search, filter and open any customer profile.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle" />
                  <input value={q} onChange={(e) => { setQ(e.target.value); setPage(0) }} placeholder="Search customers" className="h-9 w-[180px] rounded-full border border-line bg-white pl-9 pr-3 text-[13px] outline-none focus:border-honey-400" />
                </div>
                <Select value={type} onChange={(v) => { setType(v); setPage(0) }} options={['All types', 'Residential', 'Commercial']} />
                <Select value={tags} onChange={(v) => { setTags(v); setPage(0) }} options={['All tags', 'Recurring', 'Overdue balance', 'VIP']} />
              </div>
            </div>
            <SegmentedTabs
              className="mt-4"
              id="cust"
              value={tab}
              onChange={(t) => { setTab(t); setPage(0) }}
              tabs={[
                { key: 'all', label: 'All', count: customers.length },
                { key: 'res', label: 'Residential', count: count((c) => c.type === 'Residential') },
                { key: 'com', label: 'Commercial', count: count((c) => c.type === 'Commercial') },
                { key: 'rec', label: 'Recurring', count: count((c) => c.recurring) },
                { key: 'inactive', label: 'Inactive', count: count((c) => c.jobs <= 1) },
              ]}
            />
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[820px] text-left">
                <thead>
                  <tr className="text-[12.5px] text-subtle">
                    <th className="px-2.5 py-2.5 font-medium">Customer</th>
                    <th className="px-2.5 py-2.5 font-medium">Type</th>
                    <th className="px-2.5 py-2.5 font-medium">Properties</th>
                    <th className="px-2.5 py-2.5 font-medium">Last service</th>
                    <th className="px-2.5 py-2.5 text-right font-medium">Jobs</th>
                    <th className="px-2.5 py-2.5 text-right font-medium">Lifetime value</th>
                    <th className="px-2.5 py-2.5 text-right font-medium">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((c, i) => (
                    <motion.tr key={c.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }} onClick={() => setSelected(c.name)} data-cursor="Open" className={cx('cursor-pointer border-t border-line-soft transition-colors', selected === c.name ? 'bg-honey-50' : 'hover:bg-canvas')}>
                      <td className="px-2.5 py-2.5">
                        <div className="flex items-center gap-3">
                          <Avatar name={c.name} size={30} ring={false} />
                          <div>
                            <p className="text-[13.5px] font-medium">{c.name}</p>
                            <p className="text-[12px] text-muted">{c.phone}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-2.5 py-2.5"><Badge status={c.type} /></td>
                      <td className="px-2.5 py-2.5 text-[13.5px]">{c.properties}</td>
                      <td className="px-2.5 py-2.5">
                        <p className="text-[13.5px] font-medium">{c.last}</p>
                        <p className="text-[12px] text-muted">{c.lastService}</p>
                      </td>
                      <td className="px-2.5 py-2.5 text-right text-[13.5px] tabular">{c.jobs}</td>
                      <td className="px-2.5 py-2.5 text-right text-[13.5px] font-medium tabular">{money(c.ltv)}</td>
                      <td className="px-2.5 py-2.5">
                        <span className="flex items-center justify-end gap-2 text-[13.5px] font-semibold tabular">
                          {c.balance ? (
                            <span className={cx('flex items-center gap-1.5', c.overdue && 'text-danger')}>{c.overdue && <span className="size-1.5 rounded-full bg-danger" />}{money(c.balance)}</span>
                          ) : (
                            <span className="text-faint">—</span>
                          )}
                          <ChevronRight className="size-4 text-faint" />
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
              {rows.length === 0 && <p className="py-12 text-center text-[13px] text-muted">No customers match.</p>}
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
          <AnimatePresence mode="wait">{cur && <Profile key={cur.name} c={cur} />}</AnimatePresence>
        </HoneyPanel>
      </div>
    </>
  )
}
