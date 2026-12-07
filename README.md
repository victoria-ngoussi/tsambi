# Tsambi — Toutes les cordes de l'Afrique

**Site en ligne : https://tsambi.netlify.app/**

Plateforme musicale africaine qui connecte beatmakers, artistes et mélomanes — du Gabon à toute l'Afrique et la diaspora.
Le nom vient du **tsambi**, instrument à cordes traditionnel du peuple Lumbu (Gabon) : ses 5 cordes sont le motif visuel du site (logo, séparateurs qui vibrent au survol, lecteur).

## Direction artistique : « Pochettes 70s »
Le site se parcourt comme un bac de disquaire, inspiré des pochettes de vinyles africains des années 70 et 80.
- **Fond uni** (`--ink`, brun-noir) et **encres d'imprimerie en à-plat** : moutarde, vermillon, vert forêt, cobalt, rose. Pas de dégradés, pas de flou, pas de verre.
- **Typographie d'affiche** : Archivo très condensé en capitales pour les titres, Courier Prime pour les mentions de pochette (crédits, tempo, numéros de catalogue).
- **Pochettes générées** (`src/components/ui/Sleeve.jsx`) : chaque son, artiste et pack a sa pochette, avec un motif géométrique (soleil, sillons, bandes, cordes…) et deux ou trois encres tirés de son identifiant. Le titre est imprimé avec un léger décalage de repérage.
- **Le disque** (`Vinyl.jsx`) sort de la pochette d'accueil quand on lance la lecture et tourne dans le lecteur.
- **Cordes jouables** : les 5 cordes du tsambi sonnent au survol (synthèse Karplus-Strong, gamme pentatonique, `src/lib/pluck.js`). Le son se coupe avec le bouton à 3 cordes de la navbar.
- **Loader** : une pochette moutarde pleine page où les 5 cordes s'accordent une à une.

## Stack
React 19 · Vite · react-router-dom · CSS Modules · Howler · react-hot-toast · lucide-react

## Lancer
```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Pages
| Route | Contenu |
|---|---|
| `/` | Loader, hero + Now Playing, marquee des genres, bento artistes, table des beats, packs |
| `/artists` | Recherche + filtre Beatmaker / Chanteur |
| `/artist/:id` | Bannière, bio, WhatsApp, tracks, packs |
| `/marketplace` | Recherche + Advanced Search (Category, Genre, BPM, Key, Time Sig, User, Keywords), vue grille/liste |
| `/beat/:id` | Page de vente : waveform, specs, licences |
| `/charts` | Classement hebdo par genre |
| `/login`, `/register` | Auth (démo) avec choix du rôle Artiste / Utilisateur |
| `/dashboard` | Stats, courbe d'écoutes, Mes Tracks / Mes Packs (upload + suppression) |

## État actuel (à savoir)
- **Données mock** (`src/data/mock.js`) : pas encore d'API ni de base de données.
- **Lecture simulée** : les beats mock n'ont pas de fichier audio, la progression avance en temps réel. Ajoutez un champ `src: '/audio/xxx.mp3'` à un beat et il sera joué via Howler.
- **Auth et uploads factices** : rien n'est envoyé à un serveur.
- **Images** : `public/images/` attend `cover-1..4.jpg` (artistes) et `beat-bg-1..2.jpg` (pages des sons). Une photo présente est imprimée en une seule encre sur la pochette ; sans photo, la pochette reste graphique.

© 2025 Tsambi · Dashmoonmadeit · Né au Gabon, fait pour le monde 🌍
