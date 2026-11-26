import React from 'react'
import { GraduationCap, Calendar, Compass, Award } from 'lucide-react'

const ACADEMIC_STAGES = [
  {
    phase: 'ANNÉE 2026 — ACTUEL',
    title: 'Licence 2 — Intelligence Artificielle & Big Data',
    institution: 'École Polytechnique de Lomé (EPL)',
    description: 'Approfondissement des algorithmes d’apprentissage supervisé et non-supervisé, modélisation de séries temporelles, calcul tensoriel, architectures de données massives et calcul scientifique.',
    badge: 'EN COURS',
    isCurrent: true,
  },
  {
    phase: 'ANNÉE 2025 — 2026',
    title: 'Licence 1 — Fondamentaux Scientifiques & Informatique',
    institution: 'École Polytechnique de Lomé (EPL)',
    description: 'Bases solides en mathématiques pour l’ingénieur (algèbre linéaire, analyse réelle), structures de données en C et programmation scientifique Python.',
    badge: 'VALIDÉ',
    isCurrent: false,
  },
  {
    phase: 'AVANT L’EPL',
    title: 'Baccalauréat Série C4 (Mathématiques & Sciences Physiques)',
    institution: 'Enseignement Secondaire Général',
    description: 'Excellence académique en mathématiques fondamentales et physique. Concours d’entrée et admission à l’École Polytechnique de Lomé.',
    badge: 'OBTENU',
    isCurrent: false,
  },
]

export const TimelineLight: React.FC = () => {
  return (
    <section id="parcours" className="py-28 relative w-full px-6 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* En-tête */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono-code mb-4">
            <Compass className="w-3.5 h-3.5 text-blue-600" />
            <span>04. FORMATION & JALONS ACADÉMIQUES</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-4xl sm:text-6xl font-black font-display text-slate-900 tracking-tight leading-tight">
              Cursus à l'École<br />
              <span className="text-blue-600">
                Polytechnique de Lomé
              </span>
            </h2>

            <p className="text-slate-600 text-base max-w-md font-normal leading-relaxed">
              Un parcours d'ingénierie d'élite alliant rigueur théorique, programmation avancée et projets réels en data science.
            </p>
          </div>
        </div>

        {/* Liste des Étapes du Cursus */}
        <div className="space-y-6">
          {ACADEMIC_STAGES.map((stage) => (
            <div
              key={stage.title}
              className={`glass-light-card p-8 rounded-3xl transition-all ${
                stage.isCurrent
                  ? 'border-blue-400/40 bg-white/95 shadow-xl shadow-blue-500/5'
                  : ''
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono-code font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-lg border border-blue-100">
                    {stage.phase}
                  </span>
                </div>

                <span
                  className={`text-[10px] font-mono-code px-3 py-1 rounded-full uppercase tracking-wider font-bold ${
                    stage.isCurrent
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {stage.badge}
                </span>
              </div>

              <h3 className="text-2xl font-bold font-display text-slate-900 mb-1.5">
                {stage.title}
              </h3>

              <div className="text-xs font-mono-code text-blue-600 flex items-center gap-1.5 mb-3 font-semibold">
                <GraduationCap className="w-4 h-4 text-blue-600" />
                <span>{stage.institution}</span>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed max-w-4xl">
                {stage.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
