// 최소 DOM 스텁으로 스크립트를 실제 실행: 데이터 검증 + 레슨 1회 자동 풀이
const fs=require('fs');const html=fs.readFileSync(process.argv[2],'utf8');
const src=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).pop();
const els={};const mk=id=>els[id]||(els[id]={id,textContent:'',innerHTML:'',onclick:null,className:'',firstChild:{innerHTML:''},focus(){},click(){this.onclick&&this.onclick()},classList:{add(){},remove(){}},querySelectorAll:()=>[] ,querySelector:()=>null});
global.document={getElementById:mk,addEventListener(){}};global.localStorage={getItem:()=>null,setItem(){}};
let out=src.replace(/^\s*\{/,'').replace(/home\(\);\s*\}\s*$/,'');
out+=`\n;const assert=require('assert');home();
assert(new Set(ALL.map(w=>w.k)).size===ALL.length);
const T=byCat(CATS[0]),V=byCat(CATS[1]);assert(T.length===120&&V.length===500);
for(let k=0;k<50;k++){for(const q of build(T,'t'+k)){assert(q.t==='def');assert(q.opts.length===4&&q.opts.includes(q.w)&&new Set(q.opts).size===4)}}
const words=qs=>qs.flatMap(q=>q.t==='pairs'?q.ws:[q.w]);
let seen=[];for(let i=0;i<14;i++)seen.push(...words(build(T,'T')));
assert(new Set(seen.slice(0,117).map(w=>w.k)).size===117,'trade round repeats');assert(new Set(seen.map(w=>w.k)).size===120,'trade not all covered');assert(S.round.T===2);
seen=[];for(let i=0;i<39;i++){const qs=build(V,'V');assert(new Set(words(qs)).size===words(qs).length,'dup in lesson');for(const q of qs)if(q.t!=='pairs')assert(q.t!=='def'&&q.opts.includes(q.w));seen.push(...words(qs))}
assert(new Set(seen.slice(0,494).map(w=>w.k)).size===494,'vocab round repeats');assert(new Set(seen.map(w=>w.k)).size===500,'vocab not all covered');
assert(build(ALL,'mix').length===9);
for(const n of ['확인','인수 (Acceptance)','담보','GATT','본선적재 부기 (On Board notation)','해상위험'])console.log(n,'=>',mask(T.find(w=>w.en===n)));
console.log('OK trade',T.length,'vocab',V.length,'masked',T.filter(w=>mask(w)!==w.df).length);`;
eval(out);
