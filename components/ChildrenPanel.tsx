'use client'
import { useState } from 'react'
import Image from 'next/image'
import { useT } from '@/lib/i18n'
import { useChildren, AVATARS, type Child } from '@/lib/children'
import type { ChildGender } from '@/lib/praise'
import { FOLDERS, FOLDER_TXT, sectionsForStep, type Folder } from '@/lib/homeFolders'
import { homeSections, type SectionId, type HomeCard } from '@/lib/homeSections'
import { ShareChild, JoinChild } from './ShareChild'
import s from './NumbersSettingsPanel.module.css'
import c from './ChildPicker.module.css'

const input: React.CSSProperties = { minHeight: 50, padding: '0 14px', borderRadius: 'var(--radius-sm)', border: '2px solid #D6DBF2', background: 'var(--ground)', color: 'var(--text)', fontSize: 17, fontWeight: 700, fontFamily: 'inherit', width: '100%' }

/** In cima all'area Genitore: per quale figlio stai modificando zaino, routine, agenda ed emozioni */
export function ChildTabs() {
  const { t } = useT()
  const { children, active, choose } = useChildren()
  if (children.length < 2) return null
  return (
    <div className={s.panel}>
      <span className={s.label}>{t.children.editing}</span>
      <div className={s.chips}>
        {children.map(k => (
          <button key={k.id} className={s.chip} aria-pressed={k.id === active?.id} onClick={() => choose(k.id)} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Image src={`/amici/${k.avatar}.png`} alt="" width={28} height={28} style={{ borderRadius: '50%' }} />{k.name || t.children.noName}
          </button>
        ))}
      </div>
    </div>
  )
}

function ChildForm({ start, others = [], onSave, onCancel, onRemove, child }: { start: Pick<Child, 'name' | 'gender' | 'avatar' | 'hidden'>; others?: string[]; onSave: (v: Pick<Child, 'name' | 'gender' | 'avatar' | 'hidden'>) => void; onCancel?: () => void; onRemove?: () => void; child?: Child }) {
  const { t } = useT()
  const [v, setV] = useState(start)
  const G: [ChildGender, string][] = [['m', t.child.boy], ['f', t.child.girl], ['n', t.child.unspecified]]
  const shared = !!child?.shared
  return (
    <div className={s.panel}>
      {shared && <div className={s.label} style={{ fontSize: 13 }}>🔗 {t.children.sharedHint}</div>}
      {!shared && <>
      <div className={s.group}>
        <span className={s.label}>{t.child.nameLabel}</span>
        <input style={input} value={v.name} maxLength={40} placeholder={t.child.namePlaceholder} onChange={e => setV({ ...v, name: e.target.value })} />
        {others.some(o => o.trim().toLowerCase() === v.name.trim().toLowerCase() && v.name.trim()) && (
          <span className={s.label} style={{ color: '#C76B00', fontSize: 13 }}>⚠️ {t.children.duplicate}</span>
        )}
      </div>
      <div className={s.group}>
        <span className={s.label}>{t.children.genderLabel}</span>
        <div className={s.chips}>{G.map(([g, l]) => <button key={g} className={s.chip} aria-pressed={v.gender === g} onClick={() => setV({ ...v, gender: g })}>{l}</button>)}</div>
      </div>
      <div className={s.group}>
        <span className={s.label}>{t.children.avatar}</span>
        <div className={s.chips}>
          {AVATARS.map(a => (
            <button key={a} className={s.chip} aria-pressed={v.avatar === a} aria-label={a} onClick={() => setV({ ...v, avatar: a })} style={{ padding: 4, minHeight: 56 }}>
              <Image src={`/amici/${a}.png`} alt="" width={46} height={46} className={c.avatar} style={{ borderWidth: 2 }} />
            </button>
          ))}
        </div>
      </div>
      </>}
      <SectionsPicker hidden={v.hidden} gender={v.gender} onChange={hidden => setV({ ...v, hidden })} />
      {child && !shared && <ShareChild child={child} />}
      <div className={s.chips}>
        <button className={s.chip} aria-pressed={true} disabled={!v.name.trim()} onClick={() => onSave({ ...v, name: v.name.trim() })}>{t.common.save}</button>
        {onCancel && <button className={s.chip} onClick={onCancel}>{t.common.cancel}</button>}
        {onRemove && <button className={s.chip} onClick={onRemove} style={{ color: '#C92A2A' }}>{shared ? t.children.leave : t.children.remove}</button>}
      </div>
    </div>
  )
}

/** Area Genitore: i figli della famiglia (nome, bambino o bambina, il suo amico) */
export default function ChildrenPanel() {
  const { t } = useT()
  const { children, update, add, remove } = useChildren()
  const [open, setOpen] = useState<string | null>(null)   // id del figlio aperto, o 'new'
  const [msg, setMsg] = useState('')
  const [ask, setAsk] = useState<Child | null>(null)   // il figlio da eliminare, in attesa di conferma
  const [busy, setBusy] = useState(false)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className={s.label}>{t.children.hint}</div>
      {children.map(k => (
        open === k.id
          ? <ChildForm key={k.id} child={k} start={k} others={children.filter(x => x.id !== k.id).map(x => x.name)} onCancel={() => setOpen(null)}
              onSave={async v => { await update(k.id, v); setOpen(null) }}
              onRemove={children.length > 1 || k.shared ? () => setAsk(k) : undefined} />
          : <div key={k.id} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <button className={c.switch} style={{ flex: 1, padding: '6px 16px 6px 6px' }} onClick={() => setOpen(k.id)} aria-label={`✏️ ${k.name}`}>
                <Image src={`/amici/${k.avatar}.png`} alt="" width={44} height={44} className={c.avatar} style={{ borderWidth: 2 }} />
                <span style={{ flex: 1, textAlign: 'left' }}>{k.name || t.children.noName}{k.shared && <span style={{ display: 'block', fontSize: 12, fontWeight: 800, color: 'var(--text-soft)' }}>{t.children.sharedBadge}</span>}</span><span>✏️</span>
              </button>
              {(children.length > 1 || k.shared) && (
                <button className={c.trash} onClick={() => setAsk(k)} aria-label={`${t.children.remove} ${k.name}`}>🗑️</button>
              )}
            </div>
      ))}
      {open === 'new'
        ? <ChildForm start={{ name: '', gender: 'n', avatar: 'tedo', hidden: [] }} others={children.map(x => x.name)} onCancel={() => setOpen(null)} onSave={async v => { const e = await add(v); setMsg(e ?? ''); setOpen(null) }} />
        : <button className={s.chip} onClick={() => setOpen('new')}>{t.children.add}</button>}
      {msg && <div className={s.label} style={{ color: '#C92A2A' }}>{msg}</div>}
      {children.length === 1 && <div className={s.label} style={{ fontSize: 13 }}>{t.children.lastOne}</div>}
      <JoinChild />

      {ask && (
        <div className={c.overlay} role="dialog" aria-modal="true" onClick={e => { if (e.target === e.currentTarget && !busy) setAsk(null) }}>
          <div className={c.dialog}>
            <Image src={`/amici/${ask.avatar}.png`} alt="" width={72} height={72} className={c.avatar} />
            <div className={c.dialogTitle}>{ask.shared ? t.children.leaveAsk(ask.name || t.children.noName) : t.children.removeAsk(ask.name || t.children.noName)}</div>
            <div className={c.dialogText}>{ask.shared ? t.children.leaveDetail : t.children.removeDetail}</div>
            <div className={c.dialogBtns}>
              <button className={c.btnSoft} disabled={busy} onClick={() => setAsk(null)}>{t.common.cancel}</button>
              <button className={c.btnDanger} disabled={busy} onClick={async () => {
                setBusy(true); const e = await remove(ask.id); setBusy(false)
                setMsg(e ?? ''); setAsk(null); setOpen(null)
              }}>{ask.shared ? t.children.leave : t.children.remove}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/** Le sezioni che vede questo figlio, divise nelle cartelle della home. Per ogni cartella si sceglie a che punto è
 *  (🌱 🌿 🌳: le competenze, non l'età): si accendono le sezioni adatte e, per quelle che non servirebbero più,
 *  si chiede prima di nasconderle. Il punto non cambia mai le impostazioni delle sezioni. */
function SectionsPicker({ hidden, gender, onChange }: { hidden: SectionId[]; gender: ChildGender; onChange: (h: SectionId[]) => void }) {
  const { t, lang } = useT()
  const { daily, learn } = homeSections(t, gender)
  const all = [...daily, ...learn].filter(x => !x.it || lang === 'it')
  const T = FOLDER_TXT[lang === 'fr' ? 'fr' : 'it']
  const toggle = (id: SectionId) => onChange(hidden.includes(id) ? hidden.filter(x => x !== id) : [...hidden, id])
  const setStep = (f: Folder, step: number) => {
    const want = sectionsForStep(f, step).filter(id => all.some(x => x.id === id))
    let h = hidden.filter(id => !want.includes(id))                        // le sezioni adatte si accendono
    const extra = f.ids.filter(id => all.some(x => x.id === id) && !want.includes(id) && !hidden.includes(id))
    if (extra.length) {
      const names = extra.map(id => all.find(x => x.id === id)?.title ?? id).join(', ')
      const q = lang === 'fr' ? `Masquer aussi : ${names} ?` : `Vuoi nascondere anche: ${names}?`
      if (confirm(q)) h = [...h, ...extra]                                  // solo se il genitore dice di sì
    }
    onChange(h)
  }
  return (
    <div className={s.group}>
      <span className={s.label}>{t.children.sections}</span>
      <span className={s.label} style={{ fontWeight: 600, fontSize: 13 }}>{lang === 'fr' ? 'Ce n’est pas l’âge qui compte, mais où en est l’enfant dans chaque domaine. Les réglages de chaque section ne changent pas.' : 'Non conta l’età, ma a che punto è il bambino in ogni area. Le impostazioni delle sezioni non cambiano.'}</span>
      <div className={s.chips}>
        <button className={s.chip} disabled={hidden.length === 0} onClick={() => onChange([])}>👁️ {t.children.showAll}</button>
      </div>
      {FOLDERS.map(f => {
        const list = f.ids.map(id => all.find(x => x.id === id)).filter((x): x is HomeCard => !!x)
        if (!list.length) return null
        const on = list.filter(x => !hidden.includes(x.id)).length
        return (
          <div key={f.id} style={{ border: '2px solid #D6DBF2', borderRadius: 16, padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span style={{ fontSize: 15, fontWeight: 900, color: f.c }}>{f.e} {T.name[f.id]} <span style={{ color: 'var(--text-soft)', fontWeight: 700 }}>· {on} / {list.length}</span></span>
            {f.id !== 'giornata' && (
              <div className={s.chips}>
                {T.step.map((lab, k) => <button key={k} className={s.chip} onClick={() => setStep(f, k + 1)}>{lab}<small style={{ display: 'block', fontWeight: 700, opacity: 0.8 }}>{T.steps[f.id][k]}</small></button>)}
              </div>
            )}
            <div className={s.chips}>
              {list.map(x => (
                <button key={x.id} className={s.chip} aria-pressed={!hidden.includes(x.id)} onClick={() => toggle(x.id)}
                  style={hidden.includes(x.id) ? { opacity: 0.55, textDecoration: 'line-through' } : undefined}>
                  {x.e} {x.title}
                </button>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
