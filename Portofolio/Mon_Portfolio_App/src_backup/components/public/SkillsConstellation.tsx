import React, { useRef } from 'react'
import { Cpu, Terminal, Zap, Layers } from 'lucide-react'

// Strictement les compétences demandées par l'utilisateur, sans AUCUN ajout
const USER_SKILLS = [
  {
    name: 'Python',
    category: 'Langage Cœur',
    spec: 'Développement algorithmique, modélisation ML et manipulation de données massives.',
    icon: 'python',
    color: '3776AB',
    tag: 'CORE // EXPERT',
  },
  {
    name: 'Data Science',
    category: 'Méthodologie',
    spec: 'Exploration statistique, nettoyage rigoureux, analyse de variance et visualisations stratégiques.',
    icon: 'pandas',
    color: '22D3EE',
    tag: 'SPECIALISATION',
  },
  {
    name: 'Machine Learning',
    category: 'Algorithmique',
    spec: 'Apprentissage supervisé et non-supervisé, comparaison de modèles et évaluation de métriques.',
    icon: 'scikitlearn',
    color: 'F7931E',
    tag: 'AI_MODELING',
  },
  {
    name: 'Scikit-learn',
    category: 'Bibliothèque ML',
    spec: 'Pipelines de modélisation, validation croisée, régularisation, forêts aléatoires et gradient boosting.',
    icon: 'scikitlearn',
    color: '38BDF8',
    tag: 'PRODUCTION_LIB',
  },
  {
    name: 'Analyse de données',
    category: 'Statistiques',
    spec: 'Analyse exploratoire (EDA), corrélation multidimensionnelle et détection d’anomalies.',
    icon: 'python',
    color: '8B5CF6',
    tag: 'DATA_WRANGLING',
  },
  {
    name: 'Git et GitHub',
    category: 'Versioning & CI',
    spec: 'Gestion de versions distribuée, structuration de dépôts propres et collaboration open-source.',
    icon: 'github',
    color: 'FFFFFF',
    tag: 'COLLABORATION',
  },
  {
    name: 'FastAPI',
    category: 'Backend & Inférence',
    spec: 'Déploiement de micro-services web ultra-rapides pour servir les prédictions des modèles en production.',
    icon: 'fastapi',
    color: '009688',
    tag: 'INFERENCE_API',
  },
  {
    name: 'C',
    category: 'Système & Calcul',
    spec: 'Structures de données bas niveau, gestion de la mémoire vive et algorithmique fondamentale à l’EPL.',
    icon: 'c',
    color: '00599C',
    tag: 'LOW_LEVEL',
  },
  {
    name: 'HTML et CSS',
    category: 'Interfaces Web',
    spec: 'Conception de dashboards modernes, interfaces ergonomiques et restitution visuelle des insights.',
    icon: 'html5',
    color: 'E34F26',
    tag: 'UI_FOUNDATION',
  },
]

export const SkillsConstellation: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null)

  return (
    <section id="skills" className="py-28 relative w-full px-6 lg:px-14">
      {/* En-tête de section Grand Angle */}
      <div className="max-w-7xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-400/30 text-cyan-300 text-xs font-mono-code mb-4">
          <Cpu className="w-3.5 h-3.5 text-cyan-400" />
          <span>SECTION // 02 — COMPÉTENCES TECHNIQUES</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h2 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight">
            Matrice de Compétences<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
              Ingénierie & Calcul
            </span>
          </h2>

          <p className="text-slate-400 text-sm font-mono-code max-w-md">
            L'ensemble des compétences maîtrisées et mises en pratique dans le cadre de ma formation à l'EPL et de mes projets de modélisation.
          </p>
        </div>
      </div>

      {/* Grille Spatiale 3D en Pleine Largeur */}
      <div
        ref={containerRef}
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {USER_SKILLS.map((skill, index) => (
          <div
            key={skill.name}
            className="hud-frame p-6 sm:p-7 rounded-3xl flex flex-col justify-between group hover:-translate-y-2 transition-all duration-300"
          >
            {/* Coins décoratifs */}
            <div className="hud-corner-tl" />
            <div className="hud-corner-br" />

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono-code font-bold text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded-md border border-cyan-500/30">
                  {skill.tag}
                </span>
                <span className="text-[10px] font-mono-code text-slate-500">
                  0{index + 1} // 09
                </span>
              </div>

              <div className="flex items-center gap-3.5 mb-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700/80 flex items-center justify-center shrink-0 shadow-lg group-hover:border-cyan-400/50 transition-colors">
                  <img
                    src={`https://cdn.simpleicons.org/${skill.icon}/${skill.color}`}
                    alt=""
                    className="w-5 h-5 object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-display text-white group-hover:text-cyan-300 transition-colors">
                    {skill.name}
                  </h3>
                  <div className="text-[11px] font-mono-code text-slate-400">
                    {skill.category}
                  </div>
                </div>
              </div>

              <p className="text-slate-300 text-xs leading-relaxed pt-2">
                {skill.spec}
              </p>
            </div>

            <div className="pt-5 mt-5 border-t border-cyan-500/15 flex items-center justify-between text-[10px] font-mono-code text-slate-400">
              <span className="flex items-center gap-1.5 text-cyan-300">
                <Zap className="w-3 h-3 text-cyan-400" />
                Opérationnel
              </span>
              <span>EPL LOMÉ</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
