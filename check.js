// 최소 DOM 스텁으로 스크립트를 실제 실행: 데이터 검증 + 레슨 1회 자동 풀이
const fs=require('fs');const html=fs.readFileSync(process.argv[2],'utf8');
const src=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).pop();
const els={};const mk=id=>els[id]||(els[id]={id,textContent:'',innerHTML:'',onclick:null,className:'',firstChild:{innerHTML:''},focus(){},click(){this.onclick&&this.onclick()},classList:{add(){},remove(){}},querySelectorAll:()=>[] ,querySelector:()=>null});
global.scrollTo=()=>{};
global.document={getElementById:mk,addEventListener(){}};global.localStorage={getItem:()=>null,setItem(){}};
let out=src.replace(/^\s*\{/,'').replace(/home\(\);\s*\}\s*$/,'');
out+=`\n;const assert=require('assert');home();
assert(new Set(ALL.map(w=>w.k)).size===ALL.length);
const T=byCat(CATS[0]),V=byCat(CATS[1]);assert(T.length===173&&V.length===602);
for(let k=0;k<50;k++){for(const q of build(T,'t'+k)){assert(q.t==='def');assert(q.opts.length===4&&q.opts.includes(q.w)&&new Set(q.opts).size===4)}}
const words=qs=>qs.flatMap(q=>q.t==='pairs'?q.ws:[q.w]);
const nT=Math.floor(T.length/20)*20;let seen=[];for(let i=0;i<=T.length/20+1;i++)seen.push(...words(build(T,'T')));
assert(new Set(seen.slice(0,nT).map(w=>w.k)).size===nT,'trade round repeats');assert(new Set(seen.map(w=>w.k)).size===T.length,'trade not all covered');
const nV=Math.floor(V.length/23)*23;seen=[];for(let i=0;i<Math.ceil(V.length/23);i++){const qs=build(V,'V');assert(new Set(words(qs)).size===words(qs).length,'dup in lesson');for(const q of qs)if(q.t!=='pairs')assert(q.t!=='def'&&q.opts.includes(q.w));seen.push(...words(qs))}
assert(new Set(seen.slice(0,nV).map(w=>w.k)).size===nV,'vocab round repeats');assert(new Set(seen.map(w=>w.k)).size===V.length,'vocab not all covered');
assert(build(ALL,'mix').length===20);assert(build(T,'n').length===20&&build(V,'n').length===20);
for(const n of ['신용장 (Letter of Credit)','공동해손 (General Average)','선착순 매매조건부 청약 (Offer subject to Prior Sale)','유보부 매입 (Under Reserve Negotiation)','견질신용장 (Back to Back L/C)','확인','인수 (Acceptance)','담보','GATT','본선적재 부기 (On Board notation)','해상위험'])console.log(n,'=>',mask(T.find(w=>w.en===n)));
console.log('OK trade',T.length,'vocab',V.length,'masked',T.filter(w=>mask(w)!==w.df).length);`;
eval(out);
// 저장/복원: 새로 열어도 남은 덱이 이어지고, 저장 뒤 추가된 문제는 덱에 끼워지는지
{const mem={};global.localStorage={getItem:k=>mem[k]??null,setItem:(k,v)=>{mem[k]=v},removeItem:k=>{delete mem[k]}};
const core=src.replace(/^\s*\{/,'').replace(/home\(\);\s*\}\s*$/,'');const assert=require('assert');
const run=tail=>new Function('assert',core+';'+tail)(assert);
const left=run("const T=byCat(CATS[0]);build(T,'trade');build(T,'trade');return S.deck.trade.map(w=>w.k)");
assert(left.length===run("return byCat(CATS[0]).length")-40);
assert.deepStrictEqual(run("return S.deck.trade.map(w=>w.k)"),left,'deck not restored');
const o=JSON.parse(mem['tradeQuiz.v4']);const gone=left[0];o.known=o.known.filter(k=>k!==gone);o.deck.trade=o.deck.trade.filter(k=>k!==gone);mem['tradeQuiz.v4']=JSON.stringify(o);
const after=run("return S.deck.trade.map(w=>w.k)");assert(after.length===left.length&&after.includes(gone),'new item not added');
const cl=new Set();Object.assign(document.getElementById('reset'),{classList:{add:x=>cl.add(x),remove:x=>cl.delete(x),contains:x=>cl.has(x)}});
run("S.xp=99;save();const r=document.getElementById('reset');r.onclick();assert(localStorage.getItem(KEY),'one tap must not reset');r.onclick()");
assert(mem['tradeQuiz.v4']===undefined,'reset did not clear');
console.log('persist OK');}
// 기출 표현 카드: 한 바퀴에 78문장이 겹치지 않고 모두 나오는지, 중간에 나가도 이어지는지
{const mem={};global.localStorage={getItem:k=>mem[k]??null,setItem:(k,v)=>{mem[k]=v},removeItem:k=>{delete mem[k]}};
const core=src.replace(/^\s*\{/,'').replace(/home\(\);\s*\}\s*$/,'');const assert=require('assert');
const els2={};global.document.getElementById=id=>els2[id]||(els2[id]={id,onclick:null,focus(){},classList:{add(){},remove(){},contains:()=>false}});
const run=tail=>new Function('assert',core+';'+tail)(assert);
const n=run("assert(EXW.length===78&&new Set(EXW.map(w=>w.k)).size===78&&EXW.every(w=>w.en&&w.ko&&w.cat&&!/확인 필요/.test(w.en)));return EXW.length");
const seen=run(`flash('expr');const go=()=>document.getElementById('go').onclick();const out=[];
 for(let i=0;i<30;i++){out.push(S.deck.expr.at(-1).k);go();go()}return out`);
const rest=run(`flash('expr');const go=()=>document.getElementById('go').onclick();const out=[];
 while(S.deck.expr.length){out.push(S.deck.expr.at(-1).k);go();go()}assert(S.done.expr===1);return out`);
assert(seen.length+rest.length===n&&new Set([...seen,...rest]).size===n,'expr round broken');
console.log('expr OK');}
// 국제무역 규칙: 인코텀즈 규칙 맞히기 / UCP·CISG 빈칸 / 규칙 원문 카드
{const mem={};global.localStorage={getItem:k=>mem[k]??null,setItem:(k,v)=>{mem[k]=v},removeItem:k=>{delete mem[k]}};
const core=src.replace(/^\s*\{/,'').replace(/home\(\);\s*\}\s*$/,'');const assert=require('assert');
const run=tail=>new Function('assert',core+';'+tail)(assert);
const r=run(`const I=byCat(CATS[2]),K=byCat(CATS[3]);assert(byCat(CATS[1]).length===602,'vocab polluted');
 for(let k=0;k<40;k++){
  for(const q of build(I,'i'+k)){assert(q.t==='inc'&&q.opts.length===4&&new Set(q.opts).size===4&&q.opts.includes(q.ans));
    assert(q.opts.filter(o=>q.w.rules.includes(o)).length===1,'two right answers');assert(!/\b(EXW|FCA|CPT|CIP|DAP|DPU|DDP|FAS|FOB|CFR|CIF)\b/.test(q.w.en),'rule name in text')}
  for(const q of build(K,'c'+k)){assert(q.t==='cl'&&q.opts.length===4&&new Set(q.opts).size===4&&q.opts.includes(q.ans));
    assert(q.w.en.slice(q.w.s,q.w.e).toLowerCase()===q.ans,'blank mismatch')}}
 assert(build(ALL,'mix').length===20);
 flash('rules');const go=()=>document.getElementById('go').onclick();let n=0;while(S.deck.rules.length){go();go();n++}
 assert(n===RC.length&&S.done.rules===1);return [I.length,K.length,RC.length]`);
console.log('rules OK',r.join('/'));}
