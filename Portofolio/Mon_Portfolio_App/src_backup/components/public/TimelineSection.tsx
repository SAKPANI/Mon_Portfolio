import React from 'react'
import { CheckCircle2, ChevronRight, GraduationCap } from 'lucide-react'

const PIPELINE_STAGES = [
  {
    phase: 'STAGE // 03',
    period: '2026 — En cours',
    title: 'Licence 2 — Intelligence Artificielle & Big Data',
    institution: 'École Polytechnique de Lomé (EPL)',
    focus: 'Apprentissage supervisé & non-supervisé, séries temporelles avancées, optimisation mathématique, calcul distribué et architecture logicielle.',
    status: 'ACTIVE_EXECUTION',
    isCurrent: true,
  },
  {
    phase: 'STAGE // 02',
    period: '2025 — 2026',
    title: 'Licence 1 — Tronc commun scientifique & IA',
    institution: 'École Polytechnique de Lomé (EPL)',
    focus: 'Algèbre linéaire appliquée, calcul différentiel, structures de données fondamentales en C et programmation scientifique Python.',
    status: 'COMPLETED',
    isCurrent: false,
  },
  {
    phase: 'STAGE // 01',
    period: 'Avant l’EPL',
    title: 'Baccalauréat Scientifique — Série C4',
    institution: 'Enseignement Secondaire Général',
    focus: 'Mathématiques fondamentales et sciences physiques de haut niveau. Mention et orientation directe vers les filières d’ingénierie d’élite.',
    status: 'ACQUIRED',
    isCurrent: false,
  },
]

export const TimelineSection: React.FC = () => {
  return (
    <section id="parcours" className="py-24 relative max-w-7xl mx-auto px-6">
      <div className="mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 text-xs font-mono-code mb-3">
          03. CURSUS ACADÉMIQUE
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold font-display text-white tracking-tight">
          Pipeline de Formation & Jalons
        </h2>
        <p className="text-slate-400 text-sm mt-2 max-w-xl font-mono-code">
          Parcours d'excellence au sein de l'École Nationale Polytechnique de Lomé.
        </p>
      </div>

      <div className="space-y-4">
        {PIPELINE_STAGES.map((stage) => (
          <div
            key={stage.phase}
            className={`bento-card p-6 sm:p-8 rounded-3xl relative overflow-hidden transition-all ${
              stage.isCurrent ? 'border-cyan-500/40 bg-slate-900/80 shadow-cyan-500/5' : ''
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <span className="font-mono-code text-xs font-bold text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded-lg border border-cyan-500/30">
                  {stage.phase}
                </span>
                <span className="text-xs font-mono-code text-slate-400">
                  {stage.period}
                </span>
              </div>

              <span
                className={`text-[10px] font-mono-code px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                  stage.isCurrent
                    ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-500/30 font-bold'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {stage.status}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold font-display text-white">
                {stage.title}
              </h3>
              <div className="text-xs font-mono-code text-indigo-300 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-indigo-400" />
                <span>{stage.institution}</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed pt-2 max-w-3xl">
                {stage.focus}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
