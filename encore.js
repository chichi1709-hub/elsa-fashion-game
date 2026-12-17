// Small 2-D performance rig. Only the fully dressed, already approved frame is
// sampled. Do not move inventory layers or write animation frames to the cache.
const ElsaEncore=(()=>{
 const names=['jump','hearts','curtsy','sway'];
 const labels={jump:'Bật nhảy vui mừng',hearts:'Thả tim',curtsy:'Cúi chào công chúa',sway:'Nghiêng đầu đón hoa'};
 const storeKey='elsa-poses-1',clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n)),tau=2*Math.PI;
 const smooth=t=>(t=clamp(t),t*t*(3-2*t));
 const pulse=(t,a,b,c,d)=>smooth((t-a)/(b-a))*(1-smooth((t-c)/(d-c)));
 const arc=(t,a,b)=>{const x=clamp((t-a)/(b-a));return 4*x*(1-x)};
 // Button replays and finishing another look must not use up the victory history.
 const history={outfit:[],victory:[],last:null};
 let active=null;
 try{
  const saved=JSON.parse(localStorage.getItem(storeKey));
  for(const key of ['outfit','victory'])if(Array.isArray(saved?.[key])){
   history[key]=saved[key].filter(x=>names.includes(x)).slice(-3);
  }
  if(names.includes(saved?.last))history.last=saved.last;
 }catch{}
 function choose(theme,victory){
  const key=victory?'victory':'outfit',recent=history[key];
  let available=names.filter(k=>!recent.includes(k));
  if(available.length>1)available=available.filter(k=>k!==history.last);
  const favorite=/thể thao|sinh nhật|mùa đông|kỳ nghỉ/i.test(theme)?'jump':
   /công chúa|ballet|Á Đông|dạ hội/i.test(theme)?'curtsy':
   /tiên|cổ tích|nhà|chanh|Giáng sinh/i.test(theme)?'hearts':
   /xuân|thu vàng|trường|hoa/i.test(theme)?'sway':null;
  const result=available.includes(favorite)?favorite:available[Math.floor(Math.random()*available.length)];
  history[key]=[...recent,result].slice(-3);history.last=result;
  try{localStorage.setItem(storeKey,JSON.stringify(history))}catch{}
  return result;
 }
 // Pose values are fractions of VISIBLE character height. A narrow brim,
 // wings, or the padding in a rival portrait must not change the baseline.
 function pose(kind,t){
  let angle=0,sway=0,dip=0,lift=0,fan=0,skirt=0,kick=0;
  if(kind==='jump'){
   const first=arc(t,.16,.48),second=arc(t,.57,.86);
   const prep=pulse(t,.02,.115,.125,.19),land=pulse(t,.44,.51,.53,.61),settle=pulse(t,.83,.90,.91,1);
   lift=first+.78*second;
   dip=.048*prep+.055*land+.036*settle;
   angle=.085*(first-second)-.042*prep;
   kick=first-second;fan=lift;skirt=.032*lift-.014*(prep+land+settle);
   sway=.017*kick;
  }else if(kind==='hearts'){
   const p=pulse(t,.06,.32,.57,.86),q=pulse(t,.5,.7,.75,.98);
   angle=.135*p-.093*q;sway=-.012*p+.014*q;
   dip=.021*p+.012*q;fan=.7*p+.25*q;skirt=.013*p;
  }else if(kind==='curtsy'){
   const bow=pulse(t,.19,.46,.57,.83),open=pulse(t,0,.21,.69,.95);
   dip=.075*bow;angle=-.078*bow+.046*arc(t,.72,.99);
   sway=.016*open;fan=open;skirt=.052*open;kick=-.23*bow;
  }else{
   const a=pulse(t,.02,.195,.235,.48),b=pulse(t,.38,.59,.69,.91),c=arc(t,.78,1);
   angle=.137*a-.144*b+.037*c;sway=.029*a-.029*b+.006*c;
   dip=.023*(a+b);skirt=.014*(a+b);fan=.42*(a+b);kick=.32*(a-b);
  }
  return {angle,sway,dip,lift,fan,skirt,kick};
 }
 // One rigid plane through the entire face & hat. Lower rows articulate at
 // shoulder, waist, hem, knee and ankle rather than sliding a flat sticker.
 function rig(p,g){
  const {angle,sway,dip,lift,fan,skirt,kick}=p;
  const jump=Math.min(.066,g.up)*lift,slack=Math.max(0,.068*lift-jump);
  const amplitude=clamp(g.side/.067,.09,1),lean=sway*(.62+.38*amplitude);
  const sin=Math.sin(angle),cos=Math.cos(angle);
  const headroom=Math.max(0,.18*Math.abs(sin)-g.up+jump-dip);
  const nod=dip+headroom;
  return function point(x,y){
   const side=Math.sign(x),abs=Math.abs(x),arm=smooth((abs-.102)/.115);
   const neck=1-smooth((y-.347)/.302),turn=angle*neck;
   const s=neck===1?sin:Math.sin(turn),c=neck===1?cos:Math.cos(turn);
   const hem=pulse(y,.42,.6,.685,.79),hip=pulse(y,.365,.47,.565,.84);
   const leg=smooth((y-.684)/.21),shoe=leg*clamp((.29-abs)/.15);
   const hand=pulse(y,.405,.57,.635,.71)*arm;
   const sideStep=side*kick>0?Math.abs(kick):0;
   const dx=side*(x===0?0:Math.min(.22,abs)*skirt*hem+hand*fan*.017)*amplitude;
   const bend=nod*(1-smooth((y-.35)/.64));
   return [
    x*c-(y-.316)*s+lean*(1-leg)-hip*lean*.81+dx+side*shoe*sideStep*.035,
    .316+(y-.316)*c+x*s-jump+bend-slack*smooth((y-.37)/.58)
     -hand*fan*.03*amplitude-hem*skirt*.21-shoe*sideStep*.055
   ];
  };
 }
 // Textured strip mesh. A subpixel overlap along shared triangle edges keeps
 // the antialiased edges from producing light hairlines on dark garments.
 function triangle(ctx,img,a,b,c,A,B,C,expand){
  const dx=b[0]-a[0],dy=c[1]-a[1];
  const m=(B[0]-A[0])/dx,n=(B[1]-A[1])/dx,o=(C[0]-A[0])/dy,p=(C[1]-A[1])/dy;
  const x=A[0]-m*a[0]-o*a[1],y=A[1]-n*a[0]-p*a[1];
  const sx=Math.min(a[0],b[0]),sy=Math.min(a[1],c[1]),w=Math.abs(dx),h=Math.abs(dy);
  ctx.save();ctx.beginPath();
  const pts=[A,B,C];
  for(let i=0;i<3;i++){
   const v=pts[i],v1=pts[(i+1)%3],v2=pts[(i+2)%3];
   let x1=v1[0]-v[0],y1=v1[1]-v[1],x2=v2[0]-v[0],y2=v2[1]-v[1];
   const r1=expand/Math.hypot(x1,y1),r2=expand/Math.hypot(x2,y2);
   x1*=r1;y1*=r1;x2*=r2;y2*=r2;
   const u=v[0]-x1-x2,vv=v[1]-y1-y2;
   if(i)ctx.lineTo(u,vv);else ctx.moveTo(u,vv);
  }
  ctx.closePath();ctx.clip();
  ctx.transform(m,n,o,p,x,y);
  const pad=expand*2;
  ctx.drawImage(img,sx-pad,sy-pad,w+2*pad,h+2*pad,sx-pad,sy-pad,w+2*pad,h+2*pad);
  ctx.restore();
 }
 function dancer(ctx,img,g,point){
  const w=g.ratio/2,top=g.top,bottom=g.bottom,px=1/g.pixels;
  const left=point(-w,top),right=point(w,top);
  const c=(right[0]-left[0])/(2*w),s=(right[1]-left[1])/(2*w);
  // Head is one draw, including all eyewear, hairpins and other accessories.
  ctx.save();ctx.transform(c,s,-s,c,left[0],left[1]);
  ctx.drawImage(img,0,0,g.iw,g.ih*(.347-top+px)/(bottom-top),0,0,2*w,.347-top+px);
  ctx.restore();
  ctx.save();ctx.translate(-w,top);ctx.scale(2*w/g.iw,(bottom-top)/g.ih);
  const toSource=([x,y])=>[(x+w)*g.iw/(2*w),(y-top)*g.ih/(bottom-top)];
  const xs=[-w,-.148,0,.148,w],ys=[.347,.412,.5,.591,.652,.72,.795,.915,bottom];
  let last;
  for(const y of ys){
   const row=xs.map(x=>({src:toSource([x,y]),dst:toSource(point(x,y))}));
   if(last)for(let i=0;i<xs.length-1;i++){
    const A=last[i],B=last[i+1],C=row[i],D=row[i+1];
    const e=1.42*px*g.iw/(2*w);
    triangle(ctx,img,A.src,B.src,C.src,A.dst,B.dst,C.dst,e);
    triangle(ctx,img,D.src,C.src,B.src,D.dst,C.dst,B.dst,e);
   }
   last=row;
  }
  ctx.restore();
 }
 // Draw tiny stage effects at the dancer's scale; no replacement character art.
 function gleam(ctx,x,y,size,angle,color,alpha){
  ctx.save();ctx.globalAlpha=alpha;ctx.translate(x,y);ctx.rotate(angle);ctx.scale(size*.78,size);
  ctx.beginPath();ctx.moveTo(0,-1);ctx.quadraticCurveTo(.09,-.13,1,0);ctx.quadraticCurveTo(.09,.13,0,1);
  ctx.quadraticCurveTo(-.09,.13,-1,0);ctx.quadraticCurveTo(-.09,-.13,0,-1);
  ctx.fillStyle=color;ctx.fill();ctx.scale(.57,.57);ctx.fillStyle='#fffdf2';ctx.fill();ctx.restore();
 }
 function heart(ctx,x,y,size,angle,alpha){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(size,size);ctx.globalAlpha=alpha;
  ctx.beginPath();ctx.moveTo(0,.88);ctx.bezierCurveTo(-1.95,-.4,-.47,-1.39,0,-.55);
  ctx.bezierCurveTo(.47,-1.39,1.95,-.4,0,.88);
  const gradient=ctx.createLinearGradient(0,-.8,0,.87);
  gradient.addColorStop(0,'#ffbad9');gradient.addColorStop(.52,'#ff599d');gradient.addColorStop(1,'#d82869');
  ctx.fillStyle=gradient;ctx.fill();ctx.strokeStyle='#fff5ed';ctx.lineWidth=.075;ctx.stroke();
  ctx.beginPath();ctx.ellipse(-.49,-.47,.195,.084,-.59,0,tau);ctx.fillStyle='#fff';ctx.fill();ctx.restore();
 }
 function flower(ctx,x,y,size,angle,alpha){
  ctx.save();ctx.translate(x,y);ctx.scale(size,size);ctx.globalAlpha=alpha;ctx.rotate(angle);ctx.lineWidth=.07;
  for(let j=0;j<5;j++){
   ctx.rotate(tau/5);ctx.beginPath();ctx.ellipse(0,-.53,.355,.55,0,0,tau);ctx.fillStyle='#ff93bc';ctx.fill();ctx.strokeStyle='#fff6fd';ctx.stroke();
  }
  ctx.beginPath();ctx.arc(0,0,.315,0,tau);ctx.fillStyle='#ffd059';ctx.fill();ctx.stroke();ctx.restore();
 }
 function effects(ctx,kind,t,g,point){
  const gold=['#ffb424','#ff82b3','#bc7aeb','#ffbb2a','#6ccfc5'];
  const width=Math.min(.41,g.half-.049);
  const fade=pulse(t,0,.18,.78,1);
  if(kind==='jump'){
   for(let i=0;i<30;i++){
    const side=i%2?1:-1,k=(i*17%31)/31,u=(t-(i<16?.095:.48)-k*.11)/.435;
    if(u<0||u>1)continue;
    const x=side*width*(.41+.63*Math.sin(u*2.55)*(.43+.57*k));
    const y=.61-(.37+k*.35)*Math.sin(Math.PI*u)+.12*u;
    ctx.save();ctx.translate(x,y);ctx.rotate(u*7+i);ctx.globalAlpha=pulse(u,0,.13,.72,1)*fade;
    ctx.fillStyle=gold[i%5];ctx.fillRect(-.007,-.016,.014,.032*(.45+.55*Math.abs(Math.sin(u*13+i))));ctx.restore();
   }
  }
  if(kind==='hearts'){
   for(let i=0;i<9;i++){
    const side=i%2?-1:1,u=(t-.095-i*.063)/.315;
    if(u<0||u>1)continue;
    const cheek=point(side*.122,.318);
    const x=cheek[0]*(1-smooth(u))+(side*width*(i%3?.93:.78))*smooth(u)+side*.015*Math.sin(6*u);
    const y=cheek[1]-.24*u+.024*Math.sin(5*u+i);
    heart(ctx,x,y,(i%3?.036:.058)*Math.sin(Math.PI*u)**.52,side*(u-.12)*.48,pulse(u,0,.12,.69,1)*fade);
   }
  }
  if(kind==='sway'){
   for(let i=0;i<12;i++){
    const u=(t-.07-(i%6)*.055-(i>=6?.32:0))/.33;
    if(u<0||u>1)continue;
    const side=i%2?-1:1,x=side*width*(.78+.17*Math.sin(4*u+i));
    flower(ctx,x,.09+.087*(i%4)+.28*u,(i%3===0?.039:.024)*Math.sin(Math.PI*u)**.44,i+u*2.9,fade);
   }
  }
  if(kind==='curtsy'){
   for(let i=0;i<18;i++){
    const u=(t-.025*i)/.55;
    if(u<0||u>1)continue;
    const angle=u*tau*1.5;
    const sx=Math.sin(angle)*width,sy=.88-.81*u+.059*Math.cos(angle);
    const clearFace=smooth((Math.abs(sx)-.144)/.08)+smooth((sy-.39)/.13);
    gleam(ctx,sx,sy,.037*(1-i/22),angle*.4,'#efa82c',fade*(.8+.2*Math.cos(angle))*clamp(clearFace));
   }
  }
  for(let i=0;i<12;i++){
   const u=(t*2.1+i*.319)%1;
   const x=(i%2?-1:1)*width*(.61+.42*(i*5%11)/11),y=.17+.73*((i*7%13)/13)-.12*u;
   gleam(ctx,x,y,(.014+.017*(i%3)/2)*Math.sin(u*Math.PI),u*.82,'#f8ae23',fade);
  }
 }
 // Temporary facial acting from the game's own registered expression and
 // makeup parts. Work at native coordinates, but only inside the face. Never
 // equip the expression in the child's outfit, paintCache or album.
 const expressions={jump:'m_expression_closed_eye_laugh',hearts:'m_expression_blowing_kiss',curtsy:'m_expression_closed_eye_smile',sway:'m_expression_wink'};
 const patches=new Map();
 function actingPlan(look,kind){
  const expression=expressions[kind];
  if(look.expression===expression)return null;
  const head={expression};
  for(const slot of ['face','hair','hat','glasses','bow'])if(look[slot])head[slot]=look[slot];
  const alt=plan15(head);
  if(!alt.ok||!alt.plan.some(r=>r.role==='expression'))return null;
  const start=alt.plan.findIndex(r=>r.role==='body');
  return start<0?null:alt.plan.slice(start);
 }
 async function renderFace(rows){
  const make=()=>{
   const c=document.createElement('canvas');c.width=776;c.height=552;return c;
  };
  const tile=make(),ctx=tile.getContext('2d');
  const paint=(c,img)=>c.drawImage(img,636,518,776,552,0,0,776,552);
  // Small parallel batches avoid a round trip per eye, without decoding the
  // whole wardrobe simultaneously. The original face stays until fully ready.
  let batch=[];
  for(let i=0;i<rows.length;i++){
   if(i%3===0)batch=await Promise.all(rows.slice(i,i+3).map(row=>
     loadAvatarLayer(sources15[row.pack==='V13'?'V13/'+row.file:row.file])));
   const row=rows[i],img=batch[i%3];
   ctx.save();
   if(row.role==='cut')ctx.globalCompositeOperation='destination-out';
   if(row.knockout?.length){
    const piece=make(),layer=piece.getContext('2d');paint(layer,img);
    layer.globalCompositeOperation='destination-out';
    for(const mask of row.knockout)paint(layer,await loadAvatarLayer(sources15[mask]));
    ctx.drawImage(piece,0,0);piece.width=0;
   }else paint(ctx,img);
   ctx.restore();
  }
  // Keep the outline, stray locks, chin, collar, tiara and earrings from
  // the exact fitted frame. Front glasses and fringes remain above the eyes.
  ctx.globalCompositeOperation='destination-in';ctx.beginPath();
  ctx.moveTo(55,0);ctx.lineTo(719,0);ctx.lineTo(760,182);ctx.lineTo(742,359);
  ctx.lineTo(645,419);ctx.lineTo(558,441);ctx.lineTo(540,552);ctx.lineTo(236,552);
  ctx.lineTo(218,441);ctx.lineTo(131,419);ctx.lineTo(34,359);ctx.lineTo(16,182);
  ctx.closePath();ctx.fill();return tile;
 }
 async function actingFrame(art,look,kind){
  const rows=actingPlan(look,kind);if(!rows)return null;
  const key=JSON.stringify(rows);
  if(!patches.has(key)){
   const pending=renderFace(rows).catch(e=>{patches.delete(key);throw e});
   patches.set(key,pending);if(patches.size>3)patches.delete(patches.keys().next().value);
  }
  const tile=await patches.get(key);
  const alt=document.createElement('canvas');alt.width=1024;alt.height=1536;
  const c=alt.getContext('2d');c.drawImage(art,0,0,alt.width,alt.height);
  c.globalCompositeOperation='source-atop';
  c.drawImage(tile,318,259,388,276);
  if(typeof createImageBitmap!=='function')return alt;
  try{const result=await createImageBitmap(alt);alt.width=0;return result}catch{return alt}
 }
 function inCharacter(kind,t){
  if(kind==='jump')return (t>.15&&t<.456)||(t>.56&&t<.85);
  if(kind==='sway')return t>.39&&t<.77;
  if(kind==='curtsy')return t>.223&&t<.743;
  return t>.156&&t<.71;
 }
 function measure(stage,art,box){
  const ar=art.getBoundingClientRect(),br=box.getBoundingClientRect(),sr=stage.getBoundingClientRect();
  const iw=art.naturalWidth||art.width,ih=art.naturalHeight||art.height,bounds=silhouette(art);
  const ratio=iw/ih,H=Math.min(ar.height,ar.width/ratio),h=H/bounds.scale;
  const x=ar.left+ar.width/2-br.left,y=ar.top+(ar.height-H)/2-br.top-H*bounds.offset/100;
  const half=br.width/2/h;
  const dpr=Math.min(window.devicePixelRatio||1,2,1100/h);
  return {iw,ih,x,y,h,dpr,pixels:h*dpr,ratio:ratio*bounds.scale,top:bounds.offset*bounds.scale/100,
   bottom:(1+bounds.offset/100)*bounds.scale,side:half-bounds.ratio/2-.01,half,
   up:clamp((br.top+y-sr.top-3)/h,.003,.085),w:br.width,height:br.height};
 }
 function frame(ctx,art,g,kind,t,crown){
  const {dpr,h,x,y,w,height}=g;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,height+.24*h);
  ctx.setTransform(dpr*h,0,0,dpr*h,dpr*x,dpr*(y+.12*h));
  const p=pose(kind,t),move=rig(p,g);
  dancer(ctx,art,g,move);
  effects(ctx,kind,t,g,move);
  if(crown){
   const [dx,dy]=move(0,0);
   crown.style.transform='translate(calc(-50% + '+dx*h+'px),'+dy*h+'px) rotate('+p.angle+'rad)';
  }
 }
 const reduced=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 function stop(){if(active)active()}
 function play(root,theme,victory,after){
  stop();
  // Avoid spending render time on a hidden screen. Restoring a saved result
  // or re-rendering a tab never queues another automatic performance.
  const delay=ms=>{if(after)setTimeout(after,ms)};
  if(!root||!root.isConnected||typeof requestAnimationFrame!=='function'||reduced()){
   if(root?.classList&&!victory){
    root.classList.add('pose-still');setTimeout(()=>root.classList.remove('pose-still'),1150);
   }
   delay(reduced()?850:3500);return;
  }
  let started=performance.now(),raf,overlay,art,bitmap,acting,crown,stage,ctx,g,kind,wasHidden=false,stopped=false,last=-Infinity;
  const button=root.querySelector('[data-encore]');
  const reset=()=>{
   if(stopped)return;
   stopped=true;cancelAnimationFrame(raf);
   if(overlay){overlay.remove();overlay.width=0}
   bitmap?.close();acting?.close?.();
   if(art&&wasHidden)art.style.removeProperty('visibility');
   if(victory)root.classList.remove('ceremony');
   if(crown){crown.style.removeProperty('transform');crown.style.removeProperty('animation')}
   if(stage)stage.classList.remove('performing');
   if(button)button.disabled=false;
   if(active===reset)active=null;
  };
  const finish=ms=>{reset();delay(ms)};
  active=reset;
  if(button)button.disabled=true;
  function run(now){
   if(stopped)return;
   if(!root.isConnected){reset();return}
   try{
    if(!g){
     stage=root.querySelector(victory?'.is-winner .stage':'.stage');
     art=stage?.querySelector('canvas[data-avatar-canvas],.rival-photo,img[data-original-master]');
     const ready=art&&(art.naturalWidth>0||art.dataset.painted==='true'&&stage.getAttribute('aria-busy')==='false'&&stage.dataset.recovery!=='true');
     if(!ready||victory&&!root.dataset.aligned){
      if(now-started>2600){finish(800);return}
      raf=requestAnimationFrame(run);return;
     }
     const box=stage.querySelector('.figure-box');
     if(victory)root.classList.add('ceremony');
     if(!victory){
      const rect=stage.getBoundingClientRect();
      if(rect.top<0||rect.bottom>window.innerHeight)stage.scrollIntoView({block:root.hasAttribute?.('data-wear-quiz')?'start':'center',behavior:'instant'});
     }
     g=measure(stage,art,box);
     if(!Number.isFinite(g.h)||g.h<30){finish(1300);return}
     kind=choose(theme,victory);crown=victory?root.querySelector('.prize-crown'):null;
     if(crown){
      // Reserve the tip of the animated crown inside the joint runway.
      const headroom=box.getBoundingClientRect().top-root.querySelector('.contestants').getBoundingClientRect().top;
      g.up=clamp((headroom-crown.offsetWidth*.61-6)/g.h,.005,.068);
     }
     overlay=document.createElement('canvas');overlay.setAttribute('aria-hidden','true');overlay.className='pose-player';
     overlay.dataset.pose=kind;
     overlay.width=Math.ceil(g.w*g.dpr);overlay.height=Math.ceil((g.height+.24*g.h)*g.dpr);
     overlay.style.cssText='width:100%;height:'+((g.height+.24*g.h)/g.height*100)+'%;top:'+(-.12*g.h/g.height*100)+'%;';
     ctx=overlay.getContext('2d');box.append(overlay);stage.classList.add('performing');
     // Reuse a single snapshot for the whole performance when supported.
     if(!art.naturalWidth&&typeof createImageBitmap==='function'){
      createImageBitmap(art).then(image=>{if(stopped)image.close();else bitmap=image}).catch(()=>{});
     }
     if(art.dataset?.originalMaster!==undefined||(!art.naturalWidth&&stage.dataset.look)){
      actingFrame(art,JSON.parse(stage.dataset.look||'{}'),kind).then(f=>{
       if(stopped)f?.close?.();else acting=f;
      }).catch(()=>{}); // optional; a late or missing tile must never delay results
     }
     const message=root.querySelector('[data-pose-status]');
     if(message)message.textContent='Elsa · '+labels[kind];
     started=now;
    }
    const wait=victory?800:80,duration=victory?2350:1950;
    const t=(now-started-wait)/duration;
    if(t>=1||reduced()){finish(victory?350:0);return}
    if(t>=0&&now-last>=1000/35){
     if(crown)crown.style.animation='none';
     frame(ctx,acting&&inCharacter(kind,t)?acting:bitmap||art,g,kind,t,crown);
     if(!wasHidden){art.style.visibility='hidden';wasHidden=true}
     last=now;
    }
    raf=requestAnimationFrame(run);
   }catch(err){console.warn('Không thể diễn hoạt cảnh',err);finish(1300)}
  }
  raf=requestAnimationFrame(run);
 }
 return {play,stop};
})();
