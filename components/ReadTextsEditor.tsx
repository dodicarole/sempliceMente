'use client'
import { useState, useEffect, useCallback, useRef } from 'react'
import { useT } from '@/lib/i18n'
import { COVERS, MATERIE, LIVELLI, materiaOf, suggestLevel, isAppImg, splitParts, splitSentences, cleanReadContent, rowsForLang, lvName, lvDesc, type ReadContent, type ReadQuestion, type ReadTextRow, type QuizQuestion } from '@/lib/readTexts'
import type { QType } from '@/lib/readStories'
import s from './ReadUnderstand.module.css'

const QT: QType[] = ['chi', 'cosa', 'quanti', 'dove', 'quando', 'perche']
const QCOLOR: Record<string, string> = { chi: '#1C7ED6', cosa: '#7048E8', quanti: '#F08C00', dove: '#2F9E44', quando: '#0B7285', perche: '#E64980' }
const input: React.CSSProperties = { width: '100%', minHeight: 48, borderRadius: 14, border: '2px solid #D6DBF2', background: 'var(--ground)', color: 'var(--text)', padding: '8px 12px', fontSize: 16, fontWeight: 700, fontFamily: 'inherit' }
const chip = (on: boolean, c = 'var(--done)'): React.CSSProperties => ({ minHeight: 42, padding: '0 12px', borderRadius: 12, border: `2px solid ${on ? c : '#D6DBF2'}`, background: on ? c : 'var(--ground)', color: on ? '#fff' : 'var(--text)', fontSize: 15, fontWeight: 800, fontFamily: 'inherit', cursor: 'pointer' })

type Draft = { id?: string; title: string; cover: string; raw: string; content: ReadContent }
const EMPTY: Draft = { title: '', cover: '📖', raw: '', content: { words: [], parts: [], seq: [] } }

/**
 * Area Genitore: i testi della scuola per "Leggo e capisco".
 * Il genitore incolla il testo, l'app lo divide in pezzetti, e lui aggiunge le domande
 * (tipo, domanda, risposta giusta e sbagliate, la frase dove c'è la risposta), le parole nuove e i momenti.
 */
export default function ReadTextsEditor() {
  const { t, lang } = useT()
  const E = t.readUnd.ed
  const lg: 'it' | 'fr' = lang === 'fr' ? 'fr' : 'it'
  const [list, setList] = useState<ReadTextRow[]>([])
  const [draft, setDraftState] = useState<Draft | null>(null)
  const draftRef = useRef<Draft | null>(null)
  // ogni cambio parte dall'ultima versione (non da quella del momento in cui la pagina è stata disegnata)
  const setDraft = useCallback((d: Draft | null | ((prev: Draft | null) => Draft | null)) => {
    const next = typeof d === 'function' ? d(draftRef.current) : d
    draftRef.current = next; setDraftState(next)
  }, [])
  const msgRef = useRef<HTMLDivElement>(null)
  const [msg, setMsg] = useState('')
  const [pasting, setPasting] = useState(false)
  const [pasteTxt, setPasteTxt] = useState('')
  const [busy, setBusy] = useState(false)
  const reload = useCallback(async () => {
    try { const r = await fetch('/api/read-texts'); if (r.ok) setList(rowsForLang((await r.json()).items ?? [], lg)) } catch (_) {}
  }, [lg])
  useEffect(() => { reload() }, [reload])

  const content = draft?.content
  const setContent = (c: ReadContent) => setDraft(d => (d ? { ...d, content: c } : d))
  const setPart = (i: number, p: ReadContent['parts'][number]) => setDraft(d => (d ? { ...d, content: { ...d.content, parts: d.content.parts.map((x, j) => (j === i ? p : x)) } } : d))
  const fail = (m: string) => { setMsg(m); setTimeout(() => msgRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50) }

  const save = async () => {
    // prima si chiude il campo in cui si sta scrivendo, così anche l'ultima modifica entra nel salvataggio
    ;(document.activeElement as HTMLElement | null)?.blur?.()
    await new Promise(r => setTimeout(r, 30))
    const d = draftRef.current
    if (!d) return
    const content = { ...d.content, lang: d.content.lang ?? lg, livello: d.content.livello ?? suggestLevel(d.content).level, tag: (d.content.tag ?? '').trim() || undefined }
    if (!d.title.trim() || !content.parts.length) { fail(E.needs); return }
    const bad = content.parts.findIndex(p => p.q && (!p.q.text.trim() || !p.q.right.trim() || !p.q.wrong.some(w => w.trim())))
    const badQ = (content.quiz ?? []).findIndex(x => (x.q.trim() || x.right.trim() || x.wrong.some(w => w.trim())) && (!x.q.trim() || !x.right.trim() || !x.wrong.some(w => w.trim())))
    if (badQ >= 0) { fail(E.quizBad(badQ + 1)); return }
    if (bad >= 0) { const q = content.parts[bad].q!; fail(!q.text.trim() ? E.noQuestion(bad + 1) : !q.right.trim() ? E.noRight(bad + 1) : E.noWrong(bad + 1)); return }
    setBusy(true)
    const body = JSON.stringify({ title: d.title, cover: d.cover, content })
    const r = await fetch(d.id ? `/api/read-texts/${d.id}` : '/api/read-texts', { method: d.id ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body }).catch(() => null)
    setBusy(false)
    if (!r) { fail(E.offline); return }
    if (r.status === 401) { fail(E.sessionOver); return }
    if (!r.ok) { fail((await r.json().catch(() => ({})))?.error ?? '!'); return }
    setDraft(null); setMsg(E.saved); reload()
  }
  const remove = async (x: ReadTextRow) => {
    if (!confirm(E.confirmRemove(x.title))) return
    await fetch(`/api/read-texts/${x.id}`, { method: 'DELETE' }).catch(() => {})
    reload()
  }

  if (!draft) return (
    <div className={s.card}>
      <div className={s.h2}>{E.title}</div>
      <div className={s.sub}>{E.hint}</div>
      {msg && <div className={s.sub} style={{ color: 'var(--done)' }}>{msg}</div>}
      {list.length === 0 && <div className={s.sub}>{E.empty}</div>}
      {list.map(x => (
        <div key={x.id} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--ground)', borderRadius: 16, padding: '8px 12px' }}>
          <span style={{ fontSize: 28 }}>{x.cover}</span>
          <span style={{ flex: 1, fontSize: 16, fontWeight: 800 }}>{x.title}
            <span style={{ display: 'block', fontSize: 13, fontWeight: 700, color: 'var(--text-soft)' }}>
              {(() => { const m = MATERIE.find(z => z.id === materiaOf(x.content))!, l = x.content?.livello ? LIVELLI[x.content.livello - 1] : null; return `${m.e} ${lg === 'fr' ? m.fr : m.name}${l ? ` · ${l.e} ${lvName(l, lg === 'fr')}` : ''}${x.content?.tag ? ` · 🏷️ ${x.content.tag}` : ''}` })()}
            </span>
          </span>
          <button style={chip(false)} onClick={() => setDraft({ id: x.id, title: x.title, cover: x.cover, raw: '', content: x.content })} aria-label={E.edit}>{E.edit}</button>
          <button style={chip(false)} onClick={() => remove(x)} aria-label={E.remove}>{E.remove}</button>
        </div>
      ))}
      <button className={`${s.btn} ${s.main}`} onClick={() => { setMsg(''); setDraft({ ...EMPTY, content: { words: [], parts: [], seq: [], lang: lg } }) }}>{E.add}</button>
      {/* 📥 una lezione preparata con "Nuova lezione dalla foto": si incolla, e la bozza si riempie da sola (poi si controlla e si salva) */}
      <button className={s.btn} onClick={() => setPasting(p => !p)}>{E.pasteBtn}</button>
      {pasting && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span className={s.sub}>{E.pasteHint}</span>
          <textarea style={{ ...input, minHeight: 120, fontSize: 13 }} value={pasteTxt} onChange={e => setPasteTxt(e.target.value)} placeholder={E.pastePh} />
          <button className={`${s.btn} ${s.main}`} onClick={() => {
            try {
              const raw = pasteTxt.slice(pasteTxt.indexOf('{'), pasteTxt.lastIndexOf('}') + 1)
              const j = JSON.parse(raw)
              const content = cleanReadContent({ ...(j.content ?? {}), materia: j.materia ?? j.content?.materia, livello: j.livello ?? j.content?.livello, tag: j.tag ?? j.content?.tag, lang: lg })
              if (!content.parts.length) throw new Error('vuota')
              setDraft({ ...EMPTY, title: String(j.title ?? '').slice(0, 80), cover: COVERS.includes(j.cover) ? j.cover : '📖', content })
              setPasting(false); setPasteTxt(''); setMsg(E.pasteOk)
            } catch (_) { setMsg(E.pasteBad) }
          }}>{E.pasteGo}</button>
        </div>
      )}
    </div>
  )

  return (
    <div className={s.card}>
      {/* titolo e icona */}
      <label className={s.sub}>{E.nameLab}</label>
      <input style={input} value={draft.title} maxLength={80} placeholder={E.namePh} onChange={e => setDraft({ ...draft, title: e.target.value })} />
      <label className={s.sub}>{E.coverLab}</label>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{COVERS.map(c => <button key={c} style={{ ...chip(draft.cover === c), fontSize: 22, width: 46, padding: 0 }} onClick={() => setDraft({ ...draft, cover: c })}>{c}</button>)}</div>

      {/* 📚 materia, 🌱 livello (con il suggerimento dell'app) e 🏷️ etichetta solo per il genitore */}
      <label className={s.sub}>{lg === 'fr' ? '📚 Matière' : '📚 Materia'}</label>
      <select style={input} value={materiaOf(draft.content)} onChange={e => setDraft({ ...draft, content: { ...draft.content, materia: e.target.value as ReadContent['materia'] } })}>
        {MATERIE.map(m => <option key={m.id} value={m.id}>{m.e} {lg === 'fr' ? m.fr : m.name}</option>)}
      </select>
      <label className={s.sub}>{lg === 'fr' ? '🌱 Niveau' : '🌱 Livello'}</label>
      {(() => { const sg = suggestLevel(draft.content), cur = draft.content.livello; return (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
            {LIVELLI.map((l, i) => <button key={l.name} style={{ ...chip(cur === i + 1), minHeight: 52, fontSize: 14, lineHeight: 1.15 }} onClick={() => setDraft({ ...draft, content: { ...draft.content, livello: i + 1 } })}>{l.e} {lvName(l, lg === 'fr')}<span style={{ display: 'block', fontSize: 11, fontWeight: 700, opacity: 0.85 }}>{lvDesc(l, lg === 'fr')}</span></button>)}
          </div>
          {draft.content.parts.length > 0 && <div className={s.sub} style={{ fontSize: 13 }}>{lg === 'fr' ? '💡 L’app suggère ' : '💡 L’app suggerisce '}<b>{LIVELLI[sg.level - 1].e} {lvName(LIVELLI[sg.level - 1], lg === 'fr')}</b>{lg === 'fr' ? ` : phrases d’environ ${sg.avg} mots, ${sg.words} mots nouveaux.` : `: frasi di circa ${sg.avg} parole, ${sg.words} parole nuove.`}{!cur && <> <button style={{ ...chip(false), minHeight: 32, fontSize: 13 }} onClick={() => setDraft({ ...draft, content: { ...draft.content, livello: sg.level } })}>{lg === 'fr' ? 'Utiliser celui-ci' : 'Usa questo'}</button></>}{cur && cur !== sg.level && <i>{lg === 'fr' ? ' · c’est vous qui l’avez choisi' : ' · l’hai scelto tu'}</i>}</div>}
        </>
      ) })()}
      <label className={s.sub}>{lg === 'fr' ? '🏷️ Étiquette rien que pour vous (facultative, l’enfant ne la voit pas)' : '🏷️ Etichetta solo per te (facoltativa, il bambino non la vede)'}</label>
      <input style={input} maxLength={40} value={draft.content.tag ?? ''} placeholder={lg === 'fr' ? 'ex. livre de CE2, contrôle du 15' : 'es. libro di terza, verifica del 15'} onChange={e => setDraft({ ...draft, content: { ...draft.content, tag: e.target.value } })} />

      {/* il testo: si incolla e si divide in pezzetti */}
      <label className={s.sub}>{E.textLab}</label>
      <textarea style={{ ...input, minHeight: 130, resize: 'vertical', lineHeight: 1.5 }} value={draft.raw} placeholder={E.textPh} onChange={e => setDraft({ ...draft, raw: e.target.value })} />
      <button className={`${s.btn} ${s.blue}`} disabled={!draft.raw.trim()} onClick={() => { if (!content) return; const had = content.parts.some(p => p.q); if (had && !confirm(E.resplitAsk)) return; setContent({ ...content, parts: splitParts(draft.raw).map((text, i) => ({ text, q: content.parts[i]?.q ? { ...content.parts[i].q!, ans: Math.min(content.parts[i].q!.ans, Math.max(0, text.length - 1)) } : null })) }) }}>{E.split}</button>

      {/* i pezzetti, ognuno con la sua domanda */}
      {content && content.parts.length > 0 && <div className={s.h2} style={{ fontSize: 18 }}>{E.partsLab}</div>}
      {content?.parts.map((p, i) => (
        <div key={i} style={{ border: '2px solid #D6DBF2', borderRadius: 18, padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <b>{E.partN(i + 1)}</b>
            <button style={chip(false)} onClick={() => setContent({ ...content, parts: content.parts.filter((_, j) => j !== i) })} aria-label={E.remove}>{E.remove}</button>
          </div>
          <PartPhoto img={p.img} onChange={img => setPart(i, { ...p, img })} />
          <input style={{ ...input, fontSize: 28 }} defaultValue={p.pic ?? ''} maxLength={24} placeholder={E.picPh} aria-label={E.picPh}
            onBlur={e => setPart(i, { ...p, pic: e.target.value.trim() || undefined })} />
          <textarea key={p.text.join(' ')} style={{ ...input, minHeight: 80, resize: 'vertical', lineHeight: 1.5 }} defaultValue={p.text.join(' ')} placeholder={E.partPh}
            onBlur={e => { const text = splitSentences(e.target.value); setPart(i, { ...p, text, q: p.q ? { ...p.q, ans: Math.min(p.q.ans, Math.max(0, text.length - 1)) } : null }) }} />
          {!p.q ? (
            <button style={chip(false)} onClick={() => setPart(i, { ...p, q: { t: 'chi', text: '', right: '', wrong: ['', ''], ans: 0 } })}>{E.addQ}</button>
          ) : (
            <QuestionEditor q={p.q} sentences={p.text} onChange={q => setPart(i, { ...p, q })} onRemove={() => setPart(i, { ...p, q: null })} />
          )}
        </div>
      ))}

      {/* parole nuove e momenti della storia (facoltativi) */}
      {content && content.parts.length > 0 && (
        <>
          <label className={s.sub}>{E.wordsLab}</label>
          {content.words.map((w, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: 8, borderRadius: 14, border: '2px solid #E3E7F5' }}>
              <div style={{ display: 'flex', gap: 6 }}>
                <input style={{ ...input, flex: '0 0 56px', textAlign: 'center', fontSize: 22 }} value={w[2] ?? ''} placeholder="🙂" maxLength={8} aria-label="Emoji della parola" onChange={e => setContent({ ...content, words: content.words.map((x, j) => (j === i ? [x[0], x[1], e.target.value, x[3]] : x)) })} />
                <input style={{ ...input, flex: '0 0 30%' }} value={w[0]} placeholder={E.wordPh} maxLength={40} onChange={e => setContent({ ...content, words: content.words.map((x, j) => (j === i ? [e.target.value, x[1], x[2], x[3]] : x)) })} />
                <input style={input} value={w[1]} placeholder={E.defPh} maxLength={200} onChange={e => setContent({ ...content, words: content.words.map((x, j) => (j === i ? [x[0], e.target.value, x[2], x[3]] : x)) })} />
                <button style={chip(false)} onClick={() => setContent({ ...content, words: content.words.filter((_, j) => j !== i) })} aria-label="✕">✕</button>
              </div>
              {/* la figura che si apre quando il bambino tocca la parola: una foto vera, se l'emoji non basta */}
              <PartPhoto img={w[3]} onChange={img => setContent({ ...content, words: content.words.map((x, j) => (j === i ? [x[0], x[1], x[2] ?? '', img] : x)) })} />
            </div>
          ))}
          {content.words.length < 8 && <button style={chip(false)} onClick={() => setContent({ ...content, words: [...content.words, ['', '']] })}>{E.addWord}</button>}
          <label className={s.sub}>{E.seqLab}</label>
          {[0, 1, 2, 3].map(i => (
            <input key={i} style={input} value={content.seq[i] ?? ''} placeholder={E.seqPh(i + 1)} maxLength={120}
              onChange={e => { const seq = [...content.seq]; seq[i] = e.target.value; setContent({ ...content, seq: seq.map(x => x ?? '') }) }} />
          ))}
          {/* 🧠 il quiz di ripasso: domande sulla lezione, con le risposte ✅ / ❌ */}
          <label className={s.sub}>{E.quizLab}</label>
          {(content.quiz ?? []).map((qq, i) => (
            <QuizEditor key={i} q={qq} n={i + 1}
              onChange={v => setContent({ ...content, quiz: (content.quiz ?? []).map((x, j) => (j === i ? v : x)) })}
              onRemove={() => setContent({ ...content, quiz: (content.quiz ?? []).filter((_, j) => j !== i) })} />
          ))}
          {(content.quiz ?? []).length < 10 && <button style={chip(false)} onClick={() => setContent({ ...content, quiz: [...(content.quiz ?? []), { q: '', right: '', wrong: ['', ''] }] })}>{E.quizAdd}</button>}
        </>
      )}
      {msg && <div ref={msgRef} className={s.sub} style={{ color: '#C92A2A', background: '#FFF0F0', borderRadius: 12, padding: '10px 12px', fontWeight: 800 }}>⚠️ {msg}</div>}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button className={`${s.btn} ${s.main}`} disabled={busy} onClick={save}>{E.save}</button>
        <button className={s.btn} onClick={() => { setDraft(null); setMsg('') }}>{E.cancel}</button>
      </div>
    </div>
  )
}

/* le risposte di una domanda come elenco { testo, giusta? }: la prima giusta resta "right", le altre giuste "more", le sbagliate "wrong" */
type Answer = { text: string; ok: boolean }
function answersOf(q: ReadQuestion): Answer[] {
  const def: Answer[] = [{ text: q.right, ok: true }, ...(q.more ?? []).map(t => ({ text: t, ok: true })), ...q.wrong.map(t => ({ text: t, ok: false }))]
  // se c'è l'ordine scritto, le risposte restano al loro posto anche quando si cambia ✅ / ❌
  if (!q.order || q.order.length !== def.length) return def
  const oks = [q.right, ...(q.more ?? [])], wr = [...q.wrong], out: Answer[] = []
  for (const t of q.order) {
    const i = oks.indexOf(t); if (i >= 0) { out.push({ text: t, ok: true }); oks.splice(i, 1); continue }
    const j = wr.indexOf(t); if (j >= 0) { out.push({ text: t, ok: false }); wr.splice(j, 1); continue }
    return def
  }
  return out
}
function fromAnswers(q: ReadQuestion, list: Answer[]): ReadQuestion {
  const oks = list.filter(a => a.ok).map(a => a.text), wr = list.filter(a => !a.ok).map(a => a.text)
  // la prima risposta giusta non vuota è quella principale (le righe vuote non contano)
  oks.sort((a, b) => Number(!a.trim()) - Number(!b.trim()))
  // l'ordine sullo schermo resta quello scritto: si salva anche la posizione di ogni risposta
  return { ...q, right: oks[0] ?? '', more: oks.slice(1), wrong: wr, order: list.map(a => a.text) }
}

/* La domanda di un pezzetto: tipo, testo, risposte e la frase con la risposta */
function QuestionEditor({ q, sentences, onChange, onRemove }: { q: ReadQuestion; sentences: string[]; onChange: (q: ReadQuestion) => void; onRemove: () => void }) {
  const { t } = useT()
  const E = t.readUnd.ed
  return (
    <div style={{ background: 'var(--ground)', borderRadius: 14, padding: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <span className={s.sub}>{E.qTypeLab}</span>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{QT.map(x => <button key={x} style={chip(q.t === x, QCOLOR[x])} onClick={() => onChange({ ...q, t: x })}>{t.readUnd.qt[x]}</button>)}</div>
      <input style={input} value={q.text} placeholder={E.qTextPh} aria-label={E.qText} maxLength={200} onChange={e => onChange({ ...q, text: e.target.value })} />
      <span className={s.sub}>{E.answersLab}</span>
      {answersOf(q).map((x, i, all) => (
        <div key={i} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <input style={{ ...input, flex: 1 }} value={x.text} placeholder={E.answerPh} maxLength={120}
            onChange={e => onChange(fromAnswers(q, all.map((y, k) => (k === i ? { ...y, text: e.target.value } : y))))} />
          {/* un tocco cambia: giusta ↔ sbagliata */}
          <button style={{ ...chip(false), background: x.ok ? 'var(--done)' : '#FFE3E3', color: x.ok ? '#fff' : '#C92A2A', borderColor: x.ok ? 'var(--done)' : '#FFC9C9', whiteSpace: 'nowrap' }}
            aria-label={x.ok ? E.isRight : E.isWrong} onClick={() => onChange(fromAnswers(q, all.map((y, k) => (k === i ? { ...y, ok: !y.ok } : y))))}>{x.ok ? E.isRight : E.isWrong}</button>
          {all.length > 2 && <button style={chip(false)} aria-label="✕" onClick={() => onChange(fromAnswers(q, all.filter((_, k) => k !== i)))}>✕</button>}
        </div>
      ))}
      {answersOf(q).length < 10 && <button style={chip(false)} onClick={() => onChange(fromAnswers(q, [...answersOf(q), { text: '', ok: false }]))}>{E.addAnswer}</button>}
      <span className={s.sub} style={{ fontSize: 13 }}>{E.answersHint}</span>
      <span className={s.sub}>{E.ansLab}</span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {sentences.map((x, i) => (
          <button key={i} onClick={() => onChange({ ...q, ans: i })}
            style={{ textAlign: 'left', borderRadius: 12, border: `2px solid ${q.ans === i ? '#E0A800' : '#D6DBF2'}`, background: q.ans === i ? '#FFE066' : 'var(--card)', color: q.ans === i ? '#1F2147' : 'var(--text)', padding: '8px 10px', fontSize: 15, fontWeight: 700, fontFamily: 'inherit', cursor: 'pointer' }}>{x}</button>
        ))}
      </div>
      <button style={chip(false)} onClick={onRemove}>{E.removeQ}</button>
    </div>
  )
}

/* Una domanda del quiz di ripasso: il testo e le risposte, ognuna ✅ giusta o ❌ sbagliata (come nelle domande dei pezzetti) */
function QuizEditor({ q, n, onChange, onRemove }: { q: QuizQuestion; n: number; onChange: (q: QuizQuestion) => void; onRemove: () => void }) {
  const { t } = useT()
  const E = t.readUnd.ed
  const list = [{ text: q.right, ok: true }, ...(q.more ?? []).map(x => ({ text: x, ok: true })), ...q.wrong.map(x => ({ text: x, ok: false }))]
  const set = (l: { text: string; ok: boolean }[]) => { const oks = l.filter(a => a.ok).map(a => a.text).sort((a, b) => Number(!a.trim()) - Number(!b.trim())); onChange({ q: q.q, right: oks[0] ?? '', more: oks.slice(1), wrong: l.filter(a => !a.ok).map(a => a.text) }) }
  return (
    <div style={{ border: '2px solid var(--line, #D6DBF2)', borderRadius: 16, padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ display: 'flex', gap: 6 }}>
        <input style={{ ...input, flex: 1 }} value={q.q} placeholder={E.quizQ(n)} maxLength={200} onChange={e => onChange({ ...q, q: e.target.value })} />
        <button style={chip(false)} aria-label="✕" onClick={onRemove}>✕</button>
      </div>
      {list.map((a, i) => (
        <div key={i} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <input style={{ ...input, flex: 1 }} value={a.text} placeholder={E.answerPh} maxLength={120} onChange={e => set(list.map((x, k) => (k === i ? { ...x, text: e.target.value } : x)))} />
          <button style={{ ...chip(false), background: a.ok ? 'var(--done)' : '#FFE3E3', color: a.ok ? '#fff' : '#C92A2A', borderColor: a.ok ? 'var(--done)' : '#FFC9C9', whiteSpace: 'nowrap' }}
            onClick={() => set(list.map((x, k) => (k === i ? { ...x, ok: !x.ok } : x)))}>{a.ok ? E.isRight : E.isWrong}</button>
          {list.length > 2 && <button style={chip(false)} aria-label="✕" onClick={() => set(list.filter((_, k) => k !== i))}>✕</button>}
        </div>
      ))}
      {list.length < 8 && <button style={chip(false)} onClick={() => set([...list, { text: '', ok: false }])}>{E.addAnswer}</button>}
    </div>
  )
}

/** 📷 La foto di un pezzetto: rimpicciolita e caricata nello spazio privato della famiglia (come in «Le mie domande») */
function PartPhoto({ img, onChange }: { img?: string; onChange: (u: string | undefined) => void }) {
  const [preview, setPreview] = useState(img && isAppImg(img) ? img : '')
  const [busy, setBusy] = useState(false)
  const pick = async (f?: File) => {
    if (!f) return
    setBusy(true)
    try {
      const bmp = await createImageBitmap(f), k = Math.min(1, 1200 / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas')
      c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k); c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height)
      const blob = await new Promise<Blob | null>(r => c.toBlob(r, 'image/jpeg', 0.85)); if (!blob) throw new Error('foto')
      const fd = new FormData(); fd.append('file', new File([blob], 'foto.jpg', { type: 'image/jpeg' }))
      const r = await fetch('/api/qphotos', { method: 'POST', body: fd }); if (!r.ok) throw new Error('upload')
      const j = await r.json(); setPreview(j.signed); onChange(j.url)
    } catch (_) { alert(document.documentElement.lang === 'fr' ? 'La photo ne s’est pas chargée : vérifiez la connexion et réessayez.' : 'La foto non si è caricata: controlla la connessione e riprova.') }
    setBusy(false)
  }
  const lab: React.CSSProperties = { flex: 1, minHeight: 46, borderRadius: 12, border: '2px dashed #5468D8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#5468D8', cursor: 'pointer' }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {preview ? <img src={preview} alt="" style={{ width: '100%', maxHeight: 200, objectFit: 'contain', borderRadius: 14 }} /> : img ? <span style={{ fontWeight: 800 }}>📷 Foto aggiunta ✓</span> : null}
      <div style={{ display: 'flex', gap: 8 }}>
        <label style={lab}>{busy ? '…' : '📷 Scatta'}<input type="file" accept="image/*" capture="environment" hidden onChange={e => pick(e.target.files?.[0])} /></label>
        <label style={lab}>{busy ? '…' : '🖼️ Galleria'}<input type="file" accept="image/*" hidden onChange={e => pick(e.target.files?.[0])} /></label>
        {img && <button type="button" onClick={() => { if (img && !isAppImg(img)) fetch('/api/qphotos?u=' + encodeURIComponent(img), { method: 'DELETE' }).catch(() => {}); setPreview(''); onChange(undefined) }} style={{ minWidth: 46, borderRadius: 12, border: '2px solid #D6DBF2', background: 'var(--card)', cursor: 'pointer' }} aria-label="Togli la foto">🗑️</button>}
      </div>
    </div>
  )
}
