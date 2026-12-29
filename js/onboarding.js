/* ============================================================
   Kalo — onboarding wizard (also reused to edit goal & stats)
   onboarding(true) runs in edit mode from the You tab.
   The maths and stored fields are unchanged; only the UI moved.
   ============================================================ */
function onboarding(edit){
  const d=edit?{...state.profile}:{sex:'male',diet:'veg',activity:'moderate',goal:'maintain',pace:'steady'};
  let step=edit?1:0;
  const steps=['welcome','about','body','activity','goal','plan'];
  showNav(false);screen.className='scroll plain';

  function show(){screen.scrollTop=0;({welcome:wWelcome,about:wAbout,body:wBody,activity:wActivity,goal:wGoal,plan:wPlan}[steps[step]])();}
  const bar=()=>`<div class="prog" aria-label="Step ${step} of 5">${steps.slice(1).map((_,i)=>`<i class="${i<step?'on':''}"></i>`).join('')}</div>`;
  const head=(k,t,l)=>`<div class="stephead"><span class="mono">${k}</span><h1 class="title">${t}</h1>${l?`<p class="lede">${l}</p>`:''}</div>`;
  const foot=(label)=>`<div class="foot"><button class="btn btn-ink block" id="next">${label}</button><button class="btn btn-quiet block" id="back">${step<=1&&edit?'Cancel':'Back'}</button></div>`;
  const err=(id,msg)=>{const el=$(id);el.setAttribute('aria-invalid','true');let e=el.parentNode.querySelector('.err');if(!e){e=document.createElement('div');e.className='err';el.parentNode.appendChild(e);}e.textContent=msg;el.focus();};
  /* a group of option buttons that sets d[key] */
  const choose=(id,key,after)=>{$(id).onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;d[key]=b.dataset.v;$(id).querySelectorAll('[data-v]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b);});after&&after();};};
  function wire(onNext){
    if($('next'))$('next').onclick=onNext;
    if($('back'))$('back').onclick=()=>{ if(step<=1&&edit){state.tab='you';render();return;} step--; show(); };
  }

  function wWelcome(){
    screen.innerHTML=`<div class="ob night">
      <div style="flex:1;display:flex;flex-direction:column;justify-content:center">
        <span class="mono" style="color:var(--night-mute)">Set up · about a minute</span>
        <div class="wordmark" style="font-size:104px;margin-top:18px">kalo<span class="dot" aria-hidden="true"></span></div>
        <p class="lede" style="color:var(--night-mute);margin-top:22px;max-width:310px;font-size:18px">A daily number built for your body and goal — then logging fast enough that you'll actually keep doing it.</p>
        <div style="margin-top:36px;display:flex;flex-direction:column;gap:16px">
          ${[['01','Your calorie and protein targets'],['02','Log by search, a sentence, or a photo'],['03','Patterns from your own weeks']].map(([n,t])=>`<div style="display:flex;gap:16px;align-items:baseline"><span class="mono" style="color:var(--volt)">${n}</span><span style="font-size:16px">${t}</span></div>`).join('')}
        </div>
      </div>
      <button class="btn btn-volt block" id="next" style="margin-top:28px">Get started</button></div>`;
    wire(()=>{step++;show();});
  }
  function wAbout(){
    screen.innerHTML=`<div class="ob">${bar()}${head('About you','Who’s eating?','This tunes your daily calorie target.')}
      <div class="body">
        <div class="fld"><span class="mono">I am</span><div class="segc" id="sexSeg"><button data-v="male" class="${d.sex==='male'?'on':''}">Male</button><button data-v="female" class="${d.sex==='female'?'on':''}">Female</button></div></div>
        <div class="fld"><span class="mono">I eat</span><div class="segc" id="dietSeg"><button data-v="veg" class="${d.diet==='veg'?'on':''}">Veg</button><button data-v="egg" class="${d.diet==='egg'?'on':''}">Eggetarian</button><button data-v="nonveg" class="${d.diet==='nonveg'?'on':''}">Non-veg</button></div></div>
        <div class="fld"><span class="mono">Age</span><input id="age" type="number" inputmode="numeric" placeholder="26" value="${d.age||''}"></div>
      </div>${foot('Continue')}</div>`;
    choose('sexSeg','sex');choose('dietSeg','diet');
    wire(()=>{const a=+$('age').value;if(!a||a<10||a>100){err('age','Enter an age between 10 and 100.');return;}d.age=a;step++;show();});
  }
  function wBody(){
    let hUnit=d.heightUnit||'cm';
    const toFtIn=cm=>{const ti=cm/2.54;const ft=Math.floor(ti/12);return {ft,inch:Math.round(ti-ft*12)};};
    const captureH=()=>{
      if(hUnit==='cm'){const v=+(($('hcm')||{}).value);if(v)d.height=v;}
      else{const ft=+(($('hft')||{}).value||0),inch=+(($('hin')||{}).value||0);if(ft||inch)d.height=Math.round((ft*12+inch)*2.54);}
    };
    const paint=()=>{
      const hi=d.height?toFtIn(d.height):{ft:'',inch:''};
      screen.innerHTML=`<div class="ob">${bar()}${head('Your body','Height & weight','Used for your energy needs. Private to your account.')}
        <div class="body">
          <div class="fld"><div class="prow" style="margin-bottom:8px"><span class="mono mute">Height</span>
            <div class="unitseg" id="hUnit"><button data-v="cm" class="${hUnit==='cm'?'on':''}">cm</button><button data-v="ft" class="${hUnit==='ft'?'on':''}">ft / in</button></div></div>
            ${hUnit==='cm'
              ?`<input id="hcm" type="number" inputmode="numeric" placeholder="172" value="${d.height||''}">`
              :`<div class="grid2"><input id="hft" type="number" inputmode="numeric" placeholder="5 ft" value="${hi.ft||''}"><input id="hin" type="number" inputmode="numeric" placeholder="8 in" value="${hi.inch!==''?hi.inch:''}"></div>`}
          </div>
          <div class="fld"><span class="mono">Weight · kg</span><input id="weight" type="number" inputmode="decimal" placeholder="70" value="${d.weight||''}"></div>
        </div>${foot('Continue')}</div>`;
      $('hUnit').onclick=e=>{const b=e.target.closest('button');if(!b||b.dataset.v===hUnit)return;captureH();hUnit=b.dataset.v;paint();};
      wire(()=>{captureH();const h=d.height,w=+$('weight').value;
        if(!h||h<100||h>250){err(hUnit==='cm'?'hcm':'hft','Enter a height between 100 and 250 cm.');return;}
        if(!w||w<25||w>300){err('weight','Enter a weight between 25 and 300 kg.');return;}
        d.weight=w;d.heightUnit=hUnit;step++;show();});
    };
    paint();
  }
  function wActivity(){
    screen.innerHTML=`<div class="ob">${bar()}${head('Activity','How active are you?','Day to day, not just workouts.')}
      <div class="body"><div class="opts" id="actSeg">${Object.entries(ACTIVITY).map(([k,v])=>`<button class="opt ${d.activity===k?'on':''}" data-v="${k}"><span class="t">${v.split(' — ')[0]}</span>${v.includes('—')?`<span class="d">${v.split('— ')[1]}</span>`:''}</button>`).join('')}</div></div>
      ${foot('Continue')}</div>`;
    choose('actSeg','activity');
    wire(()=>{step++;show();});
  }
  function wGoal(){
    const sync=()=>{$('targetField').style.display=(d.goal==='lose'||d.goal==='gain')?'block':'none';$('paceField').style.display=(d.goal==='maintain')?'none':'block';};
    screen.innerHTML=`<div class="ob">${bar()}${head('Goal','What are you after?','You can change this anytime.')}
      <div class="body">
        <div class="opts" id="goalSeg">${Object.entries(GOALS).map(([k,g])=>`<button class="opt ${d.goal===k?'on':''}" data-v="${k}"><span class="t">${g.t}</span><span class="d">${g.d}</span></button>`).join('')}</div>
        <div class="fld" id="paceField" style="display:none;margin-top:22px"><span class="mono">Pace</span><div class="segc" id="paceSeg">
          <button data-v="relaxed" class="${d.pace==='relaxed'?'on':''}">Relaxed</button><button data-v="steady" class="${d.pace==='steady'?'on':''}">Steady</button><button data-v="aggressive" class="${d.pace==='aggressive'?'on':''}">Fast</button></div></div>
        <div class="fld" id="targetField" style="display:none"><span class="mono">Target weight · kg (optional)</span><input id="target" type="number" inputmode="decimal" placeholder="e.g. 65" value="${d.target||''}"></div>
      </div>${foot('See my plan')}</div>`;
    choose('goalSeg','goal',sync);choose('paceSeg','pace');
    sync();
    wire(()=>{d.target=(d.goal==='lose'||d.goal==='gain')&&+$('target').value?+$('target').value:null;if(d.goal==='maintain')d.pace='steady';step++;show();});
  }
  function wPlan(){
    const t=calc(d);
    const proj=t.adj?`${t.adj<0?'Losing':'Gaining'} about ${t.weeklyKg.toFixed(2)} kg a week${t.weeks?`, reaching ${d.target} kg in roughly ${t.weeks} weeks`:''}.`:'Holding your current weight.';
    screen.innerHTML=`<div class="ob night">${bar().replace('class="prog"','class="prog" style="opacity:.5"')}
      <div class="stephead"><span class="mono" style="color:var(--night-mute)">${GOALS[d.goal].t}</span><h1 class="title" style="margin-top:10px">Your daily plan</h1></div>
      <div class="body">
        <div class="bignum"><span class="num num-xl" style="color:var(--volt)" id="planN">${fmt(t.target)}</span><span class="unit"><span class="mono">kcal</span><span class="mono">a day</span></span></div>
        <div class="macros">
          <div class="macro"><span class="mono">Protein</span><div class="v"><span class="num num-m" style="color:var(--protein-night)">${t.protein}</span><span class="of">g</span></div></div>
          <div class="macro"><span class="mono">Carbs</span><div class="v"><span class="num num-m" style="color:var(--carbs-night)">${t.carbs}</span><span class="of">g</span></div></div>
          <div class="macro"><span class="mono">Fat</span><div class="v"><span class="num num-m" style="color:var(--fat-night)">${t.fat}</span><span class="of">g</span></div></div>
        </div>
        <p class="lede" style="color:var(--night-mute);margin-top:30px">${proj} Your body burns about <b style="color:#fff;font-weight:600">${fmt(t.maintenance)} kcal</b> a day; BMI ${t.bmi}.</p>
      </div>
      <div class="foot"><button class="btn btn-volt block" id="next">${edit?'Save plan':'Start tracking'}</button><button class="btn btn-quiet block" id="back" style="color:var(--night-mute)">Back</button></div></div>`;
    /* count up to the number once */
    const el=$('planN'),to=t.target,t0=performance.now();
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const st=n=>{const k=Math.min(1,(n-t0)/700),e=1-Math.pow(1-k,3);el.textContent=fmt(to*e);if(k<1)requestAnimationFrame(st);};requestAnimationFrame(st);}
    wire(()=>{
      const firstWeight=!state.weights||state.weights.length===0;
      state.profile=d;
      if(firstWeight)state.weights=[{date:todayKey(),kg:d.weight}];
      state.tab=edit?'you':'today';state.viewDate=todayKey();save();render();
      if(edit)toast('Plan updated');
    });
  }
  show();
}
