/* All scenery, vehicles and icons are drawn here, including the two sprites on the dashboard. */
function paintCity(canvas) {
 const c=canvas.getContext('2d',{alpha:false});
 let W=1280,H=720,C=W/2,aspect=1;
 const coral='#ff644c', mint='#35e0ca', egg='#fff8cf', navy='#1b183f';
 function rect(x,y,w,h,v){c.fillStyle=v;c.fillRect(x,y,w,h)}
 function path(points,v,width=0){
  c.beginPath();c.moveTo(...points[0]);for(let i=1;i<points.length;i++)c.lineTo(...points[i]);
  if(width){c.strokeStyle=v;c.lineWidth=width;c.stroke()}else{c.fillStyle=v;c.fill()}
 }
 function oval(x,y,a,b,v){c.fillStyle=v;c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill()}
 function round(x,y,w,h,r,v){c.fillStyle=v;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function gradient(y,y2,colors){const g=c.createLinearGradient(0,y,0,y2);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
 function place(x,y,z,draw){c.save();c.translate(x,y);c.scale(z,z);draw();c.restore()}
 function type(s,x,y,size,v){c.fillStyle=v;c.font='900 '+size+'px system-ui,sans-serif';c.textAlign='center';c.fillText(s,x,y)}
 function tree(x,y,z,face){
  place(x,y,z,()=>{
   c.scale(face,1);c.fillStyle='#201843';c.beginPath();c.moveTo(-7,0);c.quadraticCurveTo(-26,-77,10,-173);c.quadraticCurveTo(-12,-77,8,0);c.fill();
   path([[3,-145],[-5,-30],[6,-17],[-5,-17]],'#3f2657');
   c.translate(10,-173);
   for(let k=0;k<10;k++){
    c.save();c.rotate((k-5)*.54);const l=72+(k%3)*12;
    path([[0,0],[-16,-35],[-13,-59],[-9,-41],[-8,-66],[2,-l],[9,-l-10],[5,-68],[11,-47],[6,-51],[12,-39],[0,0]],k%3===0?'#362558':'#201845');c.restore();
   }
   oval(0,2,10,8,'#201843');
  });
 }
 function sky(t,zone){
   const r=Post.rng(44), sun=C+W*.054;
   rect(0,0,W,H,gradient(0,292,[['#402f80','#be578d','#ff8675','#ffd579'],['#3b2e85','#af4795','#ff886c','#ffcf76'],['#241750','#643799','#f46c91','#ffa267']][zone]));
   for(let i=0;i<66;i++)oval(W*r(),185*r(),1,1,'#ffefda8a');
   const g=c.createRadialGradient(sun,177,22,sun,177,213);
   g.addColorStop(0,'#ffcf7899');g.addColorStop(1,'#ffb77500');rect(0,0,W,300,g);
   c.save();c.beginPath();c.arc(sun,184,94,0,Math.PI*2);c.clip();
   rect(sun-100,80,200,95,'#fff2ae');
   for(let i=0;i<8;i++)rect(sun-100,176+i*13,200,11-i*.8,'#ffea95');c.restore();
   for(let i=0;i<9;i++){
     let x=((r()*(W+300)+t*.09)%(W+300))-165,y=78+r()*126;
     path([[x,y],[x+37,y-5],[x+78,y-3],[x+106,y-7],[x+180,y]],'#ffe2be56');
   }
   for(let i=0;i<38;i++){
    let x=W*r(),h=r()*67+20;
    if(Math.abs(x-sun)>90&&Math.abs(x-C)>42)rect(x,293-h,16+r()*50,h,'#b55d87');
   }
   for(let side of [-1,1])for(let x=0;x<W*.42;){
    let bw=24+Math.floor(r()*42),h=45+Math.round((1-x/(W*.48))*(60+96*r())),y=295-h;
    let left=side===-1?x:W-x-bw;
    const color=r()<.5?'#50316d':'#3b295e';
    rect(left,y,bw,h,color);rect(left+(side===1?0:bw*.78),y,bw*.22,h,'#91407a');
    if(r()>.45){
      rect(left+bw*.16,y-9,bw*.68,10,color);rect(left+bw*.6,y-31,2,24,color);
      oval(left+bw*.6+1,y-31,2,2,'#ffc07c');
    }
    for(let j=0;j<bw-9;j+=10)for(let a=y+9;a<289;a+=12)if(r()>.36)rect(left+4+j,a,6,3,r()<.5?'#f38794':'#ffca8e');
    if(r()>.5)rect(left+2,y+1,bw-4,3,r()<.5?mint:'#ff85b7');
    x+=bw+6;
   }
   // Evening ferry and flocks drift independently of the road.
   rect(0,293,W,427,gradient(293,650,['#e37b9f','#79458b','#39346c','#262455']));
   for(let i=0;i<172;i++){
    let x=W*r(),y=294+Math.pow(r(),1.7)*395;
    rect(x,y,6+32*r()+Math.sin(t*.048+i)*9,1+r()*3,Math.abs(x-sun)<104?'#ffca8c98':'#f486b768');
   }
   const fx=(t*.205+W*.16)%(W+120)-60;
   place(fx,330,.82,()=>{
    path([[-42,-9],[51,-9],[39,1],[-32,1]],navy);
    rect(-24,-20,56,11,egg);rect(-10,-29,28,10,egg);rect(5,-35,4,6,navy);
    for(let i=0;i<6;i++) rect(-19+i*8,-18,5,5,navy);
    rect(-76,3,132,2,'#ffe1be');
   });
   for(let i=0;i<4;i++) {
    const x=(W*.58- t*.22+W*4+i*25)%W,y=119+Math.sin(i)*15-i*5,a=5*Math.sin(i+t*.09);
    path([[x-8,y+a],[x,y+3],[x+8,y+a]],'#4b285d',2);
   }
 }
 function van(color,traffic=false,roll=0){
   oval(0,2,62,12,'#140e3288');
   c.rotate(roll);
   round(-46,-22,18,25,5,navy);round(28,-22,18,25,5,navy);
   round(-52,-57,104,12,5,navy);round(-49,-56,98,6,3,'#ffdb94');
   round(-46,-68,92,60,10,navy);round(-43,-67,86,56,8,color);
   path([[-42,-62],[-33,-83],[32,-83],[43,-62]],navy);
   path([[-40,-62],[-30,-80],[30,-80],[40,-62]],traffic?'#cb86ae':egg);
   round(-42,-64,84,7,3,traffic?'#ef967e':egg);
   round(-36,-55,72,24,4,navy);round(-32,-52,64,17,3,traffic?'#3a3060':'#34456d');
   path([[-19,-52],[2,-52],[-13,-35],[-28,-35]],'#727494');
   rect(-1,-54,3,22,navy);round(-46,-16,92,9,4,navy);rect(-42,-15,84,3,'#a596bc');
   for(let x of [-40,29]){round(x,-27,11,13,3,navy);rect(x+2,-25,7,5,'#ff694d');rect(x+2,-20,7,3,'#fff08c')}
   round(-10,-15,20,8,2,'#ffe285');
   if(!traffic){rect(-10,-29,20,11,egg);path([[-10,-29],[0,-22],[10,-29]],color,2.5)}
   else{rect(-26,-28,52,10,'#ef8f54');for(let j=0;j<4;j++)path([[-25+j*13,-19],[-17+j*13,-28]],navy,6)}
 }
 function envelope(color,n,t){
   oval(0,0,47,9,'#17122c88');oval(0,-3,38,5,color);
   const y=-64+Math.sin(t*.11)*4;
   round(-46,y-7,92,66,12,navy);round(-42,y-3,84,58,8,egg);round(-37,y+2,74,48,5,color);
   path([[-36,y+3],[0,y+27],[36,y+3]],navy,5);
   path([[-36,y+3],[0,y+24],[36,y+3]],egg,4);
   if(n===2){oval(34,y-4,24,24,navy);oval(34,y-4,20,20,'#ffdf64');type('2',34,y+6,29,navy)}
 }
 function draw(s,t,intro=false){
   const css=canvas.getBoundingClientRect(), ratio=Math.min(2,devicePixelRatio||1);
   let w=Math.round(css.width*ratio), h=Math.round(css.height*ratio);
   if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
   aspect=css.width/css.height; W=Math.max(620,aspect*720);C=W/2;
   c.setTransform(w/W,0,0,h/720,0,0);c.lineJoin='round';c.lineCap='round';
   const zone=Math.min(2,Math.floor(s.gate/6)), phase=intro?t:s.time;
   sky(phase,zone);
   const R=W*.39, lane=R/3, vanZ=lane*.006;
   const p=d=>1/(1+d/85);
   const y=z=>273+344*z;
   const x=(side,k,z)=>C+(side?1:-1)*(2.5-k)*lane*z;
   const strip=(l,r,a,b,col)=>path([[C+l*a,y(a)],[C+l*b,y(b)],[C+r*b,y(b)],[C+r*a,y(a)]],col);
   strip(-R*1.13,R*1.13,.055,1.32,navy);
   strip(-R,R,.055,1.32,gradient(280,720,['#704271','#3e3362','#332b55','#292549']));
   strip(-R*.045,R*.045,.055,1.32,'#251f42');
   for(let side of [-1,1]){
    strip(side*R,side*R*1.017,.055,1.32,egg);
    strip(side*R*1.045,side*R*1.09,.055,1.32,side<0?coral:mint);
    strip(side*R*.036,side*R*.046,.055,1.32,'#ffbf6a');
    for(let i=0;i<=25;i++){
      const d=i*21-(phase%21);const a=p(d),b=p(d+10);
      for(let k=1;k<3;k++) strip(side*k*lane-3,side*k*lane+3,a,b,'#ddbad2a8');
      strip(side*R*1.045,side*R*1.09,a,b,'#fff0c3');
    }
   }
   for(const side of [-1,1])for(let i=7;i>=0;i--){
     const d=70*i-(phase%70);if(d<-21)continue;
     const z=p(d),sx=C+side*R*1.086*z;
     oval(sx,y(z),z*R*.042,z*8,'#181331');
     tree(sx,y(z),z*Math.min(1,W/900)*1.22,-side);
   }
   const vx=s.pos/8, flash=s.flash, age=flash?s.time-flash.at:1000;
   for(let side=0;side<2;side++){
     const k=s.target, mid=x(side,k,1)-C;
     strip(mid-lane*.47,mid+lane*.47,.36,1.3,side?'#41dfce24':'#ff7b6829');
     strip(mid-lane*.34,mid+lane*.34,1.02,1.033,side?mint:coral);
   }
   const items=intro?[{tick:41,coral:1,mint:1,wall:2,side:0,c:1,m:1},{tick:146,coral:0,mint:2,wall:1,side:1,c:2,m:1}]:s.rows.slice(s.gate,s.gate+3);
   for(const row of items.reverse()){
    const d=row.tick-(intro?0:s.time); const z=p(d),u=z*vanZ;
    const sy=y(z);
    strip(-R,R,z,z+.007*z,'#fff2da59');
    place(x(row.side,row.wall,z),sy,u,()=>van('#9872b4',true));
    for(let side=0;side<2;side++){
     const k=side?row.mint:row.coral;
     place(x(side,k,z),sy,u,()=>envelope(side?mint:coral,side?row.m:row.c,t+side*9));
    }
   }
   for(let side=0;side<2;side++){
     const sx=x(side,vx,1),color=side?mint:coral;
     for(let i=0;i<2;i++){
       const a=sx+(i?1:-1)*34*vanZ;
       path([[a-7*vanZ,603],[a+7*vanZ,603],[a+(a-C)*.34,720]],side?'#48dac459':'#ff795384');
     }
     place(sx,617+Math.sin(t*.16)*1.2,vanZ,()=>van(color,false,(side?1:-1)*Math.sign(s.target-vx)*.095));
     if(age<39){
      const count=side?flash.mint:flash.coral,hit=flash.hit&&flash.side===side;
      if(count||hit){
       const a=age/39,m=x(side,flash.lane,1),sy=592-90*vanZ-60*a;
       c.globalAlpha=Math.min(1,2-2*a);
       for(let j=0;j<12;j++){
        const x1=m+Math.sin(j*2.4)*lane*.48*a,y1=sy+Math.cos(j*2.4)*53*a;
        rect(x1,y1,6,6,j%2?color:egg);
       }
       round(m-31,sy-24,62,36,10,navy);type(hit?'−♥':'+'+count,m,sy+3,24,hit?'#ffdf6f':color);
       c.globalAlpha=1;
      }
     }
   }
   if(age<12&&flash.hit){c.strokeStyle='#ff5858';c.lineWidth=16;c.strokeRect(0,0,W,H)}
   if(!intro){
     const nr=s.rows[s.gate],unit=Math.min(W/900,1);
     if(nr){
      const rest=nr.tick-s.time;
      const z=rest<28?1.12:1;
      for(let k=0;k<3;k++){
       const tx=C+(k-1)*Math.min(128,W*.193);
       const a=nr.coral===k?'+'+nr.c:'', b=nr.mint===k?'+'+nr.m:'';
       const at=s.target===k;
       place(tx,151,unit*z,()=>{
         round(-55,-29,110,58,14,at?egg:'#d9b0da88');round(-51,-25,102,50,10,navy);
         if(k===nr.wall)type('×',0,12,43,'#ff9173');
         else if(a||b){if(a)type(a,b?-24:0,9,28,'#ff907d');if(b)type(b,a?24:0,9,28,mint)}
         else type('–',0,9,30,egg);
         if(at)path([[-12,34],[12,34],[0,45]],egg);
         type(Post.lanes[k],0,-40,22,navy);
       });
      }
      const len=Math.min(340,W*.55);
      round(C-len/2,204,len,6,3,navy);
      round(C-len/2,204,len*(1-rest/(nr.tick-(s.gate?s.rows[s.gate-1].tick:0))),6,3,egg);
     }
   }
 }
 return draw;
}
