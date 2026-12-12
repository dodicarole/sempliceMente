// @ts-nocheck
/*
 * ✍️ Ascolto e scrivo: la voce detta una parola (o una frase breve) e il bambino la scrive,
 * con le lettere da scegliere o con la tastiera dell'app. Gli aiuti si tolgono piano piano (🌱 🌿 🌳).
 * Liste pronte a gruppi di difficoltà, le parole della scuola (scritte dal genitore) e «Da ripassare».
 * Tutto è per figlio (dettato_*). Quando sbaglia: solo «Riprova».
 */
export interface DettatoOptions { mode?: 'child' | 'parent'; allowSettings?: boolean; onWin?: () => void; lang?: 'it' | 'fr' }

export const DETTATO_CSS = `
.smd{--ground:#EDF0FB;--card:#fff;--text:#1F2147;--soft:#545B88;--line:#D6DBF2;--main:#5468D8;--ok:#2F9E44;--okbg:#D3F9D8;--fix:#E8590C;--fixbg:#FFE8CC;--radius:22px;color:var(--text);-webkit-tap-highlight-color:transparent}
.smd *{box-sizing:border-box}
.smd button,.smd textarea{font-family:inherit;color:inherit}
.smd button{cursor:pointer;touch-action:manipulation}
.smd button:focus-visible{outline:4px solid #FFC93C;outline-offset:3px}
.smd [hidden]{display:none!important}
.smd .app{max-width:640px;margin:0 auto;padding:4px 0 40px;display:flex;flex-direction:column;gap:14px}
.smd .bar{display:flex;align-items:center;gap:8px}
.smd .back{border:0;background:var(--card);width:52px;height:52px;border-radius:14px;font-size:24px;flex:none}
.smd .here{flex:1;background:var(--card);border-radius:14px;padding:0 14px;font-weight:800;min-height:52px;display:flex;align-items:center;gap:6px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.smd .here small{color:var(--soft);font-weight:700}
.smd .gear{flex:none;width:52px;height:52px;border-radius:14px;border:2px solid var(--line);background:var(--card);font-size:22px}
.smd .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px}
.smd .card{border:0;border-radius:var(--radius);padding:18px 16px;text-align:left;background:var(--card);border-left:8px solid var(--c);display:flex;flex-direction:column;gap:4px;min-height:118px}
.smd .card .e{font-size:34px;line-height:1.1}
.smd .card b{font-size:20px}
.smd .card .d{color:var(--soft);font-size:15px;font-weight:700}
.smd .card[disabled]{opacity:.5;cursor:default}
.smd .ex{background:var(--card);border-radius:var(--radius);padding:16px 12px 20px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px}
.smd .prog{display:flex;justify-content:center;gap:6px}
.smd .prog i{width:12px;height:12px;border-radius:50%;background:var(--line)}
.smd .prog i.d{background:var(--ok)}.smd .prog i.n{background:var(--main);width:22px;border-radius:6px}
.smd .pic{font-size:66px;line-height:1.1}
.smd .listen{display:flex;justify-content:center;gap:10px;flex-wrap:wrap}
.smd .lb{border:0;border-radius:18px;min-height:60px;padding:0 20px;font-weight:900;font-size:20px;background:var(--main);color:#fff;box-shadow:0 5px 0 #3B4BB0}
.smd .lb.slow{background:var(--card);color:var(--text);border:2px solid var(--line);box-shadow:0 5px 0 var(--line)}
.smd .model{font-size:32px;font-weight:900;letter-spacing:.06em;color:var(--main)}
.smd .model small{display:block;font-size:15px;letter-spacing:0;color:var(--soft);font-weight:700}
.smd .boxes{display:flex;flex-wrap:wrap;justify-content:center;gap:12px 18px;min-height:62px}
.smd .word{display:flex;gap:4px}
.smd .bx{width:46px;height:58px;border-radius:12px;border:3px solid var(--sc,var(--line));background:var(--ground);font-size:31px;font-weight:900;display:flex;align-items:center;justify-content:center}
.smd .bx.cur{box-shadow:0 0 0 3px var(--main)}
.smd .bx.ok{background:var(--okbg);border-color:var(--ok);color:var(--ok)}
.smd .bx.fix{background:var(--fixbg);border-color:var(--fix)}
.smd .free{min-height:62px;width:100%;max-width:520px;border-bottom:4px solid var(--line);font-size:32px;font-weight:900;letter-spacing:.06em;padding:6px;word-break:break-word}
.smd .free .ok{color:var(--ok)}.smd .free .fix{color:var(--fix);text-decoration:underline}
.smd .tiles{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.smd .tile{border:3px solid var(--line);min-width:54px;height:60px;padding:0 12px;border-radius:14px;background:var(--card);font-size:28px;font-weight:900;box-shadow:0 5px 0 var(--line)}
.smd .tile.used{visibility:hidden}
.smd .kb{display:flex;flex-direction:column;gap:6px;width:100%}
.smd .kr{display:flex;justify-content:center;gap:4px}
.smd .k{flex:1;max-width:46px;height:52px;border-radius:10px;border:2px solid var(--line);background:var(--card);font-size:22px;font-weight:900;padding:0;box-shadow:0 3px 0 var(--line)}
.smd .k.w{max-width:150px;flex:3;font-size:16px}
.smd .acts{display:flex;justify-content:center;gap:10px;flex-wrap:wrap}
.smd .go{border:0;border-radius:16px;min-height:58px;padding:0 24px;font-size:20px;font-weight:900;background:var(--ok);color:#fff;box-shadow:0 5px 0 #237032}
.smd .del{border:2px solid var(--line);border-radius:16px;min-height:58px;padding:0 18px;font-size:19px;font-weight:800;background:var(--card)}
.smd .msg{min-height:32px;font-size:22px;font-weight:900}
.smd .msg.ok{color:var(--ok)}.smd .msg.fix{color:var(--fix)}
.smd .star{font-size:70px;animation:smdpop .5s ease-out}
.smd .panel{background:var(--card);border-radius:var(--radius);padding:16px;display:flex;flex-direction:column;gap:14px}
.smd .panel h2{font-size:19px;margin:0}
.smd .set{display:flex;flex-direction:column;gap:8px}
.smd .set>span{font-size:15px;font-weight:800;color:var(--soft)}
.smd .chips{display:flex;flex-wrap:wrap;gap:8px}
.smd .chip{min-height:44px;padding:0 12px;border-radius:12px;border:2px solid var(--line);background:var(--ground);font-size:15px;font-weight:800}
.smd .chip[aria-pressed="true"]{background:var(--ok);border-color:var(--ok);color:#fff}
.smd textarea{width:100%;min-height:130px;border-radius:12px;border:2px solid var(--line);background:var(--ground);padding:10px;font-size:17px;font-weight:700}
.smd .hint{color:var(--soft);font-size:14px;font-weight:700;margin:0}
.smd .rev{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:6px}
.smd .rev li{background:var(--ground);border-radius:12px;padding:10px 12px;display:flex;justify-content:space-between;gap:10px;font-weight:800}
.smd .rev em{font-style:normal;color:var(--soft);font-weight:700;font-size:15px}
.smd .btn{min-height:48px;padding:0 16px;border-radius:14px;border:2px solid var(--line);background:var(--card);font-size:16px;font-weight:800}
.smd .btn.main{background:var(--main);border-color:var(--main);color:#fff}
.smd.upper .bx,.smd.upper .tile,.smd.upper .k,.smd.upper .free,.smd.upper .model{text-transform:uppercase}
@keyframes smdpop{0%{transform:scale(.6)}60%{transform:scale(1.1)}100%{transform:scale(1)}}
@media (max-width:420px){.smd .bx{width:38px;height:50px;font-size:26px}.smd .k{height:46px;font-size:19px}.smd .tile{min-width:46px;height:54px;font-size:25px}}
@media (prefers-reduced-motion:reduce){.smd *{animation:none!important}}
`

/* le liste pronte: parola, sillabe, immagine */
const GROUPS = [
 {id:'corte',e:'🍎',c:'#2F9E44',t:'Parole corte',d:'casa, mela, luna…',w:[['casa','ca-sa','🏠'],['mela','me-la','🍎'],['luna','lu-na','🌙'],['mano','ma-no','✋'],['sole','so-le','☀️'],['neve','ne-ve','❄️'],['topo','to-po','🐭'],['pera','pe-ra','🍐'],['rana','ra-na','🐸'],['rosa','ro-sa','🌹']]},
 {id:'lunghe',e:'🍌',c:'#1C7ED6',t:'Parole lunghe',d:'banana, matita…',w:[['banana','ba-na-na','🍌'],['patata','pa-ta-ta','🥔'],['matita','ma-ti-ta','✏️'],['pecora','pe-co-ra','🐑'],['limone','li-mo-ne','🍋'],['tavolo','ta-vo-lo','🪑'],['pomodoro','po-mo-do-ro','🍅'],['telefono','te-le-fo-no','📞']]},
 {id:'gngl',e:'🕷️',c:'#AE3EC9',t:'gn e gl',d:'ragno, foglia…',w:[['ragno','ra-gno','🕷️'],['legno','le-gno','🪵'],['cigno','ci-gno','🦢'],['foglia','fo-glia','🍃'],['maglia','ma-glia','👕'],['coniglio','co-ni-glio','🐰'],['famiglia','fa-mi-glia','👨‍👩‍👧']]},
 {id:'chci',e:'🔑',c:'#E8590C',t:'ch, gh, ci, ce, gi, ge',d:'chiave, funghi, gelato…',w:[['chiave','chia-ve','🔑'],['funghi','fun-ghi','🍄'],['cena','ce-na','🍽️'],['arancia','a-ran-cia','🍊'],['giraffa','gi-raf-fa','🦒'],['gelato','ge-la-to','🍦'],['chiesa','chie-sa','⛪']]},
 {id:'scqu',e:'🐟',c:'#0CA678',t:'sc, qu, cu',d:'pesce, scuola, acqua…',w:[['pesce','pe-sce','🐟'],['scala','sca-la','🪜'],['sciarpa','sciar-pa','🧣'],['scuola','scuo-la','🏫'],['quadro','qua-dro','🖼️'],['acqua','ac-qua','💧'],['cuoco','cuo-co','🧑‍🍳'],['cuore','cuo-re','❤️']]},
 {id:'doppie',e:'⚽',c:'#F08C00',t:'Le doppie',d:'palla, gatto, nonno…',w:[['palla','pal-la','⚽'],['gatto','gat-to','🐱'],['mamma','mam-ma','👩'],['letto','let-to','🛏️'],['sasso','sas-so','🪨'],['nonno','non-no','👴'],['penna','pen-na','🖊️'],['coppa','cop-pa','🏆']]},
 {id:'acc',e:'☕',c:'#C2255C',t:'Accento e apostrofo',d:'caffè, città, l’ape…',w:[['caffè','caf-fè','☕'],['città','cit-tà','🏙️'],['papà','pa-pà','👨'],['tè','tè','🍵'],["l'ape","l'a-pe",'🐝'],["l'albero","l'al-be-ro",'🌳'],["l'uovo","l'uo-vo",'🥚']]},
 {id:'frasi',e:'💬',c:'#5468D8',t:'Frasi brevi',d:'Il sole è giallo.',w:[['Il sole è giallo.','','☀️'],['La mela è rossa.','','🍎'],['Il cane corre.','','🐕'],['Oggi piove.','','🌧️'],['Ho una matita.','','✏️'],['La rana salta.','','🐸']]},
]
const GROUPS_FR = [
 {id:'courts',e:'🌙',c:'#2F9E44',t:'Mots courts',d:'lune, vélo, moto…',w:[['lune','lu-ne','🌙'],['vélo','vé-lo','🚲'],['moto','mo-to','🏍️'],['robe','ro-be','👗'],['livre','li-vre','📖'],['tomate','to-ma-te','🍅'],['sac','sac','👜'],['lit','lit','🛏️'],['ami','a-mi','🧒'],['pirate','pi-ra-te','🏴‍☠️']]},
 {id:'ouon',e:'🐰',c:'#1C7ED6',t:'ou, on, an, in',d:'poule, maman, lapin…',w:[['poule','pou-le','🐔'],['loup','loup','🐺'],['mouton','mou-ton','🐑'],['bonbon','bon-bon','🍬'],['maman','ma-man','👩'],['orange','o-ran-ge','🍊'],['lapin','la-pin','🐰'],['sapin','sa-pin','🎄']]},
 {id:'chgn',e:'🍄',c:'#AE3EC9',t:'ch, gn, ill',d:'vache, montagne, fille…',w:[['chien','chien','🐕'],['cheval','che-val','🐴'],['vache','va-che','🐄'],['montagne','mon-ta-gne','🏔️'],['champignon','cham-pi-gnon','🍄'],['abeille','a-beil-le','🐝'],['fille','fil-le','👧'],['feuille','feuil-le','🍃']]},
 {id:'accents',e:'👶',c:'#E8590C',t:'é, è, ê',d:'bébé, mère, fête…',w:[['bébé','bé-bé','👶'],['école','é-co-le','🏫'],['café','ca-fé','☕'],['mère','mè-re','👩'],['flèche','flè-che','🏹'],['fête','fê-te','🎉'],['forêt','fo-rêt','🌲'],['tête','tê-te','🙂']]},
 {id:'auoi',e:'⛵',c:'#0CA678',t:'au, eau, oi, ai',d:'bateau, étoile, maison…',w:[['bateau','ba-teau','⛵'],['gâteau','gâ-teau','🎂'],['oiseau','oi-seau','🐦'],['roi','roi','👑'],['étoile','é-toi-le','⭐'],['maison','mai-son','🏠'],['lait','lait','🥛']]},
 {id:'doubles',e:'🍎',c:'#F08C00',t:'Les lettres doubles',d:'pomme, balle, carotte…',w:[['pomme','pom-me','🍎'],['balle','bal-le','⚽'],['carotte','ca-rot-te','🥕'],['ballon','bal-lon','🎈'],['lunettes','lu-net-tes','👓'],['poisson','pois-son','🐟'],['trottinette','trot-ti-net-te','🛴']]},
 {id:'phrases',e:'💬',c:'#5468D8',t:'Phrases courtes',d:'Le chat dort.',w:[['Le chat dort.','','🐱'],['Il pleut.','','🌧️'],['Le soleil brille.','','☀️'],["J'ai une pomme.",'','🍎'],['La lune est belle.','','🌙'],['Le chien court.','','🐕']]},
]
/* i testi dell'interfaccia */
const TX = {
 it: { here:'Sei qui:', back:'Indietro', scuola:'Le parole della scuola', scuolaNone:'Le scrive il genitore', allena:'Allenamento', allenaD:'Parole a gruppi, dalle più facili', rip:'Da ripassare', ripNone:'Niente da ripassare', w1:' parola', wn:' parole', set:'⚙️ Impostazioni', listen:'🔊 Ascolta', slow:'🐢 Piano', look:'Guarda bene e scrivila anche tu', next:'Avanti →', del:'⌫ Cancella', check:'✅ Controlla', space:'spazio', ok:'Giusto!', okNow:'Ora è giusta!', retry:'Riprova', well:'Ottimo lavoro!', wrote:n=>'Hai scritto '+n+(n===1?' parola':' parole')+'.', again:'🔄 Ancora', toCards:'Torna alle card',
   pTitle:'⚙️ Ascolto e scrivo · impostazioni', pAids:'🧩 Gli aiuti', a1:'🌱 Immagine e caselle a colori', a2:'🌿 Solo le caselle', a3:'🌳 Solo la voce', pHow:'✍️ Come scrive', tiles:'🔤 Lettere da scegliere', kb:'⌨️ Tastiera', pN:'🔢 Quante parole per volta', pCase:'🔠 Le lettere', up:'STAMPATELLO MAIUSCOLO', low:'minuscolo', pVoice:'🐢 La voce', v1:'Lenta', v2:'Normale', v3:'Veloce',
   pSchool:'🎒 Le parole della scuola (una parola o una frase per riga; si può aggiungere un’emoji: casa 🏠)', save:'💾 Salva le parole', fromRub:'📒 Aggiungi le parole della mia rubrica', saved:'✅ Salvate: ', pRip:'🔁 Da ripassare', ripEmpty:'Ancora niente: qui arrivano le parole da allenare di più.', clear:'🧹 Svuota la lista' },
 fr: { here:'Tu es ici :', back:'Retour', scuola:'Les mots de l’école', scuolaNone:'Le parent les écrit', allena:'Entraînement', allenaD:'Des mots par groupes, des plus faciles', rip:'À revoir', ripNone:'Rien à revoir', w1:' mot', wn:' mots', set:'⚙️ Réglages', listen:'🔊 Écoute', slow:'🐢 Doucement', look:'Regarde bien et écris-le toi aussi', next:'Suivant →', del:'⌫ Effacer', check:'✅ Vérifier', space:'espace', ok:'Juste !', okNow:'Maintenant c’est juste !', retry:'Réessaie', well:'Super travail !', wrote:n=>'Tu as écrit '+n+(n===1?' mot':' mots')+'.', again:'🔄 Encore', toCards:'Retour aux cartes',
   pTitle:'⚙️ J’écoute et j’écris · réglages', pAids:'🧩 Les aides', a1:'🌱 Image et cases en couleurs', a2:'🌿 Seulement les cases', a3:'🌳 Seulement la voix', pHow:'✍️ Comment il écrit', tiles:'🔤 Lettres à choisir', kb:'⌨️ Clavier', pN:'🔢 Combien de mots à la fois', pCase:'🔠 Les lettres', up:'MAJUSCULES', low:'minuscules', pVoice:'🐢 La voix', v1:'Lente', v2:'Normale', v3:'Rapide',
   pSchool:'🎒 Les mots de l’école (un mot ou une phrase par ligne ; on peut ajouter un emoji : maison 🏠)', save:'💾 Enregistrer les mots', fromRub:'📒 Ajouter les mots de mon répertoire', saved:'✅ Enregistrés : ', pRip:'🔁 À revoir', ripEmpty:'Rien pour l’instant : ici arrivent les mots à entraîner davantage.', clear:'🧹 Vider la liste' },
}
const LETTERS = 'abcdefghilmnopqrstuvz'
const PAL = ['#74C0FC','#FFA94D','#8CE99A','#E599F7','#FFD43B']

export function mountDettato(root: HTMLElement, opts: DettatoOptions = {}): () => void {
  const mode = opts.mode || 'child'
  const FR = opts.lang === 'fr', L = FR ? TX.fr : TX.it, GR = FR ? GROUPS_FR : GROUPS
  const SFX = FR ? '_fr' : ''  // le parole della scuola e i ripassi sono per lingua
  const VOICE = FR ? 'fr-FR' : 'it-IT'
  const store = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d } catch (e) { return d } }
  const keepS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} }
  let SET = Object.assign({ gradino: 1, modo: 'tiles', n: 5, maiu: false, vel: 0.85 }, store('dettato_impostazioni', {}))
  let SCUOLA = store('dettato_scuola' + SFX, [])
  let RIP = store('dettato_ripasso' + SFX, {})
  let view = { v: 'home' }, S = null, showSet = false, dead = false
  const timers = []
  const later = (f, ms) => { const t = setTimeout(() => { if (!dead) f() }, ms); timers.push(t) }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }

  /* la voce (italiano) */
  const keep = []
  function utter(t, rate) {
    const u = new SpeechSynthesisUtterance(t); u.lang = VOICE; u.rate = rate
    const vs = speechSynthesis.getVoices(), v = vs.find(v => v.lang === VOICE) || vs.find(v => v.lang.startsWith(VOICE.slice(0, 2))); if (v) u.voice = v
    keep.push(u); if (keep.length > 20) keep.shift(); return u
  }
  function speak(t, rate) { try { speechSynthesis.cancel(); const u = utter(t, rate || SET.vel); setTimeout(() => speechSynthesis.speak(u), 70) } catch (e) {} }
  function speakSlow(it) {
    const parts = it.s ? it.s.split('-') : it.w.replace(/[.!?]/g, '').split(' ')
    try { speechSynthesis.cancel(); setTimeout(() => parts.forEach(p => speechSynthesis.speak(utter(FR ? p : p.replace("l'", 'l '), 0.6))), 70) } catch (e) {}
  }

  /* che tipo di difficoltà (per la lista del genitore) */
  function tipo(w) { w = w.toLowerCase()
    if (FR) {
      if (/ /.test(w)) return 'Phrases'
      if (/ch|gn|ill/.test(w)) return 'ch, gn, ill'
      if (/([bcdfglmnprstvz])\1/.test(w)) return 'Lettres doubles'
      if (/[éèêë]/.test(w)) return 'é, è, ê'
      if (/au|eau|oi|ai/.test(w)) return 'au, eau, oi, ai'
      if (/ou|on|an|en|in|om|am/.test(w)) return 'ou, on, an, in'
      return 'Autres mots' }
    if (/ /.test(w)) return 'Frasi'
    if (/([bcdfglmnprstvz])\1/.test(w)) return 'Doppie'
    if (/gn|gli/.test(w)) return 'gn e gl'
    if (/sc[ieh]|qu|cu[aeio]|cq/.test(w)) return 'sc, qu, cu'
    if (/ch|gh|c[ie]|g[ie]/.test(w)) return 'ch, gh, ci, ce, gi, ge'
    if (/[àèéìòù']/.test(w)) return 'Accento e apostrofo'
    return 'Altre parole' }

  const app = document.createElement('div'); app.className = 'app'
  root.innerHTML = ''; root.appendChild(app)

  function bar(here) {
    return '<div class="bar"><button class="back" data-a="back" aria-label="' + L.back + '">←</button><div class="here">' + '<small>' + L.here + '</small> ' + here + '</div></div>'
  }
  function render() {
    if (dead) return
    root.classList.toggle('upper', !!SET.maiu)
    let h = ''
    if (mode === 'parent') { app.innerHTML = panel(); bind(); return }
    if (view.v === 'home') {
      h += '<div class="cards">'
      h += '<button class="card" style="--c:#1C7ED6" data-a="scuola"' + (SCUOLA.length ? '' : ' disabled') + '><span class="e">🎒</span><b>' + L.scuola + '</b><span class="d">' + (SCUOLA.length ? SCUOLA.length + (SCUOLA.length === 1 ? L.w1 : L.wn) : L.scuolaNone) + '</span></button>'
      h += '<button class="card" style="--c:#2F9E44" data-a="allena"><span class="e">🏋️</span><b>' + L.allena + '</b><span class="d">' + L.allenaD + '</span></button>'
      const nr = Object.keys(RIP).length
      h += '<button class="card" style="--c:#E8590C" data-a="ripassa"' + (nr ? '' : ' disabled') + '><span class="e">🔁</span><b>' + L.rip + '</b><span class="d">' + (nr ? nr + (nr === 1 ? L.w1 : L.wn) : L.ripNone) + '</span></button></div>'
      if (opts.allowSettings) h += '<button class="btn" data-a="set" style="align-self:center">' + L.set + '</button>' + (showSet ? panel() : '')
    } else if (view.v === 'allena') {
      h += bar('🏋️ ' + L.allena)
      h += '<div class="cards">' + GR.map(g => '<button class="card" style="--c:' + g.c + '" data-g="' + g.id + '"><span class="e">' + g.e + '</span><b>' + g.t + '</b><span class="d">' + g.d + '</span></button>').join('') + '</div>'
    } else if (view.v === 'ex') {
      h += bar(view.here) + exercise()
    } else if (view.v === 'end') {
      h += bar(view.here) + '<div class="ex"><div class="star">🌟</div><div class="msg ok">' + L.well + '</div><p class="hint" style="font-size:18px">' + L.wrote(view.n) + '</p><div class="acts"><button class="go" data-a="again">' + L.again + '</button><button class="del" data-a="back">' + L.toCards + '</button></div></div>'
    }
    app.innerHTML = h; bind()
  }

  /* impostazioni del genitore */
  function chips(key, list) { return '<div class="chips">' + list.map(([v, l]) => '<button class="chip" aria-pressed="' + (SET[key] === v) + '" data-set="' + key + '" data-v="' + v + '">' + l + '</button>').join('') + '</div>' }
  function panel() {
    let h = '<section class="panel"><h2>' + L.pTitle + '</h2>'
    h += '<div class="set"><span>' + L.pAids + '</span>' + chips('gradino', [[1, L.a1], [2, L.a2], [3, L.a3]]) + '</div>'
    h += '<div class="set"><span>' + L.pHow + '</span>' + chips('modo', [['tiles', L.tiles], ['kb', L.kb]]) + '</div>'
    h += '<div class="set"><span>' + L.pN + '</span>' + chips('n', [[3, '3'], [5, '5'], [8, '8'], [10, '10']]) + '</div>'
    h += '<div class="set"><span>' + L.pCase + '</span>' + chips('maiu', [[true, L.up], [false, L.low]]) + '</div>'
    h += '<div class="set"><span>' + L.pVoice + '</span>' + chips('vel', [[0.7, L.v1], [0.85, L.v2], [1, L.v3]]) + '</div>'
    h += '<div class="set"><span>' + L.pSchool + '</span><textarea data-k="ta">' + esc(SCUOLA.map(x => x[0] + (x[2] ? ' ' + x[2] : '')).join('\n')) + '</textarea>'
    h += '<div class="chips"><button class="btn main" data-a="savew">' + L.save + '</button>' + '<button class="btn" data-a="fromrub">' + L.fromRub + '</button>' + '</div><p class="hint" data-k="saved"></p></div>'
    const keys = Object.keys(RIP)
    h += '<div class="set"><span>' + L.pRip + '</span>'
    if (!keys.length) h += '<p class="hint">' + L.ripEmpty + '</p>'
    else { const by = {}; keys.forEach(k => { (by[RIP[k].t] = by[RIP[k].t] || []).push(k) })
      h += '<ul class="rev">' + Object.entries(by).map(([t, ws]) => '<li><span>' + esc(t) + '<br><em>' + ws.map(esc).join(', ') + '</em></span><span>' + ws.length + '</span></li>').join('') + '</ul><div class="chips"><button class="btn" data-a="clearrip">' + L.clear + '</button></div>' }
    return h + '</div></section>'
  }

  /* l'esercizio */
  const isPhrase = it => / /.test(it.w)
  const target = it => it.w.replace(/[.!?]$/, '')
  function start(list, here, src) {
    const items = (src === 'scuola' ? list.slice(0, SET.n) : shuffle(list).slice(0, SET.n)).map(x => ({ w: x[0], s: x[1] || '', e: x[2] || '' }))
    if (!items.length) return
    view = { v: 'ex', here, list, src }; S = { items, i: 0, done: 0 }
    newItem(); render()
  }
  function newItem() {
    const it = S.items[S.i]; Object.assign(S, { input: [], used: [], tries: 0, msg: '', state: 'write', mark: null, show: false })
    if (SET.modo === 'tiles') {
      if (isPhrase(it)) S.pool = shuffle(target(it).split(' '))
      else { let p = [...target(it)]; if (SET.gradino == 3) p = p.concat(shuffle([...(FR ? 'abcdefghijlmnopqrstuvz' : LETTERS)].filter(c => !p.includes(c))).slice(0, 3)); S.pool = shuffle(p) }
    }
    later(() => speak(it.w), 300)
  }
  function exercise() {
    const it = S.items[S.i], phrase = isPhrase(it)
    let h = '<div class="ex"><div class="prog">' + S.items.map((x, k) => '<i class="' + (k < S.i ? 'd' : k === S.i ? 'n' : '') + '"></i>').join('') + '</div>'
    if (SET.gradino == 1 && it.e) h += '<div class="pic" aria-hidden="true">' + it.e + '</div>'
    h += '<div class="listen"><button class="lb" data-a="say">' + L.listen + '</button><button class="lb slow" data-a="slow">' + L.slow + '</button></div>'
    if (S.show) h += '<div class="model">' + esc(target(it)) + '<small>' + L.look + '</small></div>'
    if (SET.gradino < 3 && !(phrase && SET.modo === 'tiles')) {
      if (phrase) {
        const tw = S.input.join('').split(' ')
        h += '<div class="boxes">' + target(it).split(' ').map((w, wi) => '<div class="word">' + [...w].map((_, li) => '<div class="bx ' + (S.mark ? S.mark[wi] : '') + '">' + esc((tw[wi] || '')[li] || '') + '</div>').join('') + '</div>').join('') + '</div>'
      } else {
        const cols = []
        if (it.s && SET.gradino == 1) it.s.split('-').forEach((sy, k) => [...sy].forEach(() => cols.push(PAL[k % PAL.length])))
        else [...target(it)].forEach(() => cols.push(''))
        h += '<div class="boxes"><div class="word">' + cols.map((col, li) => '<div class="bx ' + (li === S.input.length && !S.mark ? 'cur ' : '') + (S.mark ? S.mark[li] || '' : '') + '"' + (col ? ' style="--sc:' + col + '"' : '') + '>' + esc(S.input[li] || '') + '</div>').join('') + '</div></div>'
      }
    } else {
      const ws = phrase ? (SET.modo === 'tiles' ? S.input : S.input.join('').split(' ')) : S.input
      h += '<div class="free">' + ws.map((p, k) => '<span class="' + (S.mark ? (S.mark[k] || 'fix') : '') + '">' + esc(p) + '</span>').join(phrase ? ' ' : '') + '&nbsp;</div>'
    }
    h += '<div class="msg ' + (S.state === 'ok' ? 'ok' : 'fix') + '" aria-live="polite">' + S.msg + '</div>'
    if (S.state === 'ok') return h + '<div class="acts"><button class="go" data-a="next">' + L.next + '</button></div></div>'
    if (SET.modo === 'tiles') h += '<div class="tiles">' + S.pool.map((c, k) => '<button class="tile' + (S.used.includes(k) ? ' used' : '') + '" data-t="' + k + '">' + esc(c) + '</button>').join('') + '</div>'
    else h += keyboard(phrase)
    return h + '<div class="acts"><button class="del" data-a="del">' + L.del + '</button><button class="go" data-a="check">' + L.check + '</button></div></div>'
  }
  function keyboard(phrase) {
    const R = FR ? ['azertyuiop', 'qsdfghjklm', "wxcvbn'", 'éèêàâç', 'ùûîïôœ'] : ['qwertyuiop', 'asdfghjkl', "zxcvbnm'", 'àèéìòù']
    let h = '<div class="kb">' + R.map(r => '<div class="kr">' + [...r].map(c => '<button class="k" data-k="' + esc(c) + '">' + esc(c) + '</button>').join('') + '</div>').join('')
    if (phrase) h += '<div class="kr"><button class="k w" data-k=" ">' + L.space + '</button><button class="k" data-k=".">.</button></div>'
    return h + '</div>'
  }
  function check() {
    const it = S.items[S.i], phrase = isPhrase(it)
    const norm = s => s.toLowerCase().replace(/\s+/g, ' ').replace(/[.!?]$/, '').trim()
    let ok
    if (phrase) {
      const want = norm(target(it)).split(' ')
      const got = (SET.modo === 'tiles' ? S.input.join(' ').toLowerCase() : norm(S.input.join(''))).split(' ')
      S.mark = (SET.modo === 'tiles' ? got : want).map((w, k) => SET.modo === 'tiles' ? (w === want[k] ? 'ok' : 'fix') : (got[k] === w ? 'ok' : 'fix'))
      ok = got.join(' ') === want.join(' ')
    } else {
      const want = [...target(it).toLowerCase()]
      S.mark = want.map((c, k) => (S.input[k] || '').toLowerCase() === c ? 'ok' : 'fix')
      if (S.input.length > want.length) S.mark = S.mark.concat(S.input.slice(want.length).map(() => 'fix'))
      ok = S.input.join('').toLowerCase() === want.join('')
    }
    if (ok) {
      S.state = 'ok'; S.msg = S.show ? L.okNow + ' 👍' : L.ok + ' 🌟'
      if (S.tries === 0 && !S.show && view.src === 'ripassa') { delete RIP[it.w]; keepS('dettato_ripasso' + SFX, RIP) }
      speak(S.show ? L.okNow : L.ok)
    } else {
      S.tries++; S.msg = L.retry; speak(L.retry)
      if (!RIP[it.w]) { RIP[it.w] = { t: tipo(it.w), s: it.s, e: it.e }; keepS('dettato_ripasso' + SFX, RIP) }
      if (S.tries >= 2) S.show = true
      later(() => { if (!S || S.state === 'ok') return; S.mark = null; S.input = []; S.used = []; render() }, 1600)
    }
    render()
  }

  function bind() {
    app.querySelectorAll('[data-a]').forEach(b => b.onclick = () => act(b.dataset.a))
    app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const g = GR.find(x => x.id === b.dataset.g); start(g.w, '🏋️ › ' + g.e + ' ' + g.t, 'allena') })
    app.querySelectorAll('[data-set]').forEach(b => b.onclick = () => { let v = b.dataset.v; v = v === 'true' ? true : v === 'false' ? false : isNaN(+v) ? v : +v; SET[b.dataset.set] = v; keepS('dettato_impostazioni', SET); render() })
    app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { if (S.mark) return; const k = +b.dataset.t; S.used.push(k); S.input.push(S.pool[k]); render() })
    app.querySelectorAll('[data-k]').forEach(b => { if (b.tagName !== 'BUTTON') return; b.onclick = () => { if (S.mark) return; const it = S.items[S.i]; if (S.input.length < (isPhrase(it) ? 80 : target(it).length + 3)) { S.input.push(b.dataset.k); render() } } })
  }
  function act(a) {
    if (a === 'set') { showSet = !showSet; render(); return }
    if (a === 'back') { try { speechSynthesis.cancel() } catch (e) {} ; S = null; view = { v: view.src === 'allena' && view.v !== 'allena' ? 'allena' : 'home' }; render(); return }
    if (a === 'allena') { view = { v: 'allena' }; render(); return }
    if (a === 'scuola') return start(SCUOLA, '🎒 ' + L.scuola, 'scuola')
    if (a === 'ripassa') return start(Object.entries(RIP).map(([w, x]) => [w, x.s, x.e]), '🔁 ' + L.rip, 'ripassa')
    if (a === 'say') return speak(S.items[S.i].w)
    if (a === 'slow') return speakSlow(S.items[S.i])
    if (a === 'del') { if (S.mark) return; if (S.input.length) { S.input.pop(); S.used.pop() } render(); return }
    if (a === 'check') { if (!S.input.length) return; return check() }
    if (a === 'next') {
      S.done++; S.i++
      if (S.i >= S.items.length) { const n = S.done; view = { v: 'end', here: view.here, n, list: view.list, src: view.src }; S = null; opts.onWin && opts.onWin(); speak(L.well); render() }
      else { newItem(); render() }
      return
    }
    if (a === 'again') {
      if (view.src === 'ripassa') { const l = Object.entries(RIP).map(([w, x]) => [w, x.s, x.e]); if (!l.length) { view = { v: 'home' }; render(); return } return start(l, view.here, 'ripassa') }
      return start(view.list, view.here, view.src)
    }
    if (a === 'savew' || a === 'fromrub') {
      const ta = app.querySelector('[data-k="ta"]'); let lines = ta.value.split('\n').map(x => x.trim()).filter(Boolean)
      if (a === 'fromrub') {
        const mine = (store('rubrica_parole' + SFX, {}).list || []).map(x => x.w).filter(Boolean)
        const have = new Set(lines.map(l => l.toLowerCase()))
        mine.forEach(w => { if (!have.has(w.toLowerCase())) lines.push(w) })
      }
      SCUOLA = lines.map(l => { const m = l.match(/^(.*?)\s*(\p{Extended_Pictographic}[\p{Extended_Pictographic}‍️]*)?$/u); return [(m ? m[1] : l).trim(), '', (m && m[2]) || ''] }).filter(x => x[0])
      keepS('dettato_scuola' + SFX, SCUOLA); render()
      const s = app.querySelector('[data-k="saved"]'); if (s) s.textContent = L.saved + SCUOLA.length + (SCUOLA.length === 1 ? L.w1 : L.wn)
      return
    }
    if (a === 'clearrip') { RIP = {}; keepS('dettato_ripasso' + SFX, RIP); render(); return }
  }

  render()
  return () => { dead = true; timers.forEach(clearTimeout); try { speechSynthesis.cancel() } catch (e) {} ; root.innerHTML = '' }
}
