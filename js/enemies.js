'use strict';
function bossAI(m,dt){
  if(P.dead){m.y-=8*dt;if(m.y<-6)m.dead=true;return}
  const cx=m.x+m.w/2,cy=m.y+m.h/2,pcx=P.x+P.w/2,pcy=P.y+P.h/2;
  const ph=m.hp<m.max*.33?3:m.hp<m.max*.66?2:1;
  m.ph+=dt*(1+ph*.4);m.t-=dt;
  if(m.st==='hover'){
    const tx=pcx+Math.cos(m.ph)*6,ty=pcy-5+Math.sin(m.ph*1.3)*1.5,k=Math.min(1,dt*4);
    m.vx=lerp(m.vx,clamp((tx-cx)*2.2,-10,10),k);m.vy=lerp(m.vy,clamp((ty-cy)*2.2,-10,10),k);
    if(m.t<=0){m.st='wind';m.t=.55;m.dc=ph+2}
  }else if(m.st==='wind'){
    m.vx*=.9;m.vy*=.9;m.aim=Math.atan2(pcy-cy,pcx-cx);
    if(m.t<=0){m.st='dash';m.t=.6;const sp=14+ph*3;m.vx=Math.cos(m.aim)*sp;m.vy=Math.sin(m.aim)*sp;sfx('swing');shake=.2}
  }else if(m.t<=0){
    m.dc--;
    if(m.dc>0){m.st='wind';m.t=ph===3?.28:.45}else{m.st='hover';m.t=ph===3?1.5:2.4}
  }
  m.x+=m.vx*dt;m.y=clamp(m.y+m.vy*dt,1,WH-6);
  m.dmg=m.st==='dash'?36:22;
  if(ph>=2){
    m.sp-=dt;
    if(m.sp<=0){
      m.sp=ph===3?3:4.5;const n=ph===3?12:8;
      for(let k=0;k<n;k++){const a=k/n*6.283+m.ph;shoot('orb',cx,cy,Math.cos(a)*7,Math.sin(a)*7,18,'e',4)}
      sfx('shoot');
    }
  }
  if(ph===3){m.bt2-=dt;if(m.bt2<=0){m.bt2=6;if(mons.filter(o=>o.type==='bat').length<4)mons.push(mkMon('bat',cx,cy,0))}}
}
function updateNpc(dt){
  if(!npc.on){
    if(stats.coins>=20&&state==='play'){npc.on=true;npc.x=spawn.x+4;npc.y=spawn.y-.5;npc.vx=0;npc.vy=0;toast('상인이 도착했다','coin')}
    return;
  }
  npc.t-=dt;
  if(npc.t<=0){
    npc.t=rr(1.5,4);npc.dir=Math.random()<.35?0:(Math.random()<.5?-1:1);
    if(npc.x<npc.home-8)npc.dir=1;if(npc.x>npc.home+8)npc.dir=-1;
  }
  npc.vx=approach(npc.vx,npc.dir*1.6,12*dt);
  if(npc.dir)npc.face=npc.dir;
  npc.vy=Math.min(npc.vy+40*dt,30);moveBody(npc,dt);
  if(npc.hitX&&npc.ground)npc.vy=-10.5;
}
function spawnStar(){fstars.push({x:clamp(P.x+rr(-45,45),6,WW-6),y:-6,vx:rr(-5,5),vy:30});sfx('star')}
function respawn(){
  coins=Math.floor(coins*.75);mons.length=0;projs.length=0;resetPlayer(P.rs||spawn);snapCam();toast('다시 일어섰다','heart');
}
