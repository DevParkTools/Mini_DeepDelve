'use strict';
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hash2(x,y,s){let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,1442695041)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function vnoise(x,y,s){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);return lerp(lerp(hash2(xi,yi,s),hash2(xi+1,yi,s),u),lerp(hash2(xi,yi+1,s),hash2(xi+1,yi+1,s),u),v)}
function reg(k,o){o.key=k;IT.push(o);I[k]=IT.length-1}
function rc(o,n,st,ing){RC.push({o:I[o],c:n,st,i:ing.map(a=>[I[a[0]],a[1]])})}
function grain(c,t,v){
  const o=document.createElement('canvas');o.width=32;o.height=32;
  const g=o.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(c,0,0,32,32);
  const d=g.getImageData(0,0,32,32),a=d.data;
  for(let y=0;y<32;y++)for(let x=0;x<32;x++){
    const k=(y*32+x)*4;if(a[k+3]===0)continue;
    const n=(hash2(x+v*37,y+t*91,5)-.5)*16;
    a[k]=clamp(a[k]+n,0,255);a[k+1]=clamp(a[k+1]+n,0,255);a[k+2]=clamp(a[k+2]+n,0,255);
  }
  g.putImageData(d,0,0);return o;
}
function recomputeTop(){for(let x=0;x<WW;x++){let y=0;while(y<WH&&!OPQ[tiles[y*WW+x]])y++;colTop[x]=y}}
function setT(x,y,v){
  tiles[y*WW+x]=v;
  if(OPQ[v]){if(y<colTop[x])colTop[x]=y}
  else if(y===colTop[x]){let yy=y+1;while(yy<WH&&!OPQ[tiles[yy*WW+x]])yy++;colTop[x]=yy}
}
function encArr(a){
  const out=[];let v=a[0],c=0;
  for(let i=0;i<a.length;i++){if(a[i]===v&&c<255)c++;else{out.push(v,c);v=a[i];c=1}}
  out.push(v,c);
  let s='';for(let i=0;i<out.length;i+=8192)s+=String.fromCharCode.apply(null,out.slice(i,i+8192));
  return btoa(s);
}
function decArr(b,a){const s=atob(b);let k=0;for(let i=0;i+1<s.length;i+=2){const c=s.charCodeAt(i+1);a.fill(s.charCodeAt(i),k,k+c);k+=c}}
function noise(t,d,v,dest,f,q){
  const c=AU.ctx,s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();
  s.buffer=AU.nb;fl.type='bandpass';fl.frequency.value=f;fl.Q.value=q||1;
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  s.connect(fl);fl.connect(g);g.connect(dest);s.start(t,Math.random()*.5);s.stop(t+d+.03);
}
function banner(s,sub,c){banS=s;banSub=sub||'';banC=c||'#ffd54a';banEnd=performance.now()/1000+2.6}
function setTier(){
  if(!eq[0]||!eq[1]||!eq[2])return 0;
  const t=IT[eq[0]].tier;
  return IT[eq[1]].tier===t&&IT[eq[2]].tier===t?SETN.indexOf(t)+1:0;
}
function pop(x,y,s,c,z){if(!CFG.dmg&&/^[-+]?\d+$/.test(s))return;pops.push({x,y,s,c,t:z?1.1:.9,z:z?1:0})}
function spark(x,y,c,n){n=n||8;if(!CFG.fx)n=Math.ceil(n/3);for(let i=0;i<n&&parts.length<320;i++)parts.push({x,y,vx:rr(-3,3),vy:rr(-5,-1),l:rr(.3,.7),c})}
function addItem(id,n){
  for(const s of bag)if(s&&s.id===id&&s.n<999){const a=Math.min(n,999-s.n);s.n+=a;n-=a;if(n<=0)return true}
  for(let i=0;i<32;i++)if(!bag[i]){bag[i]={id,n};return true}
  return false;
}
function count(id){let c=0;for(const s of bag)if(s&&s.id===id)c+=s.n;return c}
function take(id,n){for(let i=0;i<32&&n>0;i++){const s=bag[i];if(s&&s.id===id){const a=Math.min(n,s.n);s.n-=a;n-=a;if(s.n<=0)bag[i]=null}}}
function gain(id,n){
  addItem(id,n);
  const k=IT[id].key;
  if(k==='wood')stats.wood+=n;
  else if(k==='copper_ore'||k==='iron_ore'||k==='gold_ore'||k==='crystal_ore'||k==='coal'||k==='star_shard')stats.ore+=n;
  if(k==='star_shard')stats.stars+=n;
  if(pk.id===id&&gt-pk.t<1.5)pk.n+=n;else pk={id,n,t:gt};
  pk.t=gt;
}
function addXp(n){
  xp+=n;const r=rankOf(xp);
  if(r>rankI){
    rankI=r;sfx('quest');vib([40,40,80]);shake=Math.max(shake,.3);hitStop=Math.max(hitStop,.08);
    giveCoins(20*r);P.hp=Math.min(P.max,P.hp+30);
    banner('승진! '+RANKS[r][0]+' 달성',pick(RANKQ)+' · 코인 +'+20*r,'#ffd54a');
    const cc=['#ff6a8a','#ffd54a','#6ad0ff','#9af0a0','#ff9a3a'];for(let k=0;k<5;k++)spark(P.x+P.w/2,P.y,cc[k],8);
  }
}
function giveCoins(n){coins+=n;stats.coins+=n;sfx('coin');pop(P.x,P.y-1,'+'+n+'코인','#ffd54a')}
function craft(i){
  const r=RC[i];
  if(!r||!canCraft(r)){sfx('no');if(r&&r.st&&!(r.st==='wb'?near.wb:near.fu))toast((r.st==='wb'?'작업대':'화로')+' 근처에서 제작할 수 있다');return}
  for(const[id,n]of r.i)take(id,n);
  if(!addItem(r.o,r.c)){for(const[id,n]of r.i)addItem(id,n);toast('가방이 가득 찼다','bag');return}
  stats.crafts++;sfx('craft');toast(IT[r.o].n,'check');checkQuests();
}
function buy(i){
  const s=SHOP[i];if(!s)return;
  if(coins<s[2]){sfx('no');toast('구경은 무료입니다','coin');return}
  if(!addItem(I[s[0]],s[1])){toast('가방이 가득 찼습니다. 돌부터 버리세요');return}
  coins-=s[2];sfx('coin');toast(IT[I[s[0]]].n,'coin');
}
function checkQuests(){
  QS.forEach((q,i)=>{
    if(!qdone[i]&&stats[q.k]>=q.g){qdone[i]=true;q.rw();sfx('quest');vib([30,30,60]);addXp(30);banner('처리 완료',q.n+' · 보상 '+q.t,'#9af0a0')}
  });
}
function resetPlayer(sp){P.sq=0;P.say='';P.sayT=0;P.cause='';P.hk=null;P.x=sp.x;P.y=sp.y;P.vx=0;P.vy=0;P.hp=P.max;P.dead=false;P.iv=0;P.swT=0;P.swCD=0;P.face=1;P.land=0;P.inW=false}
function resetAll(){
  bag.fill(null);eq.fill(0);
  for(const k in stats)stats[k]=0;
  qdone=QS.map(()=>false);xp=0;rankI=0;combo=0;beacons=[];coins=0;P.max=100;P.bf.speed=0;P.bf.vision=0;
  npc.on=false;mons.length=0;parts.length=0;pops.length=0;projs.length=0;bolts.length=0;fstars.length=0;
  sel=0;invOpen=false;setOpen=false;invTab=0;craftScroll=0;kills=0;ptime=0;rainA=0;rain=0;P.hk=null;spawnT=4;starT=10;lastTx=-1;lastTy=-1;
  useDown=false;rightDown=false;jumpBtn=false;atkBtn=false;jx=0;jy=0;joyId=-1;
}
function newGame(sl){
  slot=sl|0;
  seed=(Math.random()*1e9)|0;
  spawn=genWorld(seed);
  resetAll();
  resetPlayer(spawn);npc.home=spawn.x;P.rs=null;
  addItem(I.pick0,1);addItem(I.sw0,1);addItem(I.torch,10);
  gt=CYC*.06;state='play';snapCam();fadeA=1;lastDay=-1;hpTrail=P.hp;
  toast('법인카드를 화단에 묻었다. 어디였더라?','pick');tutEnd=CFG.tut?performance.now()/1000+16:0;
}
function sortBag(){
  const all=[];
  for(let i=0;i<32;i++)if(bag[i]){const s=bag[i];const f=all.find(q=>q.id===s.id);if(f)f.n+=s.n;else all.push({id:s.id,n:s.n})}
  const ord='ptswabqhutrmg';
  all.sort((a,b)=>{const ka=ord.indexOf(IT[a.id].k),kb=ord.indexOf(IT[b.id].k);return ka-kb||a.id-b.id});
  bag.fill(null);
  let i=0;for(const s of all){bag[i++]=s}
  sfx('tick');
}
function moveBody(e,dt){
  e.hitX=false;e.land=0;
  let nx=e.x+e.vx*dt;
  if(overlapSolid(nx,e.y,e.w,e.h)){
    if(e.vx>0)nx=Math.floor(nx+e.w)-e.w-1e-4;else if(e.vx<0)nx=Math.floor(nx)+1+1e-4;
    e.vx=0;e.hitX=true;
  }
  e.x=nx;
  let ny=e.y+e.vy*dt;e.ground=false;
  if(overlapSolid(e.x,ny,e.w,e.h)){
    if(e.vy>0){ny=Math.floor(ny+e.h)-e.h-1e-4;e.ground=true;e.land=e.vy}
    else if(e.vy<0)ny=Math.floor(ny)+1+1e-4;
    e.vy=0;
  }
  e.y=ny;
}
function updatePlayer(dt){
  if(P.dead){P.deadT+=dt;return}
  P.bf.speed=Math.max(0,P.bf.speed-dt);P.bf.vision=Math.max(0,P.bf.vision-dt);
  const cxp=Math.floor(P.x+P.w/2);
  const bt=getT(cxp,Math.floor(P.y+P.h*.65)),ht=getT(cxp,Math.floor(P.y+.4));
  const inL=bt===T.LAVA||ht===T.LAVA,inW=inL||bt===T.WATER||ht===T.WATER;
  if(inW&&!P.inW){sfx('splash');spark(P.x+P.w/2,P.y+P.h,inL?'#ff8a30':'#9acbff',8)}
  P.inW=inW;
  let mx=0;
  if(keys.a||keys.arrowleft)mx-=1;
  if(keys.d||keys.arrowright)mx+=1;
  if(mx===0&&Math.abs(jx)>.22)mx=jx>0?1:-1;
  const wantJump=keys.w||keys.arrowup||keys[' ']||jumpBtn||jy<-.6;
  if(wantJump&&!jprev)jbuf=.13;else jbuf=Math.max(0,jbuf-dt);jprev=wantJump;
  const sbn=setTier(),target=mx*7*(P.bf.speed>0?1.35:1)*(1+.04*sbn)*(inW?.6:1),acc=(P.ground?(mx===0?120:80):45)*dt;
  P.vx=approach(P.vx,target,acc);
  if(mx!==0&&P.swT<=0)P.face=mx>0?1:-1;
  P.coy=P.ground?.1:P.coy-dt;
  if(inW){
    if(wantJump)P.vy=approach(P.vy,-6.5,55*dt);else P.vy=Math.min(P.vy+16*dt,5);
    if(inL){P.lavaT-=dt;if(P.lavaT<=0){P.lavaT=.4;hurtPlayer(14,0,true,'lava')}}
  }else{
    if((wantJump||jbuf>0)&&P.coy>0&&jbuf>0){P.vy=-14.2;P.coy=0;jbuf=0;P.sq=.3;sfx('jump');vib(8)}
    else if(!wantJump&&P.vy<-6&&P.hopT<=0)P.vy=-6;
    P.vy=Math.min(P.vy+40*dt,34);
  }
  if(P.hk){
    const hx2=P.hk.x-(P.x+P.w/2),hy2=P.hk.y-(P.y+P.h/2),dd=Math.hypot(hx2,hy2);P.hk.t+=dt;
    if(dd<1.6||P.hk.t>1.5||(wantJump&&P.hk.t>.3)){if(dd<1.6){P.vx*=.3;P.vy=Math.min(P.vy,0)*.3}P.hk=null;useCD=Math.max(useCD,.45)}
    else{P.vx=hx2/dd*22;P.vy=hy2/dd*22;P.coy=.1}
  }
  moveBody(P,dt);
  if(P.hitX&&mx!==0&&(P.ground||inW)&&!overlapSolid(P.x+mx*.3,P.y-1.05,P.w,P.h)){P.vy=inW?-8:-11;P.vx=mx*6;P.hopT=.35}
  if(!inW&&P.land>9){
    for(let k=0;k<5;k++)parts.push({x:P.x+P.w/2+rr(-.4,.4),y:P.y+P.h,vx:rr(-3,3),vy:rr(-2,-.5),l:rr(.25,.45),c:'#cdbb9a'});
    P.sq=-Math.min(.35,P.land/60);
    if(P.land>24){const d=Math.round((P.land-24)*3.5);pop(P.x+P.w/2,P.y-.6,'정통으로!','#ffd54a',1);shake=.35;P.say='정통으로!';P.sayT=1.3;if(d>0)hurtPlayer(d,0,true,'fall')}
  }
  P.sq-=P.sq*Math.min(1,12*dt);
  if(P.ground&&Math.abs(P.vx)>5&&Math.random()<.18)parts.push({x:P.x+P.w/2,y:P.y+P.h,vx:-P.face*rr(.5,2),vy:rr(-2,-.5),l:.3,c:'#b8a888'});
  let cact=false;
  for(let j=Math.floor(P.y);j<=Math.floor(P.y+P.h-.01)&&!cact;j++)for(let i=Math.floor(P.x);i<=Math.floor(P.x+P.w);i++)if(getT(i,j)===T.CACTUS){cact=true;break}
  if(cact)hurtPlayer(10,P.x+P.w/2+(Math.random()<.5?-1:1),false,'cactus');
  P.hopT=Math.max(0,P.hopT-dt);
  P.anim+=Math.abs(P.vx)*dt*1.6;
  P.iv=Math.max(0,P.iv-dt);
  P.regen+=dt;
  if(P.regen>(sbn>=4?1.5:3)&&P.hp<P.max)P.hp=Math.min(P.max,P.hp+dt*(sbn>=4?6:3));
}
function nearestMon(r){
  let b=null,bd=r;const cx=P.x+P.w/2,cy=P.y+P.h/2;
  for(const m of mons){if(m.dead)continue;const d=Math.hypot(m.x+m.w/2-cx,m.y+m.h/2-cy);if(d<bd){bd=d;b=m}}
  return b;
}
function tryPlace(tx,ty,slot){
  if(tx<1||tx>=WW-1||ty<1||ty>=WH-2)return;
  const cur=tiles[ty*WW+tx];
  if(cur!==0&&cur!==T.WATER&&cur!==T.LAVA)return;
  if(Math.hypot(tx+.5-(P.x+P.w/2),ty+.5-(P.y+P.h/2))>REACH)return;
  const tt=IT[slot.id].t;
  if(!(getT(tx-1,ty)||getT(tx+1,ty)||getT(tx,ty-1)||getT(tx,ty+1)))return;
  if(tt===T.TORCH){if(!(SOL[getT(tx-1,ty)]||SOL[getT(tx+1,ty)]||SOL[getT(tx,ty+1)]||SOL[getT(tx,ty-1)]))return}
  else if(tt===T.WORKBENCH||tt===T.FURNACE||tt===T.BEACON){if(!SOL[getT(tx,ty+1)])return}
  else if(SOL[tt]&&P.x<tx+1&&P.x+P.w>tx&&P.y<ty+1&&P.y+P.h>ty)return;
  setT(tx,ty,tt);slot.n--;if(slot.n<=0)bag[sel]=null;sfx('place');
  if(tt===T.BEACON){beacons.push({x:tx,y:ty});stats.beacons++;toast('비콘 설치! 눌러서 이동','beacon');checkQuests()}
}
function drink(){
  if(P.hp>=P.max){toast('체력이 가득 차 있다','heart');return}
  take(I.potion_heal,1);P.hp=Math.min(P.max,P.hp+80);pop(P.x,P.y-.4,'+80','#7dff9a');sfx('potion');
}
function quaff(it,slot){
  P.bf[it.buff]=it.dur;slot.n--;if(slot.n<=0)bag[sel]=null;sfx('potion');toast(it.n+' 효과 '+it.dur+'초');
}
function equip(i){
  const s=bag[i];if(!s)return;
  const it=IT[s.id],idx=it.k==='a'?it.slot:3,old=eq[idx];
  eq[idx]=s.id;s.n--;if(s.n<=0)bag[i]=null;
  if(old)addItem(old,1);
  if(it.k==='r'){stats.runes=1;checkQuests()}
  sfx('craft');toast('장착: '+it.n);
}
function unequip(idx){if(eq[idx]){if(addItem(eq[idx],1)){eq[idx]=0;sfx('tick')}else toast('가방이 가득 찼다')}}
function summon(){
  if(mons.some(m=>m.type==='boss')){toast('이미 깨어 있다','skull');return}
  take(I.charm,1);
  mons.push(mkMon('boss',P.x-1,Math.max(2,P.y-10),0));
  sfx('boss');banner('감사팀이 도착했습니다!','잠깐 영수증 좀 봅시다','#ff6a8a');
}
function scanNear(){
  near.wb=false;near.fu=false;nearI=null;
  const cx=P.x+P.w/2,cy=P.y+P.h/2,px=Math.floor(cx),py=Math.floor(cy);
  let bd=99;
  for(let j=py-4;j<=py+4;j++)for(let i=px-4;i<=px+4;i++){
    const t=getT(i,j);
    if(t===T.WORKBENCH)near.wb=true;
    else if(t===T.FURNACE)near.fu=true;
    else if(t===T.CHEST||t===T.BEACON){const d=Math.hypot(i+.5-cx,j+.5-cy);if(d<3.4&&d<bd){bd=d;nearI={k:t===T.CHEST?'chest':'beacon',x:i,y:j}}}
  }
  if(npc.on&&Math.hypot(npc.x+npc.w/2-cx,npc.y+npc.h/2-cy)<3.6)nearI={k:'npc'};
}
function useBeacon(bx,by){
  if(tpCD>0){toast('비콘 재사용 대기','beacon');return}
  const list=[{x:spawn.x,y:spawn.y}].concat(beacons.map(b=>({x:b.x+.16,y:b.y-.75})));
  const idx=beacons.findIndex(b=>b.x===bx&&b.y===by)+1,ni=(idx+1)%list.length,tg=list[ni];
  spark(P.x+P.w/2,P.y+P.h/2,'#7af0ff',14);
  P.x=tg.x;P.y=tg.y;P.vx=0;P.vy=0;
  let g=0;while(overlapSolid(P.x,P.y,P.w,P.h)&&g++<12)P.y-=1;
  tpCD=3;stats.tp++;sfx('tp');snapCam();if(ni>0)P.rs={x:tg.x,y:tg.y};else P.rs=null;
  spark(P.x+P.w/2,P.y+P.h/2,'#7af0ff',14);
  toast(ni===0?'시작 지점':'비콘 '+ni,'beacon');
}
function interact(){
  if(!nearI||P.dead||state!=='play')return;
  if(nearI.k==='npc'){invOpen=true;invTab=2;useDown=false;sfx('tick')}
  else if(nearI.k==='chest')openChest(nearI.x,nearI.y);
  else useBeacon(nearI.x,nearI.y);
}
function updateUse(dt){
  P.mining=false;
  P.swCD=Math.max(0,P.swCD-dt);useCD=Math.max(0,useCD-dt);
  if(P.swT>0){P.swT-=dt;swingHit()}
  if(P.dead)return;
  if(rightDown||atkBtn||keys.f)quickAttack();
  const slot=bag[sel];
  if(!useDown||!slot){mine.p=0;return}
  const it=IT[slot.id];
  const wx=(useX+cam.x)/TS,wy=(useY+cam.y)/TS;let tx=Math.floor(wx),ty=Math.floor(wy);
  const pcx=P.x+P.w/2,pcy=P.y+P.h/2;
  if(it.k==='p'){
    let ok=tx>=0&&tx<WW&&ty>=0&&ty<WH&&Math.hypot(tx+.5-pcx,ty+.5-pcy)<=REACH;
    let t=ok?tiles[ty*WW+tx]:0;
    if((!t||t===T.WATER||t===T.LAVA)&&touchMode){
      let dx=wx-pcx,dy=wy-pcy;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
      for(let q=.6;q<=REACH;q+=.25){
        const qx=Math.floor(pcx+dx*q),qy=Math.floor(pcy+dy*q),qt=getT(qx,qy);
        if(qt&&qt!==T.WATER&&qt!==T.LAVA){tx=qx;ty=qy;t=qt;ok=true;break}
      }
    }
    if(!t||t===T.WATER||t===T.LAVA){mine.p=0;return}
    if(TD[t].h>it.pw){mine.p=0;if(useCD<=0){toast(t===T.BEDROCK?'이 삽으로는 안 들어간다':'더 단단한 삽이 필요하다');useCD=1.2;sfx('no')}return}
    if(mine.x!==tx||mine.y!==ty){mine.x=tx;mine.y=ty;mine.p=0}
    mine.p+=dt*it.sp/TD[t].tm;
    P.mining=true;
    if(P.swT<=0)P.face=wx<pcx?-1:1;
    mine.st-=dt;
    if(mine.st<=0){mine.st=.16;sfx('dig');spark(tx+.5,ty+.5,TD[t].c,2)}
    if(mine.p>=1){mine.p=0;breakTile(tx,ty)}
  }else if(it.k==='b'){
    if(useCD<=0){tryPlace(tx,ty,slot);useCD=.12}
  }else if(it.k==='s'){
    if(P.swCD<=0)startSwing(slot.id,wx<pcx?-1:1);
  }else if(it.k==='w'){
    fireBow(slot.id,wx,wy);
  }else if(it.k==='t'){
    if(useCD<=0)throwBomb(wx,wy);
  }else if(it.k==='h'){
    if(useCD<=0){useCD=.8;drink()}
  }else if(it.k==='q'){
    if(useCD<=0){useCD=.8;quaff(it,slot)}
  }else if(it.k==='a'||it.k==='r'){
    if(useCD<=0){useCD=.5;equip(sel)}
  }else if(it.k==='g'){
    if(!P.hk&&useCD<=0)castHook(wx,wy);
  }else if(it.k==='u'){
    if(useCD<=0){useCD=1;summon()}
  }
}
function updateMons(dt){
  const pcx=P.x+P.w/2,pcy=P.y+P.h/2,dl=daylight();
  for(let i=mons.length-1;i>=0;i--){
    const m=mons[i];
    if(m.dead){mons.splice(i,1);continue}
    m.fl=Math.max(0,m.fl-dt);m.age+=dt;
    const mcx=m.x+m.w/2,mcy=m.y+m.h/2,dx=pcx-mcx,dy=pcy-mcy;
    if(m.burn>0){
      m.burn-=dt;m.bt-=dt;
      if(m.bt<=0){m.bt=.5;m.hp-=4;pop(mcx-.2,m.y-.3,'4','#ff9a40');spark(mcx,mcy,'#ff9a40',3);if(m.hp<=0){killMon(m);continue}}
    }
    if(m.slow>0)m.slow-=dt;
    const sp=m.spd*(m.slow>0?.5:1);
    if(m.type==='boss'){bossAI(m,dt)}
    else{
      if(Math.abs(dx)>70||Math.abs(dy)>60){mons.splice(i,1);continue}
      if(m.type==='zombie'&&dl>.7&&m.y<colTop[clamp(Math.floor(m.x),0,WW-1)]+3){m.hp-=10*dt;if(Math.random()<.2)spark(mcx,m.y,'#ffa040',1);if(m.hp<=0){m.dead=true;continue}}
      if(m.stun>0)m.stun-=dt;
      if(m.type==='zombie'||m.type==='skel'){
        if(m.stun<=0){
          const d=dx>0?1:-1;
          if(Math.abs(dx)>.4)m.vx=approach(m.vx,d*sp,30*dt);
          m.face=d;
          if(m.hitX&&m.ground)m.vy=-13.5;
          if(m.type==='skel'){
            m.shot-=dt;
            if(m.shot<=0&&Math.abs(dx)<11&&Math.abs(dy)<6){
              m.shot=rr(2,3.2);
              const tt=clamp(Math.abs(dx)/10,.5,1.2);
              shoot('bone',mcx,m.y+.4,dx/tt,dy/tt-.5*26*tt,12,'e',3);
            }
          }
        }
        m.vy=Math.min(m.vy+40*dt,30);moveBody(m,dt);
      }else if(m.type==='slime'){
        if(m.ground&&m.stun<=0){
          m.vx=0;m.jt-=dt;
          if(m.jt<=0){const d=dx>0?1:-1;m.face=d;m.vy=-10.5-Math.random()*2;m.vx=d*sp*(1+Math.random()*.4);m.jt=.8+Math.random()*1.2}
        }
        m.vy=Math.min(m.vy+40*dt,30);moveBody(m,dt);
      }else{
        m.ph+=dt*3;
        const tx=pcx+Math.cos(m.ph*.7)*3,ty=pcy-1.5+Math.sin(m.ph)*1.5;
        if(m.stun<=0){
          m.vx=approach(m.vx,clamp((tx-mcx)*2,-sp,sp),20*dt);
          m.vy=approach(m.vy,clamp((ty-mcy)*2,-sp,sp),20*dt);
        }
        m.face=m.vx>=0?1:-1;moveBody(m,dt);
      }
    }
    if(!P.dead&&P.x<m.x+m.w&&P.x+P.w>m.x&&P.y<m.y+m.h&&P.y+P.h>m.y)hurtPlayer(m.dmg,mcx,false,m.type);
  }
}
function updateProjs(dt){
  for(let i=projs.length-1;i>=0;i--){
    const p=projs[i];p.age+=dt;p.life-=dt;
    p.vy+=(p.kind==='arrow'?12:p.kind==='bomb'?32:p.kind==='bone'?26:0)*dt;
    if(p.kind==='bomb'){
      const nx=p.x+p.vx*dt,ny=p.y+p.vy*dt;
      if(isSolid(Math.floor(nx),Math.floor(p.y)))p.vx*=-.4;else p.x=nx;
      if(isSolid(Math.floor(p.x),Math.floor(ny))){p.vy*=-.35;p.vx*=.7}else p.y=ny;
      if(p.life<=0||hitAnyMon(p)){projs.splice(i,1);explode(p.x,p.y)}
      continue;
    }
    p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(p.life<=0||isSolid(Math.floor(p.x),Math.floor(p.y))||p.y>WH||p.x<0||p.x>WW||p.y<-20){
      if(p.kind==='arrow'||p.kind==='bone')spark(p.x,p.y,'#c8c8c8',3);
      projs.splice(i,1);continue;
    }
    if(p.from==='p'){
      const m=hitAnyMon(p);
      if(m){hitMon(m,p.dmg,p.vx>0?1:-1);projs.splice(i,1)}
    }else if(!P.dead&&p.x>P.x&&p.x<P.x+P.w&&p.y>P.y&&p.y<P.y+P.h){hurtPlayer(p.dmg,p.x,false,p.kind==='orb'?'boss':'skel');projs.splice(i,1)}
  }
  for(let i=bolts.length-1;i>=0;i--){bolts[i].t-=dt;if(bolts[i].t<=0)bolts.splice(i,1)}
}
function updateStars(dt){
  for(let i=fstars.length-1;i>=0;i--){
    const s=fstars[i];s.x+=s.vx*dt;s.y+=s.vy*dt;
    if(parts.length<300&&Math.random()<.7)parts.push({x:s.x,y:s.y,vx:rr(-1,1),vy:rr(-1,1),l:.5,c:'#fff3a0'});
    const cx=clamp(Math.floor(s.x),3,WW-4);
    if(s.y>=colTop[cx]-.5||s.y>=WH-5){
      fstars.splice(i,1);
      const gy=colTop[cx];
      for(let dx=-2;dx<=2;dx++)for(let dy=-1;dy<=2;dy++){
        if(dx*dx+dy*dy>5)continue;
        const x=cx+dx,y=gy+dy;
        if(x<2||x>=WW-2||y<2||y>=WH-3)continue;
        const t=tiles[y*WW+x];
        if(dy<0){if(t===0&&Math.random()<.5)setT(x,y,T.STARORE)}
        else if(SOL[t]&&t!==T.BEDROCK&&Math.random()<.75)setT(x,y,T.STARORE);
      }
      spark(cx,gy,'#fff3a0',20);sfx('explode');
      toast('별이 떨어졌다! '+(cx<P.x?'서쪽':'동쪽')+' '+Math.abs(Math.round(cx-P.x))+'칸');
    }
  }
}
function liquidStep(){
  const x0=clamp(Math.floor(P.x)-45,2,WW-3),x1=clamp(Math.floor(P.x)+45,2,WW-3),y0=clamp(Math.floor(P.y)-35,2,WH-5),y1=clamp(Math.floor(P.y)+35,2,WH-5);
  for(let y=y1;y>=y0;y--){
    const fw=Math.random()<.5;
    for(let xi=x0;xi<=x1;xi++){
      const x=fw?xi:x0+x1-xi,t=tiles[y*WW+x];
      if(t!==T.WATER&&t!==T.LAVA)continue;
      const o=t===T.WATER?T.LAVA:T.WATER;
      let conv=false;
      for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){
        if(tiles[(y+dy)*WW+x+dx]===o){
          if(t===T.LAVA)setT(x,y,T.OBSIDIAN);else setT(x+dx,y+dy,T.OBSIDIAN);
          conv=true;break;
        }
      }
      if(conv){if(Math.random()<.2)spark(x+.5,y+.5,'#cfcfe0',2);continue}
      if(tiles[(y+1)*WW+x]===0){setT(x,y+1,t);setT(x,y,0);continue}
      if(tiles[(y-1)*WW+x]===t){
        const d=Math.random()<.5?1:-1;
        if(tiles[y*WW+x+d]===0){setT(x+d,y,t);setT(x,y,0)}
        else if(tiles[y*WW+x-d]===0){setT(x-d,y,t);setT(x,y,0)}
      }
    }
  }
}
function chatter(dt){
  for(const m of mons){
    m.sayT=(m.sayT||0)-dt;if(m.sayT<=0)m.say='';
    m.sayCD=(m.sayCD===undefined?rr(1,4):m.sayCD)-dt;
    if(m.sayCD<=0){m.sayCD=rr(6,11);if(!m.dead&&Math.abs(m.x-P.x)<13&&Math.abs(m.y-P.y)<9){m.say=pick(MK[m.type].say);m.sayT=2.4}}
  }
  P.sayT-=dt;if(P.sayT<=0)P.say='';
  P.sayCD-=dt;
  if(P.sayCD<=0&&!P.dead){P.sayCD=rr(14,26);if(!P.say){P.say=P.hp<P.max*.3?'살려 주세요':pick(['카드 정지했나?','분실 신고할까','여기 아까 판 데 같은데','사장님만 모르면 돼']);P.sayT=2.2}}
}
function updateFx(dt){
  for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=20*dt;p.l-=dt;if(p.l<=0)parts.splice(i,1)}
  for(let i=pops.length-1;i>=0;i--){const p=pops[i];p.t-=dt;p.y-=1.4*dt;if(p.t<=0)pops.splice(i,1)}
}
function markSeen(){
  const px=Math.floor(P.x+P.w/2),py=Math.floor(P.y+P.h/2);
  if(px===lastTx&&py===lastTy)return;
  lastTx=px;lastTy=py;
  const R=P.bf.vision>0?14:10;
  for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){
    if(i*i+j*j>R*R)continue;
    const x=px+i,y=py+j;
    if(x>=0&&x<WW&&y>=0&&y<WH)seen[y*WW+x]=1;
  }
}
function update(dt){
  if(hitStop>0){hitStop-=dt;gt+=dt*.2;return}
  gt+=dt;
  const dn=dayNo();if(dn!==lastDay){if(lastDay>=0||ptime<3)banner((dn+1)+'일차',dn===0?'법카를 묻은 날 · 화단부터 판다':'수색 '+(dn+1)+'일째, 카드 미발견');lastDay=dn}ptime+=dt;toastT=Math.max(0,toastT-dt);tpCD=Math.max(0,tpCD-dt);bowCD=Math.max(0,bowCD-dt);shake=Math.max(0,shake-dt);
  scanNear();
  updatePlayer(dt);updateUse(dt);updateNpc(dt);updateMons(dt);chatter(dt);updateProjs(dt);spawnLogic(dt);updateStars(dt);
  if(isNight()&&!P.dead){starT-=dt;if(starT<=0){starT=rr(12,28);spawnStar()}}
  liqT-=dt;if(liqT<=0){liqT=.14;liquidStep()}
  updateFx(dt);markSeen();
  questT-=dt;if(questT<=0){questT=.5;stats.depth=Math.max(stats.depth,Math.round(P.y-SURF));checkQuests()}
  rainT-=dt;if(rainT<=0){rainT=rr(50,140);rain=CFG.rain&&Math.random()<.3?1:0}
  rainA=approach(rainA,CFG.rain?rain:0,dt*.25);
  const vn=voidNight();if(vn&&!vnLast){banner('회계 감사의 밤','몬스터 대거 등장 · 코인 보너스','#ff6a8a');sfx('boss')}vnLast=vn;
  camFollow(dt);
  saveT-=dt;if(saveT<=0){saveT=20;if(CFG.auto)save()}
}
function rg(x,y,w,h,a,i){const o=pool[rn]||(pool[rn]={});rn++;o.x=x;o.y=y;o.w=w;o.h=h;o.a=a;o.i=i;return o}
function bev(c){
  let r=BVC[c];if(r!==undefined)return r;
  if(c[0]!=='#'||c.length!==7){BVC[c]=null;return null}
  const n=parseInt(c.slice(1),16),R=n>>16,G=(n>>8)&255,B=n&255,f=(k,a)=>'rgb('+Math.min(255,Math.round(R*k+a))+','+Math.min(255,Math.round(G*k+a))+','+Math.min(255,Math.round(B*k+a))+')';
  r=BVC[c]={l:f(1.3,22),d:f(.6,0)};return r;
}
function box(x,y,w,h,bg,bd){
  ctx.fillStyle=bd||'#000';ctx.fillRect(x,y,w,h);
  const b=Math.max(2,Math.round(2*DPR));ctx.fillStyle=bg;ctx.fillRect(x+b,y+b,w-b*2,h-b*2);
  const v=bev(bg);
  if(v&&w>b*8&&h>b*8){
    const t=Math.max(1,Math.round(DPR*1.5));
    ctx.fillStyle=v.l;ctx.fillRect(x+b,y+b,w-b*2,t);ctx.fillRect(x+b,y+b,t,h-b*2);
    ctx.fillStyle=v.d;ctx.fillRect(x+b,y+h-b-t,w-b*2,t);ctx.fillRect(x+w-b-t,y+b,t,h-b*2);
  }
}
function ic(n,x,y,s,col){
  const k=n+col;let c=icC[k];
  if(!c){
    c=document.createElement('canvas');c.width=8;c.height=8;const g=c.getContext('2d');g.fillStyle=col;const m=ICB[n];
    for(let j=0;j<8;j++){const r=m[j];for(let i=0;i<8;i++)if(r.charCodeAt(i)===35)g.fillRect(i,j,1,1)}
    icC[k]=c;
  }
  ctx.imageSmoothingEnabled=false;
  ctx.drawImage(c,0,0,8,8,Math.round(x),Math.round(y),Math.round(s),Math.round(s));
}
function ics(n,x,y,s,col){const o=Math.max(1,s/8);ic(n,x+o,y+o,s,'#0a0a14');ic(n,x,y,s,col)}
function chip(n,s,x,y,col,sz){
  const is=Math.round(sz*1.15);ics(n,x,y-is/2,is,col);
  txt(s,x+is+3*U,y,sz,col,'left',true);
  return is+3*U+ctx.measureText(s).width;
}
function put(n,s,col){
  const sz=11*U,est=sz*1.15+3*U+s.length*sz*.62+10*U;
  if(chipX>chipX0&&chipX+est>chipX0+chipW){chipX=chipX0;chipY+=16*U}
  chipX+=chip(n,s,chipX,chipY,col,sz)+9*U;
}
function firstQ(){for(let i=0;i<QS.length;i++)if(!qdone[i])return i;return -1}
function HR(x,y,w,h,c){
  const dx=hx+(hf>0?x:11-x-w)*K,dy=hy+y*K;
  const sl=ATLOK?slabT(w,h,c):null;
  if(sl)ctx.drawImage(sl,dx,dy,w*K,h*K);else{ctx.fillStyle=c;ctx.fillRect(dx,dy,w*K,h*K)}
}
function human(ox,oy,face,anim,moving,air,c,arm){
  hx=ox;hy=oy;hf=face;const sm0=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  const l=moving?Math.round(Math.sin(anim*2.2)*2.6):0;
  const la=air?2:l,lb=air?-1:-l;
  HR(3+lb,19,3,9,c.pd);HR(3+lb,27,4,1,'#2a2020');
  HR(3+la,19,3,9,c.pants);HR(3+la,27,4,1,'#2a2020');
  if(!arm)HR(1-Math.round(l*.5),10,2,8,c.skin);
  HR(2,9,7,11,c.body);HR(2,18,7,1,'#3a2a1a');
  HR(2,0,7,8,c.skin);HR(2,0,7,3,c.hair);HR(2,3,1,3,c.hair);HR(6,4,1,2,'#222');
  if(c.hm){HR(1,0,9,4,c.hm);HR(1,4,2,2,c.hm);HR(8,2,1,1,c.hm2);HR(3,-1,5,1,c.hm);if(c.lamp)HR(4,1,3,2,'#fff6c0')}
  if(c.tie){HR(5,10,1,7,c.tie);HR(4,9,3,1,'#c8d0e0')}
  if(c.hat){HR(0,-2,11,2,c.hat);HR(2,-5,7,3,c.hat)}
  if(arm){HR(8,11,5,2,c.skin);HR(8,10,2,3,c.body)}
  else HR(8+Math.round(l*.3),10,2,8,c.body);
  ctx.imageSmoothingEnabled=sm0;
}
function bubble(sx,sy,s,sub,age){
  const sz=11*U;txtFont(sz,true);
  const tw=ctx.measureText(s).width,w=tw+16*U,h=(sub?32:22)*U,sc=Math.min(1,age*7);
  let x=clamp(sx-w/2,4*U,W-w-4*U);const y=sy-h-8*U;
  ctx.save();ctx.translate(sx,sy-4*U);ctx.scale(sc,sc);ctx.translate(-sx,-(sy-4*U));
  ctx.fillStyle='#0a0a14';ctx.fillRect(x-2*DPR,y-2*DPR,w+4*DPR,h+4*DPR);
  ctx.fillStyle='#fffdf0';ctx.fillRect(x,y,w,h);
  ctx.beginPath();ctx.moveTo(sx-5*U,y+h);ctx.lineTo(sx,y+h+7*U);ctx.lineTo(sx+5*U,y+h);ctx.closePath();ctx.fillStyle='#fffdf0';ctx.fill();
  ctx.textAlign='center';ctx.textBaseline='middle';
  if(sub){txtFont(8*U,false);ctx.fillStyle='#8a7a9a';ctx.fillText(sub,x+w/2,y+8*U);txtFont(sz,true)}
  ctx.fillStyle='#1a1020';ctx.fillText(s,x+w/2,y+h-11*U);
  ctx.restore();
}
function wrapLines(t,maxW,size){
  txtFont(size,0);
  const out=[];let cur='';
  for(const ch of t){
    const nx=cur+ch;
    if(ctx.measureText(nx).width>maxW&&cur){out.push(cur);cur=ch}else cur=nx;
  }
  if(cur)out.push(cur);
  return out;
}
function cfgVal(r){return r.fmt?'x'+CFG[r.k].toFixed(1):Math.round(CFG[r.k]*100)+'%'}
function cfgChange(i,d){
  const r=SETS[i];let j=r.o.indexOf(CFG[r.k]);if(j<0)j=0;
  j=(j+d+r.o.length)%r.o.length;CFG[r.k]=r.o[j];
  saveCfg();sfx('tick');
  if(r.k==='zoom'||r.k==='res'){doResize();if(state==='play')clampCam()}
}
function cfgToggle(i){
  const r=SETS[i];
  if(r.t==='m'){toggleMute();return}
  CFG[r.k]=CFG[r.k]?0:1;saveCfg();sfx('tick');
  if(r.k==='rain'&&!CFG.rain){rain=0}
}
function cfgSlider(i,x,x0,w){
  const r=SETS[i];let v=clamp((x-x0)/w,0,1)*(r.max-r.min)+r.min;v=Math.round(v*20)/20;
  CFG[r.k]=v;if(r.k==='bgm'||r.k==='sfx')applyAudio();
}
function hardHat(cx,by,w){
  const o=Math.max(2,3*DPR),r=w*.46,y0=by-w*.12;
  ctx.fillStyle='#120a22';ctx.beginPath();ctx.moveTo(cx-r-o,y0);ctx.arc(cx,y0,r+o,Math.PI,0);ctx.lineTo(cx+r+o,y0);ctx.closePath();ctx.fill();
  ctx.fillRect(cx-w*.58-o,y0-o,w*1.16+o*2,w*.12+o*2);
  ctx.fillStyle='#ffcf2e';ctx.beginPath();ctx.moveTo(cx-r,y0);ctx.arc(cx,y0,r,Math.PI,0);ctx.closePath();ctx.fill();
  ctx.fillStyle='#ffe680';ctx.fillRect(cx-w*.07,y0-r,w*.14,r);
  ctx.fillStyle='#e0a81c';ctx.fillRect(cx-w*.58,y0,w*1.16,w*.12);
  ctx.fillStyle='#fff6c0';ctx.fillRect(cx+w*.14,y0-r*.62,w*.16,w*.12);
}
function ribbon(cx,cy,sz,label){
  ctx.font='900 '+Math.round(sz)+'px '+TFONT;const tw=ctx.measureText(label).width,w=tw+sz*2.4,h=sz*1.7,x=cx-w/2,y=cy-h/2,n=sz*.5;
  ctx.fillStyle='#120a22';ctx.fillRect(x-n-2*DPR,y-2*DPR,w+n*2+4*DPR,h+4*DPR);
  ctx.fillStyle='#6a2aa8';ctx.beginPath();ctx.moveTo(x-n,y+h*.12);ctx.lineTo(x+n,y+h*.12);ctx.lineTo(x+n,y+h);ctx.lineTo(x-n,y+h);ctx.lineTo(x-n*.2,y+h*.56);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(x+w+n,y+h*.12);ctx.lineTo(x+w-n,y+h*.12);ctx.lineTo(x+w-n,y+h);ctx.lineTo(x+w+n,y+h);ctx.lineTo(x+w+n*.2,y+h*.56);ctx.closePath();ctx.fill();
  const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#a45af0');g.addColorStop(1,'#5a1f9a');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
  ctx.fillStyle='rgba(255,255,255,.28)';ctx.fillRect(x,y,w,Math.max(2,2*DPR));
  txt(label,cx,cy+sz*.04,sz,'#fff6c0','center',2,TFONT);
}
function bagTap(i){
  const s=bag[i];if(!s)return;
  const k=IT[s.id].k;
  if(k==='a'||k==='r'){equip(i);return}
  if(i<8){sel=i;sfx('tick')}else{const t=bag[sel];bag[sel]=s;bag[i]=t;sfx('tick')}
}
function act(r,id){
  const a=r.a;
  if(a==='start'){tsub='slots';delArm=-1;sfx('tick');if(CFG.afs&&touchMode&&!isFull())wantFull=true}
  else if(a==='versus')Match.open()
  else if(a==='full')wantFull=true
  else if(a==='rotate')DPRotate.toggle()
  else if(a==='share')wantShare=true
  else if(a==='quest'){invOpen=true;invTab=1;craftScroll=0;useDown=false;sfx('tick')}
  else if(a==='tutx')tutEnd=0
  else if(a==='back'){tsub='main';delArm=-1}
  else if(a==='slotgo'){delArm=-1;if(slotMeta[r.i]){if(!load(r.i))newGame(r.i)}else newGame(r.i)}
  else if(a==='slotdel'){if(delArm===r.i){delSlot(r.i);delArm=-1;sfx('tick')}else{delArm=r.i;sfx('no')}}
  else if(a==='set'){setOpen=true;setScroll=0;useDown=false;sfx('tick')}
  else if(a==='setclose')closeSet();
  else if(a==='cfgl')cfgChange(r.i,-1);
  else if(a==='cfgr')cfgChange(r.i,1);
  else if(a==='cfgt')cfgToggle(r.i);
  else if(a==='cfgs'){ptrs[id]={role:'slider',i:r.i,x0:r.x+6*U,w:r.w-12*U};cfgSlider(r.i,mouseX,r.x+6*U,r.w-12*U)}
  else if(a==='cfgb'){
    const b=SETS[r.i].a;
    if(b==='save'){save();toast('저장했다','save');closeSet()}
    else if(b==='title'){closeSet();toTitle()}
    else if(b==='full')wantFull=true;
    else if(b==='rotate')DPRotate.toggle();
  }
  else if(a==='slist'){ptrs[id]={role:'list',which:'set',y0:mouseY,s0:setScroll,moved:false,x0:mouseX}}
  else if(a==='sort')sortBag();
  else if(a==='slot'){sel=r.i;sfx('tick')}
  else if(a==='inv'){invOpen=!invOpen;invTab=0;craftScroll=0;useDown=false;sfx('tick')}
  else if(a==='bag')bagTap(r.i);
  else if(a==='eq')unequip(r.i);
  else if(a==='title')toTitle();
  else if(a==='resp')respawn();
  else if(a==='int')interact();
  else if(a==='heal')quickHeal();
  else if(a.slice(0,3)==='tab'){invTab=+a[3];craftScroll=0;sfx('tick')}
  else if(a==='jump'){jumpBtn=true;jbuf=.13;ptrs[id]={role:'btn',act:'jump'}}
  else if(a==='atk'){atkBtn=true;ptrs[id]={role:'btn',act:'atk'}}
  else if(a==='list'){ptrs[id]={role:'list',which:'inv',y0:mouseY,s0:craftScroll,moved:false,x0:mouseX}}
}
function listTap(x,y){
  if(!listG)return;
  const k=Math.floor((y-listG.y+craftScroll)/listG.rh);
  if(k<0||k>=listG.n)return;
  if(invTab===0)craft(cview[k]);
  else if(invTab===2)buy(k);
}
function frame(ts){
  requestAnimationFrame(frame);
  let dt=(ts-lastT)/1000;lastT=ts;
  if(!(dt>0))dt=.016;if(dt>.1)dt=.1;
  rn=0;
  if(state==='play'){
    if(setOpen||invOpen){scanNear()}
    else{const n=dt>.034?2:1;for(let i=0;i<n;i++)update(dt/n)}
  }else gt+=dt*1.2;
  musT-=dt;
  if(musT<=0){musT=.5;AU.mode=musicMode()}
  ctx.setTransform(1,0,0,1,0,0);
  if(shake>0&&state==='play'&&CFG.shake){ctx.translate((Math.random()-.5)*shake*20*DPR,(Math.random()-.5)*shake*20*DPR)}
  if(state==='title'){drawTitle(dt)}
  else{
    drawSky();drawWorld();drawNpc();
    for(const m of mons)drawMon(m);
    drawPlayer();
    drawLight();
    drawProjs();drawFx();drawBubbles();
    ctx.setTransform(1,0,0,1,0,0);
    drawVignette(.8+(P.hp<P.max*.3&&!P.dead?.2+Math.sin(gt*8)*.15:0));
    if(P.hp<P.max*.3&&!P.dead){ctx.fillStyle='rgba(180,0,20,'+(.08+Math.sin(gt*8)*.04).toFixed(3)+')';ctx.fillRect(0,0,W,H)}
    drawHUD();
    if(invOpen&&!P.dead)drawInv();
    if(P.dead)drawDead();
  }
  ctx.setTransform(1,0,0,1,0,0);
  if(setOpen)drawSettings();
  if(fadeA>0){ctx.fillStyle='rgba(8,6,20,'+fadeA.toFixed(3)+')';ctx.fillRect(0,0,W,H);fadeA=Math.max(0,fadeA-dt*2.2)}
}
function cutA(k){const m=AM[k];if(!m)return null;const c=document.createElement('canvas');c.width=m[2];c.height=m[3];c.getContext('2d').drawImage(ATLC,m[0],m[1],m[2],m[3],0,0,m[2],m[3]);return c}
function rescaleTex(){for(let t=1;t<TEXB.length;t++){if(!TEXB[t])continue;for(let v=0;v<4;v++){const b=TEXB[t][v];if(!b)continue;const c=document.createElement('canvas');c.width=TS;c.height=TS;const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(b,0,0,b.width,b.height,0,0,TS,TS);TEX[t][v]=c}}}
function slabT(w,h,col){
  const k=w*32+h;let mp=SLT[k];if(!mp){if(!AM['slab_'+w+'x'+h])return null;mp=SLT[k]=new Map()}
  let c=mp.get(col);if(c)return c;
  const m=AM['slab_'+w+'x'+h];if(!m||!col||col.charCodeAt(0)!==35)return null;
  const g0=ATLC.getContext('2d'),src=g0.getImageData(m[0],m[1],m[2],m[3]),d=src.data;
  let nm=SLN[k];if(!nm){let sum=0,n=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>200){sum+=d[i];n++}nm=SLN[k]=n?.93*255/(sum/n):1}
  let hx2=col.slice(1);if(hx2.length===3)hx2=hx2[0]+hx2[0]+hx2[1]+hx2[1]+hx2[2]+hx2[2];
  const R=parseInt(hx2.slice(0,2),16),G=parseInt(hx2.slice(2,4),16),B=parseInt(hx2.slice(4,6),16);
  const o=g0.createImageData(m[2],m[3]),od=o.data;
  for(let i=0;i<d.length;i+=4){const sh=d[i]*nm/255;od[i]=Math.min(255,R*sh);od[i+1]=Math.min(255,G*sh);od[i+2]=Math.min(255,B*sh);od[i+3]=d[i+3]}
  c=document.createElement('canvas');c.width=m[2];c.height=m[3];c.getContext('2d').putImageData(o,0,0);
  mp.set(col,c);return c;
}
