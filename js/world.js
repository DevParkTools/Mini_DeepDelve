'use strict';
function genWorld(sd){
  const r=mulberry(sd);
  tiles.fill(0);seen.fill(0);
  const hs=new Int16Array(WW);
  const o1=r()*400,o2=r()*400,o3=r()*6.28;
  for(let x=0;x<WW;x++){const am=biomeAt(x)===2?.45:1;hs[x]=clamp(Math.round(SURF+(vnoise(x*.022,o1,sd)-.5)*20*am+(vnoise(x*.08,o2,sd)-.5)*5*am+Math.sin(x*.04+o3)*2*am),24,60)}
  const cx=WW>>1;
  for(let x=cx-6;x<=cx+6;x++)hs[x]=hs[cx];
  const ponds=[];
  for(let k=0;k<8;k++){
    const px=(25+r()*(WW-50))|0;if(Math.abs(px-cx)<22)continue;
    const base=hs[px];ponds.push([px,base]);
    for(let dx=-7;dx<=7;dx++){const xx=px+dx;if(xx<2||xx>=WW-2)continue;hs[xx]=Math.max(hs[xx],base+Math.round(3*(1-dx*dx/49)))}
  }
  for(let x=0;x<WW;x++){
    const h=hs[x],b=biomeAt(x),dd=4+(r()*3|0),ds=11+(r()*4|0);
    for(let y=h;y<WH;y++){
      let t;
      if(b===2)t=y<h+ds?T.SAND:T.STONE;
      else if(b===1)t=y<h+3?T.SNOW:(y<h+3+dd?T.DIRT:T.STONE);
      else t=y===h?T.GRASS:(y<h+dd?T.DIRT:T.STONE);
      tiles[y*WW+x]=t;
    }
  }
  for(const[px,base]of ponds)for(let dx=-7;dx<=7;dx++){const xx=px+dx;if(xx<2||xx>=WW-2)continue;for(let y=base;y<hs[xx];y++)if(tiles[y*WW+xx]===0)tiles[y*WW+xx]=T.WATER}
  for(let x=0;x<WW;x++){tiles[(WH-1)*WW+x]=T.BEDROCK;tiles[(WH-2)*WW+x]=T.BEDROCK;if(r()<.5)tiles[(WH-3)*WW+x]=T.BEDROCK}
  const blob=(bx,by,n,t,from)=>{let x=bx,y=by;for(let i=0;i<n;i++){if(x>1&&x<WW-2&&y>1&&y<WH-3&&(from===undefined||tiles[y*WW+x]===from))tiles[y*WW+x]=t;x+=(r()*3|0)-1;y+=(r()*3|0)-1}};
  const carve=(c0,c1,r2)=>{const R=Math.ceil(Math.sqrt(r2));for(let dy=-R;dy<=R;dy++)for(let dx=-R;dx<=R;dx++){if(dx*dx+dy*dy>r2)continue;const x=c0+dx,y=c1+dy;if(x>1&&x<WW-2&&y>1&&y<WH-3)tiles[y*WW+x]=0}};
  for(let i=0;i<150;i++)blob(2+(r()*(WW-4)|0),SURF+8+(r()*(WH-SURF-14)|0),28,T.DIRT,T.STONE);
  for(let i=0;i<80;i++)blob(2+(r()*(WW-4)|0),SURF+2+(r()*12|0),14,T.STONE,T.DIRT);
  for(let i=0;i<60;i++)blob((6+r()*95)|0,SURF+10+(r()*(WH-SURF-30)|0),26,T.ICE,T.STONE);
  for(let i=0;i<50;i++)blob((385+r()*90)|0,SURF+10+(r()*(WH-SURF-30)|0),26,T.SAND,T.STONE);
  for(let x=2;x<WW-2;x++){const h=hs[x];for(let y=h+6;y<WH-4;y++){const dep=y-SURF,a=vnoise(x*.055,y*.085,sd+5),b=vnoise(x*.028,y*.045,sd+11);if(tiles[y*WW+x]!==T.WATER&&(Math.abs(a-.5)<.045+(dep>25?.012:0)||(dep>16&&b>.73)))tiles[y*WW+x]=0}}
  for(let k=0;k<12;k++){
    let x=10+(r()*(WW-20)|0);if(Math.abs(x-cx)<12)continue;
    let y=hs[x],dir=r()<.5?-1:1;const len=36+(r()*70|0);
    for(let i=0;i<len;i++){
      carve(x,y,3.6);y++;
      if(r()<.3)x+=(r()*3|0)-1;
      if(r()<.06){const hl=6+(r()*10|0);for(let j=0;j<hl;j++){x+=dir;carve(x,y,3.6);if(r()<.4)y+=(r()*3|0)-1}dir=-dir}
    }
  }
  const vein=(t,y0,y1,cnt,sz)=>{for(let i=0;i<cnt;i++)blob(2+(r()*(WW-4)|0),y0+(r()*(y1-y0)|0),sz*(.6+r()*.9)|0,t,T.STONE)};
  vein(T.COAL,SURF+5,WH-4,260,9);vein(T.COPPER,SURF+4,WH-4,240,8);vein(T.IRON,SURF+20,WH-4,170,8);vein(T.GOLD,SURF+48,WH-4,110,7);vein(T.CRYSTAL,SURF+78,WH-4,60,6);
  const pool=(t,d0,d1,cap,cnt)=>{
    for(let k=0;k<cnt;k++){
      const x0=(6+r()*(WW-12))|0,y0=(SURF+d0+r()*(d1-d0))|0;
      if(tiles[y0*WW+x0]!==0)continue;
      let yy=y0;while(yy<WH-4&&tiles[yy*WW+x0]===0)yy++;
      const sy=yy-1;if(sy<y0)continue;
      const vis=new Set(),st=[x0+sy*WW],cells=[];vis.add(st[0]);
      while(st.length&&cells.length<cap*3){
        const q=st.pop(),qx=q%WW;cells.push(q);
        for(const n of[q-1,q+1,q+WW,q-WW]){
          if(n<0||n>=tiles.length||vis.has(n))continue;
          const nx=n%WW,ny=(n/WW)|0;
          if(Math.abs(nx-qx)>1||nx<2||nx>=WW-2||ny<sy||ny>=WH-3||tiles[n]!==0)continue;
          vis.add(n);st.push(n);
        }
      }
      cells.sort((a,b)=>b-a);
      for(let i=0;i<Math.min(cap,cells.length);i++)tiles[cells[i]]=t;
    }
  };
  pool(T.WATER,20,70,60,40);
  pool(T.LAVA,78,118,90,50);
  for(let k=0;k<12;k++){
    const w=9,h=5,x0=(10+r()*(WW-30))|0,y0=(SURF+24+r()*(WH-SURF-50))|0;
    let s=0;for(let j=0;j<h+2;j++)for(let i=0;i<w+2;i++)if(tiles[(y0+j)*WW+x0+i]===T.STONE)s++;
    if(s<(w+2)*(h+2)*.6)continue;
    for(let j=0;j<h+2;j++)for(let i=0;i<w+2;i++)tiles[(y0+j)*WW+x0+i]=(j===0||j===h+1||i===0||i===w+1)?T.PLANK:0;
    tiles[(y0+h)*WW+x0+4]=T.CHEST;tiles[(y0+2)*WW+x0+1]=T.TORCH;tiles[(y0+2)*WW+x0+w]=T.TORCH;
  }
  const floorSpot=(d0,d1)=>{for(let k=0;k<80;k++){const x=(4+r()*(WW-8))|0,y=(SURF+d0+r()*(d1-d0))|0;if(y+1<WH&&tiles[y*WW+x]===0&&SOL[tiles[(y+1)*WW+x]]&&tiles[(y-1)*WW+x]===0)return[x,y]}return null};
  for(let k=0;k<55;k++){const s=floorSpot(12,WH-SURF-8);if(s)tiles[s[1]*WW+s[0]]=T.CHEST}
  for(let k=0;k<18;k++){const s=floorSpot(32,WH-SURF-8);if(s)tiles[s[1]*WW+s[0]]=T.HEART}
  for(let k=0;k<320;k++){const s=floorSpot(14,WH-SURF-8);if(s)tiles[s[1]*WW+s[0]]=T.SHROOM}
  let last=-9;
  for(let x=4;x<WW-4;x++){
    if(x-last<4||r()>.17)continue;
    const h=hs[x],b=biomeAt(x),g=tiles[h*WW+x];
    if(tiles[(h-1)*WW+x]!==0)continue;
    if(b===0&&g===T.GRASS){
      const n=4+(r()*4|0);
      for(let i=1;i<=n;i++)tiles[(h-i)*WW+x]=T.TRUNK;
      for(let dy=-3;dy<=1;dy++)for(let dx=-3;dx<=3;dx++){
        if(dx*dx/9+(dy+1)*(dy+1)/6.5<1){const lx2=x+dx,ly=h-n+dy;if(lx2>0&&lx2<WW-1&&ly>0&&tiles[ly*WW+lx2]===0)tiles[ly*WW+lx2]=T.LEAVES}
      }
    }else if(b===1&&g===T.SNOW){
      const n=6+(r()*4|0);
      for(let i=1;i<=n;i++)tiles[(h-i)*WW+x]=T.TRUNK;
      for(let dy=0;dy<7;dy++){const hw=Math.min(3,(dy+1)>>1);for(let dx=-hw;dx<=hw;dx++){const ly=h-n-1+dy;if(ly>0&&tiles[ly*WW+x+dx]===0)tiles[ly*WW+x+dx]=T.SNOWLEAF}}
    }else if(b===2&&g===T.SAND&&r()<.5){
      const n=2+(r()*3|0);
      for(let i=1;i<=n;i++)tiles[(h-i)*WW+x]=T.CACTUS;
    }else continue;
    last=x;
  }
  for(let x=3;x<WW-3;x++){
    const h=hs[x];
    if(tiles[h*WW+x]!==T.GRASS||tiles[(h-1)*WW+x]!==0)continue;
    const q=r();
    if(q<.1)tiles[(h-1)*WW+x]=T.FLOWER;else if(q<.4)tiles[(h-1)*WW+x]=T.TALLGRASS;
  }
  for(let dx=-3;dx<=3;dx++){
    const x=cx+dx,h=hs[cx];
    for(let d=0;d<5;d++){const t=tiles[(h+d)*WW+x];if(!SOL[t]||t===T.WATER||t===T.LAVA)tiles[(h+d)*WW+x]=d===0?T.GRASS:T.DIRT}
    for(let d=1;d<=3;d++){const t=tiles[(h-d)*WW+x];if(t!==0&&t!==T.FLOWER&&t!==T.TALLGRASS)tiles[(h-d)*WW+x]=0}
  }
  {const bx=cx+5,by=hs[bx]-1;if(by>1&&(tiles[by*WW+bx]===0||tiles[by*WW+bx]===T.FLOWER||tiles[by*WW+bx]===T.TALLGRASS)&&tiles[(by+1)*WW+bx]===T.GRASS)tiles[by*WW+bx]=T.CHEST}
  recomputeTop();
  return{x:cx+.16,y:hs[cx]-1.76};
}
function overlapSolid(x,y,w,h){
  const x0=Math.floor(x),x1=Math.floor(x+w-1e-6),y0=Math.floor(y),y1=Math.floor(y+h-1e-6);
  for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++)if(isSolid(i,j))return true;
  return false;
}
function breakTile(x,y,quiet){
  const t=tiles[y*WW+x];
  if(t===T.TRUNK||t===T.CACTUS){
    let yy=y;
    while(yy>0&&tiles[yy*WW+x]===t){setT(x,yy,0);if(TD[t].d)gain(TD[t].d,1);yy--}
    if(t===T.TRUNK)for(let j=yy-4;j<=yy+3;j++)for(let i=x-3;i<=x+3;i++){if(i>0&&i<WW-1&&j>0){const q=tiles[j*WW+i];if(q===T.LEAVES||q===T.SNOWLEAF)setT(i,j,0)}}
  }else{
    setT(x,y,0);
    if(t===T.BEACON)beacons=beacons.filter(b=>!(b.x===x&&b.y===y));
    if(t===T.HEART){P.max=Math.min(240,P.max+20);P.hp=Math.min(P.max,P.hp+40);stats.heart++;sfx('potion');toast('최대 체력 +20','heart');checkQuests()}
    else if(TD[t].d)gain(TD[t].d,1);
  }
  spark(x+.5,y+.5,TD[t].c,10);
  if(!quiet){
    sfx('break');vib(6);addXp(1+((TD[t].h|0)));
    const nw=performance.now()/1000;combo=nw-comboT<1.4?combo+1:1;comboT=nw;
    if(combo%10===0){const cb=combo/2;giveCoins(cb);pop(P.x+P.w/2,P.y-1.6,combo+'연속 삽질!','#ff9a3a',1);vib(25)}
    else if(Math.random()<.06){giveCoins(2);pop(x+.5,y-.6,'급소!','#ffd54a',1)}
  }
  for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){
    const nx=x+dx,ny=y+dy;
    if(getT(nx,ny)===T.TORCH&&!(SOL[getT(nx-1,ny)]||SOL[getT(nx+1,ny)]||SOL[getT(nx,ny+1)]||SOL[getT(nx,ny-1)])){setT(nx,ny,0);gain(I.torch,1)}
  }
}
