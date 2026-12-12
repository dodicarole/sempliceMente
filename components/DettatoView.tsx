'use client'
import { useEffect, useRef } from 'react'
import { autoStar } from '@/lib/stars'
import { hush } from '@/hooks/useSpeech'
import { mountDettato, DETTATO_CSS } from '@/lib/games/dettatoCore'
import { useScopedCss } from './GamesView'
import { useT } from '@/lib/i18n'
import SectionTitle from './SectionTitle'

/** ✍️ Ascolto e scrivo: la voce detta, il bambino scrive. Nella demo le impostazioni sono sotto le card. */
export default function DettatoView({ onBack, allowSettings = false }: { onBack: () => void; allowSettings?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const { t, lang } = useT()
  const lg = lang === 'fr' ? 'fr' : 'it'
  useScopedCss('smd-css', DETTATO_CSS)
  useEffect(() => {
    if (!box.current) return
    return mountDettato(box.current, { allowSettings, lang: lg, onWin: () => autoStar() })
  }, [allowSettings, lg])
  return (
    <>
      <SectionTitle emoji="✍️" title={t.dettato.title} sub={t.dettato.sub} onBack={() => { hush(); onBack() }} spot="dettato" />
      <div ref={box} className="smd" />
    </>
  )
}

/** Area Genitore: gli aiuti, le parole della scuola e «Da ripassare», per il figlio scelto in alto */
export function DettatoSettingsPanel() {
  const box = useRef<HTMLDivElement>(null)
  const { lang } = useT()
  const lg = lang === 'fr' ? 'fr' : 'it'
  useScopedCss('smd-css', DETTATO_CSS)
  useEffect(() => { if (!box.current) return; return mountDettato(box.current, { mode: 'parent', lang: lg }) }, [lg])
  return <div ref={box} className="smd" />
}
