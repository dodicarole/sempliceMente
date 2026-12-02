import { NextRequest, NextResponse } from 'next/server'
import { randomUUID } from 'crypto'
import { getSupabase } from '@/lib/supabase'
import { getParentFamilyId, getFamilyId } from '@/lib/session'
import { signPhotos, storagePath } from '@/lib/photos'

/**
 * 📷 Le mie domande: le immagini scelte dal genitore, nello spazio PRIVATO della famiglia (come le foto del diario).
 *  POST   (genitore) → carica una foto in mie-domande/<famiglia>/…, risponde con l'indirizzo da salvare e un link firmato
 *  GET    ?u=[...]   → i link firmati (validi qualche ora) per le foto della propria famiglia
 *  DELETE ?u=...     (genitore) → toglie una foto della propria famiglia
 */
const TYPES: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }
const MAX = 4.5 * 1024 * 1024
const mine = (u: string, fam: string) => { const p = storagePath(u); return !!p && p.path.startsWith(`mie-domande/${fam}/`) }

export async function POST(req: NextRequest) {
  const fam = await getParentFamilyId(); if (fam instanceof Response) return fam
  const file = (await req.formData()).get('file') as File | null
  if (!file) return NextResponse.json({ error: 'Manca la foto' }, { status: 400 })
  const ext = TYPES[file.type]; if (!ext) return NextResponse.json({ error: 'Formato non supportato: carica una foto' }, { status: 400 })
  if (file.size > MAX) return NextResponse.json({ error: 'La foto è troppo grande' }, { status: 400 })
  const supabase = getSupabase(), bucket = process.env.SUPABASE_STORAGE_BUCKET!, path = `mie-domande/${fam}/${randomUUID()}.${ext}`
  const { error } = await supabase.storage.from(bucket).upload(path, file, { contentType: file.type })
  if (error) { console.error('Le mie domande: foto non caricata', error.message); return NextResponse.json({ error: 'Caricamento non riuscito' }, { status: 500 }) }
  const url = supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl
  const [signed] = await signPhotos([{ photo_url: url }])
  return NextResponse.json({ url, signed: signed.photo_url })
}

export async function GET(req: NextRequest) {
  const fam = await getFamilyId(); if (fam instanceof Response) return fam
  let list: string[] = []
  try { list = JSON.parse(req.nextUrl.searchParams.get('u') || '[]') } catch (_) {}
  const own = list.filter(u => typeof u === 'string' && mine(u, fam)).slice(0, 200)
  const signed = await signPhotos(own.map(u => ({ photo_url: u })))
  return NextResponse.json({ map: Object.fromEntries(own.map((u, i) => [u, signed[i].photo_url])) })
}

export async function DELETE(req: NextRequest) {
  const fam = await getParentFamilyId(); if (fam instanceof Response) return fam
  const u = req.nextUrl.searchParams.get('u') || '', p = storagePath(u)
  if (p && mine(u, fam)) await getSupabase().storage.from(p.bucket).remove([p.path])
  return NextResponse.json({ ok: true })
}
