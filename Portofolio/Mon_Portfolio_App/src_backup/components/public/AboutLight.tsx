import React from 'react'
import { Brain, Cpu, Database, Network, ArrowUpRight } from 'lucide-react'

export const AboutLight: React.FC = () => {
  return (
    <section id="about" className="py-28 relative w-full px-6 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* En-tête de section */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono-code mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
            <span>01. PHILOSOPHIE & APPROCHE</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-4xl sm:text-6xl font-black font-display text-slate-900 tracking-tight leading-tight">
              Apprendre. Construire. Impacter.<br />
              <span className="text-blue-600">
                La donnée au service de la décision.
              </span>
            </h2>

            <p className="text-slate-600 text-base max-w-md font-normal leading-relaxed">
              Mon cursus polytechnicien m'enseigne la rigueur formelle des mathématiques appliquées et l'agilité du développement moderne.
            </p>
          </div>
        </div>

        {/* Grille Asymétrique avec la DEUXIÈME VRAIE PHOTO (maphoto.jpeg) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Colonne Gauche : Deuxième Photo dans un écrin minimaliste (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Cercle graphique d'accent vermillon inspiré de Zhenya Rynzhuk */}
              <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-[#FF3B14] opacity-90 z-0" />
              <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-[#3B82F6] opacity-80 z-0" />

              <div className="glass-light-card p-5 rounded-3xl relative z-10">
                <div className="rounded-2xl overflow-hidden aspect-[4/5] bg-slate-100 shadow-md">
                  <img
                    src="/images/maphoto.jpeg"
                    alt="SAKPANI Paguiyedou - Élève Ingénieur"
                    className="w-full h-full object-cover filter contrast-105 hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="mt-4 text-center">
                  <div className="font-display font-bold text-slate-900 text-base">SAKPANI Paguiyedou</div>
                  <div className="font-mono-code text-xs text-blue-600">École Polytechnique de Lomé (EPL)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Colonne Droite : Piliers d'Ingénierie & Vision (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-slate-700 text-lg sm:text-xl font-light leading-relaxed">
              Face à la complexité des flux d'information actuels, mon ambition est de concevoir des systèmes d'intelligence artificielle transparents, fiables et directement exploitables dans des contextes réels.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="glass-light-card p-6 rounded-2xl space-y-2">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  <Brain className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-slate-900 text-base">Modélisation Prédictive</h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Conception de modèles supervisés et non-supervisés, évaluation rigoureuse (F1, AUC, RMSE).
                </p>
              </div>

              <div className="glass-light-card p-6 rounded-2xl space-y-2">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                  <Network className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-slate-900 text-base">Séries Temporelles</h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Analyse de séquences temporelles, prévisions multi-horizons appliquées à la santé et l'économie.
                </p>
              </div>

              <div className="glass-light-card p-6 rounded-2xl space-y-2">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
                  <Database className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-slate-900 text-base">Data Engineering</h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Pipelines de nettoyage, requêtage relationnel PostgreSQL et architectures de données distribuées.
                </p>
              </div>

              <div className="glass-light-card p-6 rounded-2xl space-y-2">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-slate-900 text-base">Industrialisation</h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Conteneurisation Docker, APIs d'inférence ultra-rapides sous FastAPI et versioning Git.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
