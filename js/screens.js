/* ============================================================
   Kalo — screens: Diet (today), Train, You
   (Streak lives in trends.js with the charts)
   ============================================================ */

const FOOD_EXAMPLES=['2 rotis, dal and curd','poha and a chai','half plate biryani','paneer wrap, cold coffee','3 idli with sambar'];
const WORKOUT_EXAMPLES=['ran 30 min, 20 min weights','45 min yoga class','cycled 12 km','badminton for an hour'];
let _aiSugg=null;      // {key, items} — AI picks survive re-renders for that day
let _suggOpen=false;

/* centred day switcher used on Diet & Train */
function dayNav(){
  const today=isViewingToday(),k=viewKey();
  return `<div class="dayswitch">
    <button class="iconbtn" data-day="-1" aria-label="Previous day">${icon('left',20)}</button>
    <div class="ds-mid"><h1 class="title-s">${today?'Today':keyDate(k).toLocaleDateString('en-IN',{weekday:'long'})}</h1><span class="mono">${keyDate(k).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}</span></div>
    <button class="iconbtn" data-day="1" ${today?'disabled':''} aria-label="Next day">${icon('right',20)}</button>
  </div>`;
}
const pastNote=()=>isViewingToday()?'':`<div class="pastnote"><span>You're editing a past day</span><button id="jumpToday">Back to today</button></div>`;
function wireDayNav(){
  screen.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>shiftDay(+b.dataset.day));
  if($('jumpToday'))$('jumpToday').onclick=goToday;
}

/* the scoreboard: one big number + a segmented meter.
   ticks light up to `value/goal`; past the goal they turn tomato and a marker shows where the goal sat */
const TICKS=40;
function scoreboard({num,cap1,cap2,value,goal,color,overColor='var(--fat)',key,left,right,over=false,label}){
  const scale=Math.max(value,goal)||1,lit=Math.round(Math.min(value,scale)/scale*TICKS),g=Math.round(goal/scale*TICKS);
  let ticks='';for(let i=0;i<TICKS;i++){const on=i<lit;ticks+=`<i class="tk ${on?'on':''}" style="${on?`background:${value>goal&&i>=g?overColor:color}`:''}"></i>`;}
  return `<div class="score" aria-label="${label}">
    <div class="bignum ${over?'over':''}"><span class="num" style="color:${over?overColor:color}" data-tween="${key}" data-to="${Math.round(num)}">${fmt(num)}</span>
      <span class="unit"><span class="mono">${cap1}</span><span class="mono">${cap2}</span></span></div>
    <div class="meter" data-ticks="${key}" data-lit="${lit}">${ticks}${value>goal?`<span class="goalmark" style="left:calc(${g/TICKS*100}% - 1px)"></span>`:''}</div>
    <div class="meter-legend mono-n"><span>${left}</span><span>${right}</span></div>
  </div>`;
}

/* the AI composer: one field, actions inside it, examples cycling in the placeholder */
function composer({id,examples,chips=[],camera=false,label}){
  return `<div class="composer" id="${id}Box">
    <span class="cp-spark">${icon('spark',18,2)}</span>
    <input id="${id}" placeholder="${esc(examples[0])}" autocomplete="off" enterkeyhint="go" aria-label="${label}">
    ${camera?`<button class="cp-btn" id="${id}Cam" aria-label="Log from a photo">${icon('camera',20)}</button>`:''}
    <button class="cp-send" id="${id}Btn" aria-label="Estimate" disabled>${icon('right',20,2.4)}</button>
  </div>
  ${chips.length?`<div class="cp-try"><span class="mono">Try</span>${chips.map(([t,v])=>`<button class="cp-chip" data-ex="${esc(v)}">${esc(t)}</button>`).join('')}</div>`:''}`;
}
let _phT=null;
function wireComposer(id,examples,onRun){
  const inp=$(id),btn=$(id+'Btn'),box=$(id+'Box');
  const sync=()=>{const has=!!inp.value.trim();btn.disabled=!has;box.classList.toggle('has',has);};
  inp.oninput=sync;sync();
  const run=()=>{const v=inp.value.trim();if(v)onRun(v);};
  btn.onclick=run;inp.onkeydown=e=>{if(e.key==='Enter')run();};
  /* rotate the placeholder through real examples while the field is empty and idle */
  clearInterval(_phT);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&examples.length>1){let i=0;
    _phT=setInterval(()=>{if(!document.body.contains(inp)){clearInterval(_phT);return;}
      if(inp.value||document.activeElement===inp)return;
      box.classList.add('swap-ph');setTimeout(()=>{i=(i+1)%examples.length;inp.placeholder=examples[i];box.classList.remove('swap-ph');},220);},3200);}
}

/* ---------------- DIET ---------------- */
function renderToday(){
  const p=state.profile,t=calc(p),rec=dayRec(),e=eaten(),k=viewKey();
  const left=t.target-e.cal,over=left<0;
  const nudge=todayNudge(t,e);
  screen.innerHTML=`<div class="page">
    ${dayNav()}
    ${pastNote()}
    <div class="swap">
    ${scoreboard({num:Math.abs(left),cap1:'kcal',cap2:over?'over':'left',value:e.cal,goal:t.target,color:'var(--volt)',key:'kleft',over,
      left:`<b>${fmt(e.cal)}</b> eaten`,right:`goal <b>${fmt(t.target)}</b>`,label:over?fmt(-left)+' kcal over goal':fmt(left)+' kcal left'})}
    <div class="mcards">
      ${mcard('Protein',e.protein,t.protein,'var(--protein)')}
      ${mcard('Carbs',e.carbs,t.carbs,'var(--carbs)')}
      ${mcard('Fat',e.fat,t.fat,'var(--fat)')}
    </div>

    <section class="section"><div class="section-head"><h2 class="h2">Log with AI</h2><span class="mono-n mute">type or snap</span></div>
      ${composer({id:'aiFood',camera:true,label:'Describe what you ate',examples:FOOD_EXAMPLES,
        chips:[['2 eggs + banana','2 boiled eggs and a banana'],['rajma chawal','plate of rajma chawal'],['paneer tikka','paneer tikka 200g']]})}
    </section>

    <section class="section"><div class="section-head"><h2 class="h2">Eaten</h2><button class="link" id="manualAdd">${icon('plus',15,2.2)} Add manually</button></div>
      ${eatenList(rec,k)}</section>

    <section class="section"><div class="section-head"><h2 class="h2">Water</h2></div>${waterCard()}</section>

    <section class="section"><div class="section-head"><h2 class="h2">For you</h2><button class="link" id="aiSuggest">${icon('spark',15,2)} Refresh with AI</button></div>
      ${nudge?`<p class="sugnote">${nudge.html}</p>`:''}
      <div class="listcard" id="sugg"></div></section>

    <section class="section"><div class="section-head"><h2 class="h2">Calorie budget</h2></div>
      <div class="listcard">
        <div class="brow"><span class="bl"><i style="background:var(--ink-2)"></i>Daily goal</span><span class="num num-s">${fmt(t.target)}</span></div>
        <div class="brow"><span class="bl"><i style="background:var(--volt)"></i>Eaten</span><span class="num num-s">${e.cal?'−':''}${fmt(e.cal)}</span></div>
        <div class="brow total"><span class="bl">${over?'Over by':'Remaining'}</span><span class="num" style="color:${over?'var(--fat)':'var(--volt)'}">${fmt(Math.abs(left))}</span></div>
      </div>
      <p class="note center" style="margin-top:12px">${t.adj?`On plan: ${t.adj<0?'losing':'gaining'} ≈ ${t.weeklyKg.toFixed(2)} kg/week · maintenance ${fmt(t.maintenance)} kcal`:`Maintenance ${fmt(t.maintenance)} kcal`}</p>
    </section>
    </div>
  </div>`;
  wireDayNav();
  onSwipe(screen.querySelector('.score'),{onEnd:dx=>{if(dx>70)shiftDay(-1);else if(dx<-70&&!isViewingToday())shiftDay(1);}});
  wireEaten();
  renderSugg(t,left);
  wireWater();
  $('manualAdd').onclick=()=>openLogSheet({});
  wireComposer('aiFood',FOOD_EXAMPLES,v=>openLogSheet({aiText:v}));
  $('aiFoodCam').onclick=()=>openLogSheet({way:'photo'});
  screen.querySelectorAll('[data-ex]').forEach(c=>c.onclick=()=>openLogSheet({aiText:c.dataset.ex}));
  $('aiSuggest').onclick=()=>aiSuggestMeals(t,left);
}
function mcard(label,val,goal,c){
  const pct=goal?Math.min(val/goal,1)*100:0;
  return `<div class="mcard"><span class="mono">${label}</span>
    <div class="v"><span class="num" data-tween="m-${label}" data-to="${Math.round(val)}">${Math.round(val)}</span><span class="of">/${goal}g</span></div>
    <div class="bar"><i data-w="m-${label}" style="width:${pct}%;background:${c}"></i></div></div>`;
}

/* the Eaten list — grouped by meal inside one card */
function eatenList(rec,k){
  if(!rec.log.length){
    const m=isViewingToday()?mealNow():'lunch',prev=lastMeal(m,k);
    return `<div class="listcard"><div class="empty">Nothing logged yet. Use AI above or add manually.
      ${prev?`<div><button class="ghostrow" data-repeat="${m}">${icon('repeat',15)} Same ${mealTitle(m).toLowerCase()} as ${relDay(prev.key)}<span class="mono-n">${fmt(prev.cal)}</span></button></div>`:''}</div></div>`;
  }
  const groups=MEALS.map(m=>m.k).concat(['other']).map(m=>({m,items:rec.log.map((f,i)=>({f,i})).filter(x=>mealOf(x.f)===m)})).filter(g=>g.items.length);
  return `<div class="listcard">${groups.map(({m,items})=>{
    const cal=items.reduce((s,x)=>s+x.f.cal*(+x.f.qty||1),0);
    const ft=items.map(x=>x.f.t).filter(Boolean).sort()[0];
    const time=ft&&dkey(ft)===k?new Date(ft).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'}):'';
    return `<div class="mgroup"><div class="mgroup-h"><span class="mono"><i class="sw" style="background:${mealColor(m)}"></i>${m==='other'?'Unsorted':mealTitle(m)}${time?` · ${time}`:''}</span><span class="mono-n">${fmt(cal)} kcal</span></div>
      ${items.map(({f,i})=>`<div class="item" data-i="${i}">
        <div class="del" aria-hidden="true">Remove</div>
        <div class="face" role="button" tabindex="0" aria-label="${esc(f.name)}, ${fmt(f.cal*(+f.qty||1))} kcal. Edit">
          ${vmark(f.diet)}
          <div class="txt"><div class="nm">${esc(f.name)}</div><div class="sub">${(+f.qty||1)!==1?`<span class="qty">${qtyTxt(f.qty)}</span>`:''}${pcf((f.p||0)*(+f.qty||1),(f.c||0)*(+f.qty||1),(f.fat||0)*(+f.qty||1))}</div></div>
          <span class="kc num num-xs">${fmt(f.cal*(+f.qty||1))}</span>
        </div></div>`).join('')}</div>`;}).join('')}</div>`;
}
function wireEaten(){
  screen.querySelectorAll('[data-repeat]').forEach(b=>b.onclick=()=>repeatMeal(b.dataset.repeat));
  screen.querySelectorAll('.item').forEach(el=>{
    const face=el.querySelector('.face'),i=+el.dataset.i;
    face.onclick=()=>openItemSheet(i);
    face.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openItemSheet(i);}};
    onSwipe(face,{onMove:dx=>{el.classList.add('swiping');face.style.transition='none';face.style.transform=`translateX(${Math.min(0,dx)}px)`;},
      onEnd:dx=>{face.style.transition='';if(dx<-90){face.style.transform='translateX(-100%)';buzz(10);setTimeout(()=>removeItem(i),180);}else{face.style.transform='';setTimeout(()=>el.classList.remove('swiping'),300);}}});
  });
}

function waterCard(){
  const wg=waterGoal(),water=dayRec().water;
  return `<div class="listcard watercard">
    <div class="waterhead"><div><span class="num" data-tween="water" data-to="${water}">${water}</span><span class="of">/ ${wg} glasses</span></div><span class="mono-n mute">${+(water*0.25).toFixed(2)} of ${+(wg*0.25).toFixed(2)} L</span></div>
    <div class="glasses" id="glasses">${Array.from({length:Math.max(wg,water)},(_,i)=>`<button class="gl ${i<water?'full':''}" data-i="${i}" aria-label="${i<water?'Remove':'Drink'} glass ${i+1}" aria-pressed="${i<water}"></button>`).join('')}</div>
  </div>`;
}
function wireWater(){$('glasses').querySelectorAll('.gl').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,rec=dayRec();rec.water=(rec.water===i+1)?i:i+1;buzz(6);save();render();});}

/* For you: protein-first picks that fit what's left (or AI's, once asked) */
function renderSugg(t,left){
  const box=$('sugg');
  const ai=_aiSugg&&_aiSugg.key===todayKey();
  let pool=ai?_aiSugg.items:FOODS.filter(f=>canEat(f.diet)).filter(f=>f.cal<=Math.max(left,200)).sort((a,b)=>b.p-a.p);
  const tip=!ai&&todayNudge(t,eaten());if(tip&&tip.food)pool=[tip.food,...pool.filter(f=>f.name!==tip.food.name)];
  const limit=_suggOpen?12:4,picks=pool.slice(0,limit);
  if(!picks.length){box.innerHTML=`<div class="empty">Goal reached — nice. A cup of curd is a light top-up.</div>`;return;}
  box.innerHTML=picks.map((f,i)=>`<div class="row">${vmark(f.diet||'veg')}<div class="txt"><div class="nm">${esc(f.name)}</div><div class="mt">${f.cal} kcal · ${f.p}g protein</div></div><button class="addmini" data-s="${i}">Add</button></div>`).join('')
    +(pool.length>limit&&!_suggOpen?`<button class="more" id="moreSugg">View ${Math.min(pool.length-limit,8)} more</button>`:'');
  box.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{b.classList.add('done');b.textContent='Added';quickAdd(picks[+b.dataset.s],mealNow());});
  if($('moreSugg'))$('moreSugg').onclick=()=>{_suggOpen=true;renderSugg(t,left);};
}
async function aiSuggestMeals(t,left){
  const box=$('sugg');
  const proteinLeft=Math.max(Math.round(t.protein-eaten().protein),0);
  const goalText={lose:'lose fat',gain:'build muscle',recomp:'lose fat and build muscle',maintain:'maintain weight'}[state.profile.goal]||'reach their goal';
  box.innerHTML=`<div class="row"><span class="thinking" style="margin:0"><span class="dots"><i></i><i></i><i></i></span>Finding ${state.profile.diet==='nonveg'?'':state.profile.diet+' '}meals that fit what's left…</span></div>`;
  try{
    const out=await askClaude(`You are a friendly nutrition coach. Suggest 6 specific ${state.profile.diet} foods or simple Indian-friendly meals to help the person ${goalText} today.
Diet rule: veg = no egg/meat; egg = veg + eggs ok; nonveg = anything.
They have about ${Math.round(Math.max(left,0))} kcal and ${proteinLeft} g protein left today. Prefer high-protein, satisfying options that fit within the remaining calories. Vary the suggestions.
Respond with ONLY a JSON array (no markdown, no commentary). Each element:
{"name": short label with portion (e.g. "Grilled chicken 150g"), "cal": number, "p": number, "c": number, "fat": number, "diet": "veg"|"egg"|"nonveg"}.`);
    const items=parseJSON(out).slice(0,8).filter(x=>x&&x.name&&x.cal).map(x=>fillMacros({name:String(x.name),cal:Math.round(+x.cal),p:Math.round(+x.p||0),c:x.c!=null?Math.round(+x.c):null,fat:x.fat!=null?Math.round(+x.fat):null,diet:['veg','egg','nonveg'].includes(x.diet)?x.diet:'veg'}));
    if(!items.length)throw new Error('empty');
    _aiSugg={key:todayKey(),items};_suggOpen=true;renderSugg(t,left);toast('Fresh ideas from AI');
  }catch(err){_aiSugg=null;renderSugg(t,left);toast("AI's busy — showing smart picks instead");}
}

/* one-tap add / remove / repeat (all undoable) */
function quickAdd(f,meal){
  if(!f)return;const key=viewKey();
  const entry=logFood(f,{meal,src:'suggest',key});save();buzz(10);
  setTimeout(()=>render({flash:entry}),260);
  toast(`Added ${f.name}`,{undo:()=>{unlog(entry,key);save();render();}});
}
function removeItem(i){
  const key=viewKey(),L=dayRec(key).log,f=L[i];if(!f)return;L.splice(i,1);save();render();
  toast('Removed '+f.name,{undo:()=>{dayRec(key).log.splice(i,0,f);save();render({flash:f});}});
}
function repeatMeal(m){
  const key=viewKey(),prev=lastMeal(m,key);if(!prev)return;
  const added=prev.items.map(f=>logFood(f,{meal:m,qty:+f.qty||1,src:'repeat',key}));
  save();buzz(12);render({flash:added});
  toast(`${added.length} item${added.length>1?'s':''} from ${relDay(prev.key)}`,{undo:()=>{added.forEach(x=>unlog(x,key));save();render();}});
}

/* ---------------- TRAIN ---------------- */
function renderTrain(){
  const t=calc(state.profile),burnt=burntToday(),goal=t.burnGoal,left=Math.max(goal-burnt,0),reached=burnt>=goal;
  const X=dayRec().exercises;
  screen.innerHTML=`<div class="page">
    ${dayNav()}
    ${pastNote()}
    <div class="swap">
    ${scoreboard({num:burnt,cap1:'kcal',cap2:'burned',value:burnt,goal,color:burnt?'var(--fat)':'var(--raise)',overColor:'#FFB199',key:'burn',
      left:reached?'<b>Goal reached</b> — nice work':burnt?`<b>${fmt(left)}</b> left to burn`:'No workout yet today',right:`goal <b>${fmt(goal)}</b>`,label:`${burnt} of ${goal} kcal burned`})}

    <section class="section"><div class="section-head"><h2 class="h2">Log with AI</h2><span class="mono-n mute">say what you did</span></div>
      ${composer({id:'aiEx',label:'Describe your workout',examples:WORKOUT_EXAMPLES,
        chips:[['30 min run','ran 30 minutes'],['gym, 1 hr','gym workout for an hour'],['10k steps','walked 10,000 steps']]})}
    </section>

    <section class="section"><div class="section-head"><h2 class="h2">Exercises</h2><button class="link" id="manualEx">${icon('plus',15,2.2)} Add manually</button></div>
      <div class="listcard">${X.length?X.map((x,i)=>`<div class="row"><span style="display:flex;color:var(--fat)">${icon('move',20)}</span><div class="txt"><div class="nm">${esc(x.name)}</div><div class="mt">${x.minutes} min</div></div><span class="num num-xs">${x.burnt}</span><button class="rm" data-ex="${i}" aria-label="Remove ${esc(x.name)}">${icon('close',16)}</button></div>`).join('')
        :`<div class="empty">No workout logged. Use AI above or add manually.</div>`}</div>
      <p class="note center" style="margin-top:12px">Burned calories are tracked here, not added back to your food budget.</p>
    </section>
    </div>
  </div>`;
  wireDayNav();
  $('manualEx').onclick=()=>openLogSheet({mode:'workout'});
  wireComposer('aiEx',WORKOUT_EXAMPLES,v=>openLogSheet({mode:'workout',aiText:v}));
  screen.querySelectorAll('[data-ex]').forEach(c=>c.onclick=()=>openLogSheet({mode:'workout',aiText:c.dataset.ex}));
  screen.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{const L=dayRec().exercises,i=+b.dataset.ex,x=L[i];L.splice(i,1);save();render();
    toast('Removed '+x.name,{undo:()=>{dayRec().exercises.splice(i,0,x);save();render();}});});
}

/* ---------------- YOU ---------------- */
function greeting(){const h=new Date().getHours();return h<5?'Up late':h<12?'Good morning':h<17?'Good afternoon':'Good evening';}
function userLevel(){
  const d=activeDays().length;
  const L=[[0,'Newbie'],[3,'Warming up'],[7,'On a roll'],[14,'Consistent'],[30,'Committed'],[60,'Unstoppable'],[100,'Legend']];
  let i=0;for(let k=0;k<L.length;k++){if(d>=L[k][0])i=k;}
  const cur=L[i],nxt=L[i+1]||null;
  const pct=nxt?Math.min(100,Math.round((d-cur[0])/(nxt[0]-cur[0])*100)):100;
  return {days:d,t:cur[1],next:nxt?nxt[1]:null,toNext:nxt?nxt[0]-d:0,pct};
}
function renderYou(){
  const p=state.profile,t=calc(p);
  const ws=weightSeries();const cur=ws.length?ws[ws.length-1].kg:p.weight;const start=ws.length?ws[0].kg:p.weight;
  const change=+(cur-start).toFixed(1),toTarget=p.target?+(cur-p.target).toFixed(1):null;
  const u=(typeof userInfo==='function')?userInfo():null;
  const installable=!!window.deferredPrompt;
  const streak=getStreak(),logged=activeDays().length,lvl=userLevel();
  const initial=((u?u.name:'Y')||'Y').trim().charAt(0).toUpperCase();
  const d30=trendChange(30);
  screen.innerHTML=`<div class="page you">
    <div class="me">
      <div class="avatar">${u&&u.avatar?`<img src="${esc(u.avatar)}" alt="" referrerpolicy="no-referrer">`:u?initial:icon('you',28,1.8)}</div>
      <div class="me-txt"><span class="mono greet">${greeting()}</span><div class="me-name">${esc(u?u.name:'Guest')}</div>
        <div class="me-sub">${esc(u?u.email:(CLOUD?'Not signed in':'On this device'))}</div></div>
      <button class="iconbtn menu-btn" id="youMenu" aria-label="Options" aria-haspopup="dialog">${icon('dots',20,2.2)}</button>
    </div>
    <div class="tags">
      <span class="pill">${vmark(p.diet)} ${{veg:'Veg',egg:'Eggetarian',nonveg:'Non-veg'}[p.diet]}</span>
      <span class="pill">${GOALS[p.goal].t}</span>
      ${CLOUD&&currentUser?`<span class="pill ok">● Synced</span>`:''}
    </div>

    <div class="ledger">
      <div><span class="num" style="color:var(--volt)">${streak}</span><span class="mono">Day streak</span></div>
      <div><span class="num">${logged}</span><span class="mono">Days logged</span></div>
      <div><span class="lvl">${lvl.t}</span><span class="mono">Your level</span></div>
    </div>
    <div class="levelbar"><i data-w="lvl" style="width:${lvl.pct}%"></i></div>
    <div class="levelrow"><span>${lvl.next?`<b>${lvl.toNext}</b> more day${lvl.toNext===1?'':'s'} to <b>${lvl.next}</b>`:'Max level — legend'}</span><span class="mono-n">${lvl.pct}%</span></div>

    <section class="section"><div class="section-head"><h2 class="h2">Daily plan</h2><button class="link" id="editGoal2">${icon('pen',15,2)} Edit</button></div>
      <div class="ledger tight">
        <div><span class="num">${fmt(t.target)}</span><span class="mono">kcal</span></div>
        <div><span class="num" style="color:var(--protein)">${t.protein}<small>g</small></span><span class="mono">Protein</span></div>
        <div><span class="num">${t.bmi}</span><span class="mono">BMI</span></div>
      </div>
    </section>

    ${!CLOUD?`<div class="banner" style="margin-top:20px">Cloud sync is off. Add your Supabase keys in <b>js/config.js</b> to turn on Google sign-in and sync across devices.</div>`:''}

    <section class="section"><div class="section-head"><h2 class="h2">Weight</h2><button class="link" id="logW">${icon('plus',15,2.2)} Log weight</button></div>
      <div class="wtop">
        <div><div><span class="num">${cur}</span><span class="u">kg</span></div>
          <div class="sub">${change===0?'No change yet':(change>0?'+':'−')+Math.abs(change)+' kg since start'}${d30!=null?` · <span class="${d30<0?'down':d30>0?'up':''}">${d30>0?'+':d30<0?'−':''}${Math.abs(d30)} kg this month</span>`:''}</div></div>
        ${p.target?`<div class="tg"><span class="mono">Target</span><div class="num">${p.target}<span class="u">kg</span></div><div class="sub">${toTarget===0?'Reached':Math.abs(toTarget)+' kg to go'}</div></div>`:''}
      </div>
      <div class="chart" id="wChart">${weightChart(ws,p,{H:150})}</div>
    </section>

    <p class="note center" style="margin-top:26px">${CLOUD&&currentUser?'Your data is securely synced to your account.':'Your data is stored on this device.'}</p>
  </div>`;
  $('editGoal2').onclick=()=>onboarding(true);
  $('logW').onclick=openWeightSheet;
  wireWeightChart();
  $('youMenu').onclick=openYouMenu;
}
/* options (••• top right of the profile): settings, account, data — as a bottom sheet */
function openYouMenu(){
  const installable=!!window.deferredPrompt,u=(typeof userInfo==='function')?userInfo():null;
  openSheet(`<div class="sheet-head"><div><span class="mono mute">${esc(u?u.email:'Guest · this device')}</span><div class="title-s" style="margin-top:4px">Options</div></div></div>
    <div class="optlist" role="menu">
      <button role="menuitem" data-a="goal"><span class="ic">${icon('target',20)}</span><span class="t">Edit goal & stats<small>Calories, macros, weight goal</small></span>${icon('right',18)}</button>
      ${installable?`<button role="menuitem" data-a="install"><span class="ic">${icon('phone',20)}</span><span class="t">Install app<small>Add Kalo to your home screen</small></span>${icon('right',18)}</button>`:''}
      <button role="menuitem" data-a="export"><span class="ic">${icon('download',20)}</span><span class="t">Export my data<small>Download everything as JSON</small></span>${icon('right',18)}</button>
    </div>
    <div class="optlist" role="menu" style="margin-top:10px">
      ${CLOUD&&currentUser?`<button role="menuitem" data-a="out"><span class="ic">${icon('out',20)}</span><span class="t">Log out</span></button>`:''}
      ${CLOUD&&!currentUser?`<button role="menuitem" data-a="in"><span class="ic">${icon('key',20)}</span><span class="t">Sign in with Google<small>Sync across your devices</small></span>${icon('right',18)}</button>`:''}
      <button role="menuitem" data-a="reset" class="danger"><span class="ic">${icon('trash',20)}</span><span class="t">Reset everything</span></button>
    </div>
    <p class="note center" style="margin-top:14px">${CLOUD&&currentUser?'Your data is synced to your account.':'Your data is stored on this device.'}</p>`);
  const act={
    goal:()=>onboarding(true),
    export:exportData,
    install:async()=>{if(!window.deferredPrompt)return;window.deferredPrompt.prompt();await window.deferredPrompt.userChoice;window.deferredPrompt=null;render();},
    out:async()=>{if(confirm('Log out of Kalo?\n\nYour data stays synced to your account — it will all be here when you sign back in.')){toast('Logging out…');try{await cloudSignOut();}catch(e){}location.reload();}},
    in:()=>cloudSignInGoogle(),
    reset:()=>{if(confirm('This erases your profile, logs and weight history. Continue?')){state=fresh();state.viewDate=todayKey();save();render();}},
  };
  sheet.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{closeSheet();act[b.dataset.a]();});
}

function exportData(){
  try{
    const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob);const a=document.createElement('a');
    a.href=url;a.download='kalo-backup-'+todayKey()+'.json';document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }catch(e){alert('Export not available here.');}
}
