const MobileInput = (() => {
  const state = {left:false,right:false,up:false,down:false};
  const query = '(max-width: 850px) and (any-pointer: coarse), (max-height: 600px) and (any-pointer: coarse)';
  let pointer = null, stick;
  function direction(x,y,radius=35) {
    const scale = Math.min(1,radius/(Math.hypot(x,y)||1));
    x*=scale; y*=scale;
    return {x,y,left:x < -10,right:x > 10,up:y < -10,down:y > 10};
  }
  function reset() { pointer=null; Object.keys(state).forEach(k=>state[k]=false); if(stick) stick.style.transform='translate(-50%, -50%)'; }
  function enabled(){ return typeof matchMedia !== 'undefined' && matchMedia(query).matches; }
  function bind(actions) {
    const base=document.getElementById('joystick'); stick=document.getElementById('joystick-stick');
    function move(e){ if(e.pointerId!==pointer)return; const r=base.getBoundingClientRect(); const d=direction(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2); for(const k of Object.keys(state))state[k]=d[k]; stick.style.transform='translate(calc(-50% + '+d.x+'px), calc(-50% + '+d.y+'px))'; }
    base.addEventListener('pointerdown',e=>{if(pointer!==null||e.button!==0)return; pointer=e.pointerId; base.setPointerCapture(pointer); move(e);});
    base.addEventListener('pointermove',move);
    for(const name of ['pointerup','pointercancel','lostpointercapture'])base.addEventListener(name,e=>{if(e.pointerId===pointer)reset();});
    window.addEventListener('blur',reset); document.addEventListener('visibilitychange',reset); matchMedia(query).addEventListener('change',reset);
    for(const k of ['fire','weapon','pause'])document.getElementById('mobile-'+k).addEventListener('click',actions[k]);
  }
  function update(s) {
    document.getElementById('mobile-score').textContent='Score '+s.score+' / Wave '+s.wave;
    if(s.player)document.getElementById('mobile-health').textContent='Shield '+Math.ceil(s.player.shield)+' / Hull '+Math.ceil(s.player.structure);
    const fire=document.getElementById('mobile-fire'); fire.textContent='AUTO '+(s.autoFire?'ON':'OFF'); fire.setAttribute('aria-pressed',String(s.autoFire));
    document.getElementById('mobile-weapon').textContent=s.currentWeapon.toUpperCase()+' L'+s.weaponLevels[s.currentWeapon];
  }
  return {state,direction,reset,enabled,bind,update};
})();
if(typeof module!=='undefined')module.exports=MobileInput;
