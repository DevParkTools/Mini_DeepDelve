'use strict';
const cv=document.getElementById('c');
const ctx=cv.getContext('2d',{alpha:false});
const slotKey=i=>SAVEKEY+'_s'+i;
try{Object.assign(CFG,JSON.parse(localStorage.getItem(CFGKEY)||'{}'))}catch(e){}
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const approach=(v,t,d)=>v<t?Math.min(t,v+d):Math.max(t,v-d);
const rr=(a,b)=>a+Math.random()*(b-a);
const mixc=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const rgb=c=>'rgb('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+')';
let saEl=null;
let W=1,H=1,DPR=1,K=2,TS=32,U=1,lc=null,lx=null,li=null,lv=null,ld=null,lw=1,lh=1;
const T={},SOL=new Uint8Array(TL.length),OPQ=new Uint8Array(TL.length),LT=new Float32Array(TL.length),TD=[];
TL.forEach((r,i)=>{T[r[0]]=i;SOL[i]=r[4];OPQ[i]=r[5];LT[i]=r[6];TD.push({h:r[1],tm:r[2],dk:r[3],c:r[7],d:0})});
reg('dirt',{n:'흙',k:'b',t:T.DIRT});
reg('stone',{n:'돌',k:'b',t:T.STONE});
reg('plank',{n:'판자',k:'b',t:T.PLANK});
reg('sand',{n:'모래',k:'b',t:T.SAND});
reg('snow',{n:'눈',k:'b',t:T.SNOW});
reg('ice',{n:'얼음',k:'b',t:T.ICE});
reg('glass',{n:'유리',k:'b',t:T.GLASS});
reg('obsidian',{n:'흑요석',k:'b',t:T.OBSIDIAN});
reg('torch',{n:'횃불',k:'b',t:T.TORCH});
reg('workbench',{n:'작업대',k:'b',t:T.WORKBENCH});
reg('furnace',{n:'화로',k:'b',t:T.FURNACE});
reg('beacon',{n:'회사 비콘',k:'b',t:T.BEACON});
reg('wood',{n:'목재',k:'m',tex:T.TRUNK});
reg('coal',{n:'석탄',k:'m',tex:T.COAL});
reg('copper_ore',{n:'구리 광석',k:'m',tex:T.COPPER});
reg('iron_ore',{n:'철 광석',k:'m',tex:T.IRON});
reg('gold_ore',{n:'금 광석',k:'m',tex:T.GOLD});
reg('crystal_ore',{n:'수정 원석',k:'m',tex:T.CRYSTAL});
reg('star_shard',{n:'별조각',k:'m',ic:'shard',pc:{y:'#fff3a0',w:'#ffffff'}});
reg('cbar',{n:'구리 주괴',k:'m',ic:'bar',pc:{c:'#e08a4a',d:'#8a4a22'}});
reg('ibar',{n:'철 주괴',k:'m',ic:'bar',pc:{c:'#e6e8ef',d:'#8d93a8'}});
reg('gbar',{n:'금 주괴',k:'m',ic:'bar',pc:{c:'#ffd54a',d:'#c58d12'}});
reg('xbar',{n:'수정 주괴',k:'m',ic:'bar',pc:{c:'#8ff4ff',d:'#2aa7c9'}});
reg('gel',{n:'젤',k:'m',ic:'gel',pc:{g:'#6adf8a',h:'#d8ffe0',d:'#2f9a4b'}});
reg('flower',{n:'꽃',k:'m',ic:'flower',pc:{r:'#ff5a8a',y:'#ffe04a',g:'#3a9a3a'}});
reg('shroom',{n:'발광 버섯',k:'m',ic:'shroom',pc:{c:'#4af0b0',w:'#c8fff0',d:'#1a9a70',s:'#d8d0c0'}});
reg('arrow',{n:'화살',k:'m',ic:'arrow',pc:{c:'#c8ccd8',d:'#6a6e7c',b:'#a0703a',f:'#e8e8e8'}});
reg('pick0',{n:'낡은 모종삽',k:'p',pw:1,sp:1,tier:'old'});
[['wood','나무',2,1.5],['copper','구리',2,2.4],['iron','철',3,3.4],['gold','금',4,4.4],['crystal','수정',5,5.8]].forEach(a=>reg('pick_'+a[0],{n:a[1]+' 삽',k:'p',pw:a[2],sp:a[3],tier:a[0]}));
reg('sw0',{n:'낡은 칼',k:'s',dm:5,rc:2.1,tier:'old',wave:0});
[['wood','나무',8,2.3,0],['copper','구리',11,2.4,0],['iron','철',15,2.5,0],['gold','금',20,2.6,0],['crystal','수정',28,3,1],['star','별빛',38,3.2,2]].forEach(a=>reg('sw_'+a[0],{n:a[1]+' 검',k:'s',dm:a[2],rc:a[3],tier:a[0],wave:a[4]}));
[['wood','나무',7],['iron','철',11],['gold','금',16]].forEach(a=>reg('bow_'+a[0],{n:a[1]+' 활',k:'w',dm:a[2],tier:a[0]}));
['copper','iron','gold','crystal'].forEach((t,i)=>{
  const nm={copper:'구리',iron:'철',gold:'금',crystal:'수정'}[t];
  reg('h_'+t,{n:nm+' 투구',k:'a',slot:0,df:[1,2,3,4][i],tier:t,ic:'hm'});
  reg('b_'+t,{n:nm+' 갑옷',k:'a',slot:1,df:[2,3,5,7][i],tier:t,ic:'cp'});
  reg('l_'+t,{n:nm+' 각반',k:'a',slot:2,df:[1,2,3,4][i],tier:t,ic:'lg'});
});
reg('rune_fire',{n:'화염 룬',k:'r',rune:'fire',ic:'ru',pc:{c:'#5a5f78',d:'#2a2d40',g:'#ff8a30'}});
reg('rune_ice',{n:'빙결 룬',k:'r',rune:'ice',ic:'ru',pc:{c:'#5a5f78',d:'#2a2d40',g:'#8ae8ff'}});
reg('rune_thunder',{n:'번개 룬',k:'r',rune:'thunder',ic:'ru',pc:{c:'#5a5f78',d:'#2a2d40',g:'#ffe84a'}});
reg('potion_heal',{n:'치유 물약',k:'h',ic:'po',pc:{c:'#cfe8ff',d:'#4a6a8a',r:'#e53a4a',b:'#a8743a'}});
reg('potion_speed',{n:'속도 물약',k:'q',buff:'speed',dur:90,ic:'po',pc:{c:'#cfe8ff',d:'#4a6a8a',r:'#3ae0ff',b:'#a8743a'}});
reg('potion_vision',{n:'야시 물약',k:'q',buff:'vision',dur:120,ic:'po',pc:{c:'#cfe8ff',d:'#4a6a8a',r:'#f0e84a',b:'#a8743a'}});
reg('bomb',{n:'폭탄',k:'t',ic:'bo',pc:{d:'#2a2a35',h:'#8a8a9a',y:'#ffb030'}});
reg('hook',{n:'갈고리',k:'g',ic:'hk',pc:{g:'#d8dce8',d:'#6a6a7a',b:'#a8743a'}});
reg('charm',{n:'감사팀 호출 벨',k:'u',ic:'ch',pc:{g:'#ffd54a',d:'#3a1a5a',w:'#efe6ff',i:'#7a3be0',p:'#140a24'}});
TD.forEach(t=>{t.d=t.dk?I[t.dk]:0});
rc('plank',4,0,[['wood',1]]);
rc('workbench',1,0,[['plank',10]]);
rc('torch',4,0,[['wood',1],['coal',1]]);
rc('bomb',3,0,[['gel',3],['coal',2]]);
rc('furnace',1,'wb',[['stone',20],['torch',3],['plank',4]]);
rc('pick_wood',1,'wb',[['plank',8]]);
rc('sw_wood',1,'wb',[['plank',7]]);
rc('bow_wood',1,'wb',[['plank',10]]);
rc('arrow',15,'wb',[['wood',1],['stone',1]]);
rc('glass',2,'fu',[['sand',2]]);
rc('cbar',1,'fu',[['copper_ore',3]]);
rc('ibar',1,'fu',[['iron_ore',4]]);
rc('gbar',1,'fu',[['gold_ore',4]]);
rc('xbar',1,'fu',[['crystal_ore',4]]);
[['copper','cbar',8,6,0,6,10,8],['iron','ibar',10,8,8,8,12,10],['gold','gbar',10,8,8,10,14,12],['crystal','xbar',12,10,0,10,14,12]].forEach(a=>{
  const b=a[1];
  rc('pick_'+a[0],1,'wb',[['plank',4],[b,a[2]]]);
  rc('sw_'+a[0],1,'wb',[['plank',3],[b,a[3]]]);
  if(a[4])rc('bow_'+a[0],1,'wb',[['plank',4],[b,a[4]]]);
  rc('h_'+a[0],1,'wb',[[b,a[5]]]);
  rc('b_'+a[0],1,'wb',[[b,a[6]]]);
  rc('l_'+a[0],1,'wb',[[b,a[7]]]);
});
rc('sw_star',1,'wb',[['star_shard',15],['xbar',6]]);
rc('potion_heal',1,'wb',[['gel',4],['flower',2]]);
rc('potion_speed',1,'wb',[['flower',3],['gel',2]]);
rc('potion_vision',1,'wb',[['shroom',3],['glass',1]]);
rc('rune_fire',1,'fu',[['coal',10],['cbar',3]]);
rc('rune_ice',1,'fu',[['snow',20],['ibar',3]]);
rc('rune_thunder',1,'fu',[['xbar',2],['gbar',3]]);
rc('beacon',1,'fu',[['xbar',3],['gbar',2]]);
rc('hook',1,'wb',[['ibar',6],['plank',4]]);
rc('charm',1,'wb',[['xbar',6],['gbar',4],['ibar',4]]);
const tileIcon=id=>{
  if(ICON[id])return ICON[id];
  const t=IT[id].t||IT[id].tex;
  if(!BI[t]){const c=document.createElement('canvas');c.width=32;c.height=32;const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';const sb=TEXB[t]&&TEXB[t][0]||TEX[t][0];g.drawImage(sb,0,0,sb.width,sb.height,0,0,32,32);BI[t]=c}
  return BI[t];
};
const tiles=new Uint8Array(WW*WH),seen=new Uint8Array(WW*WH),colTop=new Int16Array(WW);
const getT=(x,y)=>x<0||x>=WW||y>=WH?T.BEDROCK:y<0?0:tiles[y*WW+x];
const isSolid=(x,y)=>SOL[getT(x,y)]===1;
const biomeAt=x=>x<100?1:x>=380?2:0;
try{AU.muted=localStorage.getItem(MUTEKEY)==='1'}catch(e){}
const bag=new Array(32).fill(null);
let sel=0,invOpen=false,invTab=0,craftScroll=0,listG=null;
let xp=0,rankI=0,combo=0,comboT=0,jbuf=0,jprev=false;
const vib=n=>{if(CFG.vib&&navigator.vibrate){try{navigator.vibrate(n)}catch(e){}}};
let hitStop=0,fadeA=1,banEnd=0,banS='',banSub='',banC='#ffd54a',lastDay=-1,hpTrail=100;
const pick=a=>a[(Math.random()*a.length)|0];
let qdone=[];
let beacons=[],coins=0,tpCD=0,bowCD=0,starT=10,nearI=null,liqT=0,questT=0,lastTx=-1,lastTy=-1,shake=0;
let state='title',seed=1,gt=CYC*.2,spawn={x:240,y:30},kills=0,toastS='',toastT=0,spawnT=2,saveT=20,useCD=0,hasSave=false;
let touchMode=('ontouchstart' in window)||(navigator.maxTouchPoints>0),hasMouse=false,pk={id:1,n:0,t:-9};
let jx=0,jy=0,joyId=-1,joyBX=0,joyBY=0,useDown=false,useX=0,useY=0,rightDown=false,jumpBtn=false,atkBtn=false,mouseX=0,mouseY=0;
let slot=0,ptime=0,rain=0,rainT=30,rainA=0,vnLast=false,setOpen=false,setScroll=0,tsub='main',delArm=-1;
const dayNo=()=>Math.floor(gt/CYC);
const voidNight=()=>isNight()&&dayNo()%5===4;
const daylight=()=>clamp(.5+.75*Math.cos(Math.PI*2*((gt/CYC)%1-.25)),0,1);
const isNight=()=>daylight()<.3;
let toastI='';
const rankOf=v=>{let r=0;for(let i=1;i<RANKS.length;i++)if(v>=RANKS[i][1])r=i;return r};
const canCraft=r=>(r.st!=='wb'||near.wb)&&(r.st!=='fu'||near.fu)&&r.i.every(([id,n])=>count(id)>=n);
const QS=[
{n:'화단 나무 정리',d:'목재 3개 (총무팀 몰래)',k:'wood',g:3,t:'코인 15',rw:()=>giveCoins(15)},
{n:'급한 대로 만들기',d:'아무거나 1번 제작',k:'crafts',g:1,t:'횃불 5개',rw:()=>gain(I.torch,5)},
{n:'카드인 줄 알았다',d:'광석 3개 (전부 카드가 아니었다)',k:'ore',g:3,t:'코인 30',rw:()=>giveCoins(30)},
{n:'조금만 더 깊이',d:'지하 15m (하수관 조심)',k:'depth',g:15,t:'치유 물약 1개',rw:()=>gain(I.potion_heal,1)},
{n:'화단 정비 핑계',d:'목재 20개 (조경 작업이라고 우긴다)',k:'wood',g:20,t:'화살 30개',rw:()=>gain(I.arrow,30)},
{n:'총무팀 소질',d:'제작 6번',k:'crafts',g:6,t:'횃불 10개',rw:()=>gain(I.torch,10)},
{n:'부업 시작',d:'광석 40개 (카드보다 먼저 나왔다)',k:'ore',g:40,t:'치유 물약 2개',rw:()=>gain(I.potion_heal,2)},
{n:'화단 출입 통제',d:'몬스터 15마리',k:'kills',g:15,t:'코인 40',rw:()=>giveCoins(40)},
{n:'한도 50억을 향해',d:'지하 60m (분실 지점 추정)',k:'depth',g:60,t:'야시 물약 2개',rw:()=>gain(I.potion_vision,2)},
{n:'상자 감별사',d:'상자 3개 (일부는 문다)',k:'chests',g:3,t:'코인 60',rw:()=>giveCoins(60)},
{n:'별에게 빌기',d:'별조각 5개 (카드 찾게 해 주세요)',k:'stars',g:5,t:'폭탄 5개',rw:()=>gain(I.bomb,5)},
{n:'생명의 결정',d:'생명 결정 1개',k:'heart',g:1,t:'속도 물약 2개',rw:()=>gain(I.potion_speed,2)},
{n:'자기 계발',d:'룬 1개 장착',k:'runes',g:1,t:'번개 룬 1개',rw:()=>gain(I.rune_thunder,1)},
{n:'현장 사무소 개설',d:'비콘 2개 설치',k:'beacons',g:2,t:'수정 주괴 2개',rw:()=>gain(I.xbar,2)},
{n:'비자금 조성',d:'코인 300 모으기',k:'coins',g:300,t:'금 주괴 5개',rw:()=>gain(I.gbar,5)},
{n:'감사 대응',d:'감사팀의 눈 처치',k:'bosses',g:1,t:'코인 300',rw:()=>giveCoins(300)}
];
const curDef=()=>{let d=0;for(let i=0;i<3;i++)if(eq[i])d+=IT[eq[i]].df;const s=setTier();return s?d+s+1:d};
for(let y=0;y<WH;y++){const r=clamp((y-SURF)/110,0,1);WALLC.push('rgb('+((70-36*r)|0)+','+((54-28*r)|0)+','+((58-14*r)|0)+')')}
const TCOL32=new Uint32Array(TL.length);
TD.forEach((t,i)=>{const h=t.c;TCOL32[i]=(0xFF000000|(parseInt(h.slice(5,7),16)<<16)|(parseInt(h.slice(3,5),16)<<8)|parseInt(h.slice(1,3),16))>>>0});
const STX=new Float32Array(70),STY=new Float32Array(70),STS=new Float32Array(70);
{const r=mulberry(99);for(let i=0;i<70;i++){STX[i]=r();STY[i]=r()*.7;STS[i]=r()}}
const mmC=document.createElement('canvas');
mmC.width=96;
mmC.height=64;
const mmX=mmC.getContext('2d'),mmI=mmX.createImageData(96,64),mmU=new Uint32Array(mmI.data.buffer);
let mmF=0,fs=0,fb=0,ff=null,ftime=0,fpsAcc=0,hudBot=0,lastT=0,musT=0;
let rn=0;
let chipX=0,chipY=0,chipX0=0,chipW=0,wantFull=false,wantShare=false,tutEnd=0;
let hx=0,hy=0,hf=1;
let vgC=null;
const showTouch=()=>CFG.touch===1||(CFG.touch===0&&touchMode);
const hl_=x=>CFG.hand?W-x-SA.r:x+SA.l;
const hr_=x=>CFG.hand?W-x+SA.l:x-SA.r;
let tcy=0,tfy=0,tfz=0,tfs=0,tvk=0;
