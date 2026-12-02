'use client'
import { useEffect, useRef } from 'react'
import { autoStar } from '@/lib/stars'
import { hush } from '@/hooks/useSpeech'
import { useT } from '@/lib/i18n'
import { mountCuccioli, CUCCIOLI_CSS } from '@/lib/games/cuccioliCore'
import { useScopedCss } from './GamesView'
import SectionTitle from './SectionTitle'
import type { EnglishSettings } from '@/lib/englishSettings'

/** 🐣 Mamme e cuccioli, nella lingua dell'app (italiano o francese). Nella demo le impostazioni sono sotto le attività. */
export default function CuccioliView({ onBack, allowSettings = false }: { onBack: () => void; allowSettings?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const { lang } = useT()
  useScopedCss('smcu-css', CUCCIOLI_CSS)
  useEffect(() => {
    if (!box.current) return
    return mountCuccioli(box.current, { allowSettings, lang: lang === 'fr' ? 'fr' : 'it', onWin: () => autoStar() })
  }, [allowSettings, lang])
  const fr = lang === 'fr'
  return (
    <>
      <SectionTitle emoji="🐣" title={fr ? 'Mamans et petits' : 'Mamme e cuccioli'} sub={fr ? 'la vache et le veau, la poule et le poussin…' : 'la mucca e il vitello, la gallina e il pulcino…'} onBack={() => { hush(); onBack() }} spot="cuccioli" />
      <div ref={box} className="smcu" style={{ display: 'flex', flexDirection: 'column', gap: 14 }} />
    </>
  )
}

/** English time · 🐣 Baby animals: mamme e cuccioli in inglese, con l'accento di English time */
export function EnglishBabies({ settings }: { settings: EnglishSettings }) {
  const box = useRef<HTMLDivElement>(null)
  useScopedCss('smcu-css', CUCCIOLI_CSS)
  useEffect(() => {
    if (!box.current) return
    return mountCuccioli(box.current, { lang: 'en', accent: settings.accent, onWin: () => autoStar() })
  }, [settings.accent])
  return <div ref={box} className="smcu" style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }} />
}

/** Area Genitore: i livelli e gli aiuti (valgono in tutte le lingue), per il figlio scelto in alto */
export function CuccioliSettingsPanel() {
  const box = useRef<HTMLDivElement>(null)
  useScopedCss('smcu-css', CUCCIOLI_CSS)
  useEffect(() => { if (!box.current) return; return mountCuccioli(box.current, { mode: 'parent' }) }, [])
  return <div ref={box} className="smcu" style={{ display: 'flex', flexDirection: 'column', gap: 14 }} />
}
