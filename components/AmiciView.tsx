'use client'
import { useEffect, useRef, useState } from 'react'
import { autoStar } from '@/lib/stars'
import { hush } from '@/hooks/useSpeech'
import { mountAmici, AMICI_CSS } from '@/lib/games/amiciCore'
import { mountTedoAmici, TEDOAMICI_CSS } from '@/lib/games/tedoAmiciCore'
import { useScopedCss } from './GamesView'
import SectionTitle from './SectionTitle'

/** 🤝 Gli amici del 10 (e del 100 e del 1000), con il gioco 🐸 Tedo mangione. Nella demo le impostazioni sono sotto le attività. */
export default function AmiciView({ onBack, allowSettings = false }: { onBack: () => void; allowSettings?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const game = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<'esercizi' | 'tedo'>('esercizi')
  useScopedCss('sma10-css', AMICI_CSS)
  useScopedCss('smta-css', TEDOAMICI_CSS)
  useEffect(() => {
    if (mode !== 'esercizi' || !box.current) return
    return mountAmici(box.current, { allowSettings, onWin: () => autoStar() })
  }, [allowSettings, mode])
  // 🐸 il gioco: lo stesso numero per tutto il giro; se va bene, la coppia è imparata e si sale di livello
  useEffect(() => {
    if (mode !== 'tedo' || !game.current) return
    // il gioco prende lo spazio che resta nello schermo, così Tedo si vede sempre (anche sui telefoni piccoli)
    const g = game.current
    const fit = () => { const top = g.getBoundingClientRect().top + window.scrollY; g.style.height = Math.max(380, window.innerHeight - (top - window.scrollY) - 12) + 'px' }
    g.scrollIntoView({ block: 'start' }); fit(); window.addEventListener('resize', fit)
    const stop = mountTedoAmici(g, { allowSettings, onWin: () => autoStar() })
    return () => { window.removeEventListener('resize', fit); stop() }
  }, [allowSettings, mode])
  const tab = (m: 'esercizi' | 'tedo', label: string) => (
    <button onClick={() => { hush(); setMode(m) }} aria-pressed={mode === m}
      style={{ minHeight: 52, borderRadius: 16, border: `2px solid ${mode === m ? '#E8590C' : '#D6DBF2'}`, background: mode === m ? '#E8590C' : 'var(--card)', color: mode === m ? '#fff' : 'var(--text)', fontSize: 16, fontWeight: 900, fontFamily: 'inherit', cursor: 'pointer' }}>{label}</button>
  )
  return (
    <>
      <SectionTitle emoji="🤝" title="Gli amici del 10" sub="…e poi del 100 e del 1000" onBack={() => { hush(); onBack() }} spot="amici" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>{tab('esercizi', '🤝 Gli esercizi')}{tab('tedo', '🐸 Tedo mangione')}</div>
      {mode === 'esercizi' && <div ref={box} className="sma10" style={{ display: 'flex', flexDirection: 'column', gap: 14 }} />}
      {mode === 'tedo' && <div ref={game} className="smta" style={{ display: 'flex', flexDirection: 'column', gap: 10, height: 480, padding: 0 }} />}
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
