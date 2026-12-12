/**
 * Le sezioni della home del bambino, in un posto solo:
 * le usa la home per mostrarle e l'area Genitore per scegliere quali vede ogni figlio.
 */
import type { Dict } from '@/lib/i18n/it'
import type { ChildGender } from '@/lib/praise'

export const SECTION_IDS = [
  'zaino', 'routine', 'agenda', 'diario', 'primapoi', 'emotions', 'calma', 'timer', 'stelline', 'storie',
  'numeri', 'confronta', 'piugrande', 'amici', 'lettere', 'precsucc', 'tabelline', 'scomponi', 'orologio', 'soldi', 'contrari', 'capisco', 'glr', 'mie', 'chi', 'cosafa', 'domande', 'sillabe', 'doppie', 'hoha', 'femminile', 'prep', 'serve', 'cuccioli', 'primilettura', 'nomi', 'english', 'giochi', 'poesia', 'rubrica', 'dettato',
] as const
export type SectionId = typeof SECTION_IDS[number]

export interface HomeCard { id: SectionId; e: string; c: string; title: string; sub: string; it?: boolean }

export function homeSections(t: Dict, gender: ChildGender): { daily: HomeCard[]; learn: HomeCard[] } {
  return {
    daily: [
      { id: 'zaino', e: '🎒', c: '#5468D8', title: t.home.zainoTitle, sub: t.home.zainoSub },
      { id: 'routine', e: '🌅', c: '#FF8C42', title: t.home.routineTitle, sub: t.home.routineSub(gender) },
      { id: 'agenda', e: '📅', c: '#3EAB7A', title: t.home.agendaTitle, sub: t.home.agendaSub },
      { id: 'diario', e: '📚', c: '#5F3DC4', title: t.diary.title, sub: t.diary.homeSub },
      { id: 'primapoi', e: '🔄', c: '#F08C00', title: t.daily.firstThenTitle, sub: t.daily.firstThenSub },
      { id: 'emotions', e: '💬', c: '#C2255C', title: t.daily.wordsTitle, sub: t.daily.wordsSub },
      { id: 'calma', e: '🌬️', c: '#2F9E44', title: t.daily.calmTitle, sub: t.daily.calmSub },
      { id: 'timer', e: '⏱️', c: '#0EA5B7', title: t.home.timerTitle, sub: t.home.timerSub },
      { id: 'stelline', e: '⭐', c: '#E8A400', title: t.daily.starsTitle, sub: t.daily.starsSub },
      { id: 'storie', e: '📖', c: '#8E6CE0', title: t.home.storiesTitle, sub: t.home.storiesSub },
    ],
    learn: [
      { id: 'numeri', e: '🔢', c: '#F59F00', title: t.home.numbersTitle, sub: t.home.numbersSub },
      { id: 'confronta', e: '🐸', c: '#2F9E44', title: t.compare.title, sub: t.compare.homeSub },
      { id: 'piugrande', e: '🏆', c: '#F08C00', title: 'Il più grande, il più piccolo', sub: 'Tra tanti numeri, chi vince?', it: true },
      { id: 'amici', e: '🤝', c: '#E8590C', title: 'Gli amici del 10', sub: '…e poi del 100 e del 1000', it: true },
      { id: 'lettere', e: '🔢', c: '#2F9E44', title: t.lettere.title, sub: t.lettere.sub },
      { id: 'precsucc', e: '🚂', c: '#0C8599', title: t.prevNext.title, sub: t.prevNext.homeSub },
      { id: 'tabelline', e: '✖️', c: '#7048E8', title: t.home.tablesTitle, sub: t.home.tablesSub },
      { id: 'scomponi', e: '🧱', c: '#2F9E44', title: t.split.title, sub: t.split.homeSub },
      { id: 'orologio', e: '🕐', c: '#1C7ED6', title: t.daily.clockTitle, sub: t.daily.clockSub },
      { id: 'soldi', e: '💶', c: '#2F9E44', title: t.daily.moneyTitle, sub: t.daily.moneySub },
      { id: 'contrari', e: '↔️', c: '#C2255C', title: t.opposites.title, sub: t.opposites.homeSub },
      { id: 'primilettura', e: '📗', c: '#1C7ED6', title: 'Primi passi di lettura', sub: 'Frasi cortissime da leggere, una per pagina', it: true },
      { id: 'capisco', e: '🔎', c: '#0B7285', title: t.readUnd.title, sub: t.readUnd.homeSub },
      { id: 'rubrica', e: '📒', c: '#7048E8', title: t.rubricaSec.title, sub: t.rubricaSec.sub },
      { id: 'dettato', e: '✍️', c: '#C2255C', title: t.dettato.title, sub: t.dettato.sub },
      { id: 'glr', e: '🖼️', c: '#1C7ED6', title: 'Guarda, leggi, rispondi', sub: 'Chi? Cosa? Dove? Una domanda alla volta', it: true },
      { id: 'mie', e: '📷', c: '#E8590C', title: 'Le mie domande', sub: 'Le immagini e le domande scelte per te', it: true },
      { id: 'chi', e: '👤', c: '#1C7ED6', title: 'Solo «Chi?»', sub: 'Chi fa l’azione? Una persona o un animale', it: true },
      { id: 'cosafa', e: '🎬', c: '#7048E8', title: 'Solo «Cosa fa?»', sub: 'Osserva la scena e trova l’azione', it: true },
      { id: 'domande', e: '❓', c: '#7048E8', title: 'Cosa mi chiede la domanda?', sub: 'Chi, cosa, dove, quando…', it: true },
      { id: 'sillabe', e: '🔤', c: '#E03131', title: 'Le sillabe', sub: 'Unisci le sillabe per leggere', it: true },
      { id: 'doppie', e: '✏️', c: '#F08C00', title: 'Le doppie', sub: 'Una lettera o due?', it: true },
      { id: 'hoha', e: '✊', c: '#E8590C', title: 'Ho o o? Ha o a?', sub: 'La H che non si sente: ho, hai, ha, hanno', it: true },
      { id: 'femminile', e: '👩‍⚕️', c: '#C2255C', title: t.femTitle.title, sub: t.femTitle.sub },
      { id: 'prep', e: '🔗', c: '#0B7285', title: 'Le preposizioni', sub: 'di, a, da, in, con, su, per, tra, fra', it: true },
      { id: 'serve', e: '🔧', c: '#0B7285', title: t.serve.title, sub: t.serve.homeSub },
      { id: 'cuccioli', e: '🐣', c: '#F08C00', title: t.cuccioli.title, sub: t.cuccioli.sub },
      { id: 'nomi', e: '📝', c: '#7048E8', title: 'Classifica i nomi', sub: 'Persona, animale o cosa?', it: true },
      { id: 'giochi', e: '🎲', c: '#E8590C', title: t.games.title, sub: t.games.homeSub },
      { id: 'poesia', e: '🎭', c: '#C2255C', title: 'Imparo la poesia', sub: 'Un verso alla volta, finché la sai a memoria', it: true },
      { id: 'english', e: '🇬🇧', c: '#1C3F94', title: t.english.title, sub: t.english.homeSub },
    ],
  }
}

/** Le sezioni nascoste di un figlio (salvate nelle sue impostazioni) */
export function hiddenOf(settings: unknown): SectionId[] {
  const h = (settings as { hidden?: unknown } | null)?.hidden
  return Array.isArray(h) ? (h.filter(x => (SECTION_IDS as readonly string[]).includes(x)) as SectionId[]) : []
}
