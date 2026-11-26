import React, { useEffect, useRef } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Terminal,
  Sparkles,
  ShieldCheck,
  Compass,
} from 'lucide-react'
import gsap from 'gsap'

interface HeroLightProps {
  onExploreClick: () => void
  onContactClick: () => void
}

export const HeroLight: React.FC<HeroLightProps> = ({
  onExploreClick,
  onContactClick,
}) => {
  const heroRef = useRef<HTMLDivElement | null>(null)
  const photoCardRef = useRef<HTMLDivElement | null>(null)
  const typewriterRef = useRef<HTMLSpanElement | null>(null)

  // Effet machine à écrire haute précision
  useEffect(() => {
    const el = typewriterRef.current
    if (!el) return
    const text = 'Data Scientist & Machine Learning Engineer'
    let i = 0
    let timer: ReturnType<typeof setTimeout>
    const type = () => {
      if (i <= text.length) {
        el.textContent = text.slice(0, i)
        i++
        timer = setTimeout(type, 45)
      }
    }
    type()
    return () => clearTimeout(timer)
  }, [])

  // Animation 3D Tilt soyeuse sur la photo
  useEffect(() => {
    const card = photoCardRef.current
    if (!card) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      const rotateX = (-y / rect.height) * 14
      const rotateY = (x / rect.width) * 14

      gsap.to(card, {
        rotateX,
        rotateY,
        duration: 0.5,
        ease: 'power2.out',
        transformPerspective: 1200,
      })
    }

    const handleMouseLeave = () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.7,
        ease: 'power2.out',
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    card.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      card.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  // Animation d'entrée cinématographique GSAP
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim-item', {
        y: 40,
        opacity: 0,
        duration: 1.1,
        stagger: 0.1,
        ease: 'power3.out',
      })

      gsap.from(photoCardRef.current, {
        scale: 0.9,
        y: 30,
        opacity: 0,
        duration: 1.3,
        ease: 'power3.out',
        delay: 0.2,
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-[95vh] w-full flex flex-col justify-between pt-28 pb-16 px-6 lg:px-16 overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto">
        
        {/* Colonne Gauche : Titrage Monumental & Vision (7 cols) */}
        <div className="lg:col-span-7 space-y-7">
          
          {/* Badge Statut et Localisation */}
          <div className="hero-anim-item flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-mono-code shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-semibold">Disponible · Stages & Collaborations</span>
            </div>

            <div className="font-mono-code text-xs text-slate-500 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-blue-600" />
              <span>Lomé, Togo · EPL</span>
            </div>
          </div>

          {/* Titre Titanesque en Space Grotesk */}
          <div className="hero-anim-item space-y-2">
            <h1 className="text-5xl sm:text-7xl xl:text-8xl font-black font-display tracking-tight text-slate-900 leading-none">
              SAKPANI<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500">
                Paguiyedou
              </span>
            </h1>
          </div>

          {/* Sous-titre Machine à Écrire */}
          <div className="hero-anim-item font-mono-code text-base sm:text-xl text-blue-700 font-semibold flex items-center gap-2 min-h-[32px]">
            <Terminal className="w-4 h-4 text-blue-600" />
            <span ref={typewriterRef}></span>
            <span className="inline-block w-2.5 h-5 bg-blue-600 animate-pulse" />
          </div>

          {/* Paragraphe de présentation noble et aéré */}
          <p className="hero-anim-item text-slate-600 text-base sm:text-lg max-w-2xl leading-relaxed font-normal">
            Étudiant en 2ᵉ année à l'<strong>École Polytechnique de Lomé (EPL)</strong> en Intelligence Artificielle et Big Data. Je développe des modèles prédictifs rigoureux, analyse des séries temporelles complexes et transforme des données massives en décisions automatisées.
          </p>

          {/* Boutons d'Action Clairs (Style TaskLens) */}
          <div className="hero-anim-item flex flex-wrap items-center gap-4 pt-3">
            <button
              onClick={onContactClick}
              className="px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-display font-bold text-sm tracking-wide shadow-xl shadow-blue-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
            >
              <span>Démarrer un échange</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              onClick={onExploreClick}
              className="px-7 py-4 rounded-2xl glass-light-card text-slate-800 hover:text-blue-600 text-sm font-display font-semibold transition-all flex items-center gap-2"
            >
              <span>Explorer les modèles</span>
              <ArrowDown className="w-4 h-4 text-blue-600" />
            </button>
          </div>
        </div>

        {/* Colonne Droite : Vraie Photo dans un cadre opalescent blanc givré (5 cols) */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div
            ref={photoCardRef}
            className="glass-light-card p-5 sm:p-6 rounded-3xl w-full max-w-md preserve-3d"
          >
            {/* Vraie photo de Sakpani Paguiyedou */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-100 shadow-inner">
              <img
                src="/images/ma_photo.jpeg"
                alt="Portrait de SAKPANI Paguiyedou"
                className="w-full h-full object-cover filter contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

              {/* Étiquette institutionnelle en surimpression */}
              <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-white/90 backdrop-blur-md border border-white/60 shadow-lg text-xs font-mono-code flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-slate-500 uppercase font-medium">Institution</div>
                  <div className="font-bold text-slate-900">Polytechnique Lomé</div>
                </div>
                <span className="text-blue-600 font-bold bg-blue-50 px-2.5 py-1 rounded-lg">
                  L2 IA & Big Data
                </span>
              </div>
            </div>

            {/* Légende télémétrique sous la photo */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-mono-code text-slate-500">
              <span>SPECIALITE: DATA SCIENCE</span>
              <span className="text-emerald-600 font-bold">● ACTIF</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
