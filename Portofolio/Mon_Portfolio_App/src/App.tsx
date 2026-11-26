import React, { useState, useEffect } from 'react';
import { SmoothScrollProvider } from './components/public/SmoothScrollProvider';
import { CustomCursor } from './components/public/CustomCursor';
import { LightAtmosphere } from './components/public/LightAtmosphere';
import { Navbar } from './components/public/Navbar';
import { HeroDark } from './components/public/HeroDark';
import { AboutLight } from './components/public/AboutLight';
import { SkillsLight } from './components/public/SkillsLight';
import { ProjectsLightSlider } from './components/public/ProjectsLightSlider';
import { TimelineLight } from './components/public/TimelineLight';
import { ContactLight } from './components/public/ContactLight';
import { Footer } from './components/public/Footer';

import { AdminLayout, type AdminTab } from './components/admin/AdminLayout';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminProjects } from './components/admin/AdminProjects';
import { AdminMessages } from './components/admin/AdminMessages';
import { AdminSettings } from './components/admin/AdminSettings';

import { supabase, isSupabaseConfigured } from './lib/supabase';
import { trackPageView } from './lib/analytics';
import { INITIAL_PROJECTS } from './data/initialData';
import type { Project, Message } from './types/database';

export function App() {
  const [view, setView] = useState<'public' | 'admin-login' | 'admin'>('public');
  const [adminTab, setAdminTab] = useState<AdminTab>('dashboard');

  // Data state
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      name: 'Dr. Mensah Agbeko',
      email: 'm.agbeko@univ-lome.tg',
      subject: 'Collaboration projet de recherche IA',
      message: "Bonjour Sakpani, félicitations pour ton parcours à l’EPL. Nous montons un projet de modélisation prédictive et ton profil en séries temporelles nous intéresse beaucoup.",
      status: 'unread',
      is_important: true,
      created_at: new Date(Date.now() - 3600000 * 3).toISOString(),
    },
    {
      id: 'm2',
      name: 'Amina Traoré',
      email: 'recrutement@data-afrique.com',
      subject: 'Offre de stage Data Scientist',
      message: "Bonjour, nous avons découvert vos travaux et votre classement au hackathon. Seriez-vous disponible pour échanger sur une opportunité de stage axé sur le Machine Learning ?",
      status: 'read',
      is_important: false,
      created_at: new Date(Date.now() - 3600000 * 24).toISOString(),
    },
  ]);

  const [sessionActive, setSessionActive] = useState(false);

  useEffect(() => {
    trackPageView(window.location.pathname);
    if (isSupabaseConfigured) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session) setSessionActive(true);
      });
      const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
        setSessionActive(!!session);
        if (!session && view === 'admin') setView('public');
      });
      return () => {
        authListener.subscription.unsubscribe();
      };
    } else {
      const demoAuth = sessionStorage.getItem('admin_demo_session') === 'true';
      setSessionActive(demoAuth);
    }
  }, [view]);

  const handleAdminRequest = () => {
    if (sessionActive) setView('admin');
    else setView('admin-login');
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured) await supabase.auth.signOut();
    sessionStorage.removeItem('admin_demo_session');
    setSessionActive(false);
    setView('public');
  };

  const unreadCount = messages.filter((m) => m.status === 'unread').length;

  // Admin login view
  if (view === 'admin-login') {
    return (
      <AdminLogin onSuccess={() => { setSessionActive(true); setView('admin'); }} onCancel={() => setView('public')} />
    );
  }

  // Admin dashboard view
  if (view === 'admin') {
    return (
      <AdminLayout
        currentTab={adminTab}
        onSelectTab={setAdminTab}
        onLogout={handleLogout}
        onBackToPortfolio={() => setView('public')}
        unreadMessagesCount={unreadCount}
      >
        {adminTab === 'dashboard' && <AdminDashboard projects={projects} unreadCount={unreadCount} />}
        {adminTab === 'projects' && <AdminProjects projects={projects} onProjectsChange={setProjects} />}
        {adminTab === 'messages' && <AdminMessages messages={messages} onMessagesChange={setMessages} />}
        {adminTab === 'settings' && <AdminSettings />}
      </AdminLayout>
    );
  }

  // Public view – dark editorial theme
  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <div className="relative min-h-screen w-full bg-[#111214] text-[#B5B5B5] selection:bg-[#2563EB]/20 selection:text-[#2563EB] overflow-x-hidden">
        <LightAtmosphere />
        <Navbar onAdminClick={handleAdminRequest} />
        <main className="relative z-10 w-full flex flex-col items-center">
          <HeroDark />
          <AboutLight />
          <SkillsLight />
          <ProjectsLightSlider />
          <TimelineLight />
          <ContactLight />
        </main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}

export default App;
