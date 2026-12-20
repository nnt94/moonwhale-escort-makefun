// MOONWHALE ESCORT — shepherd a sky-whale calf home through her
// mother's slipstream. 48 herds x 36 legs = 1,728 migration legs,
// 96 sky-reefs, 12 whale kinds, 20 refits, 60 feats, 9 sky-seas.
// One canvas, all art in code, offline, keyboard + mouse.
'use strict';
const cv=document.getElementById('sky'),ctx=cv.getContext('2d');
const W=1280,H=720,TAU=Math.PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const params=new URLSearchParams(location.search);
const SHOT=params.get('shot')||'';
let seed=(parseInt(params.get('seed')||'7',10)||7)*7919;
function rnd(){seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;}

const S={mode:'fly',t:0,herd:6,leg:12,spec:null,dist:0,px:640,py:478,bank:0,pitch:0,
 speed:112,throttle:0.62,alt:1840,hdg:87,calm:78,plankton:140,inRibbon:true,ribbonT:0,
 ringsHit:0,ringsMissed:0,motesGot:0,gear:false,landed:null,toast:'',toastT:0,
 refits:{props:1,wings:1,lamps:0,hull:0,songs:1},feats:9,shake:0,flash:0,
 rings:[],motes:[],drones:[],jellies:[],clouds:[],particles:[],nextRing:420,nextMote:60,nextDrone:900};
const keys={},mouse={x:640,y:400,down:false,seen:false};
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;Audio8.start();
 if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(e.key.toLowerCase()))e.preventDefault();
 const k=e.key.toLowerCase();
 if(k==='g')S.gear=!S.gear;
 if(k==='m')S.mode=S.mode==='map'?'fly':'map';
 if(k==='b'||k==='tab'){e.preventDefault();S.mode=S.mode==='shop'?'fly':'shop';}
 if(k==='p')S.mode=S.mode==='pause'?'fly':'pause';
 if(k==='enter'&&(S.mode==='landed'||S.mode==='failed'))nextLeg(S.mode==='landed');
 if(S.mode==='shop'&&['1','2','3','4','5'].includes(k))buyRefit(+k-1);
});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
cv.addEventListener('mousemove',e=>{const r=cv.getBoundingClientRect();
 mouse.x=(e.clientX-r.left)/r.width*W;mouse.y=(e.clientY-r.top)/r.height*H;mouse.seen=true;});
cv.addEventListener('mousedown',()=>{mouse.down=true;Audio8.start();});
addEventListener('mouseup',()=>mouse.down=false);
cv.addEventListener('click',e=>{if(S.mode==='shop'){const r=cv.getBoundingClientRect();
 const x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;
 REFITS.forEach((f,i)=>{if(x>240&&x<1040&&y>196+i*72&&y<258+i*72)buyRefit(i);});}});

function toast(msg){S.toast=msg;S.toastT=3.4;}
function startLeg(herd,leg){
 S.herd=herd;S.leg=leg;S.spec=legSpec(herd,leg);S.dist=0;S.mode='fly';
 S.px=640;S.py=478;S.speed=112;S.throttle=0.62;S.calm=78;S.gear=false;
 S.ringsHit=0;S.ringsMissed=0;S.motesGot=0;S.landed=null;
 S.rings=[];S.motes=[];S.drones=[];S.jellies=[];S.particles=[];
 S.nextRing=420;S.nextMote=40;S.nextDrone=800;
 for(let i=0;i<S.spec.jelly+8;i++)S.jellies.push({x:rnd()*W,y:120+rnd()*380,s:0.5+rnd(),p:rnd()*TAU});
 toast(S.spec.herdName+' · Leg '+(leg+1)+'/36 — keep '+S.spec.calfName+' in the ribbon');
}
function nextLeg(advance){
 let h=S.herd,l=S.leg;
 if(advance){l++;if(l>=36){l=0;h=(h+1)%48;}}
 startLeg(h,l);
}
function buyRefit(i){const f=REFITS[i],tier=S.refits[f.id];
 if(tier>=4){toast(f.name+' already at tier IV');return;}
 const cost=f.tiers[tier];
 if(S.plankton<cost){toast('Need '+cost+' plankton-light for '+f.name);return;}
 S.plankton-=cost;S.refits[f.id]++;toast(f.name+' → tier '+'I II III IV'.split(' ')[tier]+' ('+f.desc+')');
 Audio8.ring();}
// Whale path: slow sine swim across the upper sky.
function whalePos(t){return{x:640+Math.sin(t*0.16)*150,y:212+Math.sin(t*0.42)*22,
 roll:Math.sin(t*0.16+0.6)*0.10,fluke:Math.sin(t*1.7)};}
// Slipstream ribbon centre at depth d (0 = at whale, 1 = at viewer).
function ribbonPoint(t,d){const w=whalePos(t-d*1.15);
 return{x:lerp(w.x-40,640+Math.sin(t*0.16)*60,d)+Math.sin(d*7-t*2.2)*46*d,
        y:lerp(w.y+96,640,d),w:lerp(46,300,d)};}
function calfPos(t){const p=ribbonPoint(t,0.34);
 return{x:p.x+168+Math.sin(t*0.9)*14,y:p.y-38+Math.sin(t*1.3)*10};}

function spawnAhead(){
 while(S.nextRing<S.dist+1500&&S.ringsHit+S.ringsMissed+S.rings.length<S.spec.rings){
  if(S.nextRing>S.dist+40)
   S.rings.push({z:S.nextRing,x:640+(rnd()-0.5)*520,y:300+(rnd()-0.5)*240,r:86,hit:null});
  S.nextRing+=S.spec.length/(S.spec.rings+0.6);}
 while(S.nextMote<S.dist+1200){const d=0.25+rnd()*0.7,p=ribbonPoint(S.t,d);
  S.motes.push({z:S.nextMote,x:p.x+(rnd()-0.5)*p.w*0.8,y:p.y+(rnd()-0.5)*70,got:false});
  S.nextMote+=90+rnd()*130;}
 while(S.nextDrone<S.dist+1600&&S.drones.length<S.spec.drones+2){
  S.drones.push({z:S.nextDrone,x:640+(rnd()-0.5)*760,y:260+rnd()*300,p:rnd()*TAU,dead:false});
  S.nextDrone+=S.spec.length/Math.max(1,S.spec.drones)*0.8+rnd()*300;}
}
function update(dt){
 S.t+=dt;if(S.toastT>0)S.toastT-=dt;
 if(S.mode!=='fly')return;
 const left=keys.arrowleft||keys.a,right=keys.arrowright||keys.d;
 const up=keys.arrowup,down=keys.arrowdown;
 const bankRate=2.6+S.refits.wings*0.35;
 if(left)S.bank=clamp(S.bank-bankRate*dt,-1,1);
 else if(right)S.bank=clamp(S.bank+bankRate*dt,-1,1);
 else S.bank=lerp(S.bank,0,dt*2.2);
 if(up)S.pitch=clamp(S.pitch-2.2*dt,-1,1);
 else if(down)S.pitch=clamp(S.pitch+2.2*dt,-1,1);
 else S.pitch=lerp(S.pitch,0,dt*2);
 if(mouse.seen&&!left&&!right){S.bank=clamp((mouse.x-S.px)/260,-1,1);
  S.pitch=clamp((mouse.y-S.py)/240,-1,1);}
 if(keys.shift||keys.w)S.throttle=clamp(S.throttle+dt*0.55,0,1);
 if(keys.s||keys.control)S.throttle=clamp(S.throttle-dt*0.55,0,1);
 // Slipstream: are we inside the ribbon at our depth?
 const rp=ribbonPoint(S.t,0.86);
 const ribbonHalf=rp.w*0.5+26+S.refits.lamps*14;
 S.inRibbon=Math.abs(S.px-rp.x)<ribbonHalf&&S.py>rp.y-190&&S.py<rp.y+90;
 S.ribbonT=S.inRibbon?Math.min(9,S.ribbonT+dt):0;
 const drag=S.inRibbon?0:26;
 const target=58+S.throttle*(86+S.refits.props*7)+(S.inRibbon?17:0)-drag-S.pitch*-9;
 S.speed=lerp(S.speed,target,dt*0.9);
 S.px=clamp(S.px+S.bank*(215+S.speed)*dt+S.spec.wind*dt*1.1,120,1160);
 S.py=clamp(S.py+S.pitch*235*dt,210,586);
 S.alt=clamp(S.alt-S.pitch*dt*260+(S.inRibbon?dt*22:0),240,4200);
 S.hdg=(S.hdg+S.bank*dt*14+360)%360;
 S.dist+=S.speed*dt*2.35;
 // Calf calm: ribbon soothes, straying and drones frighten.
 const calf=calfPos(S.t);
 let fright=0;for(const d of S.drones){if(!d.dead&&d.z-S.dist<260&&Math.abs(d.x-calf.x)<190)fright=1;}
 S.calm=clamp(S.calm+dt*((S.inRibbon?3.4+S.refits.songs*0.9:-4.6)-fright*5.5),0,100);
 if(S.calm<=0){S.mode='failed';toast(S.spec.calfName+' broke away — press Enter to fly the leg again');Audio8.thud();return;}
 spawnAhead();
 for(const r of S.rings){if(r.hit===null&&r.z<=S.dist){
  const inside=Math.hypot(S.px-r.x,S.py-r.y)<r.r+34;
  r.hit=inside;if(inside){S.ringsHit++;S.plankton+=25;S.calm=clamp(S.calm+9,0,100);
   toast('Reef ring threaded — '+S.spec.calfName+' sings (+25 plankton)');Audio8.ring();}
  else{S.ringsMissed++;S.calm=clamp(S.calm-7,0,100);toast('Ring missed — the calf shies');}}}
 for(const m of S.motes){if(!m.got&&m.z<=S.dist+30){
  if(Math.hypot(S.px-m.x,S.py-m.y)<120){m.got=true;S.motesGot++;S.plankton+=6;Audio8.mote();}}}
 for(const d of S.drones){if(!d.dead&&d.z<=S.dist+20){
  if(Math.hypot(S.px-d.x,S.py-d.y)<86){d.dead=true;S.shake=0.55;S.flash=0.5;
   S.calm=clamp(S.calm-(16-S.refits.hull*3),0,100);Audio8.thud();
   toast('Harpoon drone clipped you — hull holds, calf panics');}}}
 S.rings=S.rings.filter(r=>r.z>S.dist-160);
 S.motes=S.motes.filter(m=>!m.got&&m.z>S.dist-80);
 S.drones=S.drones.filter(d=>!d.dead&&d.z>S.dist-120);
 for(let i=0;i<3;i++){const p=ribbonPoint(S.t,0.15+rnd()*0.8);
  S.particles.push({x:p.x+(rnd()-0.5)*p.w,y:p.y,vx:-S.bank*40,vy:60+rnd()*70,life:1.4});}
 S.particles=S.particles.filter(p=>(p.life-=dt)>0);
 for(const p of S.particles){p.x+=p.vx*dt;p.y+=p.vy*dt;}
 if(S.shake>0)S.shake-=dt;if(S.flash>0)S.flash-=dt;
 Audio8.setThrottle(S.throttle,S.inRibbon);
 // Reef landing at the end of the leg.
 if(S.dist>=S.spec.length){
  const centred=Math.abs(S.px-640)<150,slow=S.speed<104,level=Math.abs(S.bank)<0.42;
  if(S.gear&&centred&&slow&&level&&(keys[' ']||S.py>520)){
   const score=Math.round(clamp(100-Math.abs(S.px-640)/4-Math.abs(S.speed-82)/2
     +(S.ringsHit*4)-(S.ringsMissed*6)+(S.calm-60)/3,18,100));
   const grade=score>=90?'S — Song-perfect':score>=76?'A — Gentle':score>=60?'B — Firm':'C — Bouncy';
   S.landed={score,grade};S.plankton+=score;S.feats=Math.min(60,S.feats+(score>=90?1:0));
   S.mode='landed';Audio8.ring();
  }else if(S.dist>S.spec.length+900){S.dist=S.spec.length+400;
   toast('Overshot '+S.spec.reef+' — circle back: gear G, slow down, centre up, Space to flare');}
 }
}

// ---------------- drawing ----------------
function rr(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function text(s,x,y,size,color,align,weight){ctx.font=(weight||'bold')+' '+size+'px Georgia,serif';
 ctx.textAlign=align||'left';ctx.fillStyle=color;ctx.fillText(s,x,y);}
function drawSky(){const sea=S.spec.sea,g=ctx.createLinearGradient(0,0,0,H);
 g.addColorStop(0,sea.sky[0]);g.addColorStop(0.55,sea.sky[1]);g.addColorStop(1,sea.sky[2]);
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 // low sun / moon disc with halo
 const sx=1060,sy=118,halo=ctx.createRadialGradient(sx,sy,10,sx,sy,190);
 halo.addColorStop(0,'rgba(255,246,200,0.95)');halo.addColorStop(0.25,'rgba(255,230,160,0.45)');
 halo.addColorStop(1,'rgba(255,230,160,0)');ctx.fillStyle=halo;ctx.fillRect(sx-200,sy-200,400,400);
 ctx.fillStyle='#fff6d8';ctx.beginPath();ctx.arc(sx,sy,44,0,TAU);ctx.fill();
 ctx.fillStyle='rgba(230,205,150,0.5)';
 [[-14,-8,9],[16,12,7],[4,-20,5]].forEach(c=>{ctx.beginPath();ctx.arc(sx+c[0],sy+c[1],c[2],0,TAU);ctx.fill();});
 // far sky-reef silhouettes, two parallax bands
 for(const band of[{y:430,s:1,a:0.20,sp:9},{y:492,s:1.5,a:0.32,sp:22}]){
  ctx.fillStyle='rgba(38,64,96,'+band.a+')';
  for(let i=-1;i<7;i++){const bx=((i*260-(S.t*band.sp)%260)+W)%(W+260)-130;
   const bh=(52+((i*37)%43))*band.s;
   ctx.beginPath();ctx.moveTo(bx,band.y);ctx.quadraticCurveTo(bx+70*band.s,band.y-bh,bx+150*band.s,band.y);
   ctx.closePath();ctx.fill();
   ctx.fillRect(bx+66*band.s,band.y-bh-16*band.s,5,20*band.s);}}
 // cloud-sea below
 const cg=ctx.createLinearGradient(0,520,0,H);
 cg.addColorStop(0,sea.sea);cg.addColorStop(1,'rgba(255,255,255,0.92)');
 ctx.fillStyle=cg;ctx.beginPath();ctx.moveTo(0,H);
 for(let x=0;x<=W;x+=32){const y=566+Math.sin(x*0.011+S.t*0.7)*13+Math.sin(x*0.004-S.t*0.3)*9;
  ctx.lineTo(x,y);}
 ctx.lineTo(W,H);ctx.closePath();ctx.fill();
 ctx.strokeStyle='rgba(255,255,255,0.75)';ctx.lineWidth=3;
 for(let i=0;i<9;i++){const y=592+i*15,off=(S.t*(26+i*9))%180;
  ctx.beginPath();for(let x=-180;x<W+180;x+=60){
   ctx.arc(x+off+((i*53)%60),y,30,Math.PI*1.08,Math.PI*1.72);}ctx.stroke();}
 if(S.spec.storm||SHOT==='storm'){ctx.strokeStyle='rgba(220,235,255,0.5)';ctx.lineWidth=2;
  for(let i=0;i<70;i++){const x=(i*97+S.t*620)%W,y=(i*61+S.t*880)%H;
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-9,y+26);ctx.stroke();}}
}
function drawWhale(x,y,scale,roll,fluke,kind,calf){
 ctx.save();ctx.translate(x,y);ctx.rotate(roll);ctx.scale(scale,scale);
 const body=calf?'#7fb6cf':'#4a7396',belly=calf?'#e8f4f8':'#cfe3ee',dark='#2c4a66';
 // tail flukes, beating
 ctx.save();ctx.translate(-268,6);ctx.rotate(fluke*0.34);
 ctx.fillStyle=dark;ctx.beginPath();ctx.moveTo(0,0);
 ctx.quadraticCurveTo(-92,-64,-150,-38);ctx.quadraticCurveTo(-96,4,-148,44);
 ctx.quadraticCurveTo(-84,52,0,16);ctx.closePath();ctx.fill();ctx.restore();
 // body
 const g=ctx.createLinearGradient(0,-120,0,120);
 g.addColorStop(0,body);g.addColorStop(0.62,body);g.addColorStop(1,belly);
 ctx.fillStyle=g;ctx.beginPath();
 ctx.moveTo(-282,2);ctx.quadraticCurveTo(-190,-104,-30,-118);
 ctx.quadraticCurveTo(180,-128,282,-52);ctx.quadraticCurveTo(330,-8,296,38);
 ctx.quadraticCurveTo(210,104,20,112);ctx.quadraticCurveTo(-190,112,-282,2);
 ctx.closePath();ctx.fill();
 // throat pleats + belly light spots (starbelly)
 ctx.strokeStyle='rgba(44,74,102,0.35)';ctx.lineWidth=3;
 for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(120+i*26,58+i*4);
  ctx.quadraticCurveTo(190+i*20,86,268-i*8,44);ctx.stroke();}
 ctx.fillStyle='rgba(190,240,255,0.9)';
 for(let i=0;i<26;i++){const px=-220+((i*67)%470),py=44+((i*41)%58);
  ctx.beginPath();ctx.arc(px,py,2.6+(i%3),0,TAU);ctx.fill();}
 // barnacle clusters + old scars
 ctx.fillStyle='rgba(240,238,224,0.95)';
 for(let i=0;i<16;i++){const px=-240+((i*53)%520),py=-96+((i*29)%70);
  ctx.beginPath();ctx.arc(px,py,2.4+(i%4),0,TAU);ctx.fill();}
 ctx.strokeStyle='rgba(240,248,252,0.55)';ctx.lineWidth=4;
 ctx.beginPath();ctx.moveTo(-60,-88);ctx.quadraticCurveTo(10,-70,70,-92);ctx.stroke();
 // pectoral fin
 ctx.save();ctx.translate(96,72);ctx.rotate(0.5+fluke*0.18);ctx.fillStyle=dark;
 ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(96,26,150,86);
 ctx.quadraticCurveTo(70,84,4,34);ctx.closePath();ctx.fill();ctx.restore();
 // eye + gentle mouth + blowhole mist
 ctx.fillStyle='#10222f';ctx.beginPath();ctx.arc(238,-24,calf?11:9,0,TAU);ctx.fill();
 ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(241,-28,3,0,TAU);ctx.fill();
 ctx.strokeStyle=dark;ctx.lineWidth=4;ctx.beginPath();
 ctx.moveTo(196,26);ctx.quadraticCurveTo(258,44,304,14);ctx.stroke();
 ctx.fillStyle='rgba(255,255,255,0.55)';
 for(let i=0;i<7;i++){ctx.beginPath();
  ctx.arc(150+Math.sin(S.t*2+i)*16,-126-i*13,9+i*4.5,0,TAU);ctx.fill();}
 ctx.restore();
 if(!calf)text(kind+' · 90 m',Math.min(x+250*scale,1010),y-104*scale,17,'rgba(16,34,47,0.85)','left');
}
function drawRibbon(){
 ctx.save();ctx.globalCompositeOperation='lighter';
 for(const pass of[{w:1,a:0.10,c:'120,225,255'},{w:0.55,a:0.16,c:'170,245,255'},{w:0.22,a:0.22,c:'255,246,190'}]){
  ctx.beginPath();
  for(let i=0;i<=24;i++){const d=i/24,p=ribbonPoint(S.t,d);
   const x=p.x-p.w*pass.w/2;i?ctx.lineTo(x,p.y):ctx.moveTo(x,p.y);}
  for(let i=24;i>=0;i--){const d=i/24,p=ribbonPoint(S.t,d);
   ctx.lineTo(p.x+p.w*pass.w/2,p.y);}
  ctx.closePath();ctx.fillStyle='rgba('+pass.c+','+pass.a+')';ctx.fill();}
 for(const p of S.particles){ctx.fillStyle='rgba(200,250,255,'+(p.life*0.55)+')';
  ctx.beginPath();ctx.arc(p.x,p.y,3.2,0,TAU);ctx.fill();}
 ctx.restore();
}
function drawRing(r){
 const dz=r.z-S.dist;if(dz<-60||dz>1500)return;
 const s=clamp(340/Math.max(60,dz+170),0.24,1.65);
 const x=lerp(640,r.x,s),y=lerp(400,r.y,s),rad=r.r*s;
 ctx.save();ctx.translate(x,y);
 ctx.strokeStyle='rgba(255,209,102,0.35)';ctx.lineWidth=17*s+4;
 ctx.beginPath();ctx.arc(0,0,rad,0,TAU);ctx.stroke();
 ctx.strokeStyle=r.hit===false?'#c0564a':'#ffd166';ctx.lineWidth=8*s+2;
 ctx.beginPath();ctx.arc(0,0,rad,0,TAU);ctx.stroke();
 ctx.fillStyle='#fff3cf';
 for(let i=0;i<10;i++){const a=i/10*TAU+S.t*0.8;
  ctx.beginPath();ctx.arc(Math.cos(a)*rad,Math.sin(a)*rad,4.4*s+1.4,0,TAU);ctx.fill();}
 if(dz>120)text('SKY-REEF RING',0,-rad-16,15,'rgba(90,58,10,0.9)','center');
 ctx.restore();
}
function drawReefRunway(){
 const remain=S.spec.length-S.dist;
 const show=SHOT==='landing'||remain<1500;if(!show)return;
 const s=SHOT==='landing'?1:clamp(1.25-remain/1500,0.3,1.1);
 const cx=640,cy=lerp(452,540,s),rw=560*s,rh=120*s;
 // reef island
 ctx.fillStyle='#3d8a7a';ctx.beginPath();ctx.ellipse(cx,cy+rh*0.42,rw*0.72,rh*0.62,0,0,TAU);ctx.fill();
 ctx.fillStyle='#ff9e7a';
 for(let i=0;i<22;i++){const a=i/22*TAU;
  ctx.beginPath();ctx.arc(cx+Math.cos(a)*rw*0.62,cy+rh*0.42+Math.sin(a)*rh*0.5,7*s+3,0,TAU);ctx.fill();}
 // runway strip in perspective with edge lights + threshold
 ctx.fillStyle='#43536b';ctx.beginPath();
 ctx.moveTo(cx-rw*0.16,cy-rh*0.5);ctx.lineTo(cx+rw*0.16,cy-rh*0.5);
 ctx.lineTo(cx+rw*0.5,cy+rh*0.5);ctx.lineTo(cx-rw*0.5,cy+rh*0.5);ctx.closePath();ctx.fill();
 ctx.strokeStyle='#fff6d8';ctx.lineWidth=4*s;ctx.setLineDash([16*s,13*s]);
 ctx.beginPath();ctx.moveTo(cx,cy-rh*0.5);ctx.lineTo(cx,cy+rh*0.5);ctx.stroke();ctx.setLineDash([]);
 for(let i=0;i<=8;i++){const t=i/8,y=lerp(cy-rh*0.5,cy+rh*0.5,t),half=lerp(rw*0.16,rw*0.5,t);
  ctx.fillStyle=i%2?'#ffd166':'#bfe9ff';
  ctx.beginPath();ctx.arc(cx-half,y,4.4*s+1.6,0,TAU);ctx.arc(cx+half,y,4.4*s+1.6,0,TAU);ctx.fill();}
 text(S.spec.reef.toUpperCase()+' RUNWAY',cx,cy-rh*0.5-16,18,'rgba(16,34,47,0.92)','center');
}
function drawDrone(d){
 const dz=d.z-S.dist;if(dz<-40||dz>1500)return;
 const s=clamp(330/Math.max(60,dz+180),0.2,1.5);
 const x=lerp(640,d.x+Math.sin(S.t*2.4+d.p)*22,s),y=lerp(400,d.y,s);
 ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 ctx.fillStyle='#5a2d35';rr(-30,-13,60,26,9);ctx.fill();
 ctx.strokeStyle='#2c2c34';ctx.lineWidth=5;
 for(const sx of[-38,38]){ctx.beginPath();ctx.moveTo(sx,-16);ctx.lineTo(sx+22,-16);
  ctx.moveTo(sx,-16);ctx.lineTo(sx-22,-16);ctx.stroke();
  ctx.beginPath();ctx.moveTo(sx,0);ctx.lineTo(sx,-16);ctx.stroke();}
 ctx.fillStyle=Math.sin(S.t*9+d.p)>0?'#ff4757':'#8a1f2b';
 ctx.beginPath();ctx.arc(0,0,8,0,TAU);ctx.fill();
 ctx.strokeStyle='#d8dee9';ctx.lineWidth=3;
 ctx.beginPath();ctx.moveTo(0,13);ctx.lineTo(-7,34);ctx.moveTo(0,13);ctx.lineTo(9,32);ctx.stroke();
 ctx.restore();
}
function drawPlane(){
 ctx.save();ctx.translate(S.px,S.py);ctx.rotate(S.bank*0.42);ctx.scale(1,1-Math.abs(S.bank)*0.10);
 // tail + fuselage (chase view)
 ctx.fillStyle='#b3541e';ctx.beginPath();ctx.moveTo(-16,34);ctx.lineTo(0,6);ctx.lineTo(16,34);
 ctx.lineTo(46,58);ctx.lineTo(-46,58);ctx.closePath();ctx.fill();
 const g=ctx.createLinearGradient(0,-58,0,58);
 g.addColorStop(0,'#f7c873');g.addColorStop(1,'#d97c36');ctx.fillStyle=g;
 ctx.beginPath();ctx.ellipse(0,2,28,54,0,0,TAU);ctx.fill();
 // wings with plankton lamps
 ctx.fillStyle='#8a4a22';ctx.beginPath();
 ctx.moveTo(-146,30);ctx.quadraticCurveTo(-84,-8,-24,-4);ctx.lineTo(24,-4);
 ctx.quadraticCurveTo(84,-8,146,30);ctx.quadraticCurveTo(84,42,0,36);
 ctx.quadraticCurveTo(-84,42,-146,30);ctx.closePath();ctx.fill();
 ctx.fillStyle='#ffd166';
 for(const lx of[-150,-104,104,150]){ctx.beginPath();ctx.arc(lx,22,6,0,TAU);ctx.fill();}
 // twin prop discs
 for(const px of[-104,104]){ctx.save();ctx.translate(px,-8);
  ctx.fillStyle='rgba(240,248,252,0.30)';ctx.beginPath();ctx.ellipse(0,0,13,46,0,0,TAU);ctx.fill();
  ctx.strokeStyle='rgba(44,44,52,0.8)';ctx.lineWidth=5;
  const a=S.t*46;ctx.beginPath();ctx.moveTo(Math.cos(a)*10,Math.sin(a)*42);
  ctx.lineTo(-Math.cos(a)*10,-Math.sin(a)*42);ctx.stroke();
  ctx.fillStyle='#2c2c34';rr(-11,-13,22,30,7);ctx.fill();ctx.restore();}
 // canopy + scarf
 ctx.fillStyle='#27406e';ctx.beginPath();ctx.ellipse(0,-18,15,22,0,0,TAU);ctx.fill();
 ctx.fillStyle='rgba(190,240,255,0.85)';ctx.beginPath();ctx.ellipse(-5,-30,7,13,-0.4,0,TAU);ctx.fill();
 ctx.strokeStyle='#c0392b';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(8,2);
 ctx.quadraticCurveTo(30,16+Math.sin(S.t*7)*6,52,10+Math.cos(S.t*6)*7);ctx.stroke();
 if(S.gear){ctx.strokeStyle='#2c2c34';ctx.lineWidth=5;
  for(const gx of[-30,30]){ctx.beginPath();ctx.moveTo(gx,38);ctx.lineTo(gx*1.25,64);ctx.stroke();
   ctx.fillStyle='#1c1c22';ctx.beginPath();ctx.arc(gx*1.25,68,10,0,TAU);ctx.fill();}}
 ctx.restore();
}
function gauge(x,y,r,label,value,unit,frac,color){
 ctx.save();ctx.translate(x,y);
 ctx.fillStyle='#16283c';ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fill();
 ctx.strokeStyle='#ffd166';ctx.lineWidth=3;ctx.stroke();
 ctx.strokeStyle='rgba(255,246,216,0.65)';ctx.lineWidth=2;
 for(let i=0;i<=10;i++){const a=Math.PI*0.78+i/10*Math.PI*1.44;
  ctx.beginPath();ctx.moveTo(Math.cos(a)*(r-8),Math.sin(a)*(r-8));
  ctx.lineTo(Math.cos(a)*(r-15),Math.sin(a)*(r-15));ctx.stroke();}
 const a=Math.PI*0.78+clamp(frac,0,1)*Math.PI*1.44;
 ctx.strokeStyle=color;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,0);
 ctx.lineTo(Math.cos(a)*(r-13),Math.sin(a)*(r-13));ctx.stroke();
 ctx.fillStyle='#ffd166';ctx.beginPath();ctx.arc(0,0,5,0,TAU);ctx.fill();
 text(value,0,r-13,16,'#fff6d8','center');text(label+' '+unit,0,-r+27,10,'#bfe9ff','center');
 ctx.restore();
}
function drawHUD(){
 const spec=S.spec;
 // top banner: scale + goal, readable at a glance
 ctx.fillStyle='rgba(13,27,62,0.82)';rr(18,14,1244,74,14);ctx.fill();
 ctx.strokeStyle='rgba(255,209,102,0.8)';ctx.lineWidth=2;ctx.stroke();
 text('MOONWHALE ESCORT',36,48,31,'#ffd166');
 text('48 herds · 1,728 migration legs · 96 sky-reefs · 12 whale kinds · 20 refits',36,74,16,'#eaf6fb','left','normal');
 text('HERD '+(S.herd+1)+'/48 · LEG '+(S.leg+1)+'/36',1244,44,22,'#fff6d8','right');
 text(spec.herdName+' · '+spec.sea.name+' · wind '+spec.wind+' kt',1244,70,15,'#bfe9ff','right','normal');
 // goal ribbon under banner
 ctx.fillStyle=S.inRibbon?'rgba(23,92,74,0.88)':'rgba(122,44,44,0.88)';
 rr(330,96,620,34,17);ctx.fill();
 text(S.inRibbon?'IN THE SLIPSTREAM — '+spec.calfName+' keeps pace, +speed'
   :'OUT OF THE RIBBON — drag! get back behind the mother',
   640,119,16,'#ffffff','center');
 // calf calm + plankton bars, left
 ctx.fillStyle='rgba(13,27,62,0.78)';rr(18,140,252,86,12);ctx.fill();
 text('CALF '+spec.calfName.toUpperCase()+' CALM',32,164,14,'#bfe9ff');
 ctx.fillStyle='#33475e';rr(32,172,224,15,7);ctx.fill();
 ctx.fillStyle=S.calm>45?'#6fe3a5':S.calm>22?'#ffd166':'#ff6b6b';
 rr(32,172,224*S.calm/100,15,7);ctx.fill();
 text('✦ '+S.plankton+' plankton · rings '+S.ringsHit+'/'+spec.rings+' · feats '+S.feats+'/60',
   32,212,14,'#fff6d8');
 // leg progress, right
 ctx.fillStyle='rgba(13,27,62,0.78)';rr(1010,140,252,86,12);ctx.fill();
 text('LEG TO '+spec.reef.toUpperCase(),1024,164,13,'#bfe9ff');
 ctx.fillStyle='#33475e';rr(1024,172,224,15,7);ctx.fill();
 ctx.fillStyle='#ffd166';rr(1024,172,224*clamp(S.dist/spec.length,0,1),15,7);ctx.fill();
 text('drones '+spec.drones+' · '+(spec.storm?'storm wall':'fair cloud-sea')+' · gear '+(S.gear?'DOWN':'up'),
   1024,212,14,'#fff6d8');
 // instrument panel
 ctx.fillStyle='rgba(13,27,62,0.88)';rr(300,600,680,100,16);ctx.fill();
 ctx.strokeStyle='rgba(255,209,102,0.75)';ctx.lineWidth=2;ctx.stroke();
 gauge(392,646,38,'ALT',Math.round(S.alt),'ft',S.alt/4200,'#6fe3a5');
 gauge(540,646,38,'SPD',Math.round(S.speed),'kt',S.speed/190,'#ffd166');
 gauge(688,646,38,'HDG',String(Math.round(S.hdg)).padStart(3,'0')+'°','',S.hdg/360,'#bfe9ff');
 text('THR',806,626,13,'#bfe9ff','center');
 ctx.fillStyle='#33475e';rr(786,634,40,52,6);ctx.fill();
 ctx.fillStyle='#ff9e7a';rr(786,634+52*(1-S.throttle),40,52*S.throttle,6);ctx.fill();
 text(S.inRibbon?'WAKE +17kt':'DRAG −26kt',900,640,16,S.inRibbon?'#6fe3a5':'#ff9e9e','center');
 text('ribbon '+S.ribbonT.toFixed(0)+'s',900,666,14,'#eaf6fb','center','normal');
 text('Arrows/mouse steer · Shift throttle · G gear · Space flare · B refits · M campaign map · P pause',
   640,594,13,'rgba(16,34,47,0.9)','center','normal');
 if(S.toastT>0){ctx.fillStyle='rgba(13,27,62,0.9)';rr(340,548,600,36,18);ctx.fill();
  text(S.toast,640,572,15,'#fff6d8','center');}
 if(S.flash>0){ctx.fillStyle='rgba(255,80,80,'+(S.flash*0.35)+')';ctx.fillRect(0,0,W,H);}
}
function overlayPanel(title,lines){
 ctx.fillStyle='rgba(10,20,44,0.72)';ctx.fillRect(0,0,W,H);
 ctx.fillStyle='rgba(16,34,62,0.96)';rr(220,110,840,500,20);ctx.fill();
 ctx.strokeStyle='#ffd166';ctx.lineWidth=3;ctx.stroke();
 text(title,640,168,34,'#ffd166','center');
 lines.forEach((l,i)=>text(l[0],l[2]||640,222+i*40,l[1]||19,'#eaf6fb','center','normal'));
}
function drawOverlays(){
 if(S.mode==='shop'){
  overlayPanel('REFITS — '+S.plankton+' plankton-light (keys 1–5, B to fly)',
   REFITS.map((f,i)=>[(i+1)+'. '+f.name+'  tier '+'0 I II III IV'.split(' ')[S.refits[f.id]]+
     '  ·  '+f.desc+'  ·  '+(S.refits[f.id]>=4?'MAX':f.tiers[S.refits[f.id]]+' ✦')]));
 }else if(S.mode==='map'){
  const lines=['9 sky-seas: '+SKY_SEAS.map(s=>s.name).join(' · ')];
  for(let h=0;h<48;h+=8){let row='';
   for(let k=0;k<8;k++){const hh=h+k;
    row+=(hh<S.herd?'●':hh===S.herd?'◉':'○')+' Herd '+(hh+1)+'  ';}
   lines.push(row);}
  lines.push('You are escorting herd '+(S.herd+1)+' of 48 — '+(S.herd*36+S.leg)+' of 1,728 legs flown · M to fly');
  overlayPanel('THE MIGRATION — 48 HERDS × 36 LEGS = 1,728 LEGS',lines);
 }else if(S.mode==='landed'&&S.landed){
  overlayPanel('LANDED AT '+S.spec.reef.toUpperCase(),[
   ['Touchdown grade  '+S.landed.grade+'   ('+S.landed.score+'/100)',26],
   [S.spec.calfName+' curls against her mother in the reef shallows.'],
   ['Rings '+S.ringsHit+'/'+S.spec.rings+' · plankton gathered '+S.motesGot*6+
    ' · calm '+Math.round(S.calm)+'% · +'+S.landed.score+' ✦'],
   ['Herd '+(S.herd+1)+'/48 · leg '+(S.leg+1)+'/36 of 1,728 · feats '+S.feats+'/60'],
   ['Enter — next leg      B — refits (20)      M — campaign map',20]]);
 }else if(S.mode==='failed'){
  overlayPanel(S.spec.calfName.toUpperCase()+' BROKE AWAY',[
   ['The calf panicked out of the ribbon and the herd circled back.'],
   ['Stay in the glowing slipstream, thread the rings, dodge the drones.'],
   ['Enter — fly leg '+(S.leg+1)+' of herd '+(S.herd+1)+' again',20]]);
 }else if(S.mode==='pause'){
  overlayPanel('PAUSED — THE HERD WAITS',[
   ['Arrows / mouse steer · Shift throttle · G gear · Space flare'],
   ['Stay in the slipstream ribbon: speed, calm and plankton live there.'],
   ['P — resume',20]]);
 }
}
function draw(){
 ctx.save();
 if(S.shake>0)ctx.translate((rnd()-0.5)*14*S.shake,(rnd()-0.5)*10*S.shake);
 drawSky();
 // jellyfish drifts
 for(const j of S.jellies){const x=(j.x-S.t*14*j.s+W)%W,y=j.y+Math.sin(S.t+j.p)*12;
  ctx.fillStyle='rgba(255,158,203,0.42)';
  ctx.beginPath();ctx.arc(x,y,17*j.s,Math.PI,0);ctx.fill();
  ctx.strokeStyle='rgba(255,158,203,0.55)';ctx.lineWidth=2.4;
  for(let k=-2;k<=2;k++){ctx.beginPath();ctx.moveTo(x+k*6*j.s,y);
   ctx.quadraticCurveTo(x+k*8*j.s,y+22*j.s,x+k*5*j.s+Math.sin(S.t*2+j.p+k)*5,y+40*j.s);ctx.stroke();}}
 drawReefRunway();
 for(const r of S.rings)drawRing(r);
 // plankton motes streaming through the ribbon
 ctx.save();ctx.globalCompositeOperation='lighter';
 for(const m of S.motes){const dz=m.z-S.dist;if(dz<-40||dz>1200)continue;
  const s=clamp(330/Math.max(60,dz+180),0.2,1.4);
  const x=lerp(640,m.x,s),y=lerp(430,m.y,s);
  ctx.fillStyle='rgba(190,255,215,0.95)';ctx.beginPath();ctx.arc(x,y,4.6*s+1.6,0,TAU);ctx.fill();
  ctx.fillStyle='rgba(120,255,190,0.30)';ctx.beginPath();ctx.arc(x,y,11*s+3,0,TAU);ctx.fill();}
 ctx.restore();
 drawRibbon();
 const w=whalePos(S.t);
 drawWhale(w.x,w.y,0.84,w.roll,w.fluke,S.spec.whale,false);
 const calf=calfPos(S.t);
 drawWhale(calf.x,calf.y,0.34,Math.sin(S.t*0.9)*0.08,Math.sin(S.t*2.3),S.spec.calfName,true);
 text(S.spec.calfName,calf.x,calf.y+62,15,'rgba(16,34,47,0.9)','center');
 for(const d of S.drones)drawDrone(d);
 drawPlane();
 ctx.restore();
 drawHUD();drawOverlays();
}
// ---- shot staging (real renders of the game's own code) ----
function stageShot(){
 if(SHOT==='cover'){startLeg(6,12);S.t=4.2;S.dist=620;S.px=612;S.py=492;S.calm=86;
  S.rings=[{z:S.dist+520,x:150,y:330,r:86,hit:null}];S.drones=[{z:S.dist+980,x:300,y:300,p:1,dead:false}];
  for(let i=0;i<16;i++)S.motes.push({z:S.dist+80+i*55,x:560+((i*47)%220),y:430+((i*31)%130),got:false});
  S.toast='Herd 7/48 · Leg 13/36 — thread the sky-reef ring, keep the calf calm';S.toastT=9;}
 else if(SHOT==='ribbon'){startLeg(17,20);S.t=9.5;S.dist=1500;S.px=668;S.py=470;S.calm=72;S.ribbonT=6;
  S.ringsHit=2;S.rings=[{z:S.dist+430,x:760,y:300,r:86,hit:null}];
  S.drones=[{z:S.dist+520,x:1010,y:330,p:2,dead:false},{z:S.dist+900,x:250,y:270,p:4,dead:false}];
  for(let i=0;i<20;i++)S.motes.push({z:S.dist+60+i*48,x:520+((i*59)%300),y:400+((i*37)%160),got:false});
  S.toast='Reef ring threaded — Brine sings (+25 plankton)';S.toastT=9;}
 else if(SHOT==='storm'){startLeg(33,8);S.t=15.2;S.dist=1100;S.px=560;S.py=500;S.calm=44;S.inRibbon=false;
  S.rings=[{z:S.dist+560,x:820,y:280,r:86,hit:null}];
  S.drones=[{z:S.dist+420,x:920,y:380,p:1,dead:false},{z:S.dist+760,x:330,y:300,p:3,dead:false},
            {z:S.dist+1150,x:1080,y:250,p:5,dead:false}];
  for(let i=0;i<12;i++)S.motes.push({z:S.dist+90+i*70,x:480+((i*67)%340),y:420+((i*29)%140),got:false});
  S.toast='Harpoon drones closing on Fable — dive back into the ribbon';S.toastT=9;}
 else if(SHOT==='landing'){startLeg(47,35);S.t=22.6;S.dist=S.spec.length-260;
  S.px=640;S.py=448;S.speed=84;S.throttle=0.34;S.gear=true;S.calm=91;S.ringsHit=4;
  S.toast='Final herd, final leg — gear down, flare with Space over the reef runway';S.toastT=9;}
}
startLeg(6,12);if(SHOT)stageShot();
let last=performance.now();
function frame(now){const dt=Math.min(0.05,(now-last)/1000);last=now;
 if(!SHOT)update(dt);else{S.t+=dt*0.35;if(S.toastT>0)S.toastT-=dt;
  S.particles=S.particles.filter(p=>(p.life-=dt)>0);
  for(let i=0;i<2;i++){const p=ribbonPoint(S.t,0.15+rnd()*0.8);
   S.particles.push({x:p.x+(rnd()-0.5)*p.w,y:p.y,vx:0,vy:60+rnd()*70,life:1.4});}
  for(const p of S.particles){p.x+=p.vx*dt;p.y+=p.vy*dt;}}
 draw();requestAnimationFrame(frame);}
requestAnimationFrame(frame);
window.__game={S,startLeg,nextLeg,buyRefit,legSpec,CAMPAIGN,update,keys};
