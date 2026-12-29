/* ============================================================
   Kalo — shared UI: DOM refs, icons, toast, sheets, motion
   ============================================================ */
const screen=document.getElementById('screen'),
      fnav=document.getElementById('fnav'),
      scrim=document.getElementById('scrim'),
      sheet=document.getElementById('sheet'),
      $=id=>document.getElementById(id);
/* the bottom nav area (tab capsule, + button and the fade behind them) shows or hides as one */
function showNav(on){fnav.style.display=on?'flex':'none';const w=fnav.parentNode;if(w)w.style.display=on?'':'none';const f=$('fab');if(f)f.style.display=on?'flex':'none';}
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---- icons: one stroke weight, one grid ---- */
const IC={
  today:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/>',
  train:'<path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>',
  trends:'<path d="M5 19V11M12 19V5M19 19v-6"/>',
  body:'<rect x="4" y="4" width="16" height="16" rx="5"/><path d="M8.5 10.5a4.5 4.5 0 0 1 7 0M12 10.5l1.2-1.6"/>',
  you:'<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c1.3-3.2 3.9-4.8 7-4.8s5.7 1.6 7 4.8"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  left:'<path d="M14.5 6l-6 6 6 6"/>',right:'<path d="M9.5 6l6 6-6 6"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  camera:'<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.6l1.4-2h5l1.4 2h1.6A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.5" r="3.4"/>',
  spark:'<path d="M12 3.5l1.9 5.6 5.6 1.9-5.6 1.9L12 18.5l-1.9-5.6L4.5 11l5.6-1.9z"/>',
  repeat:'<path d="M17 3.5l3 3-3 3"/><path d="M4 11.5v-1a4 4 0 0 1 4-4h12"/><path d="M7 20.5l-3-3 3-3"/><path d="M20 12.5v1a4 4 0 0 1-4 4H4"/>',
  trash:'<path d="M5 7h14M10 7V4.5h4V7M7 7l1 12.5h8L17 7"/>',
  flame:'<path d="M12 21c-3.6 0-6-2.4-6-5.6 0-3.4 3-5.2 3.4-9.4 2.6 1.6 3.4 3.8 3.4 5.6 1-.6 1.6-1.8 1.8-3 1.9 1.6 3.4 4 3.4 6.8 0 3.2-2.4 5.6-6 5.6z"/>',
  drop:'<path d="M12 3.5s6 6.4 6 10.6a6 6 0 0 1-12 0c0-4.2 6-10.6 6-10.6z"/>',
  move:'<circle cx="13" cy="4.5" r="1.8"/><path d="M9 21l2.5-6.5L14 17v4M7 11.5l3-3.5 4.5 1 2 3 3 .5M11.5 14.5l1-5"/>',
  edit:'<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/>',
  download:'<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
  phone:'<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
  out:'<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l-4-4 4-4M6 12h10"/>',
  key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2 2"/>',
  target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
  pen:'<path d="M5 19h14M7 15l9-9 2 2-9 9H7z"/>',
  dots:'<circle cx="5.5" cy="12" r=".6"/><circle cx="12" cy="12" r=".6"/><circle cx="18.5" cy="12" r=".6"/>',
};
const icon=(n,s=22,w=1.8)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||''}</svg>`;
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon,el.dataset.icon==='plus'?26:22,el.dataset.icon==='plus'?2.6:1.9));

/* ---- small renderers ---- */
const vmark=d=>`<span class="vm ${['veg','egg','nonveg'].includes(d)?d:'veg'}" role="img" aria-label="${{veg:'Veg',egg:'Contains egg',nonveg:'Non-veg'}[d]||'Veg'}"></span>`;
const pcf=(p,c,f)=>`<span class="pcf"><i style="--c:var(--protein)">${Math.round(p||0)}P</i><i style="--c:var(--carbs)">${Math.round(c||0)}C</i><i style="--c:var(--fat)">${Math.round(f||0)}F</i></span>`;
const qtyTxt=q=>{q=+q||1;const w=Math.floor(q),fr=Math.round((q-w)*100)/100;const s={0.25:'¼',0.5:'½',0.75:'¾'}[fr];return '×'+(s?(w?w:'')+s:r1(q));};
const mealColor=k=>`var(--m-${k})`;

/* ---- haptics (Android / supported browsers; silently no-op elsewhere) ---- */
const buzz=(ms=8)=>{try{navigator.vibrate&&navigator.vibrate(ms);}catch(e){}};

/* ---- toast with optional undo ---- */
let _toastT=null;
function toast(msg,opt={}){
  let t=$('toast');
  if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.appendChild(t);}
  t.innerHTML=`<span class="msg">${esc(msg)}</span>${opt.undo?'<button id="toastUndo">Undo</button>':''}`;
  t.classList.toggle('nobtn',!opt.undo);
  if(opt.undo)$('toastUndo').onclick=()=>{t.classList.remove('show');opt.undo();};
  requestAnimationFrame(()=>t.classList.add('show'));
  clearTimeout(_toastT);_toastT=setTimeout(()=>t.classList.remove('show'),opt.undo?4500:2000);
}

/* ---- bottom sheet: spring in, drag the grab bar to dismiss ---- */
let _onSheetClose=null;
function openSheet(html,{tall=false,onClose=null}={}){
  _onSheetClose=onClose;
  sheet.className='sheet'+(tall?' tall':'');
  sheet.innerHTML=`<div class="sheet-grab" aria-hidden="true"></div><button class="sheet-x" id="sheetX" aria-label="Close">${icon('close',18,2.2)}</button><div class="sheet-body" id="sheetBody">${html}</div>`;
  $('sheetX').onclick=closeSheet;
  scrim.classList.add('show');document.body.classList.add('sheet-open');
  requestAnimationFrame(()=>requestAnimationFrame(()=>sheet.classList.add('show')));
  sheet.setAttribute('tabindex','-1');sheet.focus({preventScroll:true});
  wireSheetDrag();
}
function closeSheet(){
  sheet.classList.remove('show');scrim.classList.remove('show');document.body.classList.remove('sheet-open');
  const f=_onSheetClose;_onSheetClose=null;if(f)f();
}
scrim.onclick=closeSheet;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sheet.classList.contains('show'))closeSheet();});
function wireSheetDrag(){
  const g=sheet.querySelector('.sheet-grab');let y0=null,dy=0,t0=0;
  g.onpointerdown=e=>{y0=e.clientY;dy=0;t0=performance.now();g.setPointerCapture(e.pointerId);sheet.classList.add('dragging');};
  g.onpointermove=e=>{if(y0==null)return;dy=Math.max(0,e.clientY-y0);sheet.style.transform=`translateY(${dy}px)`;scrim.style.opacity=String(Math.max(0,1-dy/400));};
  g.onpointerup=g.onpointercancel=()=>{if(y0==null)return;const v=dy/(performance.now()-t0);y0=null;
    sheet.classList.remove('dragging');sheet.style.transform='';scrim.style.opacity='';
    if(dy>120||v>0.6)closeSheet();};
}

/* ---- numbers that count to their new value ---- */
const _prev={};
function tweenNumbers(root=document){
  root.querySelectorAll('[data-tween]').forEach(el=>{
    const key=el.dataset.tween,to=+el.dataset.to,from=_prev[key];_prev[key]=to;
    if(from==null||from===to||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const dur=520,t0=performance.now(),dec=+(el.dataset.dec||0);
    const step=now=>{const k=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-k,3),v=from+(to-from)*e;
      el.textContent=dec?v.toFixed(dec):fmt(v);if(k<1)requestAnimationFrame(step);};
    el.textContent=dec?from.toFixed(dec):fmt(from);requestAnimationFrame(step);
  });
  /* meter ticks light up one after another, from where they were */
  root.querySelectorAll('[data-ticks]').forEach(el=>{
    const key='t:'+el.dataset.ticks,to=+el.dataset.lit,from=_prev[key]==null?0:_prev[key];_prev[key]=to;
    if(to<=from||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const T=el.querySelectorAll('.tk');for(let i=from;i<to;i++){T[i].classList.add('pop');T[i].style.animationDelay=((i-from)*16)+'ms';}
  });
  /* bars grow from where they were */
  root.querySelectorAll('[data-w]').forEach(el=>{
    const key='w:'+el.dataset.w,to=el.style.width,from=_prev[key];_prev[key]=to;
    if(from==null||from===to)return;el.style.transition='none';el.style.width=from;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{el.style.transition='';el.style.width=to;}));
  });
}

/* ---- horizontal swipe helper (hero day-switch, row delete) ---- */
function onSwipe(el,{onMove,onEnd,threshold=10}){
  let x0=null,y0=null,dx=0,locked=null;
  el.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;x0=e.clientX;y0=e.clientY;dx=0;locked=null;});
  el.addEventListener('pointermove',e=>{if(x0==null)return;const ddx=e.clientX-x0,ddy=e.clientY-y0;
    if(locked==null&&(Math.abs(ddx)>threshold||Math.abs(ddy)>threshold)){locked=Math.abs(ddx)>Math.abs(ddy)*1.3?'x':'y';if(locked==='x')el.setPointerCapture(e.pointerId);}
    if(locked==='x'){dx=ddx;onMove&&onMove(dx);}});
  const end=()=>{if(x0==null)return;const was=locked;x0=null;if(was==='x')onEnd&&onEnd(dx);};
  el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
  /* swallow the click that follows a horizontal drag */
  el.addEventListener('click',e=>{if(Math.abs(dx)>8){e.stopPropagation();e.preventDefault();dx=0;}},true);
}

/* small Google "G" mark for the sign-in button */
const GOOGLE_SVG=`<svg width="20" height="20" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;
