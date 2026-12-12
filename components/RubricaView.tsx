'use client'
import { useEffect, useRef, useState } from 'react'
import { autoStar } from '@/lib/stars'
import { hush } from '@/hooks/useSpeech'
import { mountRubrica, RUBRICA_CSS, type RubricaLesson, type RubricaWord } from '@/lib/games/rubricaCore'
import { cleanReadContent, rowsForLang, MATERIE, materiaOf, type ReadTextRow } from '@/lib/readTexts'
import { useScopedCss } from './GamesView'
import SectionTitle from './SectionTitle'
import { useT } from '@/lib/i18n'

type Auto = { lessons: RubricaLesson[]; words: RubricaWord[] }

/** le parole difficili che ci sono già: dai testi di Leggo e capisco (del figlio scelto) e dalle poesie */
async function collect(demo: boolean, fr: boolean): Promise<{ auto: Auto; sign: Record<string, string> }> {
  const lessons: RubricaLesson[] = [], words: RubricaWord[] = []
  if (!demo) {
    try {
      const r = await fetch('/api/read-texts')
      if (r.ok) {
        const rows = rowsForLang(((await r.json()).items ?? []) as ReadTextRow[], fr ? 'fr' : 'it')
        rows.forEach(t => {
          const c = cleanReadContent(t.content); if (!c.words.length) return
          const id = 'txt-' + t.id
          const mat = MATERIE.find(m => m.id === materiaOf(c))!
          lessons.push({ id, t: t.title, e: t.cover || '📖', m: mat.e + ' ' + (fr ? mat.fr : mat.name) })
          c.words.forEach(([w, d, e, img]) => words.push({ w, d, e: e || '📌', ...(img ? { img } : {}), l: id }))
        })
      }
    } catch (_) { /* senza rete: restano le poesie e le parole scritte a mano */ }
  }
  if (!fr) try {
    const p = JSON.parse(localStorage.getItem('poesie') || '{}')
    ;(Array.isArray(p.list) ? p.list : []).forEach((x: { id: string; title: string; words?: [string, string][] }) => {
      if (!x.words?.length) return
      const id = 'poe-' + x.id
      lessons.push({ id, t: x.title, e: '🎭', m: 'Poesie' })
      x.words.forEach(([w, d]) => w && d && words.push({ w, d, e: '🎭', l: id }))
    })
  } catch (_) {}
  // i link firmati per le foto della famiglia (quelle dei testi e quelle scritte a mano nella rubrica)
  let mine: RubricaWord[] = []
  try { mine = JSON.parse(localStorage.getItem(fr ? 'rubrica_parole_fr' : 'rubrica_parole') || '{}').list ?? [] } catch (_) {}
  const urls = [...new Set([...words, ...mine].map(x => x.img).filter((u): u is string => !!u && /^https:\/\//.test(u)))]
  let sign: Record<string, string> = {}
  if (urls.length && !demo) {
    try { const r = await fetch('/api/qphotos?u=' + encodeURIComponent(JSON.stringify(urls))); if (r.ok) sign = (await r.json()).map ?? {} } catch (_) {}
  }
  return { auto: { lessons, words }, sign }
}

function useRubrica(demo: boolean, mode: 'child' | 'parent') {
  const box = useRef<HTMLDivElement>(null)
  const { lang } = useT()
  const fr = lang === 'fr'
  const [data, setData] = useState<{ auto: Auto; sign: Record<string, string> } | null>(null)
  useScopedCss('smr-css', RUBRICA_CSS)
  useEffect(() => { let off = false; setData(null); collect(demo, fr).then(d => { if (!off) setData(d) }); return () => { off = true } }, [demo, fr])
  useEffect(() => {
    if (!box.current || !data) return
    return mountRubrica(box.current, { demo, mode, lang: fr ? 'fr' : 'it', auto: data.auto, sign: data.sign, onWin: mode === 'child' ? () => autoStar() : undefined })
  }, [demo, mode, data, fr])
  return { box, ready: !!data }
}

/** 📒 La mia rubrica: le parole difficili dalla A alla Z o per lezione, con i quiz. Nella demo si vedono anche le impostazioni. */
export default function RubricaView({ onBack, demo = false }: { onBack: () => void; demo?: boolean }) {
  const { box, ready } = useRubrica(demo, demo ? 'parent' : 'child')
  const { t } = useT()
  return (
    <>
      <SectionTitle emoji="📒" title={t.rubricaSec.title} sub={t.rubricaSec.sub} onBack={() => { hush(); onBack() }} spot="rubrica" />
      {!ready && <p style={{ textAlign: 'center', fontWeight: 800 }}>…</p>}
      <div ref={box} className="smr" />
    </>
  )
}

/** Area Genitore: gli aiuti e i quiz, e la rubrica del figlio scelto in alto (qui si caricano anche le foto) */
export function RubricaSettingsPanel() {
  const { box, ready } = useRubrica(false, 'parent')
  return <>{!ready && <p style={{ textAlign: 'center', fontWeight: 800 }}>…</p>}<div ref={box} className="smr" /></>
}
