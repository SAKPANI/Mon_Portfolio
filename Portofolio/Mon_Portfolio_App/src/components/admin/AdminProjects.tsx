import React, { useState } from 'react'
import {
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  Github,
  Eye,
  EyeOff,
  Check,
  X,
  Upload,
} from 'lucide-react'
import type { Project, ProjectInsert } from '../../types/database'
import { supabase, isSupabaseConfigured } from '../../lib/supabase'

interface AdminProjectsProps {
  projects: Project[]
  onProjectsChange: (updated: Project[]) => void
}

export const AdminProjects: React.FC<AdminProjectsProps> = ({ projects, onProjectsChange }) => {
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [formData, setFormData] = useState<Partial<Project>>({
    title: '',
    slug: '',
    tag: '// machine-learning',
    description: '',
    technologies: [],
    github_url: '',
    demo_url: '',
    image_url: '',
    is_active: true,
    display_order: 1,
    specs: {
      Données: '',
      Outils: '',
      Méthode: '',
      Statut: 'Terminé',
    },
  })
  const [techInput, setTechInput] = useState('')

  const handleOpenCreate = () => {
    setIsCreating(true)
    setEditingProject(null)
    setFormData({
      title: '',
      slug: '',
      tag: '// data-science',
      description: '',
      technologies: ['Python', 'Pandas'],
      github_url: 'https://github.com/SAKPANI',
      demo_url: '',
      image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      is_active: true,
      display_order: projects.length + 1,
      specs: {
        Données: 'Jeu de données',
        Outils: 'Python',
        Statut: 'Terminé',
      },
    })
    setTechInput('')
  }

  const handleOpenEdit = (p: Project) => {
    setEditingProject(p)
    setIsCreating(false)
    setFormData({ ...p })
    setTechInput('')
  }

  const handleToggleActive = async (p: Project) => {
    const updated = projects.map((item) =>
      item.id === p.id ? { ...item, is_active: !item.is_active } : item
    )
    onProjectsChange(updated)

    if (isSupabaseConfigured) {
      await supabase
        .from('projects')
        .update({ is_active: !p.is_active })
        .eq('id', p.id)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous certain de vouloir supprimer ce projet ?')) return
    const updated = projects.filter((p) => p.id !== id)
    onProjectsChange(updated)

    if (isSupabaseConfigured) {
      await supabase.from('projects').delete().eq('id', id)
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()

    if (isCreating) {
      const newProject: Project = {
        id: crypto.randomUUID(),
        title: formData.title || 'Nouveau projet',
        slug: formData.slug || formData.title?.toLowerCase().replace(/\s+/g, '-') || 'projet',
        tag: formData.tag || '// data',
        description: formData.description || '',
        technologies: formData.technologies || [],
        github_url: formData.github_url || null,
        demo_url: formData.demo_url || null,
        image_url: formData.image_url || null,
        is_active: formData.is_active ?? true,
        display_order: Number(formData.display_order) || projects.length + 1,
        specs: formData.specs || {},
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      onProjectsChange([...projects, newProject])

      if (isSupabaseConfigured) {
        await supabase.from('projects').insert(newProject as ProjectInsert)
      }
    } else if (editingProject) {
      const updated = projects.map((p) =>
        p.id === editingProject.id
          ? ({ ...p, ...formData, updated_at: new Date().toISOString() } as Project)
          : p
      )
      onProjectsChange(updated)

      if (isSupabaseConfigured) {
        await supabase
          .from('projects')
          .update(formData)
          .eq('id', editingProject.id)
      }
    }

    setEditingProject(null)
    setIsCreating(false)
  }

  const addTechnology = () => {
    if (!techInput.trim()) return
    const current = formData.technologies || []
    if (!current.includes(techInput.trim())) {
      setFormData({ ...formData, technologies: [...current, techInput.trim()] })
    }
    setTechInput('')
  }

  const removeTechnology = (t: string) => {
    const current = formData.technologies || []
    setFormData({ ...formData, technologies: current.filter((x) => x !== t) })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif-fraunces text-white">
            Gestion des Projets
          </h1>
          <p className="text-xs font-mono-code text-slate-400 mt-1">
            Ajoutez, éditez ou réorganisez les projets affichés sur votre portfolio public.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium shadow-md shadow-cyan-500/20 text-xs font-mono-code transition-all"
        >
          <Plus className="w-4 h-4" />
          Ajouter un projet
        </button>
      </div>

      {/* Liste des projets */}
      <div className="glass-panel rounded-2xl border border-slate-800/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono-code">
            <thead className="bg-slate-900/80 border-b border-slate-800 text-slate-400 uppercase">
              <tr>
                <th className="py-3.5 px-4">Ordre</th>
                <th className="py-3.5 px-4">Titre / Tag</th>
                <th className="py-3.5 px-4">Technologies</th>
                <th className="py-3.5 px-4">Liens</th>
                <th className="py-3.5 px-4">Visibilité</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {projects.map((p) => (
                <tr key={p.id} className="hover:bg-slate-900/40 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-cyan-400">#{p.display_order}</td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-slate-100 text-sm font-sans">{p.title}</div>
                    <div className="text-[11px] text-slate-500">{p.tag}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {p.technologies.slice(0, 3).map((t) => (
                        <span key={t} className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px]">
                          {t}
                        </span>
                      ))}
                      {p.technologies.length > 3 && (
                        <span className="text-[10px] text-slate-500">+{p.technologies.length - 3}</span>
                      )}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      {p.github_url && (
                        <a href={p.github_url} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white" title="GitHub">
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {p.demo_url && (
                        <a href={p.demo_url} target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-cyan-300" title="Démo Live">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => handleToggleActive(p)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold transition-all ${
                        p.is_active
                          ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/30'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {p.is_active ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      <span>{p.is_active ? 'Visible' : 'Masqué'}</span>
                    </button>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        onClick={() => handleOpenEdit(p)}
                        className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-cyan-400 transition-colors"
                        title="Modifier"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-rose-950/80 text-rose-400 transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal d'Édition / Création */}
      {(isCreating || editingProject) && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-700 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold font-serif-fraunces text-white">
                {isCreating ? 'Ajouter un nouveau projet' : 'Modifier le projet'}
              </h3>
              <button
                onClick={() => {
                  setIsCreating(false)
                  setEditingProject(null)
                }}
                className="p-1.5 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs font-mono-code">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 mb-1">Titre du projet *</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Tag thématique</label>
                  <input
                    type="text"
                    value={formData.tag}
                    onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
                    placeholder="// machine-learning · classification"
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Description détaillée *</label>
                <textarea
                  rows={3}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 mb-1">URL GitHub</label>
                  <input
                    type="url"
                    value={formData.github_url || ''}
                    onChange={(e) => setFormData({ ...formData, github_url: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">URL Démo en direct</label>
                  <input
                    type="url"
                    value={formData.demo_url || ''}
                    onChange={(e) => setFormData({ ...formData, demo_url: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">URL Image de couverture</label>
                <input
                  type="url"
                  value={formData.image_url || ''}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Technologies utilisées</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    placeholder="Ex: Scikit-learn"
                    className="flex-1 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        addTechnology()
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={addTechnology}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 text-cyan-400 font-bold"
                  >
                    +
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {formData.technologies?.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 text-slate-200 text-xs"
                    >
                      {t}
                      <button type="button" onClick={() => removeTechnology(t)} className="text-slate-500 hover:text-rose-400">
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                    className="w-4 h-4 rounded text-cyan-500"
                  />
                  <span className="text-slate-300">Afficher immédiatement sur le portfolio</span>
                </label>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsCreating(false)
                      setEditingProject(null)
                    }}
                    className="px-4 py-2 rounded-xl text-slate-400 hover:text-white"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold"
                  >
                    Enregistrer
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
