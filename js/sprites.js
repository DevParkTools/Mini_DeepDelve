'use strict';
function mk(){const c=document.createElement('canvas');c.width=16;c.height=16;return c}
function makeIcon(pat,pal){
  const c=document.createElement('canvas');c.width=32;c.height=32;const g=c.getContext('2d');
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){const ch=pat[y][x];if(ch==='.'||!pal[ch])continue;g.fillStyle=pal[ch];g.fillRect(x*2,y*2,2,2)}
  return c;
}
function genTextures(){
  const r=mulberry(7);
  for(let t=1;t<TL.length;t++){TEX[t]=[];if(t===T.WATER||t===T.LAVA)continue;for(let v=0;v<4;v++){const c=mk(),g=c.getContext('2d');paintTile(g,t,r,v);if(SOL[t]&&OPQ[t]&&t!==T.BEDROCK){g.fillStyle='rgba(255,255,255,.10)';g.fillRect(0,0,16,1);g.fillRect(0,0,1,16);g.fillStyle='rgba(0,0,0,.16)';g.fillRect(0,15,16,1);g.fillRect(15,0,1,16)}TEX[t].push(grain(c,t,v))}}
  for(let id=1;id<IT.length;id++){
    const it=IT[id];
    const tc=it.tier?TIERC[it.tier]:null;
    if(it.k==='p')ICON[id]=makeIcon(PATS.p,{c:tc.c,d:tc.d,b:'#7a4b25'});
    else if(it.k==='s')ICON[id]=makeIcon(PATS.s,{c:tc.c,d:tc.d,b:'#7a4b25',p:'#7a7a86'});
    else if(it.k==='w')ICON[id]=makeIcon(PATS.w,{c:tc.c,s:'#e8e8e8'});
    else if(it.ic)ICON[id]=makeIcon(PATS[it.ic],it.pc||{c:tc.c,d:tc.d});
  }
}
function startSwing(id,dir){
  if(P.swCD>0||P.dead)return;
  const it=IT[id];
  P.swItem=id;P.swT=.26;P.swCD=.34;P.swHit=[];P.face=dir;sfx('swing');
  if(it.wave)shoot('wave',P.x+P.w/2+dir*.8,P.y+.7,dir*(it.wave>1?19:15),0,Math.round(it.dm*(it.wave>1?.8:.6)),'p',it.wave>1?.8:.55);
}
function mkMon(type,x,y,bio){
  const d=MK[type];
  return{type,x,y,w:d.w,h:d.h,vx:0,vy:0,hp:d.hp,max:d.hp,dmg:d.dmg,spd:d.spd,face:1,fl:0,age:0,stun:0,jt:rr(.3,1.2),ph:Math.random()*6.28,ground:false,hitX:false,st:'hover',t:2.5,dc:0,sp:3,bt2:6,aim:0,dead:false,burn:0,bt:0,slow:0,shot:rr(1,3),bio:bio|0,land:0};
}
function icon(id,x,y,s){ctx.imageSmoothingEnabled=true;ctx.drawImage(tileIcon(id),0,0,32,32,x,y,s,s);ctx.imageSmoothingEnabled=false}
function sprite(c,cxp,fy,face,anim,arm,sc){
  ctx.save();ctx.translate(cxp,fy);ctx.scale(sc,sc);human(-5.5*K,-28*K,face,anim,true,false,c,arm);ctx.restore();
}
function entImg(k,x,y,w,h,fl){
  if(!ATLOK)return false;const m=AM[k];if(!m)return false;
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  if(fl){let s=SIL[k];if(!s){s=SIL[k]=document.createElement('canvas');s.width=m[2];s.height=m[3];const g=s.getContext('2d');g.drawImage(ATLC,m[0],m[1],m[2],m[3],0,0,m[2],m[3]);g.globalCompositeOperation='source-in';g.fillStyle='#fff';g.fillRect(0,0,m[2],m[3])}ctx.drawImage(s,0,0,m[2],m[3],x,y,w,h)}
  else ctx.drawImage(ATLC,m[0],m[1],m[2],m[3],x,y,w,h);
  ctx.imageSmoothingEnabled=false;return true;
}
function applyAtlas(){
  ATLC=document.createElement('canvas');ATLC.width=ATL.naturalWidth;ATLC.height=ATL.naturalHeight;ATLC.getContext('2d').drawImage(ATL,0,0);
  for(let t=1;t<TL.length;t++){for(let v=0;v<4;v++){const c=cutA('tile_'+p2(t)+'_'+v);if(c){(TEXB[t]=TEXB[t]||[])[v]=c}}}
  for(let id=1;id<IT.length;id++){const c=cutA('icon_'+p3(id));if(c)ICON[id]=c}
  ATLOK=true;ATLTS=0;BI.length=0;
}
