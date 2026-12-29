const DIG_VALUE={coal:6,copper_ore:10,iron_ore:16,gold_ore:30,crystal_ore:50,star_shard:60,dirt:1,stone:2,sand:1,snow:1,ice:2,obsidian:5,wood:2,flower:1,shroom:2,gel:3};
let digScore=0;
const baseDigUpdate=update,baseDigGain=gain,baseDigKill=killMon,baseDigAct=act;
update=dt=>{
  if(Match.frozen)return;
  baseDigUpdate(dt);
  if(Match.live&&P.dead&&P.deadT>1.2)respawn();
};
gain=(id,n)=>{
  if(Match.live)digScore+=(DIG_VALUE[IT[id].key]||0)*n;
  baseDigGain(id,n);
};
killMon=m=>{
  if(Match.live&&!m.dead)digScore+=m.type==='boss'?300:12;
  baseDigKill(m);
};
act=(r,id)=>{
  if(Match.playing&&(r.a==='set'||r.a==='title')){Match.askQuit();return}
  baseDigAct(r,id);
};
const MP=Match.setup({
  game:'Mini_DeepDelve',title:'법카 먼저 찾기',desc:'같은 화단을 100초 동안 팝니다. 비싼 광석을 많이 캔 쪽이 이깁니다. 200점마다 상대에게 슬라임을 보냅니다.',
  rule:'score',time:100,aiScore:[180,380,700],aiStep:2,attackEvery:200,attackText:'상대가 슬라임을 보냈습니다',
  theme:{accent:'#d8432f',accentInk:'#fff',bg:'#e9f8ee',ink:'#2b1a10',line:'#2b1a10',font:'"Noto Sans KR",system-ui,sans-serif'},hudTop:172,hudLand:'top:58px'
},{
  prepare(m){
    digScore=0;
    DPMulti.withSeed(m.seed,()=>newGame(0));
    bag.fill(null);
    addItem(I.pick_iron,1);addItem(I.sw_iron,1);addItem(I.torch,30);addItem(I.bomb,5);addItem(I.potion_heal,3);
    toastT=0;tutEnd=0;lastDay=0;
  },
  score:()=>digScore,
  attacked(n){
    for(let k=0;k<Math.min(n*2,6);k++){
      const x=P.x+(k%2?1:-1)*(3+k*.5),y=P.y-1;
      if(!overlapSolid(x,y,MK.slime.w,MK.slime.h))mons.push(mkMon('slime',x,y,0));
      else mons.push(mkMon('bat',P.x,P.y-1.5,0));
    }
  }
});
