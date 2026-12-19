import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, animate, useInView } from 'framer-motion'
import { ChevronDown, Check, X, Triangle } from 'lucide-react'
import { initials as toInitials, toneFor } from '../data'

export const cx = (...c) => c.filter(Boolean).join(' ')
export const money = (n, d = 0) =>
  '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })

export const ease = [0.22, 1, 0.36, 1]
export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease, delay },
})

/* --------------------------------- Brand --------------------------------- */
export function LogoMark({ size = 40 }) {
  // HomeBrew mark: a house with a honey drop inside and a little chimney
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className="shrink-0" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#F5BE38" />
      <path d="M11 30.5 L32 13 L53 30.5 V47.5 Q53 52 48.5 52 H15.5 Q11 52 11 47.5 Z" fill="#20201F" />
      <path d="M32 26.5 C32 26.5 23.5 35.5 23.5 41 A8.5 8.5 0 0 0 40.5 41 C40.5 35.5 32 26.5 32 26.5 Z" fill="#F5BE38" />
      <circle cx="28.6" cy="41.6" r="2.1" fill="#FFF8E6" opacity="0.85" />
      <path d="M41 18.5 V13.5 Q41 12 42.5 12 H45.5 Q47 12 47 13.5 V23.5" fill="#20201F" />
    </svg>
  )
}

export function Logo({ size = 40 }) {
  return (
    <span className="group flex items-center gap-2.5">
      <span className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
        <LogoMark size={size} />
      </span>
      <span className="font-display text-[22px] font-semibold tracking-tight text-ink">
        Home<span className="text-honey-600">Brew</span>
      </span>
    </span>
  )
}

/* --------------------------------- Cards --------------------------------- */
export function Card({ className, children, delay = 0, hover = false, as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M
      {...fadeUp(delay)}
      className={cx(
        'rounded-card bg-white shadow-card',
        hover && 'transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-pop',
        className,
      )}
      {...rest}
    >
      {children}
    </M>
  )
}

export function HoneyPanel({ className, children, delay = 0.05 }) {
  return (
    <motion.aside {...fadeUp(delay)} className={cx('honey-panel relative overflow-hidden rounded-panel', className)}>
      <div className="hex-pattern pointer-events-none absolute right-0 top-0 h-56 w-72" />
      <div className="relative">{children}</div>
    </motion.aside>
  )
}

export function CardHeader({ title, subtitle, action, className }) {
  return (
    <div className={cx('flex items-start justify-between gap-4', className)}>
      <div>
        <h2 className="font-display text-[19px] font-semibold text-ink">{title}</h2>
        {subtitle && <p className="mt-0.5 text-[13px] text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

/* ----------------------------- Small atoms ------------------------------ */
const bubbleTones = {
  honey: 'bg-honey-100 text-honey-800',
  blue: 'bg-info-soft text-info',
  green: 'bg-success-soft text-success-ink',
  red: 'bg-danger-soft text-danger-ink',
  violet: 'bg-violet-100 text-violet-700',
  gray: 'bg-fill text-ink-700',
}
export function IconBubble({ icon: Icon, tone = 'honey', size = 'md', className }) {
  const s = size === 'sm' ? 'size-7 rounded-lg' : size === 'lg' ? 'size-10 rounded-xl' : 'size-8 rounded-[10px]'
  return (
    <span className={cx('grid shrink-0 place-items-center', s, bubbleTones[tone], className)}>
      <Icon className={size === 'lg' ? 'size-[18px]' : 'size-4'} strokeWidth={1.8} />
    </span>
  )
}

export function Delta({ value, up = true, good }) {
  const positive = good ?? up
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[12px] font-semibold tabular',
        positive ? 'bg-success-soft text-success-ink' : 'bg-danger-soft text-danger-ink',
      )}
    >
      <Triangle className={cx('size-2 fill-current', !up && 'rotate-180')} strokeWidth={0} />
      {value}
    </span>
  )
}

const statusStyles = {
  Completed: 'bg-success-soft text-success-ink',
  Paid: 'bg-success-soft text-success-ink',
  Approved: 'bg-success-soft text-success-ink',
  Available: 'bg-success-soft text-success-ink',
  'In progress': 'bg-honey-100 text-honey-800',
  'On job': 'bg-honey-100 text-honey-800',
  Commercial: 'bg-honey-100 text-honey-800',
  'En route': 'bg-info-soft text-info',
  Sent: 'bg-info-soft text-info',
  Residential: 'bg-info-soft text-info',
  Scheduled: 'bg-fill text-subtle',
  Draft: 'bg-fill text-subtle',
  'On leave': 'bg-fill text-subtle',
  Cancelled: 'bg-fill text-subtle',
  Unassigned: 'bg-danger-soft text-danger-ink',
  Overdue: 'bg-danger-soft text-danger-ink',
  Declined: 'bg-danger-soft text-danger-ink',
  Recurring: 'bg-honey-100 text-honey-800',
}
const dotStyles = {
  Completed: 'bg-success', Paid: 'bg-success', Approved: 'bg-success', Available: 'bg-success',
  'In progress': 'bg-honey-500', 'On job': 'bg-honey-500', Commercial: 'bg-honey-500',
  'En route': 'bg-info', Sent: 'bg-info', Residential: 'bg-info',
  Unassigned: 'bg-danger', Overdue: 'bg-danger', Declined: 'bg-danger',
}
export function Badge({ status, children, dot = true, className }) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-[3px] text-[12px] font-medium',
        statusStyles[status] || 'bg-fill text-subtle',
        className,
      )}
    >
      {dot && <span className={cx('size-1.5 rounded-full', dotStyles[status] || 'bg-faint')} />}
      {children || status}
    </span>
  )
}

export function Avatar({ name, initials, size = 28, className, ring = true }) {
  const text = initials || toInitials(name)
  return (
    <span
      className={cx('inline-grid shrink-0 place-items-center rounded-full font-semibold text-ink-700', ring && 'ring-2 ring-white', className)}
      style={{ width: size, height: size, background: toneFor(text), fontSize: size * 0.36 }}
    >
      {text}
    </span>
  )
}

export function AvatarStack({ list = [], max = 2, size = 26 }) {
  const shown = list.slice(0, max)
  const extra = list.length - shown.length
  return (
    <span className="flex items-center -space-x-1.5">
      {shown.map((i) => (
        <Avatar key={i} initials={i} size={size} />
      ))}
      {extra > 0 && (
        <span
          className="inline-grid place-items-center rounded-full bg-fill text-[11px] font-semibold text-subtle ring-2 ring-white"
          style={{ width: size, height: size }}
        >
          +{extra}
        </span>
      )}
    </span>
  )
}

/* --------------------------------- Buttons -------------------------------- */
const btnVariants = {
  dark: 'bg-ink text-white hover:bg-ink-700',
  honey: 'bg-honey-500 text-ink hover:bg-honey-400',
  outline: 'border border-line bg-white text-ink hover:bg-fill',
  ghost: 'text-ink hover:bg-fill',
  soft: 'bg-fill text-ink hover:bg-line-soft',
  danger: 'bg-danger text-white hover:bg-danger-ink',
}
const btnSizes = {
  sm: 'h-8 px-3 text-[13px] gap-1.5',
  md: 'h-10 px-4 text-[14px] gap-2',
  lg: 'h-12 px-5 text-[15px] gap-2',
  icon: 'size-10 justify-center',
  iconSm: 'size-8 justify-center',
}
export function Button({ variant = 'outline', size = 'md', className, children, ...rest }) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={cx(
        'inline-flex shrink-0 items-center whitespace-nowrap rounded-full font-medium transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50',
        btnVariants[variant],
        btnSizes[size],
        className,
      )}
      {...rest}
    >
      {children}
    </motion.button>
  )
}

/* ------------------------------ Segmented tabs ----------------------------- */
export function SegmentedTabs({ tabs, value, onChange, id, className }) {
  return (
    <div className={cx('flex rounded-full bg-fill p-1', className)}>
      {tabs.map((t) => {
        const active = t.key === value
        return (
          <button
            key={t.key}
            onClick={() => onChange(t.key)}
            className={cx(
              'relative flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-[13px] transition-colors',
              active ? 'text-ink' : 'text-subtle hover:text-ink',
            )}
          >
            {active && (
              <motion.span
                layoutId={`seg-${id}`}
                className="absolute inset-0 rounded-full bg-white shadow-card"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative flex items-center gap-2">
              {t.icon && <t.icon className="size-4" strokeWidth={1.8} />}
              <span className={active ? 'font-medium' : ''}>{t.label}</span>
              {t.count != null && <span className="text-[12px] text-faint">{t.count}</span>}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export function PillToggle({ options, value, onChange, id, className }) {
  return (
    <div className={cx('flex items-center rounded-full border border-line bg-white p-1', className)}>
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={cx('relative rounded-full px-3 py-1.5 text-[13px] transition-colors', value === o ? 'text-white' : 'text-subtle hover:text-ink')}
        >
          {value === o && (
            <motion.span layoutId={`pill-${id}`} className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
          )}
          <span className="relative font-medium">{o}</span>
        </button>
      ))}
    </div>
  )
}

/* -------------------------------- Dropdown -------------------------------- */
export function useOutside(ref, cb, active = true) {
  useEffect(() => {
    if (!active) return
    const h = (e) => ref.current && !ref.current.contains(e.target) && cb()
    const k = (e) => e.key === 'Escape' && cb()
    document.addEventListener('mousedown', h)
    document.addEventListener('keydown', k)
    return () => {
      document.removeEventListener('mousedown', h)
      document.removeEventListener('keydown', k)
    }
  }, [ref, cb, active])
}

export function Popover({ open, onClose, trigger, children, align = 'right', className }) {
  const ref = useRef(null)
  useOutside(ref, onClose, open)
  return (
    <div ref={ref} className="relative">
      {trigger}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease }}
            className={cx(
              'absolute top-[calc(100%+8px)] z-50 origin-top rounded-2xl border border-line-soft bg-white p-1.5 shadow-pop',
              align === 'right' ? 'right-0' : 'left-0',
              className,
            )}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Select({ value, options, onChange, className, icon: Icon, align = 'right', variant = 'outline' }) {
  const [open, setOpen] = useState(false)
  return (
    <Popover
      open={open}
      onClose={() => setOpen(false)}
      align={align}
      className="min-w-44"
      trigger={
        <Button variant={variant} size="sm" className={cx('h-9 px-3.5', className)} onClick={() => setOpen((o) => !o)}>
          {Icon && <Icon className="size-4" strokeWidth={1.8} />}
          {value}
          <ChevronDown className={cx('size-4 text-subtle transition-transform', open && 'rotate-180')} />
        </Button>
      }
    >
      {options.map((o) => (
        <button
          key={o}
          onClick={() => {
            onChange?.(o)
            setOpen(false)
          }}
          className="flex w-full items-center justify-between gap-6 rounded-xl px-3 py-2 text-left text-[13px] text-ink hover:bg-fill"
        >
          {o}
          {o === value && <Check className="size-4 text-honey-600" />}
        </button>
      ))}
    </Popover>
  )
}

/* ------------------------------ Honey meter ------------------------------ */
const hexPath = 'M10 0.8 L18.2 5.4 Q19 5.9 19 6.8 V15.2 Q19 16.1 18.2 16.6 L10 21.2 Q9.2 21.6 8.4 21.2 L0.8 16.6 Q0 16.1 0 15.2 V6.8 Q0 5.9 0.8 5.4 L8.4 0.8 Q9.2 0.4 10 0.8 Z'
const hexColors = ['#f8d24a', '#f7c840', '#f5be38', '#f3b232', '#f1a52c', '#ef9a2a', '#ec8f2a', '#ea862c']
export function HexMeter({ value = 0.6, perRow = 10, rows = 2, size = 22, className, faded = 'rgba(255,255,255,0.7)' }) {
  const total = perRow * rows
  const filled = Math.round(value * total)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <div ref={ref} className={cx('flex flex-col', className)} style={{ gap: 0 }}>
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="flex" style={{ marginLeft: r % 2 ? size * 0.5 : 0, marginTop: r ? -size * 0.22 : 0, gap: 2 }}>
          {Array.from({ length: perRow }).map((_, c) => {
            const idx = c * rows + r
            const on = idx < filled
            const filledCols = Math.max(1, Math.ceil(filled / rows))
            const color = hexColors[Math.min(hexColors.length - 1, Math.floor((c / filledCols) * hexColors.length))]
            return (
              <motion.svg
                key={c}
                width={size}
                height={size * 1.1}
                viewBox="0 0 19 22"
                initial={{ scale: 0.4, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{ delay: 0.15 + idx * 0.03, type: 'spring', stiffness: 380, damping: 18 }}
              >
                <path d={hexPath} fill={on ? color : faded} stroke={on ? 'none' : 'rgba(32,32,31,0.06)'} strokeWidth="0.6" />
              </motion.svg>
            )
          })}
        </div>
      ))}
    </div>
  )
}

/* --------------------------------- Bars ---------------------------------- */
export function Progress({ value, className, gradient = 'linear-gradient(90deg,#f8d24a,#f5be38)', height = 4, delay = 0.2 }) {
  return (
    <div className={cx('overflow-hidden rounded-full bg-line-soft', className)} style={{ height }}>
      <motion.div
        className="h-full rounded-full"
        style={{ background: gradient }}
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(100, value)}%` }}
        transition={{ duration: 1, ease, delay }}
      />
    </div>
  )
}

export function CountUp({ value, format = (v) => Math.round(v).toLocaleString('en-US'), duration = 1.1, className }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView || !ref.current) return
    const ctrl = animate(0, value, {
      duration,
      ease,
      onUpdate: (v) => ref.current && (ref.current.textContent = format(v)),
    })
    return () => ctrl.stop()
  }, [inView, value]) // eslint-disable-line
  return (
    <span ref={ref} className={className}>
      {format(0)}
    </span>
  )
}

/* --------------------------------- Modal --------------------------------- */
export function Modal({ open, onClose, title, subtitle, children, footer, width = 'max-w-[610px]' }) {
  useEffect(() => {
    if (!open) return
    const k = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [open, onClose])
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[80] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-ink/25 backdrop-blur-[2px]" onClick={onClose} />
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease }}
            className={cx('relative flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-[26px] bg-white shadow-pop', width)}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line-soft px-5 pb-3 pt-5">
              <div>
                <h3 className="font-display text-[19px] font-semibold">{title}</h3>
                {subtitle && <p className="mt-0.5 text-[13px] text-muted">{subtitle}</p>}
              </div>
              <Button variant="outline" size="iconSm" onClick={onClose} aria-label="Close">
                <X className="size-4" />
              </Button>
            </div>
            <div className="overflow-y-auto px-5 py-4">{children}</div>
            {footer && <div className="flex justify-end gap-2 border-t border-line-soft px-5 py-3.5">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ------------------------------ Form fields ------------------------------ */
export function Field({ label, hint, children, className }) {
  return (
    <label className={cx('block', className)}>
      <span className="mb-1.5 block text-[13px] font-medium text-ink-700">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-[12px] text-muted">{hint}</span>}
    </label>
  )
}
export const inputCls =
  'h-11 w-full rounded-full border border-line bg-white px-4 text-[14px] text-ink outline-none transition placeholder:text-faint focus:border-honey-400 focus:ring-4 focus:ring-honey-100 disabled:bg-fill disabled:text-muted'

export function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange?.(!checked)}
      className={cx('relative h-[22px] w-10 rounded-full transition-colors', checked ? 'bg-honey-500' : 'bg-line')}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 600, damping: 32 }}
        className={cx('absolute top-[3px] size-4 rounded-full bg-white shadow', checked ? 'right-[3px]' : 'left-[3px]')}
      />
    </button>
  )
}

/* ------------------------------ Page header ------------------------------ */
export function PageHeader({ title, meta = [], actions }) {
  return (
    <motion.div {...fadeUp(0)} className="mb-5 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-[30px] font-semibold leading-tight text-ink">{title}</h1>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 text-[13px] text-subtle">
          {meta.map((m, i) => (
            <span key={i} className="flex items-center gap-2">
              {i > 0 && <span className="size-1 rounded-full bg-faint" />}
              {m}
            </span>
          ))}
        </p>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </motion.div>
  )
}

export function StatCard({ icon, tone, label, value, delta, up, good, foot, delay, children }) {
  return (
    <Card hover delay={delay} className="flex flex-col gap-3 p-5">
      <div className="flex items-center gap-2.5">
        <IconBubble icon={icon} tone={tone} size="sm" />
        <span className="text-[14px] font-medium text-ink-700">{label}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="font-display text-[30px] font-semibold leading-none tabular">{value}</span>
        {delta && <Delta value={delta} up={up} good={good} />}
      </div>
      {foot && <p className="-mt-1 text-[12.5px] text-muted">{foot}</p>}
      {children}
    </Card>
  )
}

export function Empty({ text }) {
  return <div className="grid h-40 place-items-center text-[13px] text-muted">{text}</div>
}
