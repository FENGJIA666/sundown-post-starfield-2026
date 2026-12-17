/* Run node tests.cjs from this directory. No downloads. */
const P=require('./route.js'),assert=require('node:assert/strict');
function advance(s,n){for(let i=0;i<n;i++)P.tick(s)}
function drive(seed,policy){
 const s=P.start(seed);
 for(const r of s.rows){
   if(s.status!=='drive')break;
   const k=policy(r,s);P.steer(s,k);advance(s,r.tick-s.time);
 }
 return s;
}
// Count every path, merging only states with identical inventory and hits.
// Adjacent gates allow more ticks than a two-lane maneuver requires.
function outcomes(rows){
 let counts=new Map([[0,1]]);
 for(const r of rows){
   const next=new Map();
   for(const [key,n] of counts)for(let k=0;k<3;k++){
     const q=key+(r.coral===k?r.c:0)+64*(r.mint===k?r.m:0)+4096*(r.wall===k);
     next.set(q,(next.get(q)||0)+n);
   }
   counts=next;
 }
 let won=0,sum=0;
 for(const [q,n] of counts) {
   sum+=n;
   if((q%64)>=14 && ((q>>6)%64)>=14 && (q>>12)<3)won+=n;
 }
 assert.equal(sum,3**18);
 return won;
}
function express(r,s){
 if(r.c===2||r.coral===r.mint)return r.coral;
 if(r.m===2)return r.mint;
 return s.seed%2?r.mint:r.coral;
}
let min=Infinity,max=0,alternates=0,perfect=0;
for(let seed=1;seed<=999;seed++){
 const rows=P.timetable(seed);assert.equal(rows.length,18);
 for(const [i,r] of rows.entries()){
   assert(r.tick-(i?rows[i-1].tick:0)>=86);
   assert(r.wall!==r.coral&&r.wall!==r.mint);
 }
 const good=drive(seed,express);
 assert.equal(good.status,'won');assert.equal(good.hits,0);perfect++;
 if(seed<=240){
  const n=outcomes(rows);min=Math.min(min,n);max=Math.max(max,n);assert(n>0);
 }
 const idle=drive(seed,()=>1);
 assert.equal(idle.status,'crash');assert.equal(idle.hits,3);
 const red=drive(seed,r=>r.coral);assert.equal(red.status,'short');assert.equal(red.mint,3);
 const blue=drive(seed,r=>r.mint);assert.equal(blue.status,'short');assert.equal(blue.coral,3);
 let i=0;
 if(drive(seed,r=>r.coral===r.mint?r.coral:(i++%2?r.mint:r.coral)).status==='won')alternates++;
}
const s=P.start(7);
P.steer(s,-5);advance(s,8);assert.equal(s.pos,0);
P.steer(s,99);advance(s,15);assert.equal(s.pos,15);P.tick(s);assert.equal(s.pos,16);
P.steer(s,s.rows[0].wall);advance(s,180-s.time-1);
assert.equal(s.hits,0);P.pause(s);let copy=structuredClone(s);
advance(s,90);P.steer(s,1);assert.deepEqual(s,copy);
P.pause(s);P.tick(s);assert.equal(s.hits,1);
advance(s,60);assert.equal(s.hits,1);
const fresh=P.start(7);assert.deepEqual(fresh.rows,s.rows);
assert.equal(fresh.hits,0);assert.equal(fresh.flash,null);
const lose=drive(7,r=>r.coral),win=drive(7,express);
assert(lose.coral>win.coral && lose.status==='short');
const balanced=drive(7,(r,s)=>Number('232223322212323331'[s.gate])-1);
assert.deepEqual([balanced.coral,balanced.mint,balanced.hits,balanced.status],[14,14,0,'won']);
assert.equal(balanced.coral+balanced.mint,lose.coral+lose.mint);
console.log({perfect,alternates,min,max,pathsPerSeed:3**18,fullyCounted:240});
console.log('Route 7',win.rows.map(r=>express(r,win)+1).join(' '),win.coral,win.mint,lose.coral,lose.mint);
