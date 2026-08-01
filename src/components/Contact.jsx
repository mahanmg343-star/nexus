import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle2 } from 'lucide-react'
import Reveal from './Reveal'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="max-w-2xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-2 font-mono text-xs text-ember mb-4">
            <span className="ltr-tag tracking-widest">NODE / 05 — CONTACT</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl mb-4">بیایید صحنه بعدی را بسازیم</h2>
          <p className="text-wire mb-12">جزئیات پروژه را برایمان بفرستید؛ ظرف ۴۸ ساعت پاسخ می‌دهیم.</p>
        </Reveal>

        <Reveal type="scale" delay={0.15}>
          <div className="relative rounded-2xl border border-white/10 bg-panel/60 p-8">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center justify-center gap-3 py-10 text-center"
                >
                  <CheckCircle2 className="text-violet-soft" size={40} />
                  <p className="font-display font-semibold text-lg">پیام شما ارسال شد</p>
                  <p className="text-sm text-wire">به‌زودی با شما تماس می‌گیریم.</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid gap-5"
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs text-wire mb-2 font-mono">نام</label>
                      <input
                        required
                        type="text"
                        className="w-full rounded-lg bg-void/60 border border-white/10 px-4 py-3 text-sm focus:border-violet outline-none transition-colors focus-ring"
                        placeholder="نام شما"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-wire mb-2 font-mono">ایمیل</label>
                      <input
                        required
                        type="email"
                        className="w-full rounded-lg bg-void/60 border border-white/10 px-4 py-3 text-sm focus:border-violet outline-none transition-colors focus-ring"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-wire mb-2 font-mono">پیام</label>
                    <textarea
                      required
                      rows={4}
                      className="w-full rounded-lg bg-void/60 border border-white/10 px-4 py-3 text-sm focus:border-violet outline-none transition-colors resize-none focus-ring"
                      placeholder="درباره پروژه‌تان بگویید..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet to-ember text-void font-medium py-3.5 hover:shadow-[0_0_30px_-5px_rgba(139,92,246,0.6)] transition-shadow focus-ring"
                  >
                    ارسال پیام
                    <Send size={16} className="group-hover:translate-x-[-3px] transition-transform" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
