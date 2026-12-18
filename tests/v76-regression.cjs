const {boot,assert,key,seed}=require('./expansion-regression.cjs');let g=boot({[key]:JSON.stringify(seed)});
g.act({go:"math"});g.act({practice:""});g.run('var missedKey=question.id+"|"+question.skill+"|"+question.label;answer(question.options.find(a=>String(a)!==String(question.ans)))');
assert.equal(g.run('EFWExtras.state().study.queue.length'),1);
for(let n=0;n<3;n++)g.run('answer(question.ans)');
assert(g.run('question._efwReview===true'));
g.run('answer(question.ans)');assert.equal(g.run('EFWExtras.state().study.queue.length'),0);
g.run('answer(question.ans)');assert(g.ui().includes('Luyện tập thông minh'));
const original=g.run('JSON.stringify(state.room)');
g.act({go:"home"});g.act({efwAction:"studio-open"});assert(g.ui().includes('Xưởng thiết kế Elsa'));
g.act({efwAction:"studio-reset"});g.act({efwAction:"studio-choose",efwId:"m_dress_bunny"});assert(g.run('EFWExtras.state().studio.draft.dress==="m_dress_bunny"'));assert.equal(g.run('JSON.stringify(state.room)'),original);
g.act({efwAction:"studio-choose",efwId:"not-owned"});assert(g.run('EFWExtras.state().studio.draft.dress==="m_dress_bunny"'));
g.act({efwAction:"studio-save"});let q=g.run('EFWExtras.studioDebug().q');g.act({efwAction:"studio-answer",efwId:String(q.options.findIndex(x=>String(x)!==String(q.ans)))});assert.equal(g.run('EFWExtras.studioDebug().count'),0);
for(let n=0;n<3;n++){const j=g.run('EFWExtras.studioDebug().q.options.findIndex(a=>String(a)===String(EFWExtras.studioDebug().q.ans))');g.act({efwAction:"studio-answer",efwId:String(j)})}
assert.equal(g.run('EFWExtras.state().studio.saved.length'),1);assert.equal(g.run('JSON.stringify(state.room)'),original);
g=boot(g.store);assert.equal(g.run('EFWExtras.state().studio.saved.length'),1);
g.act({efwAction:"studio-open"});g.act({efwAction:"studio-load",efwId:"0"});g.act({efwAction:"studio-wear",efwId:"m_dress_bunny"});assert.equal(g.run('screen'),'room');assert(g.run('!!draft&&!session'));g.act({wear:""});assert.equal(g.run('session.target'),3);assert.equal(g.run('JSON.stringify(state.room)'),original);
console.log('PASS V76: adaptive review, delayed retry, studio-compatible draft, three-correct gate, reload, no modification of official outfit, original wear gate.');
