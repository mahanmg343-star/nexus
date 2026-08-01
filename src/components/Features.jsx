import { Box, MousePointerClick, Layers, Lightbulb } from 'lucide-react'
import Reveal from './Reveal'

const features = [
  {
    icon: Box,
    title: 'صحنه‌سازی سه‌بعدی',
    desc: 'مدل‌سازی و نورپردازی صحنه‌های سه‌بعدی با Three.js برای وب، بهینه برای موبایل و دسکتاپ.',
  },
  {
    icon: MousePointerClick,
    title: 'تعامل زنده با ماوس',
    desc: 'اشیاء سه‌بعدی که به حرکت اشاره‌گر واکنش نشان می‌دهند و حس زندگی به رابط کاربری می‌دهند.',
  },
  {
    icon: Layers,
    title: 'پارالاکس چندلایه',
    desc: 'لایه‌های پس‌زمینه، ذرات و اشیاء اصلی هرکدام با سرعت متفاوت نسبت به اسکرول حرکت می‌کنند.',
  },
  {
    icon: Lightbulb,
    title: 'نورپردازی سینمایی',
    desc: 'ترکیب نور محیطی، نقطه‌ای و اسپات برای ایجاد عمق و اتمسفر واقع‌گرایانه.',
  },
]

export default function Features() {
  return (
    <section id="features" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-2 font-mono text-xs text-ember mb-4">
            <span className="ltr-tag tracking-widest">NODE / 01</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl max-w-2xl">
            ابزارهایی که این صحنه را می‌سازند
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.1} type="up">
              <div className="group relative h-full rounded-2xl border border-white/10 bg-panel/60 p-6 hover:border-violet/40 transition-colors overflow-hidden">
                <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-violet/10 blur-2xl group-hover:bg-violet/20 transition-colors" />
                <f.icon className="text-violet-soft mb-5" size={28} strokeWidth={1.6} />
                <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-wire leading-7">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
