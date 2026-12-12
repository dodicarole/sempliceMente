'use client'
import { useState, useEffect, useRef, useMemo } from 'react'
import { useT } from '@/lib/i18n'
import { autoStar } from '@/lib/stars'
import { pickCelebration, type Celebration } from '@/lib/fun'
import { useSpeech, hush, wait } from '@/hooks/useSpeech'
import { READ_STORIES, READ_DEFAULTS, loadReadSettings, saveReadSettings, type RStory, type ReadSettings } from '@/lib/readStories'
import { toStory, rowsForLang, isAppImg, MATERIE, LIVELLI, lvName, lvDesc, type ReadTextRow } from '@/lib/readTexts'
import SectionTitle from './SectionTitle'
import Tedo from './Tedo'
import QText from './QText'
import { takeOpenHint } from '@/lib/deadlines'
import s from './ReadUnderstand.module.css'
import p from './NumbersSettingsPanel.module.css'

const QCOLOR: Record<string, [string, string]> = { chi: ['👤', '#1C7ED6'], cosa: ['❓', '#7048E8'], quanti: ['🔢', '#F08C00'], dove: ['📍', '#2F9E44'], quando: ['🕐', '#0B7285'], perche: ['💭', '#E64980'] }
const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }

/**
 * Leggo e capisco: storie brevi a pezzetti. Prima si anticipa, poi le parole nuove,
 * poi un pezzetto alla volta con una domanda; dopo un errore la frase con la risposta si illumina.
 * Alla fine si rimettono in ordine le immagini e si racconta la storia con "prima, poi, dopo, alla fine".
 */
export default function ReadUnderstandView({ onBack, allowSettings = false }: { onBack: () => void; allowSettings?: boolean }) {
  const { t, lang } = useT()
  const T = t.readUnd
  const stories = READ_STORIES[lang === 'fr' ? 'fr' : 'it']
  const [st, setSt] = useState<ReadSettings>(READ_DEFAULTS)
  const [story, setStory] = useState<RStory | null>(null)
  const [school, setSchool] = useState<RStory[]>([])
  const [mat, setMat] = useState<string | null>(null)   // la carta della materia aperta
  useEffect(() => { setSt(loadReadSettings()) }, [])
  useEffect(() => () => hush(), [])
  // I testi vengono mostrati solo dopo aver ottenuto i link firmati delle foto.
  // Così anche l'apertura diretta dal piano di lavoro usa la stessa versione completa.
  useEffect(() => {
    if (allowSettings) return
    let cancelled = false
    const load = async () => {
      try {
        const r = await fetch('/api/read-texts')
        if (!r.ok) return
        const j = await r.json()
        const rows = rowsForLang(j.items as ReadTextRow[] ?? [], lang)
        const rawStories = rows.map(toStory)
        const urls = [...new Set(rawStories.flatMap(x => [...x.parts.map(p => p.img), ...x.words.map(w => w[3])].filter((u): u is string => !!u && !isAppImg(u))))]
        let map: Record<string, string> = {}
        if (urls.length) {
          const photos = await fetch('/api/qphotos?u=' + encodeURIComponent(JSON.stringify(urls)))
          if (photos.ok) {
            const result = await photos.json()
            map = (result.map ?? {}) as Record<string, string>
          }
        }
        const list = rawStories.map(x => ({
          ...x,
          parts: x.parts.map(p => p.img ? { ...p, img: isAppImg(p.img) ? p.img : map[p.img] ?? '' } : p),
          words: x.words.map(w => (w[3] ? [w[0], w[1], w[2], isAppImg(w[3]) ? w[3] : map[w[3]] ?? ''] : w) as [string, string, string, string?]),
        }))
        if (cancelled) return
        setSchool(list)
        const a = takeOpenHint('capisco')
        const selected = a && list.find(x => x.id === a.item)
        if (selected) setStory(selected) // dal piano di lavoro: usa il testo già completo dei link firmati
      } catch (_) {
        // Se il caricamento fallisce, non mostriamo link privati non utilizzabili.
      }
    }
    void load()
    return () => { cancelled = true }
  }, [allowSettings, lang])
  return (
    <>
      <SectionTitle emoji="🔎" title={T.title} sub={T.homeSub} onBack={() => { hush(); story ? setStory(null) : mat && school.length ? setMat(null) : onBack() }} spot="capisco" />
      {story ? <Story key={story.id} story={story} st={st} onEnd={() => setStory(null)} /> : (
        <>
          <Shelf school={school} friends={stories} st={st} mat={mat} setMat={setMat} onOpen={setStory} fr={lang === 'fr'} />
          {allowSettings && <ReadUnderstandSettingsPanel onChange={setSt} />}
        </>
      )}
    </>
  )
}

/**
 * 📚 Lo scaffale: una carta grande per ogni materia che ha almeno un testo, più le storie degli amici.
 * Dentro: prima i testi del livello del bambino («Per te»), poi, se il genitore vuole, gli altri.
 */
function Shelf({ school, friends, st, mat, setMat, onOpen, fr }: { school: RStory[]; friends: RStory[]; st: ReadSettings; mat: string | null; setMat: (m: string | null) => void; onOpen: (x: RStory) => void; fr: boolean }) {
  const { t } = useT()
  const T = t.readUnd
  const mine = (x: RStory) => !x.livello || x.livello === st.livello
  const vis = (x: RStory) => st.altri || mine(x)
  const lv = (n?: number) => (n ? LIVELLI[n - 1] : null)
  const item = (x: RStory) => (
    <button key={x.id} className={s.story} onClick={() => onOpen(x)}>
      <span className={s.cover}>{x.cover}</span>
      <span><span className={s.storyTitle}>{x.title}</span><span className={s.storyInfo}>{T.parts(x.parts.length)}{lv(x.livello) ? ` · ${lv(x.livello)!.e} ${lvName(lv(x.livello)!, fr)}` : ''}</span></span>
    </button>
  )
  const shelves = [
    ...MATERIE.map(m => ({ id: m.id, e: m.e, name: fr ? m.fr : m.name, c: m.c, list: school.filter(x => (x.materia ?? 'varie') === m.id && vis(x)) })),
    { id: 'amici', e: '🐸', name: T.friendsStories.replace(/^\S+\s/, ''), c: '#0B7285', list: friends },
  ].filter(x => x.list.length)
  if (!school.length) return <>{friends.map(item)}</>   // senza testi di scuola: le storie degli amici, come prima
  const open = shelves.find(x => x.id === mat)
  if (!open) return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
      {shelves.map(x => (
        <button key={x.id} onClick={() => { hush(); setMat(x.id) }} style={{ minHeight: 118, border: 0, borderRadius: 24, background: x.c, color: '#fff', fontWeight: 900, fontSize: 18, fontFamily: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, boxShadow: '0 5px 0 rgba(0,0,0,.2)', padding: 10, textAlign: 'center', cursor: 'pointer' }}>
          <span style={{ fontSize: 38 }}>{x.e}</span>{x.name}
          <small style={{ fontWeight: 700, fontSize: 13, opacity: 0.92 }}>{x.list.length} {x.list.length === 1 ? (fr ? 'texte' : 'testo') : (fr ? 'textes' : 'testi')}</small>
        </button>
      ))}
    </div>
  )
  const top = open.id === 'amici' ? open.list : open.list.filter(mine), rest = open.id === 'amici' ? [] : open.list.filter(x => !mine(x))
  const me = lv(st.livello)
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, borderRadius: 20, padding: 6, background: open.c, color: '#fff', fontWeight: 900 }}>
        <button aria-label={fr ? 'Retour aux cartes' : 'Torna alle carte'} onClick={() => { hush(); setMat(null) }} style={{ width: 52, height: 52, border: 0, borderRadius: 16, background: 'rgba(255,255,255,.22)', color: '#fff', fontSize: 24, flex: 'none', cursor: 'pointer' }}>←</button>
        <span>🔎 {T.title} › {open.e} {open.name}</span>
      </div>
      {top.length > 0 && open.id !== 'amici' && me && <div className={s.sub} style={{ fontWeight: 900 }}>{me.e} {fr ? 'Pour toi' : 'Per te'}</div>}
      {top.map(item)}
      {rest.length > 0 && (
        <details open={!top.length} style={{ background: 'var(--card)', borderRadius: 18, padding: '10px 12px' }}>
          <summary style={{ fontWeight: 900, cursor: 'pointer', minHeight: 32 }}>📚 {fr ? 'Autres textes' : 'Altri testi'} ({rest.length})</summary>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>{rest.map(item)}</div>
        </details>
      )}
    </>
  )
}

function Story({ story, st, onEnd }: { story: RStory; st: ReadSettings; onEnd: () => void }) {
  const [pop, setPop] = useState<[string, string, string, string?] | null>(null)
  const openWord = (w: [string, string, string, string?]) => { setPop(w); speak(`${w[1]}. ${w[2]}`) }
  const { t } = useT()
  const { speak } = useSpeech()
  const T = t.readUnd
  const steps = useMemo(() => ['prima', ...(st.words && story.words.length ? ['parole'] : []), ...story.parts.map((_, i) => `pz${i}`), ...(story.seq.length >= 2 ? ['ordine'] : []), ...(story.quiz?.length ? ['quiz'] : []), 'racconto'], [story, st.words])
  const [si, setSi] = useState(0)
  const step = steps[si]
  const next = () => { hush(); setSi(i => i + 1) }
  useEffect(() => {
    if (step === 'prima') speak(story.guess ? `${story.title}. ${story.guess}` : story.title)
    if (step === 'ordine') speak(T.orderTitle)
  }, [step]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <div className={s.dots}>{steps.map((_, i) => <span key={i} className={i < si ? s.ok : i === si ? s.on : ''} />)}</div>
      <div className={s.card}>
        {step === 'prima' && (
          <>
            <div className={s.scene}>{story.cover}❓</div>
            <div className={s.h2}>{story.title}</div>
            {story.guess && <div className={s.sub}>{story.guess} {T.guessMore}</div>}
            <button className={`${s.btn} ${s.main}`} onClick={next}>{T.discover}</button>
            {/* per ripassare un'altra volta: solo il quiz */}
            {!!story.quiz?.length && <button className={s.btn} onClick={() => { hush(); setSi(steps.indexOf('quiz')) }}>{T.quizOnly}</button>}
          </>
        )}
        {step === 'parole' && (
          <>
            <div className={s.h2}>{T.newWords}</div>
            <div className={s.sub}>{T.newWordsSub}</div>
            <div className={s.words}>{story.words.map(([e, w, d]) => (
              <button key={w} className={s.word} onClick={() => openWord(story.words.find(x => x[1] === w)!)}><span className={s.wordE}>{story.words.find(x => x[1] === w)?.[3]?.includes('/sign/') ? <img src={story.words.find(x => x[1] === w)![3]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 10 }} /> : e}</span><span><span className={s.wordB}>{w}</span><span className={s.wordD}>{d}</span></span></button>
            ))}</div>
            <button className={`${s.btn} ${s.main}`} onClick={next}>{T.understood}</button>
          </>
        )}
        {step.startsWith('pz') && <Part key={step} story={story} index={+step.slice(2)} st={st} onNext={next} onWord={openWord} />}
        {pop && <WordPop w={pop} onClose={() => { hush(); setPop(null) }} />}
        {step === 'ordine' && <Order story={story} onDone={next} />}
        {step === 'quiz' && <Quiz story={story} onDone={next} />}
        {step === 'racconto' && <Retell story={story} onEnd={onEnd} />}
      </div>
    </>
  )
}

/* Un pezzetto: la scena, il testo (frasi da toccare, parole nuove sottolineate), la domanda */
function Part({ story, index, st, onNext, onWord }: { story: RStory; index: number; st: ReadSettings; onNext: () => void; onWord: (w: [string, string, string, string?]) => void }) {
  const { t } = useT()
  const { speak } = useSpeech()
  const T = t.readUnd
  const part = story.parts[index], q = part.q
  const isWhy = q?.t === 'perche'
  const ask = !!q && (!isWhy || st.why)
  const [reading, setReading] = useState<number | null>(null)
  const [answer, setAnswer] = useState(false)
  const [done, setDone] = useState(false)
  const run = useRef(0)
  // tutte le risposte giuste (possono essere più di una) e le sbagliate, quante ne chiede l'impostazione
  const opts = useMemo(() => { if (!q) return []; const oks = q.opts.filter(o => o.ok), bad = q.opts.filter(o => !o.ok); return shuffle([...oks, ...(story.school ? bad : shuffle(bad).slice(0, st.choices - 1))]) }, [q, st.choices, story.school])
  const okCount = opts.filter(o => o.ok).length
  const [found, setFound] = useState<string[]>([])
  const words = story.words.map(w => w[1].toLowerCase())

  // la voce legge le frasi una dopo l'altra, illuminando quella che legge
  const read = async () => {
    const my = ++run.current; hush(); setAnswer(false)
    for (let i = 0; i < part.text.length; i++) {
      if (my !== run.current) break
      setReading(i); await speak(part.text[i], { interrupt: false }); await wait(150)
    }
    if (my === run.current) { setReading(null); if (q && ask && !done) speak(q.text, { interrupt: false }) }
  }
  useEffect(() => { if (st.auto) { const h = setTimeout(read, 300); return () => clearTimeout(h) } else if (q && ask) speak(q.text) }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { run.current++ }, [])

  // una frase con le parole nuove sottolineate
  const sentence = (txt: string) => {
    const out: React.ReactNode[] = []
    txt.split(/(\s+)/).forEach((tok, k) => {
      const clean = tok.toLowerCase().replace(/[.,!?;:’']/g, '')
      out.push(words.includes(clean) ? <b key={k} className={s.w} onClick={e => { e.stopPropagation(); const w = story.words.find(x => x[1].toLowerCase() === clean); if (w) onWord(w) }}>{tok}</b> : tok)
    })
    return out
  }
  const choose = async (ok: boolean, el: HTMLElement, text = '') => {
    if (done || !q) return
    run.current++; setReading(null)
    // con più risposte giuste: ognuna diventa verde, e la domanda finisce quando le ha trovate tutte
    if (ok && okCount > 1) {
      if (found.includes(text)) return
      const f = [...found, text]; setFound(f)
      if (f.length < okCount) { speak(T.foundOne(f.length, okCount)); return }
      setDone(true); setAnswer(true); await speak(`${T.right} ${part.text[q.ans]}`); return
    }
    if (ok) { setDone(true); setAnswer(true); await speak(`${T.right} ${part.text[q.ans]}`) }
    else { el.classList.remove(s.wrong); void el.offsetWidth; el.classList.add(s.wrong); setAnswer(true); speak(isWhy ? T.hintWhyV : T.hintTextV) }
  }
  return (
    <>
      {part.img && part.img.includes('/sign/') ? <img src={part.img} alt="" style={{ width: '100%', maxHeight: 280, objectFit: 'contain', borderRadius: 20, background: 'var(--ground)' }} /> : null}
      {part.scene && <div className={s.scene}>{part.scene}</div>}
      <div className={s.text}>
        {part.text.map((x, i) => (
          <span key={i}><span className={`${s.s}${reading === i ? ` ${s.reading}` : ''}${answer && q && i === q.ans ? ` ${s.answer}` : ''}`} onClick={() => speak(x)}>{sentence(x)}</span>{' '}</span>
        ))}
      </div>
      <button className={`${s.btn} ${s.blue}`} onClick={read}>{T.listen}</button>
      {ask && q ? (
        <div className={s.q}>
          <span className={s.qtag} style={{ background: QCOLOR[q.t][1] }}>{QCOLOR[q.t][0]} {T.qt[q.t]}</span>
          <div className={s.qtext}><QText text={q.text} t={q.t} /></div>
          {okCount > 1 && <div className={s.sub}>✨ {T.findAll(okCount)}{found.length > 0 && !done ? ` (${found.length}/${okCount})` : ''}</div>}
          <div className={s.opts}>
            {opts.map(o => (
              <button key={o.text} className={`${s.opt}${(done && o.ok) || found.includes(o.text) ? ` ${s.right}` : ''}`} onClick={e => choose(!!o.ok, e.currentTarget, o.text)}>{o.e && <span className={s.optE}>{o.e}</span>}{o.text}</button>
            ))}
          </div>
          {answer && !done && <div className={s.hint}>{isWhy ? T.hintWhy : T.hintText}</div>}
        </div>
      ) : <div className={s.sub}>{T.noQuestion}</div>}
      {(done || !ask) && <button className={`${s.btn} ${s.main}`} onClick={onNext}>{T.next}</button>}
    </>
  )
}

/* Rimettere in ordine le immagini della storia: si toccano nell'ordine giusto */
function Order({ story, onDone }: { story: RStory; onDone: () => void }) {
  const { t } = useT()
  const { speak } = useSpeech()
  const T = t.readUnd
  const cards = useMemo(() => shuffle(story.seq.map((x, i) => ({ e: x[0], l: x[1], i }))), [story])
  const [k, setK] = useState(0)
  const tap = (c: { e: string; l: string; i: number }, el: HTMLElement) => {
    if (c.i < k) return
    if (c.i === k) { speak(c.l); setK(k + 1) } else { el.classList.remove(s.wrong); void el.offsetWidth; el.classList.add(s.wrong) }
  }
  return (
    <>
      <div className={s.h2}>{T.orderTitle}</div>
      <div className={s.sub}>{T.orderSub}</div>
      <div className={s.order}>
        {cards.map(c => (
          <button key={c.i} className={`${s.oimg}${c.i < k ? ` ${s.used}` : ''}`} aria-label={c.l} onClick={e => tap(c, e.currentTarget)}>
            {c.e}{c.i < k && <span className={s.n}>{c.i + 1}</span>}
          </button>
        ))}
      </div>
      {k === story.seq.length && <button className={`${s.btn} ${s.main}`} onClick={onDone}>{T.orderDone}</button>}
    </>
  )
}

/* 🧠 Il quiz di ripasso: una domanda alla volta; quelle sbagliate tornano una volta alla fine */
function Quiz({ story, onDone }: { story: RStory; onDone: () => void }) {
  const { t } = useT()
  const { speak } = useSpeech()
  const T = t.readUnd
  const [queue, setQueue] = useState(() => (story.quiz ?? []).map((q, i) => ({ ...q, i })))
  const [k, setK] = useState(0)
  const [found, setFound] = useState<string[]>([])
  const [missed, setMissed] = useState(false)
  const [score, setScore] = useState(0)
  const q = queue[k]
  const opts = useMemo(() => (q ? shuffle(q.opts) : []), [q])
  const oks = q ? q.opts.filter(o => o.ok).length : 0
  useEffect(() => { if (q) speak(q.q) }, [k]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!q) return (
    <>
      <div className={s.h2} style={{ textAlign: 'center' }}>🧠 {T.quizEnd(score, story.quiz?.length ?? 0)}</div>
      <button className={`${s.btn} ${s.main}`} onClick={onDone}>{T.next}</button>
    </>
  )
  const tap = async (o: { text: string; ok: boolean }, el: HTMLElement) => {
    if (found.length >= oks) return
    if (o.ok) {
      if (found.includes(o.text)) return
      const f = [...found, o.text]; setFound(f)
      if (f.length < oks) { speak(T.foundOne(f.length, oks)); return }
      if (!missed && q.i >= 0 && k < (story.quiz?.length ?? 0)) setScore(sc => sc + 1)
      await speak(T.right)
      setTimeout(() => { setFound([]); setMissed(false); setK(x => x + 1) }, 700)
    } else {
      el.classList.remove(s.wrong); void el.offsetWidth; el.classList.add(s.wrong)
      if (!missed) { setMissed(true); setQueue(qq => [...qq, { ...q, i: -1 }]) }     // tornerà alla fine, per ripassarla
      speak(T.quizRetry)
    }
  }
  return (
    <>
      <div className={s.h2}>🧠 {T.quizTitle} <span className={s.sub}>{k + 1} / {queue.length}</span></div>
      {q.i < 0 && <div className={s.sub}>🔁 {T.quizAgain}</div>}
      <div className={s.qtext}>{q.q}</div>
      {oks > 1 && <div className={s.sub}>✨ {T.findAll(oks)}</div>}
      <div className={s.opts}>
        {opts.map(o => <button key={o.text} className={`${s.opt}${found.includes(o.text) ? ` ${s.right}` : ''}`} onClick={e => tap(o, e.currentTarget)}>{o.text}</button>)}
      </div>
    </>
  )
}

/* Raccontare la storia con le parole guida; la festa di Tedo e una stellina */
function Retell({ story, onEnd }: { story: RStory; onEnd: () => void }) {
  const { t } = useT()
  const { speak } = useSpeech()
  const T = t.readUnd
  const [celeb, setCeleb] = useState<Celebration | null>(null)
  useEffect(() => { autoStar(); const c = pickCelebration(t); setCeleb(c); speak(c.phrase) }, []) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Tedo gag={celeb?.gag ?? null} />
      {story.seq.length < 2 && <div className={s.h2} style={{ textAlign: 'center' }}>{celeb?.phrase}</div>}
      {story.seq.length >= 2 && <>
      <div className={s.h2}>{T.retellTitle}</div>
      <div className={s.sub}>{T.retellSub}</div>
      <div className={s.retell}>{story.seq.map(([e, l], i) => (
        <div key={i} className={s.rt}><span className={s.rtE}>{e}</span><span><span className={s.rtB}>{T.lead[i]}…</span><span className={s.rtT}>{l}</span></span></div>
      ))}</div>
      <button className={`${s.btn} ${s.blue}`} onClick={() => speak(story.seq.map(([, l], i) => `${T.lead[i]}, ${l}`).join('. ') + '.')}>{T.retellListen}</button>
      </>}
      <button className={`${s.btn} ${s.main}`} onClick={onEnd}>{T.another}</button>
    </>
  )
}

/** Impostazioni (area Genitore; nella demo nell'elenco delle storie) */
export function ReadUnderstandSettingsPanel({ onChange }: { onChange?: (v: ReadSettings) => void }) {
  const { t, lang } = useT()
  const fr = lang === 'fr'
  const T = t.readUnd
  const [st, setSt] = useState<ReadSettings>(READ_DEFAULTS)
  const [saved, setSaved] = useState(false)
  useEffect(() => { setSt(loadReadSettings()) }, [])
  const set = (n: ReadSettings) => { setSt(n); saveReadSettings(n); setSaved(true); onChange?.(n) }
  const yn = (k: 'words' | 'why' | 'auto', label: string) => (
    <div className={p.group}>
      <span className={p.label}>{label}</span>
      <div className={p.chips}>{([[true, t.reading.yes], [false, t.reading.no]] as [boolean, string][]).map(([v, l]) => <button key={l} className={p.chip} aria-pressed={st[k] === v} onClick={() => set({ ...st, [k]: v })}>{l}</button>)}</div>
    </div>
  )
  return (
    <div className={p.panel} style={{ width: '100%', textAlign: 'left' }}>
      {yn('words', T.setWords)}
      <div className={p.group}>
        <span className={p.label}>{T.setChoices}</span>
        <div className={p.chips}>{([2, 3] as const).map(n => <button key={n} className={p.chip} aria-pressed={st.choices === n} onClick={() => set({ ...st, choices: n })}>{n}</button>)}</div>
      </div>
      {yn('why', T.setWhy)}
      {yn('auto', T.setAuto)}
      <div className={p.group}>
        <span className={p.label}>{fr ? '🌱 Son niveau : il voit d’abord ces textes' : '🌱 Il suo livello: vede per primi questi testi'}</span>
        <div className={p.chips}>{LIVELLI.map((l, i) => <button key={l.name} className={p.chip} aria-pressed={st.livello === i + 1} onClick={() => set({ ...st, livello: i + 1 })} title={lvDesc(l, fr)}>{l.e} {lvName(l, fr)}</button>)}</div>
        <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-soft)' }}>{LIVELLI[st.livello - 1] ? lvDesc(LIVELLI[st.livello - 1], fr) : ''}</span>
      </div>
      <div className={p.group}>
        <span className={p.label}>{fr ? '📚 Il voit aussi les textes des autres niveaux' : '📚 Vede anche i testi degli altri livelli'}</span>
        <div className={p.chips}>{([[true, t.reading.yes], [false, t.reading.no]] as [boolean, string][]).map(([v, l]) => <button key={l} className={p.chip} aria-pressed={st.altri === v} onClick={() => set({ ...st, altri: v })}>{l}</button>)}</div>
      </div>
      {saved && <div className={p.saved}>{t.common.saved}</div>}
    </div>
  )
}

/** La finestra della parola: la figura grande (foto o emoji), la parola e la spiegazione letta dalla voce */
function WordPop({ w, onClose }: { w: [string, string, string, string?]; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null)
  const { speak } = useSpeech()
  useEffect(() => { close.current?.focus(); const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [onClose])
  const photo = w[3] && w[3].includes('/sign/') ? w[3] : ''
  return (
    <div role="dialog" aria-modal="true" aria-label={w[1]} onClick={e => { if (e.target === e.currentTarget) onClose() }}
      style={{ position: 'fixed', inset: 0, background: 'rgba(20,23,51,.55)', display: 'grid', placeItems: 'center', padding: 20, zIndex: 60 }}>
      <div style={{ background: 'var(--card)', borderRadius: 30, padding: 18, width: 'min(420px,100%)', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 10, boxShadow: '0 20px 60px rgba(0,0,0,.3)' }}>
        <div style={{ height: 230, borderRadius: 22, background: 'var(--ground, #EDF0FB)', display: 'grid', placeItems: 'center', fontSize: 130, lineHeight: 1, overflow: 'hidden' }}>
          {photo ? <img src={photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} /> : (w[0] === '📌' ? '📖' : w[0])}
        </div>
        <b style={{ fontSize: 36, fontWeight: 900, lineHeight: 1.1 }}>{w[1]}</b>
        <p style={{ margin: 0, fontSize: 19, fontWeight: 700, color: 'var(--soft, #545B88)' }}>{w[2]}</p>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => speak(`${w[1]}. ${w[2]}`)} style={{ flex: 1, border: 0, borderRadius: 18, padding: 14, fontSize: 19, fontWeight: 900, background: '#5468D8', color: '#fff', fontFamily: 'inherit', cursor: 'pointer' }}>🔊 Ascolta</button>
          <button ref={close} onClick={onClose} style={{ flex: 1, borderRadius: 18, padding: 14, fontSize: 19, fontWeight: 900, background: 'var(--ground, #EDF0FB)', border: '2px solid #D6DBF2', fontFamily: 'inherit', cursor: 'pointer' }}>✕ Chiudi</button>
        </div>
      </div>
    </div>
  )
}
