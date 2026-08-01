import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const variants = {
  up: { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } },
  down: { hidden: { opacity: 0, y: -40 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: 40 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: -40 }, show: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1 } },
  fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
}

export default function Reveal({ children, type = 'up', delay = 0, duration = 0.7, className = '', once = true }) {
  const [ref, inView] = useInView({ triggerOnce: once, threshold: 0.2 })
  return (
    <motion.div
      ref={ref}
      className={className}
      variants={variants[type]}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
