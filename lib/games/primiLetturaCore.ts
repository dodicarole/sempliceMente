// @ts-nocheck
/*
 * 📖 Primi passi di lettura: storie cortissime, una frase completa per pagina, in STAMPATO MAIUSCOLO.
 * Si tocca una parola e la voce la legge; si tocca la figura e legge tutta la frase.
 * Tre gradini scelti dal genitore: frase con le figurine, frase con le sillabe colorate, frase da sola.
 * Alla fine un mini gioco: «Dov'è la parola …?» tra due parole; se sbaglia si dice solo «Riprova».
 * Impostazioni per figlio (primilettura_impostazioni).
 */
export interface PrimiLetturaOptions { mode?: 'child' | 'parent'; allowSettings?: boolean; onWin?: () => void }
export const PRIMILETTURA_CSS = `.smpl{--card:#FFFFFF;--ink:#1F2147;--soft:#545B88;--line:#DCE1F5;--blue:#5468D8;--green:#2F9E44;--s1:#1C6ED6;--s2:#D6336C;color:var(--ink);font-family:ui-rounded,"SF Pro Rounded",system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-tap-highlight-color:transparent}
.smpl *{box-sizing:border-box;min-width:0}
.smpl button{font-family:inherit;color:inherit;cursor:pointer;touch-action:manipulation}
.smpl button:focus-visible{outline:4px solid #FFC93C;outline-offset:3px}
.smpl [hidden]{display:none!important}
.smpl .list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:14px}
.smpl .story{display:flex;align-items:center;gap:14px;text-align:left;background:var(--card);border:2px solid var(--line);border-radius:24px;padding:16px;box-shadow:0 4px 0 var(--line)}
.smpl .story .e{font-size:46px;line-height:1}.smpl .story b{display:block;font-size:21px;font-weight:900}.smpl .story small{color:var(--soft);font-weight:700;font-size:14px}
.smpl .book{background:var(--card);border:2px solid var(--line);border-radius:30px;padding:14px;display:flex;flex-direction:column;gap:12px}
.smpl .bar{display:flex;align-items:center;gap:10px}
.smpl .back{background:none;border:0;color:var(--soft);font-size:16px;font-weight:800;padding:6px 0}
.smpl .dots{display:flex;gap:6px;margin-left:auto}.smpl .dots i{width:12px;height:12px;border-radius:6px;background:var(--line)}.smpl .dots i.on{width:28px;background:var(--blue)}.smpl .dots i.ok{background:var(--green)}
.smpl .scene{position:relative;height:clamp(200px,44vw,300px);border-radius:22px;overflow:hidden;display:flex;align-items:flex-end;justify-content:center;gap:4%;padding-bottom:6%;border:0;width:100%}
.smpl .scene span{position:relative;font-size:clamp(68px,16vw,116px);line-height:1;display:inline-block}
.smpl .scene .sky{position:absolute;font-size:clamp(40px,9vw,62px);top:9%;right:8%}
.smpl .hop{animation:smplhop 1.1s ease-in-out infinite}.smpl .roll{animation:smplroll 2.4s ease-in-out infinite alternate}.smpl .sway{animation:smplsway 2.4s ease-in-out infinite}
@keyframes smplhop{0%,100%{transform:translateY(0)}45%{transform:translateY(-38%)}}
@keyframes smplroll{from{transform:translateX(-30%) rotate(0)}to{transform:translateX(30%) rotate(300deg)}}
@keyframes smplsway{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
@media(prefers-reduced-motion:reduce){.smpl .hop,.smpl .roll,.smpl .sway{animation:none}}
.smpl .words{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 14px;min-height:110px;align-items:flex-end;padding:4px 0}
.smpl .w{display:flex;flex-direction:column;align-items:center;gap:2px;background:none;border:0;padding:4px 6px;border-radius:16px}
.smpl .w .f{font-size:32px;line-height:1;height:36px}
.smpl .w .t{font-weight:900;font-size:clamp(32px,7.5vw,56px);line-height:1.05;letter-spacing:.02em;white-space:nowrap}
.smpl .w.lit{background:#FFF3BF}
.smpl .w .t .a{color:var(--s1)}.smpl .w .t .b{color:var(--s2)}.smpl .w .t .h{color:var(--soft)}
.smpl .nav{display:flex;gap:12px}
.smpl .nav button{flex:1;border:0;border-radius:22px;padding:16px;font-size:22px;font-weight:900;background:var(--blue);color:#fff;box-shadow:0 5px 0 #3B4DB8}
.smpl .nav button.alt{background:var(--card);color:var(--ink);border:2px solid var(--line);box-shadow:0 5px 0 var(--line)}
.smpl .nav button:disabled{opacity:.35}
.smpl .quiz h2{font-size:clamp(24px,5.5vw,32px);font-weight:900;text-align:center;margin:6px 0 2px}
.smpl .qbox{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.smpl .qbox button{background:var(--card);border:3px solid var(--line);border-radius:24px;padding:16px 8px;display:flex;flex-direction:column;align-items:center;gap:6px;box-shadow:0 5px 0 var(--line)}
.smpl .qbox .f{font-size:46px}.smpl .qbox .t{font-size:clamp(28px,7vw,42px);font-weight:900}
.smpl .qbox button.no{animation:smplshake .4s}.smpl .qbox button.yes{border-color:var(--green);background:#EBFBEE}
@keyframes smplshake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
.smpl .msg{text-align:center;font-size:24px;font-weight:900;min-height:36px}
.smpl .party{font-size:72px;line-height:1}.smpl .party span{display:inline-block;animation:smplhop 1s ease-in-out infinite}
.smpl .panel{background:var(--card);border:2px solid var(--line);border-radius:24px;padding:16px}
.smpl .panel h3{margin:0 0 4px;font-size:18px;font-weight:900}.smpl .panel p{margin:0 0 12px;color:var(--soft);font-size:14px;font-weight:700}
.smpl .opt{display:flex;flex-direction:column;gap:8px;margin-bottom:14px}
.smpl .opt button{display:flex;gap:10px;align-items:center;text-align:left;border:2px solid var(--line);background:#F5F7FF;border-radius:16px;padding:10px 12px;font-size:15px;font-weight:800}
.smpl .opt button.on{border-color:var(--blue);background:#E8ECFF}
.smpl .opt button i{font-style:normal;font-size:22px;width:28px;text-align:center}
.smpl .opt button small{display:block;color:var(--soft);font-size:13px;font-weight:700}
.smpl .tg{display:flex;gap:8px;flex-wrap:wrap}
.smpl .tg button{border:2px solid var(--line);background:#F5F7FF;border-radius:999px;padding:8px 14px;font-size:14px;font-weight:800}
.smpl .tg button.on{border-color:var(--blue);background:#E8ECFF}
.smpl .note{font-size:13px;color:var(--soft);margin-top:10px;font-weight:700}`

const LEVELS=[
  {i:'🖼️',t:'Frase con le figurine',d:'Sopra le parole importanti c’è la figura'},
  {i:'🧩',t:'Frase con le sillabe',d:'TE-DO SAL-TA: ogni sillaba di un colore'},
  {i:'📚',t:'Frase da sola',d:'Solo le parole, come in un libro'}];
/* ogni pagina: la scena e una frase completa. Ogni parola: sillabe con il trattino, e dopo | la sua figurina */
const STORIES=[
 {icon:'🐸',title:'Tedo salta',bg:['#BEE3F8','#8CE99A'],pages:[
  {sc:[['🐸','']],sky:'☀️',t:'TE-DO|🐸 È U-NA RA-NA|🐸.'},
  {sc:[['🐸','hop']],sky:'☀️',t:'TE-DO|🐸 SAL-TA|⬆️ IN AL-TO|⬆️.'},
  {sc:[['🐸','hop'],['🪨','']],sky:'☀️',t:'TE-DO|🐸 SAL-TA|⬆️ SUL SAS-SO|🪨.'},
  {sc:[['💦','sway'],['🐸',''],['💦','sway']],sky:'☀️',bg:['#A5D8FF','#74C0FC'],t:'TE-DO|🐸 CA-DE|⬇️ IN AC-QUA|💦.'},
  {sc:[['😄',''],['🐸','hop']],sky:'🌈',t:'TE-DO|🐸 RI-DE|😄 TAN-TO.'}]},
 {icon:'⚽',title:'La palla di Meky',bg:['#BEE3F8','#69DB7C'],pages:[
  {sc:[['👦',''],['⚽','']],sky:'☀️',t:'ME-KY|👦 HA U-NA PAL-LA|⚽.'},
  {sc:[['⚽','sway']],sky:'☀️',t:'LA PAL-LA|⚽ È BEL-LA|✨.'},
  {sc:[['👦',''],['⚽','roll']],sky:'☀️',t:'ME-KY|👦 CAL-CIA|🦶 LA PAL-LA|⚽.'},
  {sc:[['⚽',''],['👧','']],sky:'☀️',t:'ZO-E|👧 PREN-DE|🤲 LA PAL-LA|⚽.'},
  {sc:[['👦','hop'],['⚽',''],['👧','hop']],sky:'🎉',t:'ME-KY|👦 E ZO-E|👧 GIO-CA-NO|🎉.'}]},
 {icon:'🍎',title:'La mela',bg:['#FFF3BF','#FFD8A8'],pages:[
  {sc:[['👩',''],['🍎','']],sky:'',t:'LA MAM-MA|👩 HA U-NA ME-LA|🍎.'},
  {sc:[['🍎','sway']],sky:'',t:'LA ME-LA|🍎 È ROS-SA|🔴.'},
  {sc:[['👦',''],['🍎','sway']],sky:'',t:'ME-KY|👦 MAN-GIA|😋 LA ME-LA|🍎.'},
  {sc:[['😋','hop']],sky:'💛',t:'LA ME-LA|🍎 È BUO-NA|😋.'}]},
 {icon:'🌙',title:'Nanna',bg:['#364FC7','#5C7CFA'],pages:[
  {sc:[['🏠','']],sky:'🌆',t:'O-RA È SE-RA|🌆.'},
  {sc:[['🌙','sway']],sky:'⭐',t:'IN CIE-LO|🌌 C’È LA LU-NA|🌙.'},
  {sc:[['🛏️',''],['👦','']],sky:'🌙',t:'ME-KY|👦 VA|➡️ A LET-TO|🛏️.'},
  {sc:[['😴','sway']],sky:'⭐',t:'ME-KY|👦 DOR-ME|😴 BE-NE.'}]}];
/* dalla frase alle parole: [parola, sillabe, figurina, punteggiatura] */
STORIES.forEach(s=>s.pages.forEach(p=>{ if(p.w) return; p.w=p.t.split(' ').map(tok=>{ const m=tok.match(/^([^|.,!?]+)(?:\|([^.,!?]+))?([.,!?]*)$/); return [m[1].replace(/-/g,''),m[1],m[2]||'',m[3]]; }); }));

const KEY='primilettura_impostazioni';
const readS=()=>{ try{ return JSON.parse(localStorage.getItem(KEY)||'{}')||{}; }catch(e){ return {}; } };
const keepS=v=>{ try{ localStorage.setItem(KEY,JSON.stringify(v)); }catch(e){} };
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function mountPrimiLettura(root: HTMLElement, opts: PrimiLetturaOptions = {}): () => void {
  const __win = opts.onWin
  let S=Object.assign({lev:0,upper:true,figs:true,auto:true}, readS());
  if(!(S.lev>=0&&S.lev<=2)) S.lev=0;
  let st=null, pg=0, quiz=null, alive=true;
  root.innerHTML='<div data-k="app"></div><section class="panel" data-k="panel" hidden><h3>👩 Per il genitore</h3><p>Il gradino e gli aiuti valgono per il figlio scelto.</p><div class="opt" data-k="levels"></div><div class="tg" data-k="toggles"></div><div class="note">Se il bambino sbaglia, l’app dice solo «Riprova».</div></section>';
  const $=k=>root.querySelector('[data-k="'+k+'"]');
  const app=$('app');
  const cs=w=>S.upper?w:w.toLowerCase();
  /* la voce: parole in minuscolo e piano; le sillabe una alla volta */
  const speak=list=>{ try{ const ss=window.speechSynthesis; if(!ss) return; ss.cancel(); (Array.isArray(list)?list:[list]).forEach(t=>{ const u=new SpeechSynthesisUtterance(String(t).toLowerCase()); u.lang='it-IT'; u.rate=.75; const v=ss.getVoices().find(v=>v.lang==='it-IT'); if(v) u.voice=v; ss.speak(u); }); }catch(e){} };
  const syl=w=>w.split('-').map((s,i)=>'<span class="'+(i%2?'b':'a')+'">'+esc(cs(s))+'</span>').join('<span class="h">-</span>');

  function list(){
    st=null; quiz=null;
    app.innerHTML='<div class="list">'+STORIES.map((s,i)=>'<button class="story" data-s="'+i+'"><span class="e">'+s.icon+'</span><span><b>'+esc(cs(s.title.toUpperCase()))+'</b><small>'+s.pages.length+' pagine</small></span></button>').join('')+'</div>';
    app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{ st=STORIES[+b.dataset.s]; pg=0; page(true); });
  }
  function page(talk){
    const p=st.pages[pg], bg=p.bg||st.bg, ws=p.w, fig=S.figs&&S.lev<2;
    const dots=st.pages.map((_,i)=>'<i class="'+(i<pg?'ok':i===pg?'on':'')+'"></i>').join('')+'<i></i>';
    app.innerHTML='<div class="book"><div class="bar"><button class="back" data-a="back">← Le storie</button><div class="dots">'+dots+'</div></div>'+
      '<button class="scene" data-a="scene" aria-label="Leggi la frase" style="background:linear-gradient('+bg[0]+' 76%,'+bg[1]+' 76%)">'+(p.sky?'<span class="sky">'+p.sky+'</span>':'')+
        p.sc.map(([e,a])=>'<span class="'+a+'">'+e+'</span>').join('')+'</button>'+
      '<div class="words">'+ws.map((w,i)=>'<button class="w" data-i="'+i+'"><span class="f">'+(fig&&w[2]?esc(w[2]):'')+'</span><span class="t">'+(S.lev===1?syl(w[1]):esc(cs(w[0])))+esc(w[3])+'</span></button>').join('')+'</div>'+
      '<div class="nav"><button class="alt" data-a="prev"'+(pg?'':' disabled')+' aria-label="Indietro">◀</button><button data-a="next">'+(pg<st.pages.length-1?'▶':'Gioco ⭐')+'</button></div></div>';
    const say=()=>speak(ws.map(w=>w[0]).join(' '));
    const a=k=>app.querySelector('[data-a="'+k+'"]');
    a('back').onclick=list; a('scene').onclick=say;
    a('prev').onclick=()=>{ if(pg){ pg--; page(true); } };
    a('next').onclick=()=>{ if(pg<st.pages.length-1){ pg++; page(true); } else game(); };
    app.querySelectorAll('.w').forEach(b=>b.onclick=()=>{ const w=ws[+b.dataset.i];
      app.querySelectorAll('.w').forEach(x=>x.classList.remove('lit')); b.classList.add('lit');
      if(S.lev===1&&w[1].includes('-')) speak([...w[1].split('-'),w[0]]); else speak(w[0]); });
    if(talk&&S.auto) say();
  }
  /* il mini gioco: «Dov'è la parola …?» tra due parole con la figurina */
  function game(keep){
    if(!keep){
      const keys=st.pages.flatMap(p=>p.w).filter(w=>w[2]&&w[0].length>2);
      const right=keys[Math.floor(Math.random()*keys.length)];
      const others=STORIES.flatMap(s=>s.pages.flatMap(p=>p.w)).filter(w=>w[2]&&w[0].length>2&&w[0]!==right[0]&&w[2]!==right[2]);
      const wrong=others[Math.floor(Math.random()*others.length)];
      quiz={right,opts:Math.random()<.5?[right,wrong]:[wrong,right]};
    }
    const {right}=quiz;
    app.innerHTML='<div class="book quiz"><div class="bar"><button class="back" data-a="back">← Le storie</button></div>'+
      '<h2>Dov’è la parola <span style="color:var(--blue)">'+esc(cs(right[0]))+'</span>?</h2>'+
      '<div class="qbox">'+quiz.opts.map(w=>'<button data-w="'+esc(w[0])+'"><span class="f">'+esc(w[2])+'</span><span class="t">'+esc(cs(w[0]))+'</span></button>').join('')+'</div>'+
      '<div class="msg" data-a="msg"></div><div class="nav"><button class="alt" data-a="again">🔁 Rileggi</button><button data-a="other">Altra storia</button></div></div>';
    const a=k=>app.querySelector('[data-a="'+k+'"]');
    a('back').onclick=list; a('again').onclick=()=>{ pg=0; quiz=null; page(true); }; a('other').onclick=list;
    if(!keep) speak('Dov’è la parola '+right[0]+'?');
    app.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{
      const msg=a('msg');
      if(b.dataset.w===right[0]){ b.classList.add('yes'); msg.innerHTML='<div class="party"><span>🐸</span><span style="animation-delay:.2s">🎉</span></div>Bravo!'; speak('Bravo!'); app.querySelectorAll('[data-w]').forEach(x=>x.disabled=true); if(__win) __win(); }
      else { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); msg.textContent='Riprova'; speak('Riprova'); }
    });
  }
  /* il pannello del genitore */
  function side(){
    $('levels').innerHTML=LEVELS.map((l,i)=>'<button class="'+(S.lev===i?'on':'')+'" data-l="'+i+'" aria-pressed="'+(S.lev===i)+'"><i>'+l.i+'</i><span>'+(i+1)+'. '+l.t+'<small>'+l.d+'</small></span></button>').join('');
    const T=[['upper',S.upper?'🔠 MAIUSCOLO':'🔡 minuscolo'],['figs',S.figs?'🖼️ Figurine sì':'🖼️ Figurine no'],['auto',S.auto?'🔊 Voce automatica':'🔇 Voce solo al tocco']];
    $('toggles').innerHTML=T.map(([k,t])=>'<button class="'+(S[k]?'on':'')+'" data-t="'+k+'">'+t+'</button>').join('');
    root.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{ S.lev=+b.dataset.l; keepS(S); side(); redraw(); });
    root.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{ S[b.dataset.t]=!S[b.dataset.t]; keepS(S); side(); redraw(); });
  }
  function redraw(){ if(opts.mode==='parent') return; if(quiz) game(true); else if(st) page(false); else list(); }
  if(opts.mode==='parent'){ app.hidden=true; $('panel').hidden=false; side(); }
  else { if(opts.allowSettings){ $('panel').hidden=false; $('panel').style.marginTop='16px'; side(); } list(); }
  return ()=>{ alive=false; try{ window.speechSynthesis&&window.speechSynthesis.cancel(); }catch(e){} root.innerHTML=''; };
}
