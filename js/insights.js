/* ============================================================
   Kalo — reading the log: totals, streaks, usuals, trends and
   plain-language observations. Everything here is derived from
   what the person actually logged; when there isn't enough data
   to say something true, the functions say nothing.
   ============================================================ */

const fmt=n=>Math.round(n).toLocaleString('en-IN');
const r1=n=>Math.round(n*10)/10;
const keyDate=k=>new Date(k+'T12:00:00');
const addDays=(k,n)=>{const d=keyDate(k);d.setDate(d.getDate()+n);return dkey(d);};
const shortDay=k=>keyDate(k).toLocaleDateString('en-IN',{weekday:'short'});
const shortDate=k=>keyDate(k).toLocaleDateString('en-IN',{day:'numeric',month:'short'});

/* ---- per day ---- */
function dayTotals(rec){
  const o={cal:0,p:0,c:0,fat:0,n:0,byMeal:{breakfast:0,lunch:0,snack:0,dinner:0,other:0}};
  ((rec&&rec.log)||[]).forEach(f=>{const q=+f.qty||1;o.cal+=f.cal*q;o.p+=(f.p||0)*q;o.c+=(f.c||0)*q;o.fat+=(f.fat||0)*q;o.n++;o.byMeal[mealOf(f)]+=f.cal*q;});
  return o;
}
const foodLogged=rec=>!!(rec&&rec.log&&rec.log.length);

/* last n day keys, oldest first, ending today */
function lastKeys(n){const t=todayKey();const out=[];for(let i=n-1;i>=0;i--)out.push(addDays(t,-i));return out;}

/* ---- streaks (any food or workout counts, as before) ---- */
function activeDays(){return Object.keys(state.days).filter(k=>hasActivity(state.days[k]));}
function getStreak(){let n=0;let k=todayKey();if(!hasActivity(state.days[k]))k=addDays(k,-1);while(hasActivity(state.days[k])){n++;k=addDays(k,-1);}return n;}
function bestStreak(){const keys=activeDays().sort();let best=0,run=0,prev=null;
  keys.forEach(k=>{run=(prev&&addDays(prev,1)===k)?run+1:1;best=Math.max(best,run);prev=k;});return best;}

/* ---- what this person usually eats ---- */
function usuals(limit=8){
  const seen={};const from=addDays(todayKey(),-45);
  Object.keys(state.days).filter(k=>k>=from).forEach(k=>(state.days[k].log||[]).forEach(f=>{
    const s=seen[f.name]||(seen[f.name]={n:0,last:'',f});s.n++;if(k>=s.last){s.last=k;s.f=f;}
  }));
  return Object.values(seen).sort((a,b)=>b.n-a.n||(a.last<b.last?1:-1)).slice(0,limit)
    .map(s=>({name:s.f.name,cal:s.f.cal,p:s.f.p,c:s.f.c,fat:s.f.fat,diet:s.f.diet,times:s.n,last:s.last}));
}
/* the most recent earlier day that has this meal logged (for "repeat") */
function lastMeal(meal,beforeKey=viewKey()){
  for(let i=1;i<=14;i++){const k=addDays(beforeKey,-i);const L=((state.days[k]||{}).log||[]).filter(f=>mealOf(f)===meal);
    if(L.length)return {key:k,items:L,cal:L.reduce((s,f)=>s+f.cal*(+f.qty||1),0)};}
  return null;
}
const relDay=k=>{const d=Math.round((keyDate(todayKey())-keyDate(k))/864e5);return d===0?'today':d===1?'yesterday':d<7?shortDay(k):shortDate(k);};

/* ---- weight: smoothed trend so one heavy morning doesn't read as a gain ---- */
function weightSeries(){
  const ws=[...(state.weights||[])].sort((a,b)=>a.date<b.date?-1:1);let tr=null;
  return ws.map(w=>{tr=tr==null?w.kg:tr+0.3*(w.kg-tr);return {date:w.date,kg:w.kg,trend:r1(tr)};});
}
function trendChange(days){
  const s=weightSeries();if(s.length<2)return null;
  const end=s[s.length-1];const cut=addDays(end.date,-days);
  const base=[...s].reverse().find(x=>x.date<=cut);if(!base)return null;
  return r1(end.trend-base.trend);
}

/* ---- range stats for Trends ---- */
function rangeStats(n){
  const t=calc(state.profile);const keys=lastKeys(n);
  const days=keys.map(k=>({k,rec:state.days[k],tot:dayTotals(state.days[k])}));
  // today only counts once it's done, so a half-logged day doesn't drag averages
  const done=days.filter(d=>foodLogged(d.rec)&&d.k!==todayKey());
  const avg=f=>done.length?done.reduce((s,d)=>s+f(d),0)/done.length:0;
  const mealAvg={};MEALS.concat([{k:'other'}]).forEach(m=>mealAvg[m.k]=avg(d=>d.tot.byMeal[m.k]));
  return {t,keys,days,done,n:done.length,
    cal:avg(d=>d.tot.cal),p:avg(d=>d.tot.p),c:avg(d=>d.tot.c),fat:avg(d=>d.tot.fat),mealAvg,
    proteinHit:done.filter(d=>d.tot.p>=t.protein*0.9).length};
}

/* plain-language observations, most useful first. Each needs enough data. */
function observations(n){
  const S=rangeStats(n),t=S.t,out=[];
  if(S.n<3){return {enough:false,need:3-S.n,items:[]};}
  const diff=S.cal-t.target,pct=Math.abs(diff)/t.target;
  out.push(pct<0.05?`You've averaged <b>${fmt(S.cal)} kcal</b> on logged days — right on your ${fmt(t.target)} plan.`
    :`You've averaged <b>${fmt(S.cal)} kcal</b> on logged days, about <b>${fmt(Math.abs(diff))} ${diff>0?'above':'below'}</b> your plan.`);
  out.push(S.proteinHit===S.n?`Protein landed within reach of ${t.protein} g on <b>every</b> logged day. That's the hard one.`
    :`Protein reached ${t.protein} g on <b>${S.proteinHit} of ${S.n}</b> logged days — averaging ${fmt(S.p)} g.`);
  const mk=MEALS.map(m=>m.k).sort((a,b)=>S.mealAvg[b]-S.mealAvg[a])[0];
  if(S.mealAvg[mk]>0&&S.cal>0){const share=Math.round(S.mealAvg[mk]/S.cal*100);if(share>=30)out.push(`<b>${mealTitle(mk)}</b> brings in ${share}% of your calories on an average day.`);}
  // weekday rhythm needs most weekdays covered at least once
  if(S.n>=10){const by={};S.done.forEach(d=>{const w=keyDate(d.k).getDay();(by[w]=by[w]||[]).push(d.tot.cal);});
    const ws=Object.keys(by);if(ws.length>=6){const avgs=ws.map(w=>[w,by[w].reduce((a,b)=>a+b,0)/by[w].length]).sort((a,b)=>b[1]-a[1]);
      const top=avgs[0],gap=top[1]-S.cal;
      if(gap>t.target*0.08)out.push(`<b>${['Sundays','Mondays','Tuesdays','Wednesdays','Thursdays','Fridays','Saturdays'][top[0]]}</b> run highest — about ${fmt(gap)} kcal above your usual day.`);}}
  // breakfast habit
  const bf=S.done.filter(d=>d.tot.byMeal.breakfast>0).length;
  if(bf/S.n<0.5)out.push(`Breakfast shows up on ${bf} of ${S.n} logged days. If you're skipping it, that's fine — if you're forgetting to log it, totals read low.`);
  // change vs the previous stretch (30-day view only)
  if(n>=30){const recent=S.done.filter(d=>d.k>=addDays(todayKey(),-7)),before=S.done.filter(d=>d.k<addDays(todayKey(),-7));
    if(recent.length>=3&&before.length>=3){const a=recent.reduce((s,d)=>s+d.tot.cal,0)/recent.length,b=before.reduce((s,d)=>s+d.tot.cal,0)/before.length;
      if(Math.abs(a-b)>100)out.push(`This past week averaged <b>${fmt(Math.abs(a-b))} kcal ${a<b?'less':'more'}</b> per day than the weeks before it.`);}}
  return {enough:true,items:out};
}

/* ---- Today: one useful nudge, only when it's true ---- */
function todayNudge(t,e){
  if(!isViewingToday())return null;
  const h=new Date().getHours(),gap=Math.round(t.protein-e.protein),left=t.target-e.cal;
  if(dayRec().log.length&&h>=14&&gap>t.protein*0.35&&left>150){
    const need=Math.min(gap*0.4,20);
    const pick=FOODS.filter(f=>canEat(f.diet)&&f.cal<=left&&f.cal>0&&f.p>=need).sort((a,b)=>b.p/b.cal-a.p/a.cal)[0];
    return {html:`Protein is <b>${gap} g short</b> of today's ${t.protein} g.${pick?` ${pick.name} would add ${pick.p} g for ${pick.cal} kcal.`:''}`,food:pick||null};
  }
  const S=rangeStats(7);
  if(S.n>=3)return {html:`Protein reached your target on <b>${S.proteinHit} of the last ${S.n}</b> logged days.`};
  return null;
}
