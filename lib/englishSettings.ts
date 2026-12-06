import type { Dict } from '@/lib/i18n/it'
import type { Accent } from '@/lib/englishData'

/** le carte di English time: le parole per argomento e i giochi a parte */
export const EN_CARDS = [
  { id: 'animals', e: '🐾', en: 'Animals', it: 'Animali', fr: 'Animaux', c: '#E8590C' },
  { id: 'colours', e: '🎨', en: 'Colours', it: 'Colori', fr: 'Couleurs', c: '#C2255C' },
  { id: 'classroom', e: '🎒', en: 'Classroom', it: 'La classe', fr: 'La classe', c: '#1C7ED6' },
  { id: 'numbers', e: '🔢', en: 'Numbers', it: 'Numeri', fr: 'Nombres', c: '#2F9E44' },
  { id: 'days', e: '📅', en: 'Days', it: 'I giorni', fr: 'Les jours', c: '#D6336C' },
  { id: 'months', e: '🗓️', en: 'Months', it: 'I mesi', fr: 'Les mois', c: '#5C940D' },
  { id: 'phrase', e: '💬', en: 'Phrase of the day', it: 'La frase del giorno', fr: 'La phrase du jour', c: '#E8A400' },
  { id: 'weather', e: '🌦️', en: 'Weather', it: 'Che tempo fa?', fr: 'Quel temps fait-il ?', c: '#0C8599' },
  { id: 'can', e: '💪', en: 'Can / can’t', it: 'So fare, non so fare', fr: 'Je sais, je ne sais pas', c: '#7048E8' },
  { id: 'spell', e: '✍️', en: 'Spell it!', it: 'Le lettere', fr: 'Les lettres', c: '#5F3DC4' },
  { id: 'baby', e: '🐣', en: 'Baby animals', it: 'Mamme e cuccioli', fr: 'Mamans et petits', c: '#F08C00' },
] as const
export type EnCardId = typeof EN_CARDS[number]['id']
export interface EnglishSettings { accent: Accent; rate: number; written: boolean; translation: boolean; choices: number; autoHelp: boolean; cards: EnCardId[] }
export const ENGLISH_DEFAULTS: EnglishSettings = { accent: 'en-GB', rate: 0.7, written: true, translation: true, choices: 3, autoHelp: true, cards: EN_CARDS.map(c => c.id) }
const KEY = 'english_impostazioni'

export function loadEnglishSettings(): EnglishSettings {
  try { const raw = localStorage.getItem(KEY); if (raw) { const v = { ...ENGLISH_DEFAULTS, ...JSON.parse(raw) }; if (!Array.isArray(v.cards) || !v.cards.length) v.cards = ENGLISH_DEFAULTS.cards; return v } } catch (_) {}
  return ENGLISH_DEFAULTS
}
export function saveEnglishSettings(s: EnglishSettings) {
  try { localStorage.setItem(KEY, JSON.stringify(s)) } catch (_) {}
}

export function englishOptions(t: Dict): { key: keyof EnglishSettings; label: string; values: [EnglishSettings[keyof EnglishSettings], string][] }[] {
  const e = t.english, yes = t.reading.yes, no = t.reading.no
  return [
    { key: 'accent',      label: e.setAccent,      values: [['en-GB', e.british], ['en-US', e.american]] },
    { key: 'rate',        label: e.setRate,        values: [[0.7, e.slow], [0.9, e.normal]] },
    { key: 'written',     label: e.setWritten,     values: [[true, yes], [false, no]] },
    { key: 'translation', label: e.setTranslation, values: [[true, yes], [false, no]] },
    { key: 'choices',     label: e.setChoices,     values: [[2, '2'], [3, '3']] },
    { key: 'autoHelp',    label: t.split.setAutoHelp, values: [[true, yes], [false, no]] },
  ]
}
