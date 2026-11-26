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
```env
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre_cle_anon_publique
```

*Note : Si Supabase n'est pas encore configuré, l'application fonctionne automatiquement en mode démo sécurisé.*

---

## 🛡️ Sécurité & Confidentialité (RLS & Privacy)

- **Cloisonnement hermétique :** Même avec la clé publique `anon`, un visiteur ne peut techniquement pas lire la table `messages` ou les statistiques brutes : PostgreSQL applique les règles RLS côté serveur.
- **Analytique éthique :** Le calcul des visiteurs uniques s'effectue sans cookie invasif via un hash rotatif quotidien `SHA-256`, avec dédoublonnage de rafraîchissement d'onglet par `sessionStorage`.

---

## 🚢 Déploiement en Production (Vercel / Netlify)

1. Poussez le projet sur un dépôt GitHub (privé ou public).
2. Connectez le dépôt à [Vercel](https://vercel.com) ou [Netlify](https://netlify.com).
3. Ajoutez les variables d'environnement `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY`.
4. Lancez le déploiement. Votre portfolio et son dashboard privé seront en ligne !
