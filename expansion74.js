/* EFW V74 — optional daily story quests. All progress lives alongside the old save. */
const EFWExtras=(()=>{
 "use strict";
 let ctx;
 const parts=[],customPages={},handlers={},answerHooks=[],wearHooks=[],matchHooks=[],parentHooks=[];
 const notices=[];let activeTask=null,noticeOpen=false;
 const dayKey=(date=new Date())=>date.getFullYear()+"-"+String(date.getMonth()+1).padStart(2,"0")+"-"+String(date.getDate()).padStart(2,"0");
 const hash=s=>[...String(s)].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,0);
 function install(c){ctx=c;state();}
 function state(){let e=ctx.state.efwExtras;if(!e||typeof e!=="object"||Array.isArray(e))e=ctx.state.efwExtras={};return e}
 function day(){const e=state(),key=dayKey();if(!e.daily||e.daily.key!==key){const pool=ctx.availableThemes();e.daily={key,theme:pool.length?pool[hash(key)%pool.length]:0,counts:{study:0,wear:0,match:0},claimed:{}}}
  e.daily.counts=e.daily.counts||{};e.daily.claimed=e.daily.claimed||{};return e.daily}
 const tasks=[
  {id:"study",icon:"📘",title:"Thư mời từ học viện",goal:"Trả lời đúng 5 câu trong Học tập",target:5,reward:5,route:"math"},
  {id:"wear",icon:"🎀",title:"Buổi thử đồ của Elsa",goal:"Chọn mặc thành công 2 món trong Phòng riêng",target:2,reward:8,route:"room"},
  {id:"match",icon:"💌",title:"Lời mời đến sàn diễn",goal:"Hoàn thành 1 Challenge, thắng hay thua đều tính",target:1,reward:12,route:"challenge"}
 ];
 function enqueue(notice){notices.push(notice)}
 function tick(id,n=1){const d=day(),q=tasks.find(x=>x.id===id);if(!q)return;const before=Math.max(0,Number(d.counts[id])||0);d.counts[id]=Math.min(q.target,before+n);if(before<q.target&&d.counts[id]>=q.target){if(activeTask===id)activeTask=null;enqueue({kind:"success",id, title:"🎉 Hoàn thành nhiệm vụ!",text:q.title+" · Bé đã làm rất tốt!",reward:q.reward,action:"claim"})}}
 function claim(id){const d=day(),q=tasks.find(x=>x.id===id);if(!q||d.claimed[id]||(d.counts[id]||0)<q.target)return false;d.claimed[id]=true;ctx.state.coins+=q.reward;enqueue({kind:"reward",id,title:"🎁 Elsa nhận thưởng!",text:"Bé đã hoàn thành "+q.title.toLowerCase()+".",reward:q.reward});ctx.save();ctx.render();ctx.toast("🎁 Elsa nhận được "+q.reward+" xu!");return true}
 function openTask(id){const q=tasks.find(x=>x.id===id);if(!q)return;ctx.go(q.route);if(ctx.currentScreen()!==q.route)return;activeTask=id;if(q.route==="challenge"&&ctx.state.challenge?.status!=="submitted"){const d=day();if(ctx.availableThemes().includes(d.theme))ctx.selectTheme(d.theme)}}
 function taskPaused(){const q=tasks.find(x=>x.id===activeTask);if(!q)return;const n=Number(day().counts[q.id])||0;if(n>=q.target){activeTask=null;return}enqueue({kind:"retry",id:q.id,title:"🌷 Chưa hoàn thành nhiệm vụ",text:q.title+" · "+n+"/"+q.target+". Tiến độ đã được lưu. Bé có thể tiếp tục khi sẵn sàng!",action:"retry"});activeTask=null}
 function flushNotices(force=false){
  if(!notices.length||noticeOpen||typeof HTMLDialogElement==="undefined"||document.querySelector("dialog[open]"))return;
  if(!force&&ctx.currentScreen()==="challenge"&&ctx.state.challenge?.status==="finished")return;
  const n=notices.shift(),dialog=document.createElement("dialog");noticeOpen=true;dialog.className="win-dialog efw-notice-dialog";dialog.setAttribute("aria-labelledby","efw-notice-title");
  const confetti=n.kind==="retry"?"":'<div class="win-confetti" aria-hidden="true">'+Array.from({length:25},(_,i)=>'<span style="--x:'+((i*37)%100)+'%;--color:'+["#e66b9f","#a58ce3","#e5b54d"][i%3]+';--size:'+(14+i%4*4)+'px;--duration:3s;--delay:'+(i%9*.1)+'s;--drift:'+((i%7-3)*18)+'px">'+["✦","♡","★"][i%3]+'</span>').join("")+'</div>';
  dialog.innerHTML=confetti+'<div class="win-content"><img class="win-art" alt="" src="stickers/'+(n.kind==="retry"?"cheer":"celebrate")+'.webp"><h2 id="efw-notice-title">'+ctx.esc(n.title)+'</h2><p>'+ctx.esc(n.text)+'</p>'+(n.reward?'<div class="win-reward">🪙 '+n.reward+' xu</div>':'')+(n.action?'<button class="primary" data-notice-next autofocus>'+(n.action==="claim"?"Nhận thưởng":"Tiếp tục nhiệm vụ")+'</button><button class="secondary" data-notice-close>Để sau</button>':'<button class="primary" data-notice-close autofocus>Tuyệt vời!</button>')+'</div>';
  let choice=false;dialog.querySelector("[data-notice-next]")?.addEventListener("click",()=>{choice=true;dialog.close()});
  dialog.querySelector("[data-notice-close]").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("close",()=>{dialog.remove();noticeOpen=false;if(choice&&n.action==="claim")claim(n.id);else if(choice&&n.action==="retry")openTask(n.id);flushNotices(true)},{once:true});
  document.body.append(dialog);dialog.showModal();
 }
 function dailyMarkup(){const d=day();const theme=ctx.themes[d.theme];return '<section class="efw-extra-panel" id="efw-daily"><div class="efw-extra-title"><div><h2>💌 Nhiệm vụ thời trang hôm nay</h2><p>'+(theme?'Gợi ý: '+ctx.esc(theme.name)+' · ':'')+'Hoàn thành khi bé muốn nhé!</p></div><img src="stickers/cheer.webp" alt="" loading="lazy"></div><div class="efw-extra-grid">'+tasks.map(q=>{const n=Math.min(q.target,Number(d.counts[q.id])||0),ready=n>=q.target,claimed=!!d.claimed[q.id];return '<article class="efw-extra-card"><div class="efw-flag">'+q.icon+'</div><h3>'+q.title+'</h3><p>'+q.goal+'</p><div class="efw-progress" role="progressbar" aria-label="'+q.title+'" aria-valuemin="0" aria-valuemax="'+q.target+'" aria-valuenow="'+n+'"><span style="width:'+100*n/q.target+'%"></span></div><div class="efw-tiny">'+n+'/'+q.target+' · 🪙 '+q.reward+' xu</div>'+(ready?'<div class="efw-task-status">✓ '+(claimed?'Đã nhận thưởng':'Đã hoàn thành')+'</div>':'<div class="efw-task-status pending">Đang thực hiện</div>')+'<button class="'+(ready?'primary':'secondary')+'" data-efw-action="'+(ready?'claim':'task')+'" data-efw-id="'+q.id+'" '+(claimed?'disabled':'')+'>'+(claimed?'✓ Đã nhận':ready?'🎁 Nhận thưởng':'Thực hiện')+'</button></article>'}).join("")+'</div></section>'}
 function home(){return dailyMarkup()+parts.map(f=>f()).join("")}
 function page(name){return customPages[name]?customPages[name]():""}
 function register({home,page,actions={},onAnswer,onWear,onMatch,parent}={}){if(home)parts.push(home);if(page)Object.assign(customPages,page);Object.assign(handlers,actions);if(onAnswer)answerHooks.push(onAnswer);if(onWear)wearHooks.push(onWear);if(onMatch)matchHooks.push(onMatch);if(parent)parentHooks.push(parent)}
 function onAnswer(q,correct,mode){if(correct&&mode==="practice")tick("study");for(const f of answerHooks)f(q,correct,mode)}
 function onWear(c){if(c.mode==="room")tick("wear");for(const f of wearHooks)f(c)}
 function onMatch(c,w){tick("match");for(const f of matchHooks)f(c,w)}
 function action(action,id,button){if(action==="claim")return claim(id);if(action==="task")return openTask(id);return handlers[action]?.(id,button)}
 function parent(){return parentHooks.map(f=>f()).join("")}
 return {install,home,page,register,notify:enqueue,onAnswer,onWear,onMatch,action,parent,state,day,dayKey,hash,claim,tick,taskPaused,flushNotices,pendingNotices:()=>notices.map(n=>({...n})),get context(){return ctx}};
})();
