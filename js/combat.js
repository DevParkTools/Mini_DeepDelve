'use strict';
function hurtPlayer(d,fx,raw,src){
  if(P.dead)return;
  if(!raw){
    if(P.iv>0)return;
    d=Math.max(1,d-curDef());P.iv=1;P.vx=(P.x+P.w/2<fx?-1:1)*7;P.vy=-7;
  }
  P.hp-=d;P.regen=0;P.cause=src||P.cause;
  sfx('hurt');pop(P.x,P.y-.4,'-'+d,'#ff5a5a');
  hitStop=Math.max(hitStop,.07);shake=Math.max(shake,.18);
  if(!P.sayT||Math.random()<.4){P.say=pick(HURTQ);P.sayT=1.2}
  if(P.hp<=0){P.hp=0;P.dead=true;P.deadT=0;P.epi=pick(EPI[P.cause]||EPI['']);P.tn=pick(TAUNT);vib([80,40,120]);sfx('die');useDown=false;P.say='';hitStop=.15}
}
function shoot(kind,x,y,vx,vy,dmg,from,life){projs.push({kind,x,y,vx,vy,dmg,from,life:life||3,age:0})}
function fireBow(id,wx,wy){
  if(bowCD>0||P.dead)return;
  if(count(I.arrow)<=0){if(useCD<=0){toast('화살이 없다','sword');useCD=1;sfx('no')}return}
  bowCD=.42;take(I.arrow,1);
  const cx=P.x+P.w/2,cy=P.y+.7;
  let dx=wx-cx,dy=wy-cy;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
  shoot('arrow',cx,cy,dx*26,dy*26,IT[id].dm+4,'p',2.5);
  P.face=dx<0?-1:1;sfx('shoot');
}
function throwBomb(wx,wy){
  if(P.dead)return;
  if(count(I.bomb)<=0){useCD=.5;return}
  take(I.bomb,1);useCD=.6;
  const cx=P.x+P.w/2,cy=P.y+.5;
  let dx=wx-cx,dy=wy-cy;const l=Math.hypot(dx,dy)||1,sp=clamp(l*1.5,6,15);
  shoot('bomb',cx,cy,dx/l*sp,dy/l*sp-4,0,'p',1.7);
  P.face=dx<0?-1:1;sfx('swing');
}
function castHook(wx,wy){
  const cx=P.x+P.w/2,cy=P.y+.7;let dx=wx-cx,dy=wy-cy;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
  for(let s=.6;s<=13;s+=.25){const x=cx+dx*s,y=cy+dy*s;if(isSolid(Math.floor(x),Math.floor(y))){P.hk={x:Math.floor(x)+.5,y:Math.floor(y)+.5,t:0};sfx('swing');useCD=.25;return}}
  useCD=.4;toast('손이 닿지 않습니다');sfx('no');
}
function quickAttack(){
  const s=bag[sel];
  if(s&&IT[s.id].k==='w'){
    let tx2=P.x+P.w/2+P.face*8,ty2=P.y+.7;
    const m=nearestMon(14);
    if(m){tx2=m.x+m.w/2;ty2=m.y+m.h/2}
    else if(hasMouse&&!touchMode){tx2=(mouseX+cam.x)/TS;ty2=(mouseY+cam.y)/TS}
    fireBow(s.id,tx2,ty2);return;
  }
  let best=0,bd=0;
  for(const q of bag)if(q&&IT[q.id].k==='s'&&IT[q.id].dm>bd){bd=IT[q.id].dm;best=q.id}
  if(!best)return;
  let dir=P.face;
  if(touchMode){const nm=nearestMon(3.5);if(nm)dir=nm.x+nm.w/2<P.x+P.w/2?-1:1}
  if(hasMouse&&!touchMode)dir=((mouseX+cam.x)/TS<P.x+P.w/2)?-1:1;
  startSwing(best,dir);
}
function swingHit(){
  const it=IT[P.swItem],reach=it.rc||2.4,f=P.face,cx=P.x+P.w/2;
  const x0=f>0?cx-.2:cx-reach,x1=f>0?cx+reach:cx+.2,y0=P.y-.6,y1=P.y+P.h+.3;
  for(const m of mons){
    if(m.dead||P.swHit.includes(m))continue;
    if(m.x<x1&&m.x+m.w>x0&&m.y<y1&&m.y+m.h>y0){P.swHit.push(m);hitMon(m,Math.round(it.dm*(.9+Math.random()*.2)),f)}
  }
}
function dmgMon(m,d,dir){
  m.hp-=d;m.fl=.14;pop(m.x+m.w/2-.2,m.y-.3,String(d),'#fff2a0');sfx('hit');
  if(d>=15||Math.random()<.25)pop(m.x+m.w/2+rr(-.5,.5),m.y-.9,pick(HITQ),'#ffffff',1);
  hitStop=Math.max(hitStop,m.type==='boss'?.05:.035);
  if(Math.random()<.3){m.say=pick(['아야!','살려 주세요','내 카드!','그거 식대예요','사유서 쓸게요','총무팀 불러 줘']);m.sayT=1.2}
  if(m.type!=='boss'&&dir){m.vx=dir*7;m.vy=-5;m.stun=.22}
  if(m.hp<=0)killMon(m);
}
function hitMon(m,d,dir){
  dmgMon(m,d,dir);
  if(m.dead&&m.hp>0)return;
  const ru=eq[3]?IT[eq[3]].rune:'';
  if(ru==='fire'){m.burn=4;m.bt=.3}
  else if(ru==='ice'&&m.type!=='boss'){m.slow=3;spark(m.x+m.w/2,m.y+m.h/2,'#8ae8ff',4)}
  else if(ru==='thunder'){
    let c=0;
    for(const o of mons){
      if(o===m||o.dead||c>=2)continue;
      if(Math.hypot(o.x-m.x,o.y-m.y)<5.5){c++;bolts.push({x1:m.x+m.w/2,y1:m.y+m.h/2,x2:o.x+o.w/2,y2:o.y+o.h/2,t:.25});dmgMon(o,Math.max(1,Math.round(d*.6)),0)}
    }
  }
}
function killMon(m){
  if(m.dead)return;
  pop(m.x+m.w/2,m.y-.6,pick(KILLQ),'#ffd54a',1);hitStop=Math.max(hitStop,m.type==='boss'?.2:.06);shake=Math.max(shake,m.type==='boss'?.6:.15);if(Math.random()<.35){P.say=pick(OWNQ);P.sayT=1.4}
  m.dead=true;kills++;stats.kills++;addXp(m.type==='boss'?300:4);vib(m.type==='boss'?[60,40,100]:10);sfx(m.type==='boss'?'bossdie':'kill');
  const mx=m.x+m.w/2,my=m.y+m.h/2;
  spark(mx,my,m.type==='boss'?'#c04080':'#ffffff',m.type==='boss'?30:12);
  if(m.type==='boss'){
    stats.bosses++;giveCoins(250);gain(I.xbar,6);gain(I.gbar,8);gain(I.potion_heal,3);
    gain(I[['rune_fire','rune_ice','rune_thunder'][(Math.random()*3)|0]],1);
    banner('감사 종료. 지적 사항 없음','예산 증액 성공!','#ffd54a');
  }else{
    const c=COINV[m.type];if(c&&Math.random()<.8)giveCoins(Math.round((c[0]+((Math.random()*(c[1]-c[0]+1))|0))*(voidNight()?1.6:1)));
    if(m.type==='slime'&&Math.random()<.7)gain(I.gel,1+((Math.random()*2)|0));
    const r=Math.random();
    if(r<.08)gain(I.potion_heal,1);else if(r<.3)gain(I.torch,2);
  }
  checkQuests();
}
function explode(x,y){
  sfx('explode');shake=.4;
  const R=3.4;
  for(let j=Math.floor(y-R);j<=Math.ceil(y+R);j++)for(let i=Math.floor(x-R);i<=Math.ceil(x+R);i++){
    if(i<2||i>=WW-2||j<2||j>=WH-3||Math.hypot(i+.5-x,j+.5-y)>R)continue;
    const t=tiles[j*WW+i];
    if(t===0||t===T.BEDROCK||t===T.WATER||t===T.LAVA)continue;
    breakTile(i,j,true);
  }
  spark(x,y,'#ffb030',22);spark(x,y,'#ffffff',10);
  for(const m of mons){const d=Math.hypot(m.x+m.w/2-x,m.y+m.h/2-y);if(d<5&&!m.dead)dmgMon(m,Math.max(1,Math.round(60*(1-d/6))),m.x+m.w/2<x?-1:1)}
  const pd=Math.hypot(P.x+P.w/2-x,P.y+P.h/2-y);
  if(pd<4.6&&!P.dead)hurtPlayer(Math.max(1,Math.round(45*(1-pd/5.5))),x,false,'bomb');
}
function quickHeal(){if(count(I.potion_heal)>0)drink();else toast('치유 물약이 없다','potion')}
function hitAnyMon(p){for(const m of mons){if(m.dead)continue;if(p.x>m.x-.2&&p.x<m.x+m.w+.2&&p.y>m.y-.2&&p.y<m.y+m.h+.2)return m}return null}
function hit(x,y){for(let k=rn-1;k>=0;k--){const o=pool[k];if(x>=o.x&&x<o.x+o.w&&y>=o.y&&y<o.y+o.h)return o}return null}
function shareDeath(){
  const t=(P.epi||'쓰러졌다')+' — 법카가 땅에 묻혔다 / 지하 '+Math.max(0,Math.round(P.y-SURF))+'m';
  try{
    if(navigator.share)navigator.share({title:'법카가 땅에 묻혔다',text:t,url:location.href}).catch(()=>{});
    else if(navigator.clipboard)navigator.clipboard.writeText(t+' '+location.href).then(()=>toast('복사했다','check')).catch(()=>{});
  }catch(_){}
}
