'use strict';
function onDown(e){
  e.preventDefault();auInit();
  const mouse=e.pointerType==='mouse';
  if(mouse){hasMouse=true;touchMode=false}else{touchMode=true}
  const x=e.clientX*DPR,y=e.clientY*DPR;mouseX=x;mouseY=y;
  try{cv.setPointerCapture(e.pointerId)}catch(_){}
  const r=hit(x,y);
  if(setOpen){
    if(r){if(r.a!=='panel')act(r,e.pointerId)}else closeSet();
    return;
  }
  if(state==='title'){if(r)act(r,e.pointerId);return}
  if(P.dead){if(r)act(r,e.pointerId);return}
  if(invOpen){
    if(r){if(r.a==='panel')return;act(r,e.pointerId)}else{invOpen=false}
    return;
  }
  if(r){act(r,e.pointerId);return}
  const jbx=hl_(126*U),jby=H-SA.b-84*U;
  if(!mouse&&CFG.touch!==2&&showTouch()&&joyId<0&&Math.hypot(x-jbx,y-jby)<105*U){
    joyId=e.pointerId;joyBX=jbx;joyBY=jby;ptrs[e.pointerId]={role:'joy'};
    const R=50*U;jx=clamp((x-jbx)/R,-1,1);jy=clamp((y-jby)/R,-1,1);return;
  }
  if(mouse){
    ptrs[e.pointerId]={role:'mouse'};
    if(e.button===2)rightDown=true;else{useDown=true;useX=x;useY=y}
  }else{
    ptrs[e.pointerId]={role:'use'};useDown=true;useX=x;useY=y;
  }
}
function onMove(e){
  const x=e.clientX*DPR,y=e.clientY*DPR;
  if(e.pointerType==='mouse'){hasMouse=true;mouseX=x;mouseY=y;if(useDown){useX=x;useY=y}}
  const p=ptrs[e.pointerId];if(!p)return;
  if(p.role==='joy'){
    const R=50*U;let dx=x-joyBX,dy=y-joyBY;const l=Math.hypot(dx,dy);
    jx=clamp(dx/R,-1,1);jy=clamp(dy/R,-1,1);
  }else if(p.role==='use'){useX=x;useY=y}
  else if(p.role==='slider'){cfgSlider(p.i,x,p.x0,p.w)}
  else if(p.role==='list'){
    if(Math.abs(y-p.y0)>8*DPR)p.moved=true;
    if(p.moved){if(p.which==='set')setScroll=p.s0-(y-p.y0);else craftScroll=p.s0-(y-p.y0)}
  }
}
function onUp(e){
  if(wantFull){wantFull=false;toggleFull()}
  if(wantShare){wantShare=false;shareDeath()}
  const p=ptrs[e.pointerId];
  if(e.pointerType==='mouse'&&e.buttons===0){useDown=false;rightDown=false}
  if(!p)return;
  delete ptrs[e.pointerId];
  if(p.role==='joy'){joyId=-1;jx=0;jy=0}
  else if(p.role==='use')useDown=false;
  else if(p.role==='btn'){if(p.act==='jump')jumpBtn=false;else atkBtn=false}
  else if(p.role==='slider'){saveCfg();const k=SETS[p.i].k;if(k==='ui')doResize()}
  else if(p.role==='list'&&!p.moved&&p.which==='inv')listTap(p.x0,p.y0);
}
