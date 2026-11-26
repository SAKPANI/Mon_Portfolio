import React, { useEffect, useRef, useState } from 'react'
import {
  ExternalLink,
  Github,
  ArrowRight,
  FolderGit2,
  Sparkles,
} from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Project } from '../../types/database'
import { supabase, isSupabaseConfigured } from '../../lib/supabase'
import { INITIAL_PROJECTS } from '../../data/initialData'
import { trackEvent } from '../../lib/analytics'

gsap.registerPlugin(ScrollTrigger)

export const ProjectsLightSlider: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS)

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

  // Défilement horizontal fluide couplé au scroll vertical
  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 140)

    const tween = gsap.to(track, {
      x: getScrollAmount,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 1,
        start: 'top top',
        end: () => `+=${track.scrollWidth - window.innerWidth + 200}`,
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
      className="relative min-h-screen w-full bg-[#F6F9FD] overflow-hidden flex flex-col justify-center py-20"
    >
      {/* En-tête fixe en haut du slide épinglé */}
      <div className="w-full px-6 lg:px-16 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 z-10 max-w-7xl mx-auto">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono-code mb-3">
            <FolderGit2 className="w-3.5 h-3.5 text-blue-600" />
            <span>03. SLIDES HORIZONTAUX IMMERSIFS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black font-display text-slate-900 tracking-tight">
            Modèles & Études de Cas Réalisées
          </h2>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs font-mono-code text-slate-500 bg-white px-4 py-2 rounded-xl border border-slate-200/80 shadow-sm">
          <span>Défilez vers le bas pour parcourir les slides</span>
          <ArrowRight className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
        </div>
      </div>

      {/* Rail horizontal fluide épinglé */}
      <div
        ref={trackRef}
        className="flex items-center gap-8 px-6 lg:px-16 w-max will-change-transform z-10"
      >
        {projects.map((project, index) => (
          <div
            key={project.id}
            className="project-slide-item glass-light-card w-[88vw] sm:w-[75vw] lg:w-[68vw] xl:w-[62vw] max-w-5xl rounded-3xl p-6 sm:p-10 shrink-0 flex flex-col lg:flex-row gap-8 items-center preserve-3d group"
          >
            {/* Moitié Gauche : Image grand format avec zoom cinématique */}
            <div className="w-full lg:w-1/2 aspect-[16/10] rounded-2xl overflow-hidden relative bg-slate-100 shadow-md shrink-0">
              {project.image_url && (
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter contrast-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

              <div className="absolute top-4 left-4">
                <span className="text-[11px] font-mono-code font-bold px-3 py-1 rounded-full bg-white/95 text-blue-700 shadow-md">
                  PROJET 0{index + 1} // 0{projects.length}
                </span>
              </div>
            </div>

            {/* Moitié Droite : Informations, Spécifications & Actions */}
            <div className="w-full lg:w-1/2 flex flex-col justify-between space-y-4">
              <div>
                <div className="text-xs font-mono-code text-blue-600 font-semibold tracking-wider mb-1.5">
                  {project.tag}
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 group-hover:text-blue-600 transition-colors leading-tight mb-3">
                  {project.title}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Spécifications sous forme de grille épurée */}
                {project.specs && Object.keys(project.specs).length > 0 && (
                  <div className="grid grid-cols-2 gap-2 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs font-mono-code mb-4">
                    {Object.entries(project.specs).map(([k, v]) => (
                      <div key={k} className="flex flex-col">
                        <span className="text-slate-400 text-[10px] uppercase font-medium">{k}</span>
                        <span className="text-slate-800 font-bold truncate">{v}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono-code px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-100 font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Boutons d'Action */}
              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleGithubClick(project)}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-mono-code text-xs font-semibold transition-colors"
                  >
                    <Github className="w-4 h-4 text-slate-700" />
                    <span>Code GitHub</span>
                  </a>
                )}
                {project.demo_url && (
                  <a
                    href={project.demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleDemoClick(project)}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-display font-bold text-xs shadow-lg shadow-blue-500/25 transition-all"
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
