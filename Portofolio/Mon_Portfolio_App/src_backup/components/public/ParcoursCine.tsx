import React from 'react'
import { GraduationCap, Award, Calendar, CheckCircle2, Compass } from 'lucide-react'

const CURSUS_STAGES = [
  {
    phase: 'STAGE // 03',
    period: '2026 — Aujourd’hui',
    title: 'Licence 2 — Intelligence Artificielle & Big Data',
    institution: 'École Polytechnique de Lomé (EPL)',
    description: 'Algorithmes avancés d’apprentissage automatique, séries temporelles, traitement de flux de données massives, modélisation mathématique et systèmes distribués.',
    status: 'EN COURS // ACTIF',
    current: true,
  },
  {
    phase: 'STAGE // 02',
    period: '2025 — 2026',
    title: 'Licence 1 — Fondamentaux Mathématiques & Informatique',
    institution: 'École Polytechnique de Lomé (EPL)',
    description: 'Algèbre linéaire appliquée, calcul différentiel et intégral, probabilités, structures de données en C et programmation scientifique Python.',
    status: 'VALIDÉ',
    current: false,
  },
  {
    phase: 'STAGE // 01',
    period: 'Avant l’EPL',
    title: 'Baccalauréat Scientifique — Série C4',
    institution: 'Enseignement Secondaire Général',
    description: 'Mathématiques fondamentales et sciences physiques de haut niveau. Entrée sur concours et sélection à l’École Polytechnique de Lomé.',
    status: 'OBTENU',
    current: false,
  },
]

export const ParcoursCine: React.FC = () => {
  return (
    <section id="parcours" className="py-28 relative w-full px-6 lg:px-14">
      <div className="max-w-7xl mx-auto">
        
        {/* En-tête de section */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-400/30 text-cyan-300 text-xs font-mono-code mb-4">
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            <span>SECTION // 04 — CURSUS & FORMATION POLYTECHNIQUE</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-4xl sm:text-6xl font-black font-display text-white uppercase tracking-tight">
              Trajectoire & Jalons<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
                Académiques
              </span>
            </h2>

            <p className="text-slate-400 text-sm font-mono-code max-w-md">
              Formation d'ingénierie rigoureuse à l'École Polytechnique de Lomé, conjuguant théorie mathématique et réalisations concrètes.
            </p>
          </div>
        </div>

        {/* Grille avec la VRAIE DEUXIÈME PHOTO DE L'UTILISATEUR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Colonne Gauche : Cadre Cockpit avec la 2e photo (maphoto.jpeg) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="hud-frame p-4 w-full max-w-md">
              <div className="hud-corner-tl" />
              <div className="hud-corner-br" />

              <div className="flex items-center justify-between pb-2 mb-3 border-b border-cyan-500/20 text-[10px] font-mono-code text-cyan-400">
                <span>ARCHIVE // SAKPANI_PAGUIYEDOU</span>
                <span>PROMOTION 2026</span>
              </div>

              {/* VRAIE DEUXIÈME PHOTO DE L'UTILISATEUR */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-950 border border-cyan-500/30">
                <img
                  src="/images/maphoto.jpeg"
                  alt="SAKPANI Paguiyedou - École Polytechnique de Lomé"
                  className="w-full h-full object-cover filter contrast-105 hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05060a] via-transparent to-transparent opacity-60" />

                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-slate-950/80 backdrop-blur-md border border-cyan-500/30 text-xs font-mono-code">
                  <div className="text-white font-bold font-display">SAKPANI Paguiyedou</div>
                  <div className="text-cyan-400 text-[11px]">Élève-Ingénieur en IA & Big Data</div>
                </div>
              </div>

              <div className="mt-3 text-center text-[10px] font-mono-code text-slate-500">
                INSTITUTION: ÉCOLE POLYTECHNIQUE DE LOMÉ (EPL)
              </div>
            </div>
          </div>

          {/* Colonne Droite : Pipeline Chronologique d'Énergie */}
          <div className="lg:col-span-7 space-y-5">
            {CURSUS_STAGES.map((stage) => (
              <div
                key={stage.phase}
                className={`hud-frame p-6 sm:p-7 rounded-3xl transition-all ${
                  stage.current
                    ? 'border-cyan-400/50 bg-slate-900/80 shadow-lg shadow-cyan-500/10'
                    : ''
                }`}
              >
                <div className="hud-corner-tl" />
                <div className="hud-corner-br" />

                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono-code font-bold text-cyan-400 bg-cyan-950/80 px-2.5 py-1 rounded-md border border-cyan-500/30">
                      {stage.phase}
                    </span>
                    <span className="text-xs font-mono-code text-slate-400 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {stage.period}
                    </span>
                  </div>

                  <span
                    className={`text-[10px] font-mono-code px-3 py-1 rounded-full uppercase tracking-wider font-semibold ${
                      stage.current
                        ? 'bg-emerald-950/90 text-emerald-400 border border-emerald-500/40 animate-pulse'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {stage.status}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold font-display text-white mb-1.5">
                  {stage.title}
                </h3>

                <div className="text-xs font-mono-code text-indigo-300 flex items-center gap-1.5 mb-3">
                  <GraduationCap className="w-4 h-4 text-indigo-400" />
                  <span>{stage.institution}</span>
                </div>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  )
}
