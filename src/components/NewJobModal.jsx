import { useMemo, useState } from 'react'
import { CalendarDays, Clock, Search, CalendarPlus, ChevronDown } from 'lucide-react'
import { Modal, Button, Field, inputCls, cx } from './ui'
import { customers, services, crews } from '../data'
import { useApp } from './AppLayout'

function NativeSelect({ value, onChange, options, icon: Icon }) {
  return (
    <div className="relative">
      {Icon && <Icon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-subtle" strokeWidth={1.8} />}
      <select value={value} onChange={(e) => onChange(e.target.value)} className={cx(inputCls, 'appearance-none rounded-2xl pr-9', Icon && 'pl-10')}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-subtle" />
    </div>
  )
}

const times = ['7:00 AM', '7:30 AM', '8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM']
const durations = ['1 hr', '1.5 hrs', '2 hrs', '2.5 hrs', '3 hrs', '3.5 hrs', '4 hrs']

export default function NewJobModal({ open, onClose }) {
  const { toast } = useApp()
  const [customer, setCustomer] = useState('')
  const [service, setService] = useState('Custom job')
  const [price, setPrice] = useState('')
  const [date, setDate] = useState('Sat, Dec 19')
  const [time, setTime] = useState('9:00 AM')
  const [dur, setDur] = useState('2 hrs')
  const [crew, setCrew] = useState('Unassigned')
  const [repeat, setRepeat] = useState('Does not repeat')
  const [notes, setNotes] = useState('')

  const endTime = useMemo(() => {
    const [hm, ap] = time.split(' ')
    let [h, m] = hm.split(':').map(Number)
    if (ap === 'PM' && h !== 12) h += 12
    const mins = h * 60 + m + parseFloat(dur) * 60
    const eh = Math.floor(mins / 60) % 24
    const em = mins % 60
    const ap2 = eh >= 12 ? 'PM' : 'AM'
    return `${((eh + 11) % 12) + 1}:${String(em).padStart(2, '0')} ${ap2}`
  }, [time, dur])

  const pickService = (s) => {
    setService(s)
    const svc = services.find((x) => x.name === s)
    if (svc) {
      setPrice(String(svc.price))
      setDur(svc.duration.replace('h 30m', '.5 hrs').replace(/^(\d)h$/, '$1 hrs').replace('2 hrs', '2 hrs'))
    }
  }

  const create = () => {
    onClose()
    toast(`Job booked for ${customer || 'new customer'} · ${date}, ${time}`)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="New job"
      subtitle="Book a visit, pick a crew and HomeBrew adds the service checklist."
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="dark" onClick={create}>
            <CalendarPlus className="size-4 text-honey-400" /> Create job
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <Field label="Customer">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-subtle" />
            <input list="nj-customers" value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder="Search customers…" className={cx(inputCls, 'rounded-2xl pl-10')} />
            <datalist id="nj-customers">
              {customers.map((c) => (
                <option key={c.name} value={c.name} />
              ))}
            </datalist>
          </div>
        </Field>
        <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr]">
          <Field label="Service" hint="Pick from your price book or leave as a custom job">
            <NativeSelect value={service} onChange={pickService} options={['Custom job', ...services.map((s) => s.name)]} />
          </Field>
          <Field label="Price" hint="Including tax">
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[14px] text-subtle">$</span>
              <input value={price} onChange={(e) => setPrice(e.target.value.replace(/[^\d.]/g, ''))} placeholder="0" className={cx(inputCls, 'rounded-2xl pl-8')} />
            </div>
          </Field>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <Field label="Date">
            <NativeSelect icon={CalendarDays} value={date} onChange={setDate} options={['Sat, Dec 19', 'Sun, Dec 20', 'Mon, Dec 21', 'Tue, Dec 22', 'Wed, Dec 23', 'Thu, Dec 24']} />
          </Field>
          <Field label="Start time">
            <NativeSelect icon={Clock} value={time} onChange={setTime} options={times} />
          </Field>
          <Field label="Duration">
            <NativeSelect value={dur} onChange={setDur} options={durations.includes(dur) ? durations : [dur, ...durations]} />
          </Field>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Crew" hint="Leave unassigned and dispatch later">
            <NativeSelect value={crew} onChange={setCrew} options={['Unassigned', ...Object.values(crews).map((c) => `${c.name} · ${c.lead}`)]} />
          </Field>
          <Field label="Repeat">
            <NativeSelect value={repeat} onChange={setRepeat} options={['Does not repeat', 'Weekly', 'Every 2 weeks', 'Monthly']} />
          </Field>
        </div>
        <Field label="Notes for the crew">
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="Access codes, parking, priorities…" className={cx(inputCls, 'h-auto resize-y rounded-2xl py-3')} />
        </Field>
        <div className="flex flex-wrap items-center gap-2 rounded-xl bg-honey-50 px-3.5 py-2.5 text-[13px] text-ink-700">
          <span className="font-semibold">{date}</span>
          <span className="size-1 rounded-full bg-faint" />
          {time} – {endTime}
          <span className="size-1 rounded-full bg-faint" />
          {crew === 'Unassigned' ? 'No crew yet' : crew.split(' · ')[0]}
          {repeat !== 'Does not repeat' && (
            <>
              <span className="size-1 rounded-full bg-faint" /> {repeat}
            </>
          )}
        </div>
      </div>
    </Modal>
  )
}
