import React from 'react'
import { Cpu, Terminal, Zap, Layers, Sparkles } from 'lucide-react'

// Strictement les 9 compétences exigées par l'utilisateur
const USER_SKILLS = [
  {
    name: 'Python',
    category: 'Langage Principal',
    description: 'Calcul matriciel, modélisation ML, manipulation de gros volumes de données.',
    icon: 'python',
    color: '3776AB',
    badge: 'CŒUR // EXPERT',
  },
  {
    name: 'Data Science',
    category: 'Méthodologie & Découverte',
    description: 'Nettoyage approfondi, analyse statistique multivariée et restitution visuelle des patterns.',
    icon: 'pandas',
    color: '0284C7',
    badge: 'SPÉCIALISATION',
  },
  {
    name: 'Machine Learning',
    category: 'Algorithmique Prédictive',
    description: 'Modèles de régression, classification, optimisation d’hyperparamètres et métriques de validation.',
    icon: 'scikitlearn',
    color: 'F7931E',
    badge: 'ALGORITHMES',
  },
  {
    name: 'Scikit-learn',
    category: 'Bibliothèque Modélisation',
    description: 'Forêts aléatoires, Gradient Boosting, SVM, pipelines de prétraitement et cross-validation.',
    icon: 'scikitlearn',
    color: '2563EB',
    badge: 'LIB // ML',
  },
  {
    name: 'Analyse de données',
    category: 'Exploration Statistique',
    description: 'Détection d’anomalies, corrélations de variables et formulation d’hypothèses fondées.',
    icon: 'python',
    color: '7C3AED',
    badge: 'STATISTIQUES',
  },
  {
    name: 'Git et GitHub',
    category: 'Versioning & Travail d’Équipe',
    description: 'Gestion de branches, traçabilité des expérimentations et partage de code documenté.',
    icon: 'github',
    color: '0F172A',
    badge: 'COLLABORATION',
  },
  {
    name: 'FastAPI',
    category: 'Backend & Inférence',
    description: 'Conception d’APIs asynchrones rapides pour servir les prédictions des modèles en production.',
    icon: 'fastapi',
    color: '009688',
    badge: 'DÉPLOIEMENT',
  },
  {
    name: 'C',
    category: 'Système & Fondamentaux',
    description: 'Structures de données, allocation mémoire rigoureuse et logique algorithmique de base à l’EPL.',
    icon: 'c',
    color: '1E3A8A',
    badge: 'BAS NIVEAU',
  },
  {
    name: 'HTML et CSS',
    category: 'Interfaces & Dashboards',
    description: 'Mise en page moderne, restitution des métriques et intégration de dashboards réactifs.',
    icon: 'html5',
    color: 'E34F26',
    badge: 'FRONTEND',
  },
]

export const SkillsLight: React.FC = () => {
  return (
    <section id="skills" className="py-28 relative w-full px-6 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* En-tête de section */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono-code mb-4">
            <Cpu className="w-3.5 h-3.5 text-blue-600" />
            <span>02. TECHNOLOGIES ET MAÎTRISE</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-4xl sm:text-6xl font-black font-display text-slate-900 tracking-tight leading-tight">
              Arsenal Technique &<br />
              <span className="text-blue-600">
                Compétences Pratiques
              </span>
            </h2>

            <p className="text-slate-600 text-sm font-mono-code max-w-md">
              Technologies maîtrisées et éprouvées dans le cadre de mes études à l'EPL et de mes projets de modélisation.
            </p>
          </div>
        </div>

        {/* Grille 3D Lumineuse (Sculpture Satinée) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {USER_SKILLS.map((skill, index) => (
            <div
              key={skill.name}
              className="glass-light-card p-7 rounded-3xl flex flex-col justify-between group hover:-translate-y-2 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[10px] font-mono-code font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
                    {skill.badge}
                  </span>
                  <span className="text-[10px] font-mono-code text-slate-400">
                    MODULE // 0{index + 1}
                  </span>
                </div>

                <div className="flex items-center gap-3.5 mb-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 shadow-md flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <img
                      src={`https://cdn.simpleicons.org/${skill.icon}/${skill.color}`}
                      alt=""
                      className="w-6 h-6 object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-display text-slate-900 group-hover:text-blue-600 transition-colors">
                      {skill.name}
                    </h3>
                    <div className="text-xs font-mono-code text-slate-500">
                      {skill.category}
                    </div>
                  </div>
                </div>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed pt-1">
                  {skill.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono-code text-slate-400">
                <span className="flex items-center gap-1.5 text-blue-600 font-semibold">
                  <Zap className="w-3.5 h-3.5 text-blue-600" />
                  Opérationnel
                </span>
                <span>EPL 2026</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
