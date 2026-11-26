import React, { useEffect, useState } from 'react'
import { ExternalLink, Github, ArrowUpRight, BarChart3, Database } from 'lucide-react'
import type { Project } from '../../types/database'
import { supabase, isSupabaseConfigured } from '../../lib/supabase'
import { INITIAL_PROJECTS } from '../../data/initialData'
import { trackEvent } from '../../lib/analytics'

export const ProjectsSection: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function loadProjects() {
      if (!isSupabaseConfigured) return
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .eq('is_active', true)
          .order('display_order', { ascending: true })

        if (!error && data && data.length > 0) {
          setProjects(data as Project[])
        }
      } catch (e) {
        console.debug('Using initial fallback projects:', e)
      } finally {
        setLoading(false)
      }
    }
    loadProjects()
  }, [])

  const handleGithubClick = (p: Project) => {
    trackEvent('github_click', p.id, { title: p.title, url: p.github_url })
  }

  const handleDemoClick = (p: Project) => {
    trackEvent('demo_click', p.id, { title: p.title, url: p.demo_url })
  }

  return (
    <section id="projects" className="py-24 relative max-w-7xl mx-auto px-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 text-xs font-mono-code mb-3">
            04. ÉTUDES DE CAS // ML & DATA
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-white tracking-tight">
            Projets & Modèles Implémentés
          </h2>
          <p className="text-slate-400 text-sm mt-2 max-w-xl font-mono-code">
            Chaque modèle est développé avec une métrique d'évaluation rigoureuse et une analyse d'impact concrète.
          </p>
        </div>

        <div className="text-xs font-mono-code text-cyan-400 bg-cyan-950/50 px-3 py-1.5 rounded-xl border border-cyan-500/30">
          INDEX: {projects.length} MODÈLES CHARGÉS
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center font-mono-code text-xs text-slate-500 animate-pulse">
          CHARGEMENT DES TENSEURS DE PROJETS...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bento-card rounded-3xl overflow-hidden flex flex-col group hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image d'illustration / Visualisation */}
              {project.image_url && (
                <div className="relative h-48 w-full overflow-hidden bg-slate-950">
                  <img
                    src={project.image_url}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70 group-hover:opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-transparent to-transparent" />
                  <div className="absolute top-3 right-3">
                    <span className="text-[10px] font-mono-code font-bold px-2.5 py-1 rounded-full bg-slate-950/80 text-cyan-300 border border-cyan-500/30">
                      {project.specs?.Statut || 'Terminé'}
                    </span>
                  </div>
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <div className="text-[11px] font-mono-code text-cyan-400 font-medium mb-1.5">
                    {project.tag}
                  </div>
                  <h3 className="text-lg font-bold font-display text-white group-hover:text-cyan-300 transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 text-xs leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Grille des spécifications (Inspirée de Voidfolio) */}
                  {project.specs && Object.keys(project.specs).length > 0 && (
                    <div className="grid grid-cols-2 gap-2 p-3 rounded-2xl bg-slate-900/60 border border-slate-800 text-[11px] font-mono-code">
                      {Object.entries(project.specs).map(([k, v]) => (
                        <div key={k} className="flex flex-col">
                          <span className="text-slate-500 text-[9px] uppercase tracking-wider">{k}</span>
                          <span className="text-slate-200 truncate">{v}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  {/* Badges de Technologies */}
                  <div className="flex flex-wrap gap-1 mb-5">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono-code px-2 py-0.5 rounded-md bg-slate-800/60 text-slate-300 border border-slate-700/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Boutons d'Action */}
                  <div className="flex items-center gap-2 pt-3 border-t border-slate-800/80">
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleGithubClick(project)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-mono-code transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Code Repo</span>
                      </a>
                    )}
                    {project.demo_url && (
                      <a
                        href={project.demo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleDemoClick(project)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-display font-semibold text-xs shadow-md transition-all"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
