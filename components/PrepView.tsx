'use client'
import { useEffect, useRef } from 'react'
import { autoStar } from '@/lib/stars'
import { hush } from '@/hooks/useSpeech'
import { mountPrep, PREP_CSS } from '@/lib/games/prepCore'
import { useScopedCss } from './GamesView'
import SectionTitle from './SectionTitle'

/** 🔗 Le preposizioni semplici. Nella demo le impostazioni sono sotto le attività. */
export default function PrepView({ onBack, allowSettings = false }: { onBack: () => void; allowSettings?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  useScopedCss('smpr-css', PREP_CSS)
  useEffect(() => {
    if (!box.current) return
    return mountPrep(box.current, { allowSettings, onWin: () => autoStar() })
  }, [allowSettings])
  return (
    <>
      <SectionTitle emoji="🔗" title="Le preposizioni" sub="di, a, da, in, con, su, per, tra, fra" onBack={() => { hush(); onBack() }} spot="prep" />
      <div ref={box} className="smpr" style={{ display: 'flex', flexDirection: 'column', gap: 14 }} />
    </>
  )
}

/** Area Genitore: le preposizioni da usare e le risposte, per il figlio scelto in alto */
export function PrepSettingsPanel() {
  const box = useRef<HTMLDivElement>(null)
  useScopedCss('smpr-css', PREP_CSS)
  useEffect(() => { if (!box.current) return; return mountPrep(box.current, { mode: 'parent' }) }, [])
  return <div ref={box} className="smpr" style={{ display: 'flex', flexDirection: 'column', gap: 14 }} />
}
