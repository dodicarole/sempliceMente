'use client'
import { useEffect, useRef } from 'react'
import { autoStar } from '@/lib/stars'
import { hush } from '@/hooks/useSpeech'
import { mountPrimiLettura, PRIMILETTURA_CSS } from '@/lib/games/primiLetturaCore'
import { useScopedCss } from './GamesView'
import SectionTitle from './SectionTitle'

/** 📖 Primi passi di lettura: storie cortissime, una frase completa per pagina. Nella demo le impostazioni sono sotto le storie. */
export default function PrimiLetturaView({ onBack, allowSettings = false }: { onBack: () => void; allowSettings?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  useScopedCss('smpl-css', PRIMILETTURA_CSS)
  useEffect(() => {
    if (!box.current) return
    return mountPrimiLettura(box.current, { allowSettings, onWin: () => autoStar() })
  }, [allowSettings])
  return (
    <>
      <SectionTitle emoji="📗" title="Primi passi di lettura" sub="Una frase per pagina: tocca le parole e ascolta" onBack={() => { hush(); onBack() }} spot="primilettura" />
      <div ref={box} className="smpl" style={{ display: 'flex', flexDirection: 'column', gap: 14 }} />
    </>
  )
}

/** Area Genitore: il gradino e gli aiuti, per il figlio scelto in alto */
export function PrimiLetturaSettingsPanel() {
  const box = useRef<HTMLDivElement>(null)
  useScopedCss('smpl-css', PRIMILETTURA_CSS)
  useEffect(() => { if (!box.current) return; return mountPrimiLettura(box.current, { mode: 'parent' }) }, [])
  return <div ref={box} className="smpl" style={{ display: 'flex', flexDirection: 'column', gap: 14 }} />
}
