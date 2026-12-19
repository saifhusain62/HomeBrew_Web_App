import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'

const INTERACTIVE = 'a, button, [role="button"], select, label, summary, [data-cursor]'
const TEXT = 'input:not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]'

// Honey cursor: a small ink dot that tracks the pointer exactly, plus a honey ring that
// trails it on a spring. The ring grows over clickable things, shrinks on press and can
// show a short label from a data-cursor="Label" attribute. Only on mouse/trackpad devices.
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [state, setState] = useState({ hover: false, text: false, down: false, hidden: true, label: '' })

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 520, damping: 38, mass: 0.6 })
  const ry = useSpring(y, { stiffness: 520, damping: 38, mass: 0.6 })

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    const apply = () => setEnabled(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-custom-cursor')

    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setState((s) => (s.hidden ? { ...s, hidden: false } : s))
    }
    const over = (e) => {
      const t = e.target instanceof Element ? e.target : null
      if (!t) return
      const text = !!t.closest(TEXT)
      const el = t.closest(INTERACTIVE)
      const disabled = el?.matches(':disabled, [aria-disabled="true"]')
      const label = t.closest('[data-cursor]')?.getAttribute('data-cursor') || ''
      setState((s) => ({ ...s, text, hover: !!el && !disabled && !text, label }))
    }
    const down = () => setState((s) => ({ ...s, down: true }))
    const up = () => setState((s) => ({ ...s, down: false }))
    const leave = () => setState((s) => ({ ...s, hidden: true }))
    const enter = () => setState((s) => ({ ...s, hidden: false }))

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.documentElement.addEventListener('pointerleave', leave)
    document.documentElement.addEventListener('pointerenter', enter)
    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('pointerleave', leave)
      document.documentElement.removeEventListener('pointerenter', enter)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  const { hover, text, down, hidden, label } = state
  const ringSize = label ? 64 : hover ? 46 : 32
  const show = !hidden && !text

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999]">
      <motion.div
        className="absolute left-0 top-0 flex items-center justify-center rounded-full border-[1.5px] border-solid"
        style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: show ? 1 : 0,
          scale: down ? 0.82 : 1,
          backgroundColor: label ? 'rgba(32,32,31,0.92)' : hover ? 'rgba(245,190,56,0.22)' : 'rgba(245,190,56,0)',
          borderColor: label ? 'rgba(32,32,31,0)' : hover ? 'rgba(226,162,26,0.9)' : 'rgba(226,162,26,0.55)',
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
        initial={false}
      >
        <AnimatePresence>
          {label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="text-[11px] font-semibold text-honey-400"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
      <motion.div
        className="absolute left-0 top-0 rounded-full bg-ink"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: hover || label ? 6 : 7, height: hover || label ? 6 : 7, opacity: show && !label ? 1 : 0, backgroundColor: hover ? '#e2a21a' : '#20201f' }}
        transition={{ duration: 0.15 }}
        initial={false}
      />
    </div>
  )
}
