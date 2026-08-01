import { useEffect, useRef, useState } from 'react'
import { useInView } from 'react-intersection-observer'

export default function Counter({ to = 100, suffix = '', duration = 1.6, decimals = 0 }) {
  const [value, setValue] = useState(0)
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.4 })
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current) return
    started.current = true
    const start = performance.now()
    const animate = (now) => {
      const elapsed = (now - start) / 1000
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(to * eased)
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [inView, to, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {value.toFixed(decimals)}
      {suffix}
    </span>
  )
}
