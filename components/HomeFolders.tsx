'use client'
import { useEffect, useState } from 'react'
import { useT } from '@/lib/i18n'
import { FOLDERS, FOLDER_TXT, recentSections, markRecent, type Folder } from '@/lib/homeFolders'
import type { HomeCard, SectionId } from '@/lib/homeSections'
import { useSpeech } from '@/hooks/useSpeech'
import s from '@/app/page.module.css'

/** Le sezioni da poco nell'app: il bollino «nuovo» sulla cartella e sulla sezione */
const NEW: SectionId[] = ['dettato', 'rubrica', 'primilettura', 'cuccioli', 'lettere', 'mie', 'prep']

/** 🏠 La home a cartelle: «Di nuovo» (le ultime usate) e le cartelle con le sezioni visibili; una cartella con una sola sezione apre quella */
export default function HomeFolders({ cards, onOpen }: { cards: HomeCard[]; onOpen: (id: SectionId) => void }) {
  const { lang } = useT()
  const { speak } = useSpeech()
  const T = FOLDER_TXT[lang === 'fr' ? 'fr' : 'it']
  const [open, setOpen] = useState<Folder | null>(null)
  const [recent, setRecent] = useState<SectionId[]>([])
  useEffect(() => { setRecent(recentSections()) }, [cards])
  const go = (id: SectionId) => { markRecent(id); onOpen(id) }
  const byId = (id: SectionId) => cards.find(c => c.id === id)
  const inFolder = (f: Folder) => f.ids.map(byId).filter((c): c is HomeCard => !!c)

  if (open) {
    const list = inFolder(open)
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <button onClick={() => setOpen(null)} style={{ alignSelf: 'flex-start', minHeight: 48, padding: '0 16px', borderRadius: 14, border: '2px solid #D6DBF2', background: 'var(--card)', color: 'var(--text)', fontSize: 16, fontWeight: 900, fontFamily: 'inherit', cursor: 'pointer' }}>{T.back}</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: open.c, color: '#fff', borderRadius: 22, padding: 14 }}>
          <span style={{ fontSize: 40 }}>{open.e}</span>
          <div><div style={{ fontSize: 22, fontWeight: 900 }}>{T.name[open.id]}</div><div style={{ fontSize: 14, fontWeight: 700, opacity: 0.92 }}>{T.bud[open.id]}</div></div>
        </div>
        <div className={s.homeGrid}>
          {list.map(x => (
            <button key={x.id} className={s.featureCard} style={{ '--accent': open.c } as React.CSSProperties} onClick={() => go(x.id)}>
              <span className={s.featureEmoji}>{x.e}</span>
              <span className={s.featureTitle}>{x.title}{NEW.includes(x.id) && <span style={{ marginLeft: 6, fontSize: 11, fontWeight: 900, color: '#fff', background: open.c, borderRadius: 999, padding: '2px 7px', verticalAlign: 'middle' }}>{T.nuovo}</span>}</span>
              <span className={s.featureSub}>{x.sub}</span>
            </button>
          ))}
        </div>
      </div>
    )
  }
  const rec = recent.map(byId).filter((c): c is HomeCard => !!c).slice(0, 3)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {rec.length > 0 && (
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', alignItems: 'center', paddingBottom: 2 }}>
          <span style={{ flex: 'none', fontSize: 13, fontWeight: 900, color: 'var(--text-soft)' }}>{T.again}</span>
          {rec.map(x => (
            <button key={x.id} onClick={() => go(x.id)} style={{ flex: 'none', minHeight: 46, padding: '0 14px', borderRadius: 999, border: `3px solid ${(FOLDERS.find(f => f.ids.includes(x.id))?.c) ?? x.c}`, background: 'var(--card)', color: 'var(--text)', fontSize: 15, fontWeight: 900, fontFamily: 'inherit', cursor: 'pointer' }}>{x.e} {x.title}</button>
          ))}
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
        {FOLDERS.map(f => {
          const list = inFolder(f); if (!list.length) return null
          const fresh = list.some(x => NEW.includes(x.id))
          return (
            <button key={f.id} onClick={() => { if (list.length === 1) go(list[0].id); else { setOpen(f); speak(`${T.name[f.id]}. ${T.bud[f.id]}`) } }}
              style={{ position: 'relative', minHeight: 150, borderRadius: 24, border: 'none', background: f.c, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'flex-end', gap: 2, padding: 14, textAlign: 'left', fontFamily: 'inherit', cursor: 'pointer', boxShadow: `0 6px 0 color-mix(in srgb, ${f.c} 60%, #000)` }}>
              <span style={{ position: 'absolute', top: 10, right: 12, fontSize: 46 }}>{f.e}</span>
              {fresh && <span style={{ position: 'absolute', top: 10, left: 12, fontSize: 11, fontWeight: 900, background: '#fff', color: f.c, borderRadius: 999, padding: '3px 8px' }}>{T.nuovo}</span>}
              <b style={{ fontSize: 19, lineHeight: 1.15 }}>{T.name[f.id]}</b>
              <small style={{ fontSize: 13, fontWeight: 800, opacity: 0.92 }}>{T.acts(list.length)}</small>
            </button>
          )
        })}
      </div>
    </div>
  )
}
