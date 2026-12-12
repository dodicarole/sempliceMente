// @ts-nocheck
/*
 * 🐸 Tedo mangione · Gli amici (dentro «Gli amici del 10»): Tedo ha un numero sulla pancia e mangia solo il suo amico;
 * se sbaglia, solo «Riprova». Lo stesso numero per tutto il giro; se il giro va bene la coppia è imparata e si sale di livello.
 * Per figlio: tedo_amici_impostazioni, tedo_amici_coppie.
 */
export interface TedoAmiciOptions { mode?: 'child' | 'parent'; allowSettings?: boolean; onWin?: () => void; accent?: string; lang?: 'it' | 'fr' }
export const TEDOAMICI_CSS = ".smta{--ground:#EDF0FB;--card:#FFFFFF;--text:#1F2147;--soft:#545B88;--line:#D6DBF2;--done:#2A7A4F;--done-bg:#E6F6EE;--blue:#5468D8;--frog:#40C057;--radius:22px;\n  box-sizing:border-box}\n\n.smta *{box-sizing:border-box}\n.smta{margin:0;background:var(--ground);color:var(--text);font-family:ui-rounded,\"SF Pro Rounded\",system-ui,-apple-system,\"Segoe UI\",sans-serif;-webkit-tap-highlight-color:transparent;user-select:none}\n.smta button{font-family:inherit;color:inherit;cursor:pointer;touch-action:manipulation}\n.smta button:focus-visible{outline:4px solid #FFC93C;outline-offset:3px}\n.smta [hidden]{display:none!important}\n.smta .app{max-width:520px;margin:0 auto;padding:10px 14px 12px;display:flex;flex-direction:column;gap:10px;height:100dvh;height:calc(100dvh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px))}\n.smta .app>*{flex:none}\n.smta .title{background:var(--card);border-radius:var(--radius);padding:8px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px}\n.smta .title .l{display:flex;align-items:center;gap:12px}\n.smta .title .em{font-size:28px}\n.smta .title h1{margin:0;font-size:18px;font-weight:900}\n.smta .title p{margin:0;font-size:13px;font-weight:700;color:var(--soft)}\n.smta .gear{flex:none;width:48px;height:48px;border-radius:14px;border:2px solid var(--line);background:var(--ground);font-size:21px}\n.smta /* la pancia di Tedo,.smta in alto: il suo numero e la cornice */\n.hud{background:var(--card);border-radius:var(--radius);padding:12px 14px;display:flex;align-items:center;gap:14px}\n.smta .belly{flex:none;width:76px;height:76px;border-radius:50%;background:var(--frog);display:flex;align-items:center;justify-content:center;box-shadow:inset 0 -8px 0 #2F9E44}\n.smta .belly span{width:52px;height:52px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:900;color:#2F9E44}\n.smta .hud .t{flex:1;display:flex;flex-direction:column;gap:6px}\n.smta .hud b{font-size:18px;line-height:1.25}\n.smta .frame{display:flex;flex-wrap:wrap;gap:4px;max-width:180px}\n.smta .cell{width:28px;height:28px;border-radius:7px;border:2px solid var(--line);background:var(--card);transition:background .3s}\n.smta .cell.on{background:#1C7ED6;border-color:#1C7ED6}\n.smta .cell.fill{background:#FFD43B;border-color:#F0C93C}\n.smta .score{flex:none;font-size:15px;font-weight:900;color:var(--done);text-align:center}\n.smta /* la strada: tre corsie */\n.road{position:relative;flex:1 1 auto!important;min-height:240px;border-radius:24px;background:#868E96;overflow:hidden;display:grid;grid-template-columns:repeat(3,1fr);touch-action:none}\n.smta .lane{position:relative;border-right:4px dashed rgba(255,255,255,.55)}\n.smta .lane:nth-child(3){border-right:none}\n.smta .lane button{position:absolute;inset:0;width:100%;border:none;background:transparent}\n.smta .item{position:absolute;left:50%;width:70px;height:70px;margin-left:-35px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:900;color:var(--text);box-shadow:0 5px 0 rgba(0,0,0,.25);pointer-events:none}\n.smta .tedo{position:absolute;bottom:14px;width:33.33%;display:flex;justify-content:center;transition:left .18s ease-out;pointer-events:none}\n.smta .tedo svg{width:96px;height:auto;overflow:visible}\n.smta .tedo.shake{animation:shake .45s}\n.smta .tedo.yum svg{animation:yum .45s}\n.smta .pop{position:absolute;left:50%;top:30%;transform:translateX(-50%);font-size:26px;font-weight:900;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.4);pointer-events:none;white-space:nowrap;animation:up 1.2s forwards}\n.smta .arrows{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n.smta .arr{min-height:58px;border-radius:18px;border:2px solid var(--line);background:var(--card);font-size:32px;font-weight:900;box-shadow:0 4px 0 var(--line)}\n.smta .btn{min-height:54px;padding:0 18px;border-radius:16px;border:2px solid var(--line);background:var(--card);font-size:17px;font-weight:800}\n.smta .btn.main{background:var(--done);border-color:var(--done);color:#fff}\n.smta .end{flex:1 1 auto!important;justify-content:center;background:var(--card);border-radius:var(--radius);padding:24px;display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center}\n.smta .end .star{font-size:64px}\n.smta .panel{overflow:auto;max-height:70dvh;background:var(--card);border-radius:var(--radius);padding:16px;display:flex;flex-direction:column;gap:14px}\n.smta .set{display:flex;flex-direction:column;gap:8px}\n.smta .set>span{font-size:15px;font-weight:700;color:var(--soft)}\n.smta .chips{display:flex;gap:8px;flex-wrap:wrap}\n.smta .chip{min-height:44px;padding:0 12px;border-radius:12px;border:2px solid var(--line);background:var(--ground);font-size:15px;font-weight:800}\n.smta .chip[aria-pressed=\"true\"]{background:var(--done);border-color:var(--done);color:#fff}\n@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-10px)}75%{transform:translateX(10px)}}\n@keyframes yum{0%{transform:scale(1)}50%{transform:scale(1.18)}100%{transform:scale(1)}}\n@keyframes up{to{transform:translate(-50%,-60px);opacity:0}}\n@media (prefers-reduced-motion:reduce){.smta *{animation:none!important;transition:none!important}}"
export function mountTedoAmici(root: HTMLElement, opts: TedoAmiciOptions = {}): () => void {
  const FR = opts.lang === 'fr', L = (it, fr) => (FR ? fr : it)
  root.innerHTML = "<section class=\"panel\" data-k=\"panel\" hidden>" +
    "<div class=\"set\"><span>" + L('🤝 Gli amici di quale numero (uno o più)', '🤝 Les amis de quel nombre (un ou plusieurs)') + "</span><div class=\"chips\" data-k=\"tset\"></div></div>" +
    "<div class=\"set\"><span>" + L('🧩 L’aiuto in alto (togliendolo, la strada è più grande)', '🧩 L’aide en haut (sans elle, la route est plus grande)') + "</span><div class=\"chips\" data-key=\"aid\"></div></div>" +
    "<div class=\"set\"><span>" + L('🐢 La velocità della strada', '🐢 La vitesse de la route') + "</span><div class=\"chips\" data-key=\"speed\"></div></div>" +
    "<div class=\"set\"><span>" + L('🎯 Quanti amici da mangiare per finire il giro', '🎯 Combien d’amis à manger pour finir le tour') + "</span><div class=\"chips\" data-key=\"goal\"></div></div>" +
    "<div class=\"set\"><span>" + L('🌟 Si passa a un numero nuovo quando il giro finisce con…', '🌟 On passe à un nouveau nombre quand le tour finit avec…') + "</span><div class=\"chips\" data-key=\"tol\"></div></div>" +
    "<div class=\"set\"><span>" + L('🏅 Le coppie imparate', '🏅 Les paires apprises') + "</span><div data-k=\"learned\" class=\"sub\" style=\"font-size:15px;font-weight:800\"></div><button class=\"chip\" data-k=\"reset\" style=\"align-self:flex-start\">" + L('🔄 Ricomincia da capo', '🔄 Recommencer depuis le début') + "</button></div>" +
    "</section><div class=\"hud\" data-k=\"hud\"></div>" +
    "<div class=\"road\" data-k=\"road\">" + [1, 2, 3].map(n => "<div class=\"lane\"><button aria-label=\"" + L('corsia ', 'voie ') + n + "\"></button></div>").join('') + "</div>" +
    "<div class=\"arrows\"><button class=\"arr\" data-k=\"left\" aria-label=\"" + L('sinistra', 'gauche') + "\">⬅️</button><button class=\"arr\" data-k=\"right\" aria-label=\"" + L('destra', 'droite') + "\">➡️</button></div>" +
    "<div class=\"end\" data-k=\"end\" hidden></div>"
const __win = opts.onWin

const store=(k,d)=>{ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } };
const keepS=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };
let S=Object.assign({targets:[10],aid:'tutto',speed:'lento',goal:8,tol:1},store('tedo_amici_impostazioni',{}));
const OPT={tol:[[0,L('Nessun errore','Aucune erreur')],[1,L('Al massimo 1','1 au maximum')],[2,L('Al massimo 2','2 au maximum')]],aid:[['tutto',L('🧩 Numero e cornice','🧩 Nombre et cadre')],['numero',L('🔢 Solo il numero','🔢 Seulement le nombre')],['no',L('🙈 Niente','🙈 Rien')]],speed:[['lento',L('🐢 Lenta','🐢 Lente')],['normale',L('🐇 Normale','🐇 Normale')]],goal:[[5,'5'],[8,'8'],[10,'10']]};
const $=id=>root.querySelector('[data-k="'+id+'"]');
const el=(t,c,h)=>{const e=document.createElement(t); if(c) e.className=c; if(h!==undefined) e.innerHTML=h; return e;};
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const keep=[];
function speak(t){ if(!('speechSynthesis' in window)) return; try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(t); u.lang=FR?'fr-FR':'it-IT'; u.rate=.95; const v=speechSynthesis.getVoices().find(v=>v.lang.startsWith(FR?'fr':'it')); if(v) u.voice=v; keep.push(u); if(keep.length>20) keep.shift(); setTimeout(()=>speechSynthesis.speak(u),40); }catch(e){} }
/* Tedo, disegnato: un ranocchio verde con il suo numero sulla pancia */
const TEDO=n=>'<svg viewBox="0 0 120 110"><ellipse cx="60" cy="70" rx="50" ry="38" fill="#40C057"/><circle cx="34" cy="28" r="18" fill="#40C057"/><circle cx="86" cy="28" r="18" fill="#40C057"/><circle cx="34" cy="28" r="11" fill="#fff"/><circle cx="86" cy="28" r="11" fill="#fff"/><circle cx="36" cy="30" r="6" fill="#1F2147"/><circle cx="88" cy="30" r="6" fill="#1F2147"/><path d="M38 52 Q60 66 82 52" stroke="#1F2147" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="60" cy="80" r="22" fill="#fff"/><text x="60" y="81" text-anchor="middle" dominant-baseline="central" font-size="26" font-weight="900" fill="#2F9E44" font-family="system-ui">'+n+'</text></svg>';
let LEARN=store('tedo_amici_coppie',{}), level=1;
const learned=t=>LEARN[t]||[];
const pairKey=(t,x)=>Math.min(x,t-x);
let T=10, a=3, lane=1, items=[], eaten=0, running=false, last=0, spawnT=0, alive=0, wrongCount=0;
const tedo=el('div','tedo'); $('road').appendChild(tedo);
function placeTedo(){ tedo.style.left=(lane*33.33)+'%'; }
/* il numero sulla pancia: si sceglie all'inizio del giro e resta lo stesso fino alla fine (più facile da capire) */
function newNumber(){ T=S.targets[rnd(S.targets.length)];
  // prima le coppie non ancora imparate; quando sono tutte imparate, di nuovo tutte (per ripassare)
  const all=[]; for(let x=(T>2?1:0);x<=(T>2?T-1:T);x++) all.push(x);
  let pool=all.filter(x=>!learned(T).includes(pairKey(T,x))&&x!==a); if(!pool.length) pool=all.filter(x=>x!==a); if(!pool.length) pool=all;
  a=pool[rnd(pool.length)]; hud(); tedo.innerHTML=TEDO(a); speak(L('Tedo ha '+a+'. Cerca il suo amico per fare '+T+'!','Tedo a '+a+'. Cherche son ami pour faire '+T+' !')); }
function hud(filled){ const h=$('hud'); h.innerHTML=''; h.hidden=S.aid==='no'; if(S.aid==='no') return;
  h.appendChild(el('div','belly','<span>'+a+'</span>'));
  const t=el('div','t','<b>'+L('Livello '+level+' · Tedo ha '+a+': cerca l’amico per fare '+T,'Niveau '+level+' · Tedo a '+a+' : cherche l’ami pour faire '+T)+'</b>');
  if(S.aid==='tutto'){ const f=el('div','frame'); f.style.maxWidth=(T<=5?T*32:5*32)+'px'; for(let i=0;i<T;i++) f.appendChild(el('div','cell'+(i<a?' on':(filled?' fill':'')))); t.appendChild(f); }
  h.append(t,el('div','score','⭐ '+eaten+'<br>'+L('di ','sur ')+S.goal)); }
/* i numeri sulla strada: sempre l'amico giusto, e qualche numero vicino (quelli che si sbagliano davvero) */
function spawn(){ const f=T-a, near=shuffle([f-1,f+1,f+2,f-2].filter(x=>x>=0&&x<=T&&x!==f));
  const hasRight=items.some(it=>it.v===f), v=(!hasRight||Math.random()<0.25)?f:near[0];
  const free=[0,1,2].filter(l=>!items.some(it=>it.l===l&&it.y<120)); if(!free.length) return;
  const l=free[rnd(free.length)], e=el('div','item',String(v)); $('road').children[l].appendChild(e); items.push({v,l,y:-80,e}); }
function loop(ts){ if(!running||!root.isConnected){ running=false; return; } const my=alive; const dt=Math.min(0.05,(ts-(last||ts))/1000); last=ts;
  const sp=S.speed==='lento'?70:115; spawnT-=dt; if(spawnT<=0){ spawn(); spawnT=S.speed==='lento'?2.1:1.4; }
  const H=$('road').clientHeight;
  items.forEach(it=>{ it.y+=sp*dt; it.e.style.top=it.y+'px'; });
  // Tedo mangia quello che arriva nella sua corsia
  items.filter(it=>it.l===lane&&it.y>H-150&&it.y<H-60&&!it.gone).forEach(it=>{ it.gone=true; it.e.remove(); eat(it.v); });
  items.filter(it=>it.y>H&&!it.gone).forEach(it=>{ it.gone=true; it.e.remove(); });
  items=items.filter(it=>!it.gone);
  if(my===alive) requestAnimationFrame(loop); }
function pop(t){ const p=el('div','pop',t); $('road').appendChild(p); setTimeout(()=>p.remove(),1200); }
function eat(v){ if(v===T-a){ eaten++; tedo.classList.remove('yum'); void tedo.offsetWidth; tedo.classList.add('yum'); hud(true); const yum=L('Gnam! '+a+' e '+v+' fanno '+T+'!','Miam ! '+a+' et '+v+' font '+T+' !'); pop(yum); speak(yum);
    if(eaten>=S.goal){ setTimeout(finish,900); return; } setTimeout(()=>{ if(running){ hud(false); speak(L('Ancora! Cerca un altro '+v+'!','Encore ! Cherche un autre '+v+' !')); } },1400); }
  else { wrongCount++; tedo.classList.remove('shake'); void tedo.offsetWidth; tedo.classList.add('shake'); pop(L('Riprova!','Réessaie !')); speak(L('Riprova!','Réessaie !')); } }   // solo «Riprova»: nessun «non»
function finish(){ __win&&__win(); running=false; alive++; items.forEach(it=>it.e.remove()); items=[]; const e=$('end'); e.hidden=false; e.innerHTML='';
  const ok=wrongCount<=S.tol, f=T-a;
  if(ok){ const k=pairKey(T,a); LEARN[T]=[...new Set([...learned(T),k])]; keepS('tedo_amici_coppie',LEARN); level++; }
  e.append(el('div','star',ok?'🌟':'⭐'),el('b','',ok?L('Bravissimo! Hai imparato la coppia '+a+' e '+f+'!','Bravo ! Tu as appris la paire '+a+' et '+f+' !'):L('Bravo! Ancora un giro con '+a+' e '+f+', e la impari!','Bravo ! Encore un tour avec '+a+' et '+f+', et tu l’apprends !')));
  e.appendChild(el('span','',ok?L('Livello '+level+': ora Tedo avrà un numero nuovo!','Niveau '+level+' : maintenant Tedo aura un nouveau nombre !'):L('Rifacciamo con lo stesso numero.','On recommence avec le même nombre.')));
  const pairs=learned(T).map(x=>x+L(' e ',' et ')+(T-x)); if(pairs.length) e.appendChild(el('span','sub',L('🏅 Le coppie del '+T+' che sai: ','🏅 Les paires du '+T+' que tu connais : ')+pairs.join(' · ')));
  const b=el('button','btn main',ok?'➡️ '+L('Livello ','Niveau ')+level:L('🔄 Ancora','🔄 Encore')); b.onclick=()=>start(!ok); e.appendChild(b);
  speak(ok?L('Bravissimo! Hai imparato la coppia '+a+' e '+f+'! Passiamo al livello '+level+'!','Bravo ! Tu as appris la paire '+a+' et '+f+' ! On passe au niveau '+level+' !'):L('Bravo! Facciamo ancora un giro con '+a+' e '+f+'.','Bravo ! On refait un tour avec '+a+' et '+f+'.')); }
function move(d){ lane=Math.max(0,Math.min(2,lane+d)); placeTedo(); }
[...$('road').querySelectorAll('.lane button')].forEach((b,i)=>b.onclick=()=>{ lane=i; placeTedo(); });
$('left').onclick=()=>move(-1); $('right').onclick=()=>move(1);
const onKey=e=>{ if(!root.isConnected){ document.removeEventListener('keydown',onKey); return; } if(e.key==='ArrowLeft') move(-1); if(e.key==='ArrowRight') move(1); }; document.addEventListener('keydown',onKey);
function start(same){ $('end').hidden=true; eaten=0; wrongCount=0; items.forEach(it=>it.e.remove()); items=[]; lane=1; placeTedo();
  if(same===true){ hud(); tedo.innerHTML=TEDO(a); speak(L('Tedo ha ancora '+a+'. Cerca il suo amico per fare '+T+'!','Tedo a encore '+a+'. Cherche son ami pour faire '+T+' !')); } else newNumber(); running=true; alive++; last=0; spawnT=1.2; requestAnimationFrame(loop); }

/* ── impostazioni ── */
function chips(){ $('learned').textContent=S.targets.map(t=>learned(t).length?L('Amici del ','Amis du ')+t+': '+learned(t).map(x=>x+L(' e ',' et ')+(t-x)).join(' · '):'').filter(Boolean).join(' — ')||L('Ancora nessuna.','Encore aucune.');
  const ts=$('tset'); ts.innerHTML=''; [2,3,4,5,6,7,8,9,10].forEach(n=>{ const c=el('button','chip',String(n)); c.setAttribute('aria-pressed',String(S.targets.includes(n)));
    c.onclick=()=>{ S.targets=S.targets.includes(n)?(S.targets.length>1?S.targets.filter(x=>x!==n):S.targets):[...S.targets,n].sort((x,y)=>x-y); keepS('tedo_amici_impostazioni',S); chips(); }; ts.appendChild(c); });
  root.querySelectorAll('[data-k="panel"] .chips[data-key]').forEach(box=>{ const k=box.dataset.key; box.innerHTML='';
    OPT[k].forEach(([v,l])=>{ const c=el('button','chip',l); c.setAttribute('aria-pressed',String(S[k]===v)); c.onclick=()=>{ S[k]=v; keepS('tedo_amici_impostazioni',S); chips(); }; box.appendChild(c); }); }); }
if($('gear')) $('gear').onclick=()=>{ const p=$('panel'); p.hidden=!p.hidden; ['hud','road'].forEach(id=>$(id).hidden=!p.hidden&&id==='road'?false:!p.hidden); root.querySelector('.arrows').hidden=!p.hidden; if(!p.hidden){ running=false; alive++; chips(); } else start(); };
$('reset').onclick=()=>{ if(confirm(L('Ricominciare da capo con tutte le coppie?','Recommencer depuis le début avec toutes les paires ?'))){ LEARN={}; keepS('tedo_amici_coppie',LEARN); level=1; chips(); } };
if(opts.mode==='parent'){ $('panel').hidden=false; $('hud').hidden=true; $('road').hidden=true; root.querySelector('.arrows').hidden=true; chips(); }
else { if(opts.allowSettings){ $('panel').hidden=false; chips(); } start(); }
  return () => { try { hush() } catch (_) {} root.innerHTML = '' }
}
