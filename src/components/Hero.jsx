import { motion } from 'framer-motion'
import { ArrowDown, Sparkles } from 'lucide-react'
import Typewriter from './Typewriter'

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex flex-col justify-center px-6 pt-24">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-2 font-mono text-xs text-violet-soft mb-6"
        >
          <Sparkles size={14} />
          <span className="ltr-tag tracking-widest">NODE / 00 — INTRO</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl leading-[1.15] max-w-3xl"
        >
          فضاهای دیجیتال را{' '}
          <span className="text-gradient">به شکل می‌آوریم</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-6 text-lg sm:text-xl text-wire max-w-xl h-8"
        >
          <Typewriter
            words={['تجربه‌های سه‌بعدی تعاملی', 'رابط‌های کاربری زنده', 'وب‌سایت‌های نمایشی خیره‌کننده']}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.55 }}
          className="mt-6 text-mist/70 max-w-xl leading-8"
        >
          نکساس استودیویی است که داده، حرکت و نور را در یک فضای سه‌بعدی واحد
          کنار هم می‌چیند تا برندها را به شکلی که پیش از این تجربه نشده، روایت کند.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#contact"
            className="group px-7 py-3.5 rounded-full bg-gradient-to-r from-violet to-ember font-medium text-void hover:shadow-[0_0_30px_-5px_rgba(139,92,246,0.6)] transition-shadow focus-ring"
          >
            شروع همکاری
          </a>
          <a
            href="#portfolio"
            className="px-7 py-3.5 rounded-full border border-white/15 text-mist hover:border-white/40 transition-colors focus-ring"
          >
            مشاهده نمونه‌کارها
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#features"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.2, duration: 0.6 }, y: { repeat: Infinity, duration: 1.8 } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-wire flex flex-col items-center gap-2 focus-ring"
        aria-label="اسکرول به پایین"
      >
        <span className="font-mono text-[10px] tracking-widest ltr-tag">SCROLL</span>
        <ArrowDown size={16} />
      </motion.a>
    </section>
  )
}
