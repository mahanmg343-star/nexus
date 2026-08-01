import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '#features', label: 'قابلیت‌ها' },
  { href: '#portfolio', label: 'نمونه‌کارها' },
  { href: '#stats', label: 'آمار' },
  { href: '#team', label: 'تیم' },
  { href: '#contact', label: 'تماس' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-void/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-display font-bold text-lg focus-ring">
          <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-violet to-ember shrink-0" />
          Nexus<span className="text-violet-soft">3D</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-mono text-xs tracking-wide text-wire">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-mist transition-colors focus-ring">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-block px-5 py-2 rounded-full border border-violet/50 text-sm font-medium hover:bg-violet hover:border-violet transition-colors focus-ring"
        >
          شروع پروژه
        </a>

        <button
          onClick={() => setOpen((o) => !o)}
          className="md:hidden text-mist focus-ring"
          aria-label="باز کردن منو"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-void/95 border-b border-white/5"
          >
            <ul className="flex flex-col gap-1 px-6 py-4 font-mono text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-wire hover:text-mist transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
