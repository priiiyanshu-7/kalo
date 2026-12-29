/* ============================================================
   Daily — app bootstrap, router, auth session & PWA install
   ============================================================ */
let guestMode=false;   // chose "continue without account" in this session

/* ---- router ---- */
function hideSplash(){const s=document.getElementById('splash');if(s&&!s.classList.contains('hide')){s.classList.add('hide');setTimeout(()=>s.remove(),600);}}

/* time of day tints the hero */
function setTod(){const h=new Date().getHours();$('app').className=h<5?'tod-night':h<11?'tod-morning':h<17?'tod-day':h<21?'tod-evening':'tod-night';}

let _lastView=null;
/* render(opts): dir 'l'|'r' slides content when the day changes; flash highlights
   freshly logged entries; data updates keep the scroll position. */
function render(opts={}){
  const fab=$('fab');setTod();
  if(CLOUD && !currentUser && !guestMode){ showNav(false); screen.className='scroll plain'; return renderAuth(); }
  if(state.profile)save();
  if(!state.profile){ showNav(false); screen.className='scroll plain'; return onboarding(); }
  const view=state.tab+':'+(state.tab==='today'||state.tab==='train'?viewKey():'');
  const changed=view!==_lastView,tabChanged=!_lastView||_lastView.split(':')[0]!==state.tab;
  const y=screen.scrollTop;
  screen.className='scroll';
  showNav(true);
  [...fnav.querySelectorAll('.tab')].forEach(b=>{const on=b.dataset.tab===state.tab;b.classList.toggle('on',on);b.setAttribute('aria-current',on?'page':'false');});
  requestAnimationFrame(placeBlob);
  if(state.tab==='today')renderToday();
  else if(state.tab==='train')renderTrain();
  else if(state.tab==='streak')renderStreak();
  else renderYou();
  if(tabChanged){screen.scrollTop=0;screen.classList.add('enter');}
  else if(changed&&opts.dir){screen.classList.add('enter-'+opts.dir);}
  else screen.scrollTop=y;
  _lastView=view;
  tweenNumbers(screen);
  /* highlight what was just logged */
  const fl=[].concat(opts.flash||[]).filter(Boolean);
  if(fl.length&&state.tab==='today'){const L=dayRec().log;let firstEl=null;
    fl.forEach(e=>{const i=L.indexOf(e);const el=screen.querySelector(`.item[data-i="${i}"]`);if(el){el.classList.add('flash');firstEl=firstEl||el;}});
    if(firstEl&&!opts.keepSheet){const r=firstEl.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight-110)firstEl.scrollIntoView({block:'center',behavior:'smooth'});}}
  /* + is always there: food by default, workouts from Train */
  if(fab)fab.onclick=()=>openLogSheet({mode:state.tab==='train'?'workout':'food'});
}
fnav.onclick=e=>{const b=e.target.closest('.tab');if(!b)return;
  if(b.dataset.tab===state.tab){screen.scrollTo({top:0,behavior:'smooth'});return;}
  state.tab=b.dataset.tab;if(b.dataset.tab!=='today'&&b.dataset.tab!=='train')state.viewDate=todayKey();buzz(4);render();};

/* the lime pill slides to the active tab. Tabs share the bar by flex (active = ACTIVE_FLEX),
   so its final spot is computed rather than measured mid-animation */
const ACTIVE_FLEX=1.9;
function placeBlob(){
  const blob=$('navBlob');if(!blob||fnav.style.display==='none')return;
  const tabs=[...fnav.querySelectorAll('.tab')],i=tabs.findIndex(t=>t.classList.contains('on'));if(i<0)return;
  const cs=getComputedStyle(fnav),pad=parseFloat(cs.paddingLeft),inner=fnav.clientWidth-pad-parseFloat(cs.paddingRight);
  const unit=inner/(tabs.length-1+ACTIVE_FLEX);
  blob.style.left=(pad+unit*i)+'px';blob.style.width=(unit*ACTIVE_FLEX)+'px';
  blob.classList.add('ready');
}
addEventListener('resize',()=>requestAnimationFrame(placeBlob));

/* ---- PWA: install prompt + service worker ---- */
window.deferredPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.deferredPrompt=e;if(state.profile&&state.tab==='you')render();});
if('serviceWorker' in navigator && location.protocol.startsWith('http')){
  window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
}

/* ---- auth session handling ---- */
async function applySession(session){
  currentUser=session?session.user:null;
  if(currentUser){
    guestMode=false;
    let cloud=null;
    try{cloud=await cloudPull();}catch(e){}
    // cloud is the source of truth; else fall back ONLY to this account's own cache,
    // else a clean slate (→ onboarding). Never inherit another account's data.
    state=cloud||loadLocal()||fresh();
    state.viewDate=todayKey();
    saveLocal(state);
  }
  render();
}

async function boot(){
  const ready=initCloud();
  if(ready){
    try{
      const {data}=await sb.auth.getSession();
      sb.auth.onAuthStateChange((_evt,session)=>{applySession(session);});
      await applySession(data?data.session:null);
    }catch(e){
      // cloud failed → fall back to local
      CLOUD=false;state=loadLocal()||fresh();state.viewDate=todayKey();render();
    }
  }else{
    // local-only mode
    state=loadLocal()||fresh();state.viewDate=todayKey();render();
  }
  setTimeout(hideSplash,700);
}

boot();
