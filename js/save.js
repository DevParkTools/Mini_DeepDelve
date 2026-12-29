'use strict';
function saveCfg(){try{localStorage.setItem(CFGKEY,JSON.stringify(CFG))}catch(e){}}
function save(){
  if(state!=='play')return;
  try{
    localStorage.setItem(slotKey(slot),JSON.stringify({s:seed,g:gt,x:P.x,y:P.y,hp:P.hp,mx:P.max,sel:sel,k:kills,sx:spawn.x,sy:spawn.y,inv:bag.map(s=>s?[s.id,s.n]:0),eq:eq,co:coins,st:stats,qd:qdone,bc:beacons,np:npc.on,pt:ptime,rs:P.rs,xp:xp,w:encArr(tiles),sn:encArr(seen)}));
    const m={d:dayNo()+1,mx:P.max,dp:stats.depth,pt:Math.floor(ptime),co:coins,bo:stats.bosses,ts:Date.now()};
    localStorage.setItem(slotKey(slot)+'_m',JSON.stringify(m));slotMeta[slot]=m;
  }catch(e){}
}
function load(i){
  try{
    const d=JSON.parse(localStorage.getItem(slotKey(i)));
    if(!d||!d.w)return false;
    resetAll();slot=i;
    decArr(d.w,tiles);if(d.sn)decArr(d.sn,seen);
    recomputeTop();
    seed=d.s;gt=d.g;spawn={x:d.sx,y:d.sy};P.max=d.mx||100;resetPlayer(spawn);
    P.x=d.x;P.y=d.y;P.hp=clamp(d.hp,1,P.max);sel=clamp(d.sel|0,0,7);kills=d.k|0;ptime=d.pt||0;P.rs=d.rs||null;
    d.inv.forEach((s,i)=>{if(s&&i<32&&IT[s[0]])bag[i]={id:s[0],n:s[1]}});
    (d.eq||[]).forEach((v,i)=>{if(i<4&&IT[v])eq[i]=v});
    coins=d.co|0;
    if(d.st)for(const k in stats)if(typeof d.st[k]==='number')stats[k]=d.st[k];
    if(d.qd)qdone=d.qd.length<QS.length?QS.map((_,i)=>i>=EQN&&!!d.qd[i-EQN]):QS.map((_,i)=>!!d.qd[i]);
    xp=d.xp|0;rankI=rankOf(xp);
    beacons=Array.isArray(d.bc)?d.bc:[];
    npc.home=spawn.x;if(d.np){npc.on=true;npc.x=spawn.x+4;npc.y=spawn.y-.5;npc.vx=0;npc.vy=0}
    state='play';snapCam();fadeA=1;lastDay=-1;hpTrail=P.hp;return true;
  }catch(e){return false}
}
function checkSave(){
  try{
    if(!localStorage.getItem(slotKey(0))&&localStorage.getItem(SAVEKEY)){localStorage.setItem(slotKey(0),localStorage.getItem(SAVEKEY))}
    for(let i=0;i<3;i++){
      slotMeta[i]=null;
      if(!localStorage.getItem(slotKey(i)))continue;
      let m=null;try{m=JSON.parse(localStorage.getItem(slotKey(i)+'_m'))}catch(e){}
      slotMeta[i]=m||{d:1,mx:100,dp:0,pt:0,co:0,bo:0,ts:0};
    }
  }catch(e){}
}
function delSlot(i){try{localStorage.removeItem(slotKey(i));localStorage.removeItem(slotKey(i)+'_m')}catch(e){}slotMeta[i]=null}
function slotBox(x,y,s,st,selc){
  box(x,y,s,s,selc?'#4a4a7a':'#26263a',selc?'#ffd54a':'#0a0a14');
  if(st){
    const p=Math.round(s*.14);icon(st.id,x+p,y+p,s-p*2);
    if(st.n>1)txt(String(st.n),x+s-4*U,y+s-8*U,11*U,'#fff','right',true);
  }
}
function drawSlots(cxm,ty){
  const land=W>H*1.2,hh=land?H*.2:H*.15,cw=Math.min(W-16*U,520*U),top=Math.max(SA.t+hh,H*.14)+6*U,bot=H-SA.b-66*U,ch=Math.min(100*U,(bot-top)/3-8*U),x=cxm-cw/2;
  for(let i=0;i<3;i++){
    const y=top+i*(ch+8*U),m=slotMeta[i];
    ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(x,y+3*DPR,cw,ch);
    box(x,y,cw,ch,m?'#26304a':'#1e1e30','#0a0a14');
    const ps=ch-16*U,px=x+8*U,py=y+8*U;
    box(px,py,ps,ps,m?'#3a6aa8':'#2a2a40','#0a0a14');
    if(m)ics('hat',px+ps*.2,py+ps*.2+Math.sin(gt*3+i)*2*U,ps*.6,'#ffcf2e');else ics('plus',px+ps*.3,py+ps*.3,ps*.4,'#5a5a7a');
    ctx.fillStyle='#ffd54a';ctx.fillRect(px,py,Math.round(16*U),Math.round(16*U));txt(String(i+1),px+8*U,py+8*U,11*U,'#1a1020','center',true);
    const tx=px+ps+12*U,bwid=Math.min(110*U,cw*.3),bx=x+cw-bwid-10*U;
    if(m){
      const pm=Math.floor(m.pt/60),r1=y+ch*.3,r2=y+ch*.55,r3=y+ch*.8,sz=11*U;
      txt('이어하기 가능',tx,r1,11*U,'#9af0a0','left',true);
      let cx2=tx;
      cx2+=chip('sun',m.d+'일',cx2,r2,'#e8e8f4',sz)+10*U;
      cx2+=chip('heart',String(m.mx),cx2,r2,'#ff8a8a',sz)+10*U;
      chip('depth',m.dp+'m',cx2,r2,'#9ad0ff',sz);
      cx2=tx;
      cx2+=chip('coin',String(m.co),cx2,r3,'#ffd54a',sz)+10*U;
      cx2+=chip('clock',Math.floor(pm/60)+'h '+(pm%60)+'m',cx2,r3,'#cfd8ee',sz)+10*U;
      if(m.bo)chip('skull','처치',cx2,r3,'#ff6a8a',sz);
      const bh=(ch-24*U)/2;
      ibtn(bx,y+8*U,bwid,bh,'#3fa352','play','이어하기',12*U,'slotgo',i);
      const armed=delArm===i;
      ibtn(bx,y+16*U+bh,bwid,bh,armed?'#c03a3a':'#5a3a3a','trash',armed?'확인':'',11*U,'slotdel',i);
    }else{
      txt('빈 슬롯',tx,y+ch*.38,13*U,'#8a94ac','left',true);
      txt('새 화단을 고르세요',tx,y+ch*.66,10*U,'#6a7490','left',false);
      const bh=ch-20*U;
      ibtn(bx,y+10*U,bwid,bh,'#2e6aa8','plus','새 수색',13*U,'slotgo',i);
    }
  }
  const bw=Math.min(180*U,W*.5),bh=Math.round(42*U);
  ibtn(cxm-bw/2,H-SA.b-bh-14*U,bw,bh,'#4a4a68','back','뒤로',14*U,'back',0);
}
