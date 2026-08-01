import Reveal from './Reveal'
import Counter from './Counter'

const stats = [
  { to: 120, suffix: '+', label: 'پروژه تحویل‌شده' },
  { to: 98, suffix: '%', label: 'رضایت مشتریان' },
  { to: 60, suffix: 'fps', label: 'میانگین فریم صحنه' },
  { to: 8, suffix: 'سال', label: 'تجربه استودیو' },
]

export default function Stats() {
  return (
    <section id="stats" className="relative py-32 px-6 border-y border-white/5 bg-steel/40">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-2 font-mono text-xs text-ember mb-4">
            <span className="ltr-tag tracking-widest">NODE / 03</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl max-w-2xl mb-14">
            اعداد پشت صحنه
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} type="scale">
              <div className="text-center lg:text-right">
                <div className="font-display font-bold text-4xl sm:text-5xl text-gradient">
                  <Counter to={s.to} suffix={s.suffix} />
                </div>
                <p className="mt-3 text-sm text-wire">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
