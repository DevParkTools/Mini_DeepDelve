'use strict';
function resize(){
  const vv=window.visualViewport,cw=Math.round(vv?vv.width:window.innerWidth),ch=Math.round(vv?vv.height:window.innerHeight);
  const zb=clamp(Math.min(cw,ch)/330,1,4)*[.7,1,1.4,1.8][CFG.zoom+1];
  K=Math.max(2,Math.ceil(zb*DPQuality.ratio-.25));DPR=K/zb;
  if(!saEl){saEl=document.createElement('div');saEl.style.cssText='position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';document.body.appendChild(saEl)}
  const sc=getComputedStyle(saEl);SA.t=(parseFloat(sc.paddingTop)||0)*DPR;SA.r=(parseFloat(sc.paddingRight)||0)*DPR;SA.b=(parseFloat(sc.paddingBottom)||0)*DPR;SA.l=(parseFloat(sc.paddingLeft)||0)*DPR;
  cv.width=Math.max(1,Math.round(cw*DPR));cv.height=Math.max(1,Math.round(ch*DPR));
  W=cv.width;H=cv.height;
  TS=16*K;U=DPR*clamp(Math.min(cw,ch)/420,.85,1.6)*CFG.ui;
  lw=Math.ceil(W/TS)+16;lh=Math.ceil(H/TS)+16;
  lc=document.createElement('canvas');lc.width=lw;lc.height=lh;lx=lc.getContext('2d');li=lx.createImageData(lw,lh);
  lv=new Float32Array(lw*lh);ld=new Float32Array(lw*lh);
}
function paintTile(g,t,r,v){
  const P1=(x,y,c)=>{g.fillStyle=c;g.fillRect(x,y,1,1)};
  const RR=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  const fill=c=>RR(0,0,16,16,c);
  const sp=(n,cs)=>{for(let i=0;i<n;i++)P1(r()*16|0,r()*16|0,cs[r()*cs.length|0])};
  const blobs=(n,c1,c2)=>{for(let i=0;i<n;i++){const x=1+(r()*13|0),y=1+(r()*13|0);P1(x,y,c1);P1(x+1,y,c1);P1(x,y+1,c1);if(r()<.6)P1(x+1,y+1,c1);P1(x,y,c2)}};
  const stone=()=>{fill('#7c7f88');sp(44,['#6d7079','#8b8e98','#62656e','#767983'])};
  if(t===T.DIRT){fill('#7a4e2d');sp(36,['#6a4025','#8a5a36','#5a3720','#946440']);sp(3,['#a89a8a'])}
  else if(t===T.GRASS){fill('#7a4e2d');sp(24,['#6a4025','#8a5a36','#5a3720']);for(let x=0;x<16;x++){const d=2+(r()*3|0);for(let y=0;y<d;y++)P1(x,y,y===0?'#7fe05a':y===d-1?'#2f7d2a':'#4aa83a')}}
  else if(t===T.STONE)stone();
  else if(t===T.COAL){stone();blobs(4,'#1c1c20','#55555e')}
  else if(t===T.IRON){stone();blobs(4,'#d9a07a','#ffe0c8')}
  else if(t===T.GOLD){stone();blobs(4,'#ffd23c','#fff6b0')}
  else if(t===T.COPPER){stone();blobs(4,'#c8743c','#f0b080');sp(3,['#4aa890'])}
  else if(t===T.CRYSTAL){fill('#4a4e6e');sp(44,['#3f4360','#555a7c','#383c58']);for(let i=0;i<3;i++){const x=2+(r()*11|0),y=2+(r()*11|0);P1(x,y,'#e8ffff');P1(x-1,y,'#6af0ff');P1(x+1,y,'#6af0ff');P1(x,y-1,'#6af0ff');P1(x,y+1,'#6af0ff')}P1(r()*16|0,r()*16|0,'#ff7ad9')}
  else if(t===T.STARORE){fill('#3a4468');sp(44,['#2f3858','#46507a','#283050']);for(let i=0;i<3;i++){const x=2+(r()*11|0),y=2+(r()*11|0);P1(x,y,'#ffffff');P1(x-1,y,'#fff3a0');P1(x+1,y,'#fff3a0');P1(x,y-1,'#9af0ff');P1(x,y+1,'#9af0ff')}}
  else if(t===T.TRUNK){RR(4,0,8,16,'#7a4b25');RR(4,0,1,16,'#4d2e15');RR(11,0,1,16,'#4d2e15');for(let y=0;y<16;y++){if(r()<.5)P1(6+(r()*3|0),y,'#8a5a32');if(r()<.3)P1(5+(r()*5|0),y,'#5e3a1c')}}
  else if(t===T.LEAVES){const gs=['#2f8f2f','#3fae3a','#1f6f27','#52c446'];for(let y=0;y<16;y++)for(let x=0;x<16;x++)if(r()<.88)P1(x,y,gs[r()*gs.length|0])}
  else if(t===T.SNOWLEAF){const gs=['#dff0f0','#b8d8d0','#8ab8a8','#ffffff','#2f6f4f'];for(let y=0;y<16;y++)for(let x=0;x<16;x++)if(r()<.86)P1(x,y,gs[r()*gs.length|0])}
  else if(t===T.PLANK){fill('#b8814a');for(let y=0;y<16;y+=5)RR(0,y,16,1,'#7d5230');for(let y=0;y<16;y++){if(y%5!==0)P1(y%10<5?4:11,y,'#7d5230')}sp(14,['#c8925a','#a8733f'])}
  else if(t===T.TORCH){RR(7,6,2,10,'#7a4b25');RR(6,2,4,4,'#ff9a1e');RR(7,3,2,2,'#ffe070')}
  else if(t===T.BEDROCK){fill('#2a2a33');sp(60,['#1a1a20','#3a3a46','#22222a'])}
  else if(t===T.SAND){fill('#e0c878');sp(40,['#d4b868','#ecd488','#c8aa5c'])}
  else if(t===T.SNOW){fill('#eef4fa');sp(34,['#d8e6f2','#ffffff','#c8d8e8']);RR(0,0,16,2,'#ffffff')}
  else if(t===T.ICE){fill('#a8dcf5');sp(30,['#8cc8e8','#c8f0ff','#78b8e0']);for(let i=0;i<5;i++)P1(2+i*3,13-i*2,'#e8fcff')}
  else if(t===T.CACTUS){RR(4,0,8,16,'#3a9a4a');RR(4,0,1,16,'#256a30');RR(11,0,1,16,'#256a30');RR(7,0,2,16,'#4cb85c');for(let i=0;i<5;i++)P1(3+(i%2)*10,2+i*3,'#d8f0b0')}
  else if(t===T.WORKBENCH){RR(0,6,16,3,'#a8733f');RR(0,6,16,1,'#c8925a');RR(2,9,2,7,'#7d5230');RR(12,9,2,7,'#7d5230');RR(3,3,3,3,'#8a8a96');RR(8,4,5,2,'#6a4a2a')}
  else if(t===T.FURNACE){RR(1,2,14,14,'#6a6a72');RR(1,2,14,2,'#8a8a94');RR(4,8,8,6,'#1a1a1e');RR(5,11,6,3,'#ff8a20');RR(6,12,4,2,'#ffd860');sp(18,['#5a5a62','#7a7a84'])}
  else if(t===T.CHEST){RR(1,5,14,10,'#a8733f');RR(1,5,14,3,'#c8925a');RR(1,8,14,1,'#5a3a1a');RR(1,5,1,10,'#7d5230');RR(14,5,1,10,'#7d5230');RR(7,7,2,4,'#ffd54a');RR(1,12,14,1,'#8a8a96')}
  else if(t===T.CHESTO){RR(1,7,14,8,'#a8733f');RR(2,8,12,3,'#2a1a0a');RR(1,2,14,3,'#c8925a');RR(1,2,14,1,'#e0b070');RR(1,12,14,1,'#8a8a96')}
  else if(t===T.GLASS){g.fillStyle='rgba(180,220,255,.22)';g.fillRect(0,0,16,16);g.fillStyle='rgba(220,240,255,.8)';g.fillRect(0,0,16,1);g.fillRect(0,15,16,1);g.fillRect(0,0,1,16);g.fillRect(15,0,1,16);g.fillRect(3,3,2,1);g.fillRect(3,4,1,2)}
  else if(t===T.BEACON){RR(3,12,10,4,'#5a5f78');RR(4,11,8,1,'#8a90b0');for(let i=0;i<5;i++)RR(8-i,2+i,i*2,1,'#7af0ff');for(let i=0;i<5;i++)RR(4+i,7+i,8-i*2,1,'#2ab0d8');P1(7,5,'#ffffff');P1(8,5,'#ffffff')}
  else if(t===T.HEART){RR(5,13,6,3,'#5a5f78');const hp=['..xx..xx..','.xxxxxxxx.','xxxxxxxxxx','xxxxxxxxxx','.xxxxxxxx.','..xxxxxx..','...xxxx...','....xx....'];for(let y=0;y<8;y++)for(let x=0;x<10;x++)if(hp[y][x]==='x')P1(3+x,3+y,(x<4&&y<3)?'#ffb0c0':'#ff4a6a')}
  else if(t===T.FLOWER){const pc=['#ff5a8a','#ffe04a','#8ac8ff','#ffffff'][v&3];RR(7,8,2,8,'#3a9a3a');P1(5,11,'#3a9a3a');P1(10,12,'#3a9a3a');RR(6,5,4,4,pc);RR(5,6,6,2,pc);RR(7,6,2,2,'#ffe04a')}
  else if(t===T.TALLGRASS){const cs=['#4aa83a','#3a8a2e','#5cc04a'];for(let i=0;i<6;i++){const x=1+i*2+(r()*2|0),h=5+(r()*8|0);RR(x,16-h,1,h,cs[i%3])}}
  else if(t===T.OBSIDIAN){fill('#1e1530');sp(40,['#2e2248','#120a20','#4a3a70'])}
  else if(t===T.SHROOM){RR(7,10,2,6,'#d8d0c0');RR(4,6,8,4,'#4af0b0');RR(5,5,6,1,'#4af0b0');P1(6,7,'#c8fff0');P1(9,8,'#c8fff0');P1(8,6,'#c8fff0')}
}
function snapCam(){cam.x=(P.x+P.w/2)*TS-W/2;cam.y=(P.y+P.h/2)*TS-H*.55;clampCam()}
function clampCam(){cam.x=Math.round(clamp(cam.x,0,Math.max(0,WW*TS-W)));cam.y=Math.round(clamp(cam.y,0,Math.max(0,WH*TS-H)))}
function camFollow(dt){
  const tx=(P.x+P.w/2)*TS-W/2,ty=(P.y+P.h/2)*TS-H*.55,k=Math.min(1,dt*7);
  cam.x+=(tx-cam.x)*k;cam.y+=(ty-cam.y)*k;clampCam();
}
function txt(s,x,y,size,col,al,bold,fam){
  size=Math.round(size);const b=bold||0;
  if(fs!==size||fb!==b||ff!==(fam||'')){fs=size;fb=b;ff=fam||'';ctx.font=(b===2?'900 ':b?'700 ':'500 ')+size+'px '+(fam||FONT)}
  ctx.textAlign=al||'left';ctx.textBaseline='middle';
  ctx.lineJoin='round';ctx.lineWidth=Math.max(2,size/5);ctx.strokeStyle='rgba(8,8,20,.78)';ctx.strokeText(s,x,y);
  ctx.fillStyle=col;ctx.fillText(s,x,y);
}
const swR=new DPFX.Ribbon(10),runR=new DPFX.Ribbon(14),HILLC=[['#4f8f62','#a9cfd8'],['#c4dcea','#e4f0f8'],['#d2ab62','#efd9ac']],HILL=[],HILLN=[];
let wtF=null,lvF=null;
const opqAt=(x,y)=>x>=0&&y>=0&&x<WW&&y<WH&&OPQ[tiles[y*WW+x]];
function drawHills(bio,dl){
  if(!HILL[bio])HILL[bio]=DPFX.hills(bio*7+3,480,120,HILLC[bio][0],HILLC[bio][1],.8);
  if(!HILLN[bio])HILLN[bio]=DPFX.hills(bio*7+3,480,120,'#0e1626','#1c2744',.8);
  const base=(SURF*TS-cam.y)*.35+H*.42,w=480*K,h=120*K,y=Math.round(base-70*K),a0=ctx.globalAlpha;
  if(y>H)return;
  let x=-(Math.round(cam.x*.3)%w);
  for(;x<W;x+=w){ctx.drawImage(HILLN[bio],x,y,w,h);ctx.globalAlpha=.15+.85*dl;ctx.drawImage(HILL[bio],x,y,w,h);ctx.globalAlpha=a0}
  if(y+h<H){ctx.fillStyle=rgb(mixc([12,18,34],[[62,112,78],[176,200,216],[186,150,86]][bio],.15+.85*dl));ctx.fillRect(0,y+h-1,W,H-y-h+1)}
}
function drawSky(){
  const fxOn=DPFX.on;
  const dl=daylight();
  const g=ctx.createLinearGradient(0,0,0,H);
  let t1=mixc([6,8,28],[70,150,235],dl);const b1=mixc([18,22,56],[170,220,250],dl);
  const vn=voidNight(),ds=Math.max(0,1-Math.abs(dl-.45)/.22)*.55;let b2=mixc(b1,[255,150,90],ds);
  if(vn){t1=mixc(t1,[70,0,24],.75);b2=mixc(b2,[150,24,48],.65)}
  g.addColorStop(0,rgb(t1));g.addColorStop(1,rgb(b2));
  const f=(gt/CYC)%1;
  if(fxOn&&!vn)DPFX.sky(ctx,W,H,dl*1.05-.3);
  else{ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  if(dl<.55){
    const a=(.55-dl)/.55;
    for(let i=0;i<70;i++){
      const tw=.5+.5*Math.sin(gt*2+i*3.1);
      ctx.fillStyle='rgba(255,255,240,'+(a*(.35+.5*tw*STS[i])).toFixed(2)+')';
      const s=STS[i]>.8?2*K:K;ctx.fillRect(STX[i]*W,STY[i]*H,s,s);
    }
  }
  const aa=Math.PI*2*(f-.25);
  const sx=W/2+Math.sin(aa)*W*.42,sy=H*.5-Math.cos(aa)*H*.42,mx=W-sx,my=H*.5+Math.cos(aa)*H*.42;
  const sr=14*K;
  if(sy<H*.62){ctx.fillStyle='rgba(255,230,120,.25)';ctx.fillRect(sx-sr*1.5,sy-sr*1.5,sr*3,sr*3);ctx.fillStyle='#ffe68a';ctx.fillRect(sx-sr,sy-sr,sr*2,sr*2);ctx.fillStyle='#fff6c0';ctx.fillRect(sx-sr+K*2,sy-sr+K*2,sr*2-K*4,sr*2-K*4)}
  if(my<H*.62){ctx.fillStyle=voidNight()?'#ff6a7a':'#dfe4f0';ctx.fillRect(mx-sr*.8,my-sr*.8,sr*1.6,sr*1.6);ctx.fillStyle='#b4bbd0';ctx.fillRect(mx-sr*.4,my-sr*.2,K*3,K*3);ctx.fillRect(mx+sr*.2,my+sr*.2,K*2,K*2)}
  const bio=biomeAt(clamp(Math.floor((cam.x+W/2)/TS),0,WW-1));
  const hc=[[[96,150,112],[70,118,90]],[[200,222,236],[160,190,212]],[[226,196,134],[196,160,98]]][bio];
  if(fxOn)drawHills(bio,dl);
  else for(let L=0;L<2;L++){
    const fct=L?.5:.25,base=(SURF*TS-cam.y)*fct+H*.6*(1-fct)-(L?0:K*14),col=mixc([12,18,34],hc[L],.2+.8*dl);
    if(base>H+60*K)continue;
    ctx.fillStyle=rgb(col);
    const step=4*K,off=cam.x*fct,amp=(L?18:30)*K;
    for(let x=0;x<W;x+=step){
      const wx=(x+off)/TS,h=Math.sin(wx*(L?.7:.35)+L*2)*amp*.5+Math.sin(wx*(L?1.9:1.1))*amp*.35+amp;
      ctx.fillRect(x,base-h,step,H);
    }
  }
  {const bw=74*K,bh=150*K,x=W*.6-bw/2+(WW/2*TS-cam.x-W/2)*.4,y=(SURF*TS-cam.y)*.5+H*.3-bh+10*K,nd=[12,18,34];
  if(x<W&&x+bw>0&&y<H){ctx.fillStyle=rgb(mixc(nd,[206,216,232],.25+.75*dl));ctx.fillRect(x,y,bw,bh+H);ctx.fillStyle=rgb(mixc(nd,[232,65,60],.35+.65*dl));ctx.fillRect(x-3*K,y,bw+6*K,18*K);
  for(let i=0;i<24;i++){ctx.fillStyle=(i*7%5<2&&dl<.6)?'#ffd98a':rgb(mixc(nd,[110,160,205],.25+.75*dl));ctx.fillRect(x+(7+(i%4)*16)*K,y+(26+Math.floor(i/4)*20)*K,11*K,12*K)}
  ctx.fillStyle='#fff';ctx.font='900 '+11*K+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('총무팀 건물',x+bw/2,y+9.5*K);ctx.textAlign='left';ctx.textBaseline='alphabetic'}}
  if(fxOn&&dl>.12){
    ctx.imageSmoothingEnabled=true;ctx.globalAlpha=Math.min(1,dl*1.1)*.92;
    for(let i=0;i<6;i++){const w=(90+(i*37)%70)*K,h=w*.42,x=(((i*377*K*.5+cam.x*.12+gt*(6+i)*K*.4)%(W+w*2))+W+w*2)%(W+w*2)-w,y=(4+i*41%80)*K-cam.y*.04;ctx.drawImage(DPFX.cloud(i%3),x,y,w,h)}
    ctx.globalAlpha=1;ctx.imageSmoothingEnabled=false;
    if(sy<H*.5)DPFX.flare(ctx,sx,sy,70*K,W/2,H*.55,.5*dl);
  }else if(dl>.2){
    ctx.fillStyle='rgba(255,255,255,'+(.55*dl).toFixed(2)+')';
    for(let i=0;i<7;i++){
      const w=(34+(i*13)%30)*K,x=(((i*377+cam.x*.12+gt*(6+i))%(W+w*2))+W+w*2)%(W+w*2)-w,y=(24+i*41%90)*K-cam.y*.04;
      ctx.fillRect(x,y,w,6*K);ctx.fillRect(x+w*.15,y-4*K,w*.6,5*K);ctx.fillRect(x+w*.25,y+6*K,w*.5,3*K);
    }
  }
}
function drawWorld(){
  const x0=Math.max(0,Math.floor(cam.x/TS)),y0=Math.max(0,Math.floor(cam.y/TS)),x1=Math.min(WW-1,Math.floor((cam.x+W)/TS)),y1=Math.min(WH-1,Math.floor((cam.y+H)/TS));
  ctx.imageSmoothingEnabled=false;
  if(ATLOK&&ATLTS!==TS){ATLTS=TS;rescaleTex();BI.length=0}
  const hl=Math.max(1,K>>1),lf=(gt*3)|0,fxOn=DPFX.on;
  if(fxOn&&!wtF){wtF=DPFX.flow(['#1c4a9c','#2f6fcc','#5aa2ee','#c8ecff'],64,12);lvF=DPFX.flow(['#7a1c08','#d8481a','#ffa02a','#ffe98a'],64,12)}
  const ff=fxOn?((gt*7)|0)%12:0;
  for(let y=y0;y<=y1;y++){
    const sy=y*TS-cam.y,wc=WALLC[y];
    for(let x=x0;x<=x1;x++){
      const t=tiles[y*WW+x],sx=x*TS-cam.x;
      if(!OPQ[t]&&y>colTop[x]){ctx.fillStyle=wc;ctx.fillRect(sx,sy,TS,TS);if(fxOn){const mk=DPFX.aoMask(opqAt,x,y);if(mk)ctx.drawImage(DPFX.ao(mk),sx,sy,TS,TS)}}
      if(t===0)continue;
      if(t===T.WATER){
        const top=tiles[(y-1)*WW+x]===T.WATER||tiles[(y-1)*WW+x]===T.LAVA;
        const o=top?0:Math.round(TS*.15);
        if(fxOn){ctx.globalAlpha=.72;ctx.drawImage(wtF[ff],(x&3)*16,(y&3)*16,16,16,sx,sy+o,TS,TS-o);ctx.globalAlpha=1}else{ctx.fillStyle='rgba(58,122,216,.62)';ctx.fillRect(sx,sy+o,TS,TS-o)}
        if(!top){ctx.fillStyle='rgba(190,225,255,.75)';ctx.fillRect(sx,sy+o,TS,hl)}
        continue;
      }
      if(t===T.LAVA){
        const top=tiles[(y-1)*WW+x]===T.LAVA,o=top?0:Math.round(TS*.12);
        if(fxOn)ctx.drawImage(lvF[ff],(x&3)*16,(y&3)*16,16,16,sx,sy+o,TS,TS-o);else{ctx.fillStyle=LAVAC[(x*3+y+lf)&3];ctx.fillRect(sx,sy+o,TS,TS-o)}
        if(!top){ctx.fillStyle='#ffe070';ctx.fillRect(sx+((x+lf)&1)*K*3,sy+o,TS-K*3,hl)}
        continue;
      }
      const im=TEX[t][(x*31+y*17)&3];ctx.drawImage(im,0,0,im.width,im.height,sx,sy,TS,TS);
      if(OPQ[t]&&t!==T.BEDROCK){
        if(!OPQ[tiles[(y-1)*WW+x]]){ctx.fillStyle='rgba(255,255,255,.14)';ctx.fillRect(sx,sy,TS,hl)}
        if(!OPQ[tiles[(y+1)*WW+x]]){ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(sx,sy+TS-hl,TS,hl)}
      }
    }
  }
}
let lgi=null,lgx=-1,lgy=-1,lgn=0;
function drawLight(){
  const gx0=Math.floor(cam.x/TS)-8,gy0=Math.floor(cam.y/TS)-8;
  if(gx0!==lgx||gy0!==lgy||li!==lgi||++lgn>2){lgx=gx0;lgy=gy0;lgi=li;lgn=0;calcLight(gx0,gy0)}
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(lc,0,0,lw,lh,gx0*TS-cam.x,gy0*TS-cam.y,lw*TS,lh*TS);
  ctx.imageSmoothingEnabled=false;
}
function calcLight(gx0,gy0){
  const dl=daylight(),sky=(.14+.86*dl)*(1-.3*rainA),base=clamp(.025+(CFG.bright-1)*.15,0,.2)+(P.bf.vision>0?.175:0);
  const pgx=Math.floor(P.x+P.w/2)-gx0,pgy=Math.floor(P.y+P.h/2)-gy0,glow=(P.bf.vision>0?.9:.5)+(CFG.bright-1)*.2;
  for(let j=0;j<lh;j++){
    const y=gy0+j;
    for(let i=0;i<lw;i++){
      const x=gx0+i,idx=j*lw+i,t=getT(x,y);
      let v=LT[t];
      if(y<0||(x>=0&&x<WW&&y<colTop[x]))v=Math.max(v,sky);else if(v<base)v=base;
      ld[idx]=OPQ[t]?.72:t===T.WATER?.88:.93;
      lv[idx]=v;
    }
  }
  if(state==='play'&&!P.dead&&pgx>=0&&pgx<lw&&pgy>=0&&pgy<lh){const k=pgy*lw+pgx;if(lv[k]<glow)lv[k]=glow}
  for(let r=0;r<2;r++){
    for(let j=1;j<lh;j++)for(let i=1;i<lw;i++){
      const k=j*lw+i,a=lv[k-1],b=lv[k-lw],m=(a>b?a:b)*ld[k];if(m>lv[k])lv[k]=m;
    }
    for(let j=lh-2;j>=0;j--)for(let i=lw-2;i>=0;i--){
      const k=j*lw+i,a=lv[k+1],b=lv[k+lw],m=(a>b?a:b)*ld[k];if(m>lv[k])lv[k]=m;
    }
  }
  const d=li.data;
  for(let k=0;k<lw*lh;k++){
    const v=lv[k],o=k*4;d[o]=4;d[o+1]=6;d[o+2]=18;d[o+3]=clamp((1-v)*245,0,245);
  }
  lx.putImageData(li,0,0);
}
function drawPlayer(){
  if(P.dead)return;ctx.imageSmoothingEnabled=true;
  const ox=Math.round(P.x*TS-cam.x),oy=Math.round(P.y*TS-cam.y);
  const blink=P.iv>0&&((gt*20)|0)%2===0;
  if(blink)ctx.globalAlpha=.5;
  PC.body=eq[1]?TIERC[IT[eq[1]].tier].c:'#e6ebf5';PC.tie=eq[1]?'':'#d23a3a';
  PC.pants=eq[2]?TIERC[IT[eq[2]].tier].c:'#4a4a6a';PC.pd=eq[2]?TIERC[IT[eq[2]].tier].d:'#33334e';
  PC.hm=eq[0]?TIERC[IT[eq[0]].tier].c:'#ffcf2e';PC.hm2=eq[0]?TIERC[IT[eq[0]].tier].d:'#c8961c';
  const fx0=ox+Math.round(P.w*TS/2),fy0=oy+Math.round(P.h*TS),sqx=1-P.sq*.7,sqy=1+P.sq;
  ctx.save();ctx.translate(fx0,fy0);ctx.scale(sqx,sqy);ctx.translate(-fx0,-fy0);
  human(ox,oy,P.face,P.anim,Math.abs(P.vx)>.5&&P.ground,!P.ground&&!P.inW,PC,false);
  const s=bag[sel];
  let id=0,ang=.5;
  if(P.swT>0){id=P.swItem;ang=-1.3+(1-P.swT/.26)*3}
  else if(s&&(IT[s.id].k==='p'||IT[s.id].k==='s'||IT[s.id].k==='w'||IT[s.id].k==='g')){id=s.id;if(P.mining)ang=-.6+Math.sin(gt*20)*.9;else ang=.4}
  if(id&&P.swT>0){const l=TS*(IT[id].k==='s'?1.3:1.1);swR.push(ox+cam.x+(P.face>0?8:3)*K+Math.sin(ang)*l*P.face,oy+cam.y+15*K-Math.cos(ang)*l,TS*4)}else swR.fade();
  if(P.hk||Math.abs(P.vx)+Math.abs(P.vy)>13)runR.push(ox+cam.x+P.w*TS/2,oy+cam.y+P.h*TS*.5,TS*4);else runR.fade();
  runR.draw(ctx,cam.x,cam.y,TS*.7,'#8fd8ff',.35);swR.draw(ctx,cam.x,cam.y,TS*.55,'#e8f6ff',.7);
  if(id){
    const it=IT[id],sz=Math.round(TS*(it.k==='s'?1.25:1.05));
    ctx.save();
    ctx.translate(ox+(P.face>0?8:3)*K,oy+15*K);ctx.scale(P.face,1);
    if(it.k==='w'){ctx.drawImage(tileIcon(id),0,0,32,32,K,-sz*.55,sz,sz)}
    else{ctx.rotate(ang);ctx.drawImage(tileIcon(id),0,0,32,32,-sz/2,-sz,sz,sz)}
    ctx.restore();
  }else if(s&&IT[s.id].k==='b'){
    ctx.drawImage(tileIcon(s.id),0,0,32,32,ox+(P.face>0?7:-1)*K,oy+14*K,6*K,6*K);
  }
  ctx.restore();
  if(P.hk){
    const hx0=ox+(P.face>0?9:2)*K,hy0=oy+14*K,hx1=P.hk.x*TS-cam.x,hy1=P.hk.y*TS-cam.y;
    ctx.strokeStyle='#c8a060';ctx.lineWidth=Math.max(2,K);ctx.beginPath();ctx.moveTo(hx0,hy0);ctx.lineTo(hx1,hy1);ctx.stroke();
    ctx.fillStyle='#d8dce8';ctx.fillRect(hx1-3*K,hy1-3*K,6*K,6*K);
  }
  ctx.globalAlpha=1;ctx.imageSmoothingEnabled=false;
}
function drawBubbles(){
  for(const m of mons){
    if(!m.say||m.dead)continue;
    const sx=(m.x+m.w/2)*TS-cam.x,sy=m.y*TS-cam.y-(m.type==='boss'?0:0);
    if(sx<-100||sx>W+100||sy<-50||sy>H+50)continue;
    bubble(sx,sy,m.say,MK[m.type].nm,Math.min(2.4,m.sayT>1.9?2.4-m.sayT:1));
  }
  if(P.say&&!P.dead)bubble((P.x+P.w/2)*TS-cam.x,P.y*TS-cam.y,P.say,'',Math.min(1,P.sayT>1?1:P.sayT*2));
}
function drawVignette(str){
  if(!vgC){
    vgC=document.createElement('canvas');vgC.width=vgC.height=128;const g=vgC.getContext('2d');
    const gr=g.createRadialGradient(64,64,30,64,64,92);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.55)');
    g.fillStyle=gr;g.fillRect(0,0,128,128);
  }
  ctx.globalAlpha=str;ctx.imageSmoothingEnabled=true;ctx.drawImage(vgC,0,0,128,128,0,0,W,H);ctx.globalAlpha=1;
}
function drawNpc(){
  if(!npc.on)return;
  const ox=Math.round(npc.x*TS-cam.x),oy=Math.round(npc.y*TS-cam.y);
  human(ox,oy,npc.face||1,gt*2,Math.abs(npc.vx)>.3,false,NC,false);
  hx=ox;hy=oy;hf=npc.face||1;HR(-3,12,3,9,'#8a5a2a');
  if(nearI&&nearI.k==='npc')txt('!',ox+5.5*K,oy-10*K+Math.sin(gt*6)*2*K,16*U,'#ffd54a','center',true);
}
function drawMon(m){
  const ox=Math.round(m.x*TS-cam.x),oy=Math.round(m.y*TS-cam.y),w=Math.round(m.w*TS),h=Math.round(m.h*TS),fl=m.fl>0;
  const fc=c=>fl?'#ffffff':c;
  if(m.burn>0){ctx.fillStyle='rgba(255,140,40,.5)';ctx.fillRect(ox-K,oy-K*3-((gt*30)%(K*4)),w+K*2,K*3)}
  if(m.type==='slime'){
    const cl=[['#4fd16a','#8cf0a0','#2f9a4b'],['#8ad8f5','#d0f4ff','#4a9ac8'],['#e8c85a','#fff0a0','#b8962a']][m.bio];
    const sq=m.ground?0:K;
    if(!entImg('slime'+m.bio,ox-w*.04,oy-sq-h*.04,w*1.08,h+sq+h*.08,fl)){
    ctx.fillStyle=fc(cl[2]);ctx.fillRect(ox,oy+h*.4,w,h*.6);
    ctx.fillStyle=fc(cl[0]);ctx.fillRect(ox+w*.08,oy+h*.15-sq,w*.84,h*.7+sq);ctx.fillRect(ox+w*.22,oy-sq,w*.56,h*.3);
    ctx.fillStyle=fc(cl[1]);ctx.fillRect(ox+w*.26,oy+h*.08-sq,w*.18,h*.14);}
    ctx.fillStyle='#fff';ctx.fillRect(ox+w*.3,oy+h*.42,w*.16,h*.2);ctx.fillRect(ox+w*.58,oy+h*.42,w*.16,h*.2);
    ctx.fillStyle='#111';const e=m.face>0?w*.06:0;ctx.fillRect(ox+w*.34+e,oy+h*.46,w*.08,h*.14);ctx.fillRect(ox+w*.62+e,oy+h*.46,w*.08,h*.14);
  }else if(m.type==='zombie'||m.type==='skel'){
    const c=m.type==='zombie'?ZC:SC;
    if(fl){ctx.globalAlpha=.55}
    human(ox,oy,m.face,m.age*2.2,Math.abs(m.vx)>.4,!m.ground,c,true);
    ctx.globalAlpha=1;
    if(m.type==='skel'){hx=ox;hy=oy;hf=m.face;HR(6,4,1,2,'#111');HR(4,6,3,1,'#555')}
    if(fl){ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(ox,oy,w,h)}
  }else if(m.type==='bat'||m.type==='firebat'){
    const fire=m.type==='firebat',fp=Math.sin(m.age*18),wy=fp*h*.5;
    const bu=w*.07;
    if(!entImg((fire?'bat1_':'bat0_')+(fp>.4?0:fp<-.4?2:1),ox+w*.15-9*bu,oy-5*bu,28*bu,20*bu,fl)){
    ctx.fillStyle=fc(fire?'#c8480c':'#3e2a5a');
    ctx.fillRect(ox-w*.3,oy+h*.3-wy,w*.4,h*.3);ctx.fillRect(ox+w*.9,oy+h*.3-wy,w*.4,h*.3);
    ctx.fillRect(ox-w*.5,oy+h*.2-wy*1.2,w*.25,h*.3);ctx.fillRect(ox+w*1.25,oy+h*.2-wy*1.2,w*.25,h*.3);
    ctx.fillStyle=fc(fire?'#ff8a30':'#5a3a7a');ctx.fillRect(ox+w*.15,oy,w*.7,h);}
    ctx.fillStyle='#ffe040';ctx.fillRect(ox+w*.28,oy+h*.3,w*.15,h*.2);ctx.fillRect(ox+w*.58,oy+h*.3,w*.15,h*.2);
    if(fire){ctx.fillStyle='rgba(255,200,60,.7)';ctx.fillRect(ox+w*.3,oy+h+((gt*20)%K*3),w*.4,K*3)}
  }else if(m.type==='boss'){
    const r=Math.round(w/2),cx=ox+r,cy=oy+r,ph=m.hp<m.max*.33?3:m.hp<m.max*.66?2:1;
    const pul=Math.sin(m.age*4)*K;
    const bimg=entImg('boss'+(ph-1),cx-r-pul,cy-r-pul,(r+pul)*2,(r+pul)*2,fl);
    if(!bimg){ctx.fillStyle=fc(['#8a2a4a','#9a2a6a','#b02030'][ph-1]);
    ctx.beginPath();ctx.arc(cx,cy,r+pul,0,6.2832);ctx.fill();}
    ctx.fillStyle=fc('#5a1a30');
    for(let i=0;i<8;i++){const a=i*.785+m.age*(.8+ph*.3);ctx.beginPath();ctx.arc(cx+Math.cos(a)*(r+4*K),cy+Math.sin(a)*(r+4*K),3*K,0,6.2832);ctx.fill()}
    if(!bimg){ctx.fillStyle=fc('#f4e8e8');ctx.beginPath();ctx.arc(cx,cy,r*.74,0,6.2832);ctx.fill();
    ctx.strokeStyle='rgba(200,40,60,.6)';ctx.lineWidth=K;
    for(let i=0;i<6;i++){const a=i*1.05+.3;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r*.74,cy+Math.sin(a)*r*.74);ctx.lineTo(cx+Math.cos(a)*r*.45,cy+Math.sin(a+.3)*r*.45);ctx.stroke()}}
    const ax=Math.atan2(P.y+P.h/2-(m.y+m.h/2),P.x-m.x-m.w/2),ix=cx+Math.cos(ax)*r*.28,iy=cy+Math.sin(ax)*r*.28,ir=r*(m.st==='wind'?.4:.34);
    ctx.fillStyle=fc(['#7a3be0','#e03b7a','#ff3030'][ph-1]);ctx.beginPath();ctx.arc(ix,iy,ir,0,6.2832);ctx.fill();
    ctx.fillStyle='#111';ctx.beginPath();ctx.arc(ix,iy,ir*.5,0,6.2832);ctx.fill();
    ctx.fillStyle='#fff';ctx.fillRect(ix-ir*.5,iy-ir*.6,K*2,K*2);
  }
}
function drawProjs(){
  for(const p of projs){
    const sx=p.x*TS-cam.x,sy=p.y*TS-cam.y;
    DPFX.streak(ctx,sx,sy,p.vx,p.vy,TS*1.6,p.kind==='orb'||p.kind==='bomb'?7*K:3*K,p.kind==='orb'?'#ff5ad0':p.kind==='bomb'?'#ff8a30':'#fff0c0',.7);
    if(p.kind==='arrow'||p.kind==='bone'){
      ctx.save();ctx.translate(sx,sy);ctx.rotate(Math.atan2(p.vy,p.vx));
      ctx.fillStyle=p.kind==='arrow'?'#a0703a':'#e8e8e0';ctx.fillRect(-5*K,-K/2,10*K,K);
      ctx.fillStyle=p.kind==='arrow'?'#d8dce8':'#ffffff';ctx.fillRect(4*K,-K,3*K,K*2);
      ctx.restore();
    }else if(p.kind==='orb'){
      ctx.fillStyle='rgba(224,59,180,.35)';ctx.fillRect(sx-5*K,sy-5*K,10*K,10*K);
      ctx.fillStyle='#ff5ad0';ctx.fillRect(sx-3*K,sy-3*K,6*K,6*K);ctx.fillStyle='#fff';ctx.fillRect(sx-K,sy-K,2*K,2*K);
    }else if(p.kind==='bomb'){
      ctx.fillStyle='#22222c';ctx.fillRect(sx-4*K,sy-4*K,8*K,8*K);ctx.fillStyle='#6a6a7a';ctx.fillRect(sx-3*K,sy-3*K,2*K,2*K);
      ctx.fillStyle=((gt*14)|0)%2?'#ffb030':'#ff5a20';ctx.fillRect(sx+K,sy-6*K,2*K,2*K);
    }else if(p.kind==='wave'){
      const d=p.vx>0?1:-1,c=IT[P.swItem].wave>1?'rgba(255,243,160,':'rgba(143,244,255,';
      for(let i=0;i<4;i++){ctx.fillStyle=c+(.85-i*.2)+')';ctx.fillRect(sx-d*i*3*K-K,sy-(7-i*1.5)*K,K*2,(14-i*3)*K)}
    }
  }
  for(const b of bolts){
    ctx.strokeStyle='#fff6a0';ctx.lineWidth=2*K;ctx.beginPath();
    const x1=b.x1*TS-cam.x,y1=b.y1*TS-cam.y,x2=b.x2*TS-cam.x,y2=b.y2*TS-cam.y;
    ctx.moveTo(x1,y1);
    for(let i=1;i<5;i++){const t=i/5;ctx.lineTo(lerp(x1,x2,t)+(Math.random()-.5)*TS*.5,lerp(y1,y2,t)+(Math.random()-.5)*TS*.5)}
    ctx.lineTo(x2,y2);ctx.stroke();
  }
  for(const s of fstars){
    const sx=s.x*TS-cam.x,sy=s.y*TS-cam.y,r=((gt*10)|0)%2?5*K:4*K;
    ctx.fillStyle='rgba(255,243,160,.3)';ctx.fillRect(sx-r*2,sy-r*2,r*4,r*4);
    ctx.fillStyle='#fff3a0';ctx.fillRect(sx-r,sy-K,r*2,K*2);ctx.fillRect(sx-K,sy-r,K*2,r*2);ctx.fillStyle='#fff';ctx.fillRect(sx-K*2,sy-K*2,K*4,K*4);
  }
}
function drawFx(){
  for(const p of parts){ctx.fillStyle=p.c;ctx.globalAlpha=clamp(p.l*3,0,1);ctx.fillRect(p.x*TS-cam.x,p.y*TS-cam.y,K*2,K*2)}
  ctx.globalAlpha=1;
  for(const p of pops){
    if(p.z){const k=1.5+Math.max(0,p.t-.85)*8;ctx.globalAlpha=Math.min(1,p.t*3);txt(p.s,p.x*TS-cam.x,p.y*TS-cam.y,15*U*k,p.c,'center',2,TFONT);ctx.globalAlpha=1}
    else txt(p.s,p.x*TS-cam.x,p.y*TS-cam.y,13*U,p.c,'center',true);
  }
  if(mine.p>0&&P.mining){
    const sx=mine.x*TS-cam.x,sy=mine.y*TS-cam.y,n=Math.floor(mine.p*5);
    ctx.fillStyle='rgba(0,0,0,.45)';
    for(let i=0;i<n*3;i++){const hx2=(i*7+3)%16,hy2=(i*11+5)%16;ctx.fillRect(sx+hx2*K,sy+hy2*K,K,K*2)}
    ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=Math.max(1,K>>1);ctx.strokeRect(sx,sy,TS,TS);
  }else if(hasMouse&&!touchMode&&bag[sel]&&IT[bag[sel].id].k==='b'){
    const tx=Math.floor((mouseX+cam.x)/TS),ty=Math.floor((mouseY+cam.y)/TS);
    ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=Math.max(1,K>>1);ctx.strokeRect(tx*TS-cam.x,ty*TS-cam.y,TS,TS);
  }else if(touchMode&&useDown&&state==='play'){
    const tx=Math.floor((useX+cam.x)/TS),ty=Math.floor((useY+cam.y)/TS);
    ctx.strokeStyle='rgba(255,213,74,.8)';ctx.lineWidth=Math.max(1,K>>1);ctx.strokeRect(tx*TS-cam.x,ty*TS-cam.y,TS,TS);
  }
  if(rainA>.05&&biomeAt(clamp(Math.floor(P.x),0,WW-1))===0&&P.y<colTop[clamp(Math.floor(P.x),0,WW-1)]+10){
    ctx.fillStyle='rgba(20,30,60,'+(.2*rainA).toFixed(2)+')';ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='rgba(180,210,255,.55)';ctx.lineWidth=Math.max(1,K>>1);ctx.beginPath();
    const nn=Math.floor(110*rainA);
    for(let i=0;i<nn;i++){const yy=((gt*(520+i%7*40)*K*.14+i*97*K)%(H+40*K))-20*K,xx=((i*71.3*K+yy*.3)%(W+20*K));ctx.moveTo(xx,yy);ctx.lineTo(xx-3*K,yy+10*K)}
    ctx.stroke();
  }
  if(biomeAt(clamp(Math.floor(P.x),0,WW-1))===1&&P.y<colTop[clamp(Math.floor(P.x),0,WW-1)]+10){
    ctx.fillStyle='rgba(255,255,255,.8)';
    for(let i=0;i<50;i++){const x=((i*97.3+Math.sin(gt+i)*20*K+gt*12)%W+W)%W,y=((gt*(40+i%5*9)*K*.5+i*53*K)%H);ctx.fillRect(x,y,K,K)}
  }
}
function drawMinimap(x,y,w,h){
  mmF++;
  if(mmF%3===0){
    const px=Math.floor(P.x+P.w/2),py=Math.floor(P.y+P.h/2);
    for(let j=0;j<64;j++)for(let i=0;i<96;i++){
      const tx=px-48+i,ty=py-32+j,k=j*96+i;
      if(tx<0||tx>=WW||ty<0||ty>=WH){mmU[k]=0xFF000000;continue}
      const idx=ty*WW+tx;
      if(!seen[idx]){mmU[k]=0xFF140f18;continue}
      const t=tiles[idx];
      mmU[k]=t===0?(ty<colTop[tx]?0xFFE8B070:0xFF2a2230):TCOL32[t];
    }
    mmX.putImageData(mmI,0,0);
  }
  box(x-3*DPR,y-3*DPR,w+6*DPR,h+6*DPR,'#000','#8a8aa8');
  ctx.imageSmoothingEnabled=false;ctx.drawImage(mmC,0,0,96,64,x,y,w,h);
  const sx=w/96,sy=h/64;
  ctx.fillStyle=((gt*3)|0)%2?'#fff':'#ff4a4a';ctx.fillRect(x+48*sx-sx,y+32*sy-sy,sx*2.5,sy*2.5);
  const px=Math.floor(P.x+P.w/2),py=Math.floor(P.y+P.h/2);
  ctx.fillStyle='#7af0ff';
  for(const b of beacons){const i=b.x-px+48,j=b.y-py+32;if(i>=0&&i<96&&j>=0&&j<64)ctx.fillRect(x+i*sx-sx,y+j*sy-sy,sx*2.5,sy*2.5)}
  if(npc.on){const i=Math.floor(npc.x)-px+48,j=Math.floor(npc.y)-py+32;if(i>=0&&i<96&&j>=0&&j<64){ctx.fillStyle='#ffd54a';ctx.fillRect(x+i*sx-sx,y+j*sy-sy,sx*2.5,sy*2.5)}}
  for(const m of mons){if(m.type!=='boss')continue;const i=Math.floor(m.x)-px+48,j=Math.floor(m.y)-py+32;if(i>=0&&i<96&&j>=0&&j<64){ctx.fillStyle='#ff3a6a';ctx.fillRect(x+i*sx-sx*2,y+j*sy-sy*2,sx*4,sy*4)}}
}
function txtFont(size,b){size=Math.round(size);if(fs!==size||fb!==b||ff!==''){fs=size;fb=b;ff='';ctx.font=(b===2?'900 ':b?'700 ':'500 ')+size+'px '+FONT}}
function drawDead(){
  ctx.fillStyle='rgba(60,0,10,.62)';ctx.fillRect(0,0,W,H);
  const is=Math.min(W/9,44*U),land=W>H*1.3;
  const bob=Math.sin(P.deadT*3)*3*U;
  ics('skull',W/2-is/2,(land?H*.08:H*.14)+bob,is,'#ff6a6a');
  const ep=P.epi||'쓰러졌다',lines=wrapLines(ep,Math.min(W*.86,520*U),16*U),ly=(land?H*.08:H*.14)+is+18*U;
  for(let k=0;k<lines.length;k++)txt(lines[k],W/2,ly+k*21*U,16*U,'#ffd0d0','center',true);
  txt(P.tn||'',W/2,ly+lines.length*21*U+4*U,12*U,'#ff9a9a','center',true);
  const cy2=ly+lines.length*21*U+32*U,dp=Math.max(0,Math.round(P.y-SURF)),sz=12*U;
  let c1=chip('depth',dp+'m',0,-999,'#9ad0ff',sz),c2=chip('skull',String(kills),0,-999,'#ff8a8a',sz),c3=chip('coin',String(coins),0,-999,'#ffd54a',sz);
  let cx3=W/2-(c1+c2+c3+28*U)/2;
  chip('depth',dp+'m',cx3,cy2,'#9ad0ff',sz);cx3+=c1+14*U;
  chip('skull',String(kills),cx3,cy2,'#ff8a8a',sz);cx3+=c2+14*U;
  chip('coin',String(coins),cx3,cy2,'#ffd54a',sz);
  if(P.deadT>1.2){
    const bh=Math.round(46*U);
    if(land){
      const bw=Math.min(W*.3,210*U),gp=10*U,x=W/2-(bw*3+gp*2)/2,y=Math.min(cy2+26*U,H-bh-12*U-SA.b);
      ibtn(x,y,bw,bh,'#3a8a4a','heart','부활 -25%',14*U,'resp',0);
      ibtn(x+bw+gp,y,bw,bh,'#8a5a2a','talk','친구에게 자랑',14*U,'share',0);
      ibtn(x+(bw+gp)*2,y,bw,bh,'#44445a','back','타이틀',14*U,'title',0);
    }else{
      const bw=Math.min(W*.8,280*U),x=W/2-bw/2;let y=cy2+30*U;
      ibtn(x,y,bw,bh,'#3a8a4a','heart','부활  -25%',15*U,'resp',0);y+=bh+10*U;
      ibtn(x,y,bw,bh,'#8a5a2a','talk','친구에게 자랑',15*U,'share',0);y+=bh+10*U;
      ibtn(x,y,bw,bh,'#44445a','back','타이틀',15*U,'title',0);
    }
  }
}
function doResize(){resize();fs=0;ff=null;if(state==='play')clampCam()}
