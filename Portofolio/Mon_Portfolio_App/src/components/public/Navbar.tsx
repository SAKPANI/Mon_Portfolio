import React, { useState, useEffect } from 'react';
import { Shield, Menu, X } from 'lucide-react';

interface NavbarProps {
  onAdminClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onAdminClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 25);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'ACCUEIL', href: '#' },
    { label: 'PHILOSOPHIE', href: '#about' },
    { label: 'COMPÉTENCES', href: '#skills' },
    { label: 'PROJETS', href: '#projects' },
    { label: 'FORMATION', href: '#parcours' },
    { label: 'CONTACT', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3.5 bg-[#111214]/90 backdrop-blur-xl border-b border-[#25272C] shadow-sm'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="w-full px-6 lg:px-16 flex items-center justify-between">
        {/* Logo & Monogram */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-[#2563EB] text-[#F5F4F0] flex items-center justify-center font-mono-code text-xs font-bold shadow-md shadow-[#2563EB]/20 group-hover:scale-105 transition-transform">
            SP
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm font-black tracking-wider text-[#F5F4F0] group-hover:text-[#2563EB] transition-colors uppercase">
              SAKPANI<span className="text-[#2563EB]">.</span>P
            </span>
            <span className="text-[9px] font-mono-code text-[#9CA3AF] tracking-widest uppercase">
              EPL LOMÉ // DATA & IA
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-1 bg-[#111214]/90 px-4 py-2 rounded-full border border-[#25272C] shadow-sm backdrop-blur-md">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-3.5 py-1.5 rounded-full text-xs font-mono-code font-semibold text-[#B5B5B5] hover:text-[#2563EB] hover:bg-[#2563EB]/10 transition-all tracking-wider"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Admin status */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 text-[11px] font-mono-code text-[#10B981] bg-[#0F1113] px-3 py-1 rounded-full border border-[#10B981]/30">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span className="hidden xl:inline font-medium">DISPONIBLE</span>
          </div>
          <button
            onClick={onAdminClick}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono-code font-bold text-[#F5F4F0] hover:text-[#2563EB] bg-[#0F1113] hover:bg-[#111214] border border-[#25272C] shadow-sm transition-all uppercase tracking-wider"
            title="Espace Administrateur Sécurisé"
          >
            <Shield className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Admin</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#B5B5B5] hover:text-[#F5F4F0]"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 mx-4 p-6 bg-[#111214]/95 backdrop-blur-2xl rounded-2xl border border-[#25272C] shadow-xl space-y-4">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-xs font-mono-code font-semibold text-[#B5B5B5] hover:text-[#2563EB] tracking-wider"
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onAdminClick();
            }}
            className="w-full py-2.5 rounded-xl bg-[#0F1113] border border-[#2563EB]/30 text-[#2563EB] text-xs font-mono-code font-bold flex items-center justify-center gap-2"
          >
            <Shield className="w-3.5 h-3.5" />
            Espace Administrateur
          </button>
        </div>
      )}
    </nav>
  );
};
