/**
 * I testi di "Leggo e capisco" scritti dal genitore: dividere il testo in pezzetti,
 * controllare il contenuto prima di salvarlo e trasformarlo nel formato delle storie.
 */
import type { RStory, QType } from './readStories'

/** right: la risposta giusta; more: le altre risposte giuste (facoltative, fino a 2); wrong: le sbagliate */
export interface ReadQuestion { t: QType; text: string; right: string; more?: string[]; wrong: string[]; ans: number; order?: string[] }
/** una domanda del quiz di ripasso: la giusta, le altre giuste (facoltative) e le sbagliate */
export interface QuizQuestion { q: string; right: string; more?: string[]; wrong: string[] }
/** una parola nuova: parola, spiegazione e, se c'è, l'emoji e la foto che si aprono quando il bambino la tocca */
export type ReadWord = [string, string, string?, string?]
export interface ReadContent { words: ReadWord[]; parts: { text: string[]; q: ReadQuestion | null; pic?: string; img?: string }[]; seq: string[]; quiz?: QuizQuestion[] }
export interface ReadTextRow { id: string; title: string; cover: string; content: ReadContent; child_id: string | null }
export const COVERS = ['📖', '📚', '🐶', '🐱', '🌳', '🚀', '🏰', '🐟', '🌍', '🍎', '⭐', '🦁']
const QTYPES: QType[] = ['chi', 'cosa', 'quanti', 'dove', 'quando', 'perche']

/** Le frasi di un testo: si va a capo dopo . ! ? … (anche con le virgolette) */
export function splitSentences(text: string): string[] {
  return text.replace(/\s+/g, ' ').trim().split(/(?<=[.!?…][»”"’)]?)\s+(?=\S)/).map(s => s.trim()).filter(Boolean)
}
/** Il testo in pezzetti: si rispettano i capoversi, e ogni pezzetto ha al massimo `max` frasi */
export function splitParts(text: string, max = 3): string[][] {
  const out: string[][] = []
  text.split(/\n\s*\n|\n/).map(p => p.trim()).filter(Boolean).forEach(par => {
    const ss = splitSentences(par)
    for (let i = 0; i < ss.length; i += max) out.push(ss.slice(i, i + max))
  })
  return out
}

/** Prima di salvare: solo quello che serve, con lunghezze ragionevoli */
export function cleanReadContent(raw: unknown): ReadContent {
  const c = (raw ?? {}) as Partial<ReadContent>
  const str = (x: unknown, n: number) => String(x ?? '').trim().slice(0, n)
  const parts = (Array.isArray(c.parts) ? c.parts : []).slice(0, 30).map(p => {
    const text = (Array.isArray(p?.text) ? p.text : []).map(x => str(x, 400)).filter(Boolean).slice(0, 8)
    const q = p?.q && str(p.q.text, 200) && str(p.q.right, 120) ? {
      t: (QTYPES.includes(p.q.t) ? p.q.t : 'cosa') as QType, text: str(p.q.text, 200), right: str(p.q.right, 120),
      more: (Array.isArray(p.q.more) ? p.q.more : []).map(x => str(x, 120)).filter(Boolean).slice(0, 9),
      wrong: (Array.isArray(p.q.wrong) ? p.q.wrong : []).map(x => str(x, 120)).filter(Boolean).slice(0, 9),
      ans: Math.max(0, Math.min(text.length - 1, Number(p.q.ans) || 0)),
      order: (Array.isArray(p.q.order) ? p.q.order : []).map(x => str(x, 120)).filter(Boolean).slice(0, 20),
    } : null
    const pic = str(p?.pic, 24), img = str(p?.img, 500)
    return { text, q: q && q.wrong.length ? q : null, ...(pic ? { pic } : {}), ...(/^https:\/\//.test(img) ? { img } : {}) }
  }).filter(p => p.text.length)
  const words = (Array.isArray(c.words) ? c.words : []).map(w => {
    const pic = str(w?.[2], 24), img = str(w?.[3], 500)
    return [str(w?.[0], 40), str(w?.[1], 200), ...(pic || /^https:\/\//.test(img) ? [pic] : []), ...(/^https:\/\//.test(img) ? [img] : [])] as ReadWord
  }).filter(w => w[0]).slice(0, 8)
  const seq = (Array.isArray(c.seq) ? c.seq : []).map(x => str(x, 120)).filter(Boolean).slice(0, 4)
  const quiz = (Array.isArray(c.quiz) ? c.quiz : []).slice(0, 10).map(x => ({
    q: str(x?.q, 200), right: str(x?.right, 120),
    more: (Array.isArray(x?.more) ? x.more : []).map(y => str(y, 120)).filter(Boolean).slice(0, 5),
    wrong: (Array.isArray(x?.wrong) ? x.wrong : []).map(y => str(y, 120)).filter(Boolean).slice(0, 6),
  })).filter(x => x.q && x.right && x.wrong.length)
  return { words, parts, seq, quiz }
}

/** Un testo del genitore nel formato delle storie già pronte (senza immagini: le scene usano la copertina) */
export function toStory(r: ReadTextRow): RStory {
  const c = cleanReadContent(r.content)
  return {
    id: r.id, cover: r.cover || '📖', title: r.title, guess: '', school: true,
    words: c.words.map(([w, d, pic, img]) => [pic || '📌', w, d, ...(img ? [img] : [])] as [string, string, string, string?]),
    parts: c.parts.map(p => ({
      scene: p.pic ?? '', img: p.img, text: p.text,
      q: p.q ? { t: p.q.t, text: p.q.text, ans: p.q.ans, opts: [{ e: '', text: p.q.right, ok: true }, ...(p.q.more ?? []).map(w => ({ e: '', text: w, ok: true })), ...p.q.wrong.map(w => ({ e: '', text: w }))] } : null,
    })),
    seq: c.seq.length >= 2 ? c.seq.map((s, i) => [String(i + 1), s] as [string, string]) : [],
    quiz: (c.quiz ?? []).map(x => ({ q: x.q, opts: [{ text: x.right, ok: true }, ...(x.more ?? []).map(t => ({ text: t, ok: true })), ...x.wrong.map(t => ({ text: t, ok: false }))] })),
  }
}
