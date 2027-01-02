'use strict';
// Exercises: timer and history retain the pre-4.7.2 local data format.
function mountPractice({$,tr,ensureAudio,getAudio,clicking}){
const KEY='altitel-practice-v3';
const record=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const between=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
const shortText=s=>typeof s==='string'&&s.length>0&&s.length<=512;
const validBlock=b=>record(b)&&shortText(b.name)&&between(b.min,1,90);
function validRoutine(v){
 return record(v)&&Array.isArray(v.routine)&&v.routine.every(validBlock)&&
  Array.isArray(v.logs)&&v.logs.every(l=>validBlock(l)&&typeof l.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(l.date));
}

const initialState=()=>({routine:[
 {name:tr('Kromatik Isınma|Chromatic Warm-up'),min:5},
 {name:'Alternate Picking',min:10},
 {name:'Blues Backing 90 BPM',min:10}
],logs:[]});
const pane=$('routine');
let state,stored,useDefaults=true,curIdx=0,secLeft=0,tickId=null,deadline=0;
function sync(){
 let raw=null;
 try{raw=localStorage.getItem(KEY)}catch{}
 if(state && stored===raw)return;
 stopTimer();silence();
 stored=raw;useDefaults=true;state=initialState();
 try{const previous=JSON.parse(raw);if(validRoutine(previous)){state=previous;useDefaults=false}}catch{}
 curIdx=0;secLeft=(state.routine[0]?.min||0)*60;
 render();
}
function saveState(){
 useDefaults=false;
 try{
  // A restore may have replaced the routine in another tab before its storage event arrived.
  if(localStorage.getItem(KEY)!==stored){sync();return false}
  const next=JSON.stringify(state);
  localStorage.setItem(KEY,next);stored=next;
  $('routineNotice').textContent='';
 }catch{
  $('routineNotice').textContent=tr('Kayıt yapılamadı. Son değişiklikler yalnızca bu sayfada geçerli.|Could not save. Recent changes are only available on this page.');
 }
 return true;
}

const chimes=new Set();
function silence(){
 chimes.forEach(o=>{try{o.stop()}catch{}});chimes.clear();
}
function chime(){
 if(clicking()||document.hidden)return;
 try{
  const ctx=getAudio();if(!ctx||ctx.state!=='running')return;
  const t=ctx.currentTime;
  [523.25,659.25,783.99].forEach((f,i)=>{
   const o=ctx.createOscillator(),g=ctx.createGain();
   o.type='triangle';o.frequency.value=f;
   g.gain.setValueAtTime(0,t+i*.11);g.gain.linearRampToValueAtTime(.22,t+i*.11+.01);g.gain.exponentialRampToValueAtTime(.0001,t+i*.11+.45);
   chimes.add(o);
   o.onended=()=>{chimes.delete(o);o.disconnect();g.disconnect()};
   o.connect(g).connect(ctx.destination);o.start(t+i*.11);o.stop(t+i*.11+.48);
  });
 }catch{}
}
function fmt(s){return [Math.floor(s/60),s%60].map(x=>String(x).padStart(2,'0')).join(':')}
function dayOf(d=new Date()){
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
function calcStreak(logs){
 const days=new Set(logs.map(l=>l.date));
 let streak=0,d=new Date();
 for(let i=0;i<365;i++){
  const iso=dayOf(d);
  if(days.has(iso)){streak++;d.setDate(d.getDate()-1)}
  else if(i===0){d.setDate(d.getDate()-1)}
  else break;
 }
 return streak;
}
function updateStats(){
 const today=new Date();
 const first=new Date(today);first.setDate(first.getDate()-6);
 const weekAgo=dayOf(first);
 const total=state.logs.reduce((s,l)=>s+(l.min||0),0);
 const week=state.logs.filter(l=>l.date>=weekAgo&&l.date<=dayOf(today)).reduce((s,l)=>s+(l.min||0),0);
 $('stStreak').textContent=calcStreak(state.logs);
 $('stWeek').textContent=week;
 $('stTotal').textContent=total;
 $('logList').replaceChildren(...state.logs.slice(0,10).map(l=>{
  const d=document.createElement('div');
  const s1=document.createElement('span');s1.textContent=String(l.date||'')+' · '+String(l.name||'');
  const s2=document.createElement('span');s2.textContent=(Number(l.min)||0)+' '+tr('dk|min');
  d.append(s1,s2);
  return d;
 }));
 if(!state.logs.length){
  const e=document.createElement('small');e.style.color='var(--dim)';
  e.textContent=tr('Henüz kayıtlı oturum yok.|No completed sessions yet.');
  $('logList').append(e);
 }
}
function drawTimer(){
 $('timerDisplay').textContent=fmt(secLeft);
 $('startBtn').textContent=tickId!==null?tr('Duraklat|Pause'):secLeft<duration()?tr('Sürdür|Resume'):tr('Başlat|Start');
}
function duration(){return (state.routine[curIdx]?.min||0)*60}
function renderRoutine(){
 const active=state.routine[curIdx];
 $('curLabel').textContent=active?.name||tr('Başlamak için bir çalışma ekle.|Add an activity to start.');
 $('routineSize').textContent=state.routine.reduce((n,item)=>n+item.min,0)+' '+tr('dk|min');
 for(const id of ['startBtn','skipBtn','resetBtn'])$(id).disabled=!active;
 drawTimer();
 $('routineList').replaceChildren(...state.routine.map((it,i)=>{
  const div=document.createElement('div');div.className='item'+(i===curIdx?' active':'');
  const g=document.createElement('div');g.className='grow';
  const b=document.createElement('b');b.textContent=it.name;
  const sm=document.createElement('small');sm.textContent=it.min+' '+tr('dakika|min');
  g.append(b,sm);
  const sel=document.createElement('button');sel.textContent=tr('Seç|Load');
  sel.setAttribute('aria-label',tr('Seç: |Load: ')+it.name);
  sel.onclick=()=>{stopTimer();curIdx=i;secLeft=duration();renderRoutine()};
  const del=document.createElement('button');del.textContent='×';
  del.setAttribute('aria-label',tr('Sil: |Delete: ')+it.name);
  del.onclick=()=>{
   const removedCurrent=i===curIdx;
   stopTimer();state.routine.splice(i,1);
   if(i<curIdx)curIdx--;
   if(curIdx>=state.routine.length)curIdx=0;
   if(removedCurrent||!state.routine.length)secLeft=duration();
   saveState();renderRoutine();
  };
  div.append(g,sel,del);return div;
 }));
}
function render(){
 if(useDefaults)state=initialState();
 updateStats();renderRoutine();
}
function stopTimer(){
 if(tickId===null)return;
 clearInterval(tickId);tickId=null;
 if(!clicking())window.ALTITEL_IOS?.releaseWakeLock();
 drawTimer();
}
function finishBlock(completed=true){
 const current=state.routine[curIdx];
 if(current&&completed){
  state.logs.unshift({date:dayOf(),name:current.name,min:current.min});
  state.logs=state.logs.slice(0,200);
  if(!saveState())return;
  updateStats();chime();
 }
 if(curIdx<state.routine.length-1)curIdx++;
 else{stopTimer();curIdx=0}
 secLeft=duration();deadline=Date.now()+secLeft*1000;
 renderRoutine();
}
$('startBtn').onclick=()=>{
 if(tickId!==null)return stopTimer();
 if(!state.routine.length)return;
 // Prime shared audio in the user gesture (iOS); audio restrictions must not block the timer.
 ensureAudio().catch(()=>{});
 window.ALTITEL_IOS?.requestWakeLock();
 deadline=Date.now()+secLeft*1000;
 tickId=setInterval(()=>{
  secLeft=Math.max(0,Math.ceil((deadline-Date.now())/1000));
  if(!secLeft)finishBlock();else drawTimer();
 },1000);
 drawTimer();
};
$('skipBtn').onclick=()=>{if(state.routine.length){stopTimer();finishBlock(false)}};
$('resetBtn').onclick=()=>{stopTimer();secLeft=duration();renderRoutine()};
$('routineForm').onsubmit=e=>{
 e.preventDefault();
 const name=$('newName').value.trim(),min=+$('newMin').value;
 if(!name){$('newName').focus();return}
 if(!between(min,1,90))return;
 if(!state.routine.length){curIdx=0;secLeft=min*60}
 state.routine.push({name,min});$('newName').value='';saveState();renderRoutine();
};
function loadPreset(items){
 if(stored&&state.routine.length&&!confirm(tr('Mevcut rutinin yerine bu rutini yükleyelim mi?|Replace your current routine with this preset?')))return;
 stopTimer();state.routine=items;curIdx=0;secLeft=duration();saveState();renderRoutine();
}
$('preWarm').onclick=()=>loadPreset([{name:tr('Akort + Kromatik Isınma|Tuning + Chromatic Warm-up'),min:5},{name:tr('Temel Legato / H-P|Basic Legato / H-P'),min:5}]);
$('preShred').onclick=()=>loadPreset([{name:tr('Isınma (1-2-3-4)|Warm-up (1-2-3-4)'),min:5},{name:'Alternate Picking 3-NPS',min:10},{name:tr('Sweep / Economy Arpej|Sweep / Economy Arpeggios'),min:10}]);
$('preBlues').onclick=()=>loadPreset([{name:tr('Kulak Eğitimi (Aralıklar)|Ear Training (Intervals)'),min:5},{name:'Bend & Vibrato',min:5},{name:'Blues Rock 90 BPM Jam',min:10}]);


function openAnchor(){
 if(location.hash==='#routine'){
  pane.open=true;
  $('routineToggle').scrollIntoView({block:'start'});
 }
}
pane.addEventListener('toggle',()=>{
 if(!pane.open){stopTimer();silence()}
});
window.addEventListener('hashchange',openAnchor);
window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null)sync()});
window.addEventListener('pagehide',()=>{stopTimer();silence()});
sync();openAnchor();
return {render,sync,silence,running:()=>tickId!==null};
}
