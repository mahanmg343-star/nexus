import { useRef } from 'react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'
// import aurora from '../../public/assets/aurora.png'
// import kinetic from '../../public/assets/kinetic.png'
// import orbit from '../../public/assets/orbit.png'
// import glass from '../../public/assets/glass.png'
// import data from '../../public/assets/data.png'
// import brand from '../../public/assets/brand.png'

// عکس محصول را داخل پوشه public/images بگذارید و مسیرش را اینجا وارد کنید،
// مثلاً: image: '/images/aurora-retail.jpg'
// اگر image خالی بماند، همان گرادیان رنگی جایگزین نمایش داده می‌شود.
const projects = [
  { title: 'Aurora Retail', tag: 'تجربه فروشگاهی', hue: 'from-violet/30 to-transparent', image: '../../public/assets/aurora.png'},
  { title: 'Kinetic Dashboard', tag: 'داشبورد داده', hue: 'from-ember/25 to-transparent', image: '../../public/assets/kinetic.png'},
  { title: 'Orbit Launch', tag: 'صفحه محصول', hue: 'from-violet/25 to-transparent', image:'../../public/assets/orbit.png'},
  { title: 'Glass Gallery', tag: 'گالری هنری', hue: 'from-ember/20 to-transparent', image: '../../public/assets/glass.png' },
  { title: 'Pulse Analytics', tag: 'تحلیل داده زنده', hue: 'from-violet/20 to-transparent', image: '../../public/assets/data.png'},
  { title: 'Nova Identity', tag: 'برندینگ دیجیتال', hue: 'from-ember/30 to-transparent', image:'../../public/assets/brand.png' },
]

function TiltCard({ project, index }) {
  const ref = useRef(null)

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(800px) rotateX(${y * -10}deg) rotateY(${x * 10}deg) scale3d(1.02,1.02,1.02)`
  }

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)'
  }

  return (
    <Reveal type="scale" delay={index * 0.08}>
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="group relative aspect-[4/5] rounded-2xl border border-white/10 overflow-hidden cursor-pointer transition-transform duration-300 ease-out will-change-transform"
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-br ${project.hue} bg-panel`} />
        )}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.06),transparent_60%)]" />
        {/* گرادیان تیره پایین کارت برای خوانایی متن روی عکس */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-void via-void/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <span className="font-mono text-[10px] text-wire tracking-widest ltr-tag">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="font-display font-semibold text-xl mt-2">{project.title}</h3>
          <p className="text-sm text-wire mt-1">{project.tag}</p>
        </div>
        <div className="absolute top-5 right-5 w-8 h-8 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-mist text-xs">↗</span>
        </div>
      </div>
    </Reveal>
  )
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-2 font-mono text-xs text-violet-soft mb-4">
            <span className="ltr-tag tracking-widest">NODE / 02</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl max-w-2xl">
            نمونه‌کارهای منتخب
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
          {projects.map((p, i) => (
            <TiltCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
