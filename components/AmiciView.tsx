'use client'
import { useEffect, useRef, useState } from 'react'
import { autoStar } from '@/lib/stars'
import { hush } from '@/hooks/useSpeech'
import { mountAmici, AMICI_CSS } from '@/lib/games/amiciCore'
import { mountTedoAmici, TEDOAMICI_CSS } from '@/lib/games/tedoAmiciCore'
import { useScopedCss } from './GamesView'
import SectionTitle from './SectionTitle'

/** 🤝 Gli amici del 10 (e del 100 e del 1000), con il gioco 🐸 Tedo mangione. Nella demo le impostazioni sono sotto le attività. */
/** le attività: prima le carte grandi, poi dentro solo quella scelta (il numero è la posizione in amiciCore) */
const ACTS: { id: number | 'tedo'; e: string; t: string; c: string }[] = [
  { id: 0, e: '👀', t: 'Scopri', c: '#1C7ED6' },
  { id: 1, e: '🎯', t: 'Trova l’amico', c: '#C2255C' },
  { id: 2, e: '⤴️', t: 'Il salto di Tedo', c: '#2F9E44' },
  { id: 3, e: '🃏', t: 'Memory', c: '#7048E8' },
  { id: 4, e: '🧩', t: 'Completa', c: '#0C8599' },
  { id: 5, e: '💡', t: 'I trucchi', c: '#E8A400' },
  { id: 'tedo', e: '🐸', t: 'Tedo mangione', c: '#E8590C' },
]
const tile: React.CSSProperties = { minHeight: 118, border: 'none', borderRadius: 24, padding: '14px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, color: '#fff', textAlign: 'center', boxShadow: '0 5px 0 rgba(0,0,0,.2)', fontFamily: 'inherit', cursor: 'pointer' }

/** 🤝 Gli amici del 10 (e del 100 e del 1000), con il gioco 🐸 Tedo mangione. */
export default function AmiciView({ onBack, allowSettings = false }: { onBack: () => void; allowSettings?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const game = useRef<HTMLDivElement>(null)
  const [act, setAct] = useState<number | 'tedo' | null>(null)
  useScopedCss('sma10-css', AMICI_CSS)
  useScopedCss('smta-css', TEDOAMICI_CSS)
  useEffect(() => {
    if (act === null || act === 'tedo' || !box.current) return
    return mountAmici(box.current, { allowSettings, fold: allowSettings, tab: act, onWin: () => autoStar() })
  }, [allowSettings, act])
  // 🐸 il gioco: lo stesso numero per tutto il giro; se va bene, la coppia è imparata e si sale di livello
  useEffect(() => {
    if (act !== 'tedo' || !game.current) return
    // il gioco prende lo spazio che resta nello schermo, così Tedo si vede sempre (anche sui telefoni piccoli)
    const g = game.current
    const fit = () => { const top = g.getBoundingClientRect().top + window.scrollY; g.style.height = Math.max(380, window.innerHeight - (top - window.scrollY) - 12) + 'px' }
    g.scrollIntoView({ block: 'start' }); fit(); window.addEventListener('resize', fit)
    const stop = mountTedoAmici(g, { allowSettings, onWin: () => autoStar() })
    return () => { window.removeEventListener('resize', fit); stop() }
  }, [allowSettings, act])
  if (act === null) return (
    <>
      <SectionTitle emoji="🤝" title="Gli amici del 10" sub="…e poi del 100 e del 1000" onBack={() => { hush(); onBack() }} spot="amici" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {ACTS.map(a => (
          <button key={String(a.id)} style={{ ...tile, background: a.c }} onClick={() => { hush(); setAct(a.id); window.scrollTo(0, 0) }}>
            <span style={{ fontSize: 42, lineHeight: 1 }}>{a.e}</span>
            <b style={{ fontSize: 18, fontWeight: 900, lineHeight: 1.15 }}>{a.t}</b>
          </button>
        ))}
      </div>
    </>
  )
  const cur = ACTS.find(a => a.id === act)!
  return (
    <>
      {/* «Sei qui»: dove sono e come torno alle carte */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, borderRadius: 20, padding: '8px 10px', color: '#fff', background: cur.c }}>
        <button onClick={() => { hush(); setAct(null) }} aria-label="Torna alle carte"
          style={{ flex: 'none', minWidth: 52, minHeight: 52, border: 'none', borderRadius: 16, background: 'rgba(255,255,255,.22)', color: '#fff', fontSize: 22, fontWeight: 900, fontFamily: 'inherit', cursor: 'pointer' }}>←</button>
        <span style={{ fontSize: 18, fontWeight: 900, lineHeight: 1.2 }}>🤝 Amici<span style={{ opacity: 0.75, margin: '0 6px' }}>›</span>{cur.e} {cur.t}</span>
      </div>
      {act !== 'tedo' && <div key={String(act)} ref={box} className="sma10" style={{ display: 'flex', flexDirection: 'column', gap: 14 }} />}
      {act === 'tedo' && <div ref={game} className="smta" style={{ display: 'flex', flexDirection: 'column', gap: 10, height: 480, padding: 0 }} />}
    </>
  )
}

/** Area Genitore: i livelli aperti e gli aiuti, e le impostazioni di Tedo mangione, per il figlio scelto in alto */
export function AmiciSettingsPanel() {
  const box = useRef<HTMLDivElement>(null)
  const game = useRef<HTMLDivElement>(null)
  useScopedCss('sma10-css', AMICI_CSS)
  useScopedCss('smta-css', TEDOAMICI_CSS)
  useEffect(() => { if (!box.current) return; return mountAmici(box.current, { mode: 'parent' }) }, [])
  useEffect(() => { if (!game.current) return; return mountTedoAmici(game.current, { mode: 'parent' }) }, [])
  return (
    <>
      <div ref={box} className="sma10" style={{ display: 'flex', flexDirection: 'column', gap: 14 }} />
      <div style={{ fontSize: 17, fontWeight: 900, marginTop: 8 }}>🐸 Tedo mangione · Gli amici</div>
      <div ref={game} className="smta" style={{ display: 'flex', flexDirection: 'column', gap: 10, height: 'auto', padding: 0 }} />
    </>
  )
}

/** Area Genitore → 🎲 Giochi: le stesse impostazioni di Tedo mangione dei numeri (sono le stesse di «Gli amici del 10») */
export function TedoAmiciSettingsPanel() {
  const game = useRef<HTMLDivElement>(null)
  useScopedCss('smta-css', TEDOAMICI_CSS)
  useEffect(() => { if (!game.current) return; return mountTedoAmici(game.current, { mode: 'parent' }) }, [])
  return (
    <>
      <div style={{ fontSize: 17, fontWeight: 900, marginTop: 8 }}>🐸 Tedo mangione dei numeri</div>
      <div style={{ fontSize: 14, fontWeight: 700, color: '#545B88' }}>Sono le stesse impostazioni di «🤝 Gli amici del 10»: se le cambi qui, cambiano anche lì.</div>
      <div ref={game} className="smta" style={{ display: 'flex', flexDirection: 'column', gap: 10, height: 'auto', padding: 0 }} />
    </>
  )
}
