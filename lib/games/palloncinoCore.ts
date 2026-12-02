// @ts-nocheck
/*
 * 🎈 I palloncini delle doppie (dentro «Le doppie»): la voce dice una parola, il bambino scoppia il palloncino giusto;
 * se sbaglia, solo «Riprova». Una doppia per giro o tutte mescolate; tre livelli. Per figlio: palloncini_impostazioni, palloncini_livello.
 */
export interface PallonciniOptions { mode?: 'child' | 'parent'; allowSettings?: boolean; onWin?: () => void; accent?: string }
export const PALLONCINI_CSS = ".smpd{--ground:#EDF0FB;--card:#FFFFFF;--text:#1F2147;--soft:#545B88;--line:#D6DBF2;--done:#2A7A4F;--done-bg:#E6F6EE;--blue:#5468D8;--radius:22px;\n  box-sizing:border-box}\n\n.smpd *{box-sizing:border-box}\n.smpd{margin:0;background:var(--ground);color:var(--text);font-family:ui-rounded,\"SF Pro Rounded\",system-ui,-apple-system,\"Segoe UI\",sans-serif;-webkit-tap-highlight-color:transparent;user-select:none}\n.smpd button{font-family:inherit;color:inherit;cursor:pointer;touch-action:manipulation}\n.smpd button:focus-visible{outline:4px solid #FFC93C;outline-offset:3px}\n.smpd [hidden]{display:none!important}\n.smpd .app{max-width:520px;margin:0 auto;padding:10px 14px 12px;display:flex;flex-direction:column;gap:10px;height:100dvh;height:calc(100dvh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px))}\n.smpd .app>*{flex:none}\n.smpd .title{background:var(--card);border-radius:var(--radius);padding:8px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px}\n.smpd .title .l{display:flex;align-items:center;gap:10px}\n.smpd .title .em{font-size:28px}\n.smpd .title h1{margin:0;font-size:18px;font-weight:900}\n.smpd .title p{margin:0;font-size:13px;font-weight:700;color:var(--soft)}\n.smpd .gear{flex:none;width:46px;height:46px;border-radius:14px;border:2px solid var(--line);background:var(--ground);font-size:20px}\n.smpd .hud{background:var(--card);border-radius:var(--radius);padding:10px 14px;display:flex;align-items:center;gap:12px}\n.smpd .hud .t{flex:1;font-size:16px;font-weight:900;line-height:1.3}\n.smpd .hud .t small{display:block;font-size:13px;color:var(--soft)}\n.smpd .listen{flex:none;min-height:56px;padding:0 16px;border-radius:16px;border:none;background:var(--blue);color:#fff;font-size:18px;font-weight:900;box-shadow:0 4px 0 #3B4CB8}\n.smpd .score{flex:none;font-size:14px;font-weight:900;color:var(--done);text-align:center}\n.smpd /* il cielo e i palloncini */\n.sky{position:relative;flex:1 1 auto!important;min-height:240px;border-radius:24px;background:linear-gradient(#A5D8FF,#E7F5FF);overflow:hidden}\n.smpd .cloud{position:absolute;font-size:46px;opacity:.85;pointer-events:none}\n.smpd .bal{position:absolute;width:118px;margin-left:-59px;display:flex;flex-direction:column;align-items:center;border:none;background:none;padding:0}\n.smpd .bal .b{width:118px;height:136px;border-radius:50% 50% 48% 48%/54% 54% 46% 46%;background:var(--c);display:flex;align-items:center;justify-content:center;box-shadow:inset -12px -14px 0 rgba(0,0,0,.12),inset 10px 10px 0 rgba(255,255,255,.25)}\n.smpd .bal .w{font-size:26px;font-weight:900;color:#fff;text-shadow:0 2px 3px rgba(0,0,0,.35);letter-spacing:.5px}\n.smpd .up .bal .w{text-transform:uppercase}\n.smpd .bal .w em{font-style:normal;color:#FFE066;text-decoration:underline;text-decoration-thickness:3px}\n.smpd .bal .k{width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-bottom:10px solid var(--c);transform:rotate(180deg)}\n.smpd .bal .s{width:2px;height:60px;background:#868E96}\n.smpd .bal.shake{animation:shake .45s}\n.smpd .boom{position:absolute;font-size:60px;pointer-events:none;animation:boom .5s forwards}\n.smpd .pop{position:absolute;left:50%;top:22%;transform:translateX(-50%);font-size:26px;font-weight:900;color:#1F2147;background:#fff;border-radius:16px;padding:4px 14px;pointer-events:none;white-space:nowrap;animation:up 1.3s forwards}\n.smpd .hint{background:#FFF6D6;color:#5A4300;border-radius:16px;padding:8px 12px;font-size:16px;font-weight:800;line-height:1.4}\n.smpd .btn{min-height:54px;padding:0 18px;border-radius:16px;border:2px solid var(--line);background:var(--card);font-size:17px;font-weight:800}\n.smpd .btn.main{background:var(--done);border-color:var(--done);color:#fff}\n.smpd .end{flex:1 1 auto!important;justify-content:center;background:var(--card);border-radius:var(--radius);padding:24px;display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center}\n.smpd .end .star{font-size:64px}\n.smpd .sub{font-size:14px;font-weight:700;color:var(--soft)}\n.smpd .panel{overflow:auto;max-height:70dvh;background:var(--card);border-radius:var(--radius);padding:16px;display:flex;flex-direction:column;gap:14px}\n.smpd .set{display:flex;flex-direction:column;gap:8px}\n.smpd .set>span{font-size:15px;font-weight:700;color:var(--soft)}\n.smpd .chips{display:flex;gap:8px;flex-wrap:wrap}\n.smpd .chip{min-height:44px;padding:0 12px;border-radius:12px;border:2px solid var(--line);background:var(--ground);font-size:15px;font-weight:800}\n.smpd .chip[aria-pressed=\"true\"]{background:var(--done);border-color:var(--done);color:#fff}\n@keyframes shake{0%,100%{transform:translateX(0) rotate(0)}25%{transform:translateX(-10px) rotate(-6deg)}75%{transform:translateX(10px) rotate(6deg)}}\n@keyframes boom{0%{transform:scale(.6);opacity:1}100%{transform:scale(1.6);opacity:0}}\n@keyframes up{to{transform:translate(-50%,-50px);opacity:0}}\n@media (prefers-reduced-motion:reduce){.smpd *{animation:none!important}}"
export function mountPalloncini(root: HTMLElement, opts: PallonciniOptions = {}): () => void {
  root.innerHTML = "<section class=\"panel\" data-k=\"panel\" hidden>\n    <div class=\"set\"><span>🔤 Le doppie da allenare (un suono per giro, a turno)</span><div class=\"chips\" data-k=\"sset\"></div></div>\n    <div class=\"set\"><span>🔀 Le doppie scelte: una per giro, o tutte mescolate nello stesso giro</span><div class=\"chips\" data-key=\"mix\"></div></div>\n    <div class=\"set\"><span>🎨 Colorare le lettere doppie</span><div class=\"chips\" data-key=\"color\"></div></div>\n    <div class=\"set\"><span>🐢 La velocità dei palloncini</span><div class=\"chips\" data-key=\"speed\"></div></div>\n    <div class=\"set\"><span>🎯 Quante parole per giro</span><div class=\"chips\" data-key=\"goal\"></div></div>\n    <div class=\"set\"><span>🌟 Si sale di livello quando il giro finisce con…</span><div class=\"chips\" data-key=\"tol\"></div></div>\n    <div class=\"set\"><span>🔠 Le lettere</span><div class=\"chips\" data-key=\"caps\"></div></div>\n    \n  </section>\n  <div class=\"hud\" data-k=\"hud\"></div>\n  <div class=\"sky\" data-k=\"sky\"></div>\n  <div class=\"hint\" data-k=\"hint\" hidden></div>\n  <div class=\"end\" data-k=\"end\" hidden></div>"
const __win = opts.onWin

/* le coppie di parole che cambiano solo per la doppia (tutte e due esistono) */
const PAIRS={
 L:[['pala','palla'],['cola','colla'],['mole','molle'],['bela','bella']],
 T:[['note','notte'],['fato','fatto'],['tuta','tutta'],['rete','rette']],
 N:[['pena','penna'],['nono','nonno'],['sono','sonno'],['cane','canne']],
 R:[['caro','carro'],['cori','corri'],['sera','serra'],['tori','torri']],
 S:[['casa','cassa'],['rosa','rossa'],['base','basse']],
 P:[['copia','coppia'],['papa','pappa']],
 M:[['camino','cammino'],['fumo','fummo']],
 C:[['eco','ecco']],
};
const COLORS=['#E03131','#1C7ED6','#2F9E44','#F08C00','#7048E8','#C2255C'];
const store=(k,d)=>{ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } };
const keepS=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };
let S=Object.assign({sounds:['L','T'],mix:false,color:true,speed:'lento',goal:6,tol:1,caps:false},store('palloncini_impostazioni',{}));
const OPT={mix:[[false,'🔁 Una per giro, a turno'],[true,'🔀 Tutte mescolate']],color:[[true,'Sì'],[false,'No']],speed:[['lento','🐢 Lenta'],['normale','🐇 Normale']],goal:[[4,'4'],[6,'6'],[8,'8']],tol:[[0,'Nessun errore'],[1,'Al massimo 1'],[2,'Al massimo 2']],caps:[[false,'minuscole'],[true,'MAIUSCOLE']]};
let LV=store('palloncini_livello',1);
const $=id=>root.querySelector('[data-k="'+id+'"]');
const el=(t,c,h)=>{const e=document.createElement(t); if(c) e.className=c; if(h!==undefined) e.innerHTML=h; return e;};
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const keep=[];
function speak(t,slow){ if(!('speechSynthesis' in window)) return; try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(t); u.lang='it-IT'; u.rate=slow?.7:.9; const v=speechSynthesis.getVoices().find(v=>v.lang.startsWith('it')); if(v) u.voice=v; keep.push(u); if(keep.length>20) keep.shift(); setTimeout(()=>speechSynthesis.speak(u),40); }catch(e){} }
/* la parola, con le due lettere uguali colorate (se il genitore lo vuole) */
const wordHTML=w=>S.color?w.replace(/([bcdfglmnprstvz])\1/,'<em>$1$1</em>'):w;
let sound='L', target='', pair=null, bals=[], done=0, wrong=0, running=false, alive=0, last=0, roundIdx=0;
/* il livello decide quanti palloncini e quanto veloci: 1 = la coppia, lenti; 2 = la coppia e un'altra parola; 3 = tre parole, più veloci */
const nBal=()=>LV<=1?2:3, rise=()=>(S.speed==='lento'?55:80)+(LV>=3?20:0);
function hud(){ $('hud').innerHTML=''; const L=chosen(), what=S.mix&&L.length>1?L.slice(0,-1).join(', ')+' e '+L[L.length-1]:sound;
  const t=el('div','t','Livello '+LV+' · le doppie con '+(S.mix&&L.length>1?'<b>'+what+'</b>, mescolate':'la <b>'+sound+'</b>')+'<small>Ascolta e scoppia la parola giusta</small>');
  const l=el('button','listen','🔊'); l.setAttribute('aria-label','Ascolta di nuovo'); l.onclick=()=>speak(target,true);
  $('hud').append(t,l,el('div','score','🎈 '+done+'<br>di '+S.goal)); }
const chosen=()=>S.sounds.filter(k=>PAIRS[k]&&PAIRS[k].length);
function ask(){ if(S.mix){ const L=chosen(); sound=L[rnd(L.length)]; } const P=PAIRS[sound]; pair=P[rnd(P.length)]; target=pair[rnd(2)];
  let words=[...pair]; if(nBal()===3){ const pool=S.mix?chosen().flatMap(k=>PAIRS[k]):P; const others=pool.filter(p=>p!==pair); const o=others.length?others[rnd(others.length)]:pair; words.push(o[rnd(2)]); }
  launch(shuffle(words)); speak(target); hud(); $('hint').hidden=true; }
function launch(words){ bals.forEach(b=>b.e.remove()); bals=[]; const sky=$('sky'), W=sky.clientWidth, H=sky.clientHeight;
  const cols=shuffle(COLORS); words.forEach((w,i)=>{ const c=cols[i%cols.length], e=el('button','bal','<div class="b"><span class="w">'+wordHTML(w)+'</span></div><div class="k"></div><div class="s"></div>'); e.style.setProperty('--c',c);
    const x=(i+1)*W/(words.length+1); e.style.left=x+'px'; const b={w,e,y:H-170+(i%2)*60,x,ph:rnd(100)}; e.style.top=b.y+'px'; e.onclick=()=>tap(b); sky.appendChild(e); bals.push(b); }); }
function loop(ts){ if(!running||!root.isConnected){ running=false; return; } const my=alive; const dt=Math.min(.05,(ts-(last||ts))/1000); last=ts; const H=$('sky').clientHeight;
  bals.forEach(b=>{ b.y-=rise()*dt; b.e.style.top=b.y+'px'; b.e.style.marginLeft=(-59+Math.sin((ts/700)+b.ph)*8)+'px'; });
  // se tutti volano via senza risposta, ripartono dal basso (e la voce ripete la parola)
  if(bals.length&&bals.every(b=>b.y<-210)){ bals.forEach((b,i)=>{ b.y=H-170+(i%2)*60; }); speak(target); }
  if(my===alive) requestAnimationFrame(loop); }
function pop(t){ const p=el('div','pop',t); $('sky').appendChild(p); setTimeout(()=>p.remove(),1300); }
function tap(b){ if(!running) return;
  if(b.w===target){ const boom=el('div','boom','💥'); boom.style.left=(b.x-30)+'px'; boom.style.top=(b.y+20)+'px'; $('sky').appendChild(boom); setTimeout(()=>boom.remove(),500); b.e.remove(); bals=bals.filter(x=>x!==b);
    done++; pop('Bravo! '+target+'!'); speak('Bravo! '+target+'!'); hud(); bals.forEach(x=>x.e.style.opacity='.35');
    if(done>=S.goal){ setTimeout(finish,900); return; } setTimeout(()=>{ if(running) ask(); },1300); }
  else { wrong++; b.e.classList.remove('shake'); void b.e.offsetWidth; b.e.classList.add('shake'); pop('Riprova!'); speak('Riprova! '+target,true);   // solo «Riprova», e la parola ripetuta piano
    const h=$('hint'); h.hidden=false; h.innerHTML='👂 Ascolta bene: <b>'+target.replace(/([bcdfglmnprstvz])\1/,'<u>$1$1</u>')+'</b>'+(/([bcdfglmnprstvz])\1/.test(target)?' ha la doppia: si sente più forte.':' ha una lettera sola.'); } }
function finish(){ __win&&__win(); running=false; alive++; bals.forEach(b=>b.e.remove()); bals=[]; $('hint').hidden=true; const e=$('end'); e.hidden=false; e.innerHTML=''; $('sky').hidden=true;
  const ok=wrong<=S.tol; if(ok){ LV=Math.min(3,LV+1); keepS('palloncini_livello',LV); }
  e.append(el('div','star',ok?'🌟':'⭐'),el('b','',ok?'Bravissimo! Hai scoppiato tutti i palloncini giusti!':'Bravo! Facciamo ancora un giro.'),el('span','sub',ok?(LV>=3?'Sei al livello 3, il più alto!':'Livello '+LV+': ora i palloncini sono '+nBal()+'!'):(S.mix?'Ancora un giro con le stesse doppie.':'Ancora un giro con le doppie della '+sound+'.')));
  const b=el('button','btn main',ok?'➡️ Avanti':'🔄 Ancora'); b.onclick=()=>start(!ok); e.appendChild(b); speak(ok?'Bravissimo!':'Bravo! Facciamo ancora un giro.'); }
/* un giro: un suono solo (a turno tra quelli scelti), oppure lo stesso se il giro va rifatto */
function start(same){ $('end').hidden=true; $('sky').hidden=false; done=0; wrong=0;
  const list=S.sounds.filter(k=>PAIRS[k]&&PAIRS[k].length); if(!same){ sound=list[roundIdx%list.length]; roundIdx++; }
  root.classList.toggle('up',S.caps);
  running=true; alive++; last=0; requestAnimationFrame(loop); setTimeout(()=>{ if(running) ask(); },300); }

/* ── impostazioni ── */
function chips(){ const ss=$('sset'); ss.innerHTML=''; Object.keys(PAIRS).filter(k=>PAIRS[k].length).forEach(k=>{ const c=el('button','chip',k+k+' <small>('+PAIRS[k].map(p=>p[1]).slice(0,2).join(', ')+')</small>'); c.setAttribute('aria-pressed',String(S.sounds.includes(k)));
    c.onclick=()=>{ S.sounds=S.sounds.includes(k)?(S.sounds.length>1?S.sounds.filter(x=>x!==k):S.sounds):[...S.sounds,k]; keepS('palloncini_impostazioni',S); chips(); }; ss.appendChild(c); });
  root.querySelectorAll('[data-k="panel"] .chips[data-key]').forEach(box=>{ const k=box.dataset.key; box.innerHTML='';
    OPT[k].forEach(([v,l])=>{ const c=el('button','chip',l); c.setAttribute('aria-pressed',String(S[k]===v)); c.onclick=()=>{ S[k]=v; keepS('palloncini_impostazioni',S); chips(); }; box.appendChild(c); }); }); }
if($('gear')) $('gear').onclick=()=>{ const p=$('panel'); p.hidden=!p.hidden; if(!p.hidden){ running=false; alive++; chips(); } else start(true); };
if(opts.mode==='parent'){ $('panel').hidden=false; $('hud').hidden=true; $('sky').hidden=true; chips(); }
else { if(opts.allowSettings){ $('panel').hidden=false; chips(); } start(); }
  return () => { try { hush() } catch (_) {} root.innerHTML = '' }
}
