const cfgSwitch=(tab,label,k,hint)=>({tab,type:'toggle',label,hint,get:()=>!!CFG[k],set:v=>{CFG[k]=v?1:0}});
const cfgRange=(tab,label,k,min,max,step)=>({tab,type:'range',label,min,max,step:step||.05,get:()=>CFG[k],set:v=>{CFG[k]=v}});
const cfgChoice=(tab,label,k,options,hint)=>({tab,type:'choice',label,options,hint,get:()=>CFG[k],set:v=>{CFG[k]=v}});
DPQuality.seed(CFG.res===1?'low':CFG.res===2?'high':'auto');
DPQuality.onChange(doResize);
DPSettings.setup({
theme:{bg:'#e9f8ee',text:'#2b1a10',accent:'#d8432f',accentText:'#ffffff',line:'#2b1a10',off:'#a9bfb0'},
onChange(){saveCfg();applyAudio();doResize();if(state==='play')clampCam();if(!CFG.rain)rain=0},
onClose(){setOpen=false;saveCfg()},
rows:[
{tab:'sound',type:'toggle',label:'소리 끄기',get:()=>AU.muted,set:toggleMute},
cfgRange('sound','배경음','bgm',0,1),
cfgRange('sound','효과음','sfx',0,1),
DPFX.row,
cfgChoice('screen','화면 배율','zoom',[[-1,'넓게'],[0,'보통'],[1,'크게'],[2,'최대']]),
cfgRange('screen','글자 크기','ui',.8,1.5),
cfgRange('screen','밝기','bright',.6,1.6),
cfgSwitch('screen','화면 흔들림','shake'),
cfgSwitch('screen','데미지 숫자','dmg'),
cfgSwitch('screen','파티클 효과','fx'),
cfgSwitch('screen','비 내리기','rain'),
cfgSwitch('screen','시작할 때 전체 화면','afs'),
cfgChoice('control','조이스틱과 버튼','touch',[[0,'자동'],[1,'항상 표시'],[2,'숨김']]),
{tab:'control',type:'toggle',label:'왼손 모드',get:()=>!!CFG.hand,set:v=>{CFG.hand=v?1:0}},
cfgSwitch('control','진동','vib'),
cfgSwitch('game','도움말 표시','tut'),
{tab:'game',type:'note',label:'휴대폰 조작',hint:'스틱으로 이동, 벽을 눌러 캐기와 설치, 버튼으로 점프와 공격'},
{tab:'game',type:'note',label:'PC 조작',hint:'WASD 이동, Space 점프, 클릭 캐기, F 공격, E 가방, R 상호작용, H 물약, 1~8 물건 선택'},
{tab:'game',type:'note',label:'갈고리',hint:'벽을 누르면 매달립니다'},
{tab:'game',type:'note',label:'회계 감사의 밤',hint:'5일마다 옵니다. 코인을 더 줍니다'},
{tab:'game',type:'note',label:'방어구',hint:'같은 재질 3개를 입으면 세트 효과가 있습니다'},
cfgSwitch('game','자동 저장','auto'),
{tab:'game',type:'button',label:'지금 저장',text:'저장',close:true,when:()=>state==='play',run(){save();toast('저장했다','save')}},
{tab:'game',type:'button',label:'저장하고 타이틀로',text:'나가기',close:true,when:()=>state==='play',run:toTitle}
]
});
