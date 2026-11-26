import React from 'react'
import {
  LayoutDashboard,
  FolderGit2,
  Inbox,
  Settings,
  LogOut,
  ArrowLeft,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react'
import { isSupabaseConfigured } from '../../lib/supabase'

export type AdminTab = 'dashboard' | 'projects' | 'messages' | 'settings'

interface AdminLayoutProps {
  currentTab: AdminTab
  onSelectTab: (tab: AdminTab) => void
  onLogout: () => void
  onBackToPortfolio: () => void
  unreadMessagesCount: number
}

export const AdminLayout: React.FC<React.PropsWithChildren<AdminLayoutProps>> = ({
  currentTab,
  onSelectTab,
  onLogout,
  onBackToPortfolio,
  unreadMessagesCount,
  children,
}) => {
  const navItems: { id: AdminTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    {
      id: 'dashboard',
      label: 'Tableau de bord',
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: 'projects',
      label: 'Gestion Projets',
      icon: <FolderGit2 className="w-4 h-4" />,
    },
    {
      id: 'messages',
      label: 'Boîte Messages',
      icon: <Inbox className="w-4 h-4" />,
      badge: unreadMessagesCount > 0 ? unreadMessagesCount : undefined,
    },
    {
      id: 'settings',
      label: 'Configuration & RLS',
      icon: <Settings className="w-4 h-4" />,
    },
  ]

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col md:flex-row font-sans">
      {/* Sidebar Latérale */}
      <aside className="w-full md:w-64 bg-[#0a0d15] border-r border-slate-800/80 flex flex-col shrink-0">
        {/* En-tête Sidebar */}
        <div className="p-6 border-b border-slate-800/80">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-cyan-950 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-lg shadow-cyan-500/10">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-mono-code text-cyan-400 font-semibold tracking-wider uppercase">
                ADMIN CONSOLE
              </div>
              <div className="text-sm font-bold font-display text-white">
                SAKPANI Paguiyedou
              </div>
            </div>
          </div>
        </div>

        {/* Indicateur d'état Supabase */}
        <div className="px-6 py-3 bg-slate-950/60 border-b border-slate-800/60">
          <div className="flex items-center justify-between text-xs font-mono-code">
            <span className="text-slate-400">Backend:</span>
            {isSupabaseConfigured ? (
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Supabase RLS
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-amber-400" title="Mode démo actif">
                <AlertTriangle className="w-3.5 h-3.5" />
                Mode Démo
              </span>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1 flex-1">
          {navItems.map((item) => {
            const isActive = currentTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-mono-code transition-all ${
                  isActive
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={isActive ? 'text-cyan-400' : 'text-slate-400'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono-code font-bold bg-cyan-500 text-slate-950">
                    {item.badge}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        {/* Bas de Sidebar */}
        <div className="p-4 border-t border-slate-800/80 space-y-2">
          <button
            onClick={onBackToPortfolio}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-mono-code text-slate-400 hover:text-white hover:bg-slate-900/60 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-cyan-400" />
            <span>Retour au Portfolio</span>
          </button>

          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-mono-code text-rose-400 hover:text-rose-300 hover:bg-rose-950/30 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* Zone de contenu principale */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-7xl">
        {children}
      </main>
    </div>
  )
}
