// @ts-nocheck
/*
 * 🔢 Dalle lettere alle cifre: il numero scritto in lettere, a pezzi colorati (un pezzo, una casetta), da scrivere in cifre.
 * Italiano e francese (secondo la lingua dell'app) e inglese (dentro English time, con il suo accento); in inglese anche «-teen o -ty?».
 * Impostazioni per figlio (lettere_impostazioni).
 */
export interface LettereOptions { mode?: 'child' | 'parent'; allowSettings?: boolean; onWin?: () => void; accent?: string; lang?: 'it' | 'fr' | 'en' }
export const LETTERE_CSS = ".smlc{--ground:#EDF0FB;--card:#FFFFFF;--text:#1F2147;--soft:#545B88;--line:#D6DBF2;--done:#2A7A4F;--done-bg:#E6F6EE;--blue:#5468D8;--radius:22px;\n  --k:#7048E8;--h:#2F9E44;--da:#E03131;--u:#1C7ED6;\n  box-sizing:border-box}\n\n.smlc *{box-sizing:border-box}\n.smlc{margin:0;background:var(--ground);color:var(--text);font-family:ui-rounded,\"SF Pro Rounded\",system-ui,-apple-system,\"Segoe UI\",sans-serif;-webkit-tap-highlight-color:transparent}\n.smlc button{font-family:inherit;color:inherit;cursor:pointer;touch-action:manipulation}\n.smlc button:focus-visible{outline:4px solid #FFC93C;outline-offset:3px}\n.smlc [hidden]{display:none!important}\n.smlc .app{max-width:560px;margin:0 auto;padding:14px 16px 40px;display:flex;flex-direction:column;gap:14px}\n.smlc .title{background:var(--card);border-radius:var(--radius);padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px}\n.smlc .title .l{display:flex;align-items:center;gap:12px}\n.smlc .title .em{font-size:36px}\n.smlc .title h1{margin:0;font-size:21px;font-weight:900}\n.smlc .title p{margin:2px 0 0;font-size:14px;font-weight:700;color:var(--soft)}\n.smlc .gear{flex:none;width:48px;height:48px;border-radius:14px;border:2px solid var(--line);background:var(--ground);font-size:21px}\n.smlc .levels{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px}\n.smlc .lv{flex:none;min-height:44px;padding:0 12px;border-radius:999px;border:2px solid var(--line);background:var(--card);font-size:14px;font-weight:900}\n.smlc .lv[aria-pressed=\"true\"]{background:var(--blue);border-color:var(--blue);color:#fff}\n.smlc .tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}\n.smlc .tab{min-height:54px;border-radius:14px;border:2px solid var(--line);background:var(--card);font-size:14px;font-weight:800;line-height:1.2;padding:0 4px}\n.smlc .tab[aria-current=\"true\"]{background:#2F9E44;border-color:#2F9E44;color:#fff}\n.smlc .card{background:var(--card);border-radius:var(--radius);padding:16px;display:flex;flex-direction:column;gap:14px;align-items:center;text-align:center}\n.smlc .ask{margin:0;font-size:22px;font-weight:900;line-height:1.3}\n.smlc .sub{margin:0;font-size:15px;font-weight:700;color:var(--soft);line-height:1.45}\n.smlc .dots{display:flex;gap:6px}\n.smlc .dots span{width:9px;height:9px;border-radius:50%;background:var(--line)}\n.smlc .dots .on{background:var(--blue);width:20px;border-radius:5px}\n.smlc .dots .ok{background:var(--done)}\n.smlc .dots .ko{background:#FFA94D}\n.smlc /* la parola: a pezzi colorati (o tutta attaccata,.smlc senza aiuto) */\n.word{display:flex;flex-wrap:wrap;justify-content:center;gap:4px;font-size:34px;font-weight:900;letter-spacing:.5px;line-height:1.3;word-break:break-word}\n.smlc .up .word,.smlc .up .wopt{text-transform:uppercase}\n.smlc .pc{border:none;background:none;padding:2px 6px;border-radius:12px;font:inherit;color:var(--c);border-bottom:6px solid var(--c)}\n.smlc .pc.on{background:color-mix(in srgb, var(--c) 15%, transparent)}\n.smlc .plain{color:var(--text)}\n.smlc /* le casette */\n.houses{display:flex;gap:10px;justify-content:center}\n.smlc .hs{display:flex;flex-direction:column;align-items:center;gap:4px}\n.smlc .hs .roof{width:0;height:0;border-left:44px solid transparent;border-right:44px solid transparent;border-bottom:30px solid var(--c)}\n.smlc .hs .box{width:78px;height:84px;border-radius:0 0 14px 14px;border:4px solid var(--c);border-top:none;background:var(--card);display:flex;align-items:center;justify-content:center;font-size:48px;font-weight:900;color:var(--c)}\n.smlc .hs .box.cur{background:color-mix(in srgb, var(--c) 12%, var(--card))}\n.smlc .hs .box.zero{color:color-mix(in srgb, var(--c) 55%, var(--card))}\n.smlc .hs small{font-size:13px;font-weight:900;color:var(--c)}\n.smlc .pad{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;width:100%;max-width:380px}\n.smlc .key{min-height:56px;border-radius:14px;border:2px solid var(--line);background:var(--card);font-size:26px;font-weight:900;box-shadow:0 3px 0 var(--line)}\n.smlc .opts{display:flex;flex-direction:column;gap:10px;width:100%}\n.smlc .opt{min-height:66px;border-radius:18px;border:3px solid var(--line);background:var(--card);font-size:30px;font-weight:900;box-shadow:0 4px 0 var(--line)}\n.smlc .opt.wopt{font-size:20px}\n.smlc .opt.right{background:var(--done);border-color:var(--done);color:#fff}\n.smlc .wrong{animation:wiggle .4s}\n.smlc .hint{width:100%;border-radius:14px;padding:10px 12px;font-size:16px;font-weight:800;line-height:1.5;text-align:left;background:#FFF6D6;color:#5A4300}\n.smlc .num{font-size:58px;font-weight:900;font-variant-numeric:tabular-nums}\n.smlc .btn{min-height:54px;padding:0 18px;border-radius:16px;border:2px solid var(--line);background:var(--card);font-size:17px;font-weight:800}\n.smlc .btn.main{background:var(--done);border-color:var(--done);color:#fff}\n.smlc .btn.blue{background:var(--blue);border-color:var(--blue);color:#fff}\n.smlc .trick{width:100%;border-radius:18px;border:3px solid var(--c);padding:12px 14px;text-align:left;display:flex;flex-direction:column;gap:6px}\n.smlc .trick b{font-size:17px;color:var(--c)}\n.smlc .trick p{margin:0;font-size:16px;font-weight:700;line-height:1.5}\n.smlc .star{font-size:64px;animation:pop .5s ease-out}\n.smlc .panel{background:var(--card);border-radius:var(--radius);padding:16px;display:flex;flex-direction:column;gap:14px}\n.smlc .set{display:flex;flex-direction:column;gap:8px}\n.smlc .set>span{font-size:15px;font-weight:700;color:var(--soft)}\n.smlc .chips{display:flex;gap:8px;flex-wrap:wrap}\n.smlc .chip{min-height:44px;padding:0 12px;border-radius:12px;border:2px solid var(--line);background:var(--ground);font-size:15px;font-weight:800}\n.smlc .chip[aria-pressed=\"true\"]{background:var(--done);border-color:var(--done);color:#fff}\n@keyframes pop{0%{transform:scale(.6)}60%{transform:scale(1.1)}100%{transform:scale(1)}}\n@keyframes wiggle{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}\n@media (prefers-reduced-motion:reduce){.smlc *{animation:none!important}}"
export function mountLettere(root: HTMLElement, opts: LettereOptions = {}): () => void {
  root.innerHTML = "<section class=\"panel\" data-k=\"panel\" hidden>\n    <div class=\"ask\" style=\"text-align:left;font-size:20px\">Impostazioni (area genitore)</div>\n    <div class=\"set\"><span>🪜 I livelli aperti</span><div class=\"chips\" data-k=\"lvset\"></div></div>\n    <div class=\"set\"><span>🎨 La parola a pezzi colorati</span><div class=\"chips\" data-key=\"pieces\"></div></div>\n    <div class=\"set\"><span>🏠 Le casette (centinaia, decine, unità)</span><div class=\"chips\" data-key=\"houses\"></div></div>\n    <div class=\"set\"><span>🔊 In «Scrivi la cifra», la voce legge la parola</span><div class=\"chips\" data-key=\"voice\"></div></div>\n    <div class=\"set\"><span>🔠 Le lettere</span><div class=\"chips\" data-key=\"caps\"></div></div>\n    <div class=\"set\"><span>🔢 Quanti numeri per giro</span><div class=\"chips\" data-key=\"n\"></div></div>\n    \n  </section>\n  <div class=\"levels\" data-k=\"langs\"></div>\n  <div class=\"levels\" data-k=\"levels\"></div>\n  <nav class=\"tabs\" data-k=\"tabs\"></nav>\n  <section class=\"card\" data-k=\"stage\"></section>"
const __win = opts.onWin

/* ── i numeri in lettere, a pezzi, in tre lingue: ogni pezzo dice in quale casetta va (sep = cosa lo unisce al pezzo prima) ── */
let LANG=opts.lang||'it', ACCENT=opts.accent==='us'?'us':'gb';
const W={
 it:{u:['zero','uno','due','tre','quattro','cinque','sei','sette','otto','nove'],teen:['dieci','undici','dodici','tredici','quattordici','quindici','sedici','diciassette','diciotto','diciannove'],tens:['','','venti','trenta','quaranta','cinquanta','sessanta','settanta','ottanta','novanta']},
 fr:{u:['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf'],teen:['dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf'],tens:['','','vingt','trente','quarante','cinquante','soixante','','quatre-vingt','']},
 en:{u:['zero','one','two','three','four','five','six','seven','eight','nine'],teen:['ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],tens:['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety']},
};
function pieces(n){ const w=W[LANG]; if(n===0) return [{t:w.u[0],p:'u',d:0,sep:''}];
  const k=Math.floor(n/1000), h=Math.floor(n%1000/100), r=n%100, da=Math.floor(r/10), u=r%10, out=[];
  if(LANG==='it'){
    if(k) out.push({t:k===1?'mille':w.u[k]+'mila',p:'k',d:k,sep:''});
    if(h) out.push({t:h===1?'cento':w.u[h]+'cento',p:'h',d:h,sep:''});
    if(r>=10&&r<20) out.push({t:w.teen[r-10],p:'teen',d:r,sep:''});
    else { if(da) out.push({t:w.tens[da],p:'da',d:da,sep:''}); if(u) out.push({t:w.u[u],p:'u',d:u,sep:''}); }
    for(let i=1;i<out.length;i++){ const a=out[i-1], b=out[i]; if(a.p==='da'&&(b.t==='uno'||b.t==='otto')) a.t=a.t.slice(0,-1); if(a.p==='h'&&b.t.startsWith('ott')) a.t=a.t.slice(0,-1); }
    const last=out[out.length-1]; if(last.t==='tre'&&out.length>1) last.t='tré';
  } else if(LANG==='fr'){
    if(k) out.push({t:k===1?'mille':w.u[k]+' mille',p:'k',d:k,sep:''});
    if(h) out.push({t:(h===1?'cent':w.u[h]+' cent')+(h>1&&r===0?'s':''),p:'h',d:h,sep:' '});
    if(r>=10&&r<20) out.push({t:w.teen[r-10],p:'teen',d:r,sep:' '});
    else if(da===7||da===9){ const t=(da===7?'soixante':'quatre-vingt')+(r===71?' et ':'-')+w.teen[u]; out.push({t,p:'teen',d:r,sep:' '}); }   // 70 = 60 + 10, 90 = 4 × 20 + 10: un pezzo solo
    else { if(da) out.push({t:w.tens[da]+(da===8&&u===0?'s':''),p:'da',d:da,sep:' '}); if(u) out.push({t:w.u[u],p:'u',d:u,sep:da?(u===1&&da!==8?' et ':'-'):' '}); }
  } else {
    if(k) out.push({t:w.u[k]+' thousand',p:'k',d:k,sep:''});
    if(h) out.push({t:w.u[h]+' hundred',p:'h',d:h,sep:' '});
    const and=ACCENT==='gb'&&(k||h)&&r?' and ':' ';
    if(r>=10&&r<20) out.push({t:w.teen[r-10],p:'teen',d:r,sep:and});
    else { if(da) out.push({t:w.tens[da],p:'da',d:da,sep:and}); if(u) out.push({t:w.u[u],p:'u',d:u,sep:da?'-':and}); }
  }
  if(out.length) out[0].sep=''; return out; }
const word=n=>pieces(n).map(p=>p.sep+p.t).join('');
const PLN={it:{k:'migliaia',h:'centinaia',da:'decine',u:'unità'},fr:{k:'milliers',h:'centaines',da:'dizaines',u:'unités'},en:{k:'thousands',h:'hundreds',da:'tens',u:'ones'}};
const PLS={it:{k:'k',h:'h',da:'da',u:'u'},fr:{k:'m',h:'c',da:'d',u:'u'},en:{k:'Th',h:'H',da:'T',u:'O'}};
const PC={k:'var(--k)',h:'var(--h)',da:'var(--da)',u:'var(--u)'};
const PL=new Proxy({},{get:(_,p)=>[PLN[LANG][p],PLS[LANG][p],PC[p]]});
const color=p=>p==='teen'?'var(--da)':PC[p];
const places=n=>{ const L=String(n).length; return ['k','h','da','u'].slice(4-L); };
/* le frasi per il bambino, nelle tre lingue */
const TX={
 it:{tabs:['🔎 Scopri','✍️ Scrivi la cifra','👂 Ascolta e scrivi','🎯 Scegli','🔄 Al contrario','💡 I trucchi','🎧 -teen o -ty?'],lv:['Da 0 a 10','Da 11 a 20','Le decine','Fino a 99','Le centinaia','Le migliaia'],
  touch:'Tocca i pezzi della parola',zeroB:'0️⃣ E le casette vuote?',zero:'Dove non si dice niente, c’è lo zero.',teen:(t,d,u)=>'«'+t+'» vuol dire '+d+(d===1?' decina':' decine')+' e '+u+' unità.',again:'🔄 Un altro numero',write:'Scrivi il numero in cifre',listen:'Ascolta e scrivi il numero',
  hintPiece:(t,pl)=>'Guarda il pezzo «'+t+'»: va nella casetta delle '+pl+'.',hintZero:pl=>'Le '+pl+' non si dicono: dove non si dice niente, c’è lo zero.',which:'Quale numero è?',count:(w,n)=>'Conta le casette: «'+w+'» ha '+n+' cifre.',look:'Guarda bene i pezzi della parola, uno per casetta.',
  rev:'Come si scrive in lettere?',revHint:pl=>'Leggi una casetta alla volta, da sinistra: prima le '+pl+'.',ok:'Bravissimo! Tutto giusto!',okN:(a,b)=>'Bravo! '+a+' su '+b+' al primo colpo.',more:'🔄 Ancora',listenB:'🔊 Ascolta',tricks:'💡 I trucchi',
  tr:[['var(--h)','🏠 Prima conta le casette','Se senti «cento», le cifre sono tre. Se senti «mille», sono quattro.'],['var(--da)','0️⃣ Dove non si dice niente, c’è lo zero','Duecento·sei: le decine non si dicono, quindi nella casetta delle decine va 0 → 206.'],['var(--u)','🧩 Un pezzo, una casetta','trecento → 3, quaranta → 4, sette → 7: 347. Non si scrive 300 40 7!'],['var(--k)','🔤 La parola somiglia al numero','tre → trenta, quattro → quaranta, sei → sessanta, otto → ottanta, nove → novanta.'],['#E8590C','🔟 -dici e dici-','undici… sedici: «dici» alla fine. Da diciassette, «dici» va all’inizio.'],['#0B7285','✂️ Le lettere che cadono','venti + uno = ventuno, venti + otto = ventotto. E il tre finale vuole l’accento: ventitré.']]},
 fr:{tabs:['🔎 Découvre','✍️ Écris le nombre','👂 Écoute et écris','🎯 Choisis','🔄 À l’envers','💡 Les astuces','🎧 -teen ou -ty ?'],lv:['De 0 à 10','De 11 à 20','Les dizaines','Jusqu’à 99','Les centaines','Les milliers'],
  touch:'Touche les morceaux du mot',zeroB:'0️⃣ Et les maisons vides ?',zero:'Quand on ne dit rien, c’est un zéro.',teen:(t,d,u)=>'« '+t+' », c’est '+d+(d===1?' dizaine':' dizaines')+' et '+u+(u===1?' unité.':' unités.'),again:'🔄 Un autre nombre',write:'Écris le nombre en chiffres',listen:'Écoute et écris le nombre',
  hintPiece:(t,pl)=>'Regarde le morceau « '+t+' » : il va dans la maison des '+pl+'.',hintZero:pl=>'Les '+pl+' ne se disent pas : quand on ne dit rien, c’est un zéro.',which:'Quel nombre est-ce ?',count:(w,n)=>'Compte les maisons : « '+w+' » a '+n+' chiffres.',look:'Regarde bien les morceaux du mot, un par maison.',
  rev:'Comment s’écrit-il en lettres ?',revHint:pl=>'Lis une maison à la fois, de gauche à droite : d’abord les '+pl+'.',ok:'Bravo ! Tout est juste !',okN:(a,b)=>'Bravo ! '+a+' sur '+b+' du premier coup.',more:'🔄 Encore',listenB:'🔊 Écouter',tricks:'💡 Les astuces',
  tr:[['var(--da)','🧮 Les nombres qui calculent','70 = soixante-dix (60 + 10), 80 = quatre-vingts (4 × 20), 90 = quatre-vingt-dix (4 × 20 + 10). Tout ce morceau va dans la maison des dizaines.'],['var(--u)','🔗 « et un »','vingt et un, trente et un… soixante et onze. Mais quatre-vingt-un, sans « et » !'],['var(--h)','💯 cent et cents','deux cents (rien après : avec un s), mais deux cent trois (sans s). Mille ne change jamais : deux mille.'],['#0B7285','0️⃣ Quand on ne dit rien, c’est un zéro','deux cent six : les dizaines ne se disent pas → 206.'],['var(--k)','🏠 Compte d’abord les maisons','« cent » : trois chiffres. « mille » : quatre chiffres.']]},
 en:{tabs:['🔎 Discover','✍️ Write the number','👂 Listen and write','🎯 Choose','🔄 The other way','💡 Tricks','🎧 -teen or -ty?'],lv:['0 to 10','11 to 20','The tens','Up to 99','Hundreds','Thousands'],
  touch:'Tap the pieces of the word',zeroB:'0️⃣ What about the empty houses?',zero:'If you don’t say it, it’s a zero.',teen:(t,d,u)=>'“'+t+'” is '+d+(d===1?' ten':' tens')+' and '+u+(u===1?' one.':' ones.'),again:'🔄 Another number',write:'Write the number in digits',listen:'Listen and write the number',
  hintPiece:(t,pl)=>'Look at “'+t+'”: it goes in the '+pl+' house.',hintZero:pl=>'You don’t say the '+pl+': if you don’t say it, it’s a zero.',which:'Which number is it?',count:(w,n)=>'Count the houses: “'+w+'” has '+n+' digits.',look:'Look at the pieces of the word, one for each house.',
  rev:'How do you write it in words?',revHint:pl=>'Read one house at a time, from the left: first the '+pl+'.',ok:'Perfect! All right!',okN:(a,b)=>'Well done! '+a+' out of '+b+' first time.',more:'🔄 Again',listenB:'🔊 Listen',tricks:'💡 Tricks',
  tr:[['var(--da)','🎧 -teen or -ty?','thirTEEN (13) and THIRty (30): listen to the end. -teen is long and strong, -ty is short.'],['var(--u)','🔗 The hyphen','twenty-one, forty-five: tens and ones are joined by a hyphen.'],['var(--h)','💯 hundred and…','one hundred and five (British) or one hundred five (American).'],['#0B7285','0️⃣ If you don’t say it, it’s a zero','two hundred and six: no tens → 206.'],['var(--k)','🔤 forty, not fourty','four → forty: the “u” goes away!']]},
};
const tx=()=>TX[LANG];
/* ── i livelli ── */
const rnd=n=>Math.floor(Math.random()*n);
const LV=[{id:1,pick:()=>rnd(11)},{id:2,pick:()=>11+rnd(10)},{id:3,pick:()=>(2+rnd(8))*10},
 {id:4,pick:()=>{ let n; do{ n=21+rnd(79); }while(n%10===0); return n; }},{id:5,pick:()=>100+rnd(900)},{id:6,pick:()=>1000+rnd(9000)}];
LV.forEach(l=>Object.defineProperty(l,'name',{get:()=>l.id+' · '+tx().lv[l.id-1]}));
const store=(k,d)=>{ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } };
const keepS=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };
let S=Object.assign({open:[1,2,3],lv:1,pieces:true,houses:true,voice:true,caps:false,n:6},store('lettere_impostazioni',{}));
const OPT={pieces:[[true,'Sì'],[false,'No']],houses:[[true,'Sì'],[false,'No']],voice:[[true,'Sì'],[false,'No']],caps:[[false,'minuscole'],[true,'MAIUSCOLE']],n:[[6,'6'],[8,'8'],[10,'10']]};
const $=id=>root.querySelector('[data-k="'+id+'"]');
const el=(t,c,h)=>{const e=document.createElement(t); if(c) e.className=c; if(h!==undefined) e.innerHTML=h; return e;};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
function wiggle(e){ e.classList.remove('wrong'); void e.offsetWidth; e.classList.add('wrong'); }
const keep=[]; let alive=0;
function speak(t){ return new Promise(res=>{ if(!('speechSynthesis' in window)) return res(); let d=false; const fin=()=>{ if(!d){d=true;res();} };
  try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(t); u.lang=LANG==='fr'?'fr-FR':LANG==='en'?(ACCENT==='us'?'en-US':'en-GB'):'it-IT'; u.rate=.82; const v=speechSynthesis.getVoices().find(v=>v.lang===u.lang)||speechSynthesis.getVoices().find(v=>v.lang.startsWith(LANG)); if(v) u.voice=v;
    u.onend=fin; u.onerror=fin; keep.push(u); if(keep.length>20) keep.shift(); setTimeout(fin,1400+t.length*90); setTimeout(()=>speechSynthesis.speak(u),60); }catch(e){ fin(); } }); }
function hush(){ alive++; try{speechSynthesis.cancel()}catch(e){} }
const L=()=>LV.find(l=>l.id===S.lv);
let last=[]; function pickN(){ let n,k=0; do{ n=L().pick(); k++; }while(last.includes(n)&&k<20); last=[...last.slice(-4),n]; return n; }

/* la parola, a pezzi colorati (con l'aiuto) o tutta attaccata */
function wordEl(n,onPiece){ const w=el('div','word'); if(!S.pieces){ w.appendChild(el('span','plain',word(n))); return w; }
  pieces(n).forEach(p=>{ const b=el('button','pc',p.t); b.style.setProperty('--c',color(p.p)); b.onclick=()=>{ speak(p.t); onPiece&&onPiece(p,b); }; w.appendChild(b); }); return w; }
/* le casette: una per cifra, con il colore del suo posto */
function housesEl(n){ const box=el('div','houses'), cells={}; places(n).forEach(p=>{ const h=el('div','hs','<div class="roof"></div><div class="box"></div><small>'+PL[p][1]+' · '+PL[p][0]+'</small>'); h.style.setProperty('--c',PL[p][2]); cells[p]=h.querySelector('.box'); box.appendChild(h); }); return {box,cells}; }

/* le risposte sbagliate: gli errori tipici (scritto «come si dice», lo zero dimenticato, le cifre scambiate) */
function wrongs(n,k){ const out=new Set(), add=x=>{ if(x>=0&&x!==n&&x<100000) out.add(x); };
  const ps=pieces(n); if(ps.length>1&&n>=100){ const val=p=>p.p==='k'?p.d*1000:p.p==='h'?p.d*100:p.p==='da'?p.d*10:p.d; add(+ps.map(val).join('')); }
  const s=String(n); if(s.includes('0')&&n>=100) add(+s.replace(/0/g,''));
  if(s.length>=2&&s.slice(-1)!==s.slice(-2,-1)) add(+(s.slice(0,-2)+s.slice(-1)+s.slice(-2,-1)));
  add(n+10); add(n-10); add(n+1); add(n-1); return shuffle([...out]).slice(0,k); }

/* ── le schede ── */
let tab=0, qi=0, score=0, ko=[];
const ACTS=[discover,()=>write(false),()=>write(true),choose,reverse,tricks,teenTy];
const tabsList=()=>ACTS.map((f,i)=>[tx().tabs[i],f]).filter((_,i)=>i<6||LANG==='en');
function levelsBar(){ const b=$('levels'); b.innerHTML=''; LV.filter(l=>S.open.includes(l.id)).forEach(l=>{ const x=el('button','lv',l.name); x.setAttribute('aria-pressed',String(S.lv===l.id)); x.onclick=()=>{ S.lv=l.id; keepS('lettere_impostazioni',S); start(); }; b.appendChild(x); }); }
function tabsBar(){ const t=$('tabs'); t.innerHTML=''; if(tab>=tabsList().length) tab=0; tabsList().forEach(([l],i)=>{ const b=el('button','tab',l); b.setAttribute('aria-current',String(i===tab)); b.onclick=()=>{ tab=i; start(); }; t.appendChild(b); }); }
function langBar(){ const b=$('langs'); b.innerHTML=''; if(opts.lang){ b.hidden=true; return; } [['it','🇮🇹 Italiano'],['fr','🇫🇷 Français'],['en','🇬🇧 English']].forEach(([v,l])=>{ const x=el('button','lv',l); x.setAttribute('aria-pressed',String(LANG===v)); x.onclick=()=>{ LANG=v; last=[]; start(); }; b.appendChild(x); });
  if(LANG==='en') [['gb','🇬🇧 UK'],['us','🇺🇸 US']].forEach(([v,l])=>{ const x=el('button','lv',l); x.setAttribute('aria-pressed',String(ACCENT===v)); x.onclick=()=>{ ACCENT=v; start(); }; b.appendChild(x); }); }
function start(){ hush(); langBar(); root.classList.toggle('up',S.caps); if(!S.open.includes(S.lv)) S.lv=S.open[0]; levelsBar(); tabsBar(); qi=0; score=0; ko=[]; tabsList()[tab][1](); }
const dotsEl=()=>{ const d=el('div','dots'); for(let k=0;k<S.n;k++) d.appendChild(el('span',k<qi?(ko.includes(k)?'ko':'ok'):k===qi?'on':'')); return d; };
function finish(again){ __win&&__win(); const st=$('stage'); st.innerHTML=''; st.append(el('div','star','⭐'),el('p','ask',score===S.n?tx().ok:tx().okN(score,S.n))); const b=el('button','btn main',tx().more); b.onclick=()=>{ qi=0; score=0; ko=[]; again(); }; st.appendChild(b); speak(LANG==='en'?'Well done!':'Bravo!'); }

/* 🔎 Scopri: tocchi i pezzi, le cifre entrano nelle casette; dove non si dice niente, lo zero */
function discover(){ hush(); const st=$('stage'); st.innerHTML=''; const n=pickN(); const H=housesEl(n); const done=new Set();
  const zb=el('button','btn',tx().zeroB); zb.hidden=true; const note=el('div','hint',''); note.hidden=true;
  const check=()=>{ const empty=places(n).filter(p=>!H.cells[p].textContent); if(!empty.length){ st.appendChild(el('div','num',String(n))); speak(word(n)+'. '+String(n).split('').join(', ')); } else if(pieces(n).every((p,i)=>done.has(i))) zb.hidden=false; };
  const w=wordEl(n,(p,b)=>{ const i=[...w.children].indexOf(b); if(done.has(i)) return; done.add(i); b.classList.add('on');
    if(p.p==='teen'){ H.cells.da.textContent=Math.floor(p.d/10); H.cells.u.textContent=p.d%10; note.hidden=false; note.textContent='💡 '+tx().teen(p.t,Math.floor(p.d/10),p.d%10); }
    else H.cells[p.p].textContent=p.d; check(); });
  zb.onclick=()=>{ places(n).forEach(p=>{ if(!H.cells[p].textContent){ H.cells[p].textContent='0'; H.cells[p].classList.add('zero'); } }); zb.hidden=true; note.hidden=false; note.textContent='💡 '+tx().zero; check(); speak(tx().zero); };
  const again=el('button','btn blue',tx().again); again.onclick=discover;
  st.append(el('p','ask',tx().touch),w,S.houses?H.box:el('span'),zb,note,again);
  if(!S.pieces){ w.innerHTML=''; pieces(n).forEach(p=>{ const b=el('button','pc',p.t); b.style.setProperty('--c',color(p.p)); w.appendChild(b); }); [...w.children].forEach((b,i)=>b.onclick=()=>{ const p=pieces(n)[i]; speak(p.t); if(done.has(i)) return; done.add(i); b.classList.add('on'); if(p.p==='teen'){ H.cells.da.textContent=Math.floor(p.d/10); H.cells.u.textContent=p.d%10; } else H.cells[p.p].textContent=p.d; check(); }); }
  speak(word(n)); }

/* ✍️ / 👂: si scrivono le cifre nelle casette, da sinistra; ogni cifra si controlla subito */
function write(listen){ hush(); const my=alive; if(qi>=S.n) return finish(()=>write(listen)); const st=$('stage'); st.innerHTML=''; const n=pickN(), s=String(n), pl=places(n); let pos=0, errs=0, miss=false;
  const H=housesEl(n), hint=el('div','hint',''); hint.hidden=true; const shown=el('div','num',''); shown.hidden=S.houses;
  const mark=()=>{ pl.forEach((p,i)=>H.cells[p].classList.toggle('cur',i===pos)); shown.textContent=s.slice(0,pos)+'_'.repeat(Math.max(0,s.length-pos)); };
  const w=wordEl(n); if(listen) w.hidden=true;
  const pad=el('div','pad'); [1,2,3,4,5,6,7,8,9,0].forEach(d=>{ const k=el('button','key',String(d)); k.onclick=async()=>{ if(pos>=s.length) return;
      if(String(d)===s[pos]){ H.cells[pl[pos]].textContent=d; if(d===0) H.cells[pl[pos]].classList.add('zero'); pos++; errs=0; hint.hidden=true; mark();
        if(pos>=s.length){ if(!miss) score++; w.hidden=false; await speak(word(n)+'! '+n); await wait(600); if(my!==alive) return; qi++; write(listen); } }
      else { wiggle(k); errs++; if(!miss){ miss=true; if(!ko.includes(qi)) ko.push(qi); }
        const p=pl[pos], piece=pieces(n).find(x=>x.p===p||(x.p==='teen'&&(p==='da'||p==='u'))); hint.hidden=false;
        hint.textContent='💡 '+(piece?tx().hintPiece(piece.t,PL[p][0]):tx().hintZero(PL[p][0]));
        if(listen&&errs>=2){ w.hidden=false; } } }; pad.appendChild(k); });
  const lb=el('button','btn',tx().listenB); lb.onclick=()=>speak(word(n));
  st.append(dotsEl(),el('p','ask',listen?tx().listen:tx().write),w,S.houses?H.box:shown,pad,lb,hint); mark();
  if(listen||S.voice) speak(word(n)); }

/* 🎯 Scegli tra tre numeri */
function choose(){ hush(); const my=alive; if(qi>=S.n) return finish(choose); const st=$('stage'); st.innerHTML=''; const n=pickN(); let tries=0, done=false;
  const box=el('div','opts'), hint=el('div','hint',''); hint.hidden=true;
  shuffle([n,...wrongs(n,2)]).forEach(x=>{ const b=el('button','opt',String(x)); b.onclick=async()=>{ if(done) return;
      if(x===n){ done=true; b.classList.add('right'); if(!tries) score++; await speak(word(n)+'! '+n); await wait(500); if(my!==alive) return; qi++; choose(); }
      else { tries++; if(!ko.includes(qi)) ko.push(qi); wiggle(b); hint.hidden=false; hint.textContent='💡 '+(String(x).length!==String(n).length?tx().count(word(n),String(n).length):tx().look); } };
    box.appendChild(b); });
  st.append(dotsEl(),el('p','ask',tx().which),wordEl(n),box,hint); speak(word(n)); }

/* 🔄 Al contrario: dalle cifre alla parola */
function reverse(){ hush(); const my=alive; if(qi>=S.n) return finish(reverse); const st=$('stage'); st.innerHTML=''; const n=pickN(); let tries=0, done=false;
  const box=el('div','opts'), hint=el('div','hint',''); hint.hidden=true; const s=String(n), pl=places(n);
  const num=el('div','num'); num.innerHTML=s.split('').map((c,i)=>'<span style="color:'+PL[pl[i]][2]+'">'+c+'</span>').join('');
  shuffle([n,...wrongs(n,2)]).forEach(x=>{ const b=el('button','opt wopt',word(x)); b.onclick=async()=>{ if(done) return;
      if(x===n){ done=true; b.classList.add('right'); if(!tries) score++; await speak(word(n)); await wait(500); if(my!==alive) return; qi++; reverse(); }
      else { tries++; if(!ko.includes(qi)) ko.push(qi); wiggle(b); hint.hidden=false; hint.textContent='💡 '+tx().revHint(PL[pl[0]][0]); } };
    box.appendChild(b); });
  st.append(dotsEl(),el('p','ask',tx().rev),num,box,hint); }

/* 💡 I trucchi */
function tricks(){ hush(); const st=$('stage'); st.innerHTML=''; st.appendChild(el('p','ask',tx().tricks));
  tx().tr.forEach(([c,h,p])=>{ const t=el('div','trick','<b>'+h+'</b><p>'+p+'</p>'); t.style.setProperty('--c',c); t.onclick=()=>speak(h.replace(/[^\p{L}\s,.!«»“”-]/gu,'')+'. '+p); st.appendChild(t); }); }

/* 🎧 Solo in inglese: -teen o -ty? La voce dice un numero; il bambino sceglie tra 13 e 30 */
function teenTy(){ hush(); const my=alive; if(qi>=S.n) return finish(teenTy); const st=$('stage'); st.innerHTML=''; const a=3+rnd(7), teen=10+a, ty=a*10, n=rnd(2)?teen:ty; let tries=0, done=false;
  const hint=el('div','hint','💡 -teen: long and strong, at the end (thirTEEN). -ty: short (THIRty).'); hint.hidden=true; const box=el('div','opts'); box.style.flexDirection='row';
  [teen,ty].forEach(x=>{ const b=el('button','opt',String(x)); b.style.flex='1'; b.onclick=async()=>{ if(done) return;
      if(x===n){ done=true; b.classList.add('right'); if(!tries) score++; await speak(word(n)); await wait(500); if(my!==alive) return; qi++; teenTy(); }
      else { tries++; if(!ko.includes(qi)) ko.push(qi); wiggle(b); hint.hidden=false; speak(word(n)); } }; box.appendChild(b); });
  const lb=el('button','btn',tx().listenB); lb.onclick=()=>speak(word(n));
  st.append(dotsEl(),el('p','ask','🎧 -teen or -ty?'),lb,box,hint); speak(word(n)); }

/* ── impostazioni ── */
function chips(){ const lv=$('lvset'); lv.innerHTML=''; LV.forEach(l=>{ const c=el('button','chip',l.name); c.setAttribute('aria-pressed',String(S.open.includes(l.id)));
    c.onclick=()=>{ S.open=S.open.includes(l.id)?(S.open.length>1?S.open.filter(x=>x!==l.id):S.open):[...S.open,l.id].sort((a,b)=>a-b); keepS('lettere_impostazioni',S); chips(); if(opts.mode!=='parent') start(); }; lv.appendChild(c); });
  root.querySelectorAll('[data-k="panel"] .chips[data-key]').forEach(box=>{ const k=box.dataset.key; box.innerHTML='';
    OPT[k].forEach(([v,l])=>{ const c=el('button','chip',l); c.setAttribute('aria-pressed',String(S[k]===v)); c.onclick=()=>{ S[k]=v; keepS('lettere_impostazioni',S); chips(); if(opts.mode!=='parent') start(); }; box.appendChild(c); }); }); }
if(opts.mode==='parent'){ $('panel').hidden=false; $('langs').hidden=true; $('levels').hidden=true; $('tabs').hidden=true; $('stage').hidden=true; chips(); }
else { if(opts.allowSettings){ $('panel').hidden=false; chips(); } start(); }
  return () => { try { hush() } catch (_) {} root.innerHTML = '' }
}
