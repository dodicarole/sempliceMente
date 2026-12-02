'use client'
import { useEffect, useRef } from 'react'
import { autoStar } from '@/lib/stars'
import { mountPalloncini, PALLONCINI_CSS } from '@/lib/games/palloncinoCore'
import { useScopedCss } from './GamesView'

/** 🎈 I palloncini delle doppie: prende lo spazio che resta nello schermo, così i palloncini si vedono sempre */
export default function PalloncinoGame({ allowSettings = false }: { allowSettings?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  useScopedCss('smpd-css', PALLONCINI_CSS)
  useEffect(() => {
    const g = box.current; if (!g) return
    const fit = () => { g.style.height = Math.max(420, window.innerHeight - g.getBoundingClientRect().top - 12) + 'px' }
    g.scrollIntoView({ block: 'start' }); fit(); window.addEventListener('resize', fit)
    const stop = mountPalloncini(g, { allowSettings, onWin: () => autoStar() })
    return () => { window.removeEventListener('resize', fit); stop() }
  }, [allowSettings])
  return <div ref={box} className="smpd" style={{ display: 'flex', flexDirection: 'column', gap: 10, height: 480, padding: 0 }} />
}

/** Area Genitore: le doppie, mescolate o no, la velocità e i livelli, per il figlio scelto in alto */
export function PalloncinoSettingsPanel() {
  const box = useRef<HTMLDivElement>(null)
  useScopedCss('smpd-css', PALLONCINI_CSS)
  useEffect(() => { if (!box.current) return; return mountPalloncini(box.current, { mode: 'parent' }) }, [])
  return <div ref={box} className="smpd" style={{ display: 'flex', flexDirection: 'column', gap: 10, height: 'auto', padding: 0 }} />
}
