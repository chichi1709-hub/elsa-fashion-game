const RANKS=[
["🎀","Cô bé nơ hồng","Vườn nơ hồng","#e975a5"],
["🥿","Lọ Lem lấp lánh","Lâu đài Lọ Lem","#a68cdd"],
["🌷","Nàng tiên hoa","Khu rừng tiên hoa","#69b898"],
["👑","Công chúa pha lê","Cung điện pha lê","#8d9ce0"],
["💎","Nàng thơ kim cương","Vườn kim cương","#b68cdb"],
["🌟","Nữ hoàng ngàn sao","Vương quốc ngàn sao","#d3a24c"],
["🏆","Ngôi sao thời trang","Sân khấu thời trang","#df9b75"],
["🌈","Huyền thoại cầu vồng","Thế giới cầu vồng","#d17cbe"]];
const LESSONS=[
 [
  "Số đến 50, cộng một chữ số",
  "Đọc hiểu, chính tả và ghép tiếng"
 ],
 [
  "Cộng không nhớ, thứ tự số",
  "Ghép tiếng, đọc hiểu và sắp câu"
 ],
 [
  "Cộng không nhớ, so sánh và điền số",
  "Chính tả, vần và câu"
 ],
 [
  "Cộng trừ không nhớ, chục và đơn vị",
  "Đọc hiểu và sắp xếp câu"
 ],
 [
  "Ôn tổng hợp Tuần 3–4",
  "Ghép tiếng, chính tả và đọc hiểu"
 ],
 [
  "Cộng trừ không nhớ, đặt tính",
  "Âm vần, đọc hiểu, câu"
 ],
 [
  "Cộng hai chữ số, tìm số thiếu",
  "Chính tả và câu"
 ],
 [
  "Trừ hai chữ số, so sánh",
  "Ghép tiếng và đọc hiểu"
 ],
 [
  "Tính nhẩm, đặt tính, lời văn",
  "Đọc hiểu và sắp câu"
 ],
 [
  "Ôn tổng hợp Tuần 3–6",
  "Tổng hợp tiếng Việt"
 ],
 [
  "Cộng qua chục, đặt tính",
  "Đọc hiểu, chính tả, sắp câu"
 ],
 [
  "Trừ qua chục, điền số",
  "Âm vần và đọc hiểu"
 ],
 [
  "Cộng trừ có nhớ và không nhớ",
  "Đọc hiểu và câu"
 ],
 [
  "Tính nhẩm, chục và đơn vị",
  "Chính tả và đọc hiểu"
 ],
 [
  "Ôn tổng hợp Tuần 3–8",
  "Tổng hợp tiếng Việt"
 ],
 [
  "Cộng trừ có nhớ trong 50",
  "Đọc hiểu và ghép tiếng"
 ],
 [
  "Đặt tính và tìm số thiếu",
  "Chính tả và câu"
 ],
 [
  "So sánh, lời văn và tính nhẩm",
  "Đọc hiểu và sắp câu"
 ],
 [
  "Chuỗi phép tính, cộng trừ trong 50",
  "Đọc hiểu và chính tả"
 ],
 [
  "Ôn tổng hợp Tuần 3–10",
  "Tổng hợp tiếng Việt"
 ],
 [
  "Lời văn, chuỗi tính và số thiếu",
  "Đọc hiểu, câu và từ"
 ],
 [
  "So sánh, giờ và vị trí",
  "Chính tả và đọc hiểu"
 ],
 [
  "Tính nhẩm, đo lường, đặt tính",
  "Đọc hiểu và dùng từ"
 ],
 [
  "Cộng trừ, hình học và thứ tự",
  "Chính tả và câu"
 ],
 [
  "Ôn tổng hợp Tuần 3–12",
  "Tổng hợp tiếng Việt"
 ],
 [
  "Cộng trừ, quy luật số và lời văn · Triển vọng: số đến 100 từ cấp 26",
  "Đọc hiểu và từ vựng"
 ],
 [
  "Chuỗi phép tính, vị trí, thứ tự",
  "Đọc hiểu và câu"
 ],
 [
  "Tìm số thiếu, đặt tính, suy luận",
  "Chính tả và đọc hiểu"
 ],
 [
  "So sánh, quy luật và hình học",
  "Đọc hiểu và dùng từ"
 ],
 [
  "Ôn tổng hợp Tuần 3–14",
  "Tổng hợp tiếng Việt"
 ],
 [
  "Ba số, hai bước, số thiếu",
  "Đọc hiểu và từ vựng"
 ],
 [
  "Tính ba số và đặt tính",
  "Âm vần, câu và đọc hiểu"
 ],
 [
  "Lời văn hai bước, quy luật",
  "Đọc hiểu và suy luận"
 ],
 [
  "Cộng trừ, logic và vị trí",
  "Đọc hiểu và sắp câu"
 ],
 [
  "Ôn tổng hợp Tuần 3–15",
  "Tổng hợp tiếng Việt"
 ],
 [
  "Tổng hợp trong 50, ba số · Triển vọng: số đến 100 từ cấp 26",
  "Đọc hiểu và dùng từ"
 ],
 [
  "Cộng trừ, quy luật, hai bước",
  "Chính tả và suy luận"
 ],
 [
  "Tổng hợp nhiều dạng · Triển vọng: số đến 100 từ cấp 26",
  "Đọc hiểu và câu"
 ],
 [
  "Tính ba số, lời văn, tư duy",
  "Đọc hiểu và suy luận"
 ],
 [
  "Thử thách tổng hợp toàn hành trình",
  "Tổng hợp tiếng Việt"
 ]
];
const RANK_SIZE=5,MAX_LEVEL=LESSONS.length;
const XP_AWARDS={easy:30,normal:45,hard:60}, OPPONENT_TARGET={easy:70,normal:80,hard:90};
const freshProgress=()=>({level:1,xp:0,advancedWins:0,recent:[],promotions:0,completed:false});
function normalizeProgress(p){let f=freshProgress();if(!p||typeof p!=="object")return f;if(p.completed&&Number(p.level)===36)p={...p,level:37,completed:false,xp:0,advancedWins:0,recent:[]};return {...f,...p,level:Math.max(1,Math.min(MAX_LEVEL,Math.floor(Number(p.level)||1))),xp:Math.max(0,Math.min(100,Number(p.xp)||0)),advancedWins:Math.max(0,Number(p.advancedWins)||0),recent:Array.isArray(p.recent)?p.recent.filter(Number.isFinite).slice(-3):[]}}
const rankIndex=l=>Math.floor((l-1)/RANK_SIZE);
function promotionReady(p){return !p.completed&&p.level%RANK_SIZE===0&&p.xp>=100&&p.advancedWins>=2&&p.recent.length===3&&p.recent.reduce((a,b)=>a+b,0)/3>=80}
function recordMatch(p,c,won,accuracy){p.recent=[...p.recent,accuracy].slice(-3);if(!won||p.completed)return {xp:0,promoted:false};if(c.difficulty!=="easy")p.advancedWins++;let gained=XP_AWARDS[c.difficulty]||45;if(c.promotion){if(p.level%RANK_SIZE===0){p.promotions++;p.advancedWins=0;p.recent=[];p.xp=0;if(p.level===MAX_LEVEL){p.completed=true;p.xp=100;}else p.level++;return {xp:gained,promoted:true}}}
p.xp+=gained;if(p.level%RANK_SIZE===0)p.xp=Math.min(100,p.xp);else if(p.xp>=100){p.level++;p.xp-=100}return {xp:gained,promoted:false}}
function progressMarkup(p,full=false){let r=RANKS[rankIndex(p.level)],l=LESSONS[p.level-1];return '<section class="panel rank-panel" style="--rank:'+r[3]+'"><div class="rank-head"><span class="rank-medal">'+r[0]+'</span><div><div class="eyebrow">'+r[2]+'</div><h2>'+r[1]+' · Cấp '+p.level+'/'+MAX_LEVEL+'</h2><p>'+l[0]+' · '+l[1]+'</p></div></div><div class="rank-xp"><span style="width:'+p.xp+'%"></span></div><p>'+p.xp+'/100 XP'+(p.completed?' · 🏆 Hoàn thành hành trình':'')+'</p>'+(p.level%RANK_SIZE===0&&!p.completed?'<div class="notice">Thi thăng hạng: '+(p.xp>=100?'✓':'○')+' 100 XP · '+(p.advancedWins>=2?'✓':'○')+' '+Math.min(2,p.advancedWins)+'/2 trận Biểu tượng hoặc Siêu sao thắng · '+(p.recent.length===3&&p.recent.reduce((a,b)=>a+b,0)/3>=80?'✓':'○')+' 3 trận gần nhất trung bình ≥80%'+(promotionReady(p)?'<br><button class="primary" data-promotion>✨ Thi thăng hạng</button>':'')+'</div>':'')+(full?'<div class="rank-map">'+RANKS.map((g,i)=>'<details '+(rankIndex(p.level)===i?'open':'')+'><summary>'+g[0]+' '+g[1]+' · '+(i*RANK_SIZE+1)+'–'+(i*RANK_SIZE+RANK_SIZE)+' '+(i<rankIndex(p.level)||p.completed?'✓':i>rankIndex(p.level)?'🔒':'')+'</summary>'+LESSONS.slice(i*RANK_SIZE,i*RANK_SIZE+RANK_SIZE).map((x,j)=>{let n=i*RANK_SIZE+j+1;return '<div class="lesson '+(n===p.level?'current':'')+'"><b>'+(n<p.level||p.completed?'✓':n>p.level?'🔒':'★')+' '+n+'</b><span>'+x[0]+'<small>'+x[1]+'</small></span></div>'}).join('')+'</details>').join('')+'</div>':'<button class="secondary" data-go="journey">Xem lộ trình 40 level</button>')+'</section>'}
function journey(){return progressMarkup(state.progress,true)}
function mathQuestion(l,d){
 let max=l<=3?10:l<=6||l>=13&&l<=18?20:50;
 let a,b,c,ans,label,skill=LESSONS[l-1][0],options,visual;
 const r=(x,y)=>Math.floor(Math.random()*(y-x+1))+x;
 const op=(add,carry,m=max)=>{let pairs=[];for(let x=1;x<=m;x++)for(let y=1;y<=(add?m-x:x);y++)if((add?x%10+y%10>=10:x%10<y%10)===carry)pairs.push([x,y]);return pick(pairs.length?pairs:[[2,1]])};
 const calc=(add,carry)=>{[a,b]=op(add,carry);ans=add?a+b:a-b;label=a+(add?" + ":" − ")+b+" = ?"};
 if(l===1){a=r(1,8);b=r(1,8);ans=a;label="Đếm số hình tròn màu hồng.";visual={kind:"pieces",circles:a,squares:b,halves:0}}
 else if(l===2||l===4||l===8)calc(true,false);
 else if(l===3||l===5||l===9)calc(false,false);
 else if(l===6||l===12)calc(Math.random()<.5,false);
 else if(l===7){a=r(10,50);let tens=Math.random()<.5;ans=tens?Math.floor(a/10):a%10;label="Số "+a+" có mấy "+(tens?"chục":"đơn vị")+"?"}
 else if(l===10){[a,b]=op(true,false);[c,ans]=op(false,false);let right=c-ans;label=a+" + "+b+" □ "+c+" − "+ans;ans=a+b===right?"=":a+b<right?"<":">";options=["<","=",">"]}
 else if(l===11||l===17||l===27){let add=Math.random()<.5;[a,b]=op(add,l!==11);ans=b;label=a+(add?" + ":" − ")+"□ = "+(add?a+b:a-b);if(l===27&&Math.random()<.5){ans=add?"+":"−";label=a+" □ "+b+" = "+(add?a+b:a-b);options=["+","−"]}}
 else if(l===13){a=r(1,9);ans=10-a;label="Cần thêm bao nhiêu vào "+a+" để được 10?"}
 else if(l===14||l===19||l===22){calc(true,true);if(l===22){visual={kind:"vertical",a,b,op:"+"};label="Điền kết quả phép tính đặt theo cột dọc."}}
 else if(l===15||l===20)calc(false,true);
 else if(l===16||l===18||l===24)calc(Math.random()<.5,true);
 else if(l===21){a=r(11,50);b=Math.floor(a/10)*10;ans=a-b;label="Tách "+a+" thành "+b+" và số nào?"}
 else if(l===23){let add=Math.random()<.5;[a,b]=op(add,true);ans=add?a+b:a-b;label="Elsa có "+a+" chiếc nơ. "+(add?"Mia tặng thêm ":"Elsa tặng bạn ")+b+" chiếc. Elsa có bao nhiêu chiếc nơ?"}
 else if(l===25){a=r(1,25);b=r(1,49-a);c=r(1,50-a-b);ans=a+b+c;label=a+" + "+b+" + "+c+" = ?"}
 else if(l===26||l===28){a=r(5,45);b=r(1,a);c=r(1,50-a+b);ans=a-b+c;label=l===28?"Elsa có "+a+" xu, mua nơ hết "+b+" xu rồi được tặng "+c+" xu. Elsa còn bao nhiêu xu?":a+" − "+b+" + "+c+" = ?"}
 else if(l===29||l===32){a=r(1,10);b=r(2,8);ans=a+3*b;label="Số tiếp theo: "+a+", "+(a+b)+", "+(a+2*b)+", □"}
 else if(l===31){a=r(2,8);b=r(1,6);ans=a+b;label="Có bao nhiêu miếng ghép rời nhau?";visual={kind:"pieces",circles:a,squares:0,halves:b}}
 else if(l===33){let n=r(3,12),pos=r(1,n);ans=n-pos+1;label="Có "+n+" bạn xếp hàng. Elsa đứng thứ "+pos+" từ đầu hàng. Elsa đứng thứ mấy từ cuối hàng?"}
 else if(l>=34&&d==="hard"){let bank=GARDEN.thinking.filter(q=>q.options?.includes(q.ans)&&!q.visual&&!/bài trên|hình trên|hình dưới/i.test(q.label)&&[...q.label.matchAll(/\d+/g)].every(m=>+m[0]<=50));if(bank.length)return {...pick(bank)};return mathQuestion(33,d)}
 else return mathQuestion(pick(l>=31?[29,31,33]:[19,20,21,23,25,26,27,28]),d);
 if(d==="hard"&&!options&&!visual&&[2,3,4,5,6,8,9,12,14,15,16,18,19,20,24].includes(l)&&Math.random()<.65){const add=label.includes("+");if(add||label.includes("−")){ans=b;label=a+(add?" + ":" − ")+"□ = "+(add?a+b:a-b)}}
 return {label,ans:String(ans),options:options||numericOptions(ans,max),skill:"Toán · "+skill,visual};
}
const wordPairs=[["b","a","ba","be","bo"],["m","e","me","ma","mi"],["c","á","cá","cò","cỏ"],["n","ơ","nơ","na","no"],["th","ỏ","thỏ","thơ","thả"],["h","oa","hoa","hè","hồ"],["l","á","lá","lê","lò"],["v","é","vé","vở","về"],["ch","im","chim","chăm","chum"]];
const sentences=[["Bé","đọc","sách"],["Mẹ","nấu","cơm"],["Bà","tưới","hoa"],["Bạn Lan","đi","học"],["Chú mèo","nằm","ngủ"],["Bé","vẽ","tranh"],["Bố","trồng","cây"],["Em","yêu","mẹ"],["Bạn Mai","gấp","áo"],["Chim","hót","vang"]];
function vietnameseQuestion(l,d){
 let w=pick(wordPairs),s=pick(sentences),label,ans,options,passage="";
 if(l===1){ans=w[1];label="Tiếng “"+w[2]+"” có phần vần nào?";options=[ans,...shuffle(["a","e","ơ","oa","im","á","ỏ","é"].filter(x=>x!==ans)).slice(0,2)]}
 else if(l===2||l===3||l===6){ans=w[2];label="Ghép “"+w[0]+"” và “"+w[1]+"” thành tiếng nào?";options=[ans,w[3],w[4]]}
 else if(l===4){let q=pick([["🐟","cá","mèo","gà"],["🌸","hoa","lá","cỏ"],["🐇","thỏ","chim","cá"],["📚","sách","bút","nơ"],["🎀","nơ","mũ","áo"],["🐱","mèo","chó","gà"]]);label="Từ nào gọi tên hình "+q[0]+"?";ans=q[1];options=q.slice(1)}
 else if(l===5){ans=w[1];label="Điền vần: "+w[0]+"… để tạo tiếng “"+w[2]+"”.";options=[ans,...shuffle(["a","e","ơ","oa","im","á","ỏ","é"].filter(x=>x!==ans)).slice(0,2)]}
 else if(l>=7&&l<=12||l===17){ans=s.join(" ")+".";if(l===7||l===10||l===11){label="Hoàn thành câu theo mẫu “"+s.join(" ")+"”: "+s[0]+" "+s[1]+" …";ans=s[2];options=[ans,...shuffle([...new Set(sentences.filter(x=>x[1]!==s[1]).map(x=>x[2]))].filter(x=>x!==ans)).slice(0,2)]}else{label="Sắp xếp thành câu đúng: "+shuffle(s).join(" / ");options=[ans,[s[2],s[0],s[1]].join(" ")+".",[s[1],s[2],s[0]].join(" ")+"."]}}
 else if(l===13||l===14||l===15){let bank=GARDEN.vietnameseEasy.filter(q=>q.options?.includes(q.ans)&&!q.passage);return {...pick(bank)}}
 else if(l===16){let q=pick([["Bạn tên gì","?"],["Em đi học","."],["Ôi, đẹp quá","!"],["Hôm nay là thứ mấy","?"],["Bé đang đọc sách","."]]);label="Chọn dấu câu: "+q[0]+" □";ans=q[1];options=[".","?","!"]}
 else if(l===18||l===19||l===20||l===21||l===22){passage=s.join(" ")+". "+s[0]+" rất vui.";label=l===20?"Ai được nhắc đến trong đoạn?":l===21?"Bạn ấy làm gì?":l===22?"Việc gì xảy ra?":"Đoạn văn cho biết "+s[0]+" làm gì?";ans=l===20?s[0]:s[1]+" "+s[2];options=[ans,...shuffle([...new Set(sentences.map(x=>l===20?x[0]:x[1]+" "+x[2]))].filter(x=>x!==ans)).slice(0,2)]}
 else if(l===25||l===31){let set=pick([["hoa","lá","cây","bút"],["áo","váy","giày","cá"],["mèo","chó","thỏ","bàn"],["bút","vở","sách","cam"]]);ans=l===31?set[3]:set[0];label=l===31?"Từ nào khác nhóm?":"Từ nào cùng nhóm với “"+set[1]+"” và “"+set[2]+"”?";options=l===31?set:[ans,set[3],pick(["mưa","nắng","gió"])]}
 else if(l===26){let q=pick([["cao","thấp","dài","rộng"],["nóng","lạnh","ấm","đỏ"],["to","nhỏ","tròn","mềm"],["sáng","tối","vàng","xanh"]]);label="Từ trái nghĩa với “"+q[0]+"” là gì?";ans=q[1];options=q.slice(1)}
 else {let bank=(l>=28?GARDEN.vietnameseHard:GARDEN.vietnameseNormal).filter(q=>q.options?.includes(q.ans)&&q.passage);if(l===28||l===33)bank=bank.filter(q=>/trước|sau|đầu tiên|tiếp theo|cuối/i.test(q.label));if(l>=34)bank=bank.filter(q=>/vì sao|ý chính|bài học|nghĩa|điều gì/i.test(q.label));if(bank.length)return {...pick(bank)};return vietnameseQuestion(19,d)}
 return {label,ans,options:shuffle(options),passage,skill:"Tiếng Việt · "+LESSONS[l-1][1]};
}

// One stop represents five learning levels; stars are earned only after passing them.
function rankPassed(p,i){return Math.min(RANK_SIZE,Math.max(0,(p.completed?MAX_LEVEL:p.level-1)-i*RANK_SIZE))}
function rankStars(p,i){let earned=rankPassed(p,i);return '<span class="rank-stars" aria-label="'+earned+' trên 5 level đã vượt">'+Array.from({length:RANK_SIZE},(_,j)=>'<span aria-hidden="true" class="'+(j<earned?'earned':'unearned')+'">★</span>').join('')+'</span>'}
function trailPoint(n,mobile=false){let i=n-1;return {x:i%2===0? (mobile?27:29):(mobile?73:71),y:105+i*166}}
function trailPath(points){return points.map((p,i)=>{if(!i)return 'M '+p.x+' '+p.y;const q=points[i-1],mid=(q.y+p.y)/2;return 'C '+q.x+' '+mid+' '+p.x+' '+mid+' '+p.x+' '+p.y}).join(' ')}
function trailSvg(p,mobile){const pts=RANKS.map((_,i)=>trailPoint(i+1,mobile));const visited=pts.slice(0,p.completed?RANKS.length:rankIndex(p.level)+1);return '<svg class="trail-svg '+(mobile?'trail-mobile':'trail-desktop')+'" viewBox="0 0 100 1328" preserveAspectRatio="none" aria-hidden="true"><path class="trail-outline" d="'+trailPath(pts)+'" vector-effect="non-scaling-stroke"/><path class="trail-base" d="'+trailPath(pts)+'" vector-effect="non-scaling-stroke"/>'+(visited.length>1?'<path class="trail-visited" d="'+trailPath(visited)+'" vector-effect="non-scaling-stroke"/>':'')+'</svg>'}
function fashionTrail(p){
 let rank=RANKS[rankIndex(p.level)],lesson=LESSONS[p.level-1];
 return '<section id="fashion-journey" class="panel fashion-journey" aria-labelledby="journey-heading"><div class="journey-intro"><div class="journey-motto"><div class="eyebrow">✦ HÀNH TRÌNH TỎA SÁNG ✦</div><h2 id="journey-heading">Con đường thời trang của Elsa</h2><p>8 cấp bậc · Mỗi cấp bậc có 5 level. Thu thập đủ 5 sao để thăng hạng!</p></div><div class="journey-rank" style="--rank:'+rank[3]+'"><span class="journey-rank-icon">'+rank[0]+'</span><div><strong>'+rank[1]+' · Level '+p.level+'/'+MAX_LEVEL+'</strong><p>'+lesson[0]+' · '+lesson[1]+'</p><div class="rank-xp" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+p.xp+'" aria-label="Điểm kinh nghiệm"><span style="width:'+p.xp+'%"></span></div><small>'+p.xp+'/100 XP'+(p.completed?' · Hoàn thành!':'')+'</small></div></div></div><div class="trail-legend"><span><i class="legend-dot done"></i> Đã hoàn thành</span><span><i class="legend-dot current"></i> Cấp bậc hiện tại</span><span><i class="legend-dot locked"></i> Chưa mở khóa</span><span>⭐ 1 level đã vượt</span></div><div class="trail-scroll-label"><span>☝ Cuộn hoặc vuốt để khám phá các cấp bậc tiếp theo</span><span aria-hidden="true">↕</span></div><div id="trail-viewport" class="trail-viewport" tabindex="0" role="region" aria-label="Bản đồ 8 cấp bậc, cuộn dọc để khám phá"><div class="fashion-map">'+RANKS.map((g,i)=>'<div class="trail-zone" style="--zone:'+i+';--rank:'+g[3]+'"></div>').join('')+trailSvg(p,false)+trailSvg(p,true)+RANKS.map((g,i)=>{let d=trailPoint(i+1),m=trailPoint(i+1,true),earned=rankPassed(p,i),status=earned===5?'done':i===rankIndex(p.level)?'current':'locked',label=status==='done'?'Đã hoàn thành':status==='current'?'Cấp bậc hiện tại':'Chưa mở khóa';return '<button type="button" class="trail-stop '+status+'" style="--rank:'+g[3]+';--dx:'+d.x+'%;--dy:'+d.y+'px;--mx:'+m.x+'%;--my:'+m.y+'px" data-trail-rank="'+i+'" aria-label="'+g[1]+', '+earned+' trên 5 level, '+label+'" '+(status==='current'?'aria-current="step"':'')+'>'+rankStars(p,i)+'<span class="stop-icon" aria-hidden="true">'+g[0]+'</span><span class="stop-status" aria-hidden="true">'+(status==='done'?'✓':status==='current'?'★':'🔒')+'</span><span class="stop-level"><strong>'+g[1]+'</strong><small>Level '+(i*5+1)+'–'+(i*5+5)+'</small></span></button>'}).join('')+'<div class="finish-banner">🌈 Huyền thoại thời trang · Đích đến lung linh!</div></div></div>'+(p.level%RANK_SIZE===0&&!p.completed?'<div class="notice">Thi thăng hạng: '+(p.xp>=100?'✓':'○')+' 100 XP · '+(p.advancedWins>=2?'✓':'○')+' '+Math.min(2,p.advancedWins)+'/2 trận Biểu tượng hoặc Siêu sao thắng · '+(p.recent.length===3&&p.recent.reduce((a,b)=>a+b,0)/3>=80?'✓':'○')+' 3 trận gần nhất trung bình ≥80%'+(promotionReady(p)?'<br><button class="primary" data-promotion>✨ Thi thăng hạng</button>':'')+'</div>':'')+'<div class="journey-action"><button class="primary" data-go="challenge">'+(p.completed?'🏆 Tiếp tục thi đấu':'✨ Chinh phục level '+p.level)+'</button></div></section>';
}
function showTrailRank(i){
 if(!Number.isInteger(i)||i<0||i>=RANKS.length)return;
 const p=state.progress,rank=RANKS[i],earned=rankPassed(p,i),current=!p.completed&&i===rankIndex(p.level);
 let dialog=document.createElement('dialog');dialog.className='trail-dialog';dialog.setAttribute('aria-labelledby','trail-dialog-title');
 dialog.innerHTML='<div class="trail-dialog-card" style="--rank:'+rank[3]+'"><button class="trail-close small" type="button" aria-label="Đóng">✕</button><div class="trail-dialog-icon">'+rank[0]+'</div><h2 id="trail-dialog-title">'+rank[1]+'</h2>'+rankStars(p,i)+'<p class="trail-dialog-state">'+earned+'/5 level đã vượt</p>'+LESSONS.slice(i*5,i*5+5).map((lesson,j)=>{let n=i*5+j+1;return '<div class="trail-subject"><strong>'+(j<earned?'⭐':n===p.level?'▶':'🔒')+' Level '+n+'</strong><p>🧮 '+lesson[0]+'</p><p>📚 '+lesson[1]+'</p></div>'}).join('')+(current?'<button class="primary trail-play">✨ Thi đấu level '+p.level+'</button>':'')+'</div>';
 document.body.append(dialog);dialog.querySelector('.trail-close').onclick=()=>dialog.close();const play=dialog.querySelector('.trail-play');if(play)play.onclick=()=>{dialog.close();go('challenge');window.scrollTo({top:0,behavior:'auto'})};dialog.addEventListener('close',()=>dialog.remove(),{once:true});dialog.showModal();
}


// Actual grade-1 Basic bank from Vườn kiến thức, rebased at week 3.
// Rank controls the upper week; each session samples different families before repetition.
function weeklyCeiling(l){return l===1?3:l<=5?4:l<=10?6:l<=15?8:l<=20?10:l<=25?12:l<=30?14:15}
function weeklyPool(l,d,subject){
 const ceiling=weeklyCeiling(l);
 const basic=WEEKLY_GARDEN.filter(q=>q.subject===subject && !q.advanced && q.week>=3&&q.week<=ceiling&&
 (d==="hard"||!["Tư duy vị trí","Tư duy quy luật","Tư duy suy luận","Tư duy logic"].includes(q.family)));
 if(subject==="Toán"&&d==="hard"&&l>=26)return [...basic,...GARDEN_THINKING,...GARDEN_WIDE.filter(q=>q.week<=ceiling)];
 return basic;
}

// Additional Grade 1 exercises. Every answer is fixed by the prompt, not by
// the order of its distractors. The lesson stage, not the shop item, sets scope.
function elsaLanguage(add,week){
 const give=(family,label,answer,alternatives,passage="")=>add({
  subject:"Tiếng Việt",family,label,ans:answer,options:[answer,...alternatives],week,passage,source:"elsa-reading"
 });
 const words=[
  ["bàn","b","an","huyền","cái bàn"],["bóng","b","ong","sắc","quả bóng"],
  ["chim","ch","im","ngang","chim non"],["chổi","ch","ôi","hỏi","cái chổi"],
  ["mèo","m","eo","huyền","mèo con"],["nắng","n","ăng","sắc","tia nắng"],
  ["đèn","đ","en","huyền","đèn pin"],["đũa","đ","ua","ngã","đôi đũa"],
  ["sách","s","ach","sắc","quyển sách"],["trăng","tr","ăng","ngang","mặt trăng"],
  ["trống","tr","ông","sắc","tiếng trống"],["lúa","l","ua","sắc","bông lúa"],
  ["bút","b","ut","sắc","bút chì"],["hồng","h","ông","huyền","hoa hồng"],
  ["cặp","c","ăp","nặng","cặp sách"],["ngỗng","ng","ông","ngã","con ngỗng"],
  ["bếp","b","êp","sắc","nhà bếp"],["vườn","v","ươn","huyền","khu vườn"],
  ["nhím","nh","im","sắc","chú nhím"],["thuyền","th","uyên","huyền","con thuyền"],
  ["sông","s","ông","ngang","dòng sông"],["phấn","ph","ân","sắc","viên phấn"],
  ["rùa","r","ua","huyền","rùa biển"],["kính","k","inh","sắc","mắt kính"],
  ["khăn","kh","ăn","ngang","khăn tay"],["hươu","h","ươu","ngang","hươu cao cổ"],
  ["mũ","m","u","ngã","mũ len"],["nón","n","on","sắc","nón lá"],
  ["lá","l","a","sắc","chiếc lá"],["gạo","g","ao","nặng","hạt gạo"],
  ["cổng","c","ông","hỏi","cổng trường"],["cầu","c","âu","huyền","cây cầu"],
  ["dừa","d","ưa","huyền","quả dừa"],["chân","ch","ân","ngang","bàn chân"],
  ["mắt","m","ăt","sắc","đôi mắt"],["vở","v","ơ","hỏi","quyển vở"],
  ["vải","v","ai","hỏi","tấm vải"],["bánh","b","anh","sắc","bánh mì"],
  ["gấu","g","âu","sắc","gấu bông"],["đỏ","đ","o","hỏi","màu đỏ"],
  ["rừng","r","ưng","huyền","khu rừng"],["nước","n","ươc","sắc","cốc nước"],
  ["sọt","s","ot","nặng","cái sọt"],["mây","m","ây","ngang","đám mây"],
  ["lược","l","ươc","nặng","cái lược"],["hạt","h","at","nặng","hạt đậu"],
  ["thỏ","th","o","hỏi","chú thỏ"],["ghế","gh","ê","sắc","cái ghế"]
 ];
 const others=(arr,i,col)=>[...new Set(arr.slice(i+1).concat(arr.slice(0,i)).map(r=>r[col]).filter(x=>x!==arr[i][col]))].slice(0,2);
 words.forEach(([word,start,rhyme,tone,phrase],i)=>{
  give("Ghép tiếng","Ghép âm “"+start+"” với vần “"+rhyme+"” và thanh "+tone+".",word,others(words,i,0));
  give("Âm vần và chính tả","Tiếng “"+word+"” trong “"+phrase+"” có vần gì? Không ghi dấu thanh.",rhyme,others(words,i,2));
  give("Âm đầu","Âm đầu của tiếng “"+word+"” được viết thế nào?",start,others(words,i,1));
  give("Dấu thanh","Tiếng “"+word+"” mang thanh nào?",tone,others(words,i,3));
 });
 const spell=[
  ["…iếc lá","ch","tr"],["…ường học","tr","ch"],["…uối chín","ch","tr"],["…ái tim","tr","ch"],
  ["…ú thỏ","ch","tr"],["bầu …ời","tr","ch"],["…im sẻ","ch","tr"],["gấu …úc","tr","ch"],
  ["…ợi dây","s","x"],["…e đạp","x","s"],["…ân trường","s","x"],["…anh lá cây","x","s"],
  ["ngôi …ao","s","x"],["…úc xích","x","s"],["dòng …ông","s","x"],["…ếp hàng","x","s"],
  ["…á cờ","l","n"],["…ụ hoa","n","l"],["…ồng đèn","l","n"],["…ước cam","n","l"],
  ["…ớp học","l","n"],["…ón lá","n","l"],["…ời chào","l","n"],["…ắng vàng","n","l"],
  ["…ế gỗ","gh","g"],["…à con","g","gh"],["…i nhớ","gh","g"],["…ấu bông","g","gh"],
  ["…ỉ hè","ngh","ng"],["…ôi nhà","ng","ngh"],["…e nhạc","ngh","ng"],["…ọn núi","ng","ngh"],
  ["…ánh diều","c","k"],["…ẹo dừa","k","c"],["…ủ cà rốt","c","k"],["…ính mắt","k","c"]
 ];
 for(const [s,a,b] of spell)give("Âm vần và chính tả","Điền chữ còn thiếu: "+s,a,[b]);
 const groups=[
  ["đồ dùng học tập","bút chì","thước kẻ","hộp bút","cục tẩy"],
  ["quả","quả cam","quả táo","quả ổi","quả xoài"],
  ["con vật","mèo","thỏ","gà","hươu"],
  ["màu sắc","đỏ","xanh","tím","vàng"],
  ["phương tiện đi lại","ô tô","xe đạp","tàu hỏa","máy bay"],
  ["đồ dùng trong bếp","cái nồi","cái chảo","đôi đũa","cái bát"],
  ["loài hoa","hoa hồng","hoa sen","hoa cúc","hoa mai"],
  ["đồ chơi","búp bê","gấu bông","chong chóng","con quay"],
  ["người thân trong gia đình","ông","bà","bố","mẹ"],
  ["trang phục","áo sơ mi","váy","quần dài","áo khoác"]
 ];
 groups.forEach(([kind,...xs],i)=>{
  for(let k=0;k<4;k++){
   const next=groups[(i+1)%groups.length][k+1],other=groups[(i+2)%groups.length][k+1];
   give("Phân loại từ","Từ nào cùng nhóm với “"+xs[k]+"” và “"+xs[(k+1)%4]+"”?",xs[(k+2)%4],[next,other]);
   if(k===0)give("Từ vựng","Từ nào chỉ "+kind+"?",xs[3],[next,other]);
  }
 });
 const cloze=[
  ["Em dùng … để kẻ đường thẳng.","thước","tẩy","khăn"],["Khi trời mưa, bé mở … để che đầu.","ô","vở","hộp bút"],
  ["Mèo con kêu …","meo meo","gâu gâu","cạp cạp"],["Trên cành cây, chim đang … líu lo.","hót","bơi","bò"],
  ["Bé đội … bảo hiểm khi ngồi trên xe máy.","mũ","giày","áo"],["Chiếc thuyền đang trôi trên …","sông","đồi","sân"],
  ["Mẹ rót nước vào …","cốc","giày","sách"],["Bà dùng kim và … để khâu áo.","chỉ","cát","phấn"],
  ["Bé dùng … để đánh răng.","bàn chải","cái thìa","thước kẻ"],["Bạn Mai … dây ở sân trường.","nhảy","bơi","bay"],
  ["Cá vàng … trong bể.","bơi","hót","chạy"],["Con ong bay đến bông hoa để hút …","mật","sữa","mực"],
  ["Em đeo … sách trên vai.","cặp","quả","cây"],["Con gà trống cất tiếng … vào buổi sáng.","gáy","sủa","hí"],
  ["Đèn giao thông chuyển màu đỏ, em … lại.","dừng","chạy","bay"],["Thấy cô giáo, cả lớp khoanh tay … cô.","chào","đọc","vẽ"],
  ["Khi được bạn giúp, bé nói lời …","cảm ơn","tạm biệt","chúc ngủ ngon"],["Lỡ làm rơi bút của bạn, bé nhặt lên và nói lời …","xin lỗi","chúc mừng","chào buổi sáng"],
  ["Bé … tóc bằng lược.","chải","vẽ","đọc"],["Em dùng … để nghe tiếng chim.","tai","mắt","mũi"]
 ];
 for(const [s,a,b,c] of cloze)give("Dùng từ","Chọn từ điền vào chỗ trống.\n"+s,a,[b,c]);
 const stories=[
  ["Sân trường còn ướt sau cơn mưa. Linh cất dây nhảy và rủ bạn chơi ô ăn quan trong lớp.","Vì sao Linh không chơi nhảy dây ngoài sân?","Sân còn ướt","Linh quên dây","Trời tối"],
  ["Minh gấp một chiếc thuyền giấy. Em đặt thuyền vào chậu nước rồi thổi nhẹ. Thuyền trôi về phía bà.","Thuyền giấy trôi về phía ai?","Bà","Mẹ","Minh"],
  ["Bé mở hộp bút, thấy hai chiếc tẩy. Một chiếc có tên Hà. Bé mang trả bạn ngay.","Nhờ đâu bé biết chiếc tẩy là của Hà?","Trên tẩy có tên Hà","Hà gọi bé","Cô giáo nói"],
  ["Sáng sớm, mẹ phơi áo đỏ và váy xanh. Đến trưa, váy đã khô nhưng áo vẫn ẩm.","Món nào đã khô vào buổi trưa?","Váy xanh","Áo đỏ","Cả hai món"],
  ["Bà gieo hạt đậu vào cốc đất. Ngày nào My cũng tưới ít nước. Sáng nay, một mầm xanh nhú lên.","My chăm hạt đậu bằng cách nào?","Tưới nước","Hái lá","Đổi cốc"],
  ["Gió làm chiếc mũ của Nam rơi xuống cỏ. Cún nhỏ chạy tới, ngậm mũ mang về.","Con vật nào giúp Nam lấy mũ?","Cún nhỏ","Mèo con","Chim sẻ"],
  ["Trước khi ra sân, An buộc dây giày. Em đội mũ rồi chạy ra gặp các bạn.","An làm gì đầu tiên?","Buộc dây giày","Đội mũ","Gặp các bạn"],
  ["Lan chọn hai dải ruy băng. Dải vàng để gói quà, dải tím làm nơ cho em gái.","Lan dùng dải nào để gói quà?","Dải vàng","Dải tím","Cả hai dải"],
  ["Trong giờ vẽ, Bảo quên mang màu. Vy đẩy hộp màu ra giữa bàn để hai bạn cùng dùng.","Việc làm của Vy thể hiện điều gì?","Biết chia sẻ","Vội vàng","Hay quên"],
  ["Bố đặt giỏ ở gốc cây. Na nhặt những quả xoài chín rụng và bỏ vào giỏ.","Chiếc giỏ được đặt ở đâu?","Gốc cây","Trên cành","Cạnh cửa"],
  ["Trên đường đi học, Phúc nghe tiếng chim. Em ngẩng mặt và thấy một tổ nhỏ trên cây bàng.","Tổ chim nằm trên cây gì?","Cây bàng","Cây cam","Cây dừa"],
  ["Mẹ cắt bánh thành các phần nhỏ. Tú mời bà trước rồi mới lấy phần của mình.","Tú mời ai ăn bánh trước?","Bà","Mẹ","Bạn"],
  ["Gần đến giờ ngủ, Mi xếp sách lên kệ. Em chọn một cuốn truyện về chú thỏ để bố đọc.","Cuốn truyện Mi chọn kể về con gì?","Thỏ","Sóc","Gấu"],
  ["Thấy một mẩu giấy trên sân trường, Hải nhặt lên và bỏ vào thùng rác. Sân lại sạch.","Tên nào hợp với câu chuyện của Hải?","Giữ sân trường sạch","Chuyến đi biển","Giờ học hát"],
  ["Chuông reo. Các bạn xếp hàng trước cửa lớp. Hà đứng sau Lan và ngay trước Tú.","Ai đứng giữa Lan và Tú?","Hà","Lan","Tú"],
  ["Tối qua gió lớn làm chậu hoa nghiêng. Sáng nay, ông dựng chậu lên và chèn một hòn đá bên cạnh.","Ông chèn hòn đá để làm gì?","Giữ chậu đứng vững","Hái hoa","Tưới cây"]
 ];
 for(const [p,s,a,b,c] of stories)give("Đọc hiểu",s,a,[b,c],p);
 if(week>=4){
  const sentences=[["Bà","tưới","luống rau"],["Bố","sửa","xe đạp"],["Em","gấp","máy bay"],["Mẹ","khâu","cúc áo"],["Chú ong","hút","mật hoa"],["Bạn An","rửa","hai tay"],["Mai","đọc","truyện tranh"],["Ông","trồng","cây cam"],["Cô giáo","kể","chuyện cổ tích"],["Bé Na","buộc","dây giày"],["Chú mèo","đuổi","quả bóng"],["Bạn Nam","thả","diều giấy"]];
  for(const [who,verb,what] of sentences){
   give("Sắp xếp câu","Dùng đủ ba cụm từ để tạo câu đúng.\n"+what+" / "+who+" / "+verb,who+" "+verb+" "+what+".",[who+" "+what+" "+verb+".",verb+" "+who+" "+what+"."]);
   give("Từ chỉ hoạt động","Trong câu “"+who+" "+verb+" "+what+".”, từ nào chỉ hoạt động?",verb,[who,what]);
  }
 }
 if(week>=6){
  for(const [a,b,c,d] of [["dài","ngắn","hẹp","cao"],["nóng","lạnh","dài","nặng"],["trên","dưới","xanh","xa"],["nhanh","chậm","nhẹ","mới"],["nặng","nhẹ","sạch","dài"],["mở","đóng","xem","tô"],["thấp","cao","hẹp","trắng"],["gần","xa","nặng","tròn"],["trước","sau","to","mới"],["cũ","mới","dài","mỏng"],["thức","ngủ","đọc","viết"],["đầy","vơi","tròn","dày"]]){
   give("Từ trái nghĩa","Từ nào trái nghĩa với “"+a+"”?",b,[c,d]);
   give("Từ trái nghĩa","Tìm từ có nghĩa ngược với “"+b+"”.",a,[c,d]);
  }
  for(const [s,a] of [["Bạn có thích đọc sách không","?"],["Hôm nay là thứ mấy","?"],["Ôi, hoa đẹp quá","!"],["Hồ nước trong xanh biết bao","!"],["Bé để giày ở đâu","?"],["Ai đang gõ cửa","?"],["Chao ôi, cầu vồng đẹp quá","!"],["Mấy giờ lớp mình ra chơi","?"]])
   give("Dấu câu","Điền dấu câu thích hợp: "+s+" □",a,[".","!","?"].filter(x=>x!==a));
 }
}

function elsaMath(add,l,week,d){
 const rndSet=(correct,alt)=>[...new Set([correct,...alt].map(String))];
 const give=(family,label,ans,options=null,visual=null,range=50,advanced=false)=>{
  const q={subject:"Toán",family,label,ans:String(ans),options:options&&rndSet(ans,options),visual,week,range,advanced,source:"elsa-numbers"};
  add(q);
 };
 const missing=(a,b)=>"Điền số còn thiếu.\n"+a+" + □ = "+(a+b);
 const sign=(a,b)=>a===b?"=":a<b?"<":">";
 const dots=["hình tròn","hình vuông","hình tròn và hình vuông"];
 for(let circles=1;circles<=7;circles++)for(let squares=1;squares<=7;squares++){
  const mode=(circles+2*squares)%3;
  give("Quan sát và đếm","Có tất cả bao nhiêu "+dots[mode]+"?",[circles,squares,circles+squares][mode],null,{kind:"pieces",circles,squares,halves:0});
 }
 for(let n=1;n<50;n++){
  const t=Math.floor(n/10),u=n%10;
  give("Thứ tự số","Số liền trước "+n+" là số nào?",n-1);
  give("Thứ tự số","Số liền sau "+n+" là số nào?",n+1);
  if(n>=10){
   give("Chục và đơn vị","Số gồm "+t+" chục và "+u+" đơn vị là số nào?",n);
   give("Chục và đơn vị","Trong số "+n+", chữ số hàng "+(n%2?"đơn vị":"chục")+" là bao nhiêu?",n%2?u:t,[t,u,(u+1)%10,(t+4)%10,(u+2)%10].filter(x=>x!==(n%2?u:t)).slice(0,3));
  }
  if(n<=46){
   const hole=1+n%3;
   give("Tia số","Điền số bị che trên tia số.",n+hole,null,{kind:"line",values:Array.from({length:5},(_,i)=>i===hole?"□":n+i)});
  }
  for(let k=1;k<=3;k++){
   const m=(n*7+k*11)%50+1;
   if(n!==m)give("So sánh","Chọn dấu thích hợp.\n"+n+" □ "+m,sign(n,m),["<","=",">"]);
   const p=(n*3+k*13)%50+1;
   if(new Set([n,m,p]).size===3){
    const nums=[n,m,p],largest=(k+n)%2===0;
    give("So sánh","Tìm số "+(largest?"lớn":"bé")+" nhất trong ba số "+nums.join(", ")+".",largest?Math.max(...nums):Math.min(...nums),nums);
   }
  }
 }
 const stories=[
  (a,b)=>"Mai có "+a+" chiếc nơ. Mẹ tặng thêm "+b+" chiếc. Mai có tất cả bao nhiêu chiếc nơ?",
  (a,b)=>"Giỏ có "+a+" quả cam và "+b+" quả táo. Trong giỏ có tất cả bao nhiêu quả?",
  (a,b)=>"Có "+a+" chú chim trên cây. Thêm "+b+" chú bay tới. Bây giờ có mấy chú chim?",
  (a,b)=>"Hộp thứ nhất có "+a+" hạt cườm, hộp thứ hai có "+b+" hạt. Hai hộp có bao nhiêu hạt cườm?",
  (a,b)=>"An đọc "+a+" trang truyện vào buổi sáng và "+b+" trang khác vào buổi chiều. Cả ngày An đọc mấy trang?",
  (a,b)=>"Lớp trồng "+a+" cây hoa đỏ và "+b+" cây hoa vàng. Cả lớp trồng được mấy cây hoa?"
 ];
 for(let a=1;a<50;a++)for(let b=1;b<=(l<=5?9:25)&&a+b<=50;b++){
  if(a<b||l<11&&a%10+b%10>=10)continue;
  const sum=a+b,k=(a*5+b*7+Math.floor(a/5))%6;
  if(k===0)give("Phép cộng","Tính nhẩm.\n"+a+" + "+b+" = □",sum);
  if(k===1)give("Đặt tính","Tính theo cột dọc.",sum,null,{kind:"vertical",a,b,op:"+"});
  if(k===2)give("Tìm số còn thiếu",missing(a,b),b);
  if(k===3)give("Tách gộp số","Hai số bên dưới gộp thành "+sum+". Ô trống là số nào?",b,null,{kind:"garden",layout:"bond",rows:[[sum],[a],[null]]});
  if(k===4)give("Toán có lời văn",stories[(a+Math.floor(b/2))%stories.length](a,b),sum);
  if(k===5){
   const right=Math.min(50,sum+(a%3)-1);
   give("So sánh","Chọn dấu đúng.\n"+a+" + "+b+" □ "+right,sign(sum,right),["<","=",">"]);
  }
  if(l>=4){
   const route=(a+b*3)%4;
   if(route===0)give("Phép trừ","Tính nhẩm.\n"+sum+" − "+b+" = □",a);
   if(route===1)give("Tìm số còn thiếu","Tìm số bị che.\n"+sum+" − □ = "+a,b);
   if(route===2)give("Đặt tính","Tính theo cột dọc.",a,null,{kind:"vertical",a:sum,b,op:"−"});
   if(route===3)give("Toán có lời văn",a%2?"Có "+sum+" chiếc bút trong hộp. Hà lấy ra "+b+" chiếc. Hộp còn mấy chiếc bút?":"Quầy có "+sum+" tấm thiệp. Cô bán "+b+" tấm. Quầy còn lại bao nhiêu tấm thiệp?",a);
  }
 }
 if(l>=6)for(let n=5;n<=24;n++)for(let i=1;i<=Math.min(n,6);i++){
  give("Vị trí và thứ tự","Có "+n+" bạn xếp hàng. Mai đứng thứ "+i+" từ đầu hàng. Có mấy bạn phía sau Mai?",n-i);
 }
 if(l>=11){
  for(let a=1;a<=12;a++)for(let b=1;b<=3;b++)if(a+b<=12)
   give("Thời gian","Bây giờ là "+a+" giờ. Sau "+b+" giờ nữa là mấy giờ?",a+b,[a,a+b===12?a-1:a+b+1,a===1?7:a-1].filter(x=>x>0));
  for(let a=11;a<=44;a++)for(let b=1;b<=5;b++)
   give("Đo độ dài","Dải ruy băng dài "+a+" cm. Bé cắt đi "+b+" cm. Phần còn lại dài bao nhiêu xăng-ti-mét?",a-b);
 }
 if(l>=16)for(let n=8;n<=38;n++)for(let b=2;b<=6;b++){
  const c=(n+b)%9+1;
  give("Tính ba số",n+" − "+b+" + "+c+" = □",n-b+c);
  give("Chuỗi phép tính","Điền số ở cuối sơ đồ.",n+c-b,null,{kind:"garden",sequence:{nodes:[n,n+c,null],operations:["+"+c,"−"+b]}});
  if(l>=21)give("Toán hai bước","Cửa hàng có "+n+" chiếc mũ. Buổi sáng bán "+b+" chiếc, chiều nhập thêm "+c+" chiếc. Còn mấy chiếc mũ?",n-b+c);
 }
 if(l>=21)for(let a=1;a<=20;a++)for(let b=2;b<=6;b++){
  give("Quy luật","Điền số tiếp theo theo quy luật cộng đều.\n"+a+", "+(a+b)+", "+(a+2*b)+", □",a+3*b);
 }
 if(d==="hard"&&l>=26){
  for(let a=51;a<=95;a++)for(let b=2;b<=9;b++){
   if(a+b>100)continue;
   const route=(a+b*5)%4;
   if(route===0)give("Cộng và tìm số",missing(a,b),b,null,null,100);
   if(route===1)give("Phép trừ","Tính "+(a+b)+" − "+b+".",a,null,null,100);
   if(route===2)give("Toán lời văn","Lớp có "+a+" hạt giống. Cô mang thêm "+b+" hạt. Lớp có tất cả bao nhiêu hạt giống?",a+b,null,null,100);
   if(route===3)give("Thứ tự số","Số nào lớn hơn "+a+" đúng "+b+" đơn vị?",a+b,null,null,100);
  }
  for(let a=3;a<=15;a++)for(let b=1;b<=8;b++){
   const c=(a*3+b)%8+1,top=a+2*b+c;
   give("Tháp số","Mỗi ô phía trên là tổng của hai ô ngay dưới. Tìm số trên đỉnh tháp.",top,null,{kind:"garden",layout:"tower",rows:[[null],[a+b,b+c],[a,b,c]]},50,true);
   give("Suy luận số và lời văn","Sau khi tặng bạn "+b+" viên bi rồi nhận thêm "+c+" viên, An có "+(a+c)+" viên. Lúc đầu An có mấy viên bi?",a+b,null,null,50,true);
   give("Vị trí và thứ tự","Trước Na có "+a+" bạn, sau Na có "+b+" bạn. Cả hàng có bao nhiêu bạn, kể cả Na?",a+b+1,null,null,50,true);
   give("Điền ô phép tính","Điền cùng một số vào hai ô.\n□ + "+b+" = "+(a+b)+"\n□ − "+Math.min(a,c)+" = "+(a-Math.min(a,c)),a,null,null,50,true);
  }
 }
}

// The shelf is immutable. Identity is derived BEFORE shuffling options and
// does not include source, week, outfit, mode, answer order or difficulty.
const normalizeStudyText=s=>String(s||"").normalize("NFC").toLowerCase().replace(/[–−]/g,"-").replace(/\s+/g," ").trim();
function lessonIdentity(q){
 const label=normalizeStudyText(q.label),v=q.visual;
 // A reading passage gets only one turn in the level, even if it has several questions.
 if(q.passage)return "read:"+normalizeStudyText(q.passage);
 if(q.family==="Ghép tiếng")return "spell:"+normalizeStudyText(q.ans);
 if(q.family==="Âm vần và chính tả"){
  const word=label.match(/^tiếng “([^”]+)” .* có vần gì/)?.[1]||label.match(/không ghi dấu thanh\..*\(([^)]+)\)/)?.[1];
  if(word)return "rhyme:"+word;
  if(label.includes("…"))return "cloze:"+label.split(/[.:] /).at(-1);
 }
 if(q.family==="Sắp xếp câu")return "order:"+normalizeStudyText(q.ans);
 let pair=v?.kind==="vertical"?[null,v.a,v.op,v.b]:!v&&label.match(/^(?:tính(?: nhẩm)?[.:]?\s*)?(\d+)\s*([+-])\s*(\d+)(?:\s*=\s*[?□])?[.?]?$/);
 if(pair){
  const a=+pair[1],b=+pair[3];
  return pair[2]==="+"?"add:"+Math.min(a,b)+":"+Math.max(a,b):"sub:"+a+":"+b;
 }
 if(!v){
  const blank=label.match(/(?:^|[.:]\s*)(\d+|□)\s*([+-])\s*(\d+|□)\s*=\s*(\d+)$/);
  if(blank)return "blank:"+blank.slice(1).join("");
  const order=label.match(/^tìm số (lớn|bé) nhất trong ba số (.*)\.$/);
  if(order)return "sort:"+order[1]+":"+order[2].split(", ").sort().join(",");
 }
 return label+"|"+JSON.stringify(v||null);
}
// Two small stable fingerprints keep even long, illustrated lessons out of the save file.
function lessonToken(text){
 let a=2166136261,b=5381;
 for(let i=0;i<text.length;i++){const c=text.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b,33)^c}
 return (a>>>0).toString(36)+"."+(b>>>0).toString(36);
}
const lessonShelves=new Map();
function lessonShelf(l,d){
 const key=l+":"+(d==="hard"?"hard":"basic");
 if(lessonShelves.has(key))return lessonShelves.get(key);
 const week=weeklyCeiling(l),lanes={math:new Map(),words:new Map(),logic:new Map(),wide:new Map()};
 const insert=q=>{
  const token=lessonToken(lessonIdentity(q)),lane=q.subject==="Tiếng Việt"?"words":q.advanced?"logic":q.range===100?"wide":"math";
  const shelf=lanes[lane];let group=shelf.get(q.family);
  if(!group){group={current:[],review:[],extra:[]};shelf.set(q.family,group)}
  const where=q.source.startsWith("elsa-")?"extra":q.advanced||q.week>=Math.max(3,week-2)?"current":"review";
  group[where].push({token,q});
 };
 for(const subject of ["Toán","Tiếng Việt"])weeklyPool(l,d,subject).forEach(insert);
 elsaLanguage(insert,week);elsaMath(insert,l,week,d);
 if(lessonShelves.size>=3)lessonShelves.delete(lessonShelves.keys().next().value);
 lessonShelves.set(key,lanes);
 return lanes;
}

// Additional turns for very long stays at a level. Change the task itself,
// not just the answer order. Each serial is used at most once in a level.
function extraLessonTurn(subject,l,serial){
 const idx=(serial*7919+101*l)%1000003,week=weeklyCeiling(l);
 const at=(xs,i)=>xs[Math.floor(i)%xs.length];
 const make=(family,label,ans,options=null,passage="")=>({subject,family,label,ans:String(ans),options,passage,source:"elsa-extra",week,range:50});
 if(subject==="Toán"){
  const a=idx%50+1,b=Math.floor(idx/50)%50+1,c=Math.floor(idx/2500)%50+1;
  if(new Set([a,b,c]).size<3)return null;
  const values=[a,b,c].sort((x,y)=>x-y),[x,y,z]=values;
  switch(serial%4){
   case 0:return make("So sánh","Số nào lớn hơn "+x+" và bé hơn "+z+"?",y,[x,y,z].map(String));
   case 1:return make("Thứ tự số","Chọn dãy xếp từ bé đến lớn cho các số "+a+", "+b+", "+c+".",values.join(", "),[values,[z,y,x],[x,z,y]].map(r=>r.join(", ")));
   case 2:return make("Đọc bảng số","Hà có "+a+" hạt, An có "+b+" hạt và My có "+c+" hạt. Bạn nào có nhiều hạt nhất?",["Hà","An","My"][[a,b,c].indexOf(z)],["Hà","An","My"]);
   default:return make("Chọn số","Ba thẻ ghi "+a+", "+b+", "+c+". Bỏ thẻ lớn nhất và thẻ bé nhất, còn số nào?",y,[a,b,c].map(String));
  }
 }
 const names=["An","Hà","Lan","Trang","Mi","Mai","Minh","Nam","Bình","Tú","Hân","Khôi","Na","Chi","Sơn","Bảo"];
 const places=["trong lớp","ở thư viện","dưới gốc cây","ngoài hiên","trên sân trường","ở công viên","trong vườn","tại nhà văn hóa"];
 const tasks=[["vẽ","bông hoa"],["đọc","truyện tranh"],["gấp","con thuyền giấy"],["xem","cuốn album"],["tô","bức tranh"],["làm","chiếc vòng tay"],["xếp","mô hình"],["viết","tấm thiệp"],["đếm","các que tính"],["mở","hộp bút"],["xâu","chuỗi hạt"],["cắt","ngôi sao giấy"]];
 const who=at(names,idx),place=at(places,idx/16),j=Math.floor(idx/128)%tasks.length,[verb,object]=tasks[j];
 const other=at(names,idx+1+Math.floor(idx/1536)%14),second=tasks[(j+5)%tasks.length],last=tasks[(j+7)%tasks.length];
 const when=at(["Sáng nay","Chiều nay","Hôm qua","Hôm nay"],idx/18432);
 const p=when+", "+who+" và "+other+" ngồi "+place+". "+who+" "+verb+" "+object+". "+other+" "+second.join(" ")+".";
 switch(serial%4){
  case 0:return make("Đọc hiểu","Ai "+verb+" "+object+"?",who,[who,other,"Cả hai bạn"],p);
  case 1:return make("Từ chỉ hoạt động",who+" làm gì "+place+"?",verb,[verb,second[0],last[0]],p);
  case 2:return make("Đọc hiểu","Hai bạn ngồi ở đâu?",place,[place,at(places,idx/16+1),at(places,idx/16+2)],p);
  default:return make("Dùng từ","Theo đoạn văn, "+other+" "+second[0]+" gì?",second[1],[second[1],object,last[1]],p);
 }
}
const lessonStorePrefix="elsa-questions-v2:";
const inMemoryLessons=new Map(),standaloneRuns=new WeakMap();
function newLessonHistory(raw){
 const valid=raw&&Array.isArray(raw.seen)&&Array.isArray(raw.last)&&raw.last.every(v=>Array.isArray(v));
 return valid?{seen:new Set(raw.seen),last:raw.last.slice(-20),next:raw.next||{}}:{seen:new Set(),last:[],next:{}};
}
function readLessonHistory(l){
 const key=lessonStorePrefix+l;
 let raw=null;
 try{raw=localStorage.getItem(key)}catch{}
 const cached=inMemoryLessons.get(l);
 if(cached&&(!raw||cached.unsaved||cached.raw===raw))return cached.history;
 let data;
 try{data=JSON.parse(raw)}catch{}
 const history=newLessonHistory(data);
 if(!data&&l>1){
  // A new level also avoids the tail of the preceding lesson.
  try{
   const prev=inMemoryLessons.get(l-1)?.history.seen||JSON.parse(localStorage.getItem(lessonStorePrefix+(l-1)))?.seen;
   if(prev)history.seen=new Set([...prev].slice(-120));
  }catch{}
 }
 if(inMemoryLessons.size>=3)inMemoryLessons.delete(inMemoryLessons.keys().next().value);
 inMemoryLessons.set(l,{history,raw});
 return history;
}
function writeLessonHistory(l,h){
 const raw=JSON.stringify({seen:[...h.seen],last:h.last,next:h.next});
 const entry={history:h,raw};
 inMemoryLessons.set(l,entry);
 try{localStorage.setItem(lessonStorePrefix+l,raw)}catch{entry.unsaved=true} // keep newer turns in memory even if an older save is still readable
}
function noteStudyTurn(h,q,token){
 if(h.seen.has(token))return;
 h.seen.add(token);h.last.push([q.subject,q.family,String(q.ans)]);
 if(h.last.length>20)h.last.shift();
}
function resumeStudyHistory(l,p){
 if(!p?.question)return;
 const h=readLessonHistory(l);
 // A pre-upgrade save may contain full prompt stamps from its unfinished item.
 for(const s of p.used||[]){
  if(typeof s!=="string")continue;
  const content=s.split("|#family:")[0],parts=content.split("|");
  if(parts.length===1){if(/^[a-z0-9]+\.[a-z0-9]+$/.test(content))h.seen.add(content);continue}
  if(parts.length===3)try{h.seen.add(lessonToken(lessonIdentity({label:parts[0],passage:parts[1],visual:JSON.parse(parts[2])})))}catch{}
 }
 noteStudyTurn(h,p.question,lessonToken(lessonIdentity(p.question)));
 writeLessonHistory(l,h);
}
function mixedQuestion(l,d,used,h){
 // The short session controls subject cadence, not the repetition barrier.
 if(!h){
  h=standaloneRuns.get(used);
  if(!h){h=newLessonHistory();standaloneRuns.set(used,h)}
 }
 const turn=used.size,tv=turn%3===2,subject=tv?"Tiếng Việt":"Toán";
 const shelf=lessonShelf(l,d);
 const stage=(turn-Math.floor(turn/3))%5;
 const lane=tv?"words":d==="hard"&&l>=26?(stage===0||stage===3?"logic":stage===1?"wide":"math"):"math";
 const recent=h.last.filter(x=>x[0]===subject).reverse();
 const last=recent[0],families=recent.map(x=>x[1]);
 const namedInSession=new Set([...used].map(s=>String(s).split("|#family:"+subject+":")[1]));
 const lastAnswer=h.last.at(-1)?.[2];
 function draw(groups){
  const candidates=[];
  for(const [family,group] of groups){
   const where=Math.random()<(d==="hard" ? 0.85 : d==="normal" ? 0.7 : 0.55)?["current","review"]:["review","current"];
   if(Math.random()<.45)where.unshift("extra");else where.push("extra");
   let chosen=null;
   for(const name of where){
    const bank=group[name],start=Math.floor(Math.random()*bank.length);
    for(let i=0;i<bank.length;i++){
     const entry=bank[(start+i)%bank.length];
     if(h.seen.has(entry.token))continue;
     if(!chosen)chosen=entry;
     if(entry.q.ans!==lastAnswer){chosen=entry;break}
    }
    if(chosen&&chosen.q.ans!==lastAnswer)break;
   }
   if(!chosen)continue;
   const gap=families.indexOf(family);
   // Avoid repeats of the type as well as the exact prompt. Prefer a
   // different topic on every turn, including the first turn of a new item.
   const penalty=(namedInSession.has(family)?32:0)+(gap<0?0:Math.max(0,6-gap))+
    (last?.[1]===family?12:0)+(chosen.q.ans===lastAnswer?2:0);
   candidates.push({chosen,penalty});
  }
  if(!candidates.length)return null;
  const best=Math.min(...candidates.map(x=>x.penalty));
  return pick(candidates.filter(x=>x.penalty===best)).chosen;
 }
 let item=draw(shelf[lane]);
 if(!item&&!tv&&lane!=="math")item=draw(shelf.math);
 if(!item||(item.q.family===last?.[1]&&lane!=="wide"&&lane!=="logic")){
  // Avoid a run of near-identical prompts as individual families run out.
  let n=h.next[subject]||0;
  for(let attempts=0;attempts<10000;attempts++){
   const q=extraLessonTurn(subject,l,n++);
   if(!q||q.family===last?.[1])continue;
   const token=lessonToken(lessonIdentity(q));
   if(!h.seen.has(token)){item={q,token};h.next[subject]=n;break}
  }
 }
 if(!item){
  // After an exceptionally long stay, never recycle a question to fill a slot.
  // The second subject can still have unused exercises.
  item=draw(tv?shelf.math:shelf.words);
  // At the end of both reserves, use a unique five-number window.
  let n=h.next.window||0;
  while(!item){
   const seed=(n++*104729+1009*l)%312500000;
   const nums=Array.from({length:5},(_,i)=>Math.floor(seed/50**i)%50+1);
   if(new Set(nums).size!==5)continue;
   const q={subject:"Toán",family:"So sánh",label:"Tìm số "+(n%2?"lớn":"bé")+" nhất trong dãy: "+nums.join(", ")+".",ans:String((n%2?Math.max:Math.min)(...nums)),week:weeklyCeiling(l),range:50,source:"elsa-extra"};
   const token=lessonToken(lessonIdentity(q));
   if(!h.seen.has(token)){item={q,token};h.next.window=n}
  }
 }
 const {q,token}=item;
 noteStudyTurn(h,q,token);used.add(token+"|#family:"+q.subject+":"+q.family);
 return {...q,skill:q.subject+" · "+q.family,ans:String(q.ans),options:shuffle(q.options?[...q.options]:numericOptions(q.ans,q.range||50))};
}
function nextLessonQuestion(l,d,used){
 const h=readLessonHistory(l),q=mixedQuestion(l,d,used,h);
 writeLessonHistory(l,h);
 return q;
}

// Challenge: keep the grade-level history shared with practice and dressing.
function runwayTask(k,hard,l){
 const int=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1));
 const a=int(3,9),b=int(2,7),c=int(1,4),x=int(5,14),y=int(2,5);
 const make=(family,label,n,explanation,visual,choices)=>{
  const opts=choices||[n,...shuffle([...new Set([n-1,n+1,n-2,n+2,n-3,n+3,n-5,n+5].filter(z=>z>=0&&z<=50))]).slice(0,3)];
  return {subject:"Toán",family,skill:"Toán · "+family,label,ans:String(n),options:shuffle(opts.map(String)),explanation,visual,source:"runway68",week:weeklyCeiling(l),range:50};
 };
 const grid=(rows)=>({kind:"starGrid",rows});
 switch(k){
 case 0:{
  const n=x+a-b;
  return hard?make("Tính ngược",`Lan cho Mai ${a} hạt, rồi nhận thêm ${b} hạt. Lúc này Lan chia đều hết số hạt vào 2 túi, mỗi túi ${x} hạt. Ban đầu Lan có bao nhiêu hạt?`,n+x,`Tính ngược: ${x} + ${x} − ${b} + ${a}.`):
  make("Tính ngược",`An tặng ${a} nhãn dán rồi được thêm ${b} chiếc. Bây giờ An có ${x} chiếc. Lúc đầu An có bao nhiêu chiếc?`,n,`Bớt số được thêm rồi cộng lại số đã tặng: ${x} − ${b} + ${a}.`);
 }
 case 1:{
  const n=a+x+1;
  return hard?make("Xếp hàng",`Hà đứng thứ ${a+1} từ đầu hàng. Bình đứng sau Hà, giữa hai bạn có ${c} bạn. Bình đứng thứ ${x} từ cuối. Hàng có bao nhiêu bạn?`,n+c,`Tính đến Hà có ${a+1} bạn, ở giữa có ${c}, từ Bình đến cuối có ${x}.`):
  make("Xếp hàng",`Mai đứng thứ ${a+1} từ đầu và thứ ${x+1} từ cuối. Hàng có tất cả bao nhiêu bạn?`,n,"Cộng hai vị trí rồi trừ 1 vì Mai được tính hai lần.");
 }
 case 2:{
  const t=a+b;
  return hard?make("Tuổi",`Sau ${c} năm nữa chị sẽ ${t+c} tuổi. Hiện em ${a} tuổi. Khi em bằng tuổi chị hiện nay, chị bao nhiêu tuổi?`,t+b,`Chị hiện ${t} tuổi, hơn em ${b} tuổi. Khi đó chị ${t} + ${b} tuổi.`):
  make("Tuổi",`Năm nay anh ${t} tuổi, em ${a} tuổi. Khi em ${a+y} tuổi thì anh bao nhiêu tuổi?`,t+y,`Cả hai cùng lớn thêm ${y} tuổi.`);
 }
 case 3:{
  const d=["thứ Hai","thứ Ba","thứ Tư","thứ Năm","thứ Sáu","thứ Bảy","Chủ nhật"],i=int(0,6),r=hard?int(2,6):1,s=hard?int(8,19):int(2,6),v=d[(i+r+s)%7];
  return make("Lịch tuần",`${hard?r+" ngày trước":"Hôm qua"} là ${d[i]}. Sau ${s} ngày kể từ hôm nay là thứ mấy?`,v,`Hôm nay là ${d[(i+r)%7]}. Cứ 7 ngày lại cùng thứ.`,null,[v,...shuffle(d.filter(t=>t!==v)).slice(0,3)]);
 }
 case 4:{
  const t=a+b;
  return hard?make("Giải mã hình", "Mỗi hình cùng loại có cùng giá trị. Tìm ★ + ▲.",t+c,`● = ${a}, ▲ = ${b}, ★ = ${a+c}.`,grid([["●","+","●","=",2*a],["●","+","▲","=",t],["★","−","●","=",c]])):
  make("Giải mã hình","Mỗi hình cùng loại có cùng giá trị. Tìm ▲ + ▲.",2*b,`● bằng một nửa của ${2*a}. Lấy ${t} trừ ${a} được ▲.`,grid([["●","+","●","=",2*a],["▲","+","●","=",t]]));
 }
 case 5:{
  const t=int(2,4),m=int(2,3);
  return hard?make("Cân bằng",`1 hộp đỏ nặng bằng ${t} hộp xanh. 1 hộp xanh nặng bằng ${m} viên bi. Cần bao nhiêu viên bi để cân bằng 2 hộp đỏ và ${c} hộp xanh?`,(2*t+c)*m,`Đổi thành ${2*t+c} hộp xanh rồi đếm thêm ${m} viên mỗi lần.`):
  make("Cân bằng",`2 túi giống nhau và ${b} viên bi nặng bằng ${2*a+b} viên bi. Một túi nặng bằng bao nhiêu viên bi?`,a,`Bớt ${b} viên ở hai bên rồi chia đều ${2*a} viên cho 2 túi.`);
 }
 case 6:{
  const n=int(3,8),r=int(1,3);
  return hard?make("Que tính",`Ghép ${n} hình vuông thành một hàng. Hai hình cạnh nhau dùng chung 1 que. Thêm mái tam giác trên mỗi hình, dùng cạnh trên làm đáy. Cần tất cả bao nhiêu que?`,5*n+1,`Nhà đầu cần 6 que, mỗi nhà kế tiếp thêm 5 que.`):
  make("Que tính",`Ghép ${n} hình vuông thành hàng, hai hình cạnh nhau chung 1 que. Có sẵn ${r} que. Cần thêm bao nhiêu que?`,3*n+1-r,`Hình đầu cần 4 que, mỗi hình sau thêm 3 que. Trừ ${r} que có sẵn.`);
 }
 case 7:{
  const n=int(2,4),m=int(3,5),u=int(1,n-1),v=int(1,m-1);
  const cells=Array.from({length:n},(_,i)=>Array.from({length:m},(_,j)=>i<u&&j<v?"◆":"·"));
  return hard?make("Đếm hình vuông",`Lưới có ${n} hàng và ${m} cột. Có bao nhiêu hình vuông cỡ 1 × 1 và 2 × 2 cộng lại?`,n*m+(n-1)*(m-1),`Có ${n*m} ô nhỏ và ${(n-1)*(m-1)} hình gồm 4 ô.`,grid(cells.map(row=>row.map(()=>" ")))) :
  make("Ô lưới",`Mỗi ô cần 1 viên ngọc. Sau khi đặt thêm ${c} viên, còn thiếu bao nhiêu viên?`,n*m-u*v-c,`Có ${n*m} ô, đã có ${u*v} viên. Trừ thêm ${c} viên.`,grid(cells));
 }
 case 8:{
  const step=int(2,5),start=int(1,8),d=hard?[step,step+1,step+2,step+3,step+4]:[step,1,step,1,step],nums=[start];for(const t of d)nums.push(nums.at(-1)+t);
  return make("Quy luật số",`${hard?"Số cộng thêm tăng 1 sau mỗi bước":"Hai bước cộng lặp lại luân phiên"}. Điền số còn thiếu: ${nums.slice(0,5).join(", ")}, ?`,nums[5],`Lần lượt cộng ${d.join(", ")}.`);
 }
 case 9:{
  const total=2*x+c;
  return hard?make("Chia phần",`Hai hộp có ${total} nơ. Chuyển ${y} nơ từ hộp đỏ sang hộp xanh thì hộp đỏ vẫn nhiều hơn ${c} nơ. Lúc đầu hộp đỏ có bao nhiêu nơ?`,x+c+y,`Sau khi chuyển, hộp xanh có ${x}, hộp đỏ có ${x+c}. Trả lại ${y} nơ cho hộp đỏ.`):
  make("Chia phần",`Hai giỏ có ${total} quả. Giỏ to nhiều hơn giỏ nhỏ ${c} quả. Giỏ nhỏ có bao nhiêu quả?`,x,`Bớt ${c} quả ở giỏ to rồi chia đều ${2*x} quả.`);
 }
 case 10:{
  const m=int(2,6),n=int(2,5);
  return hard?make("Đếm chân",`Có ${m+n} con gà và thỏ, đếm được ${2*m+4*n} chân. Có bao nhiêu con thỏ?`,n,`Nếu toàn gà thì có ${2*(m+n)} chân. Mỗi thỏ thêm 2 chân.`):
  make("Đếm chân",`Đếm được ${2*m+4*n} chân của gà và thỏ. Biết có ${n} con thỏ. Có bao nhiêu con gà?`,m,`Thỏ có ${4*n} chân. Các chân còn lại ghép thành từng đôi.`);
 }
 case 11:{
  const m=int(2,4),n=int(2,5),t=int(2,4),s=int(1,3);
  return hard?make("Khối lập phương",`Một khối hộp xếp kín, mỗi tầng có ${m} hàng, mỗi hàng ${n} khối nhỏ. Có 2 tầng. Lấy ra ${s} khối ở tầng trên. Còn bao nhiêu khối nhỏ?`,2*m*n-s,`Mỗi tầng có ${m*n} khối. Cộng hai tầng rồi bớt ${s}.`):
  make("Khối lập phương",`Tháp có ${t} tầng. Tầng trên cùng có ${m} khối. Mỗi tầng dưới nhiều hơn tầng ngay trên 1 khối. Cả tháp có bao nhiêu khối?`,m*t+t*(t-1)/2,`Cộng số khối từng tầng: ${Array.from({length:t},(_,i)=>m+i).join(" + ")}.`);
 }
 case 12:{
  const m=int(2,5),n=int(2,5),p=int(1,4);
  return hard?make("Đường đi",`Robot ở ô số ${x}. Mỗi lượt tiến ${m+p} ô rồi lùi ${p} ô. Sau ${n} lượt trọn vẹn, robot tiến thêm ${c} ô. Robot ở ô số mấy?`,x+n*m+c,`Mỗi lượt tiến được ${m} ô. Bắt đầu từ ô ${x}, đếm ${n} lượt rồi tiến thêm ${c}.`):
  make("Đường đi",`Robot ở ô số ${x}. Mỗi lượt tiến ${m+p} ô rồi lùi ${p} ô. Hết ${n} lượt, robot ở ô số mấy?`,x+n*m,`Mỗi lượt tiến được ${m} ô. Đếm thêm ${m} từ ${x}, đủ ${n} lần.`);
 }
 case 13:{
  const n=int(2,6),m=int(2,5),s=int(1,4);
  return hard?make("Đổi chác",`Đổi ${m} sao lấy 1 hoa, đổi ${n} hoa lấy 1 vương miện. Muốn có 1 vương miện và ${s} hoa, cần ít nhất bao nhiêu sao?`,m*(n+s),`Cần đổi lấy ${n+s} hoa. Mỗi hoa cần ${m} sao.`):
  make("Đổi chác",`Cứ ${m} ngôi sao đổi được 1 nơ. Bé đã có ${s} nơ. Muốn đủ ${s+n} nơ, bé cần đổi thêm bằng bao nhiêu sao?`,m*n,`Cần thêm ${n} nơ, mỗi nơ đổi bằng ${m} sao.`);
 }
 case 14:{
  const m=int(2,5),n=int(1,3),p=int(1,3),row=[a,a+m,a+2*m],rows=[row,row.map(z=>z+n),row.map(z=>z+n+p)];
  const ans=rows[2][2]+(hard?rows[2][1]:0);rows[2][2]="?";if(hard){rows[2][1]="?"}
  return make("Bảng số",hard?"Mỗi bước sang phải cộng cùng một số. Tìm tổng hai ô có dấu ? ở hàng cuối.":"Sang phải luôn cộng cùng một số. Tìm ô còn thiếu.",ans,`Hàng dưới bắt đầu bằng ${rows[2][0]}. Mỗi bước sang phải cộng ${m}.${hard?" Cộng hai số vừa tìm được.":""}`,grid(rows));
 }
 default:{
  const n=int(3,8),m=int(2,5),r=int(1,m-1);
  return hard?make("Khoảng cách",`Trên đoạn đường thẳng dài ${n*m} m, cứ ${m} m trồng một cây, có cây ở cả hai đầu. Mỗi cây treo 2 đèn. Đã có ${c} đèn. Cần thêm mấy đèn?`,2*(n+1)-c,`Có ${n} khoảng nên có ${n+1} cây. Mỗi cây treo 2 đèn, bớt ${c} đèn có sẵn.`):
  make("Khoảng cách",`Có ${n+1} cọc trên một đường thẳng, cách đều nhau ${m} m. Từ cọc đầu đi về phía cọc cuối ${r} m thì còn cách cọc cuối bao nhiêu mét?`,n*m-r,`Có ${n} khoảng, mỗi khoảng ${m} m. Bớt ${r} m đã đi.`);
 }
 }
}
function challengeLesson(l,d,used){
 // Use the previous two pools on alternate math turns. Preserve each third language turn.
 if(d==="easy")return nextLessonQuestion(l,used.size%3===1?"normal":"hard",used);
 if(used.size%3===2)return nextLessonQuestion(l,d,used);
 const h=readLessonHistory(l),recent=h.last.filter(x=>x[0]==="Toán").slice(-6).map(x=>x[1]);
 const previous=h.last.at(-1)?.[2];
 for(let pass=0;pass<64;pass++){
  for(const k of shuffle(Array.from({length:16},(_,j)=>j))){
   const q=runwayTask(k,d==="hard",l);
   if(pass<8&&(recent.includes(q.family)||q.ans===previous))continue;
   const token=lessonToken(lessonIdentity(q));
   if(h.seen.has(token))continue;
   noteStudyTurn(h,q,token);used.add(token+"|#family:Toán:"+q.family);
   writeLessonHistory(l,h);
   return q;
  }
 }
 return nextLessonQuestion(l,"hard",used);
}
