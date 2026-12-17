(() => {
 const by=id=>document.getElementById(id), show=(id,yes)=>by(id).hidden=!yes;
 const keys=[...document.querySelectorAll('.lane')];
 const render=paintCity(document.querySelector('canvas'));
 let s=Post.start(7), intro=true, voice=false, ctx=null, resume=false, frame=0, last=0, buffer=0;
 function bell(frequency,duration=.15,offset=0){
  if(!voice||!ctx)return;
  const osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime+offset;
  osc.type='triangle';osc.frequency.value=frequency;
  gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(.16,t+.012);
  gain.gain.exponentialRampToValueAtTime(.001,t+duration);
  osc.connect(gain);gain.connect(ctx.destination);osc.start(t);osc.stop(t+duration+.01);
 }
 function select(i){
  if(intro||s.status!=='drive'||by('guide').open)return;
  const old=s.target;Post.steer(s,i);
  if(old!==s.target)bell(220+70*s.target,.1);
  sync();
 }
 function play(next=false){
  s=Post.start(next?s.seed%999+1:s.seed);intro=false;last=0;buffer=0;
  bell(392);bell(523,.2,.1);sync();
 }
 function toggle(){
  if(intro||by('guide').open)return;
  Post.pause(s);last=0;buffer=0;sync();
 }
 function sync(){
  by('route').textContent='ROUTE '+String(s.seed).padStart(3,'0');
  const running=!intro&&s.status==='drive',paused=s.status==='paused';
  show('launch',intro);show('top',intro);show('drive',running);show('dock',intro||running);
  show('hud',running);show('pause',running);show('modal',!intro&&!running);
  show('restart',running);show('next',!paused);
  by('red').textContent='✉ '+s.coral+' / 14';by('green').textContent='✉ '+s.mint+' / 14';
  by('district').textContent=Post.names[Math.min(2,Math.floor(s.gate/6))]+' '+Math.min(18,s.gate+1)+'/18';
  by('life').textContent='♥'.repeat(3-s.hits)+'♡'.repeat(s.hits);
  by('hint').textContent=intro?'Tap Start or press Space. Use 1, 2, 3 or the arrows to steer.':running?'Read the three choices above the road. Avoid ×. Pick up +2.':'The route stays the same on a retry.';
  keys.forEach((el,k)=>{el.classList.toggle('active',k===s.target);el.setAttribute('aria-pressed',String(k===s.target))});
  if(!intro&&!running){
   by('headline').textContent={paused:'Taking a break',won:'Ferry made!',short:'A bag came up short',crash:'Out of hearts'}[s.status];
   by('mode').textContent='ROUTE '+s.seed+'  /  '+s.gate+' OF 18 GATES';
   by('summary').textContent='Coral '+s.coral+'/14  ·  Mint '+s.mint+'/14. '+({paused:'Resume when you’re ready.',won:'Both bags are aboard. Try a new route.',short:'Collect doubles and give split decisions to the van that needs more.',crash:'The × marks a parked car. Try the same road again.'})[s.status];
   by('again').textContent=paused?'Resume':'Retry route';
  }
  by('live').textContent=running?'Gate '+(s.gate+1)+'. Coral '+s.coral+'. Mint '+s.mint+'. '+(3-s.hits)+' hearts.':intro?'Sundown Post':by('headline').textContent;
  render(s,intro?frame:s.time,intro);
 }
 by('start').onclick=()=>play();
 by('again').onclick=()=>s.status==='paused'?toggle():play();
 by('next').onclick=()=>play(true);
 by('restart').onclick=()=>play();
 by('pause').onclick=toggle;
 by('help').onclick=()=>{
  resume=!intro&&s.status==='drive';
  if(resume)toggle();
  by('guide').showModal();
 };
 by('got').onclick=()=>by('guide').close();
 by('guide').onclose=()=>{if(resume&&s.status==='paused'&&!document.hidden)toggle();resume=false};
 by('sound').onclick=()=>{
  if(!window.AudioContext){by('sound').textContent='No audio';return}
  if(!ctx)ctx=new AudioContext();
  voice=!voice;ctx.resume();by('sound').textContent=voice?'Sound on':'Sound off';bell(523);
 };
 keys.forEach((el,k)=>{
  el.onpointerdown=e=>{if(e.button===0){e.preventDefault();select(k)}};
  el.onclick=()=>select(k);
 });
 addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||by('guide').open)return;
  const key=e.key.toLowerCase();
  if(![' ','r','p','a','d','1','2','3','arrowleft','arrowright','escape'].includes(key))return;
  e.preventDefault();if(e.repeat)return;
  if(key==='r')return play();
  if(key===' '&&(intro||!['drive','paused'].includes(s.status)))return play();
  if([' ','p','escape'].includes(key))return toggle();
  if(['1','2','3'].includes(key))select(Number(key)-1);
  else select(s.target+(['arrowleft','a'].includes(key)?-1:1));
 });
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&!intro&&s.status==='drive')toggle()});
 addEventListener('resize',sync);
 function step(stamp){
  const delta=last?Math.min(150,stamp-last):0;last=stamp;
  if(intro){frame+=delta*.06;render(s,frame,true)}
  else if(s.status==='drive'){
   buffer+=delta*.06;
   while(buffer>=1&&s.status==='drive'){
    buffer-=1;const e=Post.tick(s);
    if(e){
     if(e.hit)bell(88,.34);
     if(e.coral)bell(523,.18);
     if(e.mint)bell(784,.18);
     if(e.coral+e.mint===2)bell(1046,.16,.08);
     if(s.status==='won')[523,659,784,1046].forEach((x,i)=>bell(x,.25,.15+i*.1));
     sync();
    }
   }
   render(s,s.time);
  }
  requestAnimationFrame(step);
 }
 sync();requestAnimationFrame(step);
})();
