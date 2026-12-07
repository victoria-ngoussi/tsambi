# Tsambi — Toutes les cordes de l'Afrique

**Site en ligne : https://tsambi.netlify.app/**

Plateforme musicale africaine qui connecte beatmakers, artistes et mélomanes — du Gabon à toute l'Afrique et la diaspora.
Le nom vient du **tsambi**, instrument à cordes traditionnel du peuple Lumbu (Gabon) : ses 5 cordes sont le motif visuel du site (logo, séparateurs qui vibrent au survol, lecteur).

## Direction artistique : « La veillée »
Une nuit au Gabon, autour du feu, quand quelqu'un joue du tsambi.
- **Lune et feu** : le bleu néon est la lune, la braise (`--ember`, `--gold`) est le feu. Fond animé avec halo lunaire, braise qui respire et étincelles qui montent.
- **Okoumé** (bois emblème du Gabon) pour les cartes, le lecteur et la navbar, avec une texture SVG légère (`public/textures/okoume.svg`).
- **Raphia tressé** pour les bandes décoratives (`public/textures/raphia.svg`).
- **Titres gravés** : crème chaude, entaille sombre et reflet de braise.
- **Cordes jouables** : les séparateurs à 5 cordes sonnent au survol (synthèse Karplus-Strong, gamme pentatonique, `src/lib/pluck.js`). Le son est coupable via le bouton à 3 cordes de la navbar.
- **Loader** : les 5 cordes s'accordent une à une. **Lecteur** : la barre de progression est une corde qui vibre pendant la lecture.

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
- **Images** : `public/images/` attend `cover-1..4.jpg` (bannières artistes) et `beat-bg-1..2.jpg`. Sans elles, des dégradés prennent le relais.

© 2025 Tsambi · Dashmoonmadeit · Né au Gabon, fait pour le monde 🌍
