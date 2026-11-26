import React, { useEffect, useRef } from 'react'

const ORBIT_LANGS = [
  { name: 'Python', slug: 'python', color: '3776AB', bg: '#0b162c' },
  { name: 'Scikit-learn', slug: 'scikitlearn', color: 'F7931E', bg: '#2b1b0b' },
  { name: 'Pandas', slug: 'pandas', color: '150458', bg: '#100b2b' },
  { name: 'NumPy', slug: 'numpy', color: '013243', bg: '#081c24' },
  { name: 'C', slug: 'c', color: '00599C', bg: '#07182c' },
  { name: 'FastAPI', slug: 'fastapi', color: '009688', bg: '#082420' },
]

export const PhotoOrbit: React.FC = () => {
  const stageRef = useRef<HTMLDivElement | null>(null)
  const iconsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let t = 0
    let animId: number

    const positionIcons = () => {
      const w = stage.clientWidth
      const h = stage.clientHeight
      const radiusX = w / 2 + 16
      const radiusY = h / 2 + 16
      const cx = w / 2
      const cy = h / 2

      ORBIT_LANGS.forEach((_, i) => {
        const el = iconsRef.current[i]
        if (!el) return
        const initialAngle = (i / ORBIT_LANGS.length) * Math.PI * 2
        const angle = initialAngle + t
        const x = cx + radiusX * Math.cos(angle)
        const y = cy + radiusY * Math.sin(angle) * 0.55

        el.style.left = `${x}px`
        el.style.top = `${y}px`
      })
    }

    const loop = () => {
      t += 0.005
      positionIcons()
      if (!reduceMotion) {
        animId = requestAnimationFrame(loop)
      }
    }

    positionIcons()
    if (!reduceMotion) {
      animId = requestAnimationFrame(loop)
    }

    const handleResize = () => positionIcons()
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <div ref={stageRef} className="relative w-72 h-72 sm:w-80 sm:h-80 mx-auto flex items-center justify-center">
      {/* Anneaux de radar vectoriels */}
      <div className="absolute inset-2 rounded-full border border-dashed border-cyan-500/20 pointer-events-none" />
      <div className="absolute inset-8 rounded-full border border-slate-800 pointer-events-none" />
      <div className="absolute inset-0 rounded-full border border-slate-800/60 pointer-events-none" />

      {/* Cadre de photo portrait */}
      <div className="relative z-10 w-44 h-44 sm:w-52 sm:h-52 rounded-3xl overflow-hidden p-1.5 bento-card">
        <img
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80"
          alt="Portrait de SAKPANI Paguiyedou"
          className="w-full h-full object-cover rounded-2xl filter contrast-105"
        />
        {/* Badge d'école en coin */}
        <div className="absolute bottom-3 left-3 right-3 text-center py-1 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-[10px] font-mono-code text-cyan-300 font-semibold">
          EPL // PROMOTION IA 2026
        </div>
      </div>

      {/* Puces technologiques orbitantes */}
      {ORBIT_LANGS.map((lang, i) => (
        <div
          key={lang.slug}
          ref={(el) => {
            iconsRef.current[i] = el
          }}
          className="absolute z-20 -translate-x-1/2 -translate-y-1/2 p-2 rounded-xl border border-slate-700/80 shadow-xl transition-transform duration-200 hover:scale-125 backdrop-blur-md"
          style={{ backgroundColor: lang.bg }}
          title={lang.name}
        >
          <img
            src={`https://cdn.simpleicons.org/${lang.slug}/${lang.color}`}
            alt={lang.name}
            className="w-4 h-4 object-contain"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />
        </div>
      ))}
    </div>
  )
}
