// Données mock — en attendant l'API.

export const ARTISTS = [
  {
    id: 1, name: 'Koffi Beats', type: 'Beatmaker', initials: 'KB', plays: '12.4K',
    gradient: 'linear-gradient(135deg,#0e1830,#1a3070)', featured: true,
    city: 'Libreville, Gabon', whatsapp: '24100000001', waveColor: '#1f6fff',
    bio: "Producteur afrobeats et trap basé à Libreville. Des nappes de tsambi samplées sur des 808 lourdes — le son des nuits de l'estuaire.",
    followers: '3.1K',
  },
  {
    id: 2, name: 'Amara Soul', type: 'Chanteuse', initials: 'AS', plays: '8.9K',
    gradient: 'linear-gradient(135deg,#180d30,#3a1060)', featured: false,
    city: 'Douala, Cameroun', whatsapp: '23700000002', waveColor: '#8040ff',
    bio: "Voix afro-soul, entre makossa et néo-soul. Écrit en français, duala et anglais. Ouverte aux collabs avec des beatmakers.",
    followers: '2.4K',
  },
  {
    id: 3, name: 'DJ Mosé', type: 'Beatmaker', initials: 'DM', plays: '21K',
    gradient: 'linear-gradient(135deg,#0d1820,#104060)', featured: false,
    city: 'Port-Gentil, Gabon', whatsapp: '24100000003', waveColor: '#00c2ff',
    bio: "Afro house et basses profondes. Résident des clubs de Port-Gentil, il fait danser l'Ogooué jusqu'au lever du soleil.",
    followers: '5.8K',
  },
  {
    id: 4, name: 'Zara Faye', type: 'Chanteuse', initials: 'ZF', plays: '6.2K',
    gradient: 'linear-gradient(135deg,#181408,#504010)', featured: false,
    city: 'Dakar, Sénégal', whatsapp: '22100000004', waveColor: '#ffb020',
    bio: "Afro-pop solaire, influences mbalax. Toplines, refrains, adlibs : elle pose sur vos instrus.",
    followers: '1.9K',
  },
  {
    id: 5, name: 'Nkoghe Prod', type: 'Beatmaker', initials: 'NP', plays: '4.7K',
    gradient: 'linear-gradient(135deg,#0b1a14,#0f5040)', featured: false,
    city: 'Franceville, Gabon', whatsapp: '24100000005', waveColor: '#00e87a',
    bio: "Amapiano et log drums. Fan de percussions fang, il les découpe et les remet en boucle.",
    followers: '1.1K',
  },
  {
    id: 6, name: 'Kemi Waves', type: 'Chanteuse', initials: 'KW', plays: '15.3K',
    gradient: 'linear-gradient(135deg,#200a14,#601030)', featured: false,
    city: 'Paris (diaspora)', whatsapp: '33600000006', waveColor: '#ff4060',
    bio: "Diaspora nigériane à Paris. Alté, afro R&B, mélodies qui restent en tête.",
    followers: '4.2K',
  },
]

export const BEATS = [
  { id: 1, title: 'Lagos Nights',   artist: 'Koffi Beats', artistId: 1, tag: 'Afrobeats',  dur: '2:34', emoji: '🌙', waveColor: '#1f6fff', bpm: 104, key: 'A min', sig: '4/4', category: 'beats',   price: 25, plays: 4210 },
  { id: 2, title: 'Afro Dark',      artist: 'Koffi Beats', artistId: 1, tag: 'Trap',       dur: '3:12', emoji: '⚡', waveColor: '#8040ff', bpm: 140, key: 'F# min', sig: '4/4', category: 'beats',  price: 30, plays: 3120 },
  { id: 3, title: 'Mama Wata',      artist: 'Amara Soul',  artistId: 2, tag: 'Afro Soul',  dur: '4:01', emoji: '🌊', waveColor: '#00c2ff', bpm: 92,  key: 'D maj', sig: '6/8', category: 'samples', price: 0,  plays: 2890 },
  { id: 4, title: 'Club Gabon',     artist: 'DJ Mosé',     artistId: 3, tag: 'Afro House', dur: '5:22', emoji: '🔥', waveColor: '#ff4060', bpm: 122, key: 'G min', sig: '4/4', category: 'beats',  price: 35, plays: 6040 },
  { id: 5, title: 'Rose du désert', artist: 'Zara Faye',   artistId: 4, tag: 'Afro Pop',   dur: '3:48', emoji: '🌹', waveColor: '#ffb020', bpm: 110, key: 'E maj', sig: '4/4', category: 'samples', price: 0,  plays: 1980 },
  { id: 6, title: 'Ogowé Bass',     artist: 'DJ Mosé',     artistId: 3, tag: 'Afro Bass',  dur: '3:55', emoji: '💧', waveColor: '#00c2ff', bpm: 118, key: 'C min', sig: '4/4', category: 'kits',   price: 15, plays: 3550 },
  { id: 7, title: 'Log Drum Rain',  artist: 'Nkoghe Prod', artistId: 5, tag: 'Amapiano',   dur: '4:20', emoji: '🥁', waveColor: '#00e87a', bpm: 113, key: 'B♭ min', sig: '4/4', category: 'beats', price: 20, plays: 2310 },
  { id: 8, title: 'Seine Alté',     artist: 'Kemi Waves',  artistId: 6, tag: 'Afro R&B',   dur: '3:05', emoji: '🗼', waveColor: '#ff4060', bpm: 96,  key: 'G maj', sig: '4/4', category: 'samples', price: 0,  plays: 5120 },
  { id: 9, title: 'Coupé Lumière',  artist: 'Koffi Beats', artistId: 1, tag: 'Coupé-Décalé', dur: '3:30', emoji: '✨', waveColor: '#ffb020', bpm: 128, key: 'A maj', sig: '4/4', category: 'packs', price: 40, plays: 1740 },
]

export const PACKS = [
  { id: 1, name: 'Tsambi Strings Vol.1', artistId: 1, emoji: '🪕', desc: '48 boucles de cordes traditionnelles, accordées et taguées BPM/tonalité.', count: 48, size: '312 MB', gradient: 'linear-gradient(140deg,#0a1840,#1a4adf 60%,#00c2ff)', free: true },
  { id: 2, name: 'Ogooué Drums',         artistId: 3, emoji: '🥁', desc: 'Percussions live enregistrées à Port-Gentil : ngoma, shakers, claps.', count: 120, size: '540 MB', gradient: 'linear-gradient(140deg,#071a20,#0f5a6a 60%,#00e87a)', free: true },
  { id: 3, name: 'Amapiano Essentials',  artistId: 5, emoji: '🎹', desc: 'Log drums, pads chauds et basses — le kit pour démarrer un amapiano.', count: 64, size: '205 MB', gradient: 'linear-gradient(140deg,#1a0d30,#5020a0 60%,#ff4060)', free: false, price: 19 },
  { id: 4, name: 'Voix de la Diaspora',  artistId: 6, emoji: '🎤', desc: 'Adlibs, chœurs et phrases vocales libres de droits, 5 langues.', count: 90, size: '410 MB', gradient: 'linear-gradient(140deg,#201008,#a05010 60%,#ffb020)', free: true },
]

export const GENRES = ['Afrobeats', 'Amapiano', 'Afro Trap', 'Afro House', 'Coupé-Décalé', 'Kuduro', 'Bongo Flava', 'Ndombolo', 'Makossa', 'Mbalax', 'Highlife', 'Afro Soul', 'Gqom', 'Rumba']

export const CATEGORIES = ['beats', 'samples', 'kits', 'packs']
export const KEYS = ['C maj', 'C min', 'D maj', 'E maj', 'F# min', 'G maj', 'G min', 'A maj', 'A min', 'B♭ min']
export const TIME_SIGS = ['4/4', '3/4', '6/8', '12/8']

export const LISTENS_30D = [120, 140, 135, 180, 210, 190, 240, 260, 230, 290, 310, 300, 360, 340, 390, 420, 400, 450, 470, 440, 520, 560, 540, 600, 580, 640, 690, 660, 720, 780]

export const STATS = [
  { value: '1.2K+', label: 'Artistes' },
  { value: '8.4K', label: 'Sons' },
  { value: '340+', label: 'Packs gratuits' },
]

export const artistById = (id) => ARTISTS.find((a) => a.id === Number(id))
export const beatsByArtist = (id) => BEATS.filter((b) => b.artistId === Number(id))
export const packsByArtist = (id) => PACKS.filter((p) => p.artistId === Number(id))
export const durToSec = (d) => { const [m, s] = d.split(':').map(Number); return m * 60 + s }
export const fmtTime = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`
