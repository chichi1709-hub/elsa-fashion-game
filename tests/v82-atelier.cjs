const {boot,assert,key,seed}=require('./expansion-regression.cjs');
let g=boot({[key]:JSON.stringify(seed)}),act=(a,id='')=>g.act({efwAction:a,efwId:String(id)});
const orig=g.run('JSON.stringify(state.room)'),coins=g.run('state.coins'),owned=g.run('state.owned.length');
act('studio-open');assert(g.ui().includes('Hoàn thiện thiết kế'));assert(g.ui().includes('Chất liệu trang trí'));assert(g.ui().includes('Siêu sao · 26 mẫu'));assert(g.run('EFWAtelier.debug().draft.base==="m_v4_birthday_expert"'));
assert.equal(g.run('Object.values(EFWAtelier.templates).filter(t=>t.expert&&t.cat==="dress").length'),26);
g.run('for(const i of items.filter(i=>i.cat==="dress"&&tier(i)===3)){assert(EFWAtelier.templates[i.id]?.expert,i.id);assert(plan15({dress:i.id}).plan.some(r=>r.file===EFWAtelier.templates[i.id].file),i.id)}');
act('atelier-page',3);assert(g.ui().toLowerCase().includes('dạ hội pha lê tuyết'));act('atelier-mode','basic');
act('atelier-color','lilac');act('atelier-shape','star');act('atelier-count',5);
assert(g.run('EFWAtelier.debug().draft.shape==="star"'));
assert.equal(g.run('JSON.stringify(state.room)'),orig);
assert.equal(g.run('state.owned.length'),owned);
g.run('var before=JSON.stringify(EFWAtelier.data().materials)');
act('atelier-finish','crystal');assert.equal(g.run('EFWAtelier.debug().draft.finish'),'thread'); // locked finish
act('atelier-craft');assert.equal(g.run('EFWAtelier.data().products.length'),1);
const id=g.run('EFWAtelier.data().products[0].id');assert(g.run('state.owned.includes("'+id+'")'));
assert.equal(g.run('state.owned.length'),owned+1);assert.equal(g.run('state.coins'),coins);
assert.equal(g.run('JSON.stringify(state.room)'),orig);assert(g.run('plan15({dress:"'+id+'"}).ok'));
assert.equal(g.run('EFWAtelier.data().materials.fabric'),15);assert.equal(g.run('EFWAtelier.data().materials.thread'),13);
assert(g.ui().includes('Challenge nhà thiết kế'));
act('atelier-wear',id);assert.equal(g.run('screen'),'room');assert.equal(g.run('draft.id'),id);
g.act({wear:''});assert.equal(g.run('session.target'),3);for(let j=0;j<3;j++)g.run('answer(question.ans)');
assert.equal(g.run('state.room.dress'),id);assert(g.run('EFWAtelier.styleLook(state.room).dress.shape==="star"'));
g=boot(g.store);assert.equal(g.run('state.room.dress'),id);assert(g.run('owns(get("'+id+'"))'));assert(g.run('plan15(state.room).ok'));
g.run('go("shop")');assert(!g.run('inventory().some(i=>i.atelier)'));
g.run('go("challenge");selectTheme(availableThemes()[0]);newChallenge("easy");beginChallenge()');assert(!g.run('loanPool(0,1).some(i=>i.atelier)'));assert(g.run('inventory().some(i=>i.atelier)'));
act('studio-open');act('atelier-tab','orders');act('atelier-order-start','mia-heart');assert(g.run('EFWAtelier.debug().draft.count===3'));act('atelier-craft');
act('atelier-tab','orders');act('atelier-deliver','mia-heart');assert(g.run('!!EFWAtelier.debug().orderQuiz'));act('atelier-order-answer',99);assert(!g.run('EFWAtelier.data().completed["mia-heart"]'));
const beforeReward=g.run('state.coins');act('atelier-order-answer',6);assert.equal(g.run('state.coins'),beforeReward+12);assert(g.run('EFWAtelier.data().completed["mia-heart"]'));act('atelier-deliver','mia-heart');assert(!g.run('EFWAtelier.debug().orderQuiz'));assert.equal(g.run('state.coins'),beforeReward+12);
assert.equal(g.run('EFWAtelier.level()'),2);
act('atelier-tab','design');act('atelier-cat','shoes');act('atelier-shape','flower');act('atelier-count',4);act('atelier-finish','pearl');act('atelier-craft');assert.equal(g.run('EFWAtelier.data().products.length'),3);
g.run('EFWAtelier.data().materials.fabric=0');act('atelier-tab','design');act('atelier-cat','dress');act('atelier-craft');assert.equal(g.run('EFWAtelier.data().products.length'),3); // no overspend
act('atelier-tab','collection');act('atelier-match');assert(g.run('atelierChallengePending'));g.act({theme:'0'});g.act({difficulty:'easy'});g.act({ready:''});g.act({begin:''});
assert(g.run('state.challenge.atelierChallenge'));
g.run('for(const group of ["dress","hair","shoes","face"]){let it=challengePool().find(i=>i.cat===group&&canWear(i)&&themeFit(i,state.challenge.theme))||challengePool().find(i=>i.cat===group&&canWear(i));startItem(it.id);confirmWear();while(session)answer(question.ans)}');
assert(!g.run('requirementsComplete()'));g.run('submitOutfit()');assert.equal(g.run('state.challenge.status'),'playing');
g.run('startItem("'+id+'");confirmWear();while(session)answer(question.ans)');assert(g.run('requirementsComplete()'));assert(g.run('plan15(state.challenge.outfit).ok'));g.run('submitOutfit();revealResult()');assert.equal(g.run('state.challenge.status'),'finished');
g=boot(g.store);assert(g.run('state.challenge.atelierChallenge'));assert(g.run('state.challenge.outfit.dress==="'+id+'"'));assert(g.run('get("'+id+'").atelier'));
// All approved combinations for each custom item resolve identical base layer plans.
g.run('for(const p of EFWAtelier.data().products){const i=get(p.id);for(const j of items.filter(i=>!i.atelier&&i.cat!==get(p.id).cat)){const a=plan15({[i.cat]:p.id,[j.cat]:j.id}),b=plan15({[i.cat]:p.base,[j.cat]:j.id});assert.equal(JSON.stringify(a),JSON.stringify(b))}}');
console.log('PASS V82: factory preview, material cost, rank unlock, order correctness/reward once, independent design wardrobe, save/reload, original wear gate, custom Challenge, identical base layer plans.');
// Check each head or foot template against available compatible hairstyles.
g.run('for(const [id,t] of Object.entries(EFWAtelier.templates)){for(const h of items.filter(i=>i.cat==="hair")){const p=plan15({[t.cat]:id,hair:h.id});if(!p.ok)continue;assert(p.plan.some(r=>EFWAtelier.matches(r.file,{base:id})),id+" "+h.id)}}');
console.log('PASS V82: every compatible hair/template source matches the approved plan.');
