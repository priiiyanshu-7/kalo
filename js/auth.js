/* ============================================================
   Kalo — auth screen (Google sign-in)
   Shown only when Supabase is configured and no user is signed in.
   ============================================================ */
function renderAuth(){
  showNav(false);
  screen.innerHTML=`<div class="auth">
    <div>
      <span class="mono" style="color:var(--night-mute)">Calories · protein · meals</span>
      <div class="wordmark">kalo<span class="dot" aria-hidden="true"></span></div>
      <p class="lede">Know what you ate, in seconds. Type it, snap it, or tap something you've had before.</p>
      <div class="proof">
        <div><span class="mono">Indian + world foods</span><div class="num num-m" style="margin-top:6px">${FOODS.length}</div></div>
        <div><span class="mono">To log a meal</span><div class="num num-m" style="margin-top:6px;color:var(--volt)">1 tap</div></div>
      </div>
    </div>
    <div>
      <button class="btn gbtn block" id="gsignin">${GOOGLE_SVG} Continue with Google</button>
      <button class="btn btn-quiet block" id="localOnly">Continue without an account</button>
      <p class="fine">Estimates for everyday tracking, not medical advice.</p>
    </div>
  </div>`;
  $('gsignin').onclick=async()=>{
    $('gsignin').innerHTML=`<span class="spin"></span> Redirecting…`;$('gsignin').disabled=true;
    try{await cloudSignInGoogle();}catch(e){alert('Could not start Google sign-in. If you are opening the file directly, host it over http(s) first.');$('gsignin').disabled=false;$('gsignin').innerHTML=`${GOOGLE_SVG} Continue with Google`;}
  };
  $('localOnly').onclick=()=>{ guestMode=true; state=loadLocal()||fresh(); state.viewDate=todayKey(); render(); };
}
