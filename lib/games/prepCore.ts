// @ts-nocheck
/*
 * 🔗 Le preposizioni semplici: di, a, da, in, con, su, per, tra/fra, ognuna con colore, simbolo, domanda-guida e gesto.
 * Scopri, Dov'è? (in, su, tra con i disegni), Completa, Ascolta, Coppie difficili (di/da, in/a, tra/fra) e I trucchi.
 * Impostazioni per figlio (prep_impostazioni).
 */
export interface PrepOptions { mode?: 'child' | 'parent'; allowSettings?: boolean; onWin?: () => void; accent?: string }
export const PREP_CSS = ".smpr{--ground:#EDF0FB;--card:#FFFFFF;--text:#1F2147;--soft:#545B88;--line:#D6DBF2;--done:#2A7A4F;--done-bg:#E6F6EE;--blue:#5468D8;--radius:22px;\n  box-sizing:border-box}\n\n.smpr *{box-sizing:border-box}\n.smpr{margin:0;background:var(--ground);color:var(--text);font-family:ui-rounded,\"SF Pro Rounded\",system-ui,-apple-system,\"Segoe UI\",sans-serif;-webkit-tap-highlight-color:transparent}\n.smpr button{font-family:inherit;color:inherit;cursor:pointer;touch-action:manipulation}\n.smpr button:focus-visible{outline:4px solid #FFC93C;outline-offset:3px}\n.smpr [hidden]{display:none!important}\n.smpr .app{max-width:560px;margin:0 auto;padding:14px 16px 40px;display:flex;flex-direction:column;gap:14px}\n.smpr .title{background:var(--card);border-radius:var(--radius);padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px}\n.smpr .title .l{display:flex;align-items:center;gap:12px}\n.smpr .title .em{font-size:36px}\n.smpr .title h1{margin:0;font-size:21px;font-weight:900}\n.smpr .title p{margin:2px 0 0;font-size:14px;font-weight:700;color:var(--soft)}\n.smpr .gear{flex:none;width:48px;height:48px;border-radius:14px;border:2px solid var(--line);background:var(--ground);font-size:21px}\n.smpr .tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}\n.smpr .tab{min-height:54px;border-radius:14px;border:2px solid var(--line);background:var(--card);font-size:14px;font-weight:800;line-height:1.2;padding:0 4px}\n.smpr .tab[aria-current=\"true\"]{background:#0B7285;border-color:#0B7285;color:#fff}\n.smpr .card{background:var(--card);border-radius:var(--radius);padding:16px;display:flex;flex-direction:column;gap:14px;align-items:center;text-align:center}\n.smpr .ask{margin:0;font-size:23px;font-weight:900;line-height:1.35}\n.smpr .sub{margin:0;font-size:15px;font-weight:700;color:var(--soft);line-height:1.45}\n.smpr .dots{display:flex;gap:6px}\n.smpr .dots span{width:9px;height:9px;border-radius:50%;background:var(--line)}\n.smpr .dots .on{background:#0B7285;width:20px;border-radius:5px}\n.smpr .dots .ok{background:var(--done)}\n.smpr .dots .ko{background:#FFA94D}\n.smpr /* la preposizione: sempre con il suo colore e il suo simbolo */\n.pw{display:inline-flex;align-items:center;gap:4px;padding:0 10px;border-radius:12px;color:#fff;background:var(--c);font-weight:900}\n.smpr .gap{display:inline-block;min-width:70px;border-bottom:4px dashed #0B7285;color:#0B7285}\n.smpr .cards{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;width:100%}\n.smpr .pc{border-radius:20px;border:3px solid var(--c);background:var(--card);padding:12px;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}\n.smpr .pc .w{font-size:32px;font-weight:900;color:var(--c)}\n.smpr .pc .e{font-size:34px}\n.smpr .pc .q{font-size:14px;font-weight:900}\n.smpr .pc .g{font-size:13px;font-weight:800;color:var(--soft)}\n.smpr .pc .ex{font-size:13px;font-weight:700;background:var(--ground);border-radius:10px;padding:4px 8px}\n.smpr .scene{width:100%;max-width:400px}\n.smpr .sent{font-size:26px;font-weight:800;line-height:1.5}\n.smpr .opts{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%}\n.smpr .opts.two{grid-template-columns:repeat(2,1fr)}\n.smpr .opt{min-height:70px;border-radius:18px;border:3px solid var(--c);background:var(--card);font-size:28px;font-weight:900;color:var(--c);box-shadow:0 5px 0 var(--line)}\n.smpr .opt.right{background:var(--done);border-color:var(--done);color:#fff}\n.smpr .wrong{animation:wiggle .4s}\n.smpr .hint{width:100%;border-radius:14px;padding:10px 12px;font-size:16px;font-weight:800;line-height:1.5;text-align:left;background:#FFF6D6;color:#5A4300}\n.smpr .pairs{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}\n.smpr .pb{min-height:48px;padding:0 14px;border-radius:999px;border:2px solid var(--line);background:var(--card);font-size:16px;font-weight:900}\n.smpr .pb[aria-pressed=\"true\"]{background:#0B7285;border-color:#0B7285;color:#fff}\n.smpr .trick{width:100%;border-radius:18px;border:3px solid var(--c);padding:12px 14px;text-align:left;display:flex;flex-direction:column;gap:6px}\n.smpr .trick b{font-size:17px;color:var(--c)}\n.smpr .trick p{margin:0;font-size:16px;font-weight:700;line-height:1.5}\n.smpr .btn{min-height:54px;padding:0 18px;border-radius:16px;border:2px solid var(--line);background:var(--card);font-size:17px;font-weight:800}\n.smpr .btn.main{background:var(--done);border-color:var(--done);color:#fff}\n.smpr .btn.blue{background:#0B7285;border-color:#0B7285;color:#fff}\n.smpr .star{font-size:64px;animation:pop .5s ease-out}\n.smpr .panel{background:var(--card);border-radius:var(--radius);padding:16px;display:flex;flex-direction:column;gap:14px}\n.smpr .set{display:flex;flex-direction:column;gap:8px}\n.smpr .set>span{font-size:15px;font-weight:700;color:var(--soft)}\n.smpr .chips{display:flex;gap:8px;flex-wrap:wrap}\n.smpr .chip{min-height:44px;padding:0 12px;border-radius:12px;border:2px solid var(--line);background:var(--ground);font-size:15px;font-weight:800}\n.smpr .chip[aria-pressed=\"true\"]{background:var(--done);border-color:var(--done);color:#fff}\n@keyframes pop{0%{transform:scale(.6)}60%{transform:scale(1.1)}100%{transform:scale(1)}}\n@keyframes wiggle{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}\n@media (prefers-reduced-motion:reduce){.smpr *{animation:none!important}}"
export function mountPrep(root: HTMLElement, opts: PrepOptions = {}): () => void {
  root.innerHTML = "<section class=\"panel\" data-k=\"panel\" hidden>\n    <div class=\"ask\" style=\"text-align:left;font-size:20px\">Impostazioni (area genitore)</div>\n    <div class=\"set\"><span>🔗 Le preposizioni da usare (si comincia con poche, molto diverse)</span><div class=\"chips\" data-k=\"pset\"></div></div>\n    <div class=\"set\"><span>✌️ Quante risposte tra cui scegliere</span><div class=\"chips\" data-key=\"nopt\"></div></div>\n    <div class=\"set\"><span>🔢 Quante frasi per giro</span><div class=\"chips\" data-key=\"n\"></div></div>\n    \n  </section>\n  <nav class=\"tabs\" data-k=\"tabs\"></nav>\n  <section class=\"card\" data-k=\"stage\"></section>"
const __win = opts.onWin

/* ── le preposizioni: colore, simbolo, domanda-guida, gesto, esempi ── */
const P={
 di:{e:'🏷️',c:'#7048E8',q:'Di chi è? Di che cosa è fatto?',g:'Indico la cosa e poi il padrone',ex:['il libro di Lila','la torta di mele']},
 a:{e:'➡️',c:'#1C7ED6',q:'Dove vado? A chi do?',g:'La mano va avanti, verso il posto',ex:['vado a scuola','do il regalo a Zoe']},
 da:{e:'⬅️',c:'#E8590C',q:'Da dove vengo? Da chi vado?',g:'La mano torna indietro, verso di me',ex:['torno da scuola','vado da Nico']},
 in:{e:'📦',c:'#2F9E44',q:'Dentro dove?',g:'Un dito dentro il pugno chiuso',ex:['in cucina','in macchina']},
 con:{e:'🤝',c:'#C2255C',q:'Insieme a chi? Con che cosa?',g:'Le due mani si stringono',ex:['gioco con Nico','scrivo con la matita']},
 su:{e:'⬆️',c:'#0B7285',q:'Sopra che cosa?',g:'Una mano sopra l’altra',ex:['salgo su un albero','scrivo su un foglio']},
 per:{e:'🎁',c:'#A3671C',q:'Per chi? Per fare che cosa?',g:'Le mani che danno un regalo',ex:['un regalo per la mamma','studio per la verifica']},
 tra:{e:'↔️',c:'#5468D8',q:'In mezzo a che cosa?',g:'Un dito in mezzo a due dita',ex:['tra due sedie','fra un’ora'],twin:'fra'},
};
const ORDER=['in','su','con','di','a','da','per','tra'];
/* le frasi: il posto della preposizione è ___ ; why = la domanda-guida che aiuta */
const F=[
 ['Il libro ___ Lila è rosso.','di','Di chi è il libro? → di Lila'],['Mangio una torta ___ mele.','di','Di che cosa è fatta la torta? → di mele'],['Il cane ___ Elio si chiama Fido.','di','Di chi è il cane? → di Elio'],['Ho una sciarpa ___ lana.','di','Di che cosa è fatta? → di lana'],
 ['Vado ___ scuola.','a','Dove vado? → a scuola'],['Do il regalo ___ Zoe.','a','A chi do il regalo? → a Zoe'],['Abito ___ Roma.','a','Le città vogliono a: a Roma'],['Telefono ___ papà.','a','A chi telefono? → a papà'],['Vado ___ letto presto.','a','Dove vado? → a letto'],
 ['Torno ___ scuola alle quattro.','da','Da dove torno? → da scuola'],['Vado ___ Nico a giocare.','da','Da chi vado? → da Nico'],['Il treno arriva ___ Milano.','da','Da dove arriva? → da Milano'],['Oggi vado ___ Amina.','da','Da chi vado? → da Amina'],
 ['Vivo ___ Italia.','in','Le nazioni vogliono in: in Italia'],['Il pesce nuota ___ acqua.','in','Dentro dove? → in acqua'],['Andiamo ___ montagna.','in','Dove andiamo? → in montagna'],['Andiamo al mare ___ macchina.','in','Dentro che cosa viaggiamo? → in macchina'],['Gioco ___ giardino.','in','Dentro dove gioco? → in giardino'],
 ['Gioco ___ Nico.','con','Insieme a chi? → con Nico'],['Scrivo ___ la matita.','con','Con che cosa scrivo? → con la matita'],['Taglio il pane ___ il coltello.','con','Con che cosa taglio? → con il coltello'],['Vado al parco ___ la mamma.','con','Insieme a chi? → con la mamma'],
 ['Il gatto sale ___ un albero.','su','Sopra che cosa? → su un albero'],['Scrivo il nome ___ un foglio.','su','Sopra che cosa scrivo? → su un foglio'],['Metto il libro ___ una sedia.','su','Sopra che cosa? → su una sedia'],
 ['Questo regalo è ___ la mamma.','per','Per chi è il regalo? → per la mamma'],['Studio ___ la verifica.','per','Per fare che cosa? → per la verifica'],['Grazie ___ il disegno!','per','Grazie per che cosa? → per il disegno'],
 ['La palla è ___ due sedie.','tra','In mezzo a che cosa? → tra due sedie (o fra)'],['Ci vediamo ___ un’ora.','tra','Tra e fra sono gemelle: tra un’ora o fra un’ora'],['Il gatto si nasconde ___ i fiori.','tra','In mezzo a che cosa? → tra i fiori (o fra)'],
 ['Un campo ___ calcio.','da','A che cosa serve il campo? → da calcio','calcio'],['Un merlo ___ gabbia.','in','Dentro dove è il merlo? → in gabbia','gabbia'],['Una gonna ___ fiori.','a','Com’è la gonna? Che disegno ha? → a fiori','gonna'],
 ['Una torta ___ la panna.','con','Che cosa c’è insieme alla torta? → con la panna','panna'],['Un paio ___ scarpe.','di','Un paio di che cosa? → di scarpe','scarpe'],['Un uccello ___ un ramo.','su','Sopra che cosa è l’uccello? → su un ramo','ramo'],
 ['Un fiore ___ l’erba.','tra','In mezzo a che cosa? → tra l’erba (o fra)','erba'],['Un dono ___ la mamma.','per','Per chi è il dono? → per la mamma','dono'],['Un quaderno ___ quadretti.','a','Com’è il quaderno dentro? → a quadretti','quadretti'],
];
/* ── i disegni delle frasi con l'immagine (le frasi «Un campo da calcio», «Un merlo in gabbia»…) ── */
const bird=(x,y,c,s)=>'<g transform="translate('+x+' '+y+') scale('+(s||1)+')"><ellipse cx="0" cy="0" rx="26" ry="18" fill="'+c+'"/><circle cx="22" cy="-14" r="13" fill="'+c+'"/><path d="M33 -16 l14 4 l-14 4 Z" fill="#F59F00"/><circle cx="25" cy="-17" r="2.6" fill="#fff"/><path d="M-22 -4 l-20 -10 l4 18 Z" fill="'+c+'"/><path d="M-6 16 v12 M6 16 v12" stroke="#F59F00" stroke-width="3"/></g>';
const flowerS=(x,y,c,s)=>'<g transform="translate('+x+' '+y+') scale('+(s||1)+')">'+[0,72,144,216,288].map(a=>'<ellipse cx="0" cy="-8" rx="5" ry="8" fill="'+c+'" transform="rotate('+a+')"/>').join('')+'<circle r="5" fill="#FFD43B"/></g>';
const IMG={
 calcio:()=>'<rect width="400" height="220" fill="#40C057"/>'+[0,1,2,3,4].map(i=>'<rect x="'+(i*80)+'" width="40" height="220" fill="#51CF66"/>').join('')+'<rect x="20" y="20" width="360" height="180" fill="none" stroke="#fff" stroke-width="4"/><line x1="200" y1="20" x2="200" y2="200" stroke="#fff" stroke-width="4"/><circle cx="200" cy="110" r="34" fill="none" stroke="#fff" stroke-width="4"/><rect x="20" y="70" width="40" height="80" fill="none" stroke="#fff" stroke-width="4"/><rect x="340" y="70" width="40" height="80" fill="none" stroke="#fff" stroke-width="4"/><text x="250" y="150" font-size="34" text-anchor="middle" dominant-baseline="central">⚽</text>',
 gabbia:()=>'<rect width="400" height="220" fill="#FFF4E6"/><path d="M130 200 V70 Q200 10 270 70 V200 Z" fill="#FFF9DB"/>'+bird(200,140,'#1F2147',1.1)+[140,160,180,200,220,240,260].map(x=>'<line x1="'+x+'" y1="'+(x===200?40:x<200?60-(x-140)/3:60-(260-x)/3)+'" x2="'+x+'" y2="200" stroke="#ADB5BD" stroke-width="4"/>').join('')+'<path d="M130 200 V70 Q200 10 270 70 V200" fill="none" stroke="#868E96" stroke-width="6"/><rect x="120" y="196" width="160" height="12" rx="4" fill="#868E96"/><circle cx="200" cy="28" r="8" fill="none" stroke="#868E96" stroke-width="5"/>',
 gonna:()=>'<rect width="400" height="220" fill="#FFF0F6"/><path d="M150 40 H250 L300 200 H100 Z" fill="#F783AC"/><rect x="146" y="30" width="108" height="18" rx="6" fill="#C2255C"/>'+[[170,80],[220,90],[150,140],[200,130],[250,150],[180,180],[270,185],[125,185]].map(([x,y],i)=>flowerS(x,y,['#fff','#FFD43B','#74C0FC'][i%3],1)).join(''),
 panna:()=>'<rect width="400" height="220" fill="#FFF4E6"/><ellipse cx="200" cy="190" rx="130" ry="16" fill="#E9ECEF"/><rect x="90" y="110" width="220" height="76" rx="10" fill="#C0743A"/><rect x="90" y="140" width="220" height="10" fill="#F783AC"/>'+[100,130,160,190,220,250,280].map(x=>'<path d="M'+x+' 112 q15 -34 30 0 Z" fill="#fff" stroke="#DEE2E6" stroke-width="2"/>').join('')+'<circle cx="200" cy="74" r="12" fill="#E03131"/><path d="M200 62 q4 -10 10 -12" stroke="#2F9E44" stroke-width="3" fill="none"/>',
 scarpe:()=>'<rect width="400" height="220" fill="#E7F5FF"/>'+[[110,0],[230,0]].map(([x])=>'<path d="M'+x+' 170 V110 q0 -14 14 -14 h26 q10 0 14 12 l10 26 q40 6 46 22 q4 14 -10 14 H'+(x+6)+' q-6 0 -6 -6 Z" fill="#E03131" stroke="#A61E4D" stroke-width="3"/><rect x="'+x+'" y="170" width="'+130+'" height="10" rx="4" fill="#fff"/><path d="M'+(x+28)+' 118 l20 10 M'+(x+28)+' 130 l20 10" stroke="#fff" stroke-width="3"/>').join(''),
 ramo:()=>'<rect width="400" height="220" fill="#D0EBFF"/><path d="M0 150 Q160 130 400 170" stroke="#8B5A2B" stroke-width="16" fill="none" stroke-linecap="round"/><ellipse cx="330" cy="150" rx="18" ry="8" fill="#40C057" transform="rotate(-20 330 150)"/><ellipse cx="80" cy="140" rx="18" ry="8" fill="#40C057" transform="rotate(20 80 140)"/>'+bird(200,104,'#1C7ED6',1.2),
 erba:()=>'<rect width="400" height="220" fill="#E6FCF5"/><rect y="170" width="400" height="50" fill="#8CE99A"/>'+Array.from({length:40},(_,i)=>{ const x=10+i*10, h=40+((i*37)%50); return '<path d="M'+x+' 200 q'+((i%2)?6:-6)+' '+(-h/2)+' '+((i%2)?2:-2)+' '+(-h)+'" stroke="#2F9E44" stroke-width="4" fill="none"/>'; }).join('')+'<path d="M200 200 V120" stroke="#2F9E44" stroke-width="5"/>'+flowerS(200,112,'#F06595',2.2),
 dono:()=>'<rect width="400" height="220" fill="#FFF9DB"/><rect x="130" y="90" width="140" height="110" rx="8" fill="#7048E8"/><rect x="120" y="76" width="160" height="26" rx="6" fill="#9775FA"/><rect x="190" y="76" width="20" height="124" fill="#FFD43B"/><path d="M200 76 q-40 -40 -50 -6 q10 10 50 6 q40 -40 50 -6 q-10 10 -50 6" fill="#FFD43B" stroke="#F59F00" stroke-width="3"/><g transform="translate(290 110) rotate(12)"><rect width="70" height="44" rx="8" fill="#fff" stroke="#ADB5BD" stroke-width="2"/><text x="35" y="24" font-size="24" text-anchor="middle" dominant-baseline="central">👩❤️</text></g>',
 quadretti:()=>'<rect width="400" height="220" fill="#EDF2FF"/><rect x="100" y="20" width="200" height="185" rx="6" fill="#fff" stroke="#5468D8" stroke-width="4"/><rect x="100" y="20" width="24" height="185" fill="#5468D8"/>'+Array.from({length:15},(_,i)=>'<line x1="'+(130+i*11)+'" y1="28" x2="'+(130+i*11)+'" y2="198" stroke="#A5D8FF" stroke-width="1.5"/>').join('')+Array.from({length:15},(_,i)=>'<line x1="130" y1="'+(32+i*11)+'" x2="292" y2="'+(32+i*11)+'" stroke="#A5D8FF" stroke-width="1.5"/>').join(''),
};
const store=(k,d)=>{ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } };
const keepS=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };
let S=Object.assign({on:['in','su','con'],nopt:2,n:6},store('prep_impostazioni',{}));
const OPT={nopt:[[2,'2'],[3,'3']],n:[[6,'6'],[8,'8'],[10,'10']]};
const $=id=>root.querySelector('[data-k="'+id+'"]');
const el=(t,c,h)=>{const e=document.createElement(t); if(c) e.className=c; if(h!==undefined) e.innerHTML=h; return e;};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
function wiggle(e){ e.classList.remove('wrong'); void e.offsetWidth; e.classList.add('wrong'); }
const keep=[]; let alive=0;
function speak(t){ return new Promise(res=>{ if(!('speechSynthesis' in window)) return res(); let d=false; const fin=()=>{ if(!d){d=true;res();} };
  try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(t); u.lang='it-IT'; u.rate=.85; const v=speechSynthesis.getVoices().find(v=>v.lang.startsWith('it')); if(v) u.voice=v;
    u.onend=fin; u.onerror=fin; keep.push(u); if(keep.length>20) keep.shift(); setTimeout(fin,1400+t.length*90); setTimeout(()=>speechSynthesis.speak(u),60); }catch(e){ fin(); } }); }
function hush(){ alive++; try{speechSynthesis.cancel()}catch(e){} }
const pw=k=>'<span class="pw" style="--c:'+P[k].c+'">'+P[k].e+' '+k+'</span>';
const act=()=>ORDER.filter(k=>S.on.includes(k));
/* le risposte sbagliate: prima quelle che si confondono di più (di↔da, in↔a, su↔in) */
const CONF={di:['da'],da:['di','a'],a:['in','da'],in:['a','su'],su:['in'],con:['per'],per:['con'],tra:['in']};
function wrongs(k,n){ const pool=act().filter(x=>x!==k); const pref=(CONF[k]||[]).filter(x=>pool.includes(x)); return [...new Set([...shuffle(pref),...shuffle(pool)])].slice(0,n); }

/* ── i disegni di «Dov'è?»: il gatto in, su, tra le scatole ── */
const BOX=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="#C0743A" stroke="#8B4513" stroke-width="4"/><path d="M'+x+' '+(y+18)+' h'+w+'" stroke="#8B4513" stroke-width="3"/>';
const T=(x,y,e,s)=>'<text x="'+x+'" y="'+y+'" font-size="'+s+'" text-anchor="middle" dominant-baseline="central">'+e+'</text>';
const WHERE={
 in:(o)=>'<rect width="400" height="260" fill="#E7F5FF"/><rect y="210" width="400" height="50" fill="#D3DAF5"/>'+T(200,150,o,70)+BOX(130,150,140,70),
 su:(o)=>'<rect width="400" height="260" fill="#E7F5FF"/><rect y="210" width="400" height="50" fill="#D3DAF5"/>'+BOX(130,130,140,90)+T(200,96,o,70),
 tra:(o)=>'<rect width="400" height="260" fill="#E7F5FF"/><rect y="210" width="400" height="50" fill="#D3DAF5"/>'+BOX(30,130,110,90)+BOX(260,130,110,90)+T(200,176,o,70),
};
const OBJ=[['🐈','Il gatto','è'],['⚽','La palla','è'],['🧸','L’orsetto','è'],['🐶','Il cane','è']];

/* ── le schede ── */
let tab=0, qi=0, score=0, ko=[];
const TABS=[['🔎 Scopri',discover],['👀 Dov’è?',where],['🧩 Completa',complete],['👂 Ascolta',listen],['⚠️ Coppie difficili',pairs],['💡 I trucchi',tricks]];
function tabsBar(){ const t=$('tabs'); t.innerHTML=''; TABS.forEach(([l],i)=>{ const b=el('button','tab',l); b.setAttribute('aria-current',String(i===tab)); b.onclick=()=>{ tab=i; start(); }; t.appendChild(b); }); }
function start(){ hush(); tabsBar(); qi=0; score=0; ko=[]; TABS[tab][1](); }
const dotsEl=()=>{ const d=el('div','dots'); for(let k=0;k<S.n;k++) d.appendChild(el('span',k<qi?(ko.includes(k)?'ko':'ok'):k===qi?'on':'')); return d; };
function finish(again){ __win&&__win(); const st=$('stage'); st.innerHTML=''; st.append(el('div','star','⭐'),el('p','ask',score===S.n?'Bravissimo! Tutto giusto!':'Bravo! '+score+' su '+S.n+' al primo colpo.')); const b=el('button','btn main','🔄 Ancora'); b.onclick=()=>{ qi=0; score=0; ko=[]; again(); }; st.appendChild(b); speak('Bravo!'); }

function discover(){ hush(); const st=$('stage'); st.innerHTML=''; st.append(el('p','ask','Le piccole parole che legano'),el('p','sub','Tocca una carta per ascoltarla, e fai il gesto!'));
  const g=el('div','cards'); act().forEach(k=>{ const p=P[k]; const c=el('button','pc','<span class="e">'+p.e+'</span><span class="w">'+k+(p.twin?' · '+p.twin:'')+'</span><span class="q">'+p.q+'</span><span class="g">✋ '+p.g+'</span>'+p.ex.map(x=>'<span class="ex">'+esc(x)+'</span>').join('')); c.style.setProperty('--c',p.c);
    c.onclick=()=>speak(k+(p.twin?', o '+p.twin+', sono gemelle':'')+'. '+p.q+' Per esempio: '+p.ex.join(', ')+'.'); g.appendChild(c); }); st.appendChild(g); }

/* 👀 Dov'è? Solo in, su, tra: quelle che si vedono */
function where(){ hush(); const my=alive; if(qi>=S.n) return finish(where); const st=$('stage'); st.innerHTML='';
  const ks=['in','su','tra'], k=ks[rnd(3)], o=OBJ[rnd(OBJ.length)]; let tries=0, done=false;
  const choice=shuffle([k,...shuffle(ks.filter(x=>x!==k)).slice(0,S.nopt-1)]);
  const sent=el('div','sent',esc(o[1])+' '+o[2]+' <span class="gap">&nbsp;</span> '+(k==='tra'?'due scatole':'una scatola')+'.'); const box=el('div','opts'+(S.nopt===2?' two':'')); const hint=el('div','hint',''); hint.hidden=true;
  choice.forEach(x=>{ const b=el('button','opt',x); b.style.setProperty('--c',P[x].c); b.onclick=async()=>{ if(done) return; speak(x);
      if(x===k){ done=true; b.classList.add('right'); sent.querySelector('.gap').outerHTML=pw(k); if(!tries) score++; await speak(o[1]+' '+o[2]+' '+k+' '+(k==='tra'?'due scatole':'una scatola')); await wait(500); if(my!==alive) return; qi++; where(); }
      else { tries++; if(!ko.includes(qi)) ko.push(qi); wiggle(b); hint.hidden=false; hint.textContent='💡 '+P[x].e+' '+x+' vuol dire «'+P[x].q.toLowerCase().replace('?','')+'». Guarda bene dov’è!'; } };
    box.appendChild(b); });
  st.append(dotsEl(),el('p','ask','Dov’è?'),el('div','','<svg class="scene" viewBox="0 0 400 260">'+WHERE[k](o[0])+'</svg>'),sent,box,hint); speak('Dov’è '+o[1].toLowerCase()+'?'); }

/* 🧩 Completa la frase (e 👂 Ascolta, che la fa sentire senza mostrarla) */
let deck=[]; function drawF(filter){ const pool=F.filter(f=>filter?filter(f):S.on.includes(f[1])); if(!deck.length||!deck.every(f=>pool.includes(f))) deck=shuffle(pool); return deck.pop()||pool[0]; }
function sentenceQ(again,listenMode,filter,pairOpts){ hush(); const my=alive; if(qi>=S.n) return finish(again); const st=$('stage'); st.innerHTML='';
  const f=drawF(filter); if(!f){ st.appendChild(el('p','sub','Non ci sono frasi per le preposizioni scelte.')); return; }
  const [t,k,why]=f; let tries=0, done=false; const full=t.replace('___',k);
  const sent=el('div','sent',listenMode?'🎧':esc(t).replace('___','<span class="gap">&nbsp;</span>')); const hint=el('div','hint',''); hint.hidden=true;
  const choice=pairOpts?shuffle(pairOpts):shuffle([k,...wrongs(k,S.nopt-1)]); const box=el('div','opts'+(choice.length===2?' two':''));
  choice.forEach(x=>{ const b=el('button','opt',x); b.style.setProperty('--c',P[x]?P[x].c:P.tra.c); b.onclick=async()=>{ if(done) return; speak(x);
      const ok=x===k||(k==='tra'&&x==='fra');
      if(ok){ done=true; b.classList.add('right'); sent.innerHTML=esc(t).replace('___',pw(k==='tra'&&x==='fra'?'tra':k).replace('> tra<','> '+x+'<')); if(!tries) score++; await speak(t.replace('___',x)); await wait(500); if(my!==alive) return; qi++; again(); }
      else { tries++; if(!ko.includes(qi)) ko.push(qi); wiggle(b); hint.hidden=false; hint.textContent='💡 '+why.split(/→|:/)[0].trim(); if(listenMode) speak(full); } };
    box.appendChild(b); });
  const listenB=el('button','btn','🔊 '+(listenMode?'Ascolta di nuovo':'Ascolta')); listenB.onclick=()=>speak(listenMode?full:t.replace('___','...'));
  st.append(dotsEl(),el('p','ask',listenMode?'Ascolta: quale piccola parola senti?':'Quale piccola parola manca?'));
  if(f[3]&&IMG[f[3]]) st.appendChild(el('div','','<svg class="scene" viewBox="0 0 400 220" aria-hidden="true">'+IMG[f[3]]()+'</svg>'));
  st.append(sent,box,listenB,hint); speak(listenMode?full:t.replace('___','...')); }
function complete(){ sentenceQ(complete,false); }
function listen(){ sentenceQ(listen,true); }
/* ⚠️ Le coppie difficili: di/da, in/a, tra/fra */
let pair='di-da';
function pairs(){ hush(); const st=$('stage'); st.innerHTML=''; const bar=el('div','pairs');
  [['di-da','di / da'],['in-a','in / a'],['tra-fra','tra / fra']].forEach(([v,l])=>{ const b=el('button','pb',l); b.setAttribute('aria-pressed',String(pair===v)); b.onclick=()=>{ pair=v; qi=0; score=0; ko=[]; pairs(); }; bar.appendChild(b); });
  if(pair==='tra-fra'){ st.append(bar,el('p','ask','↔️ tra e fra sono gemelle!'),el('div','sent','La palla è '+pw('tra')+' due sedie.<br>La palla è <span class="pw" style="--c:#5468D8">↔️ fra</span> due sedie.'),el('p','sub','Si può dire tutte e due: vogliono dire la stessa cosa, «in mezzo». Di solito si sceglie quella che suona meglio: «fra tre giorni», «tra fratelli».'));
    speak('Tra e fra sono gemelle: vogliono dire la stessa cosa, in mezzo.'); return; }
  const [a,b]=pair.split('-'); st.appendChild(bar);
  const inner=el('div'); inner.style.cssText='display:flex;flex-direction:column;gap:14px;align-items:center;width:100%'; st.appendChild(inner);
  const real=$('stage'); // il gioco usa lo stesso spazio, sotto i bottoni delle coppie
  const run=()=>{ if(qi>=S.n){ inner.innerHTML=''; inner.append(el('div','star','⭐'),el('p','ask','Bravo! '+score+' su '+S.n+' al primo colpo.')); return; }
    const f=drawF(x=>x[1]===a||x[1]===b); const [t,k,why]=f; let tries=0, done=false; inner.innerHTML=''; if(f[3]&&IMG[f[3]]) inner.appendChild(el('div','','<svg class="scene" viewBox="0 0 400 220" aria-hidden="true">'+IMG[f[3]]()+'</svg>'));
    const sent=el('div','sent',esc(t).replace('___','<span class="gap">&nbsp;</span>')); const hint=el('div','hint',''); hint.hidden=true; const box=el('div','opts two');
    shuffle([a,b]).forEach(x=>{ const btn=el('button','opt',x); btn.style.setProperty('--c',P[x].c); btn.onclick=async()=>{ if(done) return;
        if(x===k){ done=true; btn.classList.add('right'); sent.innerHTML=esc(t).replace('___',pw(k)); if(!tries) score++; await speak(t.replace('___',k)); await wait(500); qi++; run(); }
        else { tries++; if(!ko.includes(qi)) ko.push(qi); wiggle(btn); hint.hidden=false; hint.textContent='💡 '+why.split(/→|:/)[0].trim(); } }; box.appendChild(btn); });
    inner.append(dotsEl(),sent,box,hint); speak(t.replace('___','...')); };
  run(); }
/* 💡 I trucchi */
function tricks(){ hush(); const st=$('stage'); st.innerHTML=''; st.appendChild(el('p','ask','💡 I trucchi'));
  [['#E8590C','⬅️ DA ha la A di «Andare via»','DA dice da dove vengo: torno DA scuola, arrivo DA Milano. E da chi vado: vado DA Nico.'],
   ['#7048E8','🏷️ DI: di chi è? di che cosa è fatto?','Il libro DI Lila (è suo), la torta DI mele (è fatta di mele).'],
   ['#1C7ED6','🏙️ Le città vogliono A, le nazioni IN','Abito A Roma, vivo IN Italia. Vado A Parigi, vado IN Francia.'],
   ['#C2255C','🤝 CON: insieme, o con uno strumento','Gioco CON Nico (insieme). Scrivo CON la matita (lo strumento).'],
   ['#1C7ED6','🧩 A e DA nei nomi delle cose','A dice com’è fatta: una gonna A fiori, un quaderno A quadretti. DA dice a che cosa serve: un campo DA calcio, le scarpe DA ginnastica.'],
   ['#5468D8','↔️ TRA e FRA sono gemelle','Si dicono tutte e due, vogliono dire «in mezzo». Fra un’ora = tra un’ora.'],
   ['#2F9E44','✋ Il trucco del corpo','IN: un dito dentro il pugno. SU: una mano sopra l’altra. TRA: un dito in mezzo a due dita. Fai il gesto mentre dici la frase!']]
   .forEach(([c,h,p])=>{ const t=el('div','trick','<b>'+h+'</b><p>'+p+'</p>'); t.style.setProperty('--c',c); t.onclick=()=>speak(h.replace(/[^\p{L}\s«»,.!]/gu,'')+'. '+p); st.appendChild(t); }); }

/* ── impostazioni ── */
function chips(){ const ps=$('pset'); ps.innerHTML=''; ORDER.forEach(k=>{ const c=el('button','chip',P[k].e+' '+k+(P[k].twin?' / '+P[k].twin:'')); c.setAttribute('aria-pressed',String(S.on.includes(k)));
    c.onclick=()=>{ S.on=S.on.includes(k)?(S.on.length>2?S.on.filter(x=>x!==k):S.on):[...S.on,k]; keepS('prep_impostazioni',S); chips(); if(opts.mode!=='parent'){ deck=[]; start(); } }; ps.appendChild(c); });
  root.querySelectorAll('[data-k="panel"] .chips[data-key]').forEach(box=>{ const k=box.dataset.key; box.innerHTML='';
    OPT[k].forEach(([v,l])=>{ const c=el('button','chip',l); c.setAttribute('aria-pressed',String(S[k]===v)); c.onclick=()=>{ S[k]=v; keepS('prep_impostazioni',S); chips(); if(opts.mode!=='parent'){ deck=[]; start(); } }; box.appendChild(c); }); }); }
if(opts.mode==='parent'){ $('panel').hidden=false; $('tabs').hidden=true; $('stage').hidden=true; chips(); }
else { if(opts.allowSettings){ $('panel').hidden=false; chips(); } start(); }
  return () => { try { hush() } catch (_) {} root.innerHTML = '' }
}
