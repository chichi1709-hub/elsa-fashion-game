// Native 2048 x 3072 dressing stage. The art, character coordinates & inventory IDs
// are immutable. Only visibility and local garment fit are resolved at paint time.
function fitElsa({make,master,foreground,imgs,rows,look,manifest,hats}){
 const W=2048,H=3072,full=make(W,H);let ctx=full.getContext('2d');
 const hair=!look.hair||look.hair==='m_hair_original'?'original':look.hair;
 const hat=!rows.some(r=>r.role)&&look.hat&&hats.pairs.find(p=>p.hat_id===look.hat&&p.hair_id===hair);
 const type=hat?hat.hat_id.replace('v8_hats_',''):'';
 const garment=manifest.items.find(x=>x.id===look.dress)?.layers?.garment;
 const draw=(img,masks=[])=>{
  if(!masks.length){ctx.drawImage(img,0,0);return}
  const t=make(W,H),q=t.getContext('2d');q.drawImage(img,0,0);q.globalCompositeOperation='destination-out';
  masks.forEach(m=>q.drawImage(m,0,0));ctx.drawImage(t,0,0);t.width=0;
 };
 function cast(img,x,y,dy,blur,alpha){
  // A contact shadow is allowed only on the existing figure, never on the stage.
  ctx.save();ctx.globalCompositeOperation='source-atop';ctx.shadowColor='rgba(68,26,33,'+alpha+')';
  ctx.shadowBlur=blur;ctx.shadowOffsetY=dy;ctx.drawImage(img,x,y);ctx.restore()
 }
 // Re-use the *approved* nape under the open centre of an alternate hair layer.
 // Long, short and tied styles have distinct boundaries; never paint over the face.
 function nape(){
  // Restore only pixels behind the cutout at temples and the top of the forehead.
  ctx.save();ctx.beginPath();ctx.moveTo(748,265);ctx.lineTo(1290,265);
  ctx.lineTo(1320,500);ctx.lineTo(1379,690);ctx.lineTo(1415,876);
  ctx.lineTo(632,876);ctx.lineTo(661,635);ctx.closePath();ctx.clip();
  ctx.drawImage(master,620,240,810,670,620,240,810,670);ctx.restore();
  ctx.save();ctx.beginPath();
  if(['v8_hair_space_buns','v8_hair_braided_bun','v8_hair_pigtails','v8_hair_bubbles','v8_hair_side_plait'].includes(hair)){
   ctx.moveTo(738,923);ctx.lineTo(1310,923);ctx.bezierCurveTo(1240,1040,1164,1096,1025,1104);ctx.bezierCurveTo(895,1099,804,1040,738,923)
  }else if(hair==='v8_hair_pony'){
   ctx.moveTo(757,892);ctx.lineTo(1256,892);ctx.lineTo(1240,1204);ctx.lineTo(1020,1183);
   ctx.bezierCurveTo(981,1110,825,1087,757,892)
  }else{
   ctx.moveTo(683,900);ctx.lineTo(1365,900);ctx.lineTo(1365,1100);
   ctx.quadraticCurveTo(1282,1149,1200,1190);ctx.lineTo(848,1190);
   ctx.quadraticCurveTo(754,1149,683,1100)
  }
  ctx.closePath();ctx.clip();ctx.drawImage(master,670,890,705,320,670,890,705,320);ctx.restore()
 }
 // The original two star barrettes are integral to the Master. When a hat
 // crosses them, use the symmetric lock from the same hair, not a skin fill.
 function unpin(){
  const s=make(272,338),c=s.getContext('2d');
  c.translate(2048-1296,0);c.scale(-1,1);c.drawImage(master,480,277,272,338,480,0,272,338);
  c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='destination-in';
  const g=c.createLinearGradient(0,0,0,338);g.addColorStop(0,'transparent');g.addColorStop(.13,'black');g.addColorStop(.9,'black');g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(0,0,272,338);
  c.translate(128,164);c.rotate(-.49);c.scale(1,1.65);
  const f=c.createRadialGradient(0,0,80,0,0,120);f.addColorStop(0,'black');f.addColorStop(1,'transparent');c.fillStyle=f;c.fillRect(-360,-360,720,720);
  ctx.drawImage(s,1296,277);s.width=0
 }
 // Front edges in artwork-relative coordinates. The brim interior belongs
 // behind the hair; preserve lace, gems and the two ribbon tips in front.
 const contours={
  bucket:[[0,.87],[.028,.78],[.095,.737],[.18,.701],[.30,.673],[.41,.66],[.5,.657],[.61,.66],[.72,.677],[.83,.706],[.92,.743],[.98,.794],[1,.86]],
  cloche:[[0,.88],[.04,.793],[.13,.733],[.23,.699],[.38,.671],[.50,.665],[.58,.668],[.618,.686],[.675,.805],[.724,.837],[.73,.73],[.775,.80],[.808,.72],[.857,.76],[.87,.733],[.947,.78],[1,.866]],
  lace_widebrim:[[0,.81],[.074,.70],[.14,.678],[.22,.65],[.29,.629],[.38,.637],[.45,.624],[.50,.633],[.57,.674],[.645,.676],[.69,.704],[.73,.712],[.767,.735],[.80,.692],[.87,.71],[.945,.742],[1,.815]],
  royal:[[0,.86],[.1,.805],[.22,.799],[.32,.834],[.44,.878],[.57,.859],[.64,.821],[.642,.982],[.75,1.03],[.825,.872],[.94,.88],[1,.91]],
  beanie:[[0,.90],[.10,.873],[.26,.835],[.5,.82],[.74,.835],[.90,.873],[1,.90]],
  witch:[[0,.80],[.08,.801],[.18,.80],[.26,.808],[.37,.89],[.5,.919],[.64,.878],[.756,.801],[.85,.795],[1,.811]]
 };
 let topPiece=null;
 if(hat){
  const [x,y,r,b]=hat.bbox,w=r-x,h=b-y,front=imgs[rows.findIndex(a=>a.file===hat.file)][0];
  const curve=contours[type];
  if(curve){
   // Place the underside first. Overlap by a few pixels along the seam.
   const part=(c,lower)=>{
    c.beginPath();c.moveTo(0,lower?h:0);for(const [u,v] of curve)c.lineTo(u*w,v*h-(lower?5:0));
    c.lineTo(w,lower?h:0);c.closePath();c.clip()
   };
   ctx.save();ctx.translate(x,y);part(ctx,true);ctx.drawImage(front,x,y,w,h,0,0,w,h);ctx.restore();
   const t=make(w,h),c=t.getContext('2d');part(c,false);c.drawImage(front,x,y,w,h,0,0,w,h);
   topPiece={t,x,y}
  }
 }
 function sunBack(img){
  // The old rear panel was trimmed to the widest hairstyle. Continue
  // the woven underside inward, beneath the crown, on narrow hairstyles.
  const [x,y,r,b]=hat.bbox,w=r-x,h=b-y;

  const front=imgs[rows.findIndex(r=>r.file===hat.file)][0];
  // Map the weave from this hat's crown into the missing interior. The
  // outermost rim still uses the original rear art, not the flat cut end.
  ctx.save();ctx.translate(x,y);ctx.scale(w,h);ctx.beginPath();
  ctx.moveTo(.006,.955);ctx.bezierCurveTo(.08,.56,.34,.485,.50,.485);
  ctx.bezierCurveTo(.66,.485,.92,.56,.994,.955);
  ctx.bezierCurveTo(.985,1.109,.81,1.22,.50,1.206);
  ctx.bezierCurveTo(.19,1.22,.015,1.109,.006,.955);ctx.closePath();ctx.clip();
  ctx.drawImage(front,x+w*.363,y+h*.14,w*.25,h*.18,0,.47,1,.75);
  const shade=ctx.createRadialGradient(.5,.705,.21,.5,.705,.615);
  shade.addColorStop(0,'#613323');shade.addColorStop(.65,'rgba(99,51,22,.57)');shade.addColorStop(1,'rgba(160,100,48,.06)');
  ctx.fillStyle=shade;ctx.fillRect(0,.45,1,.83);
  ctx.strokeStyle='#a16a47';ctx.lineWidth=.004;ctx.stroke();
  ctx.beginPath();ctx.rect(0,.79,.055,.4);ctx.rect(.945,.79,.055,.4);ctx.clip();
  ctx.drawImage(img,x,y,w,h*1.24,0,0,1,1.24);ctx.restore()
 }
 // Offsets in each sleeve's own axis, measured at the cuff, not global
 // character transforms. Smoothly anchor the shoulder, side seams and waist.
 const cuffs={
  v4_casual_easy:35,v4_school_easy:-20,v4_casual_advanced:56,v4_birthday_expert:22,v4_casual_expert:22,
  v4_sports_easy:34,v4_summer_vacation_easy:24,v6_lemon_cafe:4,v6_denim_cloud:10,v6_rainbow_city:6,
  v4_fairy_garden_easy:35,v4_winter_easy:49,v4_ballet_advanced:91,v4_fairy_garden_advanced:52,
  v4_picnic_advanced:14,v4_winter_advanced:36,v4_winter_expert:40,v6_rose_diary:4,v4_christmas_expert:30,
  v4_traditional_asian_expert:34,v6_ruby_festival:12,v4_fantasy_kingdom_easy:29,v4_ocean_easy:24,
  v6_cloud_sprite:8,v4_fantasy_kingdom_advanced:32,v4_magical_adventure_advanced:18,v4_ocean_advanced:46,
  v6_pond_fairy:8,v6_sea_glass_spell:12,v6_sapphire_court:11,v6_amethyst_queen:11,v6_emerald_court:11,v6_pearl_court:11,v6_golden_queen:12,v6_coral_queen:14,v6_starlight_queen:10,v6_diamond_queen:10,v6_royal_tea:9,v6_royal_mint:8,v6_royal_rose:9,v6_royal_lavender:8,v6_sunbeam_mage:11,v6_moonstone_spell:8,v6_rose_quartz_court:8,v6_enchanted_orchid:10,v6_cherry_festival:8,v6_candy_gala:8,v6_lantern_peach:6,v6_aurora_dream:9,v6_strawberry_sprite:8,v6_moon_lantern:8,v4_magical_adventure_expert:39,v4_princess_ball_easy:34,dress_lavender_princess:16
 };
 // Front opening width at the shoulders, shoulder height, centre-front seam.
 // All measurements live on the locked 2048 x 3072 Master. Only the opaque
 // inner panels on the measured dresses are cut: no category-wide neck mask.
 const openings={
  v4_casual_easy:[98,1144,1211],
  v4_school_easy:[109,1149,1214],
  v4_casual_advanced:[90,1142,1203],
  v4_casual_expert:[88,1139,1194],
  v4_sports_easy:[75,1131,1185],
  v4_summer_vacation_easy:[95,1143,1210],
  v6_lemon_cafe:[109,1148,1207],
  v6_denim_cloud:[94,1143,1209],
  v6_rainbow_city:[100,1144,1208],
  v4_fairy_garden_easy:[94,1142,1207],
  v4_winter_easy:[96,1143,1199],
  v4_ballet_advanced:[94,1141,1201],
  v4_fairy_garden_advanced:[98,1143,1201],
  v4_winter_advanced:[94,1142,1204],
  v6_rose_diary:[100,1146,1208],
  v6_lantern_peach:[98,1144,1208],
  v6_candy_gala:[100,1145,1209],
  v6_cherry_festival:[102,1146,1209],
  v6_moon_lantern:[100,1145,1209],
  v4_traditional_asian_expert:[66,1122,1183],
  v6_ruby_festival:[102,1146,1208],
  v4_fantasy_kingdom_easy:[94,1142,1193],
  v4_ocean_easy:[66,1134,1202],
  v6_cloud_sprite:[106,1148,1210],
  v6_strawberry_sprite:[102,1145,1209],
  v4_fantasy_kingdom_advanced:[100,1144,1195],
  v4_magical_adventure_advanced:[94,1141,1197],
  v4_ocean_advanced:[101,1145,1190],
  v6_aurora_dream:[106,1147,1210],
  v6_pond_fairy:[102,1145,1207],
  v4_magical_adventure_expert:[88,1140,1200],
  v6_enchanted_orchid:[105,1148,1207],
  v6_moonstone_spell:[102,1146,1208],
  v6_sea_glass_spell:[102,1146,1207],
  v6_sunbeam_mage:[106,1147,1209],
  v6_royal_lavender:[106,1147,1210],
  v6_royal_mint:[103,1146,1208],
  v6_royal_rose:[100,1145,1209],
  v6_royal_tea:[102,1146,1208],
  dress_lavender_princess:[97,1144,1201],
  v6_emerald_court:[101,1145,1207],
  v6_pearl_court:[100,1145,1206],
  v6_rose_quartz_court:[98,1144,1199],
  v6_sapphire_court:[96,1142,1207],
  v6_amethyst_queen:[102,1146,1208],
  v6_coral_queen:[95,1142,1199],
  v6_diamond_queen:[100,1145,1206],
  v6_golden_queen:[100,1144,1205],
  v6_starlight_queen:[106,1148,1212]
 };
 function openCollar(g,stem,y0){
  const dims=openings[stem];if(!dims)return;
  const [w,top,base]=dims,mid=1024,y=top-y0,bottom=base-y0;
  g.save();
  function contour(dy){
   g.beginPath();g.moveTo(mid-w,1090-y0);
   g.lineTo(mid-w,y-3+dy);
   g.bezierCurveTo(mid-w,y+(bottom-y)*.41+dy,mid-w*.35,bottom+dy,mid,bottom+dy);
   g.bezierCurveTo(mid+w*.35,bottom+dy,mid+w,y+(bottom-y)*.41+dy,mid+w,y-3+dy);
   g.lineTo(mid+w,1090-y0);g.closePath()
  }
  g.globalCompositeOperation='destination-out';contour(0);g.fill();
  g.globalCompositeOperation='source-atop';g.lineJoin='round';
  contour(3.7);g.strokeStyle='rgba(255,242,224,.52)';g.lineWidth=2.6;g.stroke();
  contour(0);g.strokeStyle='rgba(66,25,36,.66)';g.lineWidth=4.5;g.stroke();
  g.restore()
 }
 function wear(img,file){
  const stem=file.split('/').pop().slice(0,-4),shift=cuffs[stem]||0;
  const g=make(2048,1880),c=g.getContext('2d',{willReadFrequently:true});
  const x0=0,y0=944;
  c.drawImage(img,x0,y0,g.width,g.height,0,0,g.width,g.height);
  if(shift)for(let side=0;side<2;side++){
   const left=side?2048-930:496,top=1160,w=434,h=431;
   const buf=c.getImageData(left-x0,top-y0,w,h),data=buf.data,a=new Uint8ClampedArray(data);
   const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const dx=(side?2047-(left+x):left+x)-750,dy=top+y-1400;
    const u=.92*dx+.392*dy,v=-.392*dx+.92*dy;
    const weight=smooth((v+204)/174)*smooth((171-v)/70)*smooth((u+224)/118)*smooth((132-u)/55)*smooth((850-(dx+750))/43);
    if(!weight)continue;
    const d=weight*(shift+.062*(u-9)),fx=x+(side?1:-1)*d*.92,fy=y-d*.392;
    if(fx<0||fx>=w-1||fy<0||fy>=h-1)continue;
    const X=fx|0,Y=fy|0,ix=(Y*w+X)*4,iy=ix+w*4,off=(y*w+x)*4,ax=fx-X,ay=fy-Y;
    const p=(1-ax)*(1-ay),q=ax*(1-ay),r=(1-ax)*ay,s=ax*ay;
    const l=p*a[ix+3],m=q*a[ix+7],n=r*a[iy+3],o=s*a[iy+7],alpha=l+m+n+o;
    data[off+3]=alpha;
    if(alpha>0)for(let j=0;j<3;j++)data[off+j]=(l*a[ix+j]+m*a[ix+4+j]+n*a[iy+j]+o*a[iy+4+j])/alpha
   }
   c.putImageData(buf,left-x0,top-y0)
  }
  openCollar(c,stem,y0);
  cast(g,x0,y0,7,10,.24);ctx.drawImage(g,x0,y0);g.width=0
 }
 // Only the isolated hair/body group may be erased by A01 cut masks.
 const grouped=new Set(['nape','hair','body','unpin','expression','tint','fringe','cut']);
 let person;
 function merge(){
  if(!person)return;
  ctx=full.getContext('2d');ctx.drawImage(person,0,0);person.width=0;person=null
 }
 for(let i=0;i<rows.length;i++){
  const file=rows[i].file,[img,...masks]=imgs[i];
  const role=rows[i].role;
  if(grouped.has(role)){
   if(!person){person=make(W,H);ctx=person.getContext('2d')}
   if(role==='nape')nape();
   if(role==='cut'){ctx.save();ctx.globalCompositeOperation='destination-out';ctx.drawImage(img,0,0);ctx.restore()}
   else draw(img,masks);
   continue
  }
  merge();
  if(role==='hatFront'){cast(img,0,0,10,16,.33);draw(img);continue}
  if(file===hat?.back_file&&type==='sunhat'){sunBack(img);continue}
  if(file===hat?.file){
   if(topPiece){const {t,x,y}=topPiece;cast(t,x,y,12,19,.36);ctx.drawImage(t,x,y);t.width=0}
   else{cast(img,0,0,11,16,.32);draw(img)}continue
  }
  if(file===garment){wear(img,file);continue}
  if(file===manifest.forearms){
   // Only paint the part of the arm that crosses the skirt. The trumpet
   // sleeve, including its jeweled cuff, must stay in front of the elbow.
   const start=look.dress==='m_v4_magical_adventure_easy'?1736:1570;
   ctx.save();ctx.beginPath();ctx.rect(0,start,W,H-start);ctx.clip();
   // Original forearm overlay contains stray hair pixels by both wrists.
   // Clip it with the alpha of the body; skip its hard horizontal cut.
   const a=make(W,455),q=a.getContext('2d');
   q.drawImage(img,0,1550,W,455,0,0,W,455);q.globalCompositeOperation='destination-in';
   q.drawImage(foreground,0,1550,W,455,0,0,W,455);
   q.globalCompositeOperation='destination-out';
   for(const m of masks)q.drawImage(m,0,1550,W,455,0,0,W,455);
   ctx.drawImage(a,0,1550);a.width=0;ctx.restore();continue
  }
  if(file===manifest.derived_foreground||file===manifest.master||file.startsWith('reference/v8_hair_')){
   if(file.startsWith('reference/v8_hair_'))nape();
   ctx.save();
   if(hat&&['embroidered_cap','beret'].includes(type)&&hair!=='v8_hair_pigtails'){
    const [x,y,r,b]=hat.bbox,w=r-x,h=b-y;
    ctx.beginPath();ctx.rect(0,0,W,H);
    ctx.moveTo(x+w*.244,0);ctx.lineTo(x+w*.244,y+h*.289);ctx.lineTo(x+w*.756,y+h*.289);ctx.lineTo(x+w*.756,0);ctx.closePath();ctx.clip('evenodd')
   }
   draw(img,masks);ctx.restore();
   if(file===manifest.master&&hat&&type!=='fascinator')unpin();
   continue
  }
  draw(img,masks)
 }
 merge();return full
}
if(typeof module!=='undefined')module.exports={fitElsa};
