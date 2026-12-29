'use strict';
function auInit(){
  if(AU.ctx){if(AU.ctx.state==='suspended')AU.ctx.resume();return}
  try{
    const C=window.AudioContext||window.webkitAudioContext;
    AU.ctx=new C();
    AU.master=AU.ctx.createGain();AU.master.gain.value=AU.muted?0:.8;AU.master.connect(AU.ctx.destination);
    AU.mus=AU.ctx.createGain();AU.mus.gain.value=.16*CFG.bgm;AU.mus.connect(AU.master);
    AU.sfx=AU.ctx.createGain();AU.sfx.gain.value=.5*CFG.sfx;AU.sfx.connect(AU.master);
    const n=AU.ctx.sampleRate;AU.nb=AU.ctx.createBuffer(1,n,n);
    const d=AU.nb.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
    AU.next=AU.ctx.currentTime+.1;
    setInterval(auTick,40);
    if(AU.ctx.state==='suspended')AU.ctx.resume();
  }catch(e){AU.ctx=null}
}
function tone(f,t,d,type,v,dest,f2){
  const c=AU.ctx,o=c.createOscillator(),g=c.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);
  if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g);g.connect(dest);o.start(t);o.stop(t+d+.03);
}
function auTick(){
  const c=AU.ctx;if(!c||c.state!=='running')return;
  const m=MODES[AU.mode]||MODES.day;
  while(AU.next<c.currentTime+.18){
    const st=AU.step,t=AU.next,dur=60/m.bpm/2;
    const root=m.roots[Math.floor(st/8)%m.roots.length],idx=m.arp[st%8];
    if(Math.random()>m.skip){const semi=root+m.sc[idx%m.sc.length]+12*Math.floor(idx/m.sc.length);tone(220*Math.pow(2,semi/12),t,dur*1.8,m.w,.5,AU.mus)}
    if(st%4===0)tone(110*Math.pow(2,root/12),t,dur*3.5,'sine',.9,AU.mus);
    if(st%8===0)tone(220*Math.pow(2,root/12),t,dur*7,'triangle',.18,AU.mus);
    if(m.drum){if(st%4===0)tone(150,t,.12,'sine',.8,AU.mus,45);noise(t,.04,.25,AU.mus,7000,1)}
    AU.next+=dur;AU.step++;
  }
}
function sfx(n){
  if(!AU.ctx||AU.muted||AU.ctx.state!=='running')return;
  const c=AU.ctx,t=c.currentTime,o=AU.sfx;
  const lim={dig:.09,swing:.1,hit:.05,jump:.08,place:.05,coin:.06,splash:.3};
  if(lim[n]){if(t-(AU.last[n]||0)<lim[n])return;AU.last[n]=t}
  switch(n){
    case'dig':noise(t,.07,.7,o,400+Math.random()*300,1.2);tone(120,t,.06,'square',.12,o);break;
    case'break':noise(t,.14,.8,o,250,1);tone(90,t,.12,'square',.2,o,50);break;
    case'place':tone(200,t,.07,'square',.22,o,140);break;
    case'swing':noise(t,.12,.35,o,1800,.7);break;
    case'hit':noise(t,.1,.6,o,900,1);tone(180,t,.1,'sawtooth',.25,o,120);break;
    case'hurt':tone(300,t,.25,'sawtooth',.35,o,90);break;
    case'jump':tone(260,t,.12,'square',.12,o,520);break;
    case'craft':tone(523,t,.12,'triangle',.4,o);tone(659,t+.08,.12,'triangle',.4,o);tone(784,t+.16,.18,'triangle',.4,o);break;
    case'kill':tone(500,t,.16,'square',.2,o,900);break;
    case'potion':tone(400,t,.25,'sine',.4,o,900);break;
    case'no':tone(140,t,.12,'square',.2,o,100);break;
    case'tick':tone(880,t,.05,'square',.15,o);break;
    case'boss':tone(70,t,1.2,'sawtooth',.5,o,40);noise(t,1,.4,o,200,1);break;
    case'bossdie':for(let i=0;i<6;i++)tone(300+i*120,t+i*.1,.3,'triangle',.4,o);break;
    case'die':tone(300,t,.8,'triangle',.45,o,60);break;
    case'shoot':tone(700,t,.1,'triangle',.2,o,300);noise(t,.05,.2,o,2500,1);break;
    case'explode':noise(t,.6,1,o,120,.6);tone(80,t,.5,'sawtooth',.5,o,30);break;
    case'chest':tone(440,t,.1,'triangle',.3,o);tone(660,t+.08,.1,'triangle',.3,o);tone(880,t+.16,.2,'triangle',.3,o);break;
    case'coin':tone(1200,t,.06,'square',.1,o);tone(1600,t+.05,.1,'square',.1,o);break;
    case'quest':[523,659,784,1047].forEach((f,i)=>tone(f,t+i*.09,.2,'triangle',.4,o));break;
    case'star':tone(1800,t,.8,'sine',.3,o,300);break;
    case'splash':noise(t,.25,.5,o,1200,.8);break;
    case'tp':tone(300,t,.4,'sine',.4,o,1200);break;
  }
}
function applyAudio(){if(AU.mus)AU.mus.gain.value=.16*CFG.bgm;if(AU.sfx)AU.sfx.gain.value=.5*CFG.sfx}
function toggleMute(){AU.muted=!AU.muted;if(AU.master)AU.master.gain.value=AU.muted?0:.8;try{localStorage.setItem(MUTEKEY,AU.muted?'1':'0')}catch(e){}}
function musicMode(){
  if(state==='title')return'title';
  if(mons.some(m=>m.type==='boss'&&!m.dead))return'boss';
  const px=clamp(Math.floor(P.x),0,WW-1);
  if(P.y>colTop[px]+9)return'cave';
  if(isNight())return'night';
  const b=biomeAt(px);
  return b===1?'snow':b===2?'desert':'day';
}
