#!/usr/bin/env node
// Headless audit harness for Symphonia · The Tensegrity Engine (v3)
// Usage: node tools/harness.js [engine.html]
//   With no argument it picks the single v*.html engine file in the repo root.
// Extracts the app's own scripts, stubs a minimal DOM, then runs:
//   1. the built-in regression suite (as shipped)
//   2. extended checks the suite does not cover: order distinctness across seeds
//      and escalation levels, name uniqueness, determinism, root-role protection
// Nothing here modifies the app or its archive.

const fs = require('fs');

let file = process.argv[2];
if (!file) {
  const cand = fs.readdirSync(process.cwd()).filter(f => /^Symphonia_Tensegrity_Engine_v.*\.html$/i.test(f));
  if (cand.length !== 1) { console.error('usage: node tools/harness.js <engine.html>'); process.exit(2); }
  file = cand[0];
}
const html = fs.readFileSync(file, 'utf8');
const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
if (!scripts.length) { console.error('no <script> blocks found'); process.exit(2); }

class El {
  constructor(id){this.id=id;this.value='';this.textContent='';this.innerHTML='';this.className='';
    this.disabled=false;this.hidden=false;this.max=0;this.options=[];this.children=[];
    this.classList={add(){},remove(){},toggle(){},contains(){return false}};}
  addEventListener(){} append(...c){this.children.push(...c)}
  replaceChildren(...c){this.children=c;
    if(this.id==='order'&&c.length)this.value=c[0].value;
    if(this.id==='dynAblate')this.options=c;}
  querySelectorAll(){return []} querySelector(){return null} after(){} click(){} remove(){}
  get parentElement(){return {after(){}}}
  setAttribute(){} getAttribute(){return null}
}
const els=new Map();
const defaults={seed:'',dynDrive:'1',dynBalance:'1',dynCoupling:'1',dynPlasticity:'.35',
  dynRetention:'.9',dynRestore:'.15',dynKick:'.5',dynSeed:'tensegrity-01',dynFrame:'0',
  archiveFilter:'',mode:'coordinate',single:'Soma-Chromatic',order:'S,T,G',
  observer:'Preservation',level:'0',register:'Poetic',root:'',dynSource:'bridge',dynRate:'8'};
globalThis.document={
  querySelector(){return null},
  getElementById(id){if(!els.has(id)){const e=new El(id);if(id in defaults)e.value=defaults[id];els.set(id,e);}return els.get(id);},
  createElement(){return new El('created')},body:{append(){}}
};
globalThis.window=globalThis;
globalThis.localStorage={getItem(){return null},setItem(){},removeItem(){}};
globalThis.Option=class{constructor(text,value){this.text=text;this.value=value}};
globalThis.navigator={clipboard:{writeText:async()=>{}}};
globalThis.confirm=()=>false;
globalThis.URL={createObjectURL(){return 'blob:'},revokeObjectURL(){}};
globalThis.Blob=class{};

// Evaluate the app in one shared scope, exactly as the browser does with sibling scripts.
const scope = new Function(scripts.join('\n') + `
  return {regression, build, validate, orderChoices, canon, structure, migrate,
    proposedDefinition: typeof proposedDefinition==='function'?proposedDefinition:null,
    makeSecret: typeof makeSecret==='function'?makeSecret:null,
    invariantSignature: typeof invariantSignature==='function'?invariantSignature:null};
`);
const app = scope();

let failures = 0;
const line = (ok, name, detail='') => { if(!ok) failures++; console.log((ok?'PASS ':'FAIL ')+name+(detail?'  '+detail:'')); };

// 1. shipped suite
const suite = app.regression();
console.log(`built-in regression suite: ${suite.filter(r=>r.pass).length}/${suite.length}`);
for (const r of suite) line(r.pass, r.name, r.error||'');

const cfg = (seed, extra={}) => ({seed, root:'', ds:['Memory'], baselineDomains:['Memory'],
  mode:'coordinate', order:['S','T','G'], observer:'Preservation', level:0, register:'Poetic', ...extra});

// 2. order distinctness across seeds and escalation levels
for (const level of [0,1,2]) {
  let six=0, valid=0; const runs=30;
  for (let i=0;i<runs;i++){
    const c=cfg('lv'+level+'-'+i,{level}), s=new Set(), v=[];
    for (const o of app.orderChoices){const b=app.build({...c,order:o.split(',')}); s.add(b.structureId); v.push(app.validate(b.graph).valid&&!b.graph.released);}
    if (s.size===6) six++; if (v.every(Boolean)) valid++;
  }
  line(six===runs, `level ${level}: six distinct order fingerprints`, `${six}/${runs}, all valid ${valid}/${runs}`);
}

// 3. name uniqueness against distinct structures
{
  let byName=new Map();
  for (let i=0;i<3000;i++){
    const b=app.build(cfg('nm-'+i,{register:i%3===0?'Poetic':i%3===1?'Compressed':'Alien',
      observer:['Preservation','Release','Discovery','Connection'][i%4]}));
    const k=b.name.toLowerCase(); if(!byName.has(k))byName.set(k,new Set()); byName.get(k).add(b.structureId);
  }
  const bad=[...byName.entries()].filter(([,v])=>v.size>1);
  line(bad.length===0, 'name uniqueness across 3000 builds', `${byName.size} names, ${bad.length} shared by >1 structure`+(bad.length?'  e.g. '+bad.slice(0,3).map(([k])=>k).join(', '):''));
}

// 4. determinism
{
  let ok=0; for (let i=0;i<200;i++){const c=cfg('det-'+i),a=app.build(c),b=app.build(c);
    if(a.structureId===b.structureId&&a.invariantId===b.invariantId&&a.name===b.name)ok++;}
  line(ok===200,'deterministic rebuild',`${ok}/200`);
}

// 5. root-role protection: every protected ROOT node must fail a substitution.
// Layer outputs are excluded: they carry an existence constraint only ('composition output
// remains available'), which is the documented design, not a protected semantic role.
for (const root of ['','Frostigil','Octavia','Fulminus Gamma','◇◇◇']){
  const a=app.build(cfg('role-'+root,{root}));
  const stepOut=new Set(a.graph.steps.map(s=>s.output));
  const ids=[...new Set(a.graph.constraints.filter(x=>x.kind==='node'&&!stepOut.has(x.id)).map(x=>x.id))];
  const holes=ids.filter(id=>{
    const h={...a.graph,nodes:a.graph.nodes.map(nd=>nd.id===id?{...nd,value:'substituted material',kind:'substituted'}:nd)};
    return app.validate(h).valid;
  }).map(id=>{const nd=a.graph.nodes.find(n=>n.id===id); return id+'('+nd.kind+')';});
  line(holes.length===0, `root roles protected: ${JSON.stringify(root)}`, `${ids.length} constrained nodes`+(holes.length?', unprotected: '+holes.join(' '):''));
}

// 6. informational: how distinguishable the emitted (secreted) term is, and how the name fares.
// Not pass/fail: the app documents the term as a compressed label, not an identity key.
{
  console.log('\n-- emitted-term collision (informational) --');
  const n = 2000;
  for (const level of [0,1,2]) {
    const terms = new Map();
    for (let i=0;i<n;i++){
      const b = app.build({seed:'col-'+level+'-'+i, root:'', ds:['Memory'], baselineDomains:['Memory'],
        mode:'coordinate', order:['S','T','G'], observer:'Preservation', level, register:'Poetic'});
      const k = b.secret === null ? '(unsealed)' : b.secret;
      terms.set(k, (terms.get(k)||0)+1);
    }
    let shared = 0;
    for (const v of terms.values()) shared += v - 1;
    console.log(`INFO level ${level}: ${terms.size} distinct terms in ${n} builds `
      + `(${(100*terms.size/n).toFixed(1)}% distinct, ${(100*shared/n).toFixed(1)}% of builds share a term)`
      + (level===2 ? ' — term space is 2 chars from an 8-symbol alphabet, so at most 64 terms exist' : ''));
  }
}

console.log(`\n${failures ? 'FAIL' : 'PASS'} — ${failures} failing check(s)`);
process.exitCode = failures ? 1 : 0;
