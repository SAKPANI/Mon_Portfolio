import React from 'react'

const SKILL_MODULES = [
  {
    category: 'Langages de Programmation',
    codeTag: 'LANG_CORE',
    skills: [
      { name: 'Python', level: 'Quotidien', icon: 'python', color: '3776AB' },
      { name: 'C', level: 'Système', icon: 'c', color: '00599C' },
      { name: 'JavaScript', level: 'Web / App', icon: 'javascript', color: 'F7DF1E' },
      { name: 'Java', level: 'POO', icon: 'openjdk', color: '437291' },
    ],
  },
  {
    category: 'Machine Learning & Statistiques',
    codeTag: 'ML_ENGINE',
    skills: [
      { name: 'Scikit-learn', level: 'Modélisation', icon: 'scikitlearn', color: 'F7931E' },
      { name: 'Pandas', level: 'Wrangling', icon: 'pandas', color: '150458' },
      { name: 'NumPy', level: 'Calcul Tensoriel', icon: 'numpy', color: '013243' },
      { name: 'Matplotlib', level: 'Visualisation', icon: 'python', color: '11557C' },
    ],
  },
  {
    category: 'Backend, Bases de Données & Outils',
    codeTag: 'INFRA_DATA',
    skills: [
      { name: 'FastAPI', level: 'APIs Inférence', icon: 'fastapi', color: '009688' },
      { name: 'Docker', level: 'Conteneurisation', icon: 'docker', color: '2496ED' },
      { name: 'PostgreSQL', level: 'SGBDR / RLS', icon: 'postgresql', color: '4169E1' },
      { name: 'Git & GitHub', level: 'Versioning', icon: 'github', color: 'FFFFFF' },
    ],
  },
]

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative max-w-7xl mx-auto px-6">
      <div className="mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 text-xs font-mono-code mb-3">
          02. STACK TECHNIQUE
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold font-display text-white tracking-tight">
          Outils & Technologies de Calcul
        </h2>
        <p className="text-slate-400 text-sm mt-2 max-w-xl font-mono-code">
          Environnements algorithmiques et bibliothèques utilisés pour l'ingénierie et le déploiement de modèles.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SKILL_MODULES.map((mod) => (
          <div key={mod.category} className="bento-card p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <h3 className="text-sm font-bold font-display text-white">{mod.category}</h3>
              <span className="text-[10px] font-mono-code text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30">
                {mod.codeTag}
              </span>
            </div>

            <div className="space-y-2.5">
              {mod.skills.map((s) => (
                <div
                  key={s.name}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/60 hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <img
                      src={`https://cdn.simpleicons.org/${s.icon}/${s.color}`}
                      alt=""
                      className="w-4 h-4 object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                    <span className="text-xs font-semibold text-slate-200">{s.name}</span>
                  </div>
                  <span className="text-[10px] font-mono-code text-slate-400">
                    {s.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
