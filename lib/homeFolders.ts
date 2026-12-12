import type { SectionId } from './homeSections'
/**
 * 🏠 La home a cartelle: poche cartelle grandi, ognuna con le sue sezioni (e il suo colore).
 * Il genitore sceglie a che punto è il bambino in ogni area (🌱 primi passi, 🌿 sto imparando, 🌳 vado sicuro):
 * non conta l'età ma le competenze. Il punto decide solo quali sezioni si vedono, mai le loro impostazioni.
 */
export type FolderId = 'giornata' | 'leggere' | 'scrivere' | 'numeri' | 'mondo' | 'giochi'
export interface Folder { id: FolderId; e: string; c: string; ids: SectionId[] }
export const FOLDERS: Folder[] = [
  { id: 'giornata', e: '🗓️', c: '#F08C00', ids: ['routine', 'agenda', 'zaino', 'diario', 'primapoi', 'emotions', 'calma', 'timer', 'stelline'] },
  { id: 'leggere', e: '📖', c: '#1C7ED6', ids: ['primilettura', 'capisco', 'rubrica', 'glr', 'chi', 'cosafa', 'mie', 'domande', 'storie', 'poesia'] },
  { id: 'scrivere', e: '✏️', c: '#C2255C', ids: ['sillabe', 'dettato', 'doppie', 'hoha', 'femminile', 'prep', 'nomi', 'contrari'] },
  { id: 'numeri', e: '🔢', c: '#2F9E44', ids: ['numeri', 'confronta', 'piugrande', 'amici', 'lettere', 'precsucc', 'tabelline', 'scomponi', 'orologio', 'soldi'] },
  { id: 'mondo', e: '🌍', c: '#0B7285', ids: ['serve', 'cuccioli', 'english'] },
  { id: 'giochi', e: '🎲', c: '#7048E8', ids: ['giochi'] },
]
export const folderOf = (id: SectionId): Folder | undefined => FOLDERS.find(f => f.ids.includes(id))
/** da quale a quale punto una sezione è utile (1 🌱, 2 🌿, 3 🌳); le sezioni della giornata sono sempre utili */
const R: Partial<Record<SectionId, [number, number]>> = {
  sillabe: [1, 1], dettato: [1, 3], doppie: [1, 2], hoha: [2, 3], femminile: [2, 3], prep: [2, 3], nomi: [2, 3], contrari: [1, 2],
  numeri: [1, 1], confronta: [1, 2], piugrande: [2, 3], amici: [1, 3], lettere: [2, 3], precsucc: [1, 2], tabelline: [2, 3], scomponi: [2, 3], orologio: [1, 3], soldi: [2, 3],
  primilettura: [1, 1], storie: [1, 3], glr: [1, 2], chi: [1, 1], cosafa: [1, 1], mie: [1, 3], domande: [1, 2], capisco: [2, 3], rubrica: [2, 3], poesia: [2, 3], serve: [1, 2], cuccioli: [1, 2], english: [1, 3], giochi: [1, 3],
}
/** le sezioni di una cartella adatte a quel punto */
export const sectionsForStep = (f: Folder, step: number): SectionId[] =>
  f.id === 'giornata' ? f.ids : f.ids.filter(id => { const r = R[id]; return !!r && step >= r[0] && step <= r[1] })
export const FOLDER_TXT: Record<'it' | 'fr', { name: Record<FolderId, string>; bud: Record<FolderId, string>; steps: Record<FolderId, [string, string, string]>; acts: (n: number) => string; back: string; again: string; step: [string, string, string]; nuovo: string }> = {
  it: {
    name: { giornata: 'La mia giornata', leggere: 'Leggere e capire', scrivere: 'Scrivere bene', numeri: 'I numeri', mondo: 'Il mondo', giochi: 'Giocare' },
    bud: { giornata: 'Qui ci sono le cose di tutti i giorni: la routine, l’agenda e lo zaino.', leggere: 'Qui si legge e si risponde alle domande.', scrivere: 'Qui si impara a scrivere le parole giuste.', numeri: 'Qui ci sono i numeri: contare, confrontare, fare i conti.', mondo: 'Qui si scoprono gli animali, gli oggetti e l’inglese.', giochi: 'Qui si gioca, e intanto si impara!' },
    steps: { giornata: ['', '', ''], leggere: ['parole e frasi brevi', 'frasi e brevi testi', 'testi e domande'], scrivere: ['le prime regole', 'le regole', 'le regole difficili'], numeri: ['fino a 20', 'fino a 100', 'oltre il 100'], mondo: ['le prime parole', 'scoprire', 'approfondire'], giochi: ['giochi facili', 'giochi medi', 'tutti i giochi'] },
    acts: n => `${n} ${n === 1 ? 'attività' : 'attività'}`, back: '← Torna alla home', again: '🔁 Di nuovo:', step: ['🌱 Primi passi', '🌿 Sto imparando', '🌳 Vado sicuro'], nuovo: 'nuovo',
  },
  fr: {
    name: { giornata: 'Ma journée', leggere: 'Lire et comprendre', scrivere: 'Bien écrire', numeri: 'Les nombres', mondo: 'Le monde', giochi: 'Jouer' },
    bud: { giornata: 'Ici, il y a les choses de tous les jours : la routine, l’agenda et le cartable.', leggere: 'Ici, on lit et on répond aux questions.', scrivere: 'Ici, on apprend à bien écrire les mots.', numeri: 'Ici, il y a les nombres : compter, comparer, calculer.', mondo: 'Ici, on découvre les animaux, les objets et l’anglais.', giochi: 'Ici, on joue, et on apprend en même temps !' },
    steps: { giornata: ['', '', ''], leggere: ['mots et phrases courtes', 'phrases et petits textes', 'textes et questions'], scrivere: ['les premières règles', 'les règles', 'les règles difficiles'], numeri: ['jusqu’à 20', 'jusqu’à 100', 'au-delà de 100'], mondo: ['les premiers mots', 'découvrir', 'approfondir'], giochi: ['jeux faciles', 'jeux moyens', 'tous les jeux'] },
    acts: n => `${n} ${n === 1 ? 'activité' : 'activités'}`, back: '← Retour à l’accueil', again: '🔁 Encore :', step: ['🌱 Premiers pas', '🌿 J’apprends', '🌳 Je suis sûr'], nuovo: 'nouveau',
  },
}
/** le ultime sezioni usate (per figlio) */
const RK = 'home_ultime'
export function recentSections(): SectionId[] { try { return JSON.parse(localStorage.getItem(RK) || '[]') } catch (_) { return [] } }
export function markRecent(id: SectionId) { try { localStorage.setItem(RK, JSON.stringify([id, ...recentSections().filter(x => x !== id)].slice(0, 5))) } catch (_) {} }
