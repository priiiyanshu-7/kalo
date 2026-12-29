/* ============================================================
   Kalo — sheets: the log sheet (food, AI text/photo, custom,
   workouts), the item editor, the re-log sheet, weight entry.
   ============================================================ */

const QUICKQ=[0.5,1,1.5,2,3];
const scaleF=(f,q)=>({cal:f.cal*q,p:(f.p||0)*q,c:(f.c||0)*q,fat:(f.fat||0)*q});

/* ---- portion editor: shared by search rows, item edit and re-log ---- */
function portionMarkup(f,qty){
  const v=scaleF(f,qty);
  return `<div class="portion">
    <div class="prow"><div class="quickq">${QUICKQ.map(q=>`<button data-q="${q}" class="${q===qty?'on':''}" aria-label="${q} servings">${qtyTxt(q).slice(1)}</button>`).join('')}</div></div>
    <div class="grid4">
      <div><span class="mono">kcal</span><span class="num num-s" data-pv="cal">${fmt(v.cal)}</span></div>
      <div><span class="mono" style="color:var(--protein)">Protein</span><span class="num num-s" data-pv="p">${Math.round(v.p)}g</span></div>
      <div><span class="mono" style="color:var(--carbs)">Carbs</span><span class="num num-s" data-pv="c">${Math.round(v.c)}g</span></div>
      <div><span class="mono" style="color:var(--fat)">Fat</span><span class="num num-s" data-pv="fat">${Math.round(v.fat)}g</span></div>
    </div>
    <div class="prow"><div class="stepper">
        <button data-st="-1" aria-label="Less">${icon('minus',18,2.2)}</button>
        <div class="val"><span class="num num-s" data-pv="q">${qtyTxt(qty)}</span><span class="mono">serving</span></div>
        <button data-st="1" aria-label="More">${icon('plus',18,2.2)}</button></div>
      <span class="pslot"></span></div>
  </div>`;
}
function wirePortion(root,f,get,set){
  const paint=()=>{const q=get(),v=scaleF(f,q);
    root.querySelector('[data-pv=cal]').textContent=fmt(v.cal);
    root.querySelector('[data-pv=p]').textContent=Math.round(v.p)+'g';
    root.querySelector('[data-pv=c]').textContent=Math.round(v.c)+'g';
    root.querySelector('[data-pv=fat]').textContent=Math.round(v.fat)+'g';
    root.querySelector('[data-pv=q]').textContent=qtyTxt(q);
    root.querySelectorAll('[data-q]').forEach(b=>b.classList.toggle('on',+b.dataset.q===q));
    root.querySelector('[data-st="-1"]').disabled=q<=0.25;};
  root.querySelectorAll('[data-q]').forEach(b=>b.onclick=e=>{e.stopPropagation();set(+b.dataset.q);buzz(5);paint();});
  root.querySelectorAll('[data-st]').forEach(b=>b.onclick=e=>{e.stopPropagation();const q=get(),d=+b.dataset.st;
    const n=d>0?(q<1?q+0.25:q+0.5):(q<=1?q-0.25:q-0.5);set(Math.max(0.25,Math.min(20,n)));buzz(5);paint();});
  paint();
}
const mealPicker=(cur,id='mealpick')=>`<div class="mealpick" id="${id}" role="radiogroup" aria-label="Meal">${MEALS.map(m=>`<button data-m="${m.k}" class="${cur===m.k?'on':''}" role="radio" aria-checked="${cur===m.k}"><span class="sw" style="background:${mealColor(m.k)}"></span>${m.t}</button>`).join('')}</div>`;
function wireMealPicker(id,onPick){$(id).onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;$(id).querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-checked',x===b);});onPick(b.dataset.m);};}

/* ============================================================
   THE LOG SHEET
   ============================================================ */
function openLogSheet(opt={}){
  const key=viewKey();
  const S={mode:opt.mode||'food',meal:opt.meal||mealNow(),q:'',cat:null,open:null,openQty:1,view:'browse',added:[],ai:null};
  const dayLabel=isViewingToday()?'Today':keyDate(key).toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'short'});
  openSheet(`
    <div class="sheet-head"><div><span class="mono mute">${dayLabel}</span><div class="title-s" id="lsTitle" style="margin-top:4px">Log food</div></div></div>
    <div class="segc" id="lsMode" style="margin-bottom:14px"><button data-v="food">Food</button><button data-v="workout">Workout</button></div>
    <div id="lsBody"></div>`,{tall:true});
  sheet.insertAdjacentHTML('beforeend',`<div class="sheet-foot" id="tray" style="display:none"></div>`);
  $('lsMode').onclick=e=>{const b=e.target.closest('button');if(!b||b.dataset.v===S.mode)return;S.mode=b.dataset.v;S.view='browse';S.q='';S.open=null;draw();};

  function draw(){
    $('lsMode').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===S.mode));
    $('lsTitle').textContent=S.mode==='food'?(S.view==='custom'?'Add your own':'Log food'):'Log a workout';
    if(S.mode==='workout')return drawWorkout();
    if(S.view==='review')return drawReview();
    if(S.view==='custom')return drawCustom();
    drawFood();
  }

  /* ---------- food: search + browse ---------- */
  function drawFood(){
    $('lsBody').innerHTML=`${mealPicker(S.meal)}
      <div class="field2" style="margin-top:14px"><span class="mute" style="display:flex">${icon('search',20)}</span>
        <input id="lsQ" placeholder="Search, or describe a meal" value="${esc(S.q)}" autocomplete="off" enterkeyhint="search" aria-label="Search food or describe a meal">
        <button class="iconbtn cam" id="lsCam" aria-label="Log from a photo">${icon('camera',20)}</button></div>
      <input type="file" id="lsPhoto" accept="image/*" capture="environment" hidden>
      <div id="lsRes"></div>`;
    wireMealPicker('mealpick',m=>{S.meal=m;drawResults();drawTray();});
    const q=$('lsQ');q.oninput=()=>{S.q=q.value;S.open=null;drawResults();};
    q.onkeydown=e=>{if(e.key==='Enter'&&S.q.trim().length>=2){const hits=searchFoods(S.q);if(!hits.length||/\s/.test(S.q.trim()))startAI({text:S.q.trim()});}};
    $('lsCam').onclick=()=>$('lsPhoto').click();
    $('lsPhoto').onchange=async e=>{const file=e.target.files[0];if(!file)return;
      try{const img=await shrinkImage(file);startAI({image:img});}catch(err){toast("Couldn't read that photo");}};
    drawResults();
  }
  function searchFoods(q){const t=q.trim().toLowerCase();if(!t)return [];
    const words=t.split(/\s+/),rx=w=>new RegExp('(^|[^a-z])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
    return FOODS.filter(f=>canEat(f.diet)).map(f=>{const n=f.name.toLowerCase();const s=n.startsWith(t)?0:rx(t).test(n)?1:words.every(w=>rx(w).test(n))?2:9;return [s,f];})
      .filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).slice(0,40);}
  function drawResults(){
    const box=$('lsRes');const q=S.q.trim();let h='';
    if(q){
      const hits=searchFoods(q),sentence=/\s/.test(q)&&q.split(/\s+/).length>=2||/\d/.test(q);
      const ai=q.length>=2?`<button class="airow" id="lsAI"><span class="ic">${icon('spark',18,2)}</span><div><div class="t">Estimate “${esc(q)}”</div><div class="d">AI splits it into items you can check before adding</div></div></button>`:'';
      if(sentence||!hits.length)h+=ai;
      h+=hits.length?`<div class="rows">${hits.map(rowHTML).join('')}</div>`:(sentence?'':`<p class="note" style="margin-top:14px">Nothing called “${esc(q)}” in the library.</p>`);
      if(!sentence&&hits.length)h+=ai;
      h+=`<button class="link" id="lsCustom" style="margin-top:12px">${icon('pen',15,2)} Add it yourself</button>`;
    }else if(S.cat){
      h+=`<div class="sec-h" style="margin-top:20px"><span class="mono">${CATS[S.cat]}</span><button class="link" id="lsCatX">All categories</button></div>
        <div class="rows">${FOODS.filter(f=>f.cat===S.cat&&canEat(f.diet)).map(rowHTML).join('')}</div>`;
    }else{
      const prev=lastMeal(S.meal,key),us=usuals(8);
      if(prev)h+=`<div style="margin-top:16px"><button class="repeat" id="lsRepeat"><span class="ic">${icon('repeat',20)}</span><div class="txt"><div class="t">Same ${mealTitle(S.meal).toLowerCase()} as ${relDay(prev.key)}</div><div class="d">${prev.items.map(f=>esc(f.name)).join(', ')}</div></div><span class="num num-xs">${fmt(prev.cal)}</span></button></div>`;
      if(us.length)h+=`<div class="sec-h" style="margin:22px 0 2px"><span class="mono">Your usuals</span></div><div class="rows">${us.map(rowHTML).join('')}</div>`;
      else h+=`<p class="note" style="margin-top:16px">Foods you log often will collect here, so the next time takes one tap.</p>`;
      h+=`<div class="sec-h" style="margin:24px 0 10px"><span class="mono">Browse</span></div>
        <div class="cats">${Object.entries(CATS).map(([k,v])=>`<button data-cat="${k}">${v}</button>`).join('')}</div>
        <button class="link" id="lsCustom" style="margin-top:16px">${icon('pen',15,2)} Add your own food or quick calories</button>`;
    }
    box.innerHTML=h;
    if($('lsAI'))$('lsAI').onclick=()=>startAI({text:q});
    if($('lsCustom'))$('lsCustom').onclick=()=>{S.view='custom';draw();};
    if($('lsCatX'))$('lsCatX').onclick=()=>{S.cat=null;drawResults();};
    if($('lsRepeat'))$('lsRepeat').onclick=()=>{const prev=lastMeal(S.meal,key);prev.items.forEach(f=>addEntry(f,+f.qty||1,'repeat'));};
    box.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{S.cat=b.dataset.cat;drawResults();$('sheetBody').scrollTop=0;});
    wireRows(box);
  }
  /* a library food could have been edited since; find the row's food by name from the list we drew */
  let rowFoods={};
  function rowHTML(f){
    rowFoods[f.name]=f;const n=S.added.filter(e=>e.name===f.name).length,open=S.open===f.name;
    return `<div class="frow ${open?'open':''}" data-n="${esc(f.name)}">
      <div class="frow-main" role="button" tabindex="0" aria-expanded="${open}">
        ${vmark(f.diet)}<div class="txt"><div class="nm">${esc(f.name)}</div><div class="meta"><span class="kc">${f.cal} kcal</span>${pcf(f.p,f.c,f.fat)}</div></div>
        <button class="qadd ${n?'done':''}" aria-label="Add one ${esc(f.name)}">${n?`<span class="cnt">${n}</span>`:icon('plus',18,2.2)}</button>
      </div>${open?portionMarkup(f,S.openQty):''}</div>`;
  }
  function wireRows(box){
    box.querySelectorAll('.frow').forEach(el=>{const f=rowFoods[el.dataset.n];if(!f)return;
      const main=el.querySelector('.frow-main');
      const toggle=()=>{S.open=S.open===f.name?null:f.name;S.openQty=1;const y=$('sheetBody').scrollTop;drawResults();$('sheetBody').scrollTop=y;};
      main.onclick=toggle;main.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();toggle();}};
      el.querySelector('.qadd').onclick=e=>{e.stopPropagation();addEntry(f,1,'lib');};
      const pr=el.querySelector('.portion');
      if(pr){wirePortion(pr,f,()=>S.openQty,v=>S.openQty=v);
        pr.querySelector('.pslot').innerHTML=`<button class="btn btn-ink sm" id="pAdd">Add to ${mealTitle(S.meal).toLowerCase()}</button>`;
        $('pAdd').onclick=e=>{e.stopPropagation();addEntry(f,S.openQty,'lib');S.open=null;drawResults();};}
    });
  }
  function addEntry(f,qty,src){
    const e=logFood(f,{meal:S.meal,qty,src,key});S.added.push(e);save();render({flash:e,keepSheet:true});buzz(10);
    if($('lsRes')&&S.view==='browse'&&S.mode==='food'){const y=$('sheetBody').scrollTop;drawResults();$('sheetBody').scrollTop=y;}
    drawTray(true);
  }
  function drawTray(pop){
    const tr=$('tray');if(!tr)return;const A=S.added;
    if(!A.length||S.view==='review'){tr.style.display='none';return;}
    const kc=A.reduce((s,e)=>s+e.cal*e.qty,0),meals=[...new Set(A.map(e=>e.meal))];
    tr.style.display='';
    tr.innerHTML=`<div class="tray ${pop?'pop':''}"><div class="txt"><div class="t">${A.length} added to ${meals.length>1?'your day':mealTitle(meals[0]).toLowerCase()}</div><div class="d mono-n">${fmt(kc)} kcal</div></div>
      <button class="btn btn-line sm" id="trUndo">Undo</button><button class="btn btn-volt sm" id="trDone">Done</button></div>`;
    $('trUndo').onclick=()=>{const e=S.added.pop();if(e){unlog(e,key);save();render({keepSheet:true});}if(S.view==='browse'&&S.mode==='food')drawResults();drawTray();};
    $('trDone').onclick=closeSheet;
  }

  /* ---------- AI: text or photo → review ---------- */
  async function startAI({text,image}){
    S.view='review';S.ai={text,image,status:'loading',items:[]};drawTray();drawReview();
    const lines=image?['Looking at the plate…','Spotting each item…','Estimating portions…','Adding it up…']:['Splitting it into items…','Sizing up portions…','Adding it up…'];
    let li=0;const timer=setInterval(()=>{const m=$('thinkMsg');if(!m){clearInterval(timer);return;}li=(li+1)%lines.length;m.textContent=lines[li];},1300);
    const spec=`Respond with ONLY a JSON array (no markdown, no words before or after). Each element:
{"name": short label with portion, "cal": number (total kcal), "p": number (protein g), "c": number (carbs g), "fat": number (fat g), "diet": "veg"|"egg"|"nonveg"${image?', "conf": "high"|"medium"|"low" (how sure you are about this item and its portion)':''}}.
Use realistic Indian portion estimates. If an amount is unclear, assume one standard serving.`;
    const prompt=image?`You estimate nutrition from a photo of food. Identify each distinct food or drink you can see (max 8) and estimate its portion.${text?` The person adds: "${text}".`:''}\n${spec}`
      :`You estimate nutrition for Indian foods. The person ate: "${text}".\n${spec}`;
    try{
      const out=await askClaude(prompt,image?{mime:image.mime,data:image.b64}:null);
      const items=parseJSON(out).slice(0,8).filter(x=>x&&x.name&&x.cal).map(x=>({...fillMacros({name:String(x.name),cal:Math.round(+x.cal),p:Math.round(+x.p||0),c:x.c!=null?Math.round(+x.c):null,fat:x.fat!=null?Math.round(+x.fat):null}),
        diet:['veg','egg','nonveg'].includes(x.diet)?x.diet:'veg',conf:['high','medium','low'].includes(x.conf)?x.conf:null,qty:1}));
      if(!items.length)throw new Error('empty');
      S.ai.items=items;S.ai.status='done';
    }catch(err){S.ai.status='error';}
    clearInterval(timer);if(S.view==='review')drawReview();
  }
  function drawReview(){
    const A=S.ai,box=$('lsBody');if(!A)return;
    const said=A.text?`“${esc(A.text)}”`:'From your photo';
    const head=A.image?`<div class="photo-big ${A.status==='loading'?'scan':''}" style="background-image:url(${A.image.url})"></div>`:'';
    if(A.status==='loading'){
      box.innerHTML=`${head}<div class="review-head" style="margin-top:0"><div><span class="mono mute">Estimating</span><p class="said" style="margin-top:4px">${said}</p></div></div>
        <div class="thinking" aria-live="polite"><span class="dots"><i></i><i></i><i></i></span><span id="thinkMsg">${A.image?'Looking at the plate…':'Splitting it into items…'}</span></div>
        <div class="sk-row"></div><div class="sk-row" style="width:86%"></div><div class="sk-row" style="width:70%"></div>
        <button class="btn btn-quiet block" id="rvCancel" style="margin-top:10px">Cancel</button>`;
      $('rvCancel').onclick=()=>{S.view='browse';S.ai=null;draw();drawTray();};return;
    }
    if(A.status==='error'){
      box.innerHTML=`${head}<div class="empty"><div class="title-s">Couldn't estimate that</div>The estimator didn't answer. Try again, or find it in the library instead.</div>
        <button class="btn btn-ink block" id="rvRetry">Try again</button><button class="btn btn-quiet block" id="rvBack">Back to search</button>`;
      $('rvRetry').onclick=()=>startAI({text:A.text,image:A.image});$('rvBack').onclick=()=>{S.view='browse';S.ai=null;draw();drawTray();};return;
    }
    const tot=A.items.reduce((o,x)=>{const v=scaleF(x,x.qty);o.cal+=v.cal;o.p+=v.p;o.c+=v.c;o.fat+=v.fat;return o;},{cal:0,p:0,c:0,fat:0});
    box.innerHTML=`${A.image?`<div class="review-head"><div class="ph" style="background-image:url(${A.image.url})"></div><div><span class="mono mute">${A.items.length} item${A.items.length!==1?'s':''} spotted</span><p class="said" style="margin-top:4px">Check each portion before adding.</p></div></div>`
        :`<div class="review-head"><div><span class="mono mute">${A.items.length} item${A.items.length!==1?'s':''}</span><p class="said" style="margin-top:4px">${said}</p></div></div>`}
      ${mealPicker(S.meal,'rvMeal')}
      <div style="margin-top:8px">${A.items.map((x,i)=>`<div class="rv" style="animation-delay:${i*50}ms">
        ${vmark(x.diet)}<div class="txt"><div class="nm">${esc(x.name)}</div><div class="meta"><span class="mono-n">≈ ${fmt(x.cal*x.qty)} kcal</span>${x.conf&&x.conf!=='high'?`<span class="conf ${x.conf}">${x.conf==='low'?'Check this':'Rough'}</span>`:''}</div></div>
        <div class="stepper"><button data-rq="${i}" data-d="-1" aria-label="Less ${esc(x.name)}" ${x.qty<=0.25?'disabled':''}>${icon('minus',16,2.2)}</button><span class="val mono-n">${qtyTxt(x.qty)}</span><button data-rq="${i}" data-d="1" aria-label="More ${esc(x.name)}">${icon('plus',16,2.2)}</button></div>
        <button class="x" data-rx="${i}" aria-label="Remove ${esc(x.name)}">${icon('close',16)}</button></div>`).join('')||`<p class="note" style="padding:16px 0">You removed everything. Start over, or search instead.</p>`}</div>
      <div class="rv-total"><div><span class="mono mute">Estimated total</span><div style="margin-top:6px">${pcf(tot.p,tot.c,tot.fat)}</div></div><div><span class="num num-m">≈ ${fmt(tot.cal)}</span> <span class="mono mute">kcal</span></div></div>
      <p class="note">These are AI estimates from ${A.image?'a photo':'a description'}, not measurements. Nudge any portion that looks off.</p>
      <div style="margin-top:18px;display:flex;flex-direction:column;gap:2px">
        <button class="btn btn-volt block" id="rvAdd" ${A.items.length?'':'disabled'}>Add ${A.items.length} to ${mealTitle(S.meal).toLowerCase()}</button>
        <button class="btn btn-quiet block" id="rvBack">Start over</button></div>`;
    wireMealPicker('rvMeal',m=>{S.meal=m;$('rvAdd').textContent=`Add ${A.items.length} to ${mealTitle(m).toLowerCase()}`;});
    box.querySelectorAll('[data-rq]').forEach(b=>b.onclick=()=>{const x=A.items[+b.dataset.rq],d=+b.dataset.d;x.qty=Math.max(0.25,Math.min(10,d>0?(x.qty<1?x.qty+0.25:x.qty+0.5):(x.qty<=1?x.qty-0.25:x.qty-0.5)));buzz(5);keepY(drawReview);});
    box.querySelectorAll('[data-rx]').forEach(b=>b.onclick=()=>{A.items.splice(+b.dataset.rx,1);keepY(drawReview);});
    $('rvBack').onclick=()=>{S.view='browse';S.ai=null;draw();drawTray();};
    $('rvAdd').onclick=()=>{
      const added=A.items.map(x=>logFood(x,{meal:S.meal,qty:x.qty,src:A.image?'photo':'ai',key}));
      save();buzz(14);closeSheet();render({flash:added});
      toast(`${added.length} item${added.length>1?'s':''} added to ${mealTitle(S.meal).toLowerCase()}`,{undo:()=>{added.forEach(e=>unlog(e,key));save();render();}});
    };
  }
  const keepY=fn=>{const y=$('sheetBody').scrollTop;fn();$('sheetBody').scrollTop=y;};

  /* ---------- custom food / quick calories ---------- */
  function drawCustom(){
    const looksLikeName=S.q.trim()&&!/\d/.test(S.q);
    let diet='veg';
    $('lsBody').innerHTML=`${mealPicker(S.meal)}
      <div style="margin-top:18px">
      <div class="fld"><span class="mono">Name</span><input id="cn" placeholder="Mom's rajma" value="${looksLikeName?esc(S.q.trim()):''}" autocomplete="off"></div>
      <div class="fld"><span class="mono">Calories · required</span><input id="ccal" type="number" inputmode="numeric" placeholder="320"><div class="err" id="ccalErr" hidden>Add the calories — everything else is optional.</div></div>
      <div class="grid3">
        <div class="fld"><span class="mono" style="color:var(--protein)">Protein g</span><input id="cp" type="number" inputmode="decimal" placeholder="—"></div>
        <div class="fld"><span class="mono" style="color:var(--carbs)">Carbs g</span><input id="cc" type="number" inputmode="decimal" placeholder="—"></div>
        <div class="fld"><span class="mono" style="color:var(--fat)">Fat g</span><input id="cf" type="number" inputmode="decimal" placeholder="—"></div>
      </div>
      <div class="fld"><span class="mono">Type</span><div class="segc" id="cd"><button data-v="veg" class="on">Veg</button><button data-v="egg">Egg</button><button data-v="nonveg">Non-veg</button></div></div>
      <p class="note">Leave carbs and fat empty and Kalo fills in a rough split from the calories.</p>
      <div style="margin-top:18px;display:flex;flex-direction:column;gap:2px">
        <button class="btn btn-ink block" id="cAdd">Add to ${mealTitle(S.meal).toLowerCase()}</button>
        <button class="btn btn-quiet block" id="cBack">Back to search</button></div></div>`;
    wireMealPicker('mealpick',m=>{S.meal=m;$('cAdd').textContent=`Add to ${mealTitle(m).toLowerCase()}`;});
    $('cd').onclick=e=>{const b=e.target.closest('button');if(!b)return;diet=b.dataset.v;$('cd').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));};
    $('cBack').onclick=()=>{S.view='browse';draw();};
    $('cAdd').onclick=()=>{const cal=+$('ccal').value;
      if(!cal||cal<=0){$('ccal').setAttribute('aria-invalid','true');$('ccalErr').hidden=false;$('ccal').focus();return;}
      const name=$('cn').value.trim()||'Quick add';
      const num=id=>$(id).value===''?null:+$(id).value;
      const food=fillMacros({name,cal:Math.round(cal),p:+$('cp').value||0,c:num('cc'),fat:num('cf')});
      const f={name,cal:food.cal,p:food.p,c:Math.round(food.c),fat:Math.round(food.fat),diet};
      if(name!=='Quick add'&&!FOODS.some(x=>x.name===name))FOODS.push(f);   // remember it for this session
      addEntry(f,1,'custom');S.view='browse';S.q='';draw();};
    if(!looksLikeName)$('cn').focus();else $('ccal').focus();
  }

  /* ---------- workouts ---------- */
  let wOpen=null,wMin=30,wAI=null;
  function drawWorkout(){
    if(wAI)return drawWorkoutAI();
    $('lsBody').innerHTML=`<div class="field2"><span class="mute" style="display:flex">${icon('search',20)}</span>
        <input id="wq" placeholder="Search, or describe what you did" value="${esc(S.q)}" autocomplete="off" aria-label="Search workouts or describe one"></div>
      <div id="wRes"></div>`;
    const q=$('wq');q.oninput=()=>{S.q=q.value;wOpen=null;drawW();};
    q.onkeydown=e=>{if(e.key==='Enter'&&S.q.trim().length>=3)aiWorkout(S.q.trim());};
    drawW();
  }
  function drawW(){
    const t=S.q.trim().toLowerCase(),box=$('wRes');
    const list=EXERCISES.filter(x=>x.name.toLowerCase().includes(t)||t.split(/\s+/).some(w=>w.length>2&&x.name.toLowerCase().includes(w)));
    const ai=t.length>=3?`<button class="airow" id="wAI"><span class="ic">${icon('spark',18,2)}</span><div><div class="t">Estimate “${esc(S.q.trim())}”</div><div class="d">AI works out minutes and calories burned</div></div></button>`:'';
    box.innerHTML=(/\s|\d/.test(t)?ai:'')+`<div class="rows">${list.map(x=>{const open=wOpen===x.name;return `<div class="frow ${open?'open':''}" data-x="${esc(x.name)}">
      <div class="frow-main" role="button" tabindex="0" aria-expanded="${open}"><span style="display:flex;color:var(--mute)">${icon('move',18)}</span><div class="txt"><div class="nm">${esc(x.name)}</div><div class="meta"><span class="kc">~${x.rate} kcal/min</span></div></div><span class="faint" style="display:flex">${icon(open?'minus':'plus',18,2)}</span></div>
      ${open?`<div class="portion"><div class="quickq">${[15,30,45,60,90].map(m=>`<button data-wm="${m}" class="${wMin===m?'on':''}">${m}m</button>`).join('')}</div>
        <div class="prow" style="margin-top:14px"><div class="stepper"><button data-ws="-5" aria-label="5 minutes less">${icon('minus',18,2.2)}</button><div class="val"><span class="num num-s">${wMin}</span><span class="mono">min</span></div><button data-ws="5" aria-label="5 minutes more">${icon('plus',18,2.2)}</button></div>
        <div style="text-align:right"><span class="num num-s">≈ ${x.rate*wMin}</span> <span class="mono mute">kcal</span></div></div>
        <button class="btn btn-ink block" id="wAdd" style="margin-top:14px">Add workout</button></div>`:''}</div>`;}).join('')}</div>`
      +(list.length?'':`<p class="note" style="margin-top:14px">No match in the list.</p>`)+(/\s|\d/.test(t)?'':ai);
    if($('wAI'))$('wAI').onclick=()=>aiWorkout(S.q.trim());
    box.querySelectorAll('.frow').forEach(el=>{const x=EXERCISES.find(e=>e.name===el.dataset.x);
      el.querySelector('.frow-main').onclick=()=>{wOpen=wOpen===x.name?null:x.name;drawW();};
      el.querySelectorAll('[data-wm]').forEach(b=>b.onclick=()=>{wMin=+b.dataset.wm;buzz(5);drawW();});
      el.querySelectorAll('[data-ws]').forEach(b=>b.onclick=()=>{wMin=Math.max(5,Math.min(240,wMin+ +b.dataset.ws));buzz(5);drawW();});
      if(el.querySelector('#wAdd'))$('wAdd').onclick=()=>{const rec=dayRec(key),e={name:x.name,minutes:wMin,burnt:x.rate*wMin};rec.exercises.push(e);
        save();closeSheet();render();buzz(12);toast('Workout logged',{undo:()=>{const X=dayRec(key).exercises;X.splice(X.indexOf(e),1);save();render();}});};
    });
  }
  async function aiWorkout(text){
    wAI={text,status:'loading',items:[]};drawWorkoutAI();
    try{
      const out=await askClaude(`Estimate calories burnt for a workout described as: "${text}".
Assume an average adult. Respond ONLY as a JSON array (no markdown). Each element:
{"name": short label, "minutes": number, "burnt": number (kcal)}.`);
      const items=parseJSON(out).slice(0,6).filter(x=>x&&x.name&&x.burnt).map(x=>({name:String(x.name),minutes:Math.round(+x.minutes||0),burnt:Math.round(+x.burnt)}));
      if(!items.length)throw new Error('empty');wAI.items=items;wAI.status='done';
    }catch(e){wAI.status='error';}
    if(S.mode==='workout')drawWorkoutAI();
  }
  function drawWorkoutAI(){
    const A=wAI,box=$('lsBody');
    if(A.status==='loading'){box.innerHTML=`<div class="review-head"><div><span class="mono mute">Estimating</span><p class="said" style="margin-top:4px">“${esc(A.text)}”</p></div></div><div class="thinking"><span class="dots"><i></i><i></i><i></i></span>Working out the burn…</div><div class="sk-row"></div><div class="sk-row" style="width:80%"></div>`;return;}
    if(A.status==='error'){box.innerHTML=`<div class="empty"><div class="title-s">Couldn't estimate that</div>The estimator didn't answer. Pick from the list instead.</div><button class="btn btn-ink block" id="waBack">Back to the list</button>`;$('waBack').onclick=()=>{wAI=null;drawWorkout();};return;}
    box.innerHTML=`<div class="review-head"><div><span class="mono mute">${A.items.length} activit${A.items.length>1?'ies':'y'}</span><p class="said" style="margin-top:4px">“${esc(A.text)}”</p></div></div>
      ${A.items.map((x,i)=>`<div class="rv"><span style="display:flex;color:var(--mute)">${icon('move',18)}</span><div class="txt"><div class="nm">${esc(x.name)}</div><div class="meta mono-n">${x.minutes} min · ≈ ${x.burnt} kcal</div></div><button class="x" data-wx="${i}" aria-label="Remove ${esc(x.name)}">${icon('close',16)}</button></div>`).join('')}
      <p class="note" style="margin-top:12px">Burn estimates assume an average adult. They don't change your food budget.</p>
      <div style="margin-top:18px;display:flex;flex-direction:column;gap:2px"><button class="btn btn-volt block" id="waAdd" ${A.items.length?'':'disabled'}>Add to ${isViewingToday()?'today':'this day'}</button><button class="btn btn-quiet block" id="waBack">Start over</button></div>`;
    box.querySelectorAll('[data-wx]').forEach(b=>b.onclick=()=>{A.items.splice(+b.dataset.wx,1);drawWorkoutAI();});
    $('waBack').onclick=()=>{wAI=null;drawWorkout();};
    $('waAdd').onclick=()=>{const X=dayRec(key).exercises;const add=A.items.slice();add.forEach(x=>X.push(x));save();closeSheet();render();buzz(12);
      toast('Workout logged',{undo:()=>{add.forEach(x=>{const i=X.indexOf(x);if(i>=0)X.splice(i,1);});save();render();}});};
  }
  draw();   // last, so every helper above is initialised
  if(opt.aiText){if(S.mode==='workout')aiWorkout(opt.aiText);else{S.q=opt.aiText;startAI({text:opt.aiText});}}
  else if(opt.way==='photo')$('lsPhoto').click();
  else if(opt.way==='search'||opt.way==='say'){const q=$('lsQ');if(opt.way==='say')q.placeholder='e.g. 2 rotis, dal and a bowl of curd';setTimeout(()=>q.focus(),380);}
}

/* ============================================================
   EDIT A LOGGED ITEM
   ============================================================ */
function openItemSheet(i){
  const key=viewKey(),L=dayRec(key).log,f=L[i];if(!f)return;
  let qty=+f.qty||1,meal=MEALS.some(m=>m.k===f.meal)?f.meal:mealNow();
  const when=f.t&&dkey(f.t)===key?new Date(f.t).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'}):null;
  const src={ai:'estimated by AI',photo:'estimated from a photo',custom:'added by you',repeat:'repeated',suggest:'from suggestions',lib:'from the library'}[f.src];
  openSheet(`
    <div class="sheet-head" style="align-items:flex-start"><div style="min-width:0">
      <span class="mono mute">${[when?'Logged '+when:null,src].filter(Boolean).join(' · ')||'Logged'}</span>
      <div class="title-s" style="margin-top:6px;display:flex;gap:10px;align-items:baseline">${vmark(f.diet)}<span>${esc(f.name)}</span></div></div></div>
    ${mealPicker(meal,'itMeal')}
    <div id="itPortion" style="margin-top:14px">${portionMarkup(f,qty)}</div>
    <div style="margin-top:6px;display:flex;flex-direction:column;gap:8px">
      <button class="btn btn-ink block" id="itSave">Save</button>
      <div class="grid2"><button class="btn btn-line" id="itAgain">${icon('repeat',18)} ${isViewingToday()?'Log again':'Copy to today'}</button><button class="btn btn-danger" id="itDel">${icon('trash',18)} Remove</button></div>
    </div>`);
  wireMealPicker('itMeal',m=>meal=m);
  wirePortion($('itPortion'),f,()=>qty,v=>qty=v);
  $('itSave').onclick=()=>{const before={qty:f.qty,meal:f.meal};f.qty=qty;f.meal=meal;save();closeSheet();render({flash:f});
    if(before.qty!==qty||before.meal!==meal)toast('Updated',{undo:()=>{f.qty=before.qty;f.meal=before.meal;save();render();}});};
  $('itDel').onclick=()=>{closeSheet();removeItem(dayRec(key).log.indexOf(f));};
  $('itAgain').onclick=()=>{const tk=todayKey();const e=logFood(f,{meal:isViewingToday()?meal:mealNow(),qty,src:'repeat',key:tk});save();closeSheet();
    if(isViewingToday())render({flash:e});toast(isViewingToday()?'Logged again':'Copied to today',{undo:()=>{unlog(e,tk);save();render();}});};
}

/* ---- re-log a food from history (Trends search) ---- */
function openPortionSheet(f,{meal=mealNow(),key=todayKey()}={}){
  let qty=+f.qty||1;
  openSheet(`<div class="sheet-head"><div><span class="mono mute">Log again · today</span><div class="title-s" style="margin-top:6px;display:flex;gap:10px;align-items:baseline">${vmark(f.diet)}<span>${esc(f.name)}</span></div></div></div>
    ${mealPicker(meal,'rpMeal')}<div id="rpPortion" style="margin-top:14px">${portionMarkup(f,qty)}</div>
    <button class="btn btn-volt block" id="rpAdd" style="margin-top:6px">Add to ${mealTitle(meal).toLowerCase()}</button>`);
  wireMealPicker('rpMeal',m=>{meal=m;$('rpAdd').textContent=`Add to ${mealTitle(m).toLowerCase()}`;});
  wirePortion($('rpPortion'),f,()=>qty,v=>qty=v);
  $('rpAdd').onclick=()=>{const e=logFood(f,{meal,qty,src:'repeat',key});save();closeSheet();buzz(10);render();
    toast(`Added to today's ${mealTitle(meal).toLowerCase()}`,{undo:()=>{unlog(e,key);save();render();}});};
}

/* ============================================================
   WEIGHT
   ============================================================ */
function openWeightSheet(){
  const k=todayKey(),existing=state.weights.find(w=>w.date===k);
  let kg=existing?existing.kg:(state.weights.length?state.weights[state.weights.length-1].kg:state.profile.weight);
  openSheet(`<div class="sheet-head"><div><span class="mono mute">${new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'})}</span><div class="title-s" style="margin-top:6px">${existing?'Update today\'s weight':'Log your weight'}</div></div></div>
    <div class="bigstep"><button class="iconbtn" data-wst="-0.1" aria-label="Minus 0.1 kg" style="width:52px;height:52px">${icon('minus',22,2.2)}</button>
      <input id="wkg" type="number" inputmode="decimal" step="0.1" value="${kg}" aria-label="Weight in kilograms">
      <button class="iconbtn" data-wst="0.1" aria-label="Plus 0.1 kg" style="width:52px;height:52px">${icon('plus',22,2.2)}</button></div>
    <p class="mono mute" style="text-align:center">kilograms</p>
    <p class="note" style="text-align:center;margin:16px auto 0;max-width:290px">Same time each day works best — mornings, before breakfast. Kalo watches the trend, not single readings.</p>
    <div class="err" id="wErr" style="text-align:center;color:var(--warn);margin-top:10px" hidden>Enter a weight between 25 and 300 kg.</div>
    <button class="btn btn-volt block" id="sw" style="margin-top:20px">Save</button>`);
  const inp=$('wkg');
  sheet.querySelectorAll('[data-wst]').forEach(b=>b.onclick=()=>{inp.value=(Math.round(((+inp.value||kg)+ +b.dataset.wst)*10)/10).toFixed(1);buzz(5);});
  $('sw').onclick=()=>{const v=+inp.value;if(!v||v<25||v>300){$('wErr').hidden=false;return;}
    const i=state.weights.findIndex(w=>w.date===k);
    if(i>=0)state.weights[i].kg=v;else state.weights.push({date:k,kg:v});
    state.weights.sort((a,b)=>a.date<b.date?-1:1);
    state.profile.weight=v;save();closeSheet();render();buzz(10);toast('Weight saved');};
}

