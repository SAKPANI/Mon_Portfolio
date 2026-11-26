import React from 'react'

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-slate-200/80 bg-white/60 backdrop-blur-md text-slate-500 text-xs font-mono-code w-full px-6 lg:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <span className="font-display font-black text-slate-900 text-sm uppercase tracking-wider">
            SAKPANI PAGUIYEDOU
          </span>
          <span className="hidden sm:inline text-slate-300">//</span>
          <span className="text-slate-600">
            École Polytechnique de Lomé (EPL) — Intelligence Artificielle & Big Data
          </span>
        </div>

        <div className="flex items-center gap-6 text-slate-600">
          <a
            href="https://github.com/SAKPANI"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition-colors"
          >
            GitHub
          </a>
          <span>·</span>
          <a
            href="https://github.com/SAKPANI/Formation-Data_Science-et-Machine-Learning"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition-colors"
          >
            Dépôt ML
          </a>
          <span>·</span>
          <a
            href="https://wa.me/22891149827"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-600 transition-colors"
          >
            WhatsApp
          </a>
          <span>·</span>
          <a href="#" className="hover:text-blue-600 transition-colors">
            Haut ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
