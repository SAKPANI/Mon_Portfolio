    SAKPANI
    Mon_Portfolio

Repository navigation

    Code
    Issues
    Pull requests
    Agents
    Actions
    Projects
    Wiki
    Security and quality
    Insights
    Settings

Files
tT

    Portofolio
        Mon_Portfolio
        Mon_Portfolio_App
            dist
            images
            node_modules
            public/images
            src
            src_backup
            supabase/migrations
            .env.example
            README.md
            index.html
            package-lock.json
            package.json
            tsconfig.json
            vite.config.ts

    Mon_Portfolio/Portofolio/Mon_Portfolio_App

/
in
main

    Edit
    Preview

Indent mode
Indent size
Line wrap mode
Editing README.md file contents
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
32
33
34
35
36
37
38
39
40
41
42
43
44
45
46
47
48
49
50
51
52
53
# 🚀 PORTFOLIO FULL-STACK & DASHBOARD PRIVÉ — SAKPANI PAGUIYEDOU

Application web Full-Stack moderne intégrant :
- **Espace Public Immersif :** Three.js (réseau 3D de particules), Orbite 3D trigonométrique des technologies, animations cinématiques GSAP, décor dynamique d'étoiles et de ballons, mode sombre/clair, projets dynamiques et formulaire de contact direct.
- **Espace Administrateur Privé (/admin) :** Authentification Supabase Auth, Dashboard analytique interactif (Recharts), statistiques de fréquentation (vues, uniques, clics GitHub/démo), gestionnaire CRUD complet des projets et boîte de réception des messages sécurisée avec Row Level Security (RLS).

---

## 🛠️ Stack Technique

- **Frontend :** React 19, TypeScript, Vite
- **3D & Animations :** Three.js, GSAP ScrollTrigger
- **Styling :** Tailwind CSS v4, Lucide Icons
- **Analytics & Graphiques :** Recharts
- **Backend & Base de données :** Supabase (PostgreSQL 16) avec Row Level Security (RLS)

---

## 📦 Installation & Démarrage Local

```bash
# Se placer dans le répertoire de l'application
cd C:\Users\dc\Desktop\MES_PROJETS\Portofolio\Mon_Portfolio_App

# Installer les dépendances
npm install

# Démarrer le serveur de développement Vite
npm run dev
```

L'application sera immédiatement accessible sur `http://localhost:5173`.

---

## 🔐 Configuration de Supabase & Création du Compte Admin

### 1. Créer un projet Supabase
1. Rendez-vous sur [supabase.com](https://supabase.com) et créez un nouveau projet (ex: `sakpani-portfolio`).
2. Dans **SQL Editor**, collez et exécutez le script contenu dans :
   `supabase/migrations/20261125_init_schema.sql`.

### 2. Créer votre compte administrateur
1. Dans l'onglet **Authentication > Users**, cliquez sur **Add User** et créez votre utilisateur avec votre adresse email (ex: `paguiyedousakapani@gmail.com`) et un mot de passe robuste.
2. Copiez l'**UID** généré pour votre compte.
3. Dans **SQL Editor**, enregistrez votre profil comme administrateur unique :
   ```sql
   INSERT INTO public.admin_profiles (id, email, full_name)
   VALUES ('VOTRE_UID_COPIE', 'paguiyedousakapani@gmail.com', 'SAKPANI Paguiyedou');
   ```

### 3. Configurer les variables d'environnement
Créez un fichier `.env` à la racine de `Mon_Portfolio_App` :
Use Control + Shift + m to toggle the tab key moving focus. Alternatively, use esc then tab to move to the next interactive element on the page.
Attach files by dragging & dropping, selecting or pasting them.
