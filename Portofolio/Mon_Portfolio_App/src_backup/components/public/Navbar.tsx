import React, { useState, useEffect } from 'react'
import { Shield, Menu, X } from 'lucide-react'

interface NavbarProps {
  onAdminClick: () => void
}

export const Navbar: React.FC<NavbarProps> = ({ onAdminClick }) => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'ACCUEIL', href: '#' },
    { label: 'PHILOSOPHIE', href: '#about' },
    { label: 'COMPÉTENCES', href: '#skills' },
    { label: 'PROJETS', href: '#projects' },
    { label: 'FORMATION', href: '#parcours' },
    { label: 'CONTACT', href: '#contact' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3.5 bg-white/85 backdrop-blur-xl border-b border-slate-200/70 shadow-xs'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="w-full px-6 lg:px-16 flex items-center justify-between">
        {/* Identifiant & Monogramme */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-mono-code text-xs font-bold shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
            SP
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm font-black tracking-wider text-slate-900 group-hover:text-blue-600 transition-colors uppercase">
              SAKPANI<span className="text-blue-600">.</span>P
            </span>
            <span className="text-[9px] font-mono-code text-slate-500 tracking-widest uppercase">
              EPL LOMÉ // DATA & IA
            </span>
          </div>
        </a>

        {/* Liens de Navigation Plein Écran (Desktop) */}
        <div className="hidden md:flex items-center gap-1 bg-white/90 px-4 py-2 rounded-full border border-slate-200/80 shadow-xs backdrop-blur-md">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-3.5 py-1.5 rounded-full text-xs font-mono-code font-semibold text-slate-600 hover:text-blue-600 hover:bg-blue-50/80 transition-all tracking-wider"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Accès Admin & Statut */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 text-[11px] font-mono-code text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200/80">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="hidden xl:inline font-medium">DISPONIBLE</span>
          </div>

          <button
            onClick={onAdminClick}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono-code font-bold text-slate-700 hover:text-blue-600 bg-white hover:bg-blue-50/60 border border-slate-200/90 hover:border-blue-300 shadow-xs transition-all uppercase tracking-wider"
            title="Espace Administrateur Sécurisé"
          >
            <Shield className="w-3.5 h-3.5 text-blue-600" />
            <span>Admin</span>
          </button>
        </div>

        {/* Menu Mobile Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-700 hover:text-slate-900"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile Déroulant */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 mx-4 p-6 bg-white/95 backdrop-blur-2xl rounded-2xl border border-slate-200 shadow-xl space-y-4">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-xs font-mono-code font-semibold text-slate-800 hover:text-blue-600 tracking-wider"
            >
              // {item.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false)
              onAdminClick()
            }}
            className="w-full py-2.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono-code font-bold flex items-center justify-center gap-2"
          >
            <Shield className="w-3.5 h-3.5" />
            Espace Administrateur
          </button>
        </div>
      )}
    </nav>
  )
}
