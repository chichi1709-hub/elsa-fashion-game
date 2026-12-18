/* EFW V74 — optional daily story quests. All progress lives alongside the old save. */
const EFWExtras=(()=>{
 "use strict";
 let ctx;
 const parts=[],customPages={},handlers={},answerHooks=[],wearHooks=[],matchHooks=[],parentHooks=[];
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
 function tick(id,n=1){const d=day(),q=tasks.find(x=>x.id===id);if(!q)return;d.counts[id]=Math.min(q.target,Math.max(0,Number(d.counts[id])||0)+n)}
 function claim(id){const d=day(),q=tasks.find(x=>x.id===id);if(!q||d.claimed[id]||(d.counts[id]||0)<q.target)return false;d.claimed[id]=true;ctx.state.coins+=q.reward;ctx.save();ctx.render();ctx.toast("🎁 Elsa nhận được "+q.reward+" xu!");return true}
 function openTask(id){const q=tasks.find(x=>x.id===id);if(!q)return;ctx.go(q.route);if(q.route==="challenge"&&ctx.currentScreen()==="challenge"&&ctx.state.challenge?.status!=="submitted"){const d=day();if(ctx.availableThemes().includes(d.theme))ctx.selectTheme(d.theme)}}
 function dailyMarkup(){const d=day();const theme=ctx.themes[d.theme];return '<section class="efw-extra-panel" id="efw-daily"><div class="efw-extra-title"><div><h2>💌 Nhiệm vụ thời trang hôm nay</h2><p>'+(theme?'Gợi ý: '+ctx.esc(theme.name)+' · ':'')+'Hoàn thành khi bé muốn nhé!</p></div><img src="stickers/cheer.webp" alt="" loading="lazy"></div><div class="efw-extra-grid">'+tasks.map(q=>{const n=Math.min(q.target,Number(d.counts[q.id])||0),ready=n>=q.target,claimed=!!d.claimed[q.id];return '<article class="efw-extra-card"><div class="efw-flag">'+q.icon+'</div><h3>'+q.title+'</h3><p>'+q.goal+'</p><div class="efw-progress" role="progressbar" aria-label="'+q.title+'" aria-valuemin="0" aria-valuemax="'+q.target+'" aria-valuenow="'+n+'"><span style="width:'+100*n/q.target+'%"></span></div><div class="efw-tiny">'+n+'/'+q.target+' · 🪙 '+q.reward+' xu</div><button class="'+(ready?'primary':'secondary')+'" data-efw-action="'+(ready?'claim':'task')+'" data-efw-id="'+q.id+'" '+(claimed?'disabled':'')+'>'+(claimed?'✓ Đã nhận':ready?'🎁 Nhận thưởng':'Thực hiện')+'</button></article>'}).join("")+'</div></section>'}
 function home(){return dailyMarkup()+parts.map(f=>f()).join("")}
 function page(name){return customPages[name]?customPages[name]():""}
 function register({home,page,actions={},onAnswer,onWear,onMatch,parent}={}){if(home)parts.push(home);if(page)Object.assign(customPages,page);Object.assign(handlers,actions);if(onAnswer)answerHooks.push(onAnswer);if(onWear)wearHooks.push(onWear);if(onMatch)matchHooks.push(onMatch);if(parent)parentHooks.push(parent)}
 function onAnswer(q,correct,mode){if(correct&&mode==="practice")tick("study");for(const f of answerHooks)f(q,correct,mode)}
 function onWear(c){if(c.mode==="room")tick("wear");for(const f of wearHooks)f(c)}
 function onMatch(c,w){tick("match");for(const f of matchHooks)f(c,w)}
 function action(action,id,button){if(action==="claim")return claim(id);if(action==="task")return openTask(id);return handlers[action]?.(id,button)}
 function parent(){return parentHooks.map(f=>f()).join("")}
 return {install,home,page,register,onAnswer,onWear,onMatch,action,parent,state,day,dayKey,hash,claim,tick,get context(){return ctx}};
})();
