/* V76: adaptive rehearsal and a non-destructive design studio. */
(()=>{
 const E=EFWExtras,C=()=>E.context,S=()=>{const e=E.state();return e.study||(e.study={turn:0,queue:[],skills:{}})},D=()=>{const e=E.state();return e.studio||(e.studio={draft:null,saved:[]})};
 const copy=x=>JSON.parse(JSON.stringify(x)), esc=x=>C().esc(String(x)), k=q=>String(q.id||"")+"|"+q.skill+"|"+q.label;
 let seen=new Set(),category="dress",filter="",quiz=null;
 const rememberName=()=>{const e=document.getElementById("efw-design-name");if(e&&typeof e.value==="string")D().draftName=e.value.slice(0,32)};
 function record(q,ok,mode){
  const s=S(),key=k(q);s.turn++;const skill=s.skills[q.skill]||(s.skills[q.skill]={right:0,wrong:0});skill[ok?"right":"wrong"]++;
  const old=s.queue.find(x=>x.key===key);
  if(ok){if(old)s.queue=s.queue.filter(x=>x.key!==key);return}
  const level=mode==="challenge"?(C().state.challenge.accountLevel||C().state.progress.level):C().state.progress.level;
  const clean=copy(q);delete clean._efwReview;
  if(old){old.due=s.turn+3;old.misses++;old.q=clean}else{s.queue.push({key,q:clean,level,due:s.turn+3,misses:1});if(s.queue.length>40)s.queue.shift()}
 }
 E.resetPractice=()=>{seen=new Set()};
 E.reviewQuestion=(level,difficulty,used)=>{
  const s=S(),r=s.queue.filter(x=>x.level<=level&&x.due<=s.turn&&!seen.has(x.key)&&x.q?.options?.map(String).includes(String(x.q.ans))).sort((a,b)=>b.misses-a.misses||a.due-b.due)[0];
  if(!r)return null;seen.add(r.key);return {...copy(r.q),_efwReview:true}
 };
 function weak(){return Object.entries(S().skills).filter(([,v])=>v.wrong>0).sort((a,b)=>(b[1].wrong/(b[1].right+b[1].wrong))-(a[1].wrong/(a[1].right+a[1].wrong))).slice(0,3)}
 E.studyMarkup=()=>'<section class="efw-extra-panel"><h2>📚 Luyện tập thông minh</h2><p>'+ (S().queue.length?'Elsa sẽ gặp lại những dạng câu cần luyện thêm, xen kẽ các câu mới.':'Cùng luyện nhiều dạng toán và tiếng Việt nhé!')+'</p><div class="efw-extra-grid">'+weak().map(([n,v])=>'<article class="efw-extra-card"><strong>'+esc(n)+'</strong><p>Đang luyện thêm</p></article>').join("")+'</div></section>';
 function look(){const d=D();if(!d.draft)d.draft=C().roomSelections(C().state.room);return d.draft}
 function owned(i){return C().owns(i)}
 function candidate(i){const o={...look()};if(!C().equipItem(i,o)||!C().plan15(o).ok)return null;return o}
 function button(a,id,label,disabled=false){return '<button class="secondary" data-efw-action="'+a+'" data-efw-id="'+esc(id)+'" '+(disabled?'disabled':'')+'>'+label+'</button>'}
 function studio(){
  const c=C(),d=D(),o=look(),cats=c.categories.filter(x=>!["all","face","expression","set"].includes(x[0])&&c.items.some(i=>i.cat===x[0]&&owned(i))),items=c.items.filter(i=>i.cat===category&&owned(i)&&(!filter||i.name.toLowerCase().includes(filter.toLowerCase())));
  if(quiz){const q=quiz.q;return '<section class="efw-extra-panel"><div class="heading"><h2>🎀 Hoàn thành bản thiết kế</h2><span class="tag">'+quiz.count+'/3 câu đúng</span></div><p>'+esc(q.skill)+'</p>'+(q.passage?'<div class="reading-passage">'+esc(q.passage)+'</div>':'')+'<h3>'+esc(q.label)+'</h3>'+c.questionVisual(q)+'<div class="answers word-answers">'+q.options.map((x,j)=>button("studio-answer",j,esc(x))).join("")+'</div><p aria-live="polite">'+esc(quiz.feedback||"")+'</p>'+button("studio-cancel","","Tạm dừng")+'</section>'}
  const all=cats.map(([id,n])=>'<button class="secondary '+(category===id?"efw-active":"")+'" aria-pressed="'+(category===id)+'" data-efw-action="studio-category" data-efw-id="'+esc(id)+'">'+esc(n)+'</button>').join("");
  return '<section class="efw-extra-panel"><div class="heading"><h2>🪡 Xưởng thiết kế Elsa</h2>'+button("studio-back","","Về trang chủ")+'</div><div class="game-grid efw-studio"><aside>'+c.stage(o,"Elsa")+'<div class="spaced">'+button("studio-reset","","↺ Bắt đầu lại")+'</div><div class="efw-name"><label for="efw-design-name">Tên thiết kế</label><input id="efw-design-name" maxlength="32" value="'+esc(d.draftName||"")+'" placeholder="Bộ đồ của Elsa"><button class="primary" data-efw-action="studio-save">Lưu thiết kế · 3 câu</button></div><p>Chỉ lưu bản phối. Để mặc thật, chọn từng món trong Phòng riêng.</p></aside><div><div class="spaced">'+all+'</div><div class="efw-name"><label for="efw-design-filter">Tìm tên món</label><input id="efw-design-filter" value="'+esc(filter)+'" placeholder="Tìm trang phục"><button class="secondary" data-efw-action="studio-filter">Tìm</button></div><div class="efw-item-grid">'+items.map(i=>'<article class="efw-item '+(o[i.cat]===i.id?'efw-chosen':'')+'">'+c.icon(i)+'<strong>'+esc(i.name)+'</strong>'+button("studio-choose",i.id,o[i.cat]===i.id?'✓ Đã chọn':'Thử',!candidate(i)) + (o[i.cat]===i.id?button("studio-wear",i.id,"Chọn mặc tại phòng"):"")+'</article>').join("")+(items.length?"":"<p>Chưa có món phù hợp. Hãy thử nhóm khác hoặc mở Cửa hàng.</p>")+'</div></div></div><h3>Thiết kế đã lưu ('+d.saved.length+'/8)</h3><div class="efw-extra-grid">'+d.saved.map((a,j)=>'<article class="efw-extra-card"><strong>'+esc(a.name)+'</strong><p>'+Object.values(a.look).map(id=>esc(c.get(id)?.name||"")).filter(Boolean).join(" · ")+'</p>'+button("studio-load",j,"Mở")+button("studio-delete",j,"Xóa")+'</article>').join("")+'</div></section>'
 }
 function goStudio(){if(C().hasSession())return;quiz=null;C().go("studio")}
 const show=()=>{C().save();C().render()};
 function nextQuiz(){quiz.q=C().nextLessonQuestion(C().state.progress.level,"normal",quiz.used)}
 const actions={
  "studio-open":goStudio,"studio-back":()=>{quiz=null;C().go("home")},
  "studio-category":id=>{rememberName();category=id;filter="";C().render()},
  "studio-filter":()=>{rememberName();filter=String(document.getElementById("efw-design-filter")?.value||"").slice(0,48);C().render()},
  "studio-choose":id=>{const i=C().get(id);if(!i||!owned(i))return;const o=candidate(i);if(o){rememberName();D().draft=o;show();C().focusFitting(".efw-studio aside")}},
  "studio-reset":()=>{rememberName();D().draft={};show()},
  "studio-wear":id=>{const i=C().get(id);if(!i||!owned(i))return;C().openRoomItem(id)},
  "studio-save":()=>{rememberName();if(D().saved.length>=8){C().toast("Bé đã lưu đủ 8 thiết kế. Hãy xóa một bản để lưu bản mới.");return}if(!Object.keys(look()).length){C().toast("Chọn một món trước nhé!");return}quiz={name:String(D().draftName||"Thiết kế của Elsa").trim().slice(0,32)||"Thiết kế của Elsa",look:copy(look()),count:0,used:new Set()};nextQuiz();C().render()},
  "studio-answer":id=>{if(!quiz)return;const q=quiz.q,a=q.options[Number(id)];if(a===undefined)return;const ok=String(a)===String(q.ans);record(q,ok,"studio");quiz.feedback=ok?"✨ Tuyệt vời!":"Đáp án là "+q.ans+". Hãy thử câu khác nhé!";if(ok)quiz.count++;if(quiz.count>=3){D().saved.push({name:quiz.name,look:quiz.look});quiz=null;show();C().toast("✨ Đã lưu thiết kế!");return}nextQuiz();show()},
  "studio-cancel":()=>{quiz=null;C().render()},
  "studio-load":id=>{const a=D().saved[Number(id)];if(a){D().draft=C().roomSelections(a.look);D().draftName=a.name;show()}},
  "studio-delete":id=>{const n=Number(id);if(Number.isInteger(n)&&n>=0&&n<D().saved.length){D().saved.splice(n,1);show()}}
 };
 E.register({home:()=>'<section class="efw-extra-panel"><div class="efw-extra-title"><div><h2>🪡 Xưởng thiết kế Elsa</h2><p>Tự tạo trang phục, chế tác phụ kiện và nhận đơn hàng thời trang.</p>'+button("studio-open","","Vào xưởng thiết kế")+'</div><img src="stickers/cheer.webp" alt="" loading="lazy"></div></section>',page:{studio},actions,onAnswer:record,parent:()=>'<section class="efw-extra-panel"><h2>🧩 Ôn tập thích ứng</h2><p>'+S().queue.length+' câu đang chờ luyện lại.</p>'+weak().map(([n,v])=>'<p>'+esc(n)+' · '+v.right+' đúng, '+v.wrong+' sai</p>').join("")+'</section>'});
 E.studioDebug=()=>quiz;E.legacyStudio=studio;
})();
