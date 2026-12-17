/* Sundown Post. At 60 Hz a lane change takes eight ticks.
   In each half of the road, 0 means outside and 2 means inside. */
const Post = (() => {
  const quota=14, names=['Marina','Midtown','Ferry Pier'], lanes=['Wide','Middle','Close'];
  function rng(seed) {
    let n=seed>>>0;
    return () => ((n=(Math.imul(1664525,n)+1013904223)>>>0) / 4294967296);
  }
  function timetable(seed) {
    const rand=rng(seed);
    function shuffle(list) {
      for (let i=list.length-1; i>0; --i) {
        const j=Math.floor(rand()*(i+1));
        [list[i],list[j]]=[list[j],list[i]];
      }
      return list;
    }
    const fav=seed%2?'C':'M', other=fav==='C'?'M':'C';
    let tick=0;
    const rows=[];
    for (let d=0;d<3;d++) {
      const specs=['both',...shuffle(['split',fav,other,fav,d===1?fav:other])];
      const blocked=[...shuffle([0,1,2]),...shuffle([0,1,2])];
      if (!d && blocked[0]===1) [blocked[0],blocked[1]]=[blocked[1],blocked[0]];
      specs.forEach((spec,i)=>{
        const wall=blocked[i], free=shuffle([0,1,2].filter(x=>x!==wall));
        const coral=(!i && !d)?1:free[0];
        const mint=spec==='both'?coral:free[1];
        const c=spec==='C'?2:1,m=spec==='M'?2:1;
        tick+=rows.length===0?180:[110,97,86][d];
        rows.push({tick,wall,side:rand()>.5?1:0,coral,mint,c,m,zone:d});
      });
    }
    return rows;
  }
  function start(seed=7) {
    if (!Number.isInteger(seed)||seed<1||seed>999) throw RangeError('Route must be 1 through 999');
    return {seed,rows:timetable(seed),time:0,pos:8,target:1,status:'drive',
      coral:0,mint:0,hits:0,gate:0,flash:null};
  }
  function steer(s,lane){
    if(s.status==='drive' && Number.isInteger(lane))s.target=Math.max(0,Math.min(2,lane));
  }
  function pause(s){
    if(s.status==='drive')s.status='paused';
    else if(s.status==='paused')s.status='drive';
  }
  function tick(s){
    if(s.status!=='drive')return;
    s.time++;
    s.pos+=Math.sign(s.target*8-s.pos);
    const row=s.rows[s.gate];
    if(!row||row.tick!==s.time)return;
    const lane=Math.round(s.pos/8);
    const coral=lane===row.coral?row.c:0,mint=lane===row.mint?row.m:0;
    const hit=lane===row.wall;
    s.coral+=coral;s.mint+=mint;s.hits+=Number(hit);
    s.gate++;
    s.flash={at:s.time,coral,mint,hit,lane,side:row.side};
    if(s.hits>=3)s.status='crash';
    else if(s.gate===s.rows.length)s.status=Math.min(s.coral,s.mint)>=quota?'won':'short';
    return s.flash;
  }
  return {quota,names,lanes,rng,timetable,start,steer,pause,tick};
})();
if(typeof module!=='undefined')module.exports=Post;
