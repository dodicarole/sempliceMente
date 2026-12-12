'use client'
import { useState, useRef } from 'react'
import Image from 'next/image'
import { DAY_COLORS, pickZainoIcon, pickRoutineIcon, pickAgendaIcon, pickStoryIcon, type ScheduleItem, type RoutineItem, type AgendaItem, type EmotionItem, type Story } from '@/types'
import NumbersSettingsPanel from './NumbersSettingsPanel'
import TablesSettingsPanel from './TablesSettingsPanel'
import ChildrenPanel, { ChildTabs } from './ChildrenPanel'
import HelpSuggestions from './HelpSuggestions'
import { PalloncinoSettingsPanel } from './PalloncinoGame'
import DiaryView from './DiaryView'
import { ReadUnderstandSettingsPanel } from './ReadUnderstandView'
import ReadTextsEditor from './ReadTextsEditor'
import { GamesSettingsPanel } from './GamesView'
import { PoemEditorPanel, RecitaEditorPanel } from './PoemView'
import PlanEditor from './PlanEditor'
import { HohaSettingsPanel } from './HohaView'
import { FemSettingsPanel } from './FemView'
import { ServeSettingsPanel } from './ServeView'
import { PiuSettingsPanel } from './PiuView'
import { GlrSettingsPanel } from './GlrView'
import { SpellSettingsPanel } from './EnglishSpell'
import { DomandeSettingsPanel } from './DomandeView'
import { AmiciSettingsPanel, TedoAmiciSettingsPanel } from './AmiciView'
import { ChiSettingsPanel } from './ChiView'
import { PrepSettingsPanel } from './PrepView'
import { MieSettingsPanel } from './MieView'
import { LettereSettingsPanel } from './LettereView'
import { CuccioliSettingsPanel } from './CuccioliView'
import { PrimiLetturaSettingsPanel } from './PrimiLetturaView'
import { RubricaSettingsPanel } from './RubricaView'
import { DettatoSettingsPanel } from './DettatoView'
import ZainoSchoolPanel from './ZainoSchoolPanel'
import FunSettingsPanel from './FunSettingsPanel'
import SplitSettingsPanel from './SplitSettingsPanel'
import NamesSettingsPanel from './NamesSettingsPanel'
import EnglishSettingsPanel from './EnglishSettingsPanel'
import { FirstThenPanel } from './FirstThenView'
import { StarsPanel } from './StarsView'
import { DoublesSettingsPanel } from './DoublesView'
import { CompareSettingsPanel } from './CompareView'
import { OppositesSettingsPanel } from './OppositesView'
import { PrevNextSettingsPanel } from './PrevNextView'
import ReadingSettingsPanel from './ReadingSettingsPanel'
import ZainoPicture from './ZainoPicture'
import s from './ParentView.module.css'
import { useT } from '@/lib/i18n'
import LanguagePicker from './LanguagePicker'
import { useChildren } from '@/lib/children'
import { shrinkPhoto } from '@/lib/diary'

type Section = 'figli' | 'rubrica' | 'piano' | 'zaino' | 'routine' | 'agenda' | 'emozioni' | 'storie' | 'numeri' | 'tabelline' | 'scomponi' | 'nomi' | 'english' | 'primapoi' | 'stelline' | 'doppie' | 'confronta' | 'contrari' | 'precsucc' | 'diario' | 'capisco' | 'giochi' | 'poesia' | 'hoha' | 'femminile' | 'serve' | 'piugrande' | 'glr' | 'domande' | 'amici' | 'chi' | 'prep' | 'mie' | 'lettere' | 'cuccioli' | 'lettura' | 'primilettura' | 'dettato'

interface Props {
  schedule: ScheduleItem[][]
  routineItems: RoutineItem[]
  agendaItems: AgendaItem[]
  emotionItems: EmotionItem[]
  stories: Story[]
  onLock: () => void
  onChangePinRequest: () => void
  onRefresh: () => void
  onRoutineRefresh: () => void
  onAgendaRefresh: () => void
  onEmotionsRefresh: () => void
  onStoriesRefresh: () => void
}

export default function ParentView({ schedule, routineItems, agendaItems, emotionItems, stories, onLock, onChangePinRequest, onRefresh, onRoutineRefresh, onAgendaRefresh, onEmotionsRefresh, onStoriesRefresh }: Props) {
  const { t, lang } = useT()
  const [section, setSection]           = useState<Section>('zaino')
  const [day, setDay]                   = useState(0)
  const [showForm, setShowForm]         = useState(false)
  const [newName, setNewName]           = useState('')
  const [newTime, setNewTime]           = useState('08:00')
  const [newPhoto, setNewPhoto]         = useState<string | null>(null)
  const [newPhotoFile, setNewPhotoFile] = useState<File | null>(null)
  const [saving, setSaving]             = useState(false)
  const [editingStoryId, setEditingStoryId] = useState<string | null>(null)
  const newPhotoInputRef = useRef<HTMLInputElement>(null)

  const zainoItems   = schedule[day] ?? []
  const agendaDay    = agendaItems.filter(i => i.day_of_week === day).sort((a, b) => a.time_start.localeCompare(b.time_start))
  const editingStory = stories.find(st => st.id === editingStoryId) ?? null

  const handleSectionChange = (sec: Section) => {
    setSection(sec)
    setShowForm(false)
    setNewName('')
    setNewPhoto(null)
    setNewPhotoFile(null)
    setEditingStoryId(null)
  }

  const handleThumbClick = (itemId: string, table: 'schedule_items' | 'routine_items' | 'agenda_items' | 'emotion_items' | 'story_pages') => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file) return
      const form = new FormData()
      form.append('file', file)
      form.append('itemId', itemId)
      form.append('table', table)
      const res = await fetch('/api/upload', { method: 'POST', body: form })
      if (res.ok) {
        if (table === 'routine_items') onRoutineRefresh()
        else if (table === 'agenda_items') onAgendaRefresh()
        else if (table === 'emotion_items') onEmotionsRefresh()
        else if (table === 'story_pages') onStoriesRefresh()
        else onRefresh()
      }
    }
    input.click()
  }

  const handleDeleteZaino   = async (id: string) => { if (!confirm(t.parent.remove)) return; await fetch(`/api/materials/${id}`, { method: 'DELETE' }); onRefresh() }
  const handleDeleteRoutine = async (id: string) => { if (!confirm(t.parent.remove)) return; await fetch(`/api/routine/${id}`,   { method: 'DELETE' }); onRoutineRefresh() }
  const handleDeleteAgenda  = async (id: string) => { if (!confirm(t.parent.remove)) return; await fetch(`/api/agenda/${id}`,    { method: 'DELETE' }); onAgendaRefresh() }
  const handleDeleteStory   = async (id: string) => { if (!confirm(t.parent.removeStory)) return; await fetch(`/api/stories/${id}`, { method: 'DELETE' }); onStoriesRefresh() }

  const handleDeleteStoryPage = async (pageId: string) => {
    if (!editingStory || !confirm(t.parent.removePage)) return
    await fetch(`/api/stories/${editingStory.id}/pages/${pageId}`, { method: 'DELETE' })
    onStoriesRefresh()
  }

  const handleMoveStoryPage = async (index: number, dir: -1 | 1) => {
    if (!editingStory) return
    const a = editingStory.pages[index]
    const b = editingStory.pages[index + dir]
    if (!a || !b) return
    await Promise.all([
      fetch(`/api/stories/${editingStory.id}/pages/${a.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sort_order: b.sort_order }) }),
      fetch(`/api/stories/${editingStory.id}/pages/${b.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sort_order: a.sort_order }) }),
    ])
    onStoriesRefresh()
  }

  const handleMoveRoutine = async (index: number, dir: -1 | 1) => {
    const a = routineItems[index]
    const b = routineItems[index + dir]
    if (!a || !b) return
    await Promise.all([
      fetch(`/api/routine/${a.id}`,    { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sort_order: b.sort_order }) }),
      fetch(`/api/routine/${b.id}`,    { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sort_order: a.sort_order }) }),
    ])
    onRoutineRefresh()
  }

  const handleMoveZaino = async (index: number, dir: -1 | 1) => {
    const a = zainoItems[index]
    const b = zainoItems[index + dir]
    if (!a || !b) return
    await Promise.all([
      fetch(`/api/materials/${a.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sort_order: b.sort_order }) }),
      fetch(`/api/materials/${b.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sort_order: a.sort_order }) }),
    ])
    onRefresh()
  }

  const handleNewPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    // rimpicciolita come nel diario: le foto della fotocamera possono superare il limite di 4 MB
    const ph = await shrinkPhoto(file).catch(() => null)
    if (ph) {
      const type = ph.blob.type || 'image/jpeg'
      setNewPhotoFile(new File([ph.blob], `foto.${type.split('/')[1]?.replace('jpeg', 'jpg') || 'jpg'}`, { type }))
      setNewPhoto(ph.url)
      return
    }
    setNewPhotoFile(file)
    const reader = new FileReader()
    reader.onload = ev => setNewPhoto(ev.target?.result as string)
    reader.readAsDataURL(file)
  }

  const handleSaveZaino = async () => {
    if (!newName.trim()) return
    setSaving(true)
    const icon = pickZainoIcon(newName.trim())
    const res = await fetch('/api/materials', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ day_of_week: day, name: newName.trim(), icon, sort_order: zainoItems.length }),
    })
    if (res.ok && newPhotoFile) {
      const { item } = await res.json()
      const form = new FormData()
      form.append('file', newPhotoFile)
      form.append('itemId', item.id)
      await fetch('/api/upload', { method: 'POST', body: form })
    }
    resetForm(); onRefresh()
  }

  const handleSaveRoutine = async () => {
    if (!newName.trim()) return
    setSaving(true)
    const icon = pickRoutineIcon(newName.trim())
    const res = await fetch('/api/routine', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newName.trim(), icon, sort_order: routineItems.length }),
    })
    if (res.ok && newPhotoFile) {
      const { item } = await res.json()
      const form = new FormData()
      form.append('file', newPhotoFile)
      form.append('itemId', item.id)
      form.append('table', 'routine_items')
      await fetch('/api/upload', { method: 'POST', body: form })
    }
    resetForm(); onRoutineRefresh()
  }

  const handleSaveAgenda = async () => {
    if (!newName.trim() || !newTime) return
    setSaving(true)
    const icon = pickAgendaIcon(newName.trim())
    const res = await fetch('/api/agenda', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ day_of_week: day, time_start: newTime, name: newName.trim(), icon, sort_order: agendaDay.length }),
    })
    if (res.ok && newPhotoFile) {
      const { item } = await res.json()
      const form = new FormData()
      form.append('file', newPhotoFile)
      form.append('itemId', item.id)
      form.append('table', 'agenda_items')
      await fetch('/api/upload', { method: 'POST', body: form })
    }
    resetForm(); onAgendaRefresh()
  }

  const handleSaveStory = async () => {
    if (!newName.trim()) return
    setSaving(true)
    const icon = pickStoryIcon(newName.trim())
    const res = await fetch('/api/stories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newName.trim(), icon, sort_order: stories.length }),
    })
    if (res.ok) {
      const { story } = await res.json()
      setEditingStoryId(story.id)
    }
    resetForm(); onStoriesRefresh()
  }

  const handleSaveStoryPage = async () => {
    if (!editingStory || !newName.trim()) return
    setSaving(true)
    const res = await fetch(`/api/stories/${editingStory.id}/pages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: newName.trim(), sort_order: editingStory.pages.length }),
    })
    if (res.ok && newPhotoFile) {
      const { item } = await res.json()
      const form = new FormData()
      form.append('file', newPhotoFile)
      form.append('itemId', item.id)
      form.append('table', 'story_pages')
      await fetch('/api/upload', { method: 'POST', body: form })
    }
    resetForm(); onStoriesRefresh()
  }

  const kidsInParent = useChildren()
  const [helpVersion, setHelpVersion] = useState(0)     // cambia quando il genitore accetta una proposta: le impostazioni si ricaricano
  const resetForm = () => { setNewName(''); setNewTime('08:00'); setNewPhoto(null); setNewPhotoFile(null); setShowForm(false); setSaving(false) }

  return (
    <>
      <div className={s.header}>
        <div className={s.title}>{t.parent.title}</div>
        <button className={s.lockBtn} onClick={onLock} title={t.parent.lock} aria-label={t.parent.lock}>🔒</button>
      </div>

      <ChildTabs />
      <HelpSuggestions key={kidsInParent.active?.id ?? 'nessuno'} onChange={() => setHelpVersion(v => v + 1)} />

      <div className={s.sectionToggle}>
        {(['figli', 'piano', 'zaino', 'routine', 'agenda', 'diario', 'emozioni', 'storie', 'primilettura', 'primapoi', 'stelline', 'numeri', 'confronta', 'piugrande', 'amici', 'lettere', 'precsucc', 'tabelline', 'scomponi', 'contrari', 'capisco', 'rubrica', 'dettato', 'glr', 'mie', 'chi', 'domande', 'nomi', 'doppie', 'hoha', 'femminile', 'prep', 'serve', 'cuccioli', 'english', 'giochi', 'poesia', 'lettura'] as Section[]).filter(sec => (sec !== 'nomi' && sec !== 'doppie' && sec !== 'hoha' && sec !== 'piugrande' && sec !== 'glr' && sec !== 'domande' && sec !== 'amici' && sec !== 'chi' && sec !== 'prep' && sec !== 'mie' && sec !== 'poesia' && sec !== 'primilettura') || lang === 'it').map(sec => (
          <button
            key={sec}
            className={`${s.sectionBtn}${section === sec ? ` ${s.sectionActive}` : ''}`}
            onClick={() => handleSectionChange(sec)}
          >
            {sec === 'zaino' ? '🎒' : sec === 'routine' ? '🌅' : sec === 'agenda' ? '📅' : sec === 'emozioni' ? '💗' : sec === 'storie' ? '📖' : sec === 'numeri' ? '🔢' : sec === 'tabelline' ? '✖️' : sec === 'scomponi' ? '🧱' : sec === 'nomi' ? '📝' : sec === 'english' ? '🇬🇧' : sec === 'primapoi' ? '🔄' : sec === 'stelline' ? '⭐' : sec === 'doppie' ? '✏️' : sec === 'confronta' ? '🐸' : sec === 'contrari' ? '↔️' : sec === 'precsucc' ? '🚂' : sec === 'diario' ? '📚' : sec === 'capisco' ? '🔎' : sec === 'giochi' ? '🎲' : sec === 'piano' ? '📋' : sec === 'poesia' ? '🎭' : sec === 'hoha' ? '✊' : sec === 'femminile' ? '👩‍⚕️' : sec === 'serve' ? '🔧' : sec === 'piugrande' ? '🏆' : sec === 'glr' ? '🖼️' : sec === 'domande' ? '❓' : sec === 'amici' ? '🤝' : sec === 'chi' ? '👤' : sec === 'prep' ? '🔗' : sec === 'mie' ? '📷' : sec === 'lettere' ? '🔤' : sec === 'cuccioli' ? '🐣' : sec === 'primilettura' ? '📗' : sec === 'rubrica' ? '📒' : sec === 'dettato' ? '✍️' : sec === 'figli' ? '👨‍👧' : '🔤'}
          </button>
        ))}
      </div>

      {/* tutto quello che segue è del figlio scelto: cambiando figlio si ricarica con le sue impostazioni */}
      <div key={`${kidsInParent.active?.id ?? 'nessuno'}-${helpVersion}`} style={{ display: 'contents' }}>

      {/* ── ZAINO ── */}
      {section === 'zaino' && (
        <>
          <ZainoSchoolPanel schedule={schedule} />
          <div className={s.tabs}>
            {t.days.shorts.map((name, i) => (
              <button key={i} className={`${s.tab}${i === day ? ` ${s.active}` : ''}`}
                style={i === day ? { background: DAY_COLORS[i] } : {}}
                onClick={() => { setDay(i); setShowForm(false) }}>
                {name}
              </button>
            ))}
          </div>
          <div className={s.list}>
            {zainoItems.map((item, index) => (
              <div key={item.id} className={s.item}>
                <button className={s.thumb} onClick={() => handleThumbClick(item.id, 'schedule_items')}>
                  {item.photo_url ? <Image src={item.photo_url} alt={item.name} width={52} height={52} style={{ objectFit: 'cover' }} /> : <ZainoPicture name={item.name} icon={item.icon} size={42} />}
                  <span className={s.thumbCam}>📷</span>
                </button>
                <span className={s.name}>{item.name}</span>
                <div className={s.reorderBtns}>
                  <button className={s.reorderBtn} onClick={() => handleMoveZaino(index, -1)} disabled={index === 0} aria-label={t.common.moveUp}>▲</button>
                  <button className={s.reorderBtn} onClick={() => handleMoveZaino(index, 1)} disabled={index === zainoItems.length - 1} aria-label={t.common.moveDown}>▼</button>
                </div>
                <button className={s.delBtn} onClick={() => handleDeleteZaino(item.id)}>×</button>
              </div>
            ))}
          </div>
          {showForm && (
            <div className={s.addFormCard}>
              <div className={s.addFormRow}>
                <label className={s.photoLabel} htmlFor="new-photo-zaino">
                  {newPhoto
                    ? <Image src={newPhoto} alt={t.common.preview} width={52} height={52} style={{ objectFit: 'cover' }} />
                    : newName.trim()
                      ? <><ZainoPicture name={newName} icon={pickZainoIcon(newName.trim())} size={30} /><span className={s.photoHint}>{t.common.proposed}</span></>
                      : <>🖼️<span className={s.photoHint}>{t.common.gallery}</span></>}
                </label>
                <input id="new-photo-zaino" ref={newPhotoInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleNewPhoto} />
                {!newPhoto && (
                  <label className={s.photoLabel} title={t.common.takePhoto}>📸<span className={s.photoHint}>{t.common.takePhoto}</span>
                    <input type="file" accept="image/*" capture="environment" style={{ display: 'none' }} onChange={handleNewPhoto} />
                  </label>
                )}
                <input className={s.nameInput} type="text" placeholder={t.parent.zainoPlaceholder} value={newName}
                  onChange={e => setNewName(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSaveZaino()} autoFocus />
              </div>
              <div className={s.formActions}>
                <button className={s.cancelBtn} onClick={resetForm}>{t.common.cancel}</button>
                <button className={s.saveBtn} onClick={handleSaveZaino} disabled={saving}>{saving ? '...' : t.common.save}</button>
              </div>
            </div>
          )}
          {!showForm && <button className={s.addBtn} onClick={() => setShowForm(true)}>{t.parent.addMaterial}</button>}
        </>
      )}

      {/* ── ROUTINE ── */}
      {section === 'routine' && (
        <>
          <div className={s.list}>
            {routineItems.map((item, index) => (
              <div key={item.id} className={s.item}>
                <span className={s.routineStep}>{index + 1}</span>
                <button className={s.thumb} onClick={() => handleThumbClick(item.id, 'routine_items')}>
                  {item.photo_url ? <Image src={item.photo_url} alt={item.name} width={52} height={52} style={{ objectFit: 'cover' }} /> : item.icon}
                  <span className={s.thumbCam}>📷</span>
                </button>
                <span className={s.name}>{item.name}</span>
                <div className={s.reorderBtns}>
                  <button className={s.reorderBtn} onClick={() => handleMoveRoutine(index, -1)} disabled={index === 0} aria-label={t.common.moveUp}>▲</button>
                  <button className={s.reorderBtn} onClick={() => handleMoveRoutine(index, 1)} disabled={index === routineItems.length - 1} aria-label={t.common.moveDown}>▼</button>
                </div>
                <button className={s.delBtn} onClick={() => handleDeleteRoutine(item.id)}>×</button>
              </div>
            ))}
          </div>
          {showForm && (
            <div className={s.addFormCard}>
              <div className={s.addFormRow}>
                <label className={s.photoLabel} htmlFor="new-photo-routine">
                  {newPhoto ? <Image src={newPhoto} alt={t.common.preview} width={52} height={52} style={{ objectFit: 'cover' }} /> : <>🖼️<span className={s.photoHint}>{t.common.gallery}</span></>}
                </label>
                <input id="new-photo-routine" ref={newPhotoInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleNewPhoto} />
                {!newPhoto && (
                  <label className={s.photoLabel} title={t.common.takePhoto}>📸<span className={s.photoHint}>{t.common.takePhoto}</span>
                    <input type="file" accept="image/*" capture="environment" style={{ display: 'none' }} onChange={handleNewPhoto} />
                  </label>
                )}
                <input className={s.nameInput} type="text" placeholder={t.parent.routinePlaceholder} value={newName}
                  onChange={e => setNewName(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSaveRoutine()} autoFocus />
              </div>
              <div className={s.formActions}>
                <button className={s.cancelBtn} onClick={resetForm}>{t.common.cancel}</button>
                <button className={s.saveBtn} onClick={handleSaveRoutine} disabled={saving}>{saving ? '...' : t.common.save}</button>
              </div>
            </div>
          )}
          {!showForm && <button className={s.addBtn} onClick={() => setShowForm(true)}>{t.parent.addStep}</button>}
        </>
      )}

      {/* ── AGENDA ── */}
      {section === 'agenda' && (
        <>
          <div className={s.tabs}>
            {t.days.shorts.map((name, i) => (
              <button key={i} className={`${s.tab}${i === day ? ` ${s.active}` : ''}`}
                style={i === day ? { background: DAY_COLORS[i] } : {}}
                onClick={() => { setDay(i); setShowForm(false) }}>
                {name}
              </button>
            ))}
          </div>
          <div className={s.list}>
            {agendaDay.map(item => (
              <div key={item.id} className={s.item}>
                <span className={s.agendaTime}>{item.time_start.slice(0, 5)}</span>
                <button className={s.thumb} onClick={() => handleThumbClick(item.id, 'agenda_items')}>
                  {item.photo_url ? <Image src={item.photo_url} alt={item.name} width={52} height={52} style={{ objectFit: 'cover' }} /> : item.icon}
                  <span className={s.thumbCam}>📷</span>
                </button>
                <span className={s.name}>{item.name}</span>
                <button className={s.delBtn} onClick={() => handleDeleteAgenda(item.id)}>×</button>
              </div>
            ))}
          </div>
          {showForm && (
            <div className={s.addFormCard}>
              <div className={s.addFormRow}>
                <label className={s.photoLabel} htmlFor="new-photo-agenda">
                  {newPhoto ? <Image src={newPhoto} alt={t.common.preview} width={52} height={52} style={{ objectFit: 'cover' }} /> : <>🖼️<span className={s.photoHint}>{t.common.gallery}</span></>}
                </label>
                <input id="new-photo-agenda" ref={newPhotoInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleNewPhoto} />
                {!newPhoto && (
                  <label className={s.photoLabel} title={t.common.takePhoto}>📸<span className={s.photoHint}>{t.common.takePhoto}</span>
                    <input type="file" accept="image/*" capture="environment" style={{ display: 'none' }} onChange={handleNewPhoto} />
                  </label>
                )}
                <div className={s.agendaInputs}>
                  <input className={s.timeInput} type="time" value={newTime} onChange={e => setNewTime(e.target.value)} />
                  <input className={s.nameInput} type="text" placeholder={t.parent.agendaPlaceholder} value={newName}
                    onChange={e => setNewName(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSaveAgenda()} autoFocus />
                </div>
              </div>
              <div className={s.formActions}>
                <button className={s.cancelBtn} onClick={resetForm}>{t.common.cancel}</button>
                <button className={s.saveBtn} onClick={handleSaveAgenda} disabled={saving}>{saving ? '...' : t.common.save}</button>
              </div>
            </div>
          )}
          {!showForm && <button className={s.addBtn} onClick={() => setShowForm(true)}>{t.parent.addActivity}</button>}
        </>
      )}

      {/* ── EMOZIONI ── */}
      {section === 'emozioni' && (
        <>
          <div className={s.emotionsHint}>{t.parent.emotionsHint}</div>
          <div className={s.list}>
            {emotionItems.map(item => (
              <div key={item.id} className={s.item}>
                <button className={s.thumb} onClick={() => handleThumbClick(item.id, 'emotion_items')}>
                  {item.photo_url ? <Image src={item.photo_url} alt={item.name} width={52} height={52} style={{ objectFit: 'cover' }} /> : item.icon}
                  <span className={s.thumbCam}>📷</span>
                </button>
                <span className={s.name}>{t.emotions.names[item.key] ?? item.name}</span>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ── NUMERI IN FILA ── */}
      {section === 'numeri' && (
        <>
          <div className={s.emotionsHint}>{t.parent.numbersHint}</div>
          <NumbersSettingsPanel />
        </>
      )}

      {/* ── TABELLINE ── */}
      {section === 'tabelline' && (
        <>
          <div className={s.emotionsHint}>{t.parent.tablesHint}</div>
          <TablesSettingsPanel />
        </>
      )}

      {/* ── SCOMPONI ── */}
      {section === 'scomponi' && (
        <>
          <div className={s.emotionsHint}>{t.split.parentHint}</div>
          <SplitSettingsPanel />
        </>
      )}

      {/* ── CLASSIFICA I NOMI (solo in italiano) ── */}
      {section === 'nomi' && (
        <>
          <div className={s.emotionsHint}>Scegli come funziona &quot;Classifica i nomi&quot; per il tuo bambino. Le modifiche si salvano subito.</div>
          <NamesSettingsPanel />
        </>
      )}

      {/* ── ENGLISH TIME ── */}
      {section === 'english' && (
        <>
          <div className={s.emotionsHint}>{t.english.parentHint}</div>
          <EnglishSettingsPanel />
          {/* ✍️ Spell it!: impostazioni e liste di parole */}
          <div className={s.emotionsHint}>✍️ Spell it!</div>
          <SpellSettingsPanel />
        </>
      )}

      {/* ── PRIMA… POI… ── */}
      {section === 'primapoi' && (
        <>
          <div className={s.emotionsHint}>{t.firstThen.parentHint}</div>
          <FirstThenPanel />
        </>
      )}

      {/* ── STELLINE ── */}
      {section === 'stelline' && (
        <>
          <div className={s.emotionsHint}>{t.stars.parentHint}</div>
          <StarsPanel />
        </>
      )}

      {/* ── LE DOPPIE (solo in italiano) ── */}
      {section === 'doppie' && (
        <>
          <div className={s.emotionsHint}>Gli aiuti di &quot;Le doppie&quot;: quando il bambino diventa più sicuro, toglili uno alla volta.</div>
          <DoublesSettingsPanel />
          <div className={s.emotionsHint}>🎈 I palloncini delle doppie</div>
          <PalloncinoSettingsPanel />
        </>
      )}

      {/* ── MAGGIORE, MINORE, UGUALE ── */}
      {section === 'confronta' && (
        <>
          <div className={s.emotionsHint}>{t.compare.parentHint}</div>
          <CompareSettingsPanel />
        </>
      )}

      {/* ── I CONTRARI ── */}
      {section === 'contrari' && (
        <>
          <div className={s.emotionsHint}>{t.opposites.parentHint}</div>
          <OppositesSettingsPanel />
        </>
      )}

      {/* ── PRECEDENTE E SUCCESSIVO ── */}
      {section === 'precsucc' && (
        <>
          <div className={s.emotionsHint}>{t.prevNext.parentHint}</div>
          <PrevNextSettingsPanel />
        </>
      )}

      {/* ── SOLO «CHI?»: stato, livelli, indicazioni e sedute ── */}
      {section === 'chi' && <ChiSettingsPanel />}
      {section === 'prep' && <PrepSettingsPanel />}
      {section === 'mie' && <MieSettingsPanel />}
      {section === 'lettere' && <LettereSettingsPanel />}
      {section === 'cuccioli' && <CuccioliSettingsPanel />}
      {section === 'primilettura' && <PrimiLetturaSettingsPanel />}
      {section === 'rubrica' && <RubricaSettingsPanel />}
      {section === 'dettato' && <DettatoSettingsPanel />}

      {/* ── GLI AMICI DEL 10: livelli aperti e aiuti ── */}
      {section === 'amici' && <AmiciSettingsPanel />}

      {/* ── COSA MI CHIEDE LA DOMANDA?: parole-domanda e aiuto in tutta l'app ── */}
      {section === 'domande' && <DomandeSettingsPanel />}

      {/* ── GUARDA, LEGGI, RISPONDI: impostazioni, risultati e confusioni ── */}
      {section === 'glr' && <GlrSettingsPanel />}

      {/* ── IL PIÙ GRANDE, IL PIÙ PICCOLO: impostazioni ── */}
      {section === 'piugrande' && <PiuSettingsPanel />}

      {/* ── A COSA SERVE?: impostazioni e oggetti aggiunti ── */}
      {section === 'serve' && <ServeSettingsPanel />}

      {/* ── IL FEMMINILE: impostazioni e parole della scuola ── */}
      {section === 'femminile' && <FemSettingsPanel />}

      {/* ── HO O O? HA O A? impostazioni e frasi della scuola ── */}
      {section === 'hoha' && <HohaSettingsPanel />}

      {/* ── IL PIANO DI LAVORO del figlio scelto, giorno per giorno ── */}
      {section === 'piano' && <PlanEditor />}

      {/* ── IMPARO LA POESIA: le poesie del figlio scelto ── */}
      {section === 'poesia' && <PoemEditorPanel />}
      {section === 'poesia' && <div className={s.emotionsHint}>🎬 La mia parte nella recita</div>}
      {section === 'poesia' && <RecitaEditorPanel />}

      {/* ── GIOCHI ── */}
      {section === 'giochi' && (
        <>
          <div className={s.emotionsHint}>{t.games.parentHint}</div>
          <GamesSettingsPanel />
          {lang === 'it' && <TedoAmiciSettingsPanel />}
        </>
      )}

      {/* ── LEGGO E CAPISCO ── */}
      {section === 'capisco' && (
        <>
          <div className={s.emotionsHint}>{t.readUnd.parentHint}</div>
          <ReadUnderstandSettingsPanel />
          <ReadTextsEditor />
        </>
      )}

      {/* ── IL MIO DIARIO DI SCUOLA: chi lo compila, le materie, l'orario e le voci ── */}
      {section === 'diario' && <DiaryView parent />}

      {/* ── FIGLI: nome, amico e sezioni che vede ognuno ── */}
      {section === 'figli' && <ChildrenPanel />}

      {/* ── LETTURA ── */}
      {section === 'lettura' && (
        <>
          <div className={s.emotionsHint}>{t.parent.readingHint}</div>
          <ReadingSettingsPanel />
        </>
      )}

      {/* ── STORIE ── */}
      {section === 'storie' && !editingStory && (
        <>
          <div className={s.emotionsHint}>{t.parent.storiesHint}</div>
          <div className={s.list}>
            {stories.map(story => (
              <div key={story.id} className={s.item}>
                <span className={s.storyIcon}>{story.icon}</span>
                <button className={s.storyOpenBtn} onClick={() => { setEditingStoryId(story.id); setShowForm(false); setNewName('') }}>
                  <span className={s.name}>{story.title}</span>
                  <span className={s.storyCount}>{t.stories.pages(story.pages.length)} ›</span>
                </button>
                <button className={s.delBtn} onClick={() => handleDeleteStory(story.id)}>×</button>
              </div>
            ))}
          </div>
          {showForm && (
            <div className={s.addFormCard}>
              <input className={s.nameInput} type="text" placeholder={t.parent.storyPlaceholder} value={newName}
                onChange={e => setNewName(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSaveStory()} autoFocus />
              <div className={s.formActions}>
                <button className={s.cancelBtn} onClick={resetForm}>{t.common.cancel}</button>
                <button className={s.saveBtn} onClick={handleSaveStory} disabled={saving}>{saving ? '...' : t.common.save}</button>
              </div>
            </div>
          )}
          {!showForm && <button className={s.addBtn} onClick={() => setShowForm(true)}>{t.parent.newStory}</button>}
        </>
      )}

      {section === 'storie' && editingStory && (
        <>
          <button className={s.storyBackBtn} onClick={() => { setEditingStoryId(null); setShowForm(false); setNewName('') }}>{t.parent.allStories}</button>
          <div className={s.storyEditHeader}>
            <span className={s.storyIcon}>{editingStory.icon}</span>
            <span className={s.name}>{editingStory.title}</span>
          </div>
          <div className={s.list}>
            {editingStory.pages.map((page, index) => (
              <div key={page.id} className={s.item}>
                <span className={s.routineStep}>{index + 1}</span>
                <button className={s.thumb} onClick={() => handleThumbClick(page.id, 'story_pages')}>
                  {page.photo_url ? <Image src={page.photo_url} alt="" width={52} height={52} style={{ objectFit: 'cover' }} /> : (page.icon || editingStory.icon)}
                  <span className={s.thumbCam}>📷</span>
                </button>
                <span className={s.pageText}>{page.text}</span>
                <div className={s.reorderBtns}>
                  <button className={s.reorderBtn} onClick={() => handleMoveStoryPage(index, -1)} disabled={index === 0} aria-label={t.common.moveUp}>▲</button>
                  <button className={s.reorderBtn} onClick={() => handleMoveStoryPage(index, 1)} disabled={index === editingStory.pages.length - 1} aria-label={t.common.moveDown}>▼</button>
                </div>
                <button className={s.delBtn} onClick={() => handleDeleteStoryPage(page.id)}>×</button>
              </div>
            ))}
          </div>
          {showForm && (
            <div className={s.addFormCard}>
              <div className={s.addFormRow}>
                <label className={s.photoLabel} htmlFor="new-photo-story">
                  {newPhoto ? <Image src={newPhoto} alt={t.common.preview} width={52} height={52} style={{ objectFit: 'cover' }} /> : <>🖼️<span className={s.photoHint}>{t.common.gallery}</span></>}
                </label>
                <input id="new-photo-story" ref={newPhotoInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleNewPhoto} />
                {!newPhoto && (
                  <label className={s.photoLabel} title={t.common.takePhoto}>📸<span className={s.photoHint}>{t.common.takePhoto}</span>
                    <input type="file" accept="image/*" capture="environment" style={{ display: 'none' }} onChange={handleNewPhoto} />
                  </label>
                )}
                <textarea className={s.textArea} placeholder={t.parent.pagePlaceholder} value={newName}
                  onChange={e => setNewName(e.target.value)} rows={3} autoFocus />
              </div>
              <div className={s.formActions}>
                <button className={s.cancelBtn} onClick={resetForm}>{t.common.cancel}</button>
                <button className={s.saveBtn} onClick={handleSaveStoryPage} disabled={saving}>{saving ? '...' : t.common.save}</button>
              </div>
            </div>
          )}
          {!showForm && <button className={s.addBtn} onClick={() => setShowForm(true)}>{t.parent.addPage}</button>}
        </>
      )}

      </div>

      <LanguagePicker />


      <FunSettingsPanel />

      <button className={s.changePinBtn} onClick={onChangePinRequest}>{t.parent.changePin}</button>
    </>
  )
}