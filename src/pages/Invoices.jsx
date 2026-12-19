import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, CirclePlus, Search, ChevronRight, ChevronLeft, MoreHorizontal, Send, Eye, Clock, BellRing, Wallet, Check, Info } from 'lucide-react'
import { Card, HoneyPanel, Badge, Button, SegmentedTabs, Select, PillToggle, cx, money, PageHeader, ease } from '../components/ui'
import { invoices, quotes, customers } from '../data'
import { useApp } from '../components/AppLayout'

const PER = 12

function Overview() {
  const [range, setRange] = useState('This month')
  const items = [
    { label: 'Invoiced', dot: 'bg-ink', value: '$39,330', sub: '134 invoices' },
    { label: 'Collected', dot: 'bg-honey-500', value: '$36,705', sub: 'vs. November', delta: '0.3%' },
    { label: 'Outstanding', dot: 'bg-sky-300', value: '$7,390', sub: '25 invoices · not yet due' },
    { label: 'Overdue', dot: 'bg-danger', value: '$2,965', sub: '7 invoices · avg. 6 days late', red: true },
  ]
  return (
    <Card delay={0.05} className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-[19px] font-semibold">Billing overview</h2>
          <p className="mt-0.5 text-[13px] text-muted">Invoiced vs. collected for December, including what is still unpaid.</p>
        </div>
        <Select value={range} onChange={setRange} options={['This month', 'Last month', 'This quarter', 'This year']} />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-y-4 lg:grid-cols-4">
        {items.map((it, i) => (
          <div key={it.label} className={cx('px-0 lg:px-4', i > 0 && 'lg:border-l lg:border-line', i === 0 && 'lg:pl-0')}>
            <p className="flex items-center gap-1.5 text-[13px] text-ink-700"><span className={cx('size-1.5 rounded-full', it.dot)} />{it.label}</p>
            <p className={cx('mt-1 flex items-center gap-2 font-display text-[26px] font-semibold leading-tight', it.red && 'text-danger')}>
              {it.value}
              {it.delta && <span className="rounded-full bg-danger-soft px-1.5 py-0.5 font-sans text-[11.5px] font-semibold text-danger-ink">▾ {it.delta}</span>}
            </p>
            <p className="text-[12px] text-muted">{it.sub}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 flex h-2 gap-1">
        {[[78, 'linear-gradient(90deg,#f5be38,#e2a21a)'], [16, '#a9c9f5'], [6, '#f17a72']].map(([w, bg], i) => (
          <motion.span key={i} initial={{ width: 0 }} animate={{ width: `${w}%` }} transition={{ duration: 1, ease, delay: 0.2 + i * 0.12 }} className="rounded-full" style={{ background: bg }} />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-subtle">
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-sm bg-honey-500" /> Collected · 78%</span>
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-sm bg-sky-300" /> Outstanding · 16%</span>
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-sm bg-danger" /> Overdue · 6%</span>
        <span className="flex items-center gap-1.5"><Clock className="size-3" /> Avg. 4.1 days to get paid</span>
      </div>
    </Card>
  )
}

function Preview({ inv }) {
  const { toast } = useApp()
  const cust = customers.find((c) => c.name === inv.customer)
  const sub = inv.amount / 1.08
  const addOn = inv.amount > 300 ? 40 : 0
  const paid = inv.status === 'Paid'
  return (
    <motion.div key={inv.id} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease }} className="space-y-3">
      <div className="flex items-start justify-between px-1">
        <p className="flex items-center gap-2 font-display text-[24px] font-semibold">{inv.id} <Badge status={inv.status} /></p>
        <div className="flex gap-1.5">
          <Button size="iconSm" className="size-9 border-white bg-white/80" onClick={() => toast(`${inv.id}.pdf downloaded`)}><Download className="size-4" /></Button>
          <Button size="iconSm" className="size-9 border-white bg-white/80"><MoreHorizontal className="size-4" /></Button>
        </div>
      </div>
      <div className="px-1">
        <p className="text-[13px] text-ink-700">{paid ? 'Amount paid' : 'Amount due'}</p>
        <p className="font-display text-[38px] font-semibold leading-tight">{money(inv.amount, 2)}</p>
        <p className="text-[12.5px] text-ink-700">{inv.due === '—' ? 'Draft · sends after the job' : `Due ${inv.due}, 2026 · Net 7 · ${inv.customer}`}</p>
      </div>
      <div className="rounded-inner bg-white p-4 shadow-card">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-xl bg-ink text-[12px] font-semibold text-honey-400">BN</span>
          <div className="min-w-0 flex-1">
            <p className="text-[13.5px] font-semibold">BrightNest Cleaning</p>
            <p className="truncate text-[11px] text-muted">Cleaning services · billing@brightnest.demo</p>
          </div>
          <span className="text-[11px] font-semibold tracking-wider text-subtle">INVOICE</span>
        </div>
        <div className="mt-3 flex justify-between border-t border-line-soft pt-3 text-[12px]">
          <div>
            <p className="text-muted">Bill to</p>
            <p className="text-[13.5px] font-semibold">{inv.customer}</p>
            <p className="text-muted">{cust?.address || '—'}</p>
          </div>
          <div className="text-right">
            <p className="text-muted">Issued {inv.issued === 'Draft' ? '—' : `${inv.issued}, 2026`}</p>
            <p className="text-[13.5px] font-semibold">Due {inv.due === '—' ? '—' : `${inv.due}, 2026`}</p>
            <p className="text-muted">Job {inv.job}</p>
          </div>
        </div>
        <div className="mt-3 border-t border-line-soft pt-2 text-[12.5px]">
          <p className="flex justify-between text-[11.5px] text-muted"><span>Description</span><span>Amount</span></p>
          <p className="flex justify-between gap-3 border-b border-line-soft py-2.5"><span className="flex-1">{inv.service} — {cust?.detail || 'Standard visit'}</span><span className="text-muted">× 1</span><span className="w-16 text-right tabular">{money(sub - addOn, 2)}</span></p>
          {addOn > 0 && <p className="flex justify-between gap-3 border-b border-line-soft py-2.5"><span className="flex-1">Sanitising add-on</span><span className="text-muted">× 1</span><span className="w-16 text-right tabular">{money(addOn, 2)}</span></p>}
          <p className="flex justify-between py-1.5 text-muted"><span>Subtotal</span><span className="tabular">{money(sub, 2)}</span></p>
          <p className="flex justify-between py-1.5 text-muted"><span>Tax (8%)</span><span className="tabular">{money(inv.amount - sub, 2)}</span></p>
          <p className="mt-1 flex justify-between rounded-xl bg-honey-50 px-3 py-2.5 text-[13px] font-semibold"><span>{paid ? 'Total paid' : 'Total due'}</span><span className="font-display text-[16px] tabular">{money(inv.amount, 2)}</span></p>
        </div>
      </div>
      <div className="rounded-inner bg-white p-4 shadow-card">
        <div className="flex items-baseline justify-between">
          <p className="font-display text-[16px] font-semibold">Activity</p>
          <p className="text-[12px] text-muted">Opened {inv.issued}</p>
        </div>
        <div className="mt-3 space-y-3 text-[13px]">
          {[
            [Send, `Invoice sent to ${inv.customer.split(' ')[0].toLowerCase()}@example.com`, `${inv.issued}, 1:59 PM`],
            [Eye, `Viewed by ${inv.customer}`, `${inv.issued}, 9:41 PM`],
            paid ? [Check, 'Payment received by card', inv.dueNote] : [Clock, 'Payment due', `${inv.due}, 2026`],
          ].map(([I, t, d], i) => (
            <div key={i} className="flex gap-3">
              <span className={cx('grid size-7 shrink-0 place-items-center rounded-full border', i === 2 && !paid ? 'border-dashed border-faint' : 'border-line')}><I className="size-3.5" /></span>
              <div><p className="font-medium">{t}</p><p className="text-[11.5px] text-muted">{d}</p></div>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-inner bg-white p-4 shadow-card">
        <p className="flex items-center gap-2 font-display text-[16px] font-semibold"><BellRing className="size-4 text-honey-600" /> Automatic reminders</p>
        <ul className="mt-2 space-y-1.5 text-[12.5px] text-ink-700">
          {['3 days before the due date', 'On the due date', 'Every 7 days while overdue'].map((r) => (
            <li key={r} className="flex items-center gap-2"><Check className="size-3.5 text-success" /> {r}</li>
          ))}
        </ul>
        <p className="mt-3 flex items-center gap-1.5 text-[11.5px] text-muted"><Info className="size-3" /> Demo workspace — sample customers aren't emailed.</p>
      </div>
      <div className="flex gap-2 px-1">
        <Button className="h-10 border-white bg-white" onClick={() => toast(`Reminder sent for ${inv.id}`)} disabled={paid}><Send className="size-4" /> Send reminder</Button>
        <Button variant="dark" className="h-10" onClick={() => toast(`Payment recorded for ${inv.id}`)} disabled={paid}><Wallet className="size-4 text-honey-400" /> Record payment</Button>
      </div>
    </motion.div>
  )
}

export default function Invoices() {
  const { toast } = useApp()
  const [mode, setMode] = useState('Invoices')
  const [tab, setTab] = useState('all')
  const [q, setQ] = useState('')
  const [date, setDate] = useState('Date')
  const [page, setPage] = useState(0)
  const [selected, setSelected] = useState('INV-4126')

  const match = (i) =>
    tab === 'all' || (tab === 'paid' && i.status === 'Paid') || (tab === 'out' && i.status === 'Sent') || (tab === 'over' && i.status === 'Overdue') || (tab === 'draft' && i.status === 'Draft')
  const filtered = useMemo(() => invoices.filter((i) => match(i) && (!q || `${i.id} ${i.customer}`.toLowerCase().includes(q.toLowerCase()))), [tab, q]) // eslint-disable-line
  const pages = Math.max(1, Math.ceil(filtered.length / PER))
  const rows = filtered.slice(page * PER, page * PER + PER)
  const inv = invoices.find((i) => i.id === selected)
  const n = (s) => invoices.filter((i) => i.status === s).length

  return (
    <>
      <PageHeader
        title="Invoices"
        meta={['December 2026', '134 invoices', '7 overdue']}
        actions={
          <>
            <Button className="h-10" onClick={() => toast('Exported invoices-december-2026.csv')}>Export <Download className="size-4" /></Button>
            <Button variant="dark" className="h-10" onClick={() => toast('New invoice draft created')}><CirclePlus className="size-4 text-honey-400" /> Create invoice</Button>
          </>
        }
      />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_352px] 2xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 space-y-4">
          <Overview />
          <Card delay={0.12} className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-[19px] font-semibold">All {mode.toLowerCase()}</h2>
                <p className="mt-0.5 text-[13px] text-muted">{mode === 'Invoices' ? 'Track payments and follow up on overdue balances.' : 'Estimates sent to customers and leads.'}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <PillToggle id="invmode" options={['Invoices', 'Quotes']} value={mode} onChange={setMode} />
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle" />
                  <input value={q} onChange={(e) => { setQ(e.target.value); setPage(0) }} placeholder={`Search ${mode.toLowerCase()}`} className="h-9 w-[170px] rounded-full border border-line bg-white pl-9 pr-3 text-[13px] outline-none focus:border-honey-400" />
                </div>
                <Select value={date} onChange={setDate} options={['Newest first', 'Oldest first', 'Due soonest', 'Amount']} />
              </div>
            </div>
            <AnimatePresence mode="wait">
              {mode === 'Invoices' ? (
                <motion.div key="inv" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <SegmentedTabs
                    className="mt-4"
                    id="inv"
                    value={tab}
                    onChange={(t) => { setTab(t); setPage(0) }}
                    tabs={[
                      { key: 'all', label: 'All', count: invoices.length },
                      { key: 'paid', label: 'Paid', count: n('Paid') },
                      { key: 'out', label: 'Outstanding', count: n('Sent') },
                      { key: 'over', label: 'Overdue', count: n('Overdue') },
                      { key: 'draft', label: 'Draft', count: n('Draft') },
                    ]}
                  />
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left">
                      <thead>
                        <tr className="text-[12.5px] text-subtle">
                          {['Invoice', 'Customer', 'Issued', 'Due'].map((h) => <th key={h} className="px-2.5 py-2.5 font-medium">{h}</th>)}
                          <th className="px-2.5 py-2.5 text-right font-medium">Amount</th>
                          <th className="px-2.5 py-2.5 font-medium">Status</th>
                          <th />
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((i, k) => (
                          <motion.tr key={i.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: k * 0.02 }} onClick={() => setSelected(i.id)} data-cursor="Open" className={cx('cursor-pointer border-t border-line-soft transition-colors', selected === i.id ? 'bg-honey-50' : 'hover:bg-canvas')}>
                            <td className="px-2.5 py-2.5"><p className="text-[13.5px] font-semibold">{i.id}</p><p className="text-[12px] text-muted">{i.method}</p></td>
                            <td className="px-2.5 py-2.5"><p className="text-[13.5px] font-medium">{i.customer}</p><p className="text-[12px] text-muted">{i.service} · {i.job}</p></td>
                            <td className={cx('px-2.5 py-2.5 text-[13.5px]', i.issued === 'Draft' && 'text-muted')}>{i.issued}</td>
                            <td className="px-2.5 py-2.5">
                              <p className="text-[13.5px]">{i.due}</p>
                              <p className={cx('text-[12px]', i.status === 'Paid' ? 'text-success' : i.status === 'Overdue' ? 'text-danger' : 'text-muted')}>{i.dueNote}</p>
                            </td>
                            <td className="px-2.5 py-2.5 text-right text-[13.5px] font-semibold tabular">{money(i.amount, 2)}</td>
                            <td className="px-2.5 py-2.5"><Badge status={i.status} /></td>
                            <td className="px-2.5 py-2.5"><ChevronRight className="size-4 text-faint" /></td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                    {rows.length === 0 && <p className="py-12 text-center text-[13px] text-muted">No invoices here.</p>}
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[13px] text-subtle">
                    <span>Showing {filtered.length ? page * PER + 1 : 0}–{Math.min(filtered.length, (page + 1) * PER)} of {filtered.length}</span>
                    <span className="flex items-center gap-2">
                      Page {page + 1} of {pages}
                      <Button size="iconSm" disabled={page === 0} onClick={() => setPage((p) => p - 1)}><ChevronLeft className="size-4" /></Button>
                      <Button size="iconSm" disabled={page >= pages - 1} onClick={() => setPage((p) => p + 1)}><ChevronRight className="size-4" /></Button>
                    </span>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="q" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[620px] text-left">
                    <thead><tr className="text-[12.5px] text-subtle">{['Quote', 'Customer', 'Service', 'Sent'].map((h) => <th key={h} className="px-2.5 py-2.5 font-medium">{h}</th>)}<th className="px-2.5 py-2.5 text-right font-medium">Amount</th><th className="px-2.5 py-2.5 font-medium">Status</th></tr></thead>
                    <tbody>
                      {quotes.filter((x) => !q || `${x.id} ${x.customer}`.toLowerCase().includes(q.toLowerCase())).map((x) => (
                        <tr key={x.id} className="border-t border-line-soft hover:bg-canvas">
                          <td className="px-2.5 py-3 text-[13.5px] font-semibold">{x.id}</td>
                          <td className="px-2.5 py-3 text-[13.5px] font-medium">{x.customer}</td>
                          <td className="px-2.5 py-3 text-[13px] text-subtle">{x.service}</td>
                          <td className="px-2.5 py-3 text-[13px]">{x.sent}</td>
                          <td className="px-2.5 py-3 text-right text-[13.5px] font-semibold tabular">{money(x.amount, 2)}</td>
                          <td className="px-2.5 py-3"><Badge status={x.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </div>
        <HoneyPanel className="p-4">
          <AnimatePresence mode="wait">{inv && <Preview key={inv.id} inv={inv} />}</AnimatePresence>
        </HoneyPanel>
      </div>
    </>
  )
}
