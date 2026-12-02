// @ts-nocheck
/*
 * 📷 Le mie domande: il genitore crea raccolte di schede (un'immagine, una frase, una o più domande con la parola-domanda colorata,
 * risposte da scegliere o risposta libera); il bambino risponde, con l'aiuto e il modellaggio. Dati per figlio (mie_domande,
 * mie_domande_risultati); le foto nello spazio privato della famiglia (app/api/qphotos), mostrate con link firmati.
 */
export interface MieOptions { mode?: 'child' | 'parent'; allowSettings?: boolean; onWin?: () => void; demo?: boolean; name?: string }
export const MIE_CSS = ".smmd{--ground:#EDF0FB;--card:#FFFFFF;--text:#1F2147;--soft:#545B88;--line:#D6DBF2;--done:#2A7A4F;--done-bg:#E6F6EE;--blue:#5468D8;--radius:22px;\n  box-sizing:border-box}\n\n.smmd *{box-sizing:border-box}\n.smmd{margin:0;background:var(--ground);color:var(--text);font-family:ui-rounded,\"SF Pro Rounded\",system-ui,-apple-system,\"Segoe UI\",sans-serif;-webkit-tap-highlight-color:transparent}\n.smmd button,.smmd input{font-family:inherit;color:inherit}\n.smmd button{cursor:pointer;touch-action:manipulation}\n.smmd button:focus-visible{outline:4px solid #FFC93C;outline-offset:3px}\n.smmd [hidden]{display:none!important}\n.smmd .app{max-width:560px;margin:0 auto;padding:14px 16px 40px;display:flex;flex-direction:column;gap:14px}\n.smmd .title{background:var(--card);border-radius:var(--radius);padding:14px 16px;display:flex;align-items:center;gap:12px}\n.smmd .title .em{font-size:36px}\n.smmd .title h1{margin:0;font-size:21px;font-weight:900}\n.smmd .title p{margin:2px 0 0;font-size:14px;font-weight:700;color:var(--soft)}\n.smmd .view{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.smmd .vb{min-height:50px;border-radius:14px;border:2px solid var(--line);background:var(--card);font-size:15px;font-weight:900}\n.smmd .vb[aria-pressed=\"true\"]{background:var(--blue);border-color:var(--blue);color:#fff}\n.smmd .card{background:var(--card);border-radius:var(--radius);padding:16px;display:flex;flex-direction:column;gap:12px}\n.smmd .center{align-items:center;text-align:center}\n.smmd .h2{margin:0;font-size:19px;font-weight:900}\n.smmd .sub{margin:0;font-size:14px;font-weight:700;color:var(--soft);line-height:1.45}\n.smmd .colls{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}\n.smmd .coll{min-height:110px;border-radius:20px;border:3px solid var(--line);background:var(--card);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-size:16px;font-weight:900;padding:10px;box-shadow:0 4px 0 var(--line)}\n.smmd .coll .e{font-size:40px}\n.smmd .coll small{font-size:12px;color:var(--soft)}\n.smmd .pic{width:100%;max-height:360px;object-fit:contain;border-radius:18px;background:var(--ground)}\n.smmd .frase{font-size:22px;font-weight:800;line-height:1.45;background:var(--ground);border-radius:14px;padding:10px 14px;width:100%}\n.smmd .q{font-size:24px;font-weight:900;line-height:1.35}\n.smmd .qw{display:inline-flex;align-items:center;gap:5px;padding:0 10px;border-radius:12px;color:#fff;background:var(--c);font-weight:900}\n.smmd .qw .i{display:inline-flex;align-items:center;justify-content:center;width:1.25em;height:1.25em;border-radius:50%;background:#fff;font-size:.8em}\n.smmd .opts{display:flex;flex-direction:column;gap:10px;width:100%}\n.smmd .opt{min-height:64px;border-radius:18px;border:3px solid var(--line);background:var(--card);font-size:21px;font-weight:900;box-shadow:0 4px 0 var(--line)}\n.smmd .opt.right{background:var(--done);border-color:var(--done);color:#fff;box-shadow:0 4px 0 #2F8A5A}\n.smmd .wrong{animation:wiggle .4s}\n.smmd .hint{width:100%;border-radius:14px;padding:10px 12px;font-size:16px;font-weight:800;line-height:1.5;text-align:left;background:#FFF6D6;color:#5A4300}\n.smmd .model{width:100%;border-radius:14px;padding:10px 12px;background:var(--done-bg);font-size:18px;font-weight:800;line-height:1.45}\n.smmd .adult{width:100%;border-top:2px dashed var(--line);padding-top:10px;display:flex;flex-direction:column;gap:6px;text-align:center}\n.smmd .row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;width:100%}\n.smmd .mk{flex:1;min-height:50px;border-radius:14px;border:2px solid var(--line);background:var(--ground);font-size:14px;font-weight:900}\n.smmd .btn{min-height:52px;padding:0 16px;border-radius:16px;border:2px solid var(--line);background:var(--card);font-size:16px;font-weight:800}\n.smmd .btn.main{background:var(--done);border-color:var(--done);color:#fff}\n.smmd .btn.blue{background:var(--blue);border-color:var(--blue);color:#fff}\n.smmd .dots{display:flex;gap:6px;justify-content:center}\n.smmd .dots span{width:10px;height:10px;border-radius:50%;background:var(--line)}\n.smmd .dots .on{background:var(--blue);width:22px;border-radius:5px}\n.smmd .dots .ok{background:#2F9E44}\n.smmd .dots .ko{background:#FFA94D}\n.smmd .star{font-size:64px;animation:pop .5s ease-out}\n.smmd /* area genitore */\n.item{display:flex;gap:10px;align-items:center;border:2px solid var(--line);border-radius:16px;padding:8px}\n.smmd .item img{width:72px;height:72px;object-fit:cover;border-radius:12px;background:var(--ground)}\n.smmd .item .tx{flex:1;font-size:14px;font-weight:800;line-height:1.35}\n.smmd .item .tx small{display:block;color:var(--soft)}\n.smmd .x{min-width:40px;min-height:40px;border-radius:12px;border:2px solid var(--line);background:var(--card)}\n.smmd .in{width:100%;min-height:46px;border-radius:12px;border:2px solid var(--line);background:var(--ground);padding:0 10px;font-size:16px;font-weight:700}\n.smmd .chips{display:flex;gap:6px;flex-wrap:wrap}\n.smmd .chip{min-height:40px;padding:0 10px;border-radius:12px;border:2px solid var(--line);background:var(--ground);font-size:14px;font-weight:800}\n.smmd .chip[aria-pressed=\"true\"]{background:var(--c,var(--done));border-color:var(--c,var(--done));color:#fff}\n.smmd .qed{border:2px solid var(--line);border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:8px}\n.smmd .pick{display:flex;gap:8px}\n.smmd .pick label{flex:1;min-height:52px;border-radius:14px;border:2px dashed var(--blue);display:flex;align-items:center;justify-content:center;font-weight:800;color:var(--blue);cursor:pointer}\n.smmd .pick input{display:none}\n.smmd .res{font-size:13px;font-weight:800}\n@keyframes pop{0%{transform:scale(.6)}60%{transform:scale(1.1)}100%{transform:scale(1)}}\n@keyframes wiggle{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}\n@media (prefers-reduced-motion:reduce){.smmd *{animation:none!important}}"
export function mountMie(root: HTMLElement, opts: MieOptions = {}): () => void {
  root.innerHTML = "<div data-k=\"kid\" style=\"display:flex;flex-direction:column;gap:14px\"></div>\n  <div data-k=\"parent\" hidden style=\"display:flex;flex-direction:column;gap:14px\"></div>"
const __win = opts.onWin
const __name = opts.name

/* le parole-domanda: gli stessi colori e simboli di tutta l'app */
const QW={chi:{w:'Chi',e:'👤',c:'#1C7ED6',look:'Cerca una persona o un animale'},cosa:{w:'Cosa',e:'❓',c:'#7048E8',look:'Cerca una cosa, o quello che succede'},dove:{w:'Dove',e:'📍',c:'#2F9E44',look:'Cerca un posto'},
 quando:{w:'Quando',e:'🕒',c:'#E8590C',look:'Cerca un momento'},quanti:{w:'Quanti',e:'🔢',c:'#0B7285',look:'Cerca un numero'},perche:{w:'Perché',e:'💡',c:'#C2255C',look:'Cerca il motivo: «perché…»'},come:{w:'Come',e:'🔧',c:'#A3671C',look:'Cerca il modo'}};
const $=id=>root.querySelector('[data-k="'+id+'"]');
const el=(t,c,h)=>{const e=document.createElement(t); if(c) e.className=c; if(h!==undefined) e.innerHTML=h; return e;};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const uid=()=>Math.random().toString(36).slice(2,9);
const keep=[]; let alive=0;
function speak(t){ return new Promise(res=>{ if(!('speechSynthesis' in window)) return res(); let d=false; const fin=()=>{ if(!d){d=true;res();} };
  try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(t); u.lang='it-IT'; u.rate=.88; const v=speechSynthesis.getVoices().find(v=>v.lang.startsWith('it')); if(v) u.voice=v;
    u.onend=fin; u.onerror=fin; keep.push(u); if(keep.length>20) keep.shift(); setTimeout(fin,1400+t.length*90); setTimeout(()=>speechSynthesis.speak(u),60); }catch(e){ fin(); } }); }
function hush(){ alive++; try{speechSynthesis.cancel()}catch(e){} }
const store=(k,d)=>{ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } };
const keepS=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); return true; }catch(e){ return false; } };

/* un'immagine d'esempio disegnata, così il prototipo funziona anche senza foto */
const svgImg=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260">'+s+'</svg>');
const T=(x,y,e,z)=>'<text x="'+x+'" y="'+y+'" font-size="'+z+'" text-anchor="middle" dominant-baseline="central">'+e+'</text>';
const DEMO=[{id:'d1',name:'Al parco',e:'🌳',cards:[
 {id:'c1',img:svgImg('<rect width="400" height="260" fill="#D0EBFF"/><rect y="180" width="400" height="80" fill="#8CE99A"/><circle cx="60" cy="50" r="26" fill="#FFD43B"/>'+T(110,150,'🌳',110)+T(250,175,'👵',70)+T(300,200,'🦆',40)+T(340,205,'🦆',34)),
  sentence:'La nonna dà da mangiare alle anatre.',qs:[{id:'q1',k:'chi',text:'Chi dà da mangiare alle anatre?',right:'La nonna',wrong:['Il papà','Il cane'],open:false},{id:'q2',k:'quanti',text:'Quante anatre ci sono?',right:'due',wrong:['tre','una'],open:false}]},
 {id:'c2',img:svgImg('<rect width="400" height="260" fill="#FFF4E6"/><rect y="190" width="400" height="70" fill="#E9D8C4"/>'+T(130,140,'🛝',120)+T(270,150,'👧',80)),
  sentence:'Lila gioca sullo scivolo.',qs:[{id:'q3',k:'dove',text:'Dove gioca Lila?',right:'sullo scivolo',wrong:['in cucina','al mare'],open:false},{id:'q4',k:'cosa',text:'Che cosa ti piace fare al parco?',right:'',wrong:[],open:true}]}]}];
let C=store('mie_domande',null)||(opts.demo?JSON.parse(JSON.stringify(DEMO)):[]);
let R=store('mie_domande_risultati',{});
const save=()=>{ keepS('mie_domande',C); };
/* le foto nello spazio privato: si salva l'indirizzo, e si mostrano con un link firmato */
const SIG={}; const src=u=>!u?'':(u.startsWith('data:')?u:(SIG[u]||''));
async function signAll(){ const us=[...new Set(C.flatMap(c=>c.cards.map(x=>x.img)).filter(u=>u&&!u.startsWith('data:')&&!SIG[u]))]; if(!us.length) return; try{ const r=await fetch('/api/qphotos?u='+encodeURIComponent(JSON.stringify(us))); if(r.ok){ const j=await r.json(); Object.assign(SIG,j.map||{}); } }catch(e){} }

/* le foto: rimpicciolite prima di salvarle */
async function shrink(file){ const img=await createImageBitmap(file); const k=Math.min(1,1200/Math.max(img.width,img.height)); const c=document.createElement('canvas'); c.width=Math.round(img.width*k); c.height=Math.round(img.height*k); c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  if(opts.demo) return c.toDataURL('image/jpeg',0.8);
  const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',0.85)); const fd=new FormData(); fd.append('file',new File([blob],'foto.jpg',{type:'image/jpeg'}));
  const r=await fetch('/api/qphotos',{method:'POST',body:fd}); if(!r.ok){ alert('La foto non si è caricata: controlla la connessione e riprova.'); return ''; } const j=await r.json(); SIG[j.url]=j.signed; return j.url; }
const qHTML=q=>{ const d=QW[q.k]; const m=q.text.match(/^(Che cosa|Chi|Cosa|Dove|Quando|Quanti|Quante|Perché|Come)\b/); return m?'<span class="qw" style="--c:'+d.c+'"><span class="i">'+d.e+'</span>'+m[1]+'</span>'+esc(q.text.slice(m[1].length)):esc(q.text); };

/* ── 👧 il bambino ── */
function kidHome(){ hush(); const K=$('kid'); K.innerHTML=''; const c=el('section','card center'); c.appendChild(el('p','h2','Scegli le domande'));
  const g=el('div','colls'); C.filter(x=>x.cards.length).forEach(col=>{ const b=el('button','coll','<span class="e">'+esc(col.e)+'</span>'+esc(col.name)+'<small>'+col.cards.length+(col.cards.length===1?' scheda':' schede')+'</small>'); b.onclick=()=>play(col); g.appendChild(b); });
  c.appendChild(g); if(!C.some(x=>x.cards.length)) c.appendChild(el('p','sub','Il genitore può aggiungere le immagini e le domande nell’area genitore.')); K.appendChild(c); }
function play(col){ const steps=[]; col.cards.forEach(card=>card.qs.forEach((q,i)=>steps.push({card,q,first:i===0}))); let si=0, score=0; const res=[];
  const next=async()=>{ hush(); const my=alive, K=$('kid'); K.innerHTML=''; const c=el('section','card center'); K.appendChild(c);
    if(si>=steps.length){ __win&&__win(); const nm=__name?', '+__name:''; c.append(el('div','star','⭐'),el('p','h2',score===steps.filter(s=>!s.q.open).length?'🎉 Bravissimo'+nm+'! Tutto giusto!':'🎉 Bravo'+nm+'! Hai finito!')); const b=el('button','btn main','Torna alle domande'); b.onclick=kidHome; c.appendChild(b); speak('Bravo! Hai finito!'); return; }
    const {card,q,first}=steps[si]; let tries=0, done=false;
    const dots=el('div','dots'); steps.forEach((_,i)=>dots.appendChild(el('span',i<si?(res[i]==='ok'?'ok':'ko'):i===si?'on':''))); c.appendChild(dots);
    c.appendChild(el('img','pic')).src=src(card.img);
    if(card.sentence) c.appendChild(el('div','frase',esc(card.sentence)));
    c.appendChild(el('div','q',qHTML(q)));
    const hint=el('div','hint',''); hint.hidden=true;
    const finish=async(k)=>{ done=true; res[si]=k; R[q.id]={r:k,d:Date.now()}; keepS('mie_domande_risultati',R); if(k==='ok'&&!q.open&&!tries) score++;
      const m=el('div','model','💬 '+esc(q.open?'Bravo!':q.right+'!')+(card.sentence?' '+esc(card.sentence):'')); c.appendChild(m); await speak((q.open?'Bravo! ':q.right+'! ')+(card.sentence||'')); await wait(500); if(my!==alive) return; si++; next(); };
    if(!q.open){ const box=el('div','opts'); shuffle([q.right,...q.wrong.filter(Boolean)]).forEach(t=>{ const b=el('button','opt',esc(t)); b.onclick=()=>{ if(done) return; speak(t);
          if(t===q.right){ b.classList.add('right'); finish(tries?'aiuto':'ok'); } else { tries++; b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong'); hint.hidden=false; hint.innerHTML=QW[q.k].e+' <b>'+QW[q.k].w+'?</b> '+QW[q.k].look+'.'; } }; box.appendChild(b); });
      c.append(box,hint); }
    else { c.appendChild(el('p','sub','Rispondi a voce! 🎤'));
      const a=el('div','adult','<span class="sub">Per l’adulto</span>'); const r=el('div','row'); [['ok','✅ Giusta'],['aiuto','🤏 Con aiuto'],['ko','🔁 Da rifare']].forEach(([k,l])=>{ const b=el('button','mk',l); b.onclick=()=>{ if(!done) finish(k); }; r.appendChild(b); }); a.appendChild(r); c.appendChild(a); }
    const lb=el('button','btn','🔊 Ascolta'); lb.onclick=()=>speak((card.sentence&&first?card.sentence+' ':'')+q.text); c.appendChild(lb);
    await speak((first&&card.sentence?card.sentence+' ':'')+q.text); };
  next(); }

/* ── 👩 l'area genitore ── */
let openCol=null, editCard=null;
function parent(){ hush(); const P=$('parent'); P.innerHTML='';
  if(editCard) return cardEditor(P);
  if(openCol){ const col=C.find(x=>x.id===openCol); const c=el('section','card');
    const top=el('div','row'); top.style.justifyContent='space-between'; const back=el('button','btn','← Raccolte'); back.onclick=()=>{ openCol=null; parent(); };
    const del=el('button','x','🗑️'); del.setAttribute('aria-label','elimina la raccolta'); del.onclick=()=>{ if(confirm('Eliminare la raccolta «'+col.name+'» e le sue schede?')){ C=C.filter(x=>x!==col); save(); openCol=null; parent(); } }; top.append(back,del); c.appendChild(top);
    const nm=el('div','row'); nm.style.flexWrap='nowrap'; const e=el('input','in'); e.value=col.e; e.style.maxWidth='64px'; e.style.textAlign='center'; e.oninput=()=>{ col.e=e.value; save(); }; const n=el('input','in'); n.value=col.name; n.oninput=()=>{ col.name=n.value; save(); }; nm.append(e,n); c.appendChild(nm);
    col.cards.forEach(card=>{ const it=el('div','item'); const im=el('img'); im.src=src(card.img); const res=card.qs.map(q=>({ok:'✅',aiuto:'🤏',ko:'🔁'}[(R[q.id]||{}).r]||'·')).join(' ');
      it.append(im,el('div','tx',esc(card.sentence||'(senza frase)')+'<small>'+card.qs.length+(card.qs.length===1?' domanda':' domande')+'</small><span class="res">Ultima volta: '+res+'</span>'));
      const ed=el('button','x','✏️'); ed.setAttribute('aria-label','modifica'); ed.onclick=()=>{ editCard={col:col.id,card:JSON.parse(JSON.stringify(card)),isNew:false}; parent(); };
      const x=el('button','x','✕'); x.setAttribute('aria-label','togli'); x.onclick=()=>{ if(confirm('Togliere questa scheda?')){ if(card.img&&!card.img.startsWith('data:')) fetch('/api/qphotos?u='+encodeURIComponent(card.img),{method:'DELETE'}).catch(()=>{}); col.cards=col.cards.filter(z=>z!==card); save(); parent(); } }; it.append(ed,x); c.appendChild(it); });
    const add=el('button','btn blue','＋ Nuova scheda'); add.onclick=()=>{ editCard={col:col.id,card:{id:uid(),img:'',sentence:'',qs:[{id:uid(),k:'chi',text:'Chi ',right:'',wrong:['',''],open:false}]},isNew:true}; parent(); }; c.appendChild(add);
    c.appendChild(el('p','sub','✅ giusta al primo colpo · 🤏 con aiuto · 🔁 da rifare')); P.appendChild(c); return; }
  const c=el('section','card'); c.append(el('p','h2','Le raccolte'),el('p','sub','Per esempio «La gita al mare», «La mia famiglia», «Scienze: le piante». Ogni raccolta ha le sue schede: un’immagine, una frase e le domande.'));
  C.forEach(col=>{ const it=el('div','item'); it.append(el('div','tx','<span style="font-size:26px">'+esc(col.e)+'</span> '+esc(col.name)+'<small>'+col.cards.length+(col.cards.length===1?' scheda':' schede')+'</small>')); const o=el('button','btn','Apri'); o.onclick=()=>{ openCol=col.id; parent(); }; it.appendChild(o); c.appendChild(it); });
  const add=el('button','btn blue','＋ Nuova raccolta'); add.onclick=()=>{ const col={id:uid(),name:'Nuova raccolta',e:'⭐',cards:[]}; C.push(col); save(); openCol=col.id; parent(); }; c.appendChild(add);
  c.appendChild(el('p','sub','🔒 Nell’app le foto restano nello spazio privato della famiglia, come quelle del diario. Meglio non usare foto di altri bambini.')); P.appendChild(c); }
/* una scheda: l'immagine, la frase, le domande */
function cardEditor(P){ const {card}=editCard; const c=el('section','card'); c.appendChild(el('p','h2',editCard.isNew?'Nuova scheda':'Modifica la scheda'));
  const prev=el('img','pic'); if(card.img) prev.src=src(card.img); else prev.hidden=true;
  const pick=el('div','pick','<label>📷 Scatta<input type="file" accept="image/*" capture="environment"></label><label>🖼️ Galleria<input type="file" accept="image/*"></label>');
  pick.querySelectorAll('input').forEach(i=>i.onchange=async()=>{ if(!i.files[0]) return; prev.hidden=false; prev.style.opacity='.4'; const u=await shrink(i.files[0]); prev.style.opacity=''; if(!u){ prev.hidden=!card.img; return; } card.img=u; prev.src=src(u); });
  const fr=el('input','in'); fr.value=card.sentence; fr.placeholder='La frase (facoltativa): «La nonna fa la torta»'; fr.oninput=()=>card.sentence=fr.value;
  c.append(prev,pick,el('span','sub','La frase, che la voce legge prima delle domande'),fr,el('p','h2','Le domande'));
  const qs=el('div'); qs.style.cssText='display:flex;flex-direction:column;gap:10px'; c.appendChild(qs);
  const drawQ=()=>{ qs.innerHTML=''; card.qs.forEach((q,i)=>{ const b=el('div','qed');
      const ch=el('div','chips'); Object.entries(QW).forEach(([k,d])=>{ const x=el('button','chip',d.e+' '+d.w); x.style.setProperty('--c',d.c); x.setAttribute('aria-pressed',String(q.k===k)); x.onclick=()=>{ const old=QW[q.k].w; q.k=k; if(!q.text.trim()||q.text.trim()===old) q.text=d.w+' '; else if(q.text.startsWith(old+' ')) q.text=d.w+q.text.slice(old.length); drawQ(); }; ch.appendChild(x); });
      const t=el('input','in'); t.value=q.text; t.placeholder='La domanda'; t.oninput=()=>q.text=t.value;
      const op=el('div','chips'); [[false,'Con le risposte da scegliere'],[true,'Risposta libera, a voce']].forEach(([v,l])=>{ const x=el('button','chip',l); x.setAttribute('aria-pressed',String(q.open===v)); x.onclick=()=>{ q.open=v; drawQ(); }; op.appendChild(x); });
      b.append(ch,t,op);
      if(!q.open){ const r=el('input','in'); r.value=q.right; r.placeholder='✅ La risposta giusta'; r.style.borderColor='#2F9E44'; r.oninput=()=>q.right=r.value; b.appendChild(r);
        q.wrong.forEach((w,k)=>{ const x=el('input','in'); x.value=w; x.placeholder='❌ Una risposta sbagliata'+(k?' (facoltativa)':''); x.oninput=()=>q.wrong[k]=x.value; b.appendChild(x); }); }
      if(card.qs.length>1){ const x=el('button','chip','🗑️ Togli la domanda'); x.onclick=()=>{ card.qs.splice(i,1); drawQ(); }; b.appendChild(x); }
      qs.appendChild(b); }); };
  drawQ();
  const addQ=el('button','btn','＋ Aggiungi una domanda'); addQ.onclick=()=>{ card.qs.push({id:uid(),k:'cosa',text:'Cosa ',right:'',wrong:['',''],open:false}); drawQ(); };
  const ok=el('button','btn main','✅ Salva la scheda'), no=el('button','btn','Annulla');
  ok.onclick=()=>{ if(!card.img){ alert('Manca l’immagine.'); return; }
    const bad=card.qs.findIndex(q=>!q.text.trim()||(!q.open&&(!q.right.trim()||!q.wrong.some(w=>w.trim())))); if(bad>=0){ alert('Domanda '+(bad+1)+': servono la domanda, la risposta giusta e almeno una sbagliata (oppure «Risposta libera»).'); return; }
    const col=C.find(x=>x.id===editCard.col); const i=col.cards.findIndex(x=>x.id===card.id); if(i>=0) col.cards[i]=card; else col.cards.push(card); save(); editCard=null; parent(); };
  no.onclick=()=>{ editCard=null; parent(); };
  const r=el('div','row'); r.append(ok,no); c.append(addQ,r); P.appendChild(c); }

(async()=>{ await signAll();
  if(opts.mode==='parent'){ $('kid').hidden=true; $('parent').hidden=false; parent(); }
  else { kidHome(); if(opts.allowSettings){ $('parent').hidden=false; parent(); } } })();
  return () => { try { hush() } catch (_) {} root.innerHTML = '' }
}
