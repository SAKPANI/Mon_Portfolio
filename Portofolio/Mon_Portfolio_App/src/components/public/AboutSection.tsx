import React from 'react'
import { PhotoOrbit } from './PhotoOrbit'
import { Brain, Cpu, Database, Network } from 'lucide-react'

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 relative max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Radar trigonométrique et photo */}
        <div className="lg:col-span-5 flex justify-center">
          <PhotoOrbit />
        </div>

        {/* Contenu éditorial de présentation */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 text-xs font-mono-code">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            01. PROFIL & ORIENTATION
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight leading-tight">
            Résoudre des défis complexes par la rigueur mathématique et l'IA.
          </h2>

          <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            <p>
              Actuellement en <strong className="text-cyan-300 font-semibold font-display">2ᵉ année de licence fondamentale en Intelligence Artificielle & Big Data</strong> à l'École Nationale Polytechnique de Lomé (EPL).
            </p>
            <p>
              Mon travail se concentre sur l'ensemble de la chaîne de valeur des données : du pré-traitement rigoureux des jeux de données réels à l'entraînement, l'évaluation comparative et la mise en production d'algorithmes de prédiction fiables.
            </p>
          </div>

          {/* Grille des 4 piliers de compétences */}
          <div className="grid grid-cols-2 gap-3 pt-4">
            <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800">
              <Brain className="w-4 h-4 text-cyan-400 mb-2" />
              <div className="text-xs font-bold text-white font-display">Machine Learning</div>
              <div className="text-[11px] text-slate-400 font-mono-code">Classification & Régression</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800">
              <Network className="w-4 h-4 text-indigo-400 mb-2" />
              <div className="text-xs font-bold text-white font-display">Time Series</div>
              <div className="text-[11px] text-slate-400 font-mono-code">Prévisions séquentielles</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800">
              <Database className="w-4 h-4 text-blue-400 mb-2" />
              <div className="text-xs font-bold text-white font-display">Big Data & SQL</div>
              <div className="text-[11px] text-slate-400 font-mono-code">Nettoyage & Pipelines</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800">
              <Cpu className="w-4 h-4 text-emerald-400 mb-2" />
              <div className="text-xs font-bold text-white font-display">Production-Ready</div>
              <div className="text-[11px] text-slate-400 font-mono-code">FastAPI, Docker, Git</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
