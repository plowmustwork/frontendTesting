# PTUT Frontend — Vue 3 + Vite

## Setup

```bash
npm install
npm run dev
```

App runs at http://localhost:5173

## Structure

```
src/
  views/
    Dashboard.vue     → Page d'accueil
    UeExplorer.vue    → Recherche UE par mail + semestre
    ImportUe.vue      → Import fichier Excel UE/enseignements
    Etudiants.vue     → Recherche / ajout / import étudiants
  services/
    api.js            → Toutes les calls API vers ptut-v2.onrender.com
  router/
    index.js          → Vue Router config
  App.vue             → Layout avec sidebar
  main.js             → Entry point
  style.css           → Styles globaux
```

## API

Toutes les requêtes sont proxifiées vers `https://ptut-v2.onrender.com` via le proxy Vite (voir `vite.config.js`).
Pour changer l'URL de l'API, modifier le `target` dans `vite.config.js`.

## Build

```bash
npm run build
```

Output dans `dist/` — déployable sur Netlify, Vercel, ou Render Static Site.
# frontendTesting
# frontendTesting
