import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Save, Plus, ListChecks, Pencil, KeyRound, RotateCcw, Trash2, Building2, Users, HardHat, Tag, ChevronDown } from 'lucide-react'
import { Card, HoneyPanel, Button, Field, inputCls, Toggle, Modal, cx, money, PageHeader, fadeUp } from '../components/ui'
import { services as seed, workspace } from '../data'
import { useApp } from '../components/AppLayout'
import { useLenis } from '../lib/smooth'

function SaveBar({ dirty, onSave, label = 'Save changes', icon: Icon = Save }) {
  return (
    <div className="mt-5 flex justify-end border-t border-line-soft pt-4">
      <Button variant="dark" size="sm" className={cx('h-9', !dirty && '!bg-faint')} disabled={!dirty} onClick={onSave}>
        <Icon className="size-4 text-honey-400" /> {label}
      </Button>
    </div>
  )
}

function useForm(init) {
  const [v, setV] = useState(init)
  const [base, setBase] = useState(init)
  const dirty = JSON.stringify(v) !== JSON.stringify(base)
  return [v, (k, val) => setV((s) => ({ ...s, [k]: val })), dirty, () => setBase(v)]
}

const sel = cx(inputCls, 'appearance-none rounded-2xl pr-9')

export default function Settings() {
  const { toast } = useApp()
  const { hash } = useLocation()
  const lenis = useLenis()
  const [ws, setWs, wsDirty, wsSave] = useForm({ name: 'BrightNest Cleaning', industry: 'Cleaning', tz: 'Eastern Time — New York' })
  const [goals, setGoals, gDirty, gSave] = useForm({ revenue: '60000', customers: '50' })
  const [bill, setBill, bDirty, bSave] = useForm({ tax: '8', reminders: true })
  const [acct, setAcct, aDirty, aSave] = useForm({ name: workspace.owner })
  const [services, setServices] = useState(seed.map((s) => ({ ...s, active: true })))
  const [edit, setEdit] = useState(null)
  const [confirm, setConfirm] = useState(null)

  useEffect(() => {
    if (hash === '#account' && lenis) setTimeout(() => lenis.scrollTo('#account', { offset: -20 }), 350)
  }, [hash, lenis])

  const save = (fn, what) => () => {
    fn()
    toast(`${what} saved`)
  }

  return (
    <>
      <PageHeader title="Settings" meta={['BrightNest Cleaning', 'Free during beta']} />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_352px] 2xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 space-y-4">
          <Card delay={0.05} className="p-5">
            <h2 className="font-display text-[19px] font-semibold">Workspace</h2>
            <p className="mt-0.5 text-[13px] text-muted">Your business details. The time zone drives the schedule, reports and reminders.</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Business name"><input value={ws.name} onChange={(e) => setWs('name', e.target.value)} className={cx(inputCls, 'rounded-2xl')} /></Field>
              <Field label="Industry">
                <div className="relative">
                  <select value={ws.industry} onChange={(e) => setWs('industry', e.target.value)} className={sel}>
                    {['Cleaning', 'Lawn care', 'Pest control', 'Handyman', 'Pool service'].map((o) => <option key={o}>{o}</option>)}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-subtle" />
                </div>
              </Field>
              <Field label="Time zone">
                <div className="relative">
                  <select value={ws.tz} onChange={(e) => setWs('tz', e.target.value)} className={sel}>
                    {['Eastern Time — New York', 'Central Time — Chicago', 'Mountain Time — Denver', 'Pacific Time — Los Angeles'].map((o) => <option key={o}>{o}</option>)}
                  </select>
                  <span className="pointer-events-none absolute right-9 top-1/2 -translate-y-1/2 text-[12px] text-muted">{{ 'Eastern Time — New York': 'GMT-5', 'Central Time — Chicago': 'GMT-6', 'Mountain Time — Denver': 'GMT-7', 'Pacific Time — Los Angeles': 'GMT-8' }[ws.tz]}</span>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-subtle" />
                </div>
              </Field>
              <Field label="Currency" hint="Set when the workspace was created."><input disabled value="USD — US dollar" className={cx(inputCls, 'rounded-2xl')} /></Field>
            </div>
            <SaveBar dirty={wsDirty} onSave={save(wsSave, 'Workspace')} />
          </Card>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card delay={0.1} className="p-5">
              <h2 className="font-display text-[19px] font-semibold">Goals</h2>
              <p className="mt-0.5 text-[13px] text-muted">Targets for the goal meter on the Dashboard, Reports and HomeBrew AI.</p>
              <div className="mt-4 space-y-4">
                <Field label="Monthly revenue goal" hint="Collected payments per calendar month.">
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[14px] text-subtle">$</span>
                    <input value={goals.revenue} onChange={(e) => setGoals('revenue', e.target.value.replace(/\D/g, ''))} className={cx(inputCls, 'rounded-2xl pl-8')} />
                  </div>
                </Field>
                <Field label="New customers per month" hint="Shown as the target next to New customers in Reports.">
                  <input value={goals.customers} onChange={(e) => setGoals('customers', e.target.value.replace(/\D/g, ''))} className={cx(inputCls, 'rounded-2xl')} />
                </Field>
              </div>
              <SaveBar dirty={gDirty} onSave={save(gSave, 'Goals')} />
            </Card>
            <Card delay={0.14} className="p-5">
              <h2 className="font-display text-[19px] font-semibold">Billing defaults</h2>
              <p className="mt-0.5 text-[13px] text-muted">Applied to new invoices and quotes. Existing ones keep their numbers.</p>
              <div className="mt-4 space-y-4">
                <Field label="Default tax rate" hint="Up to two decimals, e.g. 8.25.">
                  <div className="relative">
                    <input value={bill.tax} onChange={(e) => setBill('tax', e.target.value.replace(/[^\d.]/g, ''))} className={cx(inputCls, 'rounded-2xl pr-9')} />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[14px] text-subtle">%</span>
                  </div>
                </Field>
                <div className="rounded-2xl bg-fill p-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[13.5px] font-semibold">Automatic payment reminders</p>
                      <p className="mt-0.5 text-[12px] text-muted">Emails the customer 3 days before the due date, on the day, and every week while it's overdue.</p>
                    </div>
                    <Toggle checked={bill.reminders} onChange={(v) => setBill('reminders', v)} />
                  </div>
                  <p className="mt-2 text-[11.5px] text-subtle">Demo workspace — sample customers aren't emailed.</p>
                </div>
              </div>
              <SaveBar dirty={bDirty} onSave={save(bSave, 'Billing defaults')} />
            </Card>
          </div>

          <Card delay={0.18} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-[19px] font-semibold">Price book</h2>
                <p className="mt-0.5 text-[13px] text-muted">{services.filter((s) => s.active).length} active services. Prices and durations pre-fill new jobs and quotes.</p>
              </div>
              <Button size="sm" className="h-9" onClick={() => setEdit({ name: '', category: 'Deep cleaning', price: 0, duration: '2h', items: 0, booked: 0, active: true, isNew: true })}>
                <Plus className="size-4" /> Add service
              </Button>
            </div>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[700px] text-left">
                <thead>
                  <tr className="text-[12.5px] text-subtle">
                    <th className="px-2.5 py-2.5 font-medium">Service</th>
                    <th className="px-2.5 py-2.5 font-medium">Category</th>
                    <th className="px-2.5 py-2.5 text-right font-medium">Price</th>
                    <th className="px-2.5 py-2.5 font-medium">Duration</th>
                    <th className="px-2.5 py-2.5 text-right font-medium">Booked</th>
                    <th className="px-2.5 py-2.5 font-medium">Active</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {services.map((s, i) => (
                    <tr key={s.name + i} className="border-t border-line-soft hover:bg-canvas">
                      <td className="px-2.5 py-2.5">
                        <p className="text-[13.5px] font-semibold">{s.name}</p>
                        <p className="flex items-center gap-1 text-[12px] text-muted"><ListChecks className="size-3" /> {s.items} checklist items</p>
                      </td>
                      <td className="px-2.5 py-2.5 text-[13.5px] text-ink-700">{s.category}</td>
                      <td className="px-2.5 py-2.5 text-right text-[13.5px] font-semibold tabular">{money(s.price)}</td>
                      <td className="px-2.5 py-2.5 text-[13.5px]">{s.duration}</td>
                      <td className="px-2.5 py-2.5 text-right text-[13.5px] text-ink-700">{s.booked} jobs</td>
                      <td className="px-2.5 py-2.5"><Toggle checked={s.active} onChange={(v) => setServices((all) => all.map((x, j) => (j === i ? { ...x, active: v } : x)))} /></td>
                      <td className="px-2.5 py-2.5"><Button size="iconSm" onClick={() => setEdit({ ...s, idx: i })}><Pencil className="size-3.5" /></Button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card delay={0.22} className="p-5" id="account">
            <h2 className="font-display text-[19px] font-semibold">Account</h2>
            <p className="mt-0.5 text-[13px] text-muted">Your personal sign-in details. These are separate from the workspace settings.</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Your name"><input value={acct.name} onChange={(e) => setAcct('name', e.target.value)} className={cx(inputCls, 'rounded-2xl')} /></Field>
              <Field label="Email" hint="The demo login keeps its email."><input disabled value={workspace.email} className={cx(inputCls, 'rounded-2xl')} /></Field>
            </div>
            <SaveBar dirty={aDirty} onSave={save(aSave, 'Profile')} label="Save profile" />
            <div className="mt-2 border-t border-line-soft pt-4">
              <p className="flex items-center gap-2 font-display text-[16px] font-semibold"><KeyRound className="size-4" /> Change password</p>
              <p className="mt-0.5 text-[13px] text-muted">Password changes are turned off for the shared demo login.</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {['Current password', 'New password', 'Confirm new password'].map((l) => (
                  <Field key={l} label={l}><input type="password" disabled className={cx(inputCls, 'rounded-2xl')} /></Field>
                ))}
              </div>
              <div className="mt-4 flex justify-end">
                <Button size="sm" className="h-9" disabled><KeyRound className="size-4" /> Update password</Button>
              </div>
            </div>
          </Card>

          <Card delay={0.26} className="p-5">
            <h2 className="font-display text-[19px] font-semibold">Danger zone</h2>
            <p className="mt-0.5 text-[13px] text-muted">These actions change every page of the workspace and can't be undone.</p>
            <div className="mt-3 divide-y divide-line-soft">
              <div className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="text-[14px] font-semibold">Reset demo data</p>
                  <p className="text-[12.5px] text-muted">Replaces all customers, jobs, invoices, team members and services with a fresh set of sample data. Your account and settings stay.</p>
                </div>
                <Button size="sm" className="h-9" onClick={() => setConfirm('reset')}><RotateCcw className="size-4" /> Reset demo data</Button>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="text-[14px] font-semibold">Start fresh — delete sample data</p>
                  <p className="text-[12.5px] text-muted">Deletes all customers, jobs, quotes, invoices and team members so you can add your own. You keep your account, settings, a default price book and one empty crew.</p>
                </div>
                <Button variant="danger" size="sm" className="h-9" onClick={() => setConfirm('delete')}><Trash2 className="size-4" /> Delete sample data</Button>
              </div>
            </div>
          </Card>
        </div>

        <div>
          <HoneyPanel className="space-y-3 p-4 xl:sticky xl:top-4">
            <motion.div {...fadeUp(0.1)} className="rounded-inner bg-white p-4 shadow-card">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-honey-500"><Building2 className="size-5" /></span>
                <div>
                  <p className="text-[15px] font-semibold">{ws.name}</p>
                  <p className="text-[12px] text-muted">{ws.industry} · You're the owner</p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {[[Users, 'Team members', 22], [HardHat, 'Crews', 6], [Users, 'Customers', 477], [Tag, 'Active services', services.filter((s) => s.active).length]].map(([I, l, v]) => (
                  <div key={l} className="rounded-xl bg-fill p-3">
                    <p className="flex items-center gap-1.5 text-[11.5px] text-muted"><I className="size-3.5" /> {l}</p>
                    <p className="mt-1 font-display text-[20px] font-semibold">{v}</p>
                  </div>
                ))}
              </div>
              <div className="mt-2 flex items-center justify-between rounded-xl bg-honey-50 p-3">
                <div>
                  <p className="text-[13px] font-semibold">Free during beta</p>
                  <p className="text-[12px] text-honey-800">Every feature included. No card needed.</p>
                </div>
                <span className="rounded-full bg-honey-200 px-2 py-0.5 text-[11px] font-semibold text-honey-800">Beta</span>
              </div>
            </motion.div>
            <motion.div {...fadeUp(0.16)} className="rounded-inner bg-white p-4 shadow-card">
              <p className="font-display text-[16px] font-semibold">Keyboard shortcuts</p>
              <div className="mt-2 divide-y divide-line-soft text-[13px]">
                {[['Search customers, jobs and invoices', ['⌘', 'K', 'or', 'Ctrl', 'K']], ['New job', ['N']], ['Close a dialog or drawer', ['Esc']]].map(([l, keys]) => (
                  <div key={l} className="flex items-center justify-between gap-3 py-2.5">
                    <span>{l}</span>
                    <span className="flex shrink-0 items-center gap-1">
                      {keys.map((k, i) => (k === 'or' ? <span key={i} className="text-[11px] text-muted">or</span> : <kbd key={i} className="rounded-md border border-line bg-white px-1.5 py-0.5 text-[11px] font-medium shadow-[0_1px_0_#e8e8e4]">{k}</kbd>))}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </HoneyPanel>
        </div>
      </div>

      <Modal
        open={!!edit}
        onClose={() => setEdit(null)}
        title={edit?.isNew ? 'Add service' : `Edit ${edit?.name}`}
        subtitle="Prices and durations pre-fill new jobs and quotes."
        width="max-w-[480px]"
        footer={
          <>
            <Button variant="ghost" onClick={() => setEdit(null)}>Cancel</Button>
            <Button
              variant="dark"
              disabled={!edit?.name}
              onClick={() => {
                setServices((all) => (edit.isNew ? [...all, { ...edit, items: 4 }] : all.map((x, j) => (j === edit.idx ? edit : x))))
                toast(`${edit.name} saved`)
                setEdit(null)
              }}
            >
              <Save className="size-4 text-honey-400" /> Save service
            </Button>
          </>
        }
      >
        {edit && (
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Service name" className="sm:col-span-2"><input value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} className={cx(inputCls, 'rounded-2xl')} placeholder="e.g. Oven cleaning" /></Field>
            <Field label="Category">
              <div className="relative">
                <select value={edit.category} onChange={(e) => setEdit({ ...edit, category: e.target.value })} className={sel}>
                  {['Deep cleaning', 'Move-in / move-out', 'Office cleaning', 'Recurring standard', 'Windows & carpets'].map((o) => <option key={o}>{o}</option>)}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-subtle" />
              </div>
            </Field>
            <Field label="Duration"><input value={edit.duration} onChange={(e) => setEdit({ ...edit, duration: e.target.value })} className={cx(inputCls, 'rounded-2xl')} /></Field>
            <Field label="Price">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[14px] text-subtle">$</span>
                <input value={edit.price} onChange={(e) => setEdit({ ...edit, price: Number(e.target.value.replace(/\D/g, '')) })} className={cx(inputCls, 'rounded-2xl pl-8')} />
              </div>
            </Field>
          </div>
        )}
      </Modal>

      <Modal
        open={!!confirm}
        onClose={() => setConfirm(null)}
        title={confirm === 'reset' ? 'Reset demo data?' : 'Delete all sample data?'}
        subtitle="This changes every page of the workspace."
        width="max-w-[420px]"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirm(null)}>Cancel</Button>
            <Button variant={confirm === 'reset' ? 'dark' : 'danger'} onClick={() => { toast(confirm === 'reset' ? 'Demo data reset' : 'Sample data deleted'); setConfirm(null) }}>
              {confirm === 'reset' ? 'Reset data' : 'Delete data'}
            </Button>
          </>
        }
      >
        <p className="text-[13.5px] text-ink-700">This is a frontend demo, so nothing is actually removed — but in the real app this can't be undone.</p>
      </Modal>
    </>
  )
}
