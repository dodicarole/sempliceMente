'use client'
import { useEffect, useRef } from 'react'
import { autoStar } from '@/lib/stars'
import { hush } from '@/hooks/useSpeech'
import { useAudio } from '@/hooks/useAudio'
import { useChildren } from '@/lib/children'
import { mountMie, MIE_CSS } from '@/lib/games/mieCore'
import { useScopedCss } from './GamesView'
import SectionTitle from './SectionTitle'

/** 📷 Le mie domande: le raccolte di immagini e domande preparate dal genitore. Nella demo c'è un esempio, e sotto l'area genitore. */
export default function MieView({ onBack, allowSettings = false }: { onBack: () => void; allowSettings?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const { celebration } = useAudio()
  const kids = useChildren()
  const name = kids.active?.name
  useScopedCss('smmd-css', MIE_CSS)
  useEffect(() => {
    if (!box.current) return
    return mountMie(box.current, { allowSettings, demo: allowSettings, name, onWin: () => { autoStar(); celebration() } })
  }, [allowSettings, name]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <SectionTitle emoji="📷" title="Le mie domande" sub="Le immagini e le domande scelte per te" onBack={() => { hush(); onBack() }} spot="mie" />
      <div ref={box} className="smmd" style={{ display: 'flex', flexDirection: 'column', gap: 14 }} />
    </>
  )
}

/** Area Genitore: le raccolte, le schede (foto, frase, domande) e com'è andata, per il figlio scelto in alto */
export function MieSettingsPanel() {
  const box = useRef<HTMLDivElement>(null)
  useScopedCss('smmd-css', MIE_CSS)
  useEffect(() => { if (!box.current) return; return mountMie(box.current, { mode: 'parent' }) }, [])
  return <div ref={box} className="smmd" style={{ display: 'flex', flexDirection: 'column', gap: 14 }} />
}
