// @ts-nocheck
/*
 * 📒 La mia rubrica: le parole difficili in un posto solo, come la rubrica alfabetica del quaderno.
 * Le parole arrivano da sole da Leggo e capisco (i testi di scuola) e dalle poesie; si possono aggiungere a mano,
 * con un'emoji o una foto. Due viste: dalla A alla Z (linguette) e per lezione. Cinque quiz; se sbaglia si dice solo «Riprova».
 * Ogni parola ha il suo gradino 🌱 🌿 🌳: le parole giuste salgono, nei quiz escono prima le 🌱.
 * Salvati per figlio: rubrica_parole (scritte a mano o modificate), rubrica_gradini, rubrica_nascoste, rubrica_impostazioni.
 */
export interface RubricaWord { w: string; d: string; e?: string; img?: string; x?: string; l: string }
export interface RubricaLesson { id: string; t: string; e: string; m: string }
export interface RubricaOptions {
  mode?: 'child' | 'parent'; demo?: boolean
  auto?: { lessons: RubricaLesson[]; words: RubricaWord[] }   // dai testi di scuola e dalle poesie
  sign?: Record<string, string>                               // i link firmati delle foto della famiglia
  onWin?: () => void
}
export const RUBRICA_CSS = `.smr{--bg:#EDF0FB;--card:#FFFFFF;--ink:#1F2147;--soft:#545B88;--line:#D6DBF2;--vio:#7048E8;--ok:#2F9E44;--q:#E8590C;color:var(--ink);-webkit-tap-highlight-color:transparent}
.smr *{box-sizing:border-box;min-width:0}
.smr button{font-family:inherit;color:inherit;cursor:pointer;touch-action:manipulation}
.smr .sub{color:var(--soft);font-size:15px;font-weight:700}
.smr .cards{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.smr .big{min-height:118px;border:0;border-radius:24px;color:#fff;font-weight:900;font-size:19px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;box-shadow:0 5px 0 rgba(0,0,0,.2);padding:10px;text-align:center}
.smr .big span{font-size:38px}.smr .big small{font-weight:700;font-size:13px;opacity:.9}
.smr .here{display:flex;align-items:center;gap:10px;border-radius:20px;padding:6px;color:#fff;font-weight:900}
.smr .here button{width:52px;height:52px;border:0;border-radius:16px;background:rgba(255,255,255,.22);color:#fff;font-size:24px;flex:none}
.smr .seg{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:var(--card);border:2px solid var(--line);border-radius:18px;padding:5px}
.smr .seg button{min-height:48px;border:0;border-radius:14px;background:transparent;font-weight:900;font-size:15px}
.smr .seg button[aria-pressed=true]{background:var(--vio);color:#fff}
.smr .book{display:grid;grid-template-columns:1fr 44px;gap:8px;align-items:start}
.smr .list{display:flex;flex-direction:column;gap:8px}
.smr .tabsAZ{display:flex;flex-direction:column;gap:3px;position:sticky;top:8px}
.smr .tabsAZ button{height:28px;border:0;border-radius:8px 0 0 8px;font-weight:900;font-size:14px;background:var(--card);color:var(--soft);border-left:4px solid var(--line)}
.smr .tabsAZ button.has{color:var(--ink);border-left-color:var(--vio)}
.smr .tabsAZ button[aria-pressed=true]{background:var(--vio);color:#fff}
.smr .tabsAZ button:disabled{opacity:.35;cursor:default}
.smr .lettera{font-size:40px;font-weight:900;color:var(--vio);line-height:1}
.smr .w{display:flex;align-items:center;gap:12px;border:2px solid var(--line);background:var(--card);border-radius:18px;padding:10px 12px;text-align:left}
.smr .w .e{font-size:32px;width:48px;height:48px;display:grid;place-items:center;border-radius:12px;background:var(--bg);flex:none;overflow:hidden}
.smr .w b{display:block;font-size:19px;font-weight:900}.smr .w small{color:var(--soft);font-size:14px;font-weight:700}
.smr .w .g{margin-left:auto;font-size:22px}
.smr .lez{display:flex;flex-direction:column;gap:8px}
.smr .lezBtn{display:flex;align-items:center;gap:12px;border:0;border-radius:20px;padding:14px;color:#fff;text-align:left;box-shadow:0 4px 0 rgba(0,0,0,.18)}
.smr .lezBtn span{font-size:30px}.smr .lezBtn b{font-size:18px;display:block}.smr .lezBtn small{opacity:.9;font-weight:700}
.smr .pop[hidden]{display:none}.smr .pop{position:fixed;inset:0;background:rgba(20,23,51,.55);display:grid;place-items:center;padding:20px;z-index:50}
.smr .box{background:var(--card);border-radius:28px;padding:18px;width:min(420px,100%);max-height:92vh;overflow:auto;text-align:center;display:flex;flex-direction:column;gap:8px;animation:smrIn .2s ease-out}
@keyframes smrIn{from{transform:scale(.88);opacity:0}}@media(prefers-reduced-motion:reduce){.smr .box{animation:none}}
.smr .box .pic{font-size:110px;line-height:1.1}.smr .box .word{font-size:34px;font-weight:900}.smr .box .def{font-size:19px;font-weight:700}.smr .box .ex{color:var(--soft);font-style:italic}
.smr .steps{display:flex;justify-content:center;gap:6px;flex-wrap:wrap}.smr .steps span{padding:4px 10px;border-radius:12px;background:var(--bg);opacity:.45;font-weight:800;font-size:14px}.smr .steps span.on{opacity:1;outline:2px solid var(--vio)}
.smr .row{display:flex;gap:8px}.smr .row button{flex:1;min-height:52px;border-radius:16px;border:2px solid var(--line);background:var(--bg);font-weight:900;font-size:16px}.smr .row .a{background:var(--vio);border-color:var(--vio);color:#fff}
.smr .scope{display:flex;gap:6px;flex-wrap:wrap}.smr .chip{min-height:40px;padding:0 12px;border-radius:12px;border:2px solid var(--line);background:var(--card);font-weight:800;font-size:14px}.smr .chip[aria-pressed=true]{background:var(--vio);border-color:var(--vio);color:#fff}
.smr .stage{background:var(--card);border:2px solid var(--line);border-radius:24px;padding:16px;display:flex;flex-direction:column;gap:12px;align-items:stretch;text-align:center}
.smr .qw{color:var(--q);font-weight:900}
.smr .prompt{font-size:22px;font-weight:900}.smr .prompt .emoji{font-size:80px;display:block;line-height:1.1}
.smr .opts{display:flex;flex-direction:column;gap:8px}
.smr .opt{min-height:56px;border-radius:16px;border:2px solid var(--line);background:var(--bg);font-weight:800;font-size:17px;padding:8px 12px}
.smr .opt.ok{background:var(--ok);border-color:var(--ok);color:#fff}
.smr .wrong{animation:smrWig .35s}@keyframes smrWig{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.smr .say{min-height:28px;font-weight:900;color:var(--q)}
.smr .dots{display:flex;gap:6px;justify-content:center}.smr .dots i{width:12px;height:12px;border-radius:50%;background:var(--line)}.smr .dots i.on{background:var(--vio)}.smr .dots i.ok{background:var(--ok)}
.smr .match{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.smr .match button{min-height:64px;border-radius:16px;border:2px solid var(--line);background:var(--bg);font-weight:900;font-size:16px}
.smr .match .pic{font-size:36px}.smr .match button[aria-pressed=true]{border-color:var(--vio);outline:3px solid var(--vio)}.smr .match button.done{opacity:.3;pointer-events:none}
.smr .slots{display:flex;gap:4px;justify-content:center;flex-wrap:wrap}.smr .slots span{width:32px;height:44px;border-bottom:4px solid var(--vio);font-size:26px;font-weight:900;display:grid;place-items:center}
.smr .keys{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.smr .keys button{width:48px;height:52px;border-radius:12px;border:2px solid var(--line);background:var(--bg);font-size:22px;font-weight:900}
.smr .keys button:disabled{opacity:.25}
.smr .star{font-size:64px}
.smr .go{min-height:52px;border:0;border-radius:16px;background:var(--vio);color:#fff;font-weight:900;font-size:17px}
.smr .add{min-height:52px;border:2px dashed var(--vio);border-radius:16px;background:var(--card);color:var(--vio);font-weight:900;font-size:17px}
.smr .form{text-align:left}.smr .form label{font-size:14px;color:var(--soft);font-weight:800}
.smr .form input,.smr .form select{width:100%;min-height:48px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink);padding:0 12px;font:inherit;font-size:17px;font-weight:700}
.smr .emos{display:flex;flex-wrap:wrap;gap:4px}.smr .emos button{width:44px;height:44px;border-radius:10px;border:2px solid var(--line);background:var(--bg);font-size:22px}.smr .emos button[aria-pressed=true]{border-color:var(--vio);outline:2px solid var(--vio)}
.smr .photo{display:flex;gap:8px}.smr .photo label{flex:1;min-height:48px;border-radius:12px;border:2px dashed var(--vio);color:var(--vio);display:flex;align-items:center;justify-content:center;font-weight:900;cursor:pointer;font-size:16px}.smr .photo button{width:52px;border-radius:12px;border:2px solid var(--line);background:var(--bg)}
.smr .prev{width:100%;max-height:200px;object-fit:contain;border-radius:14px;background:var(--bg)}
.smr summary{min-height:36px;display:flex;align-items:center}.smr .set{background:var(--card);border:2px solid var(--line);border-radius:18px;padding:12px;display:flex;flex-direction:column;gap:6px}
.smr .tog{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:4px 0;font-weight:800}
.smr .tog button{min-width:70px;min-height:40px;border-radius:12px;border:2px solid var(--line);background:var(--bg);font-weight:900}.smr .tog button[aria-pressed=true]{background:var(--ok);border-color:var(--ok);color:#fff}
`

export function mountRubrica(root: HTMLElement, opts: RubricaOptions = {}): () => void {
  root.innerHTML = '<div data-k="app" style="display:flex;flex-direction:column;gap:12px"></div><div class="pop" data-k="pop" hidden></div>'
  const app = root.querySelector('[data-k="app"]'), pop = root.querySelector('[data-k="pop"]')
  const $ = id => root.querySelector('#smr-' + id)
  const load = (k, d) => { try { const r = localStorage.getItem(k); if (r) return JSON.parse(r) } catch (e) {} return d }
  const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} }
  const SET = Object.assign({ pic: true, voice: true, extra: true, quiz: ['cosa', 'quale', 'img', 'frase', 'scrivi'] }, load('rubrica_impostazioni', {}))
  let MINE = load('rubrica_parole', { list: [] }).list || []          // parole scritte a mano (o modificate)
  let GR = load('rubrica_gradini', {})                                 // il gradino di ogni parola
  let HID = load('rubrica_nascoste', [])                               // parole arrivate da sole ma tolte
  const SIGN = Object.assign({}, opts.sign || {})
  const key = w => String(w || '').trim().toLowerCase()

  /* le lezioni: quelle da cui arrivano le parole, più «Le mie parole» */
  const COLS = ['#E03131', '#2F9E44', '#E8590C', '#7048E8', '#0B7285', '#C2255C', '#1C7ED6', '#F08C00']
  let auto = opts.auto || { lessons: [], words: [] }
  if (opts.demo && !auto.words.length) auto = DEMO
  const LEZ = [...auto.lessons.map((l, i) => Object.assign({ c: COLS[i % COLS.length] }, l)), { id: 'mie', t: 'Le mie parole', e: '✍️', m: 'Scritte a mano', c: '#1C7ED6' }]
  /* tutte le parole: quelle arrivate da sole, poi quelle scritte a mano (che vincono se è la stessa parola) */
  function words() {
    const m = new Map()
    auto.words.forEach(x => { if (!HID.includes(key(x.w))) m.set(key(x.w), Object.assign({ auto: true }, x)) })
    MINE.forEach(x => m.set(key(x.w), Object.assign({}, x)))
    return [...m.values()].map(x => Object.assign(x, { l: LEZ.some(l => l.id === x.l) ? x.l : 'mie', g: GR[key(x.w)] || 0 }))
  }
  let W = words()
  const saveMine = () => { store('rubrica_parole', { list: MINE }); W = words() }
  const grade = (x, up) => { const k = key(x.w); GR[k] = Math.max(0, Math.min(2, (GR[k] || 0) + up)); x.g = GR[k]; store('rubrica_gradini', GR) }

  const G = ['🌱', '🌿', '🌳'], GL = ['nuova', 'la so quasi', 'la so']
  const QUIZ = [['cosa', '🤔', 'Cosa vuol dire?', '#7048E8'], ['quale', '🔎', 'Qual è la parola?', '#1C7ED6'], ['img', '🖼️', 'Parola e immagine', '#2F9E44'], ['frase', '🧩', 'Completa la frase', '#E8590C'], ['scrivi', '✏️', 'Scrivila tu', '#C2255C']]
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
  const rnd = n => Math.floor(Math.random() * n), shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]] } return a }
  const isAppImg = u => /^\/lezioni\/[a-z0-9_-]+\.(png|jpg|webp)$/.test(u || '')
  const src = u => !u ? '' : isAppImg(u) || /^data:image\//.test(u) ? u : (SIGN[u] || '')
  /* la figura di una parola: la foto, se c'è, altrimenti l'emoji */
  const fig = (x, px) => { const s = src(x.img); return s ? '<img alt="" src="' + esc(s) + '" style="width:' + px + 'px;height:' + px + 'px;object-fit:cover;border-radius:' + Math.round(px / 5) + 'px;vertical-align:middle">' : esc(x.e || '📌') }
  let voices = 0
  function speak(t) { if (!SET.voice) return; try { const s = speechSynthesis; s.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'it-IT'; u.rate = .85; const v = s.getVoices().find(v => v.lang.startsWith('it')); if (v) u.voice = v; s.speak(u) } catch (e) {} }
  function hush() { try { speechSynthesis.cancel() } catch (e) {} }
  function wiggle(b, say) { b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong'); say.textContent = 'Riprova'; speak('Riprova') }
  let view = 'az', letter = null, lez = null, scope = 'tutte'
  const bar = (txt, c, back) => { const d = document.createElement('div'); d.className = 'here'; d.style.background = c; d.innerHTML = '<button aria-label="Torna alle carte">←</button><span>' + txt + '</span>'; d.querySelector('button').onclick = () => { hush(); back() }; return d }
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e }

  /* ── ⚙️ il genitore: gli aiuti e i quiz che vede il bambino ── */
  function settings() {
    const s = el('div', 'set', '<b>⚙️ Impostazioni della rubrica</b><span class="sub">Le parole arrivano da sole da Leggo e capisco e dalle poesie. Qui si scelgono gli aiuti: si possono togliere a poco a poco.</span>')
    ;[['pic', '🖼️ Immagini nei quiz'], ['voice', '🔊 La voce legge le domande'], ['extra', '✏️ «Scrivila tu» con lettere in più']].forEach(([k, t]) => {
      const r = el('div', 'tog', '<span>' + t + '</span>'); const b = el('button', '', SET[k] ? 'Sì' : 'No'); b.setAttribute('aria-pressed', String(!!SET[k]))
      b.onclick = () => { SET[k] = !SET[k]; store('rubrica_impostazioni', SET); b.textContent = SET[k] ? 'Sì' : 'No'; b.setAttribute('aria-pressed', String(SET[k])) }; r.appendChild(b); s.appendChild(r) })
    s.appendChild(el('span', 'sub', '<b>I quiz che vede il bambino</b>'))
    const ch = el('div', 'scope')
    QUIZ.forEach(([id, e, t]) => { const b = el('button', 'chip', e + ' ' + t); b.setAttribute('aria-pressed', String(SET.quiz.includes(id)))
      b.onclick = () => { SET.quiz = SET.quiz.includes(id) ? SET.quiz.filter(q => q !== id) : [...SET.quiz, id]; if (!SET.quiz.length) SET.quiz = [id]; store('rubrica_impostazioni', SET); b.setAttribute('aria-pressed', String(SET.quiz.includes(id))); ch.querySelectorAll('.chip').forEach((c, i) => c.setAttribute('aria-pressed', String(SET.quiz.includes(QUIZ[i][0])))) }; ch.appendChild(b) })
    s.appendChild(ch)
    if (HID.length) { const r = el('button', 'chip', '↩️ Rimetti le ' + HID.length + ' parole tolte'); r.onclick = () => { HID = []; store('rubrica_nascoste', HID); W = words(); s.replaceWith(settings()) }; s.appendChild(r) }
    return s
  }

  /* ── la home: due carte grandi ── */
  function home() {
    hush(); app.innerHTML = ''
    const c = el('div', 'cards', '<button class="big" style="background:#7048E8" data-h="r"><span>📒</span>La rubrica<small>' + W.length + (W.length === 1 ? ' parola' : ' parole') + '</small></button><button class="big" style="background:#E8590C" data-h="q"><span>🎯</span>I quiz<small>' + SET.quiz.length + ' giochi</small></button>')
    c.querySelector('[data-h="r"]').onclick = rubrica; c.querySelector('[data-h="q"]').onclick = quizMenu; app.appendChild(c)
    if (opts.mode === 'parent') { const f = el('details', 'set'); f.appendChild(el('summary', '', '<b>⚙️ Impostazioni</b>')); f.style.cursor = 'pointer'; const inner = settings(); inner.style.border = '0'; inner.style.padding = '0'; f.appendChild(inner); app.appendChild(f) }
  }

  /* ── la rubrica: A–Z oppure per lezione ── */
  const first = w => (String(w).normalize('NFD')[0] || '#').toUpperCase()
  function rubrica() {
    hush(); app.innerHTML = ''; app.appendChild(bar('📒 La rubrica', '#7048E8', home))
    const seg = el('div', 'seg', '<button data-v="az">🔤 Dalla A alla Z</button><button data-v="lez">📚 Per lezione</button>')
    seg.querySelectorAll('button').forEach(b => { b.setAttribute('aria-pressed', String(b.dataset.v === view)); b.onclick = () => { view = b.dataset.v; lez = null; rubrica() } }); app.appendChild(seg)
    const add = el('button', 'add', '＋ Aggiungi una parola'); add.onclick = () => form(null, lez || 'mie'); app.appendChild(add)
    const body = el('div', ''); app.appendChild(body)
    if (!W.length) { body.appendChild(el('p', 'sub', 'La rubrica è ancora vuota. Le parole difficili arrivano da sole dai testi di Leggo e capisco e dalle poesie; oppure tocca «Aggiungi una parola».')); return }
    if (view === 'az') {
      const has = new Set(W.map(x => first(x.w))), L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
      if (!letter || !has.has(letter)) letter = [...has].sort()[0]
      body.className = 'book'
      const list = W.filter(x => first(x.w) === letter).sort((a, b) => a.w.localeCompare(b.w, 'it'))
      body.innerHTML = '<div class="list"><div class="lettera">' + esc(letter) + '</div></div><div class="tabsAZ">' + L.map(l => '<button data-l="' + l + '" class="' + (has.has(l) ? 'has' : '') + '" aria-pressed="' + (l === letter) + '" ' + (has.has(l) ? '' : 'disabled') + ' aria-label="Lettera ' + l + '">' + l + '</button>').join('') + '</div>'
      list.forEach(x => body.firstChild.appendChild(wordBtn(x)))
      body.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { letter = b.dataset.l; rubrica() })
    } else if (!lez) {
      body.className = 'lez'
      LEZ.forEach(l => { const n = W.filter(x => x.l === l.id); if (!n.length) return
        const b = el('button', 'lezBtn', '<span>' + esc(l.e) + '</span><span style="font-size:inherit"><b>' + esc(l.t) + '</b><small>' + esc(l.m) + ' · ' + n.length + (n.length === 1 ? ' parola · ' : ' parole · ') + n.map(x => G[x.g]).join('') + '</small></span>'); b.style.background = l.c; b.onclick = () => { lez = l.id; rubrica() }; body.appendChild(b) })
    } else {
      const l = LEZ.find(x => x.id === lez); body.className = 'list'
      const back = el('button', 'chip', '← Tutte le lezioni'); back.style.alignSelf = 'flex-start'; back.onclick = () => { lez = null; rubrica() }; body.appendChild(back)
      const h = el('div', 'prompt'); h.style.textAlign = 'left'; h.textContent = l.e + ' ' + l.t; body.appendChild(h)
      W.filter(x => x.l === lez).forEach(x => body.appendChild(wordBtn(x)))
      const q = el('button', 'go', '🎯 Fai i quiz su queste parole'); q.onclick = () => { scope = lez; quizMenu() }; body.appendChild(q)
    }
  }
  function wordBtn(x) { const b = el('button', 'w', '<span class="e">' + fig(x, 48) + '</span><span><b>' + esc(x.w) + '</b><small>' + esc(x.d) + '</small></span><span class="g" aria-label="' + GL[x.g] + '">' + G[x.g] + '</span>'); b.onclick = () => open(x, b); return b }
  let lastFocus = null
  function open(x, from) {
    lastFocus = from; const l = LEZ.find(z => z.id === x.l)
    pop.innerHTML = '<div class="box" role="dialog" aria-modal="true" aria-label="' + esc(x.w) + '"><div class="pic">' + fig(x, 180) + '</div><div class="word">' + esc(x.w) + '</div><div class="def">' + esc(x.d) + '</div>' + (x.x ? '<div class="ex">«' + esc(x.x) + '»</div>' : '') + '<div class="sub">' + esc(l.e) + ' ' + esc(l.t) + '</div><div class="steps">' + G.map((g, i) => '<span class="' + (i === x.g ? 'on' : '') + '">' + g + ' ' + GL[i] + '</span>').join('') + '</div><div class="row"><button class="a" id="smr-pS">🔊 Ascolta</button><button id="smr-pC">✕ Chiudi</button></div><div class="row"><button id="smr-pE">✏️ Modifica</button><button id="smr-pD">🗑️ Togli</button></div></div>'
    pop.hidden = false; $('pC').focus(); speak(x.w + '. ' + x.d)
    $('pS').onclick = () => speak(x.w + '. ' + x.d + (x.x ? '. ' + x.x : '')); $('pC').onclick = close
    $('pE').onclick = () => { close(); form(x, x.l) }
    $('pD').onclick = () => { if (!confirm('Togliere «' + x.w + '» dalla rubrica?')) return
      MINE = MINE.filter(z => key(z.w) !== key(x.w)); if (auto.words.some(z => key(z.w) === key(x.w)) && !HID.includes(key(x.w))) { HID.push(key(x.w)); store('rubrica_nascoste', HID) }
      saveMine(); close(); rubrica() }
  }
  function close() { pop.hidden = true; hush(); lastFocus && lastFocus.isConnected && lastFocus.focus() }
  pop.onclick = e => { if (e.target === pop) close() }
  const onKey = e => { if (e.key === 'Escape' && !pop.hidden) close() }
  document.addEventListener('keydown', onKey)

  /* ── ＋ aggiungere o modificare una parola: parola, significato, figura (emoji o foto), frase di esempio, lezione ── */
  const EMO = ['📌', '😊', '😡', '😢', '😲', '🏠', '🏰', '🌳', '🌍', '🐶', '🐆', '🦒', '🦴', '👣', '🍽️', '🎁', '💎', '🌙', '⭐', '🔍', '🚶', '✋', '📚', '✏️']
  function form(x, lz) {
    hush(); const isNew = !x; x = x || { w: '', d: '', e: '📌', x: '', l: lz || 'mie' }
    app.innerHTML = ''; app.appendChild(bar(isNew ? '📒 La rubrica › ＋ Nuova parola' : '📒 La rubrica › ✏️ ' + esc(x.w), '#7048E8', rubrica))
    const st = el('div', 'stage form')
    st.innerHTML = '<label for="smr-fW">La parola</label><input id="smr-fW" maxlength="40" placeholder="es. furibondo">' +
      '<label for="smr-fD">Cosa vuol dire</label><input id="smr-fD" maxlength="160" placeholder="es. molto, molto arrabbiato">' +
      '<label>La figura</label><div id="smr-fPv"></div><div class="photo"><label>📷 Scatta<input type="file" accept="image/*" capture="environment" hidden id="smr-fP1"></label><label>🖼️ Galleria<input type="file" accept="image/*" hidden id="smr-fP2"></label><button type="button" id="smr-fPx" aria-label="Togli la foto" hidden>🗑️</button></div>' +
      '<div class="sub">oppure scegli un’emoji:</div><div class="emos" id="smr-fE"></div>' +
      '<label for="smr-fX">Una frase di esempio (facoltativa)</label><input id="smr-fX" maxlength="160" placeholder="es. Il papà era furibondo.">' +
      '<label for="smr-fL">In quale lezione</label><select id="smr-fL">' + LEZ.map(l => '<option value="' + esc(l.id) + '">' + esc(l.e + ' ' + l.t) + '</option>').join('') + '</select>' +
      '<div class="say" id="smr-fM"></div><button class="go" id="smr-fS">💾 Salva nella rubrica</button>'
    app.appendChild(st)
    $('fW').value = x.w; $('fD').value = x.d; $('fX').value = x.x || ''; $('fL').value = x.l; let emo = x.e || '📌', img = x.img || ''
    const drawE = () => { const b = $('fE'); b.innerHTML = ''; EMO.forEach(e => { const k = el('button', '', e); k.type = 'button'; k.setAttribute('aria-pressed', String(e === emo)); k.onclick = () => { emo = e; drawE() }; b.appendChild(k) }) }; drawE()
    const drawP = () => { const s = src(img); $('fPv').innerHTML = s ? '<img class="prev" alt="" src="' + esc(s) + '">' : img ? '<div class="sub">📷 Foto aggiunta ✓</div>' : ''; $('fPx').hidden = !img }; drawP()
    const pick = async f => {
      if (!f) return; $('fM').textContent = '…'
      try {
        const bmp = await createImageBitmap(f), k = Math.min(1, 1000 / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas')
        c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height)
        if (opts.demo) { img = c.toDataURL('image/jpeg', .7); $('fM').textContent = ''; drawP(); return }
        const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .85)); const fd = new FormData(); fd.append('file', new File([blob], 'parola.jpg', { type: 'image/jpeg' }))
        const r = await fetch('/api/qphotos', { method: 'POST', body: fd })
        if (!r.ok) throw new Error(r.status === 401 || r.status === 403 ? 'genitore' : 'upload')
        const j = await r.json(); SIGN[j.url] = j.signed; img = j.url; $('fM').textContent = ''; drawP()
      } catch (e) { $('fM').textContent = e.message === 'genitore' ? 'Le foto si caricano dall’area Genitore → 📒 La mia rubrica.' : 'La foto non si è caricata: controlla la connessione e riprova.' }
    }
    $('fP1').onchange = () => pick($('fP1').files[0]); $('fP2').onchange = () => pick($('fP2').files[0])
    $('fPx').onclick = () => { if (/^https:\/\//.test(img) && img !== x.img) fetch('/api/qphotos?u=' + encodeURIComponent(img), { method: 'DELETE' }).catch(() => {}); img = ''; drawP() }
    $('fS').onclick = () => {
      const w = $('fW').value.trim(), d = $('fD').value.trim()
      if (!w || !d) { $('fM').textContent = 'Scrivi la parola e cosa vuol dire'; return }
      if (key(w) !== key(x.w) && W.some(z => key(z.w) === key(w))) { $('fM').textContent = 'Questa parola c’è già nella rubrica'; return }
      const nw = { w, d, e: emo, x: $('fX').value.trim(), l: $('fL').value, ...(img ? { img } : {}) }
      MINE = MINE.filter(z => key(z.w) !== key(x.w) && key(z.w) !== key(w))
      if (!isNew && key(x.w) !== key(w)) { if (auto.words.some(z => key(z.w) === key(x.w)) && !HID.includes(key(x.w))) { HID.push(key(x.w)); store('rubrica_nascoste', HID) } if (GR[key(x.w)]) { GR[key(w)] = GR[key(x.w)]; store('rubrica_gradini', GR) } }
      MINE.push(nw); saveMine()
      letter = first(w); if (view === 'lez') lez = nw.l; rubrica(); speak(w + '. ' + d)
    }
    $('fW').focus()
  }

  /* ── i quiz ── */
  const pool = () => scope === 'tutte' ? W : W.filter(x => x.l === scope)
  function quizMenu() {
    hush(); app.innerHTML = ''; app.appendChild(bar('🎯 I quiz', '#E8590C', home))
    if (W.length < 2) { app.appendChild(el('p', 'sub', 'Per i quiz servono almeno 2 parole nella rubrica.')); return }
    if (scope !== 'tutte' && !W.some(x => x.l === scope)) scope = 'tutte'
    const sc = el('div', 'scope'); [['tutte', '📒 Tutte'], ...LEZ.filter(l => W.some(x => x.l === l.id)).map(l => [l.id, l.e + ' ' + l.t])].forEach(([id, t]) => { const b = el('button', 'chip', esc(t)); b.setAttribute('aria-pressed', String(scope === id)); b.onclick = () => { scope = id; quizMenu() }; sc.appendChild(b) })
    app.appendChild(sc)
    const cs = el('div', 'cards')
    QUIZ.filter(q => SET.quiz.includes(q[0])).forEach(([id, e, t, c]) => { const b = el('button', 'big', '<span>' + e + '</span>' + t); b.style.background = c; b.onclick = () => play(id); cs.appendChild(b) })
    app.appendChild(cs)
  }
  /* prima le parole 🌱, poi 🌿, poi 🌳 */
  const pickWords = n => shuffle(pool()).sort((a, b) => a.g - b.g).slice(0, Math.min(n, pool().length))
  const others = x => shuffle((pool().length > 2 ? pool() : W).filter(z => key(z.w) !== key(x.w))).slice(0, 2)
  const done = (st, id) => { st.innerHTML = '<div class="star">⭐</div><div class="prompt">Bravissimo!</div><div class="sub">Le parole giuste salgono di un gradino.</div>'; const a = el('button', 'go', '🔄 Ancora'); a.onclick = () => play(id); st.appendChild(a); speak('Bravissimo!'); opts.onWin && opts.onWin() }
  function play(id) {
    hush(); const q = QUIZ.find(x => x[0] === id); app.innerHTML = ''; app.appendChild(bar('🎯 I quiz › ' + q[1] + ' ' + q[2], q[3], quizMenu))
    const st = el('div', 'stage'); app.appendChild(st)
    if (id === 'img') return matchGame(st)
    const list = pickWords(5); let i = 0
    const next = () => {
      if (!st.isConnected) return
      if (i >= list.length) return done(st, id)
      const x = list[i]; st.innerHTML = '<div class="dots">' + list.map((_, k) => '<i class="' + (k < i ? 'ok' : k === i ? 'on' : '') + '"></i>').join('') + '</div>'
      const say = el('div', 'say'), pic = SET.pic ? '<span class="emoji">' + fig(x, 110) + '</span>' : ''
      const win = () => { grade(x, 1); i++; setTimeout(next, 700) }
      let tries = 0
      const miss = (b) => { if (++tries === 1) grade(x, -1); wiggle(b, say) }
      const re = new RegExp('(^|[^\\p{L}])(' + x.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![\\p{L}])', 'iu')
      let kind = id
      if (id === 'frase' && !re.test(x.x || '')) kind = 'quale'
      if (kind === 'cosa' || kind === 'quale' || kind === 'frase') {
        const p = el('div', 'prompt')
        if (kind === 'cosa') { p.innerHTML = pic + '<span class="qw">Cosa</span> vuol dire «' + esc(x.w) + '»?'; speak('Cosa vuol dire ' + x.w + '?') }
        if (kind === 'quale') { p.innerHTML = pic + '<span class="qw">Qual</span> è la parola?<div class="sub" style="font-size:19px;margin-top:6px">' + esc(x.d) + '</div>'; speak('Qual è la parola? ' + x.d) }
        if (kind === 'frase') { p.innerHTML = pic + '<span class="qw">Quale</span> parola manca?<div style="font-size:19px;margin-top:8px;font-weight:800">' + esc(x.x).replace(re, '$1<span style="color:var(--vio)">_____</span>') + '</div>'; speak('Quale parola manca?') }
        const o = el('div', 'opts')
        shuffle([x, ...others(x)]).forEach(z => { const b = el('button', 'opt'); b.textContent = kind === 'cosa' ? z.d : z.w
          b.onclick = () => { if (key(z.w) === key(x.w)) { b.classList.add('ok'); say.textContent = ''; speak(x.w + '. ' + x.d); win() } else miss(b) }; o.appendChild(b) })
        st.append(p, o, say)
      } else {
        const p = el('div', 'prompt', pic + '<span class="qw">Come</span> si scrive?<div class="sub" style="font-size:17px">' + esc(x.d) + '</div>')
        const hear = el('button', 'chip', '🔊 Riascolta'); hear.style.alignSelf = 'center'; hear.onclick = () => { const v = SET.voice; SET.voice = true; speak(x.w); SET.voice = v }
        const word = [...x.w.toUpperCase()]; let pos = 0
        const slots = el('div', 'slots', word.map(c => '<span>' + (/[\p{L}]/u.test(c) ? '' : esc(c)) + '</span>').join(''))
        const skip = () => { while (pos < word.length && !/[\p{L}]/u.test(word[pos])) pos++ }; skip()
        const letters = word.filter(c => /[\p{L}]/u.test(c))
        const extra = SET.extra ? shuffle('ABCDEFGILMNOPRSTUVZ'.split('').filter(c => !letters.includes(c))).slice(0, 3) : []
        const keys = el('div', 'keys')
        shuffle([...letters, ...extra]).forEach(ch => { const b = el('button', '', esc(ch)); b.onclick = () => {
          if (ch === word[pos]) { slots.children[pos].textContent = ch; b.disabled = true; pos++; skip(); say.textContent = ''; if (pos >= word.length) { speak(x.w); win() } } else miss(b) }; keys.appendChild(b) })
        st.append(p, hear, slots, keys, say); const v = SET.voice; SET.voice = true; speak(x.w); SET.voice = v
      }
    }
    next()
  }
  /* 🖼️ parola e immagine: si tocca una figura e poi la sua parola */
  function matchGame(st) {
    const list = pickWords(4); let sel = null, left = list.length; const say = el('div', 'say')
    st.innerHTML = '<div class="prompt"><span class="qw">Quale</span> parola va con la figura?</div><div class="sub">Tocca una figura, poi la sua parola.</div>'; speak('Quale parola va con la figura?')
    const g = el('div', 'match')
    const pics = shuffle(list).map(x => { const b = el('button', '', '<span class="pic">' + fig(x, 52) + '</span>'); b.setAttribute('aria-label', 'figura'); b.onclick = () => { pics.forEach(p => p.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); sel = x }; b._x = x; return b })
    const ws = shuffle(list).map(x => { const b = el('button', ''); b.textContent = x.w; b.onclick = () => {
      if (!sel) { say.textContent = 'Prima tocca una figura'; return }
      if (key(sel.w) === key(x.w)) { b.classList.add('done'); pics.find(p => p._x === x).classList.add('done'); speak(x.w); grade(x, 1); sel = null; say.textContent = ''; if (--left === 0) setTimeout(() => st.isConnected && done(st, 'img'), 600) }
      else wiggle(b, say) }; return b })
    pics.forEach((p, k) => { g.appendChild(p); g.appendChild(ws[k]) }); st.append(g, say)
  }

  home()
  return () => { hush(); document.removeEventListener('keydown', onKey); root.innerHTML = '' }
}

/* le parole della demo (scritte apposta) */
const DEMO = {
  lessons: [{ id: 'd1', t: 'Il regalo per Babbo Natale', e: '🎅', m: 'Letture' }, { id: 'd2', t: 'Chi erano i nostri antenati?', e: '🌍', m: 'Storia' }, { id: 'd3', t: 'L’Australopiteco', e: '🦴', m: 'Storia' }],
  words: [
    { w: 'furibondo', d: 'molto, molto arrabbiato', e: '😡', x: 'Quando ha visto il vaso rotto, il papà era furibondo.', l: 'd1' },
    { w: 'doni', d: 'i regali', e: '🎁', x: 'Sotto l’albero ci sono tanti doni.', l: 'd1' },
    { w: 'slitta', d: 'il carro sulla neve tirato dalle renne', e: '🛷', x: 'Le renne tirano la slitta nel cielo.', l: 'd1', img: '/lezioni/babbo-natale.jpg' },
    { w: 'palazzo', d: 'una casa molto grande', e: '🏰', x: 'Il re vive in un palazzo.', l: 'd1' },
    { w: 'savana', d: 'terra secca con erba alta e pochi alberi', e: '🦒', x: 'Nella savana vivono le giraffe.', l: 'd2' },
    { w: 'foresta', d: 'un bosco grande con tantissimi alberi', e: '🌳', x: 'Nella foresta fa ombra.', l: 'd2' },
    { w: 'predatori', d: 'animali che cacciano altri animali', e: '🐆', x: 'Il leopardo è uno dei predatori della savana.', l: 'd2' },
    { w: 'bipedi', d: 'che camminano su due piedi', e: '🚶', x: 'Noi siamo bipedi, il cane no.', l: 'd3' },
    { w: 'fossili', d: 'resti antichissimi diventati di pietra', e: '🦴', x: 'Al museo ho visto i fossili dei dinosauri.', l: 'd3' },
    { w: 'impronte', d: 'i segni lasciati dai piedi', e: '👣', x: 'Sulla sabbia ci sono le mie impronte.', l: 'd3' },
    { w: 'onnivori', d: 'che mangiano di tutto', e: '🍽️', x: 'Gli orsi sono onnivori: mangiano pesci e bacche.', l: 'd3' },
  ],
}
