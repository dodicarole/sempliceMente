// @ts-nocheck
/*
 * 🐣 Mamme e cuccioli: la mamma grande e il cucciolo piccolo; Scopri, Chi è il cucciolo?, Chi è la mamma?, Memory, Come si chiama?,
 * Come cresce? e I trucchi. Italiano e francese (secondo la lingua dell'app) e inglese (dentro English time).
 * Impostazioni per figlio (cuccioli_impostazioni).
 */
export interface CuccioliOptions { mode?: 'child' | 'parent'; allowSettings?: boolean; onWin?: () => void; accent?: string; lang?: 'it' | 'fr' | 'en' }
export const CUCCIOLI_CSS = ".smcu{--ground:#EDF0FB;--card:#FFFFFF;--text:#1F2147;--soft:#545B88;--line:#D6DBF2;--done:#2A7A4F;--done-bg:#E6F6EE;--blue:#5468D8;--warm:#F08C00;--radius:22px;\n  box-sizing:border-box}\n\n.smcu *{box-sizing:border-box}\n.smcu{margin:0;background:var(--ground);color:var(--text);font-family:ui-rounded,\"SF Pro Rounded\",system-ui,-apple-system,\"Segoe UI\",sans-serif;-webkit-tap-highlight-color:transparent}\n.smcu button{font-family:inherit;color:inherit;cursor:pointer;touch-action:manipulation}\n.smcu button:focus-visible{outline:4px solid #FFC93C;outline-offset:3px}\n.smcu [hidden]{display:none!important}\n.smcu .app{max-width:560px;margin:0 auto;padding:14px 16px 40px;display:flex;flex-direction:column;gap:14px}\n.smcu .title{background:var(--card);border-radius:var(--radius);padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px}\n.smcu .title .l{display:flex;align-items:center;gap:12px}\n.smcu .title .em{font-size:36px}\n.smcu .title h1{margin:0;font-size:21px;font-weight:900}\n.smcu .title p{margin:2px 0 0;font-size:14px;font-weight:700;color:var(--soft)}\n.smcu .gear{flex:none;width:48px;height:48px;border-radius:14px;border:2px solid var(--line);background:var(--ground);font-size:21px}\n.smcu .levels{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px}\n.smcu .lv{flex:none;min-height:44px;padding:0 12px;border-radius:999px;border:2px solid var(--line);background:var(--card);font-size:14px;font-weight:900}\n.smcu .lv[aria-pressed=\"true\"]{background:var(--warm);border-color:var(--warm);color:#fff}\n.smcu .tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}\n.smcu .tab{min-height:54px;border-radius:14px;border:2px solid var(--line);background:var(--card);font-size:14px;font-weight:800;line-height:1.2;padding:0 4px}\n.smcu .tab[aria-current=\"true\"]{background:var(--warm);border-color:var(--warm);color:#fff}\n.smcu .card{background:var(--card);border-radius:var(--radius);padding:16px;display:flex;flex-direction:column;gap:14px;align-items:center;text-align:center}\n.smcu .up .nm,.smcu .up .opt,.smcu .up .tile,.smcu .up .slot,.smcu .up .big{text-transform:uppercase}\n.smcu .ask{margin:0;font-size:22px;font-weight:900;line-height:1.3}\n.smcu .sub{margin:0;font-size:15px;font-weight:700;color:var(--soft);line-height:1.45}\n.smcu .dots{display:flex;gap:6px}\n.smcu .dots span{width:9px;height:9px;border-radius:50%;background:var(--line)}\n.smcu .dots .on{background:var(--warm);width:20px;border-radius:5px}\n.smcu .dots .ok{background:var(--done)}\n.smcu .dots .ko{background:#FFA94D}\n.smcu /* la carta: la mamma grande e il cucciolo piccolo */\n.pair{display:flex;align-items:flex-end;justify-content:center;gap:6px;line-height:1}\n.smcu .pic{display:inline-flex;align-items:flex-end;justify-content:center}\n.smcu .pic img{display:block}\n.smcu .cards{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;width:100%}\n.smcu .ac{border-radius:20px;border:3px solid var(--line);background:var(--card);padding:12px 8px;display:flex;flex-direction:column;align-items:center;gap:6px;box-shadow:0 4px 0 var(--line)}\n.smcu .ac .nm{font-size:15px;font-weight:900;line-height:1.3}\n.smcu .ac .nm b{color:var(--warm)}\n.smcu .hero{border-radius:22px;background:linear-gradient(#E7F5FF,#FFF4E6);width:100%;padding:18px 8px}\n.smcu .opts{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%}\n.smcu .opts.two{grid-template-columns:repeat(2,1fr)}\n.smcu .opt{min-height:118px;border-radius:18px;border:3px solid var(--line);background:var(--card);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-size:16px;font-weight:900;box-shadow:0 4px 0 var(--line);padding:8px 4px}\n.smcu .opt.right{background:var(--done-bg);border-color:var(--done)}\n.smcu .wrong{animation:wiggle .4s}\n.smcu .hint{width:100%;border-radius:14px;padding:10px 12px;font-size:16px;font-weight:800;line-height:1.5;text-align:left;background:#FFF6D6;color:#5A4300}\n.smcu.big{font-size:28px;font-weight:900}\n.smcu.big b{color:var(--warm)}\n.smcu .mem{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:100%}\n.smcu .mc{aspect-ratio:3/4;border:none;background:none;padding:0;perspective:600px}\n.smcu .mc .in{position:relative;width:100%;height:100%;transition:transform .4s;transform-style:preserve-3d}\n.smcu .mc.open .in{transform:rotateY(180deg)}\n.smcu .mc .bk,.smcu .mc .fr{position:absolute;inset:0;backface-visibility:hidden;border-radius:14px;display:flex;align-items:center;justify-content:center}\n.smcu .mc .bk{background:var(--warm);color:#fff;font-size:28px}\n.smcu .mc .fr{background:var(--card);border:3px solid var(--line);transform:rotateY(180deg);flex-direction:column;gap:2px;font-size:11px;font-weight:900}\n.smcu .mc.done .fr{background:var(--done-bg);border-color:var(--done)}\n.smcu .slots{display:flex;gap:5px;justify-content:center;flex-wrap:wrap}\n.smcu .slot{width:40px;height:52px;border-radius:10px;border:3px solid var(--line);background:var(--ground);display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:900}\n.smcu .slot.ok{border-color:var(--done);background:var(--done-bg);color:var(--done)}\n.smcu .slot.cur{border-color:var(--warm)}\n.smcu .tiles{display:flex;gap:7px;justify-content:center;flex-wrap:wrap}\n.smcu .tile{width:48px;height:54px;border-radius:12px;border:3px solid var(--line);background:var(--card);font-size:26px;font-weight:900;box-shadow:0 4px 0 var(--line)}\n.smcu .tile:disabled{opacity:.25}\n.smcu .steps{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;width:100%}\n.smcu .st{min-width:96px;min-height:110px;border-radius:18px;border:3px solid var(--line);background:var(--card);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:15px;font-weight:900;box-shadow:0 4px 0 var(--line)}\n.smcu .st.done{background:var(--done-bg);border-color:var(--done)}\n.smcu .st .n{font-size:13px;color:var(--done)}\n.smcu .arrowrow{display:flex;align-items:center;justify-content:center;gap:4px;flex-wrap:wrap;min-height:120px;width:100%;border:3px dashed var(--line);border-radius:18px;padding:6px}\n.smcu .btn{min-height:54px;padding:0 18px;border-radius:16px;border:2px solid var(--line);background:var(--card);font-size:17px;font-weight:800}\n.smcu .btn.main{background:var(--done);border-color:var(--done);color:#fff}\n.smcu .trick{width:100%;border-radius:18px;border:3px solid var(--warm);padding:12px 14px;text-align:left}\n.smcu .trick b{color:var(--warm)}\n.smcu .star{font-size:64px;animation:pop .5s ease-out}\n.smcu .panel{background:var(--card);border-radius:var(--radius);padding:16px;display:flex;flex-direction:column;gap:14px}\n.smcu .set{display:flex;flex-direction:column;gap:8px}\n.smcu .set>span{font-size:15px;font-weight:700;color:var(--soft)}\n.smcu .chips{display:flex;gap:8px;flex-wrap:wrap}\n.smcu .chip{min-height:44px;padding:0 12px;border-radius:12px;border:2px solid var(--line);background:var(--ground);font-size:15px;font-weight:800}\n.smcu .chip[aria-pressed=\"true\"]{background:var(--done);border-color:var(--done);color:#fff}\n@keyframes pop{0%{transform:scale(.6)}60%{transform:scale(1.1)}100%{transform:scale(1)}}\n@keyframes wiggle{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}\n@media (prefers-reduced-motion:reduce){.smcu *{animation:none!important;transition:none!important}}"
export function mountCuccioli(root: HTMLElement, opts: CuccioliOptions = {}): () => void {
  root.innerHTML = "<section class=\"panel\" data-k=\"panel\" hidden>\n    <div class=\"ask\" style=\"text-align:left;font-size:20px\">Impostazioni (area genitore)</div>\n    <div class=\"set\"><span>🪜 I livelli aperti</span><div class=\"chips\" data-k=\"lvset\"></div></div>\n    <div class=\"set\"><span>✌️ Quante risposte tra cui scegliere</span><div class=\"chips\" data-key=\"nopt\"></div></div>\n    <div class=\"set\"><span>🔢 Quante domande per giro</span><div class=\"chips\" data-key=\"n\"></div></div>\n    <div class=\"set\"><span>🔠 Le lettere</span><div class=\"chips\" data-key=\"caps\"></div></div>\n    \n  </section>\n  <div class=\"levels\" data-k=\"langs\"></div>\n  <div class=\"levels\" data-k=\"levels\"></div>\n  <nav class=\"tabs\" data-k=\"tabs\"></nav>\n  <section class=\"card\" data-k=\"stage\"></section>"
const __win = opts.onWin

/* ── i disegni che le emoji non hanno: il girino e la crisalide ── */
const SVG={
 girino:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 60"><path d="M40 30 Q70 10 96 28 Q70 22 60 30 Q70 38 96 32 Q70 50 40 30 Z" fill="#495057"/><ellipse cx="30" cy="30" rx="24" ry="19" fill="#343A40"/><circle cx="22" cy="24" r="5" fill="#fff"/><circle cx="21" cy="24" r="2.5" fill="#000"/></svg>'),
 crisalide:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 100"><path d="M30 0 V12" stroke="#8B5A2B" stroke-width="4"/><path d="M30 12 C52 22 50 70 30 96 C10 70 8 22 30 12 Z" fill="#82C91E" stroke="#5C940D" stroke-width="3"/><path d="M20 40 Q30 46 40 40 M18 58 Q30 64 42 58 M22 76 Q30 80 38 76" stroke="#5C940D" stroke-width="3" fill="none"/></svg>'),
};
/* la mamma (o il papà) e il cucciolo, in tre lingue: e = emoji grande; c = emoji del cucciolo se ne ha una sua, altrimenti la stessa in piccolo */
let LANG=(typeof opts!=='undefined'&&opts.lang)||'it', ACCENT=(typeof opts!=='undefined'&&opts.accent==='us')?'us':'gb';
const DATA={
 it:{A:[
  {lv:1,m:'il gatto',p:'il gattino',e:'🐱'},{lv:1,m:'il leone',p:'il leoncino',e:'🦁'},{lv:1,m:'l’elefante',p:'l’elefantino',e:'🐘'},{lv:1,m:'il maiale',p:'il maialino',e:'🐷'},
  {lv:1,m:'il coniglio',p:'il coniglietto',e:'🐰'},{lv:1,m:'l’orso',p:'l’orsacchiotto',e:'🐻'},{lv:1,m:'il topo',p:'il topolino',e:'🐭'},{lv:1,m:'il lupo',p:'il lupacchiotto',e:'🐺'},
  {lv:2,m:'la mucca',p:'il vitello',e:'🐄',c:'🐮'},{lv:2,m:'la pecora',p:'l’agnello',e:'🐑'},{lv:2,m:'il cavallo',p:'il puledro',e:'🐴'},{lv:2,m:'la gallina',p:'il pulcino',e:'🐔',c:'🐥'},
  {lv:2,m:'la capra',p:'il capretto',e:'🐐'},{lv:2,m:'il cane',p:'il cucciolo',e:'🐕',c:'🐶'},
  {lv:3,m:'la rana',p:'il girino',e:'🐸',c:'svg:girino'},{lv:3,m:'la farfalla',p:'il bruco',e:'🦋',c:'🐛'},{lv:3,m:'l’anatra',p:'l’anatroccolo',e:'🦆',c:'🐤'},{lv:3,m:'il cervo',p:'il cerbiatto',e:'🦌'}],
  FAM:[['il gallo','la gallina','il pulcino'],['il toro','la mucca','il vitello'],['il montone','la pecora','l’agnello'],['il leone','la leonessa','il leoncino'],['il cavallo','la cavalla','il puledro']],
  GROW:[['la rana',['l’uovo','il girino','la rana']],['la farfalla',['l’uovo','il bruco','la crisalide','la farfalla']],['la gallina',['l’uovo','il pulcino','la gallina']]],
  LV:['Con -ino, -etto, -otto','La fattoria','Che cambiano tanto','La famiglia']},
 fr:{A:[
  {lv:1,m:'le chat',p:'le chaton',e:'🐱'},{lv:1,m:'le lion',p:'le lionceau',e:'🦁'},{lv:1,m:'l’éléphant',p:'l’éléphanteau',e:'🐘'},{lv:1,m:'le cochon',p:'le porcelet',e:'🐷'},
  {lv:1,m:'le lapin',p:'le lapereau',e:'🐰'},{lv:1,m:'l’ours',p:'l’ourson',e:'🐻'},{lv:1,m:'la souris',p:'le souriceau',e:'🐭'},{lv:1,m:'le loup',p:'le louveteau',e:'🐺'},
  {lv:2,m:'la vache',p:'le veau',e:'🐄',c:'🐮'},{lv:2,m:'la brebis',p:'l’agneau',e:'🐑'},{lv:2,m:'la jument',p:'le poulain',e:'🐴'},{lv:2,m:'la poule',p:'le poussin',e:'🐔',c:'🐥'},
  {lv:2,m:'la chèvre',p:'le chevreau',e:'🐐'},{lv:2,m:'la chienne',p:'le chiot',e:'🐕',c:'🐶'},
  {lv:3,m:'la grenouille',p:'le têtard',e:'🐸',c:'svg:girino'},{lv:3,m:'le papillon',p:'la chenille',e:'🦋',c:'🐛'},{lv:3,m:'la cane',p:'le caneton',e:'🦆',c:'🐤'},{lv:3,m:'la biche',p:'le faon',e:'🦌'}],
  FAM:[['le coq','la poule','le poussin'],['le taureau','la vache','le veau'],['le bélier','la brebis','l’agneau'],['le lion','la lionne','le lionceau'],['l’étalon','la jument','le poulain']],
  GROW:[['la grenouille',['l’œuf','le têtard','la grenouille']],['le papillon',['l’œuf','la chenille','la chrysalide','le papillon']],['la poule',['l’œuf','le poussin','la poule']]],
  LV:['Avec -on, -eau, -et','La ferme','Ceux qui changent beaucoup','La famille']},
 en:{A:[
  {lv:1,m:'cat',p:'kitten',e:'🐱'},{lv:1,m:'dog',p:'puppy',e:'🐕',c:'🐶'},{lv:1,m:'pig',p:'piglet',e:'🐷'},{lv:1,m:'duck',p:'duckling',e:'🦆',c:'🐤'},
  {lv:1,m:'rabbit',p:'bunny',e:'🐰'},{lv:1,m:'bear',p:'cub',e:'🐻'},{lv:1,m:'lion',p:'cub',e:'🦁'},{lv:1,m:'wolf',p:'pup',e:'🐺'},
  {lv:2,m:'cow',p:'calf',e:'🐄',c:'🐮'},{lv:2,m:'sheep',p:'lamb',e:'🐑'},{lv:2,m:'horse',p:'foal',e:'🐴'},{lv:2,m:'hen',p:'chick',e:'🐔',c:'🐥'},{lv:2,m:'goat',p:'kid',e:'🐐'},
  {lv:3,m:'frog',p:'tadpole',e:'🐸',c:'svg:girino'},{lv:3,m:'butterfly',p:'caterpillar',e:'🦋',c:'🐛'},{lv:3,m:'deer',p:'fawn',e:'🦌'},{lv:3,m:'elephant',p:'calf',e:'🐘'}],
  FAM:[['rooster','hen','chick'],['bull','cow','calf'],['ram','ewe','lamb'],['lion','lioness','cub'],['stallion','mare','foal']],
  GROW:[['the frog',['egg','tadpole','frog']],['the butterfly',['egg','caterpillar','chrysalis','butterfly']],['the hen',['egg','chick','hen']]],
  LV:['Little ones','The farm','They change a lot','The family']},
};
const GROW_PIC=[['🥚','svg:girino','🐸'],['🥚','🐛','svg:crisalide','🦋'],['🥚','🐣','🐔']];
const FAM_PIC=[['🐓','🐔','🐥'],['🐂','🐄','🐮'],['🐏','🐑','🐑'],['🦁','🦁','🦁'],['🐎','🐴','🐴']];
const D=()=>DATA[LANG];
const and=()=>LANG==='fr'?' et ':LANG==='en'?' and ':' e ';
const pair2=(a)=>LANG==='en'?'the '+a.m+and()+'the '+a.p:a.m+and()+a.p;
const TX={
 it:{tabs:['🔎 Scopri','🍼 Chi è il cucciolo?','🐄 Chi è la mamma?','🃏 Memory','✍️ Come si chiama?','🦋 Come cresce?','💡 I trucchi'],touch:'Tocca una carta: la mamma grande e il suo cucciolo',fam:'Papà, mamma e cucciolo',
  qBaby:a=>'Chi è il cucciolo '+a.m.replace(/^il /,'del ').replace(/^la /,'della ').replace(/^l’/,'dell’')+'?',qMom:a=>'Chi è la mamma di questo cucciolo?',hMom:'💡 Guarda bene il cucciolo: la sua mamma gli somiglia, ma è grande.',hBaby:'💡 Il cucciolo somiglia alla mamma, ma è piccolo.',
  mem:'Trova la mamma e il suo cucciolo',memDone:'Hai trovato tutte le mamme e i cuccioli!',name:'Come si chiama il cucciolo?',grow:g=>'Come cresce '+g+'?',growTip:'Tocca le fasi in ordine, dalla prima',growDone:g=>'Così cresce '+g+': ',notYet:'Prima viene un’altra fase.',next:'Avanti →',ok:'Bravissimo! Tutto giusto!',okN:(a,b)=>'Bravo! '+a+' su '+b+' al primo colpo.',more:'🔄 Ancora',listen:'🔊 Ascolta',
  tr:[['🔍 -ino, -etto, -otto fanno diventare piccolo','gatto → gattino, coniglio → coniglietto, orso → orsacchiotto.'],['⭐ Ma alcuni hanno un nome tutto loro','la mucca e il vitello, la pecora e l’agnello, il cavallo e il puledro, la gallina e il pulcino.'],['🦋 Alcuni cuccioli non somigliano alla mamma','il girino diventa rana, il bruco diventa farfalla.'],['👪 Grande è la mamma, piccolo è il cucciolo','Nelle carte la mamma è sempre grande e il cucciolo piccolo, accanto a lei.']]},
 fr:{tabs:['🔎 Découvre','🍼 Qui est le petit ?','🐄 Qui est la maman ?','🃏 Memory','✍️ Comment il s’appelle ?','🦋 Comment il grandit ?','💡 Les astuces'],touch:'Touche une carte : la grande maman et son petit',fam:'Papa, maman et le petit',
  qBaby:a=>'Qui est le petit '+a.m.replace(/^le /,'du ').replace(/^la /,'de la ').replace(/^l’/,'de l’')+' ?',qMom:a=>'Qui est la maman de ce petit ?',hMom:'💡 Regarde bien le petit : sa maman lui ressemble, mais elle est grande.',hBaby:'💡 Le petit ressemble à sa maman, mais il est petit.',
  mem:'Trouve la maman et son petit',memDone:'Tu as trouvé toutes les mamans et leurs petits !',name:'Comment s’appelle le petit ?',grow:g=>'Comment grandit '+g+' ?',growTip:'Touche les étapes dans l’ordre, de la première',growDone:g=>'Voilà comment grandit '+g+' : ',notYet:'Une autre étape vient avant.',next:'Suivant →',ok:'Bravo ! Tout est juste !',okN:(a,b)=>'Bravo ! '+a+' sur '+b+' du premier coup.',more:'🔄 Encore',listen:'🔊 Écouter',
  tr:[['🔍 -on, -eau, -et rendent petit','chat → chaton, lion → lionceau, cochon → porcelet, ours → ourson.'],['⭐ Certains ont un nom à eux','la vache et le veau, la brebis et l’agneau, la jument et le poulain, la poule et le poussin.'],['🦋 Certains petits ne ressemblent pas à leur maman','le têtard devient grenouille, la chenille devient papillon.'],['👪 La maman est grande, le petit est petit','Sur les cartes, la maman est toujours grande et son petit à côté d’elle.']]},
 en:{tabs:['🔎 Discover','🍼 Who is the baby?','🐄 Who is the mum?','🃏 Memory','✍️ What’s its name?','🦋 How does it grow?','💡 Tricks'],touch:'Tap a card: the big mum and her baby',fam:'Dad, mum and baby',
  qBaby:a=>'Who is the '+a.m+'’s baby?',qMom:a=>'Who is this baby’s mum?',hMom:'💡 Look at the baby: its mum looks like it, but she is big.',hBaby:'💡 The baby looks like its mum, but it is small.',
  mem:'Find the mum and her baby',memDone:'You found all the mums and babies!',name:'What is the baby called?',grow:g=>'How does '+g+' grow?',growTip:'Tap the steps in order, from the first',growDone:g=>'This is how '+g+' grows: ',notYet:'Another step comes first.',next:'Next →',ok:'Perfect! All right!',okN:(a,b)=>'Well done! '+a+' out of '+b+' first time.',more:'🔄 Again',listen:'🔊 Listen',
  tr:[['🔍 -let and -ling mean small','pig → piglet, duck → duckling.'],['⭐ Most babies have their own name','cow and calf, sheep and lamb, horse and foal, hen and chick, cat and kitten.'],['🐻 One name, many babies','a cub can be a baby bear, lion or tiger!'],['🦋 Some babies look different','a tadpole becomes a frog, a caterpillar becomes a butterfly.']]},
};
const tx=()=>TX[LANG];
const LV=[1,2,3,4].map(id=>{ const o={id}; Object.defineProperty(o,'name',{get:()=>id+' · '+D().LV[id-1]}); return o; });
const store=(k,d)=>{ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } };
const keepS=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };
let S=Object.assign({open:[1,2],lv:1,nopt:3,n:6,caps:false},store('cuccioli_impostazioni',{}));
const OPT={nopt:[[2,'2'],[3,'3']],n:[[6,'6'],[8,'8']],caps:[[false,'minuscole'],[true,'MAIUSCOLE']]};
const $=id=>root.querySelector('[data-k="'+id+'"]');
const el=(t,c,h)=>{const e=document.createElement(t); if(c) e.className=c; if(h!==undefined) e.innerHTML=h; return e;};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
function wiggle(e){ e.classList.remove('wrong'); void e.offsetWidth; e.classList.add('wrong'); }
const keep=[]; let alive=0;
function speak(t){ return new Promise(res=>{ if(!('speechSynthesis' in window)) return res(); let d=false; const fin=()=>{ if(!d){d=true;res();} };
  try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(t); u.lang=LANG==='fr'?'fr-FR':LANG==='en'?(ACCENT==='us'?'en-US':'en-GB'):'it-IT'; u.rate=.86; const v=speechSynthesis.getVoices().find(v=>v.lang===u.lang)||speechSynthesis.getVoices().find(v=>v.lang.startsWith(LANG)); if(v) u.voice=v;
    u.onend=fin; u.onerror=fin; keep.push(u); if(keep.length>20) keep.shift(); setTimeout(fin,1400+t.length*90); setTimeout(()=>speechSynthesis.speak(u),60); }catch(e){ fin(); } }); }
function hush(){ alive++; try{speechSynthesis.cancel()}catch(e){} }
/* un disegno: emoji, oppure uno dei disegni sopra */
const pic=(e,px)=>e.startsWith('svg:')?'<span class="pic"><img alt="" src="'+SVG[e.slice(4)]+'" style="width:'+Math.round(px*1.2)+'px;height:auto"></span>':'<span class="pic" style="font-size:'+px+'px">'+e+'</span>';
const mom=(a,px)=>pic(a.e,px||72), baby=(a,px)=>a.c?pic(a.c,(px||72)*0.72):pic(a.e,(px||72)*0.52);
const A_=()=>D().A;
const pairHTML=(a,px)=>'<div class="pair">'+mom(a,px)+baby(a,px)+'</div>';
const noArt=s=>s.replace(/^(il|la|lo|l’|i|le|gli) ?/,'');
const pool=()=>A_().filter(a=>S.lv===4?true:a.lv===S.lv);

/* ── le schede ── */
let tab=0, qi=0, score=0, ko=[];
const ACTS=[discover,()=>who(false),()=>who(true),memory,spell,grow,tricks];
const tabsList=()=>ACTS.map((f,i)=>[tx().tabs[i],f]);
function levelsBar(){ const b=$('levels'); b.innerHTML=''; LV.filter(l=>S.open.includes(l.id)).forEach(l=>{ const x=el('button','lv',l.name); x.setAttribute('aria-pressed',String(S.lv===l.id)); x.onclick=()=>{ S.lv=l.id; keepS('cuccioli_impostazioni',S); start(); }; b.appendChild(x); }); }
function tabsBar(){ const t=$('tabs'); t.innerHTML=''; tabsList().forEach(([l],i)=>{ const b=el('button','tab',l); b.setAttribute('aria-current',String(i===tab)); b.onclick=()=>{ tab=i; start(); }; t.appendChild(b); }); }
function langBar(){ const b=$('langs'); b.innerHTML=''; if(typeof opts!=='undefined'&&opts.lang){ b.hidden=true; return; } [['it','🇮🇹 Italiano'],['fr','🇫🇷 Français'],['en','🇬🇧 English']].forEach(([v,l])=>{ const x=el('button','lv',l); x.setAttribute('aria-pressed',String(LANG===v)); x.onclick=()=>{ LANG=v; deck=[]; start(); }; b.appendChild(x); }); }
function start(){ hush(); langBar(); root.classList.toggle('up',S.caps); if(!S.open.includes(S.lv)) S.lv=S.open[0]; levelsBar(); tabsBar(); qi=0; score=0; ko=[]; tabsList()[tab][1](); }
const dotsEl=()=>{ const d=el('div','dots'); for(let k=0;k<S.n;k++) d.appendChild(el('span',k<qi?(ko.includes(k)?'ko':'ok'):k===qi?'on':'')); return d; };
function finish(again){ __win&&__win(); const st=$('stage'); st.innerHTML=''; st.append(el('div','star','⭐'),el('p','ask',score===S.n?tx().ok:tx().okN(score,S.n))); const b=el('button','btn main',tx().more); b.onclick=()=>{ qi=0; score=0; ko=[]; again(); }; st.appendChild(b); speak(LANG==='en'?'Well done!':'Bravo!'); }
let deck=[]; function drawA(){ const p=pool(); if(!deck.length||!deck.every(a=>p.includes(a))) deck=shuffle(p); return deck.pop(); }

/* 🔎 Scopri: le carte (al livello 4, la famiglia intera) */
function discover(){ hush(); const st=$('stage'); st.innerHTML='';
  if(S.lv===4){ st.append(el('p','ask',tx().fam)); D().FAM.forEach((t,i)=>{ const e=FAM_PIC[i]; const c=el('button','ac','<div class="pair">'+pic(e[0],62)+pic(e[1],58)+pic(e[2],34)+'</div><span class="nm">'+t[0]+', '+t[1]+and()+'<b>'+t[2]+'</b></span>'); c.style.width='100%'; c.onclick=()=>speak(t[0]+', '+t[1]+and()+t[2]); st.appendChild(c); }); return; }
  st.append(el('p','ask',tx().touch));
  const g=el('div','cards'); pool().forEach(a=>{ const c=el('button','ac',pairHTML(a,60)+'<span class="nm">'+a.m+'<br>'+and().trim()+' <b>'+a.p+'</b></span>'); c.onclick=()=>speak(pair2(a)); g.appendChild(c); }); st.appendChild(g); }

/* 🍼 Chi è il cucciolo? (o 🐄 Chi è la mamma?): si sceglie tra 2 o 3 carte */
function who(mamma){ hush(); const my=alive; if(qi>=S.n) return finish(()=>who(mamma)); const st=$('stage'); st.innerHTML='';
  const P=pool().length>=2?pool():A_(), a=drawA()||P[0]; let tries=0, done=false;
  const others=shuffle(P.filter(x=>x!==a)).slice(0,S.nopt-1), hint=el('div','hint',''); hint.hidden=true; const box=el('div','opts'+(S.nopt===2?' two':''));
  shuffle([a,...others]).forEach(x=>{ const b=el('button','opt',(mamma?mom(x,64):baby(x,80))+'<span class="nm">'+(mamma?x.m:x.p)+'</span>'); b.onclick=async()=>{ if(done) return; speak(mamma?x.m:x.p);
      if(x===a){ done=true; b.classList.add('right'); if(!tries) score++; await speak(pair2(a)+'!'); await wait(500); if(my!==alive) return; qi++; who(mamma); }
      else { tries++; if(!ko.includes(qi)) ko.push(qi); wiggle(b); hint.hidden=false; hint.textContent=mamma?tx().hMom:tx().hBaby; } };
    box.appendChild(b); });
  const hero=el('div','hero',mamma?baby(a,110):mom(a,110));
  st.append(dotsEl(),el('p','ask',mamma?tx().qMom(a):tx().qBaby(a)),hero,el('div','big',mamma?'<b>'+a.p+'</b>':a.m),box,hint);
  speak(mamma?tx().qMom(a)+' '+a.p:tx().qBaby(a)); }

/* 🃏 Memory: mamma e cucciolo */
function memory(){ hush(); const st=$('stage'); st.innerHTML=''; const r=alive; const P=shuffle(pool().length>=4?pool():A_()).filter((a,i,arr)=>arr.findIndex(z=>z.p===a.p)===i).slice(0,4);
  const cards=shuffle(P.flatMap((a,i)=>[{a,i,k:'m'},{a,i,k:'p'}])); let open=[], found=0, busy=false; const g=el('div','mem');
  cards.forEach(c=>{ const b=el('button','mc','<div class="in"><div class="bk">🐾</div><div class="fr">'+(c.k==='m'?mom(c.a,40):baby(c.a,56))+'<span class="nm">'+(c.k==='m'?c.a.m:c.a.p)+'</span></div></div>'); c.el=b;
    b.onclick=async()=>{ if(busy||r!==alive||b.classList.contains('open')) return; b.classList.add('open'); open.push(c); speak(c.k==='m'?c.a.m:c.a.p); if(open.length<2) return; busy=true; const [x,y]=open; open=[];
      if(x.i===y.i&&x.k!==y.k){ await wait(300); x.el.classList.add('done'); y.el.classList.add('done'); found++; await speak(pair2(x.a)+'!');
        if(found===4){ st.innerHTML=''; st.append(el('div','star','⭐'),el('p','ask',tx().memDone)); const bb=el('button','btn main','🔄 Ancora'); bb.onclick=memory; st.appendChild(bb); } }
      else { await wait(1000); x.el.classList.remove('open'); y.el.classList.remove('open'); } busy=false; };
    g.appendChild(b); });
  st.append(el('p','ask',tx().mem),g); }

/* ✍️ Come si chiama? Le lettere del nome del cucciolo, da mettere in ordine */
function spell(){ hush(); const my=alive; if(qi>=S.n) return finish(spell); const st=$('stage'); st.innerHTML=''; const a=drawA()||A_()[0], w=noArt(a.p).replace('’',''), art=LANG==='en'?'the ':a.p.slice(0,a.p.length-noArt(a.p).length); let pos=0, miss=false;
  const slots=el('div','slots'), cells=w.split('').map(()=>{ const s=el('div','slot'); slots.appendChild(s); return s; }); const mark=()=>cells.forEach((c,i)=>c.classList.toggle('cur',i===pos));
  const tiles=el('div','tiles'); shuffle(w.split('').map((c,i)=>({c,i}))).forEach(t=>{ const b=el('button','tile',t.c); b.onclick=async()=>{ if(t.c===w[pos]){ cells[pos].textContent=t.c; cells[pos].classList.add('ok'); b.disabled=true; pos++; mark();
        if(pos>=w.length){ if(!miss) score++; await speak(pair2(a)+'!'); await wait(500); if(my!==alive) return; qi++; spell(); } }
      else { wiggle(b); if(!miss){ miss=true; if(!ko.includes(qi)) ko.push(qi); } speak(w); } }; tiles.appendChild(b); });
  const lb=el('button','btn',tx().listen); lb.onclick=()=>speak(a.p);
  st.append(dotsEl(),el('p','ask',tx().name),el('div','hero',pairHTML(a,90)),el('div','big',(LANG==='en'?'the ':'')+a.m+and()+art+'…'),slots,tiles,lb); mark(); speak(tx().name+' '+(LANG==='en'?'the ':'')+a.m); }

/* 🦋 Come cresce? Si toccano le fasi nell'ordine giusto */
let gi=0;
function grow(){ hush(); const st=$('stage'); st.innerHTML=''; const k=gi%3, gd=D().GROW[k], G={name:gd[0],steps:gd[1].map((t,i)=>[GROW_PIC[k][i],t])}; let pos=0;
  const row=el('div','arrowrow'); row.appendChild(el('span','sub',tx().growTip));
  const box=el('div','steps'); shuffle(G.steps.map((s,i)=>({s,i}))).forEach(o=>{ const b=el('button','st',pic(o.s[0],54)+'<span class="nm">'+o.s[1]+'</span>'); b.onclick=async()=>{ if(b.classList.contains('done')) return;
      if(o.i===pos){ if(!pos) row.innerHTML=''; else row.appendChild(el('span','big','→')); b.classList.add('done'); const c=el('div','st done',pic(o.s[0],44)+'<span class="nm">'+o.s[1]+'</span>'); row.appendChild(c); speak(o.s[1]); pos++;
        if(pos>=G.steps.length){ await wait(500); await speak(tx().growDone(G.name)+G.steps.map(s=>s[1]).join(', ')); const nx=el('button','btn main',tx().next); nx.onclick=()=>{ gi++; grow(); }; st.appendChild(nx); } }
      else { wiggle(b); speak(tx().notYet); } }; box.appendChild(b); });
  st.append(el('p','ask',tx().grow(G.name)),row,box); speak(tx().grow(G.name)); }

/* 💡 I trucchi */
function tricks(){ hush(); const st=$('stage'); st.innerHTML=''; st.appendChild(el('p','ask',tx().tabs[6]));
  tx().tr.forEach(([h,p])=>{ const t=el('button','trick','<b>'+h+'</b><p class="sub" style="margin-top:6px;color:var(--text)">'+p+'</p>'); t.onclick=()=>speak(h.replace(/[^\p{L}\s,.-]/gu,'')+'. '+p); st.appendChild(t); }); }

/* ── impostazioni ── */
function chips(){ const lv=$('lvset'); lv.innerHTML=''; LV.forEach(l=>{ const c=el('button','chip',l.name); c.setAttribute('aria-pressed',String(S.open.includes(l.id)));
    c.onclick=()=>{ S.open=S.open.includes(l.id)?(S.open.length>1?S.open.filter(x=>x!==l.id):S.open):[...S.open,l.id].sort((a,b)=>a-b); keepS('cuccioli_impostazioni',S); chips(); if(opts.mode!=='parent') start(); }; lv.appendChild(c); });
  root.querySelectorAll('[data-k="panel"] .chips[data-key]').forEach(box=>{ const k=box.dataset.key; box.innerHTML='';
    OPT[k].forEach(([v,l])=>{ const c=el('button','chip',l); c.setAttribute('aria-pressed',String(S[k]===v)); c.onclick=()=>{ S[k]=v; keepS('cuccioli_impostazioni',S); chips(); if(opts.mode!=='parent') start(); }; box.appendChild(c); }); }); }
if(opts.mode==='parent'){ $('panel').hidden=false; $('langs').hidden=true; $('levels').hidden=true; $('tabs').hidden=true; $('stage').hidden=true; chips(); }
else { if(opts.allowSettings){ $('panel').hidden=false; chips(); } start(); }
  return () => { try { hush() } catch (_) {} root.innerHTML = '' }
}
