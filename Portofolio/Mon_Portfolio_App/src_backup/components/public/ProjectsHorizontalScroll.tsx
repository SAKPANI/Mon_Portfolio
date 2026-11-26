import React, { useEffect, useRef, useState } from 'react'
import {
  ExternalLink,
  Github,
  ArrowRight,
  FolderGit2,
  Layers,
  Sparkles,
} from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Project } from '../../types/database'
import { supabase, isSupabaseConfigured } from '../../lib/supabase'
import { INITIAL_PROJECTS } from '../../data/initialData'
import { trackEvent } from '../../lib/analytics'

gsap.registerPlugin(ScrollTrigger)

export const ProjectsHorizontalScroll: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS)

  // Chargement des projets depuis Supabase
  useEffect(() => {
    async function fetchProjects() {
      if (!isSupabaseConfigured) return
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .eq('is_active', true)
          .order('display_order', { ascending: true })

        if (!error && data && data.length > 0) {
          setProjects(data as Project[])
        }
      } catch (err) {
        console.debug('Utilisation des projets initiaux:', err)
      }
    }
    fetchProjects()
  }, [])

  // Animation de défilement horizontal synchronisé avec le scroll vertical (GSAP Pin)
  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 120)

    const tween = gsap.to(track, {
      x: getScrollAmount,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 1,
        start: 'top top',
        end: () => `+=${track.scrollWidth - window.innerWidth}`,
        invalidateOnRefresh: true,
      },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [projects])

  const handleGithubClick = (p: Project) => {
    trackEvent('github_click', p.id, { title: p.title, url: p.github_url })
  }

  const handleDemoClick = (p: Project) => {
    trackEvent('demo_click', p.id, { title: p.title, url: p.demo_url })
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative min-h-screen w-full bg-[#05060a] overflow-hidden flex flex-col justify-center py-16"
    >
      {/* En-tête fixe en haut de la section épinglée */}
      <div className="w-full px-6 lg:px-14 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-400/30 text-cyan-300 text-xs font-mono-code mb-2">
            <FolderGit2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>SECTION // 03 — SLIDES HORIZONTAUX 3D</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black font-display text-white uppercase tracking-tight">
            Études de Cas & Modèles IA
          </h2>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs font-mono-code text-slate-400 bg-slate-900/80 px-4 py-2 rounded-xl border border-slate-800">
          <span>Scrollez pour explorer</span>
          <ArrowRight className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
        </div>
      </div>

      {/* Rail de défilement horizontal (Largeur dynamique) */}
      <div
        ref={trackRef}
        className="flex items-center gap-8 px-6 lg:px-14 w-max will-change-transform z-10"
      >
        {projects.map((project, index) => (
          <div
            key={project.id}
            className="hud-frame w-[88vw] sm:w-[75vw] lg:w-[68vw] xl:w-[60vw] max-w-5xl rounded-3xl p-6 sm:p-10 shrink-0 flex flex-col lg:flex-row gap-8 items-center preserve-3d group"
          >
            {/* Coins décoratifs */}
            <div className="hud-corner-tl" />
            <div className="hud-corner-br" />

            {/* Moitié Gauche : Image large en relief avec zoom cinématique */}
            <div className="w-full lg:w-1/2 aspect-[16/10] rounded-2xl overflow-hidden relative bg-slate-950 border border-cyan-500/20 shrink-0">
              {project.image_url && (
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#05060a] via-transparent to-transparent opacity-80" />

              <div className="absolute top-3 left-3">
                <span className="text-[10px] font-mono-code font-bold px-3 py-1 rounded-full bg-slate-950/80 text-cyan-300 border border-cyan-500/30">
                  CAS 0{index + 1} // 0{projects.length}
                </span>
              </div>
            </div>

            {/* Moitié Droite : Informations, Métriques & Actions */}
            <div className="w-full lg:w-1/2 flex flex-col justify-between space-y-4">
              <div>
                <div className="text-xs font-mono-code text-cyan-400 tracking-wider mb-1">
                  {project.tag}
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold font-display text-white group-hover:text-cyan-300 transition-colors leading-tight mb-3">
                  {project.title}
                </h3>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Spécifications sous forme de télémétrie */}
                {project.specs && Object.keys(project.specs).length > 0 && (
                  <div className="grid grid-cols-2 gap-2 p-3 rounded-2xl bg-slate-950/70 border border-cyan-500/20 text-xs font-mono-code mb-4">
                    {Object.entries(project.specs).map(([k, v]) => (
                      <div key={k} className="flex flex-col">
                        <span className="text-slate-500 text-[10px] uppercase">{k}</span>
                        <span className="text-slate-200 font-semibold truncate">{v}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Technologies utilisées */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono-code px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700 text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Liens GitHub & Démo */}
              <div className="pt-4 border-t border-cyan-500/15 flex items-center gap-3">
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleGithubClick(project)}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-mono-code text-xs transition-colors"
                  >
                    <Github className="w-4 h-4 text-cyan-400" />
                    <span>Code GitHub</span>
                  </a>
                )}
                {project.demo_url && (
                  <a
                    href={project.demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleDemoClick(project)}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-display font-bold text-xs uppercase shadow-md transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Démonstration</span>
                  </a>
                )}
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  )
}
