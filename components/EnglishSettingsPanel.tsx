'use client'
import { useState, useEffect } from 'react'
import { useT } from '@/lib/i18n'
import { ENGLISH_DEFAULTS, EN_CARDS, englishOptions, loadEnglishSettings, saveEnglishSettings, type EnglishSettings } from '@/lib/englishSettings'
import s from './NumbersSettingsPanel.module.css'

export default function EnglishSettingsPanel({ onChange }: { onChange?: (s: EnglishSettings) => void }) {
  const { t, lang } = useT()
  const [settings, setSettings] = useState<EnglishSettings>(ENGLISH_DEFAULTS)
  const [saved, setSaved]       = useState(false)
  useEffect(() => { setSettings(loadEnglishSettings()) }, [])

  const update = (key: keyof EnglishSettings, val: EnglishSettings[keyof EnglishSettings]) => {
    const next = { ...settings, [key]: val }
    setSettings(next); saveEnglishSettings(next); setSaved(true); onChange?.(next)
  }

  return (
    <div className={s.panel}>
      {englishOptions(t).map(opt => (
        <div key={opt.key} className={s.group}>
          <span className={s.label}>{opt.label}</span>
          <div className={s.chips}>
            {opt.values.map(([val, label]) => (
              <button key={String(val)} className={s.chip} aria-pressed={settings[opt.key] === val} onClick={() => update(opt.key, val)}>{label}</button>
            ))}
          </div>
        </div>
      ))}
      <div className={s.group}>
        <span className={s.label}>{lang === 'fr' ? '🃏 Les cartes que l’enfant voit (au début, 2 ou 3 suffisent)' : '🃏 Le carte che vede il bambino (all’inizio ne bastano 2 o 3)'}</span>
        <div className={s.chips}>
          {EN_CARDS.map(c => {
            const on = settings.cards.includes(c.id)
            return <button key={c.id} className={s.chip} aria-pressed={on} onClick={() => {
              const cards = on ? settings.cards.filter(x => x !== c.id) : EN_CARDS.map(x => x.id).filter(x => x === c.id || settings.cards.includes(x))
              if (cards.length) update('cards', cards as EnglishSettings['cards'])
            }}>{c.e} {c.en}</button>
          })}
        </div>
      </div>
      {saved && <div className={s.saved}>{t.common.saved}</div>}
    </div>
  )
}
