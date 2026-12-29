'use strict';
function toast(s,i){toastS=s;toastT=2.6;toastI=i||''}
function toTitle(){
  save();state='title';tsub='main';delArm=-1;setOpen=false;invOpen=false;mons.length=0;projs.length=0;checkSave();
  useDown=false;rightDown=false;jumpBtn=false;atkBtn=false;jx=0;jy=0;joyId=-1;
  seed=(Math.random()*1e9)|0;genWorld(seed);gt=CYC*.2;
}
function openChest(x,y){
  setT(x,y,T.CHESTO);stats.chests++;sfx('chest');
  if(stats.chests>1&&Math.random()<.14){
    giveCoins(1);toast('상자가 살아 있다! 위로금 1코인','chest');pop(x+.5,y-.8,'앙!','#ff6a8a',1);
    hurtPlayer(12,x+.5,false,'mimic');P.say='내 상자…';P.sayT=1.6;shake=.4;checkQuests();return;
  }
  const dep=Math.max(0,y-SURF);
  const pool=[['torch',5,12],['arrow',12,30],['bomb',2,4],['potion_heal',1,2],['gel',3,8]];
  if(dep>20)pool.push(['cbar',4,8],['ibar',3,6],['potion_speed',1,2],['potion_vision',1,2],['flower',3,6]);
  if(dep>50)pool.push(['gbar',3,7],['ibar',5,9],['rune_fire',1,1],['rune_ice',1,1],['rune_thunder',1,1],['bow_iron',1,1]);
  if(dep>80)pool.push(['xbar',2,5],['gbar',5,9],['bow_gold',1,1],['potion_heal',2,4]);
  const msg=[];
  for(let k=0;k<3;k++){
    const q=pool.splice((Math.random()*pool.length)|0,1)[0];
    const n=q[1]+((Math.random()*(q[2]-q[1]+1))|0);
    gain(I[q[0]],n);msg.push(IT[I[q[0]]].n+' ×'+n);
  }
  const cn=Math.round(rr(15,40)+dep*.7)+(stats.chests===1?60:0);giveCoins(cn);addXp(15);vib([20,30,40]);
  toast(msg.join(', ')+' · 코인 '+cn,'chest');
  checkQuests();
}
function spawnLogic(dt){
  spawnT-=dt;if(spawnT>0)return;const vn=voidNight();spawnT=vn?.6:1.1;
  if(P.dead)return;
  let n=0,boss=false;
  for(const m of mons){if(m.type==='boss')boss=true;else n++}
  if(n>=(boss?3:(vn?15:isNight()?9:5)))return;
  const px=clamp(Math.floor(P.x),0,WW-1),py=Math.floor(P.y);
  const under=py>colTop[px]+9;
  let type;const r=Math.random();
  if(!under){if(isNight())type=r<.7?'zombie':'slime';else{if(r>.4)return;type='slime'}}
  else{
    const dep=py-SURF;
    if(dep<25)type=r<.4?'slime':r<.8?'bat':'zombie';
    else if(dep<75)type=r<.4?'skel':r<.75?'bat':'slime';
    else type=r<.35?'skel':r<.65?'firebat':r<.8?'bat':'slime';
  }
  const def=MK[type];
  for(let k=0;k<14;k++){
    const x=(px+(Math.random()<.5?-1:1)*(10+Math.random()*12))|0;
    if(x<3||x>=WW-3)continue;
    let y;
    if(!under)y=colTop[x]-def.h-.05;else y=py+((Math.random()*20-10)|0);
    if(y<1||y>=WH-4)continue;
    if(overlapSolid(x+.1,y,def.w,def.h)||getT(x,Math.floor(y))===T.WATER||getT(x,Math.floor(y))===T.LAVA)continue;
    if(Math.hypot(x-P.x,y-P.y)<11)continue;
    mons.push(mkMon(type,x+.1,y,biomeAt(x)));break;
  }
}
function ibtn(x,y,w,h,bg,n,label,sz,act,i,col){
  ctx.fillStyle='rgba(0,0,0,.38)';ctx.fillRect(x,y+Math.round(3*DPR),w,h);
  box(x,y,w,h,bg,'#0a0a14');
  const is=Math.round(Math.min(h*.5,sz?sz*1.3:h*.5)),c=col||'#fff';
  if(label){
    txtFont(sz,true);const tw=ctx.measureText(label).width,tot=is+5*U+tw,sx=x+(w-tot)/2;
    ics(n,sx,y+h/2-is/2,is,c);txt(label,sx+is+5*U,y+h/2,sz,'#fff','left',true);
  }else{const s2=Math.round(h*.5);ics(n,x+(w-s2)/2,y+(h-s2)/2,s2,c)}
  rg(x,y,w,h,act,i);
}
function isFull(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
function toggleFull(){
  const d=document,el=d.documentElement;
  try{
    let p;
    if(isFull()){const f=d.exitFullscreen||d.webkitExitFullscreen;if(f)p=f.call(d)}
    else{const f=el.requestFullscreen||el.webkitRequestFullscreen;if(f)p=f.call(el)}
    if(p&&p.catch)p.catch(()=>{});
  }catch(_){}
}
function circBtn(cx,cy,r,ico,act,on){
  ctx.fillStyle=on?'rgba(255,255,255,.45)':'rgba(20,20,40,.5)';
  ctx.beginPath();ctx.arc(cx,cy,r,0,6.2832);ctx.fill();
  ctx.strokeStyle=on?'rgba(255,255,255,.95)':'rgba(255,255,255,.7)';ctx.lineWidth=Math.max(2,2.5*DPR);ctx.stroke();
  ics(ico,cx-r*.45,cy-r*.45,r*.9,'#fff');
  rg(cx-r,cy-r,r*2,r*2,act,0);
}
function smallBtn(x,y,w,h,label,act,on){
  box(x,y,w,h,on?'#4a4a7a':'#26263a','#0a0a14');txt(label,x+w/2,y+h/2,12*U,'#fff','center',true);rg(x,y,w,h,act,0);
}
function drawHUD(){
  const m=8*U,gap=Math.round(3*U),narrow=W/DPR<520;
  const mmw=Math.round((narrow?70:96)*U),mmh=Math.round(mmw*2/3);
  const x0=Math.round(m+SA.l),y0=Math.round(m+SA.t);
  const hs=Math.min(Math.round(40*U),Math.floor((W-mmw-m*3-SA.l-SA.r)/8)-gap);
  for(let i=0;i<8;i++){const x=x0+i*(hs+gap);slotBox(x,y0,hs,bag[i],i===sel);rg(x-gap/2,y0-gap,hs+gap,hs+gap*2,'slot',i);txt(String(i+1),x+4*U,y0+8*U,9*U,'rgba(255,255,255,.55)')}
  const bw=8*(hs+gap)-gap,by=Math.round(y0+hs+6*U),bh=Math.round(16*U);
  box(x0,by,bw,bh,'#3a0f14','#000');
  const hp=clamp(P.hp/P.max,0,1);
  hpTrail=P.hp>=hpTrail?P.hp:Math.max(P.hp,hpTrail-P.max*.012);
  const bx2=x0+3*DPR,by2=by+3*DPR,bw3=bw-6*DPR,bh3=bh-6*DPR;
  ctx.fillStyle='#f4f0e8';ctx.fillRect(bx2,by2,bw3*clamp(hpTrail/P.max,0,1),bh3);
  const gr=ctx.createLinearGradient(0,by2,0,by2+bh3);
  if(hp>.35){gr.addColorStop(0,'#ff7a84');gr.addColorStop(.5,'#e8404a');gr.addColorStop(1,'#b0202c')}
  else{gr.addColorStop(0,'#ffb060');gr.addColorStop(.5,'#ff7030');gr.addColorStop(1,'#c84010')}
  ctx.fillStyle=gr;ctx.fillRect(bx2,by2,bw3*hp,bh3);
  ctx.fillStyle='rgba(0,0,0,.28)';for(let sg=1;sg<10;sg++)ctx.fillRect(bx2+bw3*sg/10-DPR*.5,by2,Math.max(1,DPR),bh3);
  ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(bx2,by2,bw3*hp,Math.max(1,DPR*1.5));
  const hb=hp<.35?1+Math.sin(gt*10)*.15:1;
  ics('heart',x0+5*U,by+bh/2-6*U*hb,12*U*hb,'#fff');
  txt(Math.ceil(P.hp)+'/'+P.max,x0+bw/2+6*U,by+bh/2,10*U,'#fff','center',true);
  let y=by+bh+5*U;
  const bw2=Math.round(46*U),bh2=Math.round(34*U);
  ibtn(x0,y,bw2,bh2,invOpen?'#4a4a7a':'#26263a','bag','',0,'inv',0);
  ibtn(x0+bw2+gap,y,bw2,bh2,'#26263a','gear','',0,'set',0);
  const cw0=chip('coin',String(coins),x0+(bw2+gap)*2+6*U,y+bh2/2,'#ffd54a',14*U);
  y+=bh2+4*U;
  {const rx=RANKS[rankI+1],r0=RANKS[rankI][1],pg=rx?clamp((xp-r0)/(rx[1]-r0),0,1):1,rh=Math.round(12*U);
    box(x0,y,bw,rh,'#1a1a2c','#000');ctx.fillStyle='#ffd54a';ctx.fillRect(x0+2*DPR,y+2*DPR,(bw-4*DPR)*pg,rh-4*DPR);
    txt(RANKS[rankI][0]+(rx?' → '+rx[0]:' MAX'),x0+bw/2,y+rh/2,8*U,'#fff','center',true)}
  y+=Math.round(12*U)+6*U;
  const dpt=Math.round(P.y-SURF),hr=Math.floor(((((gt/CYC)%1)-.25)*24+12+24)%24),mn=Math.floor(((((gt/CYC)%1)*24*60)%60));
  chipX=x0;chipX0=x0;chipY=y;chipW=bw;
  put(isNight()?'moon':'sun',(dayNo()+1)+'일 '+(hr<10?'0':'')+hr+':'+(mn<10?'0':'')+mn,'#e8e8f4');
  put('depth',dpt>0?dpt+'m':'지상','#9ad0ff');
  put('shield',String(curDef()),'#cfd8ee');
  if(voidNight())put('moon','감사','#ff6a8a');
  else if(rainA>.3&&biomeAt(clamp(Math.floor(P.x),0,WW-1))===0)put('drop','비','#9ac8ff');
  if(setTier())put('shield','+'+(setTier()+1),'#9af0a0');
  if(P.bf.speed>0)put('potion',Math.ceil(P.bf.speed)+'s','#7af0ff');
  if(P.bf.vision>0)put('potion',Math.ceil(P.bf.vision)+'s','#f0e84a');
  if(eq[3])put('star',IT[eq[3]].n,'#ffb0ff');
  y=chipY+17*U;
  const qi=firstQ();
  if(qi>=0){
    const q=QS[qi],th=Math.round(32*U);
    ctx.fillStyle='rgba(10,10,24,.66)';ctx.fillRect(x0,y,bw,th);
    ctx.fillStyle='#ffd54a';ctx.fillRect(x0,y,Math.max(2,Math.round(2*DPR)),th);
    ics('flag',x0+8*U,y+th*.34-6*U,12*U,'#ffd54a');
    txt(q.d,x0+26*U,y+th*.34,11*U,'#fff','left',true);
    const g=clamp(stats[q.k]/q.g,0,1),pbx=x0+26*U,pbw=bw-34*U,pby=y+th-10*U;
    ctx.fillStyle='#000';ctx.fillRect(pbx,pby,pbw,6*U);ctx.fillStyle='#ffd54a';ctx.fillRect(pbx,pby,pbw*g,6*U);
    rg(x0,y,bw,th,'quest',0);
    y+=th+4*U;
  }
  drawMinimap(Math.round(W-m-SA.r-mmw),y0,mmw,mmh);
  hudBot=Math.max(y+4*U,y0+mmh+10*U);
  let boss=null;for(const q of mons)if(q.type==='boss'&&!q.dead){boss=q;break}
  if(boss){
    const w=Math.min(W*.5,340*U),x=(W-w)/2,yy=hudBot;
    box(x,yy,w,18*U,'#2a0a1a','#000');
    ctx.fillStyle='#c02a5a';ctx.fillRect(x+3*DPR,yy+3*DPR,(w-6*DPR)*clamp(boss.hp/boss.max,0,1),18*U-6*DPR);
    ics('skull',x+8*U,yy+9*U-6*U,12*U,'#fff');
    hudBot+=24*U;
  }
  if(toastT>0){
    ctx.globalAlpha=Math.min(1,toastT*2);
    const sz=12*U;txtFont(sz,true);
    const tw=ctx.measureText(toastS).width,is=toastI?Math.round(sz*1.3):0,ex=is?is+6*U:0,w=Math.min(W-20*U,tw+ex+24*U),sx=(W-w)/2;
    ctx.fillStyle='rgba(0,0,0,.62)';ctx.fillRect(sx,hudBot,w,26*U);
    const tx=sx+(w-ex-tw)/2;
    if(is)ics(toastI,tx,hudBot+13*U-is/2,is,'#ffd54a');
    txt(toastS,tx+ex,hudBot+13*U,sz,'#fff','left',true);ctx.globalAlpha=1;
  }
  const bl=banEnd-performance.now()/1000;
  if(bl>0){
    const k=Math.min(1,(2.6-bl)*5),e=1-Math.pow(1-k,3),a=Math.min(1,bl*2.5),by0=H*(W>H*1.2?.3:.37)+(1-e)*-40*U,bh0=Math.round(64*U);
    ctx.globalAlpha=a;
    const g2=ctx.createLinearGradient(0,0,W,0);g2.addColorStop(0,'rgba(10,6,30,0)');g2.addColorStop(.15,'rgba(10,6,30,.82)');g2.addColorStop(.85,'rgba(10,6,30,.82)');g2.addColorStop(1,'rgba(10,6,30,0)');
    ctx.fillStyle=g2;ctx.fillRect(0,by0,W,bh0);
    ctx.fillStyle=banC;ctx.globalAlpha=a*.8;ctx.fillRect(W*.1,by0,W*.8,Math.max(2,2*DPR));ctx.fillRect(W*.1,by0+bh0-Math.max(2,2*DPR),W*.8,Math.max(2,2*DPR));ctx.globalAlpha=a;
    txt(banS,W/2,by0+bh0*.4,Math.min(30*U,W/(banS.length+2)),banC,'center',2,TFONT);
    if(banSub)txt(banSub,W/2,by0+bh0*.8,Math.min(12*U,W/(banSub.length*.8)),'#e8ecf8','center',true);
    ctx.globalAlpha=1;
  }
  if(gt-pk.t<2&&pk.n>0){txt(IT[pk.id].n+' +'+pk.n,W/2,hudBot+40*U,12*U,'#9af0a0','center',true)}
  const tl=tutEnd-performance.now()/1000;
  if(tl>0&&stats.wood<1&&state==='play'&&!P.dead){
    const tp=showTouch()?[['dpad','이동','스틱'],['pick','캐기','탭'],['jump','점프','버튼'],['sword','공격','버튼']]:[['dpad','이동','WASD'],['pick','캐기','클릭'],['jump','점프','Space'],['sword','공격','F']];
    const land=W>H*1.2,cw=Math.min(W*(land?.44:.86),440*U),ch=Math.round(68*U),cx=(W-cw)/2,cy=land?H-SA.b-ch-14*U:hudBot+46*U;
    ctx.globalAlpha=Math.min(1,tl*.7);
    box(cx,cy,cw,ch,'rgba(20,20,44,.86)','#ffd54a');
    const col=cw/4;
    for(let i=0;i<4;i++){
      const mx=cx+col*(i+.5);
      ics(tp[i][0],mx-11*U,cy+8*U,22*U,'#ffd54a');
      txt(tp[i][1],mx,cy+ch-24*U,12*U,'#fff','center',true);
      txt(tp[i][2],mx,cy+ch-11*U,9*U,'#aab4cc','center',false);
    }
    ctx.globalAlpha=1;
    rg(cx,cy,cw,ch,'tutx',0);
  }
  if(nearI&&!showTouch()){
    const k=nearI.k,lab=k==='chest'?'열기':k==='beacon'?'이동':'대화',ico=k==='chest'?'chest':k==='beacon'?'beacon':'talk',sz=14*U;
    txtFont(sz,true);const tw=ctx.measureText(lab).width,kw=26*U,is=sz*1.3,tot=kw+8*U+is+4*U+tw,sx=W/2-tot/2,yy=H-SA.b-34*U;
    box(sx,yy-13*U,kw,26*U,'#26263a','#ffd54a');txt('R',sx+kw/2,yy,13*U,'#ffd54a','center',true);
    ics(ico,sx+kw+8*U,yy-is/2,is,'#ffd54a');txt(lab,sx+kw+8*U+is+4*U,yy,sz,'#ffd54a','left',true);
  }
  if(showTouch()&&CFG.touch!==2){
    const bY=H-SA.b,r1=38*U,jbx=hl_(126*U),jby=bY-84*U;
    if(joyId>=0){
      ctx.fillStyle='rgba(255,255,255,.16)';ctx.beginPath();ctx.arc(joyBX,joyBY,58*U,0,6.2832);ctx.fill();
      ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=Math.max(2,2.5*DPR);ctx.stroke();
      ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.arc(joyBX+jx*46*U,joyBY+jy*46*U,24*U,0,6.2832);ctx.fill();
    }else{
      ctx.fillStyle='rgba(255,255,255,.14)';ctx.beginPath();ctx.arc(jbx,jby,58*U,0,6.2832);ctx.fill();
      ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=Math.max(2,2.5*DPR);ctx.stroke();
      ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(jbx,jby,24*U,0,6.2832);ctx.fill();
      ic('dpad',jbx-9*U,jby-9*U,18*U,'rgba(255,255,255,.7)');
    }
    circBtn(hr_(W-70*U),bY-76*U,r1,'jump','jump',jumpBtn);
    circBtn(hr_(W-158*U),bY-56*U,32*U,'sword','atk',atkBtn);
    if(nearI)circBtn(hr_(W-70*U),bY-166*U,30*U,nearI.k==='chest'?'chest':nearI.k==='beacon'?'beacon':'talk','int',false);
    const hn=count(I.potion_heal);
    if(hn>0){circBtn(hr_(W-158*U),bY-136*U,26*U,'potion','heal',false);txt(String(hn),hr_(W-158*U)+20*U,bY-136*U+20*U,12*U,'#fff','center',true)}
  }
}
function layoutInv(){
  const pw=Math.min(W-12*U,Math.round(700*U)),ph=Math.min(H-12*U,Math.round(470*U)),px=Math.round((W-pw)/2),py=Math.round((H-ph)/2);
  const wide=pw>ph*1.1,pad=Math.round(10*U),top=py+Math.round(44*U),bot=py+ph-Math.round(44*U),gap=Math.round(3*U);
  const L={pw,ph,px,py,wide,pad,top,bot};
  if(wide){
    const lw2=Math.floor(pw*.46);
    L.ex=px+pad;L.ey=top;L.es=Math.round(34*U);
    L.bx=px+pad;L.by=top+L.es+Math.round(26*U);L.bcols=8;
    L.bs=Math.max(Math.round(18*U),Math.min(Math.floor((lw2-pad*2)/8)-gap,Math.floor((bot-L.by)/4)-gap));
    L.tx=px+lw2+pad;L.ty=top;L.tw=pw-lw2-pad*2;L.th=bot-top;
  }else{
    L.ex=px+pad;L.ey=top;L.es=Math.round(30*U);
    L.bcols=8;L.bx=px+pad;L.by=top+L.es+Math.round(22*U);
    const want=Math.floor(((pw-pad*2)/8-gap)*.8),room=Math.floor((bot-L.by-Math.round(130*U))/4)-gap;
    L.bs=Math.max(Math.round(18*U),Math.min(want,room));
    const bend=L.by+4*(L.bs+gap);
    L.tx=px+pad;L.ty=bend+Math.round(6*U);L.tw=pw-pad*2;L.th=bot-L.ty;
  }
  return L;
}
function drawInv(){
  ctx.fillStyle='rgba(0,0,0,.62)';ctx.fillRect(0,0,W,H);
  const L=layoutInv(),gap=Math.round(3*U);
  box(L.px,L.py,L.pw,L.ph,'#1a1a2c','#8a8aa8');rg(L.px,L.py,L.pw,L.ph,'panel',0);
  ics('bag',L.px+L.pad,L.py+13*U,18*U,'#ffd54a');
  txt('가방',L.px+L.pad+24*U,L.py+22*U,16*U,'#ffd54a','left',true);
  let hx=L.px+L.pad+78*U;
  hx+=chip('coin',String(coins),hx,L.py+22*U,'#ffd54a',12*U)+10*U;
  chip('shield',curDef()+(setTier()?'+'+(setTier()+1):''),hx,L.py+22*U,'#e8e8f4',12*U);
  smallBtn(L.px+L.pw-Math.round(52*U)-L.pad-Math.round(60*U),L.py+Math.round(8*U),Math.round(56*U),Math.round(28*U),'정렬','sort',false);
  ibtn(L.px+L.pw-Math.round(52*U)-L.pad,L.py+Math.round(8*U),Math.round(52*U),Math.round(28*U),'#26263a','x','',0,'inv',0);
  const en=['투구','갑옷','각반','룬'];
  for(let i=0;i<4;i++){
    const x=L.ex+i*(L.es+gap+Math.round(8*U));
    slotBox(x,L.ey+Math.round(12*U),L.es,eq[i]?{id:eq[i],n:1}:null,false);
    rg(x,L.ey+Math.round(12*U),L.es,L.es,'eq',i);
    txt(en[i],x+L.es/2,L.ey+5*U,10*U,'#aab','center',true);
  }
  for(let i=0;i<32;i++){
    const c=i%L.bcols,r=(i/L.bcols)|0,x=L.bx+c*(L.bs+gap),y=L.by+r*(L.bs+gap);
    slotBox(x,y,L.bs,bag[i],i===sel);rg(x,y,L.bs,L.bs,'bag',i);
  }
  const tn=['제작','일지','상점'],tw=Math.floor(L.tw/3)-gap;
  const tic=['gear','flag','coin'];
  for(let i=0;i<3;i++)ibtn(L.tx+i*(tw+gap),L.ty,tw,Math.round(28*U),invTab===i?'#4a4a7a':'#26263a',tic[i],tn[i],12*U,'tab'+i,0);
  const ly=L.ty+Math.round(30*U),lh2=L.th-Math.round(30*U),rh=Math.round(46*U);
  let n=0;
  if(invTab===0){
    cview.length=0;
    for(let i=0;i<RC.length;i++)if(canCraft(RC[i]))cview.push(i);
    for(let i=0;i<RC.length;i++)if(!canCraft(RC[i]))cview.push(i);
    n=cview.length;
  }else if(invTab===1)n=QS.length;else n=SHOP.length;
  const maxS=Math.max(0,n*rh-lh2);craftScroll=clamp(craftScroll,0,maxS);
  listG={x:L.tx,y:ly,w:L.tw,h:lh2,rh,n};
  rg(L.tx,ly,L.tw,lh2,'list',0);
  ctx.save();ctx.beginPath();ctx.rect(L.tx,ly,L.tw,lh2);ctx.clip();
  ctx.fillStyle='#10101c';ctx.fillRect(L.tx,ly,L.tw,lh2);
  for(let k=0;k<n;k++){
    const y=ly+k*rh-craftScroll;if(y+rh<ly||y>ly+lh2)continue;
    if(invTab===0){
      const r=RC[cview[k]],ok=canCraft(r);
      ctx.fillStyle=ok?'#2a3a2c':'#222230';ctx.fillRect(L.tx+2*U,y+2*U,L.tw-4*U,rh-4*U);
      icon(r.o,L.tx+6*U,y+rh/2-14*U,28*U);
      txt(IT[r.o].n+(r.c>1?' ×'+r.c:'')+(r.st?(r.st==='wb'?' ·작업대':' ·화로'):''),L.tx+40*U,y+13*U,12*U,ok?'#fff':'#9a9ab0','left',true);
      let ix=L.tx+40*U;
      for(const[id,c]of r.i){const have=count(id),s2='×'+c,cl=have>=c?'#9af0a0':'#ff8a8a';icon(id,ix,y+24*U,14*U);txt(s2,ix+16*U,y+31*U,10*U,cl,'left',true);ix+=(16+s2.length*7+8)*U}
    }else if(invTab===1){
      const q=QS[k],d=!!qdone[k];
      ctx.fillStyle=d?'#2a3a2c':'#222230';ctx.fillRect(L.tx+2*U,y+2*U,L.tw-4*U,rh-4*U);
      txt((d?'✔ ':'')+q.n,L.tx+8*U,y+13*U,12*U,d?'#9af0a0':'#fff','left',true);
      txt(q.d+(d?'':'  ('+Math.min(stats[q.k],q.g)+'/'+q.g+')'),L.tx+8*U,y+29*U,10*U,'#c8c8dc','left',false);
      txt(q.t,L.tx+L.tw-8*U,y+13*U,10*U,'#ffd54a','right',true);
    }else{
      const s2=SHOP[k],ok=coins>=s2[2];
      ctx.fillStyle=ok?'#2a3a2c':'#222230';ctx.fillRect(L.tx+2*U,y+2*U,L.tw-4*U,rh-4*U);
      icon(I[s2[0]],L.tx+6*U,y+rh/2-14*U,28*U);
      txt(IT[I[s2[0]]].n+' ×'+s2[1],L.tx+40*U,y+rh/2,12*U,ok?'#fff':'#9a9ab0','left',true);
      txt(s2[2]+' 코인',L.tx+L.tw-8*U,y+rh/2,12*U,ok?'#ffd54a':'#8a7a4a','right',true);
    }
  }
  ctx.restore();
  ibtn(L.px+L.pad,L.py+L.ph-Math.round(36*U),Math.round(112*U),Math.round(28*U),'#26263a','back','타이틀',12*U,'title',0);
  const s=bag[sel],fx=L.px+L.pad+Math.round(124*U);
  if(invTab===2&&!npc.on)chip('coin','코인 20↑ 상인 방문',fx,L.py+L.ph-22*U,'#ffd54a',11*U);
  else if(s){icon(s.id,fx,L.py+L.ph-31*U,18*U);txt(IT[s.id].n,fx+22*U,L.py+L.ph-22*U,11*U,'#c8c8dc','left',false)}
}
function drawSettings(){
  ctx.fillStyle='rgba(0,0,0,.66)';ctx.fillRect(0,0,W,H);
  const pw=Math.min(W-12*U,Math.round(560*U)),ph=Math.min(H-12*U,Math.round(520*U)),px=Math.round((W-pw)/2),py=Math.round((H-ph)/2),pad=Math.round(12*U);
  box(px,py,pw,ph,'#1a1a2c','#8a8aa8');rg(px,py,pw,ph,'panel',0);
  ics('gear',px+pad,py+13*U,20*U,'#ffd54a');
  txt('설정',px+pad+26*U,py+24*U,17*U,'#ffd54a','left',true);
  ibtn(px+pw-Math.round(56*U)-pad,py+Math.round(6*U),Math.round(56*U),Math.round(34*U),'#26263a','x','',0,'setclose',0);
  const lx=px+pad,ly=py+Math.round(46*U),lw2=pw-pad*2,lh2=ph-Math.round(46*U)-pad;
  rg(lx,ly,lw2,lh2,'slist',0);
  ctx.save();ctx.beginPath();ctx.rect(lx,ly,lw2,lh2);ctx.clip();
  ctx.fillStyle='#10101c';ctx.fillRect(lx,ly,lw2,lh2);
  const cwid=Math.min(Math.round(210*U),lw2*.55),rh=Math.round(46*U);
  let y=ly-setScroll,total=0;
  for(let i=0;i<SETS.length;i++){
    const r=SETS[i];
    if(r.t==='b'&&(r.play&&state!=='play'||r.touch&&!DPRotate.can))continue;
    let h=rh;
    if(r.t==='h')h=Math.round(32*U);
    let lines=null;
    if(r.t==='i'){lines=wrapLines(r.n,lw2-40*U,11*U);h=Math.round(lines.length*15*U+8*U)}
    const vis=y+h>ly&&y<ly+lh2,full=y>=ly&&y+h<=ly+lh2;
    if(vis){
      if(r.t==='h'){if(r.ic)ics(r.ic,lx+8*U,y+h*.6-8*U,16*U,'#ffd54a');txt(r.n,lx+(r.ic?30:8)*U,y+h*.6,13*U,'#ffd54a','left',true);ctx.fillStyle='rgba(255,213,74,.35)';ctx.fillRect(lx+8*U,y+h-3*U,lw2-16*U,Math.max(1,DPR))}
      else if(r.t==='i'){ics(r.ic,lx+8*U,y+h/2-7*U,14*U,'#9ad0ff');for(let k=0;k<lines.length;k++)txt(lines[k],lx+30*U,y+8*U+k*15*U+4*U,11*U,'#c8c8dc','left',false)}
      else{
        ctx.fillStyle=i%2?'#161626':'#1b1b2e';ctx.fillRect(lx+2*U,y+2*U,lw2-4*U,h-4*U);
        const cx2=lx+lw2-cwid-10*U;
        if(r.t==='b'){
          ibtn(lx+8*U,y+6*U,lw2-16*U,h-12*U,'#2e5a8a',r.ic||'check',r.n,14*U,'none',0);rn--;
          if(full)rg(lx+8*U,y+6*U,lw2-16*U,h-12*U,'cfgb',i);
        }else{
          txt(r.n,lx+12*U,y+h/2,13*U,'#fff','left',true);
          if(r.t==='s'){
            const tw=cwid-44*U,tx=cx2,ty=y+h/2;
            ctx.fillStyle='#000';ctx.fillRect(tx,ty-4*U,tw,8*U);
            const f=(CFG[r.k]-r.min)/(r.max-r.min);
            ctx.fillStyle='#4a8aea';ctx.fillRect(tx,ty-3*U,tw*f,6*U);
            ctx.fillStyle='#fff';ctx.fillRect(tx+tw*f-5*U,ty-10*U,10*U,20*U);
            txt(cfgVal(r),tx+tw+8*U,ty,11*U,'#e8e8f4','left',true);
            if(full)rg(tx-6*U,y+2*U,tw+12*U,h-4*U,'cfgs',i);
          }else if(r.t==='c'){
            const bw3=Math.round(32*U),bh3=h-14*U,by3=y+7*U;
            let j=r.o.indexOf(CFG[r.k]);if(j<0)j=0;
            smallBtn2(cx2,by3,bw3,bh3,'◀');smallBtn2(cx2+cwid-bw3,by3,bw3,bh3,'▶');
            txt(r.l[j],cx2+cwid/2,y+h/2,12*U,'#9ad0ff','center',true);
            if(full){rg(cx2,by3,bw3,bh3,'cfgl',i);rg(cx2+cwid-bw3,by3,bw3,bh3,'cfgr',i)}
          }else{
            const on=r.t==='m'?!AU.muted:!!CFG[r.k],bw3=Math.round(84*U),bx3=cx2+cwid-bw3;
            const sw=Math.round(56*U),sh=h-20*U,sx2=cx2+cwid-sw,sy2=y+10*U;
            box(sx2,sy2,sw,sh,on?'#3a8a4a':'#3a3a4a','#000');
            ctx.fillStyle='#fff';ctx.fillRect(on?sx2+sw-sh+2*DPR:sx2+2*DPR,sy2+2*DPR,sh-4*DPR,sh-4*DPR);
            ic(on?'check':'x',on?sx2+(sw-sh)/2-2*U:sx2+sh+(sw-sh)/2-2*U,sy2+sh/2-5*U,10*U,'#fff');
            if(full)rg(bx3,y+8*U,bw3,h-16*U,'cfgt',i);
          }
        }
      }
    }
    y+=h;total+=h;
  }
  const maxS=Math.max(0,total-lh2);setScroll=clamp(setScroll,0,maxS);
  ctx.restore();
  if(maxS>0){
    const th=Math.max(24*U,lh2*lh2/total),ty=ly+(lh2-th)*(setScroll/maxS);
    ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(lx+lw2-5*U,ty,4*U,th);
  }
}
function smallBtn2(x,y,w,h,label){box(x,y,w,h,'#33334e','#0a0a14');txt(label,x+w/2,y+h/2,12*U,'#fff','center',true)}
function logo(cx,cy,ts,real,hat){
  ctx.save();ctx.translate(cx,cy);ctx.rotate(Math.sin(real*1.6)*.025);const z=1+Math.sin(real*3)*.012;ctx.scale(z,z);
  ctx.font='900 '+Math.round(ts)+'px '+TFONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
  const t='법카가 땅에 묻혔다';
  ctx.strokeStyle='#120a22';ctx.lineWidth=ts*.3;ctx.strokeText(t,0,ts*.06);
  ctx.strokeStyle='#8a2a10';ctx.lineWidth=ts*.2;ctx.strokeText(t,0,ts*.07);
  const g=ctx.createLinearGradient(0,-ts*.5,0,ts*.5);g.addColorStop(0,'#fff6b0');g.addColorStop(.42,'#ffd23c');g.addColorStop(1,'#ff8a1c');
  ctx.fillStyle=g;ctx.fillText(t,0,0);
  const sw=((real*.5)%2.2-.6)*ts*3.6-ts*1.8,g2=ctx.createLinearGradient(sw-ts*.45,-ts*.3,sw+ts*.45,ts*.3);
  g2.addColorStop(0,'rgba(255,255,255,0)');g2.addColorStop(.5,'rgba(255,255,255,.9)');g2.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=g2;ctx.fillText(t,0,0);
  if(hat){const hs=ts*.7,hb=Math.sin(real*2.4)*ts*.04;hardHat(0,-ts*.5-ts*.02+hb,hs)}
  ctx.restore();
}
function drawTitle(dt){
  if(tsub==='main'){
    const land=W>H*1.1,cxm=land?W*.74:W/2,bw=land?Math.min(W*.38,330*U):Math.min(W*.8,330*U),bh=Math.round((land?54:62)*U),sh=Math.round(46*U),gp=10*U,y=H-SA.b-bh-sh*2-gp*2-(land?H*.06:26*U),hw=(bw-gp)/2,pul=1+Math.sin(gt*4)*.02;
    KV.draw(ctx,W,H,gt,y-8*U,SA.t);
    ibtn(cxm-bw*pul/2,y-(bh*pul-bh)/2,bw*pul,bh*pul,'#d8432f','pick','삽 들기',22*U,'start',0);
    ibtn(cxm-bw/2,y+bh+gp,bw,sh,'#8a5a2a','talk','온라인 대전',17*U,'versus',0);
    ibtn(cxm-bw/2,y+bh+sh+gp*2,hw,sh,'#2f6f62','gear','설정',16*U,'set',0);
    ibtn(cxm-bw/2+hw+gp,y+bh+sh+gp*2,hw,sh,'#2f6f62','fs',DPRotate.can?'화면 회전':'전체화면',14*U,DPRotate.can?'rotate':'full',0);
    return;
  }
  const real=gt,land=W>H*1.2;
  const per=680,pp=(real*1.8)%per,fw=pp<340,xt=60+(fw?pp:per-pp),dir=fw?1:-1;
  cam.x=Math.round(xt*TS-W/2);
  const cx=clamp(Math.floor((cam.x+W/2)/TS),0,WW-1),gy=H*(land?.72:.5),tgt=colTop[cx]*TS-gy;
  const vk=W*4096+H;if(vk!==tvk||dt>.1){tvk=vk;tcy=tgt;tfy=0;tfz=0;tfs=0}
  if(!tcy)tcy=tgt;tcy+=(tgt-tcy)*Math.min(1,dt*2.5);
  cam.y=Math.round(Math.min(Math.max(0,tcy),Math.max(0,WH*TS-H)));
  gt=CYC*(.46+.012*Math.sin(real*.1));
  drawSky();drawWorld();drawLight();
  gt=real;
  ctx.fillStyle='rgba(255,130,60,.09)';ctx.fillRect(0,0,W,H);
  const gt1=ctx.createLinearGradient(0,0,0,H*.42);gt1.addColorStop(0,'rgba(10,6,30,.6)');gt1.addColorStop(1,'rgba(10,6,30,0)');ctx.fillStyle=gt1;ctx.fillRect(0,0,W,H*.42);
  const gt2=ctx.createLinearGradient(0,H*.55,0,H);gt2.addColorStop(0,'rgba(10,6,30,0)');gt2.addColorStop(1,'rgba(10,6,30,.7)');ctx.fillStyle=gt2;ctx.fillRect(0,H*.55,W,H*.45);
  const sc=Math.max(1,Math.round(clamp(H*(land?.17:.13)/(28*K),1,4)*2)/2);
  const gya=px=>{const a=cam.x+px-5*K*sc,b=cam.x+px+5*K*sc;const c0=clamp(Math.floor(a/TS),0,WW-1),c1=clamp(Math.floor(b/TS),0,WW-1);let m=colTop[c0];for(let c=c0+1;c<=c1;c++)if(colTop[c]<m)m=colTop[c];return m*TS-cam.y};
  const ftar=colTop[cx]*TS-cam.y;
  if(!tfy)tfy=ftar;tfy+=(ftar-tfy)*Math.min(1,dt*6);
  const fy=Math.round(tfy),mx=Math.round(W*.5),step=34*K*sc;
  PC.hm='#ffcf2e';PC.hm2='#c8961c';PC.body='#e6ebf5';PC.tie='#d23a3a';
  const zx=mx-dir*step*1.5,slx=mx+dir*step*1.7,hop=Math.abs(Math.sin(real*5))*10*K*sc;
  const zt=gya(zx),st2=gya(slx);
  if(!tfz)tfz=zt;if(!tfs)tfs=st2;
  tfz+=(zt-tfz)*Math.min(1,dt*14);tfs+=(st2-tfs)*Math.min(1,dt*14);
  const fz=Math.round(Math.min(tfz,zt)),fs=Math.round(Math.min(tfs,st2));
  if(tsub==='main'){
  sprite(ZC,zx,fz,dir,real*2.2,true,sc);
  sprite(PC,mx,fy,dir,real*2.2,false,sc);
  {
    const sz=Math.round(TS*1.05);
    ctx.save();ctx.translate(mx-5.5*K*sc+(dir>0?8:3)*K*sc,fy-28*K*sc+15*K*sc);ctx.scale(dir*sc,sc);ctx.rotate(.5+Math.sin(real*4.4)*.35);
    ctx.drawImage(tileIcon(I.pick0),0,0,32,32,-sz/2,-sz,sz,sz);ctx.restore();
  }
  {
    const cx0=cam.x,cy0=cam.y;cam.x=0;cam.y=0;tmon.x=-.55;tmon.y=-.8-hop/TS*1.0;tmon.face=-dir;tmon.ground=hop<2;tmon.age=real;
    ctx.save();ctx.translate(slx,fs);ctx.scale(sc,sc);drawMon(tmon);ctx.restore();cam.x=cx0;cam.y=cy0;
  }
  }
  ctx.fillStyle='#ffe9b0';
  for(let i=0;i<38;i++){
    const x=((i*137.5+real*(6+i%5*3)*DPR)%W),y=H-((real*(12+i%7*5)*DPR+i*91)%H),a=.25+.35*Math.sin(real*3+i);
    ctx.globalAlpha=a<0?0:a;ctx.fillStyle=i%3?'#ffd54a':'#ff9a4a';const q=K*(1+i%2);ctx.fillRect(x,y,q,q);
  }
  ctx.globalAlpha=1;
  const ts=Math.min(W/4.8,H*(land?.2:.115),120*U),cxm=W/2,ty=Math.max(land?H*.17:H*.18,ts*1.15+SA.t+8*U);
  if(tsub==='main'){
    logo(cxm,ty,ts,real,true);
    ribbon(cxm,ty+ts*.78,Math.min(ts*.26,14*U),'DEEP DELVE');
    txt('회사 화단을 파서 법인카드를 찾는 채굴 게임',cxm,ty+ts*.78+Math.min(ts*.26,14*U)*2.1,Math.min(ts*.17,11*U),'#e8ecf8','center',true);
    const d=TDLG[Math.floor(real/3.4)%TDLG.length],age=real%3.4;
    if(age<3.1){
      const hy=fy-28*K*sc-4*K,nm=d[0]==='m'?'':d[0]==='z'?'경리팀 좀비':'영수증 슬라임';
      if(d[0]==='m')bubble(mx,hy,d[1],nm,age);else if(d[0]==='z')bubble(zx,hy,d[1],nm,age);else bubble(slx,fs-.8*TS*sc-hop-4*K,d[1],nm,age);
    }
  }else KV.logo(ctx,cxm,SA.t+H*.012,Math.min(W*.5,H*.2),real);
  const fb2=Math.round(42*U);
  ibtn(W-SA.r-fb2-10*U,SA.t+10*U,fb2,fb2,'#26263a','fs','',0,'full',0);
  if(tsub==='main'){
    const pul=1+Math.sin(real*4)*.025;let bb=0;
    if(land){
      const bh=Math.round(52*U),sw=Math.min(W*.34,270*U),tw=Math.min(W*.2,160*U),gp=14*U,x=cxm-(sw+tw+gp)/2,y=Math.min(H*.76,H-bh-26*U-SA.b);
      ibtn(x-(sw*pul-sw)/2,y-(bh*pul-bh)/2,sw*pul,bh*pul,'#3fa352','play','시작하기',19*U,'start',0);
      ibtn(x+sw+gp,y,tw,bh,'#4a4a68','gear','설정',16*U,'set',0);bb=y+bh;
    }else{
      const bw=Math.min(W*.76,300*U),bh=Math.round(60*U);let y=H*.6;
      ibtn(cxm-bw*pul/2,y-(bh*pul-bh)/2,bw*pul,bh*pul,'#3fa352','play','시작하기',21*U,'start',0);y+=bh+14*U;
      ibtn(cxm-bw/2,y,bw,Math.round(48*U),'#4a4a68','gear','설정',16*U,'set',0);bb=y+48*U;
    }
    if(bb+6*U<H-SA.b-74*U){
      const items=showTouch()?[['dpad','이동'],['pick','탭 캐기'],['jump','점프'],['sword','공격']]:[['dpad','WASD'],['pick','클릭'],['jump','Space'],['sword','F']];
      const cw=Math.min(W/4.4,92*U),by=H-SA.b-52*U,x1=cxm-cw*2;
      for(let i=0;i<4;i++){
        const mx2=x1+cw*(i+.5);
        ics(items[i][0],mx2-9*U,by-20*U,18*U,'#cfd8ee');
        txt(items[i][1],mx2,by+10*U,Math.min(10*U,cw/(items[i][1].length*.9)),'#cfd8ee','center',true);
      }
    }
    txt('© 법카가 땅에 묻혔다',cxm,H-SA.b-12*U,9*U,'rgba(220,226,244,.6)','center',false);
    return;
  }
  drawSlots(cxm,ty);
}
function closeSet(){setOpen=false;saveCfg()}
