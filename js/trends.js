/* ============================================================
   Kalo — Streak screen + the charts (calories, protein, weight),
   the diary calendar and history search. Charts are hand-drawn
   SVG with a left-hand scale so labels never sit on the data.
   ============================================================ */

let _range=7,_calMonth=null,_histQ='';
const kfmt=v=>v>=1000?(Math.round(v/100)/10)+'k':String(Math.round(v));
/* rounded-top bar as a path */
const rtop=(x,y,w,h,r)=>{if(h<=0)return '';r=Math.min(r,w/2,h);return `M${x} ${y+h}V${y+r}Q${x} ${y} ${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h}Z`;};
function openDay(k){state.viewDate=k;state.tab='today';render();screen.scrollTop=0;}

/* ---------------- STREAK ---------------- */
function renderStreak(){
  const streak=getStreak(),dn=['S','M','T','W','T','F','S'];
  const week=lastKeys(7);
  const s=weightSeries(),d7=trendChange(7);
  const S=rangeStats(_range),t=S.t,O=observations(_range);
  const over=S.done.filter(d=>d.tot.cal>t.target*1.05).length;
  screen.innerHTML=`<div class="page">
    <div class="head"><span class="mono">Keep it going</span><h1 class="title">Streak</h1></div>
    <div class="streakhero"><span class="flame">${icon(streak?'flame':'spark',44,1.6)}</span>
      <div class="num" data-tween="streak" data-to="${streak}">${streak}</div><div class="mono">day${streak===1?'':'s'} in a row</div></div>
    <div class="card"><span class="mono mute">This week</span>
      <div class="weekstrip">${week.map(k=>{const done=hasActivity(state.days[k]),isT=k===todayKey();
        return `<div class="day"><span class="dn">${dn[keyDate(k).getDay()]}</span><button class="dc ${done?'done':''} ${isT?'today':''}" data-k="${k}" aria-label="${shortDate(k)}${done?', logged':''}">${done?icon('check',16,2.6):''}</button></div>`;}).join('')}</div></div>
    <div class="statgrid">
      <div class="stat"><div class="num">${bestStreak()}</div><div class="mono">Best streak</div></div>
      <div class="stat"><div class="num">${activeDays().length}</div><div class="mono">Days logged</div></div>
    </div>

    <section class="section"><div class="section-head"><h2 class="h2">Weight trend</h2><button class="link" id="logW">${icon('plus',15,2.2)} Log weight</button></div>
      <div class="card">${weightHead(s,d7,'7 days')}<div class="chart" id="wChart">${weightChart(s,state.profile)}</div>
      ${s.length>=2?`<div class="legend"><span><i style="--c:var(--volt)"></i>Trend</span><span><i style="--c:var(--faint);border-radius:50%"></i>Scale</span>${state.profile.target?'<span><i class="dash" style="--c:var(--cobalt)"></i>Goal</span>':''}</div>`:''}</div>
    </section>

    <section class="section"><div class="section-head"><h2 class="h2">Patterns</h2>
      <div class="segc" id="range" style="width:132px"><button data-v="7" class="${_range===7?'on':''}">7d</button><button data-v="30" class="${_range===30?'on':''}">30d</button></div></div>
      <div class="card">${O.enough?`<div class="observations">${O.items.map((h,i)=>`<div class="obs"><span class="n mono-n">0${i+1}</span><p>${h}</p></div>`).join('')}</div>`
        :`<p class="a" style="margin:0">Kalo needs <b>${O.need} more complete day${O.need>1?'s':''}</b> in this range before it can say anything true about your patterns. Today counts once it's over.</p>`}</div>
      <div class="card">
        <div class="chart-head"><div><span class="mono">Daily calories</span><div class="num" style="margin-top:8px">${S.n?fmt(S.cal):'—'}<span class="mono" style="font-size:11px;margin-left:6px">avg</span></div></div>
          ${S.n?`<span class="delta ${over?'up':''}">${over} of ${S.n} over</span>`:''}</div>
        <div class="chart" id="calChart">${calChart(S)}</div>
        <div class="legend"><span><i style="--c:var(--volt)"></i>Eaten</span><span><i class="hatch"></i>Over goal</span><span><i class="dash" style="--c:var(--volt)"></i>Goal ${fmt(t.target)}</span></div>
      </div>
      <div class="card">
        <div class="chart-head"><div><span class="mono">Protein</span><div class="num" style="margin-top:8px;color:var(--protein)">${S.n?Math.round(S.p):'—'}<span class="mono" style="font-size:11px;margin-left:6px;color:var(--mute)">g avg</span></div></div>
          ${S.n?`<span class="delta ${S.proteinHit/S.n>=.6?'down':''}">${S.proteinHit} of ${S.n} on target</span>`:''}</div>
        <div class="chart" id="pChart">${proteinChart(S)}</div>
        <div class="legend"><span><i style="--c:var(--protein)"></i>On target</span><span><i style="--c:rgba(140,156,255,.35)"></i>Short</span><span><i class="dash" style="--c:var(--protein)"></i>Target ${t.protein} g</span></div>
      </div>
    </section>

    <section class="section"><div class="section-head"><h2 class="h2">History</h2><span class="mono-n mute">Tap a day to open it</span></div>
      <div class="card">${calendar()}</div>
      <div class="field2" style="margin-top:12px"><span class="mute" style="display:flex">${icon('search',20)}</span><input id="histQ" placeholder="Search everything you've logged" value="${esc(_histQ)}" autocomplete="off" enterkeyhint="search"></div>
      <div class="searchres" id="histRes"></div>
    </section>
    <p class="note center" style="margin-top:22px">Log any food or workout to keep today's streak alive.</p>
  </div>`;
  screen.querySelectorAll('.weekstrip .dc').forEach(b=>b.onclick=()=>openDay(b.dataset.k));
  $('logW').onclick=openWeightSheet;
  $('range').onclick=e=>{const b=e.target.closest('button');if(!b)return;_range=+b.dataset.v;const y=screen.scrollTop;render();screen.scrollTop=y;};
  wireBarChart('calChart',S,(d)=>{const diff=d.tot.cal-t.target;return `<div class="r"><span>Eaten</span><b>${fmt(d.tot.cal)} kcal</b></div><div class="r"><span>${diff>0?'Over':'Under'} goal</span><b>${fmt(Math.abs(diff))}</b></div>`;});
  wireBarChart('pChart',S,(d)=>`<div class="r"><span>Protein</span><b>${Math.round(d.tot.p)} g</b></div><div class="r"><span>Target</span><b>${t.protein} g</b></div>`);
  wireWeightChart();wireCalendar();
  const q=$('histQ');q.oninput=()=>{_histQ=q.value;drawHistory();};drawHistory();
}

/* ---- shared bar-chart frame ---- */
function barFrame(n,maxV,goal,{H=196,unit=''}={}){
  const W=340,L=34,top=10,bot=24;
  const step=maxV>2000?1000:maxV>600?500:maxV>150?50:25;
  const nice=Math.ceil(maxV/step)*step;
  const y=v=>H-bot-(v/nice)*(H-top-bot);
  const slot=(W-L)/n,bw=Math.max(4,Math.min(24,slot*0.58));
  let grid='';
  [0,nice/2,nice].forEach(v=>{const gy=y(v);
    grid+=`<line x1="${L}" x2="${W}" y1="${gy}" y2="${gy}" stroke="var(--line)" stroke-width="1"/>`;
    if(Math.abs(gy-y(goal))>12)grid+=`<text class="axis" x="${L-8}" y="${gy+3}" text-anchor="end">${kfmt(v)}${unit}</text>`;});
  return {W,H,L,top,bot,y,slot,bw,grid,cx:i=>L+slot*i+slot/2};
}
function dayLabel(d,i,n){const isT=d.k===todayKey();return n<=7?(isT?'Today':shortDay(d.k).slice(0,3)):(isT?'Now':(i%6===5?keyDate(d.k).getDate():''));}

/* ---- daily calories: lime gradient bars, the over-goal part hatched ---- */
function calChart(S){
  const t=S.t,n=S.days.length,F=barFrame(n,Math.max(t.target*1.2,...S.days.map(d=>d.tot.cal)),t.target);
  let g='';
  S.days.forEach((d,i)=>{const cx=F.cx(i),x=cx-F.bw/2,isT=d.k===todayKey();
    if(foodLogged(d.rec)){const v=d.tot.cal,base=Math.min(v,t.target);
      g+=`<g class="bar-g" data-i="${i}" ${isT?'opacity=".55"':''}>`;
      if(v>t.target){g+=`<rect x="${x}" y="${F.y(base)}" width="${F.bw}" height="${F.y(0)-F.y(base)}" fill="url(#gVolt)"/><path d="${rtop(x,F.y(v),F.bw,F.y(base)-F.y(v)-1.5,4)}" fill="url(#gHatch)"/>`;}
      else g+=`<path d="${rtop(x,F.y(v),F.bw,F.y(0)-F.y(v),4)}" fill="url(#gVolt)"/>`;
      g+=`</g>`;
    }else g+=`<circle cx="${cx}" cy="${F.y(0)-3}" r="2" fill="var(--faint)"/>`;
    const lab=dayLabel(d,i,n);if(lab!=='')g+=`<text class="axis ${isT?'on':''}" x="${cx}" y="${F.H-6}" text-anchor="middle">${lab}</text>`;
    g+=`<rect class="hit" data-i="${i}" x="${F.L+F.slot*i}" y="0" width="${F.slot}" height="${F.H}" fill="transparent" style="cursor:pointer"/>`;
  });
  const gy=F.y(t.target);
  return `<svg viewBox="0 0 ${F.W} ${F.H}" role="img" aria-label="Calories per day for the last ${n} days">
    <defs><linearGradient id="gVolt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D8FF3E"/><stop offset="1" stop-color="#D8FF3E" stop-opacity=".45"/></linearGradient>
      <pattern id="gHatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="rgba(255,132,102,.22)"/><rect width="2" height="5" fill="#FF8466"/></pattern></defs>
    ${F.grid}${g}
    <line x1="${F.L}" x2="${F.W}" y1="${gy}" y2="${gy}" stroke="#D8FF3E" stroke-opacity=".7" stroke-width="1.2" stroke-dasharray="2 4"/>
    <text class="axis goal" x="${F.L-8}" y="${gy+3}" text-anchor="end">${kfmt(t.target)}</text>
  </svg>`;
}
/* ---- protein: bars against the target; short days are dimmed ---- */
function proteinChart(S){
  const t=S.t,n=S.days.length,F=barFrame(n,Math.max(t.protein*1.3,...S.days.map(d=>d.tot.p)),t.protein,{H:170});
  let g='';
  S.days.forEach((d,i)=>{const cx=F.cx(i),x=cx-F.bw/2,isT=d.k===todayKey();
    if(foodLogged(d.rec)){const v=d.tot.p,hit=v>=t.protein*0.9;
      g+=`<g class="bar-g" data-i="${i}" ${isT?'opacity=".55"':''}><path d="${rtop(x,F.y(v),F.bw,F.y(0)-F.y(v),4)}" fill="${hit?'url(#gProt)':'rgba(140,156,255,.32)'}"/></g>`;
    }else g+=`<circle cx="${cx}" cy="${F.y(0)-3}" r="2" fill="var(--faint)"/>`;
    const lab=dayLabel(d,i,n);if(lab!=='')g+=`<text class="axis ${isT?'on':''}" x="${cx}" y="${F.H-6}" text-anchor="middle">${lab}</text>`;
    g+=`<rect class="hit" data-i="${i}" x="${F.L+F.slot*i}" y="0" width="${F.slot}" height="${F.H}" fill="transparent" style="cursor:pointer"/>`;
  });
  const gy=F.y(t.protein);
  return `<svg viewBox="0 0 ${F.W} ${F.H}" role="img" aria-label="Protein per day against your target">
    <defs><linearGradient id="gProt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8C9CFF"/><stop offset="1" stop-color="#8C9CFF" stop-opacity=".5"/></linearGradient></defs>
    ${F.grid}${g}
    <line x1="${F.L}" x2="${F.W}" y1="${gy}" y2="${gy}" stroke="#8C9CFF" stroke-opacity=".8" stroke-width="1.2" stroke-dasharray="2 4"/>
    <text class="axis" x="${F.L-8}" y="${gy+3}" text-anchor="end" style="fill:var(--protein)">${t.protein}g</text>
  </svg>`;
}
/* tap a bar: dim the rest, show the day */
function wireBarChart(id,S,body){
  const box=$(id);if(!box)return;
  box.querySelectorAll('.hit').forEach(h=>h.onclick=()=>{
    const i=h.dataset.i,d=S.days[+i];const old=box.querySelector('.chart-tip');
    box.classList.remove('picked');box.querySelectorAll('.bar-g.on').forEach(x=>x.classList.remove('on'));
    if(old){old.remove();if(old.dataset.i===i)return;}
    const bar=box.querySelector(`.bar-g[data-i="${i}"]`);if(bar){bar.classList.add('on');box.classList.add('picked');}
    const pct=(34+((340-34)/S.days.length)*(+i+.5))/340*100;
    const tip=document.createElement('div');tip.className='chart-tip';tip.dataset.i=i;
    tip.style.left=`clamp(78px, ${pct}%, calc(100% - 78px))`;
    tip.innerHTML=`<span class="mono">${keyDate(d.k).toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})}</span>
      ${foodLogged(d.rec)?`<div style="margin-top:6px">${body(d)}</div>`:`<div style="margin-top:6px;font-size:13px">Nothing logged</div>`}
      <button>Open day →</button>`;
    box.appendChild(tip);buzz(5);
    tip.querySelector('button').onclick=()=>openDay(d.k);
  });
}

/* ---- weight: smoothed trend over the raw readings ---- */
function weightHead(s,ch,label){
  const last=s[s.length-1];if(!last)return '';
  return `<div class="chart-head"><div><span class="mono">Trend weight</span><div class="num" style="margin-top:8px">${last.trend.toFixed(1)}<span class="mono" style="font-size:11px;margin-left:6px">kg</span></div></div>
    ${ch!=null?`<span class="delta ${ch<0?'down':ch>0?'up':''}">${ch>0?'+':ch<0?'−':''}${Math.abs(ch)} kg · ${label}</span>`:''}</div>`;
}
function weightChart(s,p,{H=180,days=90}={}){
  if(s.length<2)return `<div class="empty"><div class="title-s">One point isn't a line</div>Log your weight on a few mornings and the trend appears here.</div>`;
  const from=addDays(todayKey(),-days);let P=s.filter(w=>w.date>=from);if(P.length<2)P=s.slice(-2);
  const W=340,L=34,top=12,bot=22;
  const vals=P.flatMap(w=>[w.kg,w.trend]);const hasT=p.target&&Math.abs(p.target-P[P.length-1].trend)<6;if(hasT)vals.push(p.target);
  const mn=Math.floor((Math.min(...vals)-0.3)*2)/2,mx=Math.ceil((Math.max(...vals)+0.3)*2)/2;
  const t0=keyDate(P[0].date).getTime(),t1=keyDate(P[P.length-1].date).getTime();
  const x=d=>L+4+((keyDate(d).getTime()-t0)/((t1-t0)||1))*(W-L-10),y=v=>H-bot-((v-mn)/((mx-mn)||1))*(H-top-bot);
  const pts=P.map(w=>[x(w.date),y(w.trend)]);
  const line=pts.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' ');
  const area=line+` L${pts[pts.length-1][0].toFixed(1)} ${H-bot} L${pts[0][0].toFixed(1)} ${H-bot} Z`;
  let grid='';[mn,(mn+mx)/2,mx].forEach(v=>{const gy=y(v);grid+=`<line x1="${L}" x2="${W}" y1="${gy}" y2="${gy}" stroke="var(--line)"/>`;
    if(!hasT||Math.abs(gy-y(p.target))>12)grid+=`<text class="axis" x="${L-8}" y="${gy+3}" text-anchor="end">${(Math.round(v*10)/10)}</text>`;});
  const tgt=hasT?`<line x1="${L}" x2="${W}" y1="${y(p.target)}" y2="${y(p.target)}" stroke="var(--cobalt)" stroke-width="1.2" stroke-dasharray="2 4"/><text class="axis" x="${L-8}" y="${y(p.target)+3}" text-anchor="end" style="fill:var(--cobalt)">${p.target}</text>`:'';
  const last=pts[pts.length-1];
  const data=JSON.stringify(P.map((w,i)=>[+pts[i][0].toFixed(1),+pts[i][1].toFixed(1),w.date,w.kg,w.trend]));
  return `<svg viewBox="0 0 ${W} ${H}" id="wsvg" data-pts='${data}' role="img" aria-label="Weight trend over ${days} days">
    <defs><linearGradient id="gArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D8FF3E" stop-opacity=".16"/><stop offset=".75" stop-color="#D8FF3E" stop-opacity="0"/></linearGradient></defs>
    ${grid}${tgt}
    <path d="${area}" fill="url(#gArea)"/>
    ${P.map(w=>`<circle cx="${x(w.date).toFixed(1)}" cy="${y(w.kg).toFixed(1)}" r="2.4" fill="var(--faint)"/>`).join('')}
    <path d="${line}" fill="none" stroke="#D8FF3E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${last[0]}" cy="${last[1]}" r="10" fill="rgba(216,255,62,.16)"/><circle cx="${last[0]}" cy="${last[1]}" r="4.5" fill="#D8FF3E" stroke="var(--card)" stroke-width="2"/>
    <text class="axis" x="${L+4}" y="${H-5}">${shortDate(P[0].date)}</text><text class="axis" x="${W}" y="${H-5}" text-anchor="end">${shortDate(P[P.length-1].date)}</text>
    <g id="wscrub" style="display:none"><line y1="${top}" y2="${H-bot}" stroke="var(--ink-2)" stroke-width="1" stroke-dasharray="2 3"/><circle r="5" fill="var(--ink)" stroke="var(--card)" stroke-width="2"/></g>
  </svg>`;
}
/* drag across the weight chart to read any point */
function wireWeightChart(){
  const svg=$('wsvg');if(!svg)return;const box=svg.parentNode;const P=JSON.parse(svg.dataset.pts);
  const g=$('wscrub');let tip=null;
  const show=e=>{const r=svg.getBoundingClientRect(),vx=(e.clientX-r.left)/r.width*340;let bi=0;P.forEach((q,i)=>{if(Math.abs(q[0]-vx)<Math.abs(P[bi][0]-vx))bi=i;});
    const [px,py,date,kg,tr]=P[bi];g.style.display='';
    g.querySelector('line').setAttribute('x1',px);g.querySelector('line').setAttribute('x2',px);
    g.querySelector('circle').setAttribute('cx',px);g.querySelector('circle').setAttribute('cy',py);
    if(!tip){tip=document.createElement('div');tip.className='chart-tip';box.appendChild(tip);}
    tip.style.left=`clamp(78px, ${px/340*100}%, calc(100% - 78px))`;
    tip.innerHTML=`<span class="mono">${keyDate(date).toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})}</span><div class="r" style="margin-top:6px"><span>Scale</span><b>${kg} kg</b></div><div class="r"><span>Trend</span><b>${tr} kg</b></div>`;};
  const hide=()=>{g.style.display='none';if(tip){tip.remove();tip=null;}};
  svg.style.touchAction='pan-y';
  svg.onpointerdown=e=>{show(e);svg.setPointerCapture(e.pointerId);};
  svg.onpointermove=e=>{if(e.pointerType==='mouse'||svg.hasPointerCapture(e.pointerId))show(e);};
  svg.onpointerup=svg.onpointercancel=e=>{if(e.pointerType!=='mouse')setTimeout(hide,1400);};
  svg.onpointerleave=e=>{if(e.pointerType==='mouse')hide();};
}

/* ---- diary calendar: lime intensity = how much of the goal was eaten ---- */
function calendar(){
  const now=keyDate(todayKey());if(!_calMonth)_calMonth=new Date(now.getFullYear(),now.getMonth(),1);
  const m=_calMonth,y=m.getFullYear(),mo=m.getMonth(),first=(new Date(y,mo,1).getDay()+6)%7,days=new Date(y,mo+1,0).getDate();
  const t=calc(state.profile),isCur=y===now.getFullYear()&&mo===now.getMonth();
  let cells='';for(let i=0;i<first;i++)cells+='<span></span>';
  for(let d=1;d<=days;d++){const k=dkey(new Date(y,mo,d,12));const rec=state.days[k],fut=k>todayKey();
    if(foodLogged(rec)){const c=dayTotals(rec).cal,ratio=Math.min(c/t.target,1.2),a=+(0.25+0.75*ratio/1.2).toFixed(2);
      cells+=`<button class="cday logged ${k===todayKey()?'today':''}" data-k="${k}" style="background:rgba(216,255,62,${a});${a<0.6?'color:var(--ink)':''}" aria-label="${shortDate(k)}: ${fmt(c)} kcal">${d}${c>t.target*1.05?'<span class="ov"></span>':''}</button>`;}
    else cells+=`<button class="cday ${fut?'future':''} ${k===todayKey()?'today':''}" data-k="${k}" aria-label="${shortDate(k)}: nothing logged">${d}</button>`;}
  return `<div class="cal-h"><span class="h3">${m.toLocaleDateString('en-IN',{month:'long',year:'numeric'})}</span>
    <div class="daynav"><button class="iconbtn" id="calPrev" aria-label="Previous month">${icon('left',18)}</button><button class="iconbtn" id="calNext" ${isCur?'disabled':''} aria-label="Next month">${icon('right',18)}</button></div></div>
    <div class="calgrid">${['M','T','W','T','F','S','S'].map(d=>`<span class="dow">${d}</span>`).join('')}${cells}</div>
    <div class="legend"><span><i style="--c:rgba(216,255,62,.35)"></i>Light day</span><span><i style="--c:var(--volt)"></i>On goal</span><span><i style="--c:var(--fat);border-radius:50%"></i>Over</span></div>`;
}
function wireCalendar(){
  screen.querySelectorAll('.cday[data-k]').forEach(b=>b.onclick=()=>openDay(b.dataset.k));
  const nav=d=>{_calMonth=new Date(_calMonth.getFullYear(),_calMonth.getMonth()+d,1);const y=screen.scrollTop;render();screen.scrollTop=y;};
  $('calPrev').onclick=()=>nav(-1);$('calNext').onclick=()=>nav(1);
}
function drawHistory(){
  const box=$('histRes');const q=_histQ.trim().toLowerCase();
  if(q.length<2){box.innerHTML=`<p class="note" style="margin-top:10px">Find a dish you've had before and log it again in one tap.</p>`;return;}
  const hits={};Object.keys(state.days).forEach(k=>(state.days[k].log||[]).forEach(f=>{if(!f.name.toLowerCase().includes(q))return;
    const h=hits[f.name]||(hits[f.name]={n:0,last:'',f});h.n++;if(k>h.last){h.last=k;h.f=f;}}));
  const L=Object.values(hits).sort((a,b)=>a.last<b.last?1:-1).slice(0,12);
  if(!L.length){box.innerHTML=`<p class="note" style="margin-top:10px">Nothing called “${esc(_histQ.trim())}” in your log yet.</p>`;return;}
  box.innerHTML=L.map((h,i)=>`<button class="hr" data-h="${i}">${vmark(h.f.diet)}<div class="txt"><div class="nm">${esc(h.f.name)}</div><div class="d mono-n">${h.n}× · last ${relDay(h.last)}</div></div><span class="num num-xs">${h.f.cal}</span><span class="faint" style="display:flex">${icon('plus',18,2)}</span></button>`).join('');
  box.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>openPortionSheet(L[+b.dataset.h].f,{meal:mealNow(),key:todayKey()}));
}
