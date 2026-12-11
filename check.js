// 최소 DOM 스텁으로 스크립트를 실제 실행: 데이터 검증 + 레슨 1회 자동 풀이
const fs=require('fs');const html=fs.readFileSync(process.argv[2],'utf8');
const src=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).pop();
const els={};const mk=id=>els[id]||(els[id]={id,textContent:'',innerHTML:'',onclick:null,className:'',firstChild:{innerHTML:''},focus(){},click(){this.onclick&&this.onclick()},classList:{add(){},remove(){}},querySelectorAll:()=>[] ,querySelector:()=>null});
global.document={getElementById:mk,addEventListener(){}};global.localStorage={getItem:()=>null,setItem(){}};
let out=src.replace(/^\s*\{/,'').replace(/home\(\);\s*\}\s*$/,'');
out+=`\n;const assert=require('assert');home();
assert(new Set(ALL.map(w=>w.k)).size===ALL.length);
const T=byCat(CATS[0]),V=byCat(CATS[1]);assert(T.length===120&&V.length===500);
for(let k=0;k<300;k++){
 for(const q of build(T)){assert(q.t==='def');assert(q.opts.length===4&&q.opts.includes(q.w)&&new Set(q.opts).size===4)}
 const v=build(V);assert(v.length===10);for(const q of v){if(q.t==='pairs')assert(new Set(q.ws).size===4);else assert(q.t!=='def'&&q.opts.includes(q.w))}
 assert(build(ALL).length>=9)}
let leak=T.map(w=>{const m=mask(w);return [w.en,w.en.split(/[ ()]/).filter(x=>x.length>=2&&m.includes(x))]}).filter(x=>x[1].length);for(const n of ['확인','인수 (Acceptance)','담보','GATT','본선적재 부기 (On Board notation)','해상위험'])console.log(n,'=>',mask(T.find(w=>w.en===n)));
console.log('OK trade',T.length,'vocab',V.length,'masked',T.filter(w=>mask(w)!==w.df).length);`;
eval(out);
