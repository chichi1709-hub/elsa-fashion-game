// Tests run against repository root, no dependencies or real user data.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const html=read('index.html');
const source=[...html.matchAll(/<script(?: src="([^"]*)")?>([\s\S]*?)<\/script>/g)].map(([,src,body])=>src?read(src.split('?')[0]):body).join('\n');
const script=new vm.Script(source),key='elsa-fashion-v1';
function boot(store={}){
 const nodes={},events={},timers=[];
 const arena={isConnected:true,querySelector(){return null},scrollIntoView(){}};
 const document={getElementById(id){return nodes[id]??={innerHTML:'',textContent:'',hidden:false}},
  addEventListener(k,v){(events[k]??=[]).push(v)},querySelector(s){return s==='.showcase'&&nodes.main?.innerHTML.includes('class="panel showcase"')?arena:null},
  body:{append(){}},createElement(tag){return {querySelector(){return this},addEventListener(){},setAttribute(){},showModal(){},style:{}}}
 };
 const act=dataset=>(events.click||[]).forEach(fn=>fn({target:{closest:selector=>selector.includes('data-efw-action')&&!dataset.efwAction?null:{dataset,disabled:false}}}));
 const context=vm.createContext({document,console,Image:class{},act,assert,localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v},sessionStorage:{getItem:()=>null,setItem(){}},clearTimeout(){},clearInterval(){},setInterval(){return 1},setTimeout(fn){timers.push(fn)}});
 script.runInContext(context);return {store,act,run:s=>vm.runInContext(s,context),ui:()=>nodes.main.innerHTML};
}
const version=Number(html.match(/Elsa Fashion World · V(\d+)/)[1]);
const seed={coins:41,stars:6,owned:['m_dress_bunny','m_hair_original'],room:{dress:'m_dress_bunny'},right:9,wrong:2,bySkill:{'Toán · Cộng':{right:2,wrong:1}},progress:{level:3,xp:20,recent:[],advancedWins:0,promotions:0},language:'vi',level:50};
const storage={[key]:JSON.stringify(seed)};
let g=boot(storage);
assert.equal(g.run('state.coins'),41);assert.equal(g.run('state.stars'),6);assert.equal(g.run('state.progress.level'),3);assert.equal(g.run('state.room.dress'),seed.room.dress);assert.equal(g.run('state.right'),9);
assert.equal(g.run('navs.map(x=>x[0]).join(",")'),'home,room,challenge,shop,journey,math,parent');
assert(g.ui().includes('Nhiệm vụ thời trang hôm nay'));assert(g.ui().includes('trail-viewport'));
assert(!g.run('EFWExtras.claim("study")'));
g.act({go:'math'});g.act({practice:''});
for(let n=0;n<5;n++){assert(g.run('question.options.map(String).includes(String(question.ans))'));g.run('answer(question.ans)')}
assert.equal(g.run('EFWExtras.day().counts.study'),5);assert.equal(g.run('state.coins'),66);
g.act({go:'home'});g.act({efwAction:'claim',efwId:'study'});assert.equal(g.run('state.coins'),71);assert(!g.run('EFWExtras.claim("study")'));
g=boot(storage);assert.equal(g.run('state.coins'),71);assert(g.run('EFWExtras.day().claimed.study'));
g.act({go:'room'});g.act({item:'m_dress_bunny'});assert(g.run('!!draft'));g.act({wear:''});
for(let n=0;n<3;n++)g.run('answer(question.ans)');
assert.equal(g.run('EFWExtras.day().counts.wear'),1);
assert.equal(g.run('state.room.dress'),'m_dress_bunny');
g.run('go("challenge");selectTheme(availableThemes()[0]);newChallenge("easy");beginChallenge()');
for(const key of ['easy','normal','hard'])assert(g.run('difficultyInfo("'+key+'").count')==={easy:3,normal:5,hard:7}[key]);
g.run('EFWExtras.onMatch({theme:0,difficulty:"easy"},false);save()');assert.equal(g.run('EFWExtras.day().counts.match'),1);
g.run('EFWExtras.day().key="1900-01-01"');assert(!g.run('EFWExtras.day().claimed.study'));assert.equal(g.run('state.coins'),71);
g.run('go("shop")');assert(g.ui().includes('Cửa hàng thời trang'));g.run('go("parent")');assert(g.ui().includes('Góc phụ huynh'));
console.log('PASS V74: old save, tabs, 5 practice answers, wear quiz, optional daily quests, reload, duplicate reward prevention, day rollover.');
module.exports={boot,assert,version,key,seed};
