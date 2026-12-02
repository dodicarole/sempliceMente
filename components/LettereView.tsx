'use client'
import { useEffect, useRef } from 'react'
import { autoStar } from '@/lib/stars'
import { hush } from '@/hooks/useSpeech'
import { useT } from '@/lib/i18n'
import { mountLettere, LETTERE_CSS } from '@/lib/games/lettereCore'
import { useScopedCss } from './GamesView'
import SectionTitle from './SectionTitle'
import type { EnglishSettings } from '@/lib/englishSettings'

/** 🔢 Dalle lettere alle cifre, nella lingua dell'app (italiano o francese). Nella demo le impostazioni sono sotto le attività. */
export default function LettereView({ onBack, allowSettings = false }: { onBack: () => void; allowSettings?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const { lang } = useT()
  useScopedCss('smlc-css', LETTERE_CSS)
  useEffect(() => {
    if (!box.current) return
    return mountLettere(box.current, { allowSettings, lang: lang === 'fr' ? 'fr' : 'it', onWin: () => autoStar() })
  }, [allowSettings, lang])
  const fr = lang === 'fr'
  return (
    <>
      <SectionTitle emoji="🔢" title={fr ? 'Des lettres aux chiffres' : 'Dalle lettere alle cifre'} sub={fr ? '« trois cent quarante-sept » → 347' : '«trecentoquarantasette» → 347'} onBack={() => { hush(); onBack() }} spot="lettere" />
      <div ref={box} className="smlc" style={{ display: 'flex', flexDirection: 'column', gap: 14 }} />
    </>
  )
}

/** English time · 🔢 Numbers: lo stesso esercizio in inglese, con l'accento di English time (e «-teen o -ty?») */
export function EnglishNumbers({ settings }: { settings: EnglishSettings }) {
  const box = useRef<HTMLDivElement>(null)
  useScopedCss('smlc-css', LETTERE_CSS)
  useEffect(() => {
    if (!box.current) return
    return mountLettere(box.current, { lang: 'en', accent: settings.accent, onWin: () => autoStar() })
  }, [settings.accent])
  return <div ref={box} className="smlc" style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }} />
}

/** Area Genitore: i livelli e gli aiuti (valgono in tutte le lingue), per il figlio scelto in alto */
export function LettereSettingsPanel() {
  const box = useRef<HTMLDivElement>(null)
  useScopedCss('smlc-css', LETTERE_CSS)
  useEffect(() => { if (!box.current) return; return mountLettere(box.current, { mode: 'parent' }) }, [])
  return <div ref={box} className="smlc" style={{ display: 'flex', flexDirection: 'column', gap: 14 }} />
}
