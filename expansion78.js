/* V78 — companion care and world tournament. Existing game remains the authority for matches. */
(()=>{
 const E=EFWExtras,C=()=>E.context,esc=x=>C().esc(String(x)),clone=x=>JSON.parse(JSON.stringify(x));
 const P=()=>{const e=E.state();return e.pets||(e.pets={selected:null,companions:{}})};
 const W=()=>{const e=E.state();return e.world||(e.world={region:0,visits:{},won:{},tournament:null,rewards:{}})};
 const tiers=["easy","normal","hard"],tierNames=["Dễ","Nâng cao","Khó"],careNames={feed:"🍎 Cho ăn",play:"🎾 Cùng chơi",rest:"🌙 Nghỉ ngơi"};
 const pets=()=>C().items.filter(i=>i.cat==="pet"),available=()=>pets().filter(i=>C().owns(i)),rank=()=>C().rankIndex(C().state.progress.level);
 const btn=(action,id,label,disabled=false,primary=false)=>'<button class="'+(primary?'primary':'secondary')+'" data-efw-action="'+action+'" data-efw-id="'+esc(id)+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
 const show=()=>{C().save();C().render()};
 function friend(){const p=P(),i=C().get(p.selected);if(!i||i.cat!=="pet"||!C().owns(i))return null;return p.companions[i.id]||null}
 function adopt(id){const i=C().get(id);if(!i||i.cat!=="pet"||!C().owns(i))return;const p=P();p.selected=id;if(!p.companions[id])p.companions[id]={name:i.name,points:0,care:{day:E.dayKey(),done:{}}};show()}
 function care(a){const f=friend();if(!f||!(a in careNames))return;if(f.care?.day!==E.dayKey())f.care={day:E.dayKey(),done:{}};if(f.care.done[a])return;f.care.done[a]=true;f.points++;show();C().toast(f.points===3||f.points===6||f.points===10?"✨ Tình bạn của Elsa và "+f.name+" đã lên cấp!":({feed:"🍎 Bạn nhỏ ăn ngon miệng!",play:"🎾 Bạn nhỏ rất vui khi chơi cùng Elsa!",rest:"🌙 Bạn nhỏ đã nghỉ ngơi!"})[a])}
 function petPage(){const c=C(),p=P(),f=friend(),i=c.get(p.selected),done=f?.care?.day===E.dayKey()?f.care.done:{};
  return '<section class="efw-extra-panel"><div class="heading"><h2>🐾 Góc thú cưng</h2>'+btn("extra-home","","Về trang chủ")+'</div><div class="efw-pet-layout">'+(f&&i?'<article class="efw-extra-card efw-pet-card">'+c.icon(i)+'<h3>'+esc(f.name)+'</h3><div class="efw-friendship" aria-label="'+f.points+' điểm tình bạn">'+(f.points>=10?'👑 Bạn thân lấp lánh':f.points>=6?'🎀 Bạn thân đáng yêu':f.points>=3?'🌸 Bạn nhỏ thân thiết':'💗 Bạn mới')+'</div><div class="efw-progress" role="progressbar" aria-label="Tình bạn" aria-valuemin="0" aria-valuemax="10" aria-valuenow="'+Math.min(f.points,10)+'"><span style="width:'+Math.min(100,f.points*10)+'%"></span></div><div class="efw-name"><label for="efw-pet-name">Đặt tên</label><input id="efw-pet-name" value="'+esc(f.name)+'" maxlength="24">'+btn("pet-name","","Lưu tên")+'</div><div class="efw-extra-actions">'+Object.entries(careNames).map(([a,n])=>btn("pet-care",a,done[a]?'✓ '+n:n,!!done[a])).join("")+'</div><p>Không cần chăm sóc mỗi ngày. Bạn nhỏ luôn vui khi gặp Elsa.</p>'+btn("pet-wear",i.id,"Cùng Elsa thử đồ",false,true)+'</article>':'<article class="efw-extra-card"><div class="efw-flag">🐰</div><h3>Chọn một người bạn nhỏ</h3><p>Những thú cưng bé đã sở hữu đều có thể cùng Elsa chơi.</p></article>')+
  '<div><h3>Bạn nhỏ của Elsa</h3><div class="efw-item-grid">'+available().map(i=>'<article class="efw-item '+(i.id===p.selected?'efw-chosen':'')+'">'+c.icon(i)+'<strong>'+esc(p.companions[i.id]?.name||i.name)+'</strong>'+btn("pet-adopt",i.id,i.id===p.selected?"✓ Đang chơi":"Chơi cùng",i.id===p.selected)+'</article>').join("")+'</div>'+btn("pet-shop","","Đến cửa hàng thú cưng")+'</div></div></section>'
 }
 function visit(n){n=Number(n);if(!Number.isInteger(n)||n<0||n>rank()||n>=C().RANKS.length)return;W().region=n;W().visits[n]=true;show()}
 function tour(){return W().tournament}
 function activeTour(){const t=tour();return t&&t.round<3?t:null}
 function beginTour(){const w=W();if(activeTour())return;const r=rank(),pool=C().availableThemes();if(!pool.length)return;w.tournament={id:E.dayKey()+"-"+Date.now(),region:r,round:0,theme:pool[0],pending:false,finished:false};w.region=r;w.visits[r]=true;show()}
 function playRound(){
  const t=activeTour();if(!t||C().hasSession())return;
  const current=C().state.challenge;if(current?.efwTournament?.id===t.id&&current.efwTournament.round===t.round&&["ready","playing"].includes(current.status)){C().go("challenge");C().resumeExisting();return}
  if(C().state.challenge?.status==="submitted"){C().go("challenge");C().toast("Xem kết quả thử thách hiện tại trước nhé!");return}
  const pool=C().availableThemes();if(!pool.length)return;
  if(!pool.includes(t.theme))t.theme=pool[t.round%pool.length];
  C().go("challenge");if(C().currentScreen()!=="challenge")return;
  t.pending=true;C().save();C().selectTheme(t.theme);C().selectDifficulty(tiers[t.round]);
 }
 E.tournamentGate=()=>{const t=activeTour();return t?.pending?{round:t.round,theme:t.theme,difficulty:tiers[t.round]}:null};
 E.cancelTournamentGate=()=>{const t=activeTour();if(t?.pending){t.pending=false;C().save()}};
 E.tournamentLabel=c=>c?.efwTournament?'🏆 Giải đấu · Vòng '+(c.efwTournament.round+1)+'/3 · '+tierNames[c.efwTournament.round]:"";
 E.tournamentResult=c=>c?.efwTournamentResult||null;
 E.tournamentResultMarkup=c=>{const r=E.tournamentResult(c);if(!r)return "";return '<div class="efw-tour-result '+(r.win?'won':'retry')+'"><strong>'+esc(r.title)+'</strong><p>'+esc(r.message)+'</p>'+btn("tour-result","",r.champion?"Xem giải đấu":r.win?"Vòng tiếp theo":"Thử lại vòng này",false,true)+'</div>'};
 E.markTournament=c=>{const t=activeTour();if(t?.pending){if(c.theme===t.theme&&c.difficulty===tiers[t.round])c.efwTournament={id:t.id,round:t.round};t.pending=false}}
 function onMatch(c,win){
  if(win&&Number.isFinite(c.accountLevel)){const r=C().rankIndex(c.accountLevel);W().won[r]=(W().won[r]||0)+1}
  const t=activeTour();if(!t||c.efwTournament?.id!==t.id||c.efwTournament.round!==t.round||c.theme!==t.theme||c.difficulty!==tiers[t.round])return;
  t.pending=false;
  if(!win){t.last="retry";c.efwTournamentResult={win:false,title:"Chưa vượt qua vòng "+(t.round+1),message:"Elsa vẫn tin bé sẽ làm được. Hãy thử lại vòng này nhé!"};return}
  t.round++;t.last="won";if(t.round>=3){t.finished=true;t.last="champion";const w=W();if(!w.rewards[t.region]){w.rewards[t.region]=true;C().state.coins+=30;t.bonus=30}else t.bonus=0}
  else{const pool=C().availableThemes();if(pool.length)t.theme=pool[t.round%pool.length]}
  c.efwTournamentResult=t.finished?{win:true,champion:true,bonus:t.bonus,title:"🏆 Chúc mừng nhà vô địch!",message:t.bonus?"Elsa nhận thêm "+t.bonus+" xu thưởng vô địch!":"Bé đã nhận thưởng vô địch ở cấp bậc này."}:{win:true,title:"✨ Đã vượt qua vòng "+t.round+"/3!",message:"Tuyệt vời! Vòng "+(t.round+1)+" đã mở khóa."};
 }
 function worldPage(){
  const c=C(),w=W(),r=rank(),n=Math.min(r,Number(w.region)||0),t=tour(),current=c.RANKS[n];
  return '<section class="efw-extra-panel"><div class="heading"><h2>🌈 Thế giới thời trang</h2>'+btn("extra-home","","Về trang chủ")+'</div><div class="efw-world-grid">'+c.RANKS.map((item,j)=>'<article class="efw-region" style="--region:'+item[3]+'"><div class="efw-region-icon">'+item[0]+'</div><h3>'+esc(item[2])+'</h3><p>'+esc(item[1])+' · Level '+(j*5+1)+'–'+(j*5+5)+'</p><div class="efw-tiny">'+(j>r?'🔒 Chưa mở khóa':w.won[j]?'⭐ '+w.won[j]+' chiến thắng':w.visits[j]?'✓ Đã ghé thăm':'Có thể khám phá')+'</div>'+btn("world-visit",j,j>r?"Chưa mở":j===n?"Đang xem":"Khám phá",j>r)+'</article>').join("")+'</div><article class="efw-extra-card efw-region-detail"><h3>'+current[0]+' '+esc(current[2])+'</h3><p>'+ (n===r?"Elsa đã đến vùng đất thời trang của cấp bậc hiện tại.":"Bé đã mở khóa vùng đất này trong hành trình.")+'</p>'+ (n===r?btn("world-challenge","","Thử thách của vùng đất",false,true):'')+'</article><section class="efw-extra-panel efw-tournament"><h2>🏆 Giải đấu thời trang</h2><p>Chiến thắng lần lượt 3 vòng: Dễ, Nâng cao và Khó. Nếu chưa thắng, bé có thể thử lại vòng đó.</p>'+ (t?'<div class="efw-rounds">'+tiers.map((d,j)=>'<article class="efw-extra-card"><div class="efw-flag">'+(j<t.round?'✅':j===t.round?'✨':'🔒')+'</div><h3>Vòng '+(j+1)+' · '+tierNames[j]+'</h3><p>'+(j<t.round?'Đã chiến thắng':j===t.round?'Sẵn sàng thi đấu':'Chưa mở')+'</p></article>').join("")+'</div>':'')+ (t?.finished?'<h3>🎉 Chúc mừng nhà vô địch!</h3><p>'+(t.bonus?"Elsa nhận thêm "+t.bonus+" xu!":"Bé đã nhận thưởng vô địch của cấp bậc này.")+'</p>'+btn("tour-start","","Thi đấu lại",false,true):t?'<p>'+ (t.last==="retry"?"Hãy thử lại, Elsa tin bé làm được! ":"")+'Chủ đề vòng tiếp theo: '+esc(c.themes[t.theme]?.name||"Thời trang")+'</p>'+btn("tour-round","",(c.state.challenge?.efwTournament?.id===t.id&&c.state.challenge.efwTournament.round===t.round&&["ready","playing"].includes(c.state.challenge.status)?"Tiếp tục vòng ":t.last==="retry"?"Thử lại vòng ":"Bắt đầu vòng ")+(t.round+1),false,true):btn("tour-start","",w.rewards[r]?"Đăng ký giải đấu":"Đăng ký giải đấu · thưởng 30 xu",false,true))+'</section></section>'
 }
 E.register({home:()=>'<section class="efw-extra-panel"><div class="efw-extra-grid"><article class="efw-extra-card"><div class="efw-flag">🐾</div><h3>Góc thú cưng</h3><p>Kết bạn và cùng Elsa vui chơi.</p>'+btn("pets-open","","Gặp bạn nhỏ")+'</article><article class="efw-extra-card"><div class="efw-flag">🌈</div><h3>Thế giới thời trang</h3><p>Khám phá 8 vùng đất và chinh phục giải đấu.</p>'+btn("world-open","","Khám phá thế giới")+'</article></div></section>',page:{pets:petPage,world:worldPage},actions:{
  "extra-home":()=>C().go("home"),"pets-open":()=>C().go("pets"),"world-open":()=>{W().region=rank();C().go("world")},
  "pet-adopt":adopt,"pet-care":care,"pet-name":()=>{const f=friend();if(f){const name=String(document.getElementById("efw-pet-name")?.value||"").trim().slice(0,24);if(name)f.name=name;show()}},
  "pet-shop":()=>C().openShopCategory("pet"),"pet-wear":id=>{const i=C().get(id);if(i?.cat==="pet"&&C().owns(i))C().openRoomItem(id)},
  "world-visit":visit,"world-challenge":()=>C().go("challenge"),"tour-start":beginTour,"tour-round":playRound,"tour-result":()=>{W().region=rank();C().go("world")}
 },onMatch,parent:()=>'<section class="efw-extra-panel"><h2>🌈 Hoạt động mở rộng</h2><p>'+Object.keys(P().companions).length+' thú cưng đã kết bạn · '+Object.keys(W().rewards).length+' cấp bậc đã vô địch</p></section>'});
})();
