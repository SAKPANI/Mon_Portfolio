-- ==============================================================================
-- MIGRATION POSTGRESQL / SUPABASE — PORTFOLIO FULL-STACK SAKPANI PAGUIYEDOU
-- Date: 2026-11-25
-- Description: Schéma relationnel, index, fonctions RPC et Row Level Security (RLS)
-- ==============================================================================

-- Activation de l'extension pgcrypto pour les UUID
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ------------------------------------------------------------------------------
-- 1. TABLE DES PROFILS ADMINISTRATEURS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admin peut voir son profil"
    ON public.admin_profiles
    FOR SELECT
    USING (auth.uid() = id);

-- ------------------------------------------------------------------------------
-- 2. TABLE DES PROJETS DU PORTFOLIO
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    tag TEXT NOT NULL,
    description TEXT NOT NULL,
    specs JSONB DEFAULT '{}'::jsonb NOT NULL,
    technologies TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    github_url TEXT,
    demo_url TEXT,
    image_url TEXT,
    is_active BOOLEAN DEFAULT true NOT NULL,
    display_order INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_projects_order ON public.projects(display_order ASC);
CREATE INDEX IF NOT EXISTS idx_projects_active ON public.projects(is_active);

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- Lecture publique autorisée uniquement pour les projets actifs
CREATE POLICY "Public: Voir les projets actifs"
    ON public.projects
    FOR SELECT
    USING (is_active = true);

-- Contrôle total réservé à l'administrateur
CREATE POLICY "Admin: Contrôle total sur les projets"
    ON public.projects
    FOR ALL
    USING (auth.uid() IN (SELECT id FROM public.admin_profiles));

-- ------------------------------------------------------------------------------
-- 3. TABLE DES MESSAGES DE CONTACT
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'unread' NOT NULL CHECK (status IN ('unread', 'read', 'archived')),
    is_important BOOLEAN DEFAULT false NOT NULL,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_messages_created ON public.messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_status ON public.messages(status);

ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- Les visiteurs peuvent soumettre un message (INSERT)
CREATE POLICY "Public: Envoi de message"
    ON public.messages
    FOR INSERT
    WITH CHECK (
        length(trim(name)) > 0 AND
        length(trim(email)) > 3 AND
        length(trim(message)) > 0
    );

-- STRICTEMENT INTERDIT AU PUBLIC : Seul l'administrateur peut lire et gérer
CREATE POLICY "Admin: Lecture et gestion des messages"
    ON public.messages
    FOR ALL
    USING (auth.uid() IN (SELECT id FROM public.admin_profiles));

-- ------------------------------------------------------------------------------
-- 4. TABLE ANALYTIQUE DES VUES DE PAGE (PRIVACY-FRIENDLY)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.page_views (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    visitor_hash TEXT NOT NULL,
    path TEXT DEFAULT '/' NOT NULL,
    referrer TEXT,
    device_type TEXT,
    browser TEXT,
    country_code TEXT DEFAULT 'TG',
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_page_views_created ON public.page_views(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_page_views_visitor ON public.page_views(visitor_hash, created_at);

ALTER TABLE public.page_views ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public: Enregistrer une vue anonymisée"
    ON public.page_views
    FOR INSERT
    WITH CHECK (length(visitor_hash) >= 16);

CREATE POLICY "Admin: Consultation des statistiques"
    ON public.page_views
    FOR SELECT
    USING (auth.uid() IN (SELECT id FROM public.admin_profiles));

-- ------------------------------------------------------------------------------
-- 5. TABLE DES ÉVÉNEMENTS UTILISATEURS (CLICS GITHUB / DÉMO)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.analytics_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES public.projects(id) ON DELETE SET NULL,
    visitor_hash TEXT NOT NULL,
    event_type TEXT NOT NULL CHECK (event_type IN ('github_click', 'demo_click', 'contact_intent', 'view_project')),
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_events_project ON public.analytics_events(project_id);
CREATE INDEX IF NOT EXISTS idx_events_type ON public.analytics_events(event_type);

ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public: Enregistrer un événement"
    ON public.analytics_events
    FOR INSERT
    WITH CHECK (length(visitor_hash) >= 16);

CREATE POLICY "Admin: Consulter les événements"
    ON public.analytics_events
    FOR SELECT
    USING (auth.uid() IN (SELECT id FROM public.admin_profiles));

-- ------------------------------------------------------------------------------
-- 6. DONNÉES INITIALES (SEEDING DES 3 PROJETS ACTUELS)
-- ------------------------------------------------------------------------------
INSERT INTO public.projects (id, title, slug, tag, description, specs, technologies, github_url, demo_url, image_url, is_active, display_order)
VALUES
(
    '1a2b3c4d-0001-4000-8000-000000000001',
    'Analyse des notes des étudiants universitaires',
    'analyse-notes-etudiants',
    '// data-analysis · statistiques',
    'Étude statistique des résultats académiques d''étudiants universitaires pour en dégager des tendances et des observations.',
    '{"Données": "Notes universitaires", "Outils": "Pandas · Matplotlib", "Méthode": "Nettoyage · Visualisation", "Statut": "Terminé"}'::jsonb,
    ARRAY['Python', 'Pandas', 'Matplotlib', 'Jupyter', 'Statistiques'],
    'https://github.com/SAKPANI',
    NULL,
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    true,
    1
),
(
    '1a2b3c4d-0002-4000-8000-000000000002',
    'Classification / Prédiction de churn',
    'prediction-churn-client',
    '// machine-learning · classification',
    'Préparation des données, entraînement de modèles de machine learning et comparaison des performances pour prédire le désabonnement client.',
    '{"Données": "Dataset clients", "Outils": "Python · Scikit-learn", "Méthode": "Comparaison de modèles", "Statut": "Terminé"}'::jsonb,
    ARRAY['Python', 'Scikit-learn', 'Machine Learning', 'Classification', 'NumPy'],
    'https://github.com/SAKPANI',
    NULL,
    'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80',
    true,
    2
),
(
    '1a2b3c4d-0003-4000-8000-000000000003',
    'Prévision de la demande de produits sanguins',
    'prevision-demande-produits-sanguins',
    '// forecasting · séries temporelles',
    'Projet réalisé dans le cadre du hackathon AI for4youth : prédire la demande de produits sanguins à J+7 pour mieux anticiper les besoins vitaux.',
    '{"Objectif": "Prédiction à J+7", "Outils": "Python · Time Series", "Contexte": "Hackathon AI for4youth", "Statut": "En cours"}'::jsonb,
    ARRAY['Python', 'Time Series', 'Pandas', 'Scikit-learn', 'Forecasting'],
    'https://github.com/SAKPANI',
    NULL,
    'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80',
    true,
    3
)
ON CONFLICT (slug) DO NOTHING;
