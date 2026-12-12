'use client'
import { useEffect, useRef, useState } from 'react'
import { useT } from '@/lib/i18n'
import { autoStar } from '@/lib/stars'
import { hush } from '@/hooks/useSpeech'
import { mountGames, GAMES_CSS } from '@/lib/games/gamesCore'
import { mountGamesFr } from '@/lib/games/gamesCoreFr'
import { mountTedoAmici, TEDOAMICI_CSS } from '@/lib/games/tedoAmiciCore'
import SectionTitle from './SectionTitle'

/** Le impostazioni dei giochi, per figlio (vedi lib/childStore.ts) */
export const GAMES_KEY = 'giochi_impostazioni'
export const GAMES_DEFAULTS = { pads: 6, written: true, faces: 3, eat: 'frutta', speed: 'lento', pace: 'lento', jumps: 2, objs: 3, dots: 5, diffs: 3 }
export function loadGamesSettings(): typeof GAMES_DEFAULTS {
  try { const r = localStorage.getItem(GAMES_KEY); if (r) return { ...GAMES_DEFAULTS, ...JSON.parse(r) } } catch (_) {}
  return GAMES_DEFAULTS
}
export function saveGamesSettings(v: Record<string, unknown>) { try { localStorage.setItem(GAMES_KEY, JSON.stringify(v)) } catch (_) {} }

/** Lo stile dei giochi, una volta sola nella pagina (vale solo dentro i contenitori .smg / .smc) */
export function useScopedCss(id: string, css: string) {
  useEffect(() => {
    if (document.getElementById(id)) return
    const st = document.createElement('style'); st.id = id; st.textContent = css; document.head.appendChild(st)
  }, [id, css])
}

/**
 * 🎲 Giochi: undici piccoli giochi per memoria, attenzione, lettura, numeri ed emozioni.
 * Ogni partita finita dà una stellina. Nella demo le impostazioni sono sotto l'elenco.
 */
export default function GamesView({ onBack, allowSettings = false }: { onBack: () => void; allowSettings?: boolean }) {
  const { t, lang } = useT()
  const box = useRef<HTMLDivElement>(null)
  const game = useRef<HTMLDivElement>(null)
  // 🐸 Tedo mangione dei numeri: è lo stesso gioco di «Gli amici del 10», con le stesse impostazioni
  const [numTedo, setNumTedo] = useState(false)
  useScopedCss('smg-css', GAMES_CSS)
  useScopedCss('smta-css', TEDOAMICI_CSS)
  useEffect(() => {
    if (numTedo || !box.current) return
    // i giochi nella lingua dell'app: in francese con parole, rime e storie francesi
    const mount = lang === 'fr' ? mountGamesFr : mountGames
    return mount(box.current, { settings: loadGamesSettings(), allowSettings, fold: allowSettings, onWin: () => autoStar(), onSettings: saveGamesSettings, onExternal: () => setNumTedo(true) })
  }, [allowSettings, lang, numTedo])
  useEffect(() => {
    if (!numTedo || !game.current) return
    // il gioco prende lo spazio che resta nello schermo, così Tedo si vede sempre
    const g = game.current
    const fit = () => { const top = g.getBoundingClientRect().top; g.style.height = Math.max(380, window.innerHeight - top - 12) + 'px' }
    g.scrollIntoView({ block: 'start' }); fit(); window.addEventListener('resize', fit)
    const stop = mountTedoAmici(g, { allowSettings, lang: lang === 'fr' ? 'fr' : 'it', onWin: () => autoStar() })
    return () => { window.removeEventListener('resize', fit); stop() }
  }, [allowSettings, numTedo, lang])
  return (
    <>
      <SectionTitle emoji="🎲" title={t.games.title} sub={t.games.homeSub} onBack={() => { hush(); onBack() }} spot="giochi" />
      {numTedo ? (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, borderRadius: 20, padding: '8px 10px', color: '#fff', background: '#E8590C' }}>
            <button onClick={() => { hush(); setNumTedo(false) }} aria-label={lang === 'fr' ? 'Retour aux jeux' : 'Torna ai giochi'}
              style={{ flex: 'none', minWidth: 52, minHeight: 52, border: 'none', borderRadius: 16, background: 'rgba(255,255,255,.22)', color: '#fff', fontSize: 22, fontWeight: 900, fontFamily: 'inherit', cursor: 'pointer' }}>←</button>
            <span style={{ fontSize: 18, fontWeight: 900 }}>{lang === 'fr' ? '🐸 Tedo le gourmand des nombres' : '🐸 Tedo mangione dei numeri'}</span>
          </div>
          <div ref={game} className="smta" style={{ display: 'flex', flexDirection: 'column', gap: 10, height: 480, padding: 0 }} />
        </>
      ) : (
        <div ref={box} className="smg" style={{ display: 'flex', flexDirection: 'column', gap: 14 }} />
      )}
    </>
  )
}

/** Area Genitore: le impostazioni dei giochi */
export function GamesSettingsPanel() {
  const { lang } = useT()
  const box = useRef<HTMLDivElement>(null)
  useScopedCss('smg-css', GAMES_CSS)
  useEffect(() => {
    if (!box.current) return
    // il pannello del gioco, da solo: si nasconde l'elenco dei giochi
    const stop = (lang === 'fr' ? mountGamesFr : mountGames)(box.current, { settings: loadGamesSettings(), allowSettings: true, onSettings: saveGamesSettings })
    const view = box.current.querySelector('[data-k="view"]') as HTMLElement | null
    if (view) view.style.display = 'none'
    return stop
  }, [lang])
  return <div ref={box} className="smg" />
}
