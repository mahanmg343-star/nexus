export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-display font-bold">
          <span className="w-2 h-2 rounded-full bg-gradient-to-br from-violet to-ember" />
          Nexus<span className="text-violet-soft">3D</span>
        </div>
        <p className="text-xs text-wire font-mono ltr-tag">© {new Date().getFullYear()} Nexus 3D Studio</p>
      </div>
    </footer>
  )
}
