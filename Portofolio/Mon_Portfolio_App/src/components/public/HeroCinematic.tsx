import React, { useEffect, useRef } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Terminal,
  Activity,
  Compass,
  Zap,
} from 'lucide-react'
import gsap from 'gsap'

interface HeroCinematicProps {
  onExploreClick: () => void
  onContactClick: () => void
}

export const HeroCinematic: React.FC<HeroCinematicProps> = ({
  onExploreClick,
  onContactClick,
}) => {
  const heroRef = useRef<HTMLDivElement | null>(null)
  const hudCardRef = useRef<HTMLDivElement | null>(null)
  const titleRef = useRef<HTMLHeadingElement | null>(null)
  const typewriterRef = useRef<HTMLSpanElement | null>(null)

  // Effet machine à écrire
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

  // Animation 3D Tilt interactive sur la carte Cockpit HUD
  useEffect(() => {
    const card = hudCardRef.current
    if (!card) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      const rotateX = (-y / rect.height) * 18
      const rotateY = (x / rect.width) * 18

      gsap.to(card, {
        rotateX,
        rotateY,
        duration: 0.5,
        ease: 'power2.out',
        transformPerspective: 1000,
      })
    }

    const handleMouseLeave = () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.8,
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

  // Animation d'entrée cinématique GSAP
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim-item', {
        y: 60,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: 'power3.out',
      })

      gsap.from(hudCardRef.current, {
        scale: 0.85,
        rotateY: -20,
        opacity: 0,
        duration: 1.4,
        ease: 'power3.out',
        delay: 0.3,
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-12 overflow-hidden px-6 lg:px-14"
    >
      {/* Zone Supérieure : Composition Grand Angle de Bord à Bord */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto">
        
        {/* Colonne Gauche : Titrage Monumental & Vision (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Badge Système Live & Coordonnées */}
          <div className="hero-anim-item flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-400/40 text-cyan-300 text-xs font-mono-code tracking-wider shadow-lg shadow-cyan-500/10">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>SYSTÈME EN LIGNE // UTC+0</span>
            </div>

            <div className="font-mono-code text-[11px] text-slate-400 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-cyan-400" />
              <span>LOMÉ, TOGO [06°07′N, 01°13′E]</span>
            </div>
          </div>

          {/* Titre Titanesque façon SpaceX / Valkyrie */}
          <div className="hero-anim-item space-y-2">
            <h1
              ref={titleRef}
              className="text-5xl sm:text-7xl xl:text-8xl font-black font-display tracking-tight text-white leading-none uppercase"
            >
              SAKPANI<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400">
                PAGUIYEDOU
              </span>
            </h1>
          </div>

          {/* Sous-titre Machine à Écrire & Spécialité */}
          <div className="hero-anim-item font-mono-code text-base sm:text-xl text-cyan-300/90 flex items-center gap-2 min-h-[32px]">
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span ref={typewriterRef}></span>
            <span className="inline-block w-2.5 h-5 bg-cyan-400 animate-pulse" />
          </div>

          {/* Accroche d'Ingénierie & Métaphore */}
          <p className="hero-anim-item text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed font-light">
            Étudiant en 2ᵉ année à l'<strong className="text-white font-semibold">École Polytechnique de Lomé (EPL)</strong>, filière Intelligence Artificielle & Big Data. Je forge des architectures prédictives, conçois des algorithmes de Machine Learning de pointe et transforme des flux de données massifs en solutions tangibles.
          </p>

          {/* Boutons d'Action Principaux */}
          <div className="hero-anim-item flex flex-wrap items-center gap-4 pt-4">
            <button
              onClick={onContactClick}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-display font-bold text-sm tracking-wider uppercase shadow-xl shadow-cyan-500/25 transition-all transform hover:-translate-y-1 active:translate-y-0 flex items-center gap-2"
            >
              <span>Me contacter</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              onClick={onExploreClick}
              className="px-6 py-4 rounded-xl hud-frame text-slate-200 hover:text-cyan-300 text-sm font-display font-medium transition-all flex items-center gap-2"
            >
              <span>Explorer les modèles</span>
              <ArrowDown className="w-4 h-4 text-cyan-400" />
            </button>
          </div>
        </div>

        {/* Colonne Droite : Cadre Cockpit HUD avec VOTRE VRAIE PHOTO (5 cols) */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div
            ref={hudCardRef}
            className="hud-frame p-4 sm:p-5 w-full max-w-md preserve-3d"
          >
            {/* Coins décoratifs de ciblage HUD */}
            <div className="hud-corner-tl" />
            <div className="hud-corner-br" />

            {/* En-tête du Cockpit */}
            <div className="flex items-center justify-between pb-3 border-b border-cyan-500/20 text-[10px] font-mono-code text-cyan-400">
              <span className="flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                PILOTE D'INFÉRENCE IA
              </span>
              <span>ID: SP-EPL-2026</span>
            </div>

            {/* Cadre de la photo réelle de l'utilisateur avec scanner laser */}
            <div className="relative mt-3 rounded-2xl overflow-hidden aspect-[4/5] bg-slate-950 border border-cyan-500/30 group">
              {/* VRAIE PHOTO DE L'UTILISATEUR */}
              <img
                src="/images/ma_photo.jpeg"
                alt="Portrait de SAKPANI Paguiyedou"
                className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-700"
              />

              {/* Ligne de balayage scanner laser cyan */}
              <div className="absolute inset-x-0 h-[2px] bg-cyan-400 shadow-[0_0_15px_#22d3ee] animate-[scan_3.5s_ease-in-out_infinite]" />

              {/* Gradient d'ambiance bas de carte */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#05060a] via-transparent to-transparent opacity-70" />

              {/* Badge d'école en surimpression */}
              <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-cyan-500/30 text-xs font-mono-code flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase">Formation</div>
                  <div className="font-bold text-white">Polytechnique Lomé</div>
                </div>
                <span className="text-cyan-400 font-bold">L2 IA & Big Data</span>
              </div>
            </div>

            {/* Données télémétriques au pied du HUD */}
            <div className="mt-3 pt-3 border-t border-cyan-500/20 grid grid-cols-2 gap-2 text-[10px] font-mono-code text-slate-400">
              <div>
                <span className="text-slate-500">DISPONIBILITÉ :</span>
                <div className="text-emerald-400 font-semibold">STAGE // ACTIF</div>
              </div>
              <div className="text-right">
                <span className="text-slate-500">SPECIALISATION :</span>
                <div className="text-cyan-300 font-semibold">DATA & ML</div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Ruban Ticker Cinétique Défilant Incliné (Style Shivam) */}
      <div className="w-full mt-12 py-3 bg-gradient-to-r from-blue-900/60 via-purple-900/60 to-cyan-900/60 border-y border-cyan-500/30 kinetic-ticker overflow-hidden backdrop-blur-md">
        <div className="flex items-center gap-8 whitespace-nowrap animate-[marquee_25s_linear_infinite] text-xs font-mono-code font-bold tracking-widest text-cyan-200 uppercase">
          <span>• MACHINE LEARNING APPLIQUÉ</span>
          <span>• TIME SERIES & SÉRIES TEMPORELLES</span>
          <span>• HACKATHON AI FOR4YOUTH FINALIST</span>
          <span>• SCIKIT-LEARN & PANDAS</span>
          <span>• ARCHITECTURE BIG DATA</span>
          <span>• FASTAPI & INFERENCE DOCKER</span>
          <span>• ÉCOLE POLYTECHNIQUE DE LOMÉ</span>
          <span>• MACHINE LEARNING APPLIQUÉ</span>
          <span>• TIME SERIES & SÉRIES TEMPORELLES</span>
        </div>
      </div>
    </section>
  )
}
