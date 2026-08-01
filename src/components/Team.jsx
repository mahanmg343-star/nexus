import Reveal from './Reveal'

const team = [
  { name: 'آرمان کیانی', role: 'کارگردان خلاق', bio: '۱۰ سال تجربه در طراحی تجربه‌های بصری برای برندهای فناوری.' },
  { name: 'سارا مرادی', role: 'توسعه‌دهنده سه‌بعدی', bio: 'متخصص Three.js و بهینه‌سازی رندر برای وب.' },
  { name: 'پویا احمدی', role: 'طراح تعامل', bio: 'ساخت میکرو-تعامل‌هایی که رابط را زنده می‌کنند.' },
  { name: 'نگار حسینی', role: 'مدیر پروژه', bio: 'هماهنگی تیم برای تحویل به‌موقع و بی‌نقص.' },
]

function FlipCard({ member }) {
  return (
    <Reveal type="scale">
      <div className="group [perspective:1200px] h-64">
        <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
          {/* Front */}
          <div className="absolute inset-0 rounded-2xl border border-white/10 bg-panel/60 flex flex-col items-center justify-center gap-3 [backface-visibility:hidden]">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet to-ember flex items-center justify-center font-display font-bold text-void text-lg">
              {member.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <h3 className="font-display font-semibold">{member.name}</h3>
            <p className="text-xs text-wire">{member.role}</p>
          </div>
          {/* Back */}
          <div className="absolute inset-0 rounded-2xl border border-violet/40 bg-steel p-6 flex items-center justify-center text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <p className="text-sm text-mist/80 leading-7">{member.bio}</p>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function Team() {
  return (
    <section id="team" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-2 font-mono text-xs text-violet-soft mb-4">
            <span className="ltr-tag tracking-widest">NODE / 04</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl max-w-2xl">تیم پشت Nexus 3D</h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {team.map((m) => (
            <FlipCard key={m.name} member={m} />
          ))}
        </div>
      </div>
    </section>
  )
}
