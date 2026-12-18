/* V80–V82: fashion atelier. Original layers are never overwritten. */
const EFWAtelier=(()=>{
 "use strict";
 const E=EFWExtras,C=()=>E.context,clone=x=>JSON.parse(JSON.stringify(x)),esc=x=>C().esc(String(x)),variants=new Map();
 const templates={
  m_dress_bunny:{cat:"dress",level:1,label:"Yếm nơ hồng",file:"layers/dress_pink_bunny.png",points:[[1024,1900],[855,1835],[1193,1835],[765,1980],[1283,1980]],r:36},
  m_v4_casual_easy:{cat:"dress",level:1,label:"Áo mint · váy denim",file:"layers/v4_casual_easy.png",points:[[1024,1890],[860,1840],[1188,1840],[760,1985],[1288,1985]],r:35},
  m_v4_school_easy:{cat:"dress",level:1,label:"Sailor · váy xếp ly",file:"layers/v4_school_easy.png",points:[[1024,1900],[860,1840],[1188,1840],[765,1980],[1283,1980]],r:34},
  m_v4_picnic_easy:{cat:"dress",level:2,label:"Đầm caro dã ngoại",file:"layers/v4_picnic_easy.png",points:[[1024,1810],[855,1775],[1193,1775],[785,1890],[1263,1890]],r:31},
  m_v4_ballet_easy:{cat:"dress",level:3,label:"Đầm ballet tầng ren",file:"layers/v4_ballet_easy.png",points:[[1024,1880],[850,1800],[1198,1800],[735,1910],[1313,1910]],r:29},
  m_v4_princess_ball_easy:{cat:"dress",level:4,label:"Dạ hội công chúa",file:"layers/v4_princess_ball_easy.png",points:[[1024,2050],[825,1900],[1223,1900],[705,2050],[1343,2050]],r:32},
  v8_bags_heart:{cat:"bag",level:1,label:"Túi trái tim",file:"layers/v8_bags_heart.png",points:[[476,2120],[416,2066],[536,2066]],r:19},
  v8_bags_quilted:{cat:"bag",level:1,label:"Túi chần bông",file:"layers/v8_bags_quilted.png",points:[[476,2121],[412,2080],[540,2080]],r:18},
  v8_bags_satchel:{cat:"bag",level:1,label:"Túi đeo vai",file:"layers/v8_bags_satchel.png",points:[[476,2110],[414,2050],[538,2050]],r:18},
  v7_cream_loafer:{cat:"shoes",level:2,label:"Loafer kem",file:"layers/v7_cream_loafer_",shoe:true,r:15},
  v7_lilac_sneaker:{cat:"shoes",level:2,label:"Sneaker tím",file:"layers/v7_lilac_sneaker_",shoe:true,r:15},
  v8_clips_flower:{cat:"bow",level:2,label:"Kẹp hoa",file:"head_layers/v8_clips_flower__",head:true,r:14},
  v8_clips_star:{cat:"bow",level:2,label:"Kẹp sao",file:"head_layers/v8_clips_star__",head:true,r:14},
  v8_crowns_gold:{cat:"charm",level:3,label:"Vương miện vàng",file:"head_layers/v8_crowns_gold__",head:true,r:15}
 };

 /* 26 original Super Star dress silhouettes — inspected on the native 2048×3072 grid. */
 Object.assign(templates,{
  m_v4_birthday_expert:{"cat":"dress","expert":true,"level":1,"label":"Váy Sinh nhật","file":"layers/v4_birthday_expert.png","points":[[1024,1900],[860,1930],[1188,1930],[780,2130],[1268,2130]],"r":24},
  m_v4_casual_expert:{"cat":"dress","expert":true,"level":1,"label":"Váy Thường ngày","file":"layers/v4_casual_expert.png","points":[[1024,1860],[860,1810],[1188,1810],[765,2025],[1283,2025]],"r":24},
  m_v4_school_expert:{"cat":"dress","expert":true,"level":1,"label":"Váy Đến trường","file":"layers/v4_school_expert.png","points":[[1024,1965],[860,1985],[1188,1985],[810,2030],[1238,2030]],"r":24},
  m_v4_autumn_expert:{"cat":"dress","expert":true,"level":1,"label":"Váy Thu vàng","file":"layers/v4_autumn_expert.png","points":[[1024,1850],[855,1840],[1193,1840],[770,1940],[1278,1940]],"r":24},
  m_v6_denim_cloud:{"cat":"dress","expert":true,"level":1,"label":"Váy denim mây xanh","file":"layers/v6_denim_cloud.png","points":[[1024,1810],[860,1820],[1188,1820],[785,1900],[1263,1900]],"r":24},
  m_v6_rainbow_city:{"cat":"dress","expert":true,"level":1,"label":"Váy thành phố cầu vồng","file":"layers/v6_rainbow_city.png","points":[[1024,1885],[875,1845],[1173,1845],[815,2005],[1233,2005]],"r":24},
  m_dress_mint_fairy:{"cat":"dress","expert":true,"level":2,"label":"Váy Tiên hoa","file":"layers/dress_mint_fairy.png","points":[[1024,2040],[865,1910],[1183,1910],[795,2050],[1253,2050]],"r":24},
  m_v4_picnic_expert:{"cat":"dress","expert":true,"level":2,"label":"Váy Dã ngoại","file":"layers/v4_picnic_expert.png","points":[[1024,2080],[860,2070],[1188,2070],[785,2150],[1263,2150]],"r":24},
  m_v4_winter_expert:{"cat":"dress","expert":true,"level":2,"label":"Váy Mùa đông","file":"layers/v4_winter_expert.png","points":[[1024,2080],[860,1940],[1188,1940],[780,2140],[1268,2140]],"r":24},
  m_v6_rose_diary:{"cat":"dress","expert":true,"level":2,"label":"Váy nhật ký hoa hồng","file":"layers/v6_rose_diary.png","points":[[1024,1890],[875,1850],[1173,1850],[820,2010],[1228,2010]],"r":24},
  m_v4_christmas_expert:{"cat":"dress","expert":true,"level":2,"label":"Váy Giáng sinh","file":"layers/v4_christmas_expert.png","points":[[1024,2070],[870,1910],[1178,1910],[755,2020],[1293,2020]],"r":24},
  m_v4_spring_festival_expert:{"cat":"dress","expert":true,"level":2,"label":"Váy Xuân hoa","file":"layers/v4_spring_festival_expert.png","points":[[1024,2070],[830,1930],[1218,1930],[790,2130],[1258,2130]],"r":24},
  m_v4_traditional_asian_expert:{"cat":"dress","expert":true,"level":3,"label":"Váy Lễ hội Á Đông","file":"layers/v4_traditional_asian_expert.png","points":[[1024,1850],[850,1845],[1198,1845],[780,2090],[1268,2090]],"r":24},
  m_v6_ruby_festival:{"cat":"dress","expert":true,"level":3,"label":"Váy lễ hội ruby","file":"layers/v6_ruby_festival.png","points":[[1024,1850],[880,1845],[1168,1845],[830,1930],[1218,1930]],"r":24},
  m_v4_magical_adventure_expert:{"cat":"dress","expert":true,"level":3,"label":"Váy Phiêu lưu nhiệm màu","file":"layers/v4_magical_adventure_expert.png","points":[[1024,1830],[845,1850],[1203,1850],[750,2070],[1298,2070]],"r":24},
  m_v6_enchanted_orchid:{"cat":"dress","expert":true,"level":3,"label":"Váy lan huyền ảo","file":"layers/v6_enchanted_orchid.png","points":[[1024,1890],[865,1850],[1183,1850],[820,1970],[1228,1970]],"r":24},
  m_v6_moonstone_spell:{"cat":"dress","expert":true,"level":3,"label":"Váy phép thuật đá trăng","file":"layers/v6_moonstone_spell.png","points":[[1024,1870],[865,1850],[1183,1850],[820,1980],[1228,1980]],"r":24},
  m_v6_sea_glass_spell:{"cat":"dress","expert":true,"level":3,"label":"Váy phép thuật ngọc biển","file":"layers/v6_sea_glass_spell.png","points":[[1024,1850],[865,1840],[1183,1840],[820,1970],[1228,1970]],"r":24},
  m_v6_sunbeam_mage:{"cat":"dress","expert":true,"level":4,"label":"Váy pháp sư tia nắng","file":"layers/v6_sunbeam_mage.png","points":[[1024,1870],[865,1850],[1183,1850],[820,1980],[1228,1980]],"r":24},
  m_v6_amethyst_queen:{"cat":"dress","expert":true,"level":4,"label":"Váy nữ hoàng thạch anh tím","file":"layers/v6_amethyst_queen.png","points":[[1024,1890],[865,1850],[1183,1850],[820,1970],[1228,1970]],"r":24},
  m_v6_coral_queen:{"cat":"dress","expert":true,"level":4,"label":"Váy nữ hoàng san hô","file":"layers/v6_coral_queen.png","points":[[1024,1870],[865,1850],[1183,1850],[820,1980],[1228,1980]],"r":24},
  m_v6_diamond_queen:{"cat":"dress","expert":true,"level":5,"label":"Váy nữ hoàng kim cương","file":"layers/v6_diamond_queen.png","points":[[1024,1870],[865,1850],[1183,1850],[820,1980],[1228,1980]],"r":24},
  m_v6_golden_queen:{"cat":"dress","expert":true,"level":5,"label":"Váy nữ hoàng vàng","file":"layers/v6_golden_queen.png","points":[[1024,1870],[865,1850],[1183,1850],[820,1980],[1228,1980]],"r":24},
  m_v6_starlight_queen:{"cat":"dress","expert":true,"level":5,"label":"Váy nữ hoàng ánh sao","file":"layers/v6_starlight_queen.png","points":[[1024,1890],[865,1850],[1183,1850],[820,1970],[1228,1970]],"r":24},
  ca1_dress_luna:{"cat":"dress","expert":true,"level":3,"label":"Váy dạ hội Trăng Sao","file":"A01/dress/luna.png","points":[[1024,1920],[865,1850],[1183,1850],[820,2070],[1228,2070]],"r":24},
  w61_dress_frost:{"cat":"dress","expert":true,"level":2,"label":"Váy dạ hội pha lê tuyết","file":"winter61/dress_frost.webp","points":[[1024,1890],[865,1860],[1183,1860],[820,2070],[1228,2070]],"r":24},
  v8_bags_embroidered:{cat:"bag",expert:true,level:2,label:"Túi thêu hoa",file:"layers/v8_bags_embroidered.png",points:[[476,2100],[420,2050],[532,2050]],r:17},
  v8_bags_crystal:{cat:"bag",expert:true,level:3,label:"Túi pha lê",file:"layers/v8_bags_crystal.png",points:[[476,2100],[420,2050],[532,2050]],r:17},
  v8_bags_velvet:{cat:"bag",expert:true,level:2,label:"Túi nhung",file:"layers/v8_bags_velvet.png",points:[[476,2100],[420,2050],[532,2050]],r:17},
  ca1_bag_luna:{cat:"bag",expert:true,level:3,label:"Cặp trăng non",file:"A01/bag/luna.png",points:[[476,2100],[420,2050],[532,2050]],r:17},
  m_shoe_mint_fairy:{cat:"shoes",expert:true,level:2,label:"Giày hoa bạc hà",file:"reference/shoe_mint_fairy_",shoe:true,r:12},
  ca1_shoes_luna:{cat:"shoes",expert:true,level:3,label:"Bốt chạm sao",files:["A01/shoes/left/luna.png","A01/shoes/right/luna.png"],shoe:true,r:13},
  v8_clips_crystal:{cat:"bow",expert:true,level:3,label:"Kẹp tóc pha lê",file:"head_layers/v8_clips_crystal__",head:true,r:13},
  v8_clips_royal_bow:{cat:"bow",expert:true,level:2,label:"Nơ hoàng gia",file:"head_layers/v8_clips_royal_bow__",head:true,r:14},
  v8_clips_rose:{cat:"bow",expert:true,level:2,label:"Kẹp hoa hồng",file:"head_layers/v8_clips_rose__",head:true,r:13},
  v8_crowns_snow:{cat:"charm",expert:true,level:3,label:"Vương miện tuyết",file:"head_layers/v8_crowns_snow__",head:true,r:14},
  v8_crowns_ornate:{cat:"charm",expert:true,level:4,label:"Vương miện hoàng gia",file:"head_layers/v8_crowns_ornate__",head:true,r:14},
  v8_crowns_diamond:{cat:"charm",expert:true,level:5,label:"Vương miện kim cương",file:"head_layers/v8_crowns_diamond__",head:true,r:14}

 });
 const palette={rose:["Hồng đào","#f8b0c4"],mint:["Xanh bạc hà","#a9e3d0"],lilac:["Tím oải hương","#c9b5f2"],ivory:["Trắng ngà","#fff2ce"],gold:["Vàng mật ong","#f2c96b"],blue:["Xanh trời","#a0d1f2"]};
 const shapes={heart:["Trái tim","♡"],flower:["Hoa","✿"],star:["Ngôi sao","★"],pearl:["Hạt tròn","●"]};
 const finishes={thread:["Thêu chỉ","🧵",1],ribbon:["Ruy băng satin","🎀",1],pearl:["Ngọc trai","🤍",2],crystal:["Pha lê","💎",3],glitter:["Kim tuyến","✨",4]};
 const materials={fabric:["Vải","🧶"],thread:["Chỉ thêu","🧵"],ribbon:["Ruy băng","🎀"],pearl:["Ngọc trai","🤍"],crystal:["Pha lê","💎"],glitter:["Kim tuyến","✨"]};
 const ranks=[["🧵","Thợ may nhí",0],["🎀","Nghệ nhân nơ xinh",25],["🌷","Nhà thiết kế tài năng",65],["💎","Nghệ nhân pha lê",120],["👑","Nữ hoàng thiết kế",200]];
 const groups=[["dress","👗 Trang phục"],["bag","👜 Túi xách"],["shoes","👠 Giày"],["bow","🎀 Kẹp tóc"],["charm","👑 Trang sức"]];
 const orders=[
  {id:"mia-heart",npc:"Mia",art:"rivals/mia.webp",name:"Váy hồng dự tiệc",base:"m_v4_birthday_expert",shape:"heart",color:"rose",count:3,coins:12,xp:15,level:1},
  {id:"ruby-star",npc:"Ruby",art:"rivals/ruby.webp",name:"Túi sao tím",base:"v8_bags_quilted",shape:"star",color:"lilac",count:3,coins:14,xp:15,level:1},
  {id:"mia-flower",npc:"Mia",art:"rivals/mia.webp",name:"Váy hoa đi chơi",base:"m_v4_casual_expert",shape:"flower",color:"ivory",count:5,coins:18,xp:20,level:2},
  {id:"ruby-shoe",npc:"Ruby",art:"rivals/ruby.webp",name:"Giày sao vàng",base:"v7_cream_loafer",shape:"star",color:"gold",count:2,coins:20,xp:20,level:2},
  {id:"mia-clip",npc:"Mia",art:"rivals/mia.webp",name:"Kẹp hoa bạc hà",base:"v8_clips_flower",shape:"pearl",color:"mint",count:1,coins:22,xp:25,level:2},
  {id:"ruby-crown",npc:"Ruby",art:"rivals/ruby.webp",name:"Vương miện mộng mơ",base:"v8_crowns_gold",shape:"star",color:"lilac",count:1,coins:30,xp:30,level:3},
  {id:"mia-school",npc:"Mia",art:"rivals/mia.webp",name:"Váy thủy thủ ngọc trai",base:"m_v4_school_expert",shape:"pearl",color:"ivory",count:5,coins:28,xp:30,level:3},
  {id:"mia-autumn",npc:"Mia",art:"rivals/mia.webp",name:"Váy Thu vàng",base:"m_v4_autumn_expert",shape:"flower",color:"gold",count:3,coins:20,xp:20,level:1},
  {id:"ruby-fairy",npc:"Ruby",art:"rivals/ruby.webp",name:"Váy tiên hoa",base:"m_dress_mint_fairy",shape:"heart",color:"mint",count:5,coins:25,xp:25,level:2},
  {id:"mia-moon",npc:"Mia",art:"rivals/mia.webp",name:"Dạ hội đá trăng",base:"m_v6_moonstone_spell",shape:"star",color:"lilac",count:5,coins:32,xp:30,level:3}
 ];
 let tab="design",category="dress",templateMode="expert",templatePage=0,selectedOrder=null,orderQuiz=null,thumbGeneration=0;
 const initial=()=>({materials:{fabric:18,thread:18,ribbon:12,pearl:6,crystal:3,glitter:2},xp:0,nextId:1,products:[],completed:{},draft:null,wins:0});
 function data(s=C().state){if(!s.efwExtras||typeof s.efwExtras!=="object")s.efwExtras={};const d=s.efwExtras.atelier||(s.efwExtras.atelier=initial());return d}
 const level=()=>ranks.reduce((n,r,j)=>data().xp>=r[2]?j+1:n,1);
 const counts=t=>t?.shoe?[2,4]:t?.head?[1]:t?.cat==="dress"?[1,3,5]:[1,3];
 function normalize(x){const t=templates[x?.base];if(!t||!shapes[x.shape]||!palette[x.color]||!finishes[x.finish]||!counts(t).includes(x.count))return null;return {base:x.base,shape:x.shape,color:x.color,finish:x.finish,count:x.count}}
 const baseId=id=>variants.get(id)?.base||id;
 const baseLook=o=>Object.fromEntries(Object.entries(o||{}).map(([k,id])=>[k,baseId(id)]));
 const styleLook=o=>Object.fromEntries(Object.entries(o||{}).filter(([,id])=>variants.has(id)).map(([k,id])=>[k,variants.get(id)]));
 const isCustom=id=>variants.has(id);
 function registerProduct(p,list){const b=list.find(i=>i.id===p.base&&!i.atelier);if(!b||!normalize(p)||!/^atelier_\d+$/.test(p.id)||variants.has(p.id))return false;
  variants.set(p.id,{...normalize(p),id:p.id,name:String(p.name||"Thiết kế Elsa").slice(0,32)});
  list.push({...b,id:p.id,name:String(p.name||"Thiết kế Elsa").slice(0,32),baseId:p.base,atelier:true,owned:false,price:0});return true
 }
 function restore(s,list){const d=s.efwExtras?.atelier;if(!d)return;for(const p of Array.isArray(d.products)?d.products:[])registerProduct(p,list)}
 function allowed(base){const t=templates[base],i=C().get(base);return !!t&&!!i&&level()>=t.level&&(t.expert||C().owns(i)||!i.rank||i.rank<=C().rankIndex(C().state.progress.level)+1)}
 function draft(){const d=data();if(!normalize(d.draft)){const base=category==="dress"?"m_v4_birthday_expert":Object.keys(templates).find(b=>templates[b].cat===category&&allowed(b))||"m_dress_bunny";d.draft={base,shape:"heart",color:"rose",finish:"thread",count:counts(templates[base])[0],name:""}}if(finishes[d.draft.finish][2]>level())d.draft.finish="thread";return d.draft}
 function cost(p){const t=templates[p.base];return {[t.cat==="dress"?"fabric":"ribbon"]:t.cat==="dress"?(t.expert?4:3):2,[p.finish]:p.count,...(p.finish==="ribbon"&&t.cat!=="dress"?{ribbon:p.count+2}:{})}}
 function affordable(p){return Object.entries(cost(p)).every(([k,n])=>(data().materials[k]||0)>=n)}
 const show=()=>{C().save();C().render()}, btn=(a,id,label,selected=false,disabled=false,primary=false)=>'<button class="'+(primary?"primary":"secondary")+(selected?" atelier-selected":"")+'" data-efw-action="'+a+'" data-efw-id="'+esc(id)+'" '+(selected?'aria-pressed="true"':"")+' '+(disabled?"disabled":"")+'>'+label+'</button>';
 function pageFor(base){return Math.max(0,Math.floor(Object.keys(templates).filter(k=>templates[k].cat===templates[base]?.cat&&(templates[base]?.cat!=="dress"||!!templates[k].expert===!!templates[base].expert)).indexOf(base)/8))}
 function rememberName(){const el=document.getElementById("atelier-name");if(el&&typeof el.value==="string")draft().name=el.value.slice(0,32)}
 const award=(title,message,reward)=>E.notify({kind:"success",title,text:message,reward});
 function designLook(p){return {[templates[p.base].cat]:p.base}}
 function craft(){rememberName();const p=draft(),spec=normalize(p),d=data();if(!spec||!allowed(p.base)||finishes[p.finish][2]>level()||!affordable(p))return;
  if(typeof document.querySelector==="function"&&document.querySelector(".atelier-preview .stage[aria-busy=true],.atelier-preview .stage[data-recovery=true]"))return;
  let id;do{id="atelier_"+d.nextId++}while(variants.has(id));const product={...spec,id,name:String(p.name||"Thiết kế "+(d.products.length+1)).trim().slice(0,32)||"Thiết kế Elsa"};
  if(!registerProduct(product,C().items))return;
  for(const [k,n] of Object.entries(cost(p)))d.materials[k]-=n;
  d.products.push(product);C().state.owned.push(id);d.xp+=10;tab="collection";award("🎉 Thiết kế thành công!","Bé đã tạo "+product.name+". Món mới đã có trong Tủ đồ!");show()
 }
 function earn(k,n){let d=data();d.materials[k]=(d.materials[k]||0)+n}
 function onAnswer(q,ok,mode){if(ok&&mode==="practice"){earn("fabric",1);earn("thread",1)}}
 function onWear(s){if(s.mode==="room"){earn("ribbon",1);earn("pearl",1)}}
 function onMatch(c,win){earn("fabric",2);if(win){earn("crystal",c.difficulty==="hard"?3:1);earn("glitter",c.difficulty==="hard"?2:1);if(c.atelierChallenge&&Object.values(c.outfit||{}).some(isCustom)){data().xp+=15;data().wins++;award("✨ Thiết kế tỏa sáng!","Bé đã chiến thắng bằng sản phẩm tự thiết kế. +15 điểm tay nghề!")}}}
 function matchOrder(p,o){return p.base===o.base&&p.shape===o.shape&&p.color===o.color&&p.count===o.count}
 function orderReady(o){return data().products.find(p=>matchOrder(p,o)&&C().state.owned.includes(p.id))}
 function orderStart(id){const o=orders.find(o=>o.id===id);if(!o||data().completed[id]||o.level>level()||!allowed(o.base))return;selectedOrder=id;category=templates[o.base].cat;templateMode=templates[o.base].expert?"expert":"basic";templatePage=pageFor(o.base);data().draft={base:o.base,shape:o.shape,color:o.color,count:o.count,finish:"thread",name:o.name};tab="design";show()}
 function deliver(id){const o=orders.find(o=>o.id===id);if(!o||data().completed[id]||o.level>level()||!orderReady(o))return;
  // A short contextual check, not another unrelated lesson.
  const total=o.count*2;orderQuiz={id,question:"Cần "+o.count+" "+shapes[o.shape][0].toLowerCase()+", mỗi chi tiết dùng 2 hạt trang trí. Cần tất cả bao nhiêu hạt?",answer:total,options:[total+2,total,total-1].sort(()=>Math.random()-.5),feedback:""};C().render()
 }
 function orderAnswer(x){if(!orderQuiz)return;const q=orderQuiz,o=orders.find(o=>o.id===q.id);if(!o||data().completed[o.id]||!orderReady(o)){orderQuiz=null;C().render();return}if(Number(x)!==q.answer){q.feedback="Chưa đúng rồi. Bé hãy đếm lại từng nhóm 2 hạt nhé!";C().render();return}
  data().completed[o.id]=true;data().xp+=o.xp;C().state.coins+=o.coins;earn("fabric",4);earn("ribbon",3);earn("thread",3);orderQuiz=null;selectedOrder=null;tab="orders";award("🎁 Khách hàng rất vui!","Bé đã giao đúng đơn hàng của "+o.npc+"! +"+o.xp+" điểm tay nghề và nguyên liệu mới.",o.coins);show()
 }
 function sectionDesign(){const p=draft(),t=templates[p.base],o=orders.find(x=>x.id===selectedOrder),cs=cost(p);
  const cats=groups.map(([k,n])=>btn("atelier-cat",k,n,category===k,!Object.keys(templates).some(b=>templates[b].cat===k))).join("");
  const choices=Object.entries(templates).filter(([,m])=>m.cat===category&&(category!=="dress"||!!m.expert===(templateMode==="expert"))).sort((a,b)=>category==="dress"?0:Number(!!b[1].expert)-Number(!!a[1].expert));
  const pages=Math.max(1,Math.ceil(choices.length/8));templatePage=Math.min(templatePage,pages-1);
  const molds=choices.slice(templatePage*8,templatePage*8+8).map(([id,m])=>'<button class="atelier-template '+(p.base===id?"atelier-selected":"")+'" data-efw-action="atelier-base" data-efw-id="'+id+'" aria-pressed="'+(p.base===id)+'"><img src="'+esc(C().get(id).thumb)+'" alt=""><span>'+esc(m.label)+'</span>'+(m.expert?'<small class="atelier-premium">💎 Siêu sao</small>':"")+(!allowed(id)?'<small>🔒 Chế tác cấp '+m.level+'</small>':"")+'</button>').join("");
  const moldNav=(category==="dress"?'<div class="atelier-mode-picks">'+btn("atelier-mode","expert","💎 Siêu sao · 26 mẫu",templateMode==="expert")+btn("atelier-mode","basic","Mẫu cơ bản",templateMode==="basic")+'</div>':"")+(pages>1?'<div class="atelier-pagination">'+btn("atelier-page",templatePage-1,"‹ Trước",false,templatePage===0)+'<span>Trang '+(templatePage+1)+'/'+pages+'</span>'+btn("atelier-page",templatePage+1,"Sau ›",false,templatePage===pages-1)+'</div>':"");
  return (o?'<div class="atelier-order-note">💌 Đang thiết kế đơn hàng: '+esc(o.name)+' '+btn("atelier-order-clear","","Thiết kế tự do")+'</div>':"")+'<div class="game-grid efw-studio atelier-grid"><aside class="atelier-preview">'+C().stage(designLook(p),"Elsa",false,"",{[t.cat]:normalize(p)})+'<div class="atelier-name"><label for="atelier-name">Tên sản phẩm</label><input id="atelier-name" maxlength="32" value="'+esc(p.name||"")+'" placeholder="Ví dụ: Váy hoa hồng"></div><div class="atelier-cost">'+Object.entries(cs).map(([k,n])=>'<span class="'+((data().materials[k]||0)<n?"atelier-short":"")+'">'+materials[k][1]+' '+n+' '+materials[k][0]+'</span>').join("")+'</div>'+btn("atelier-craft","","🪡 Hoàn thiện thiết kế",false,!allowed(p.base)||!affordable(p),true)+(!allowed(p.base)?'<p class="atelier-short">🔒 Bé có thể thử tự do. Cần đạt cấp tay nghề '+t.level+' để chế tác mẫu này.</p>':"")+(!affordable(p)?'<p class="atelier-short">Chưa đủ nguyên liệu. Hãy vào Kho nguyên liệu nhé.</p>':"")+'</aside><div class="atelier-controls"><h3>1. Chọn phôi</h3><div class="atelier-chips">'+cats+'</div>'+moldNav+'<div class="atelier-templates">'+molds+'</div><h3>2. Họa tiết</h3><div class="atelier-chips">'+Object.entries(shapes).map(([k,v])=>btn("atelier-shape",k,v[1]+" "+v[0],p.shape===k)).join("")+'</div><h3>3. Màu chi tiết</h3><div class="atelier-colors">'+Object.entries(palette).map(([k,v])=>'<button class="atelier-color '+(p.color===k?"atelier-selected":"")+'" data-efw-action="atelier-color" data-efw-id="'+k+'" aria-pressed="'+(p.color===k)+'"><span style="background:'+v[1]+'"></span>'+esc(v[0])+'</button>').join("")+'</div><h3>4. Chất liệu trang trí</h3><div class="atelier-chips">'+Object.entries(finishes).map(([k,v])=>btn("atelier-finish",k,v[1]+" "+v[0]+(v[2]>level()?" 🔒":""),p.finish===k,v[2]>level())).join("")+'</div><h3>5. Số chi tiết</h3><div class="atelier-chips">'+counts(t).map(n=>btn("atelier-count",n,String(n),p.count===n)).join("")+'</div></div></div>'
 }
 function materialsPage(){const d=data();return '<div class="atelier-materials">'+Object.entries(materials).map(([k,v])=>'<article class="efw-extra-card"><div class="efw-flag">'+v[1]+'</div><h3>'+v[0]+'</h3><strong>'+d.materials[k]+'</strong></article>').join("")+'</div><div class="efw-extra-grid atelier-earn"><article class="efw-extra-card"><h3>📚 Học tập</h3><p>Mỗi câu đúng: 1 vải + 1 chỉ thêu.</p><button class="primary" data-go="math">Học và thu thập</button></article><article class="efw-extra-card"><h3>🎀 Phòng riêng</h3><p>Mỗi lần chọn mặc: 1 ruy băng + 1 ngọc trai.</p><button class="primary" data-go="room">Phối đồ</button></article><article class="efw-extra-card"><h3>🏆 Challenge</h3><p>Tham gia nhận vải, thắng nhận pha lê và kim tuyến.</p><button class="primary" data-go="challenge">Thi đấu</button></article></div>'}
 function ordersPage(){if(orderQuiz)return '<article class="efw-extra-card atelier-question"><h3>💌 Kiểm tra đơn hàng</h3><p>'+esc(orderQuiz.question)+'</p><div class="atelier-chips">'+orderQuiz.options.map(n=>btn("atelier-order-answer",n,String(n),false,false,true)).join("")+'</div><p aria-live="polite">'+esc(orderQuiz.feedback)+'</p>'+btn("atelier-order-cancel","","Để sau")+'</article>';
  return '<div class="atelier-orders">'+orders.map(o=>{const locked=o.level>level()||!allowed(o.base),done=data().completed[o.id],ready=orderReady(o);return '<article class="efw-extra-card atelier-order"><div class="atelier-client"><img src="'+o.art+'" alt="'+o.npc+'"><div><h3>'+esc(o.name)+'</h3><p>'+o.npc+' · 🪙 '+o.coins+' xu</p></div></div><p>'+esc(templates[o.base].label)+' · '+o.count+' '+esc(shapes[o.shape][0].toLowerCase())+' · '+esc(palette[o.color][0])+'</p>'+ (done?'<strong class="atelier-done">✓ Đã giao hàng</strong>':locked?'<strong>🔒 Mở ở cấp '+o.level+'</strong>':ready?btn("atelier-deliver",o.id,"Giao đơn hàng",false,false,true):btn("atelier-order-start",o.id,"Nhận đơn",false,false,true))+'</article>'}).join("")+'</div>'
 }
 function collection(){const d=data();return '<div class="atelier-collection-top"><p>'+d.products.length+' sản phẩm tự thiết kế · '+d.wins+' chiến thắng bộ sưu tập</p>'+btn("atelier-match","","🏆 Challenge nhà thiết kế",false,!d.products.length,true)+'</div>'+(d.products.length?'<div class="atelier-products">'+d.products.slice().reverse().map(p=>'<article class="efw-extra-card atelier-product">'+thumbMarkup(C().get(p.id))+'<h3>'+esc(p.name)+'</h3><p>'+esc(templates[p.base].label)+' · '+p.count+' '+esc(shapes[p.shape][0])+' · '+esc(palette[p.color][0])+'</p>'+btn("atelier-wear",p.id,"🎀 Thử trong Phòng riêng",false,false,true)+btn("atelier-reuse",p.id,"Thiết kế mẫu mới")+'</article>').join("")+'</div>':'<div class="atelier-empty"><img src="stickers/cheer.webp" alt="Elsa"><h3>Bộ sưu tập đang chờ bé!</h3>'+btn("atelier-tab","design","Tạo sản phẩm đầu tiên",false,false,true)+'</div>')}
 function studio(){const d=data(),r=ranks[level()-1],next=ranks[level()];if(tab==="legacy")return '<div class="atelier-back">'+btn("atelier-tab","design","← Xưởng thiết kế mới")+'</div>'+E.legacyStudio();
  return '<section class="efw-extra-panel atelier"><div class="atelier-heading"><div><h1>🪡 Xưởng thiết kế Elsa</h1><p>'+r[0]+' '+r[1]+' · '+d.xp+' điểm tay nghề</p></div>'+btn("atelier-back","","Về trang chủ")+'</div><div class="efw-progress" role="progressbar" aria-label="Điểm tay nghề" aria-valuemin="0" aria-valuemax="'+(next?.[2]||200)+'" aria-valuenow="'+Math.min(d.xp,next?.[2]||200)+'"><span style="width:'+Math.min(100,100*(d.xp-r[2])/Math.max(1,(next?.[2]||r[2]+1)-r[2]))+'%"></span></div><div class="atelier-tabs">'+[["design","✂️ Thiết kế"],["materials","🧶 Nguyên liệu"],["orders","💌 Đơn hàng"],["collection","👗 Bộ sưu tập"],["legacy","🎀 Phối đồ đã có"]].map(([k,n])=>btn("atelier-tab",k,n,tab===k)).join("")+'</div>'+(tab==="design"?sectionDesign():tab==="materials"?materialsPage():tab==="orders"?ordersPage():collection())+'</section>'
 }
 const actions={
  "studio-open":()=>{if(C().hasSession())return;tab="design";category=templates[data().draft?.base]?.cat||"dress";templateMode=data().draft?templates[data().draft.base]?.expert?"expert":"basic":"expert";templatePage=pageFor(data().draft?.base);orderQuiz=null;C().go("studio")},
  "atelier-back":()=>{rememberName();C().save();C().go("home")},
  "atelier-tab":id=>{rememberName();if(!["design","materials","orders","collection","legacy"].includes(id))return;tab=id;orderQuiz=null;show()},
  "atelier-cat":id=>{rememberName();const base=id==="dress"?"m_v4_birthday_expert":Object.keys(templates).find(k=>templates[k].cat===id);if(!base)return;category=id;templateMode=id==="dress"?"expert":"basic";templatePage=0;data().draft={...draft(),base,count:counts(templates[base])[0]};show()},
  "atelier-base":id=>{rememberName();if(!templates[id])return;category=templates[id].cat;templateMode=templates[id].expert?"expert":"basic";data().draft={...draft(),base:id,count:counts(templates[id])[0]};show()},
  "atelier-mode":id=>{rememberName();if(!["expert","basic"].includes(id))return;templateMode=id;templatePage=0;const base=id==="expert"?"m_v4_birthday_expert":"m_dress_bunny";data().draft={...draft(),base,count:counts(templates[base])[0]};show()},
  "atelier-page":id=>{rememberName();const n=Number(id);if(Number.isInteger(n)&&n>=0&&n<4){templatePage=n;show()}},
  "atelier-shape":id=>{rememberName();if(shapes[id]){draft().shape=id;show()}},
  "atelier-color":id=>{rememberName();if(palette[id]){draft().color=id;show()}},
  "atelier-finish":id=>{rememberName();if(finishes[id]&&finishes[id][2]<=level()){draft().finish=id;show()}},
  "atelier-count":id=>{rememberName();const p=draft();if(counts(templates[p.base]).includes(Number(id))){p.count=Number(id);show()}},
  "atelier-craft":craft,"atelier-order-start":orderStart,"atelier-order-clear":()=>{rememberName();selectedOrder=null;show()},"atelier-deliver":deliver,"atelier-order-answer":orderAnswer,"atelier-order-cancel":()=>{orderQuiz=null;C().render()},
  "atelier-wear":id=>{if(isCustom(id)&&C().state.owned.includes(id))C().openRoomItem(id)},
  "atelier-reuse":id=>{const p=variants.get(id);if(!p||!allowed(p.base))return;data().draft={...normalize(p),name:p.name+" mới".slice(0,4)};category=templates[p.base].cat;templateMode=templates[p.base].expert?"expert":"basic";templatePage=pageFor(p.base);tab="design";selectedOrder=null;show()},
  "atelier-match":()=>{if(data().products.length)C().openDesignChallenge()}
 };
 E.register({page:{studio},actions,onAnswer,onWear,onMatch,parent:()=>'<section class="efw-extra-panel"><h2>🪡 Xưởng thiết kế</h2><p>'+data().products.length+' sản phẩm · '+Object.keys(data().completed).length+' đơn hàng · '+data().xp+' điểm tay nghề</p></section>'});
 if(typeof document.addEventListener==="function")document.addEventListener("change",e=>{if(e.target?.id==="atelier-name"){rememberName();C().save()}});
 // Draw only on the opaque approved layer. A source-atop composite cannot change the silhouette.
 function matches(file,s){const t=templates[s.base];return t.files?t.files.includes(file):t.head?file.startsWith(t.file):t.shoe?file.startsWith(t.file)&&/_(left|right)\.png$/.test(file):file===t.file}
 function anchor(img,t,file,make){const small=make(256,384),c=small.getContext("2d",{willReadFrequently:true});c.drawImage(img,0,0,256,384);const a=c.getImageData(0,0,256,384).data;let l=256,b=0,r=0,y0=384;for(let y=t.shoe?331:0;y<384;y++)for(let x=t.shoe?86:0;x<(t.shoe?172:256);x++)if(a[(y*256+x)*4+3]>245){l=Math.min(l,x);r=Math.max(r,x);y0=Math.min(y0,y);b=Math.max(b,y)}
  let x0=(l+r)/2,cy=t.shoe?y0+(b-y0)*.74:(y0+b)/2,best=null,score=Infinity;
  for(let y=y0+3;y<=b-3;y++)for(let x=l+3;x<=r-3;x++){
   const ok=[[-2,-2],[-2,2],[2,-2],[2,2],[0,0]].every(([dx,dy])=>a[((y+dy)*256+x+dx)*4+3]>245);if(!ok)continue;
   const v=(x-x0)**2+(y-cy)**2;if(v<score){score=v;best=[x*8+4,y*8+4]}
  }small.width=0;return best
 }
 function motif(c,x,y,r,s){const color=palette[s.color][1];c.save();c.translate(x,y);c.lineJoin="round";c.lineWidth=2.6;c.shadowColor="#57344666";c.shadowBlur=4;c.shadowOffsetY=2;
  const g=c.createLinearGradient(-r,-r,r,r);g.addColorStop(0,"#fff9ef");g.addColorStop(.38,color);g.addColorStop(1,s.finish==="crystal"||s.finish==="glitter"?"#d4a5d9":"#aa728c");c.fillStyle=g;c.strokeStyle=s.finish==="thread"?"#a96e8a":"#b98759";
  if(s.shape==="heart"){c.beginPath();c.moveTo(0,r*.8);c.bezierCurveTo(-r*1.5,-r*.1,-r*.75,-r*1.35,0,-r*.42);c.bezierCurveTo(r*.75,-r*1.35,r*1.5,-r*.1,0,r*.8);c.closePath();c.fill();c.stroke()}
  else if(s.shape==="star"){c.beginPath();for(let j=0;j<10;j++){const a=-Math.PI/2+j*Math.PI/5,v=j%2?r*.45:r;c.lineTo(Math.cos(a)*v,Math.sin(a)*v)}c.closePath();c.fill();c.stroke()}
  else if(s.shape==="flower"){for(let j=0;j<5;j++){const a=j*2*Math.PI/5;c.beginPath();c.ellipse(Math.cos(a)*r*.55,Math.sin(a)*r*.55,r*.48,r*.40,a,0,Math.PI*2);c.fill();c.stroke()}c.beginPath();c.arc(0,0,r*.27,0,Math.PI*2);c.fillStyle="#f5d67d";c.fill();c.stroke()}
  else{c.beginPath();c.arc(0,0,r*.72,0,Math.PI*2);c.fill();c.stroke()}
  c.shadowColor="transparent";if(s.finish==="thread"){c.setLineDash([3,4]);c.strokeStyle="#ffffffb0";c.lineWidth=2;c.stroke()}
  if(s.finish!=="thread"){c.fillStyle="#fffaf0";c.beginPath();c.ellipse(-r*.24,-r*.29,r*.19,r*.1,-.7,0,Math.PI*2);c.fill()}
  if(s.finish==="crystal"||s.finish==="glitter"){c.strokeStyle="#fffef6";c.lineWidth=2.4;c.beginPath();c.moveTo(-r*.5,0);c.lineTo(r*.5,0);c.moveTo(0,-r*.5);c.lineTo(0,r*.5);c.stroke()}c.restore()
 }
 function decorate(img,file,s,make){const t=templates[s.base];if(!t||!matches(file,s))return img;const out=make(2048,3072),ctx=out.getContext("2d");ctx.drawImage(img,0,0);ctx.globalCompositeOperation="source-atop";
  let pts=t.points?.slice(0,s.count);if(!pts){const a=anchor(img,t,file,make);pts=a?(t.shoe&&s.count===4?[[a[0]-14,a[1]],[a[0]+14,a[1]]]:[a]):[]}
  for(const [x,y] of pts)motif(ctx,x,y,t.shoe&&s.count===4?t.r*.72:t.r,s);ctx.globalCompositeOperation="source-over";return out
 }
 function decorateRows(rows,imgs,styles,make){const specs=Object.values(styles||{}).map(normalize).filter(Boolean),created=[];let decorated=imgs.map((group,i)=>{let s=specs.find(s=>matches(rows[i].file,s));if(!s)return group;let image=decorate(group[0],rows[i].file,s,make);if(image!==group[0])created.push(image);return [image,...group.slice(1)]});return {imgs:decorated,release:()=>created.forEach(c=>{c.width=0})}}
 function thumbMarkup(i){const s=variants.get(i?.id);if(!s)return "";return '<div class="atelier-thumb" data-atelier-thumb="'+i.id+'"><img src="'+esc(i.thumb)+'" alt="'+esc(i.name)+'"><canvas hidden width="200" height="200" role="img" aria-label="'+esc(i.name)+'"></canvas><span>'+shapes[s.shape][1]+' '+esc(palette[s.color][0])+'</span></div>'}
 async function hydrateThumbs(load,sourceMap,plan){if(typeof document.querySelectorAll!=="function")return;const generation=++thumbGeneration;const make=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};
  for(const el of document.querySelectorAll("[data-atelier-thumb]")){if(generation!==thumbGeneration)return;const s=variants.get(el.dataset.atelierThumb);if(!s)continue;const t=templates[s.base],rows=plan({[t.cat]:s.base}).plan?.filter(r=>matches(r.file,s))||[];if(!rows.length)continue;
   try{const images=await Promise.all(rows.map(r=>load(sourceMap[r.file])));if(!el.isConnected||generation!==thumbGeneration)return;const f=make(256,384),g=f.getContext("2d",{willReadFrequently:true});rows.forEach((r,j)=>{const a=decorate(images[j],r.file,s,make);g.drawImage(a,0,0,256,384);if(a!==images[j])a.width=0});let dat=g.getImageData(0,0,256,384).data,l=256,r=0,top=384,b=0;for(let y=0;y<384;y++)for(let x=0;x<256;x++)if(dat[(y*256+x)*4+3]>50){l=Math.min(x,l);r=Math.max(x,r);top=Math.min(y,top);b=Math.max(y,b)}if(r<=l||b<=top)continue;
    const canvas=el.querySelector("canvas"),ctx=canvas.getContext("2d"),w=r-l+1,h=b-top+1,k=Math.min(184/w,184/h);ctx.clearRect(0,0,200,200);ctx.drawImage(f,l,top,w,h,(200-w*k)/2,(200-h*k)/2,w*k,h*k);canvas.hidden=false;el.querySelector("img").hidden=true;f.width=0
   }catch{}}
 }
 return {templates,palette,shapes,finishes,orders,data,level,cost,normalize,restore,baseId,baseLook,styleLook,isCustom,matches,decorateRows,thumbMarkup,hydrateThumbs,debug:()=>({tab,selectedOrder,orderQuiz,templateMode,templatePage,draft:draft()})};
})();
