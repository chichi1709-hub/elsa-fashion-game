/* V79: QA coverage for mission feedback, visual plan, navigation, and actual tournament. */
const {boot,assert,key,seed}=require('./expansion-regression.cjs'),fs=require('node:fs'),path=require('node:path');
let g=boot({[key]:JSON.stringify(seed)});
const originals=g.run('JSON.stringify(state.room)'),coins=g.run('state.coins');
g.act({efwAction:"task",efwId:"study"});g.act({practice:""});g.run('answer(question.ans)');g.act({pause:""});
assert(g.run('EFWExtras.pendingNotices().some(x=>x.kind==="retry"&&x.text.includes("1/5"))'));
g.act({practice:""});for(let j=0;j<5;j++)g.run('answer(question.ans)');
assert.equal(g.run('EFWExtras.day().counts.study'),5);
assert.equal(g.run('EFWExtras.pendingNotices().filter(x=>x.kind==="success"&&x.id==="study").length'),1);
assert(g.run('EFWExtras.claim("study")'));assert(!g.run('EFWExtras.claim("study")'));
assert(g.run('EFWExtras.pendingNotices().some(x=>x.kind==="reward"&&x.id==="study")'));
assert.equal(g.run('state.coins'),coins+6*5+5);
g=boot(g.store);assert.equal(g.run('EFWExtras.day().claimed.study'),true);assert.equal(g.run('JSON.stringify(state.room)'),originals);
// Room pet shortcut opens correct tab and does NOT equip for free.
const pet=g.run('items.find(i=>i.cat==="pet"&&owns(i)).id');
g.act({efwAction:"pets-open"});g.act({efwAction:"pet-adopt",efwId:pet});g.act({efwAction:"pet-wear",efwId:pet});
assert.equal(g.run('screen'),'room');assert.equal(g.run('cat'),'pet');assert.equal(g.run('draft.id'),pet);
assert.equal(g.run('JSON.stringify(state.room)'),originals);g.act({discardFit:""});
// Every catalog item and every allowed pair across different categories uses existing source paths.
const catalog=JSON.parse(g.run('JSON.stringify(items.map(i=>({id:i.id,cat:i.cat,thumb:i.thumb,plan:plan15({[i.cat]:i.id}).plan?.map(x=>({src:sources15[x.pack==="V13"?"V13/"+x.file:x.file],masks:x.knockout.map(m=>sources15[m])}))})))'));
for(const r of catalog){assert(r.plan&&r.plan.length,r.id);for(const f of [r.thumb,...r.plan.flatMap(p=>[p.src,...p.masks])])assert(f&&fs.existsSync(path.resolve(__dirname,'..',f)),r.id+': '+f)}
const pairs=g.run('var totalPairs=0,allowedPairs=0;for(let a=0;a<items.length;a++)for(let b=a+1;b<items.length;b++){let i=items[a],j=items[b];if(i.cat===j.cat)continue;totalPairs++;let look={[i.cat]:i.id,[j.cat]:j.id};if(plan15(look).ok){allowedPairs++;assert(masterAvatar(look).includes("viewBox=\\"0 0 2048 3072\\""));}};[totalPairs,allowedPairs]');
console.log('PASS visual-plan audit:',catalog.length,'items;',pairs[0],'cross-category pairs checked;',pairs[1],'compatible pairs using fixed 2048 × 3072 canvas.');
// Real end-to-end game logic: open tournament, lock difficulty, resume, answer all actual quizzes, reveal results.
g=boot();let start=g.run('state.coins');g.act({efwAction:"world-open"});g.act({efwAction:"tour-start"});g.act({efwAction:"tour-round"});assert.equal(g.run('chosenDifficulty'),'easy');
g.act({difficulty:"hard"});assert.equal(g.run('chosenDifficulty'),'easy');g.act({closeReady:""});assert.equal(g.run('screen'),'world');assert(!g.run('EFWExtras.tournamentGate()'));
const tier=['easy','normal','hard'];
for(let round=0;round<3;round++){
 g.act({efwAction:"world-open"});g.act({efwAction:"tour-round"});g.act({ready:""});g.act({begin:""});
 assert.equal(g.run('state.challenge.difficulty'),tier[round]);assert(g.run('state.challenge.efwTournament.round===EFWExtras.state().world.tournament.round'));
 let before=g.run('state.coins'),count=g.run('difficultyInfo(state.challenge.difficulty).count');
 g.run('for(const group of ["dress","hair","shoes","face"]){let candidates=challengePool().filter(i=>i.cat===group&&canWear(i)).sort((a,b)=>Number(themeFit(b,state.challenge.theme))-Number(themeFit(a,state.challenge.theme)));let it=candidates[0];assert(it,group);startItem(it.id);confirmWear();while(session)answer(question.ans)}');
 if(round===0){g.act({go:"home"});g.act({efwAction:"world-open"});assert(g.ui().includes("Tiếp tục vòng 1"));g.act({efwAction:"tour-round"});g.act({begin:""});assert.equal(g.run('state.challenge.right'),count*4)}
 assert.equal(g.run('state.challenge.right'),count*4);assert(g.run('requirementsComplete()'));assert(g.run('evaluation(state.challenge).won'));
 assert(g.run('JSON.stringify(stageLookFor(state.challenge.outfit))===JSON.stringify(state.challenge.outfit)'));
 g.run('submitOutfit();revealResult()');assert.equal(g.run('state.challenge.status'),'finished');assert.equal(g.run('EFWExtras.state().world.tournament.round'),round+1);assert.equal(g.run('state.coins')-before,[10,25,80][round]);assert(g.run('state.challenge.efwTournamentResult.win'));
}
assert.equal(g.run('state.coins')-start,115);assert(g.ui().includes('Chúc mừng nhà vô địch'));
g=boot(g.store);assert.equal(g.run('EFWExtras.state().world.tournament.round'),3);assert.equal(g.run('state.coins')-start,115);
g.act({efwAction:"world-open"});g.act({efwAction:"tour-start"});g.act({efwAction:"tour-round"});g.act({ready:""});g.act({begin:""});g.run('for(const group of ["dress","hair","shoes","face"]){let it=challengePool().filter(i=>i.cat===group&&canWear(i))[0];startItem(it.id);confirmWear();while(session)answer(question.ans)};state.challenge.wrong=100;submitOutfit();revealResult()');assert(!g.run('state.challenge.efwTournamentResult.win'));assert.equal(g.run('EFWExtras.state().world.tournament.round'),0);assert(g.ui().includes("Thử lại vòng này"));
console.log('PASS V79: mission success/retry/claim, no duplicated rewards, pet shortcut, tournament difficulty lock/cancel/resume, actual 60-question tournament, loss and reload.');
