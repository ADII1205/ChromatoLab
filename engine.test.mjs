import test from 'node:test';
import assert from 'node:assert/strict';
import {simulate,calculateRf,rfReadingInterval,reportCsv,ORIGIN_MM,samples} from './engine.mjs';
test('origin correction in Rf and invalid measurements',()=>{
 assert.equal(calculateRf(10,30,50),.5);
 for(const a of [[10,10,10],[10,9,50],[10,51,50],[10,NaN,50]])assert.equal(calculateRf(...a),null);
 assert.equal(calculateRf(10,10,50),0);assert.equal(calculateRf(10,50,50),1);
});
test('all samples deterministic, sorted and constrained over parameter range',()=>{
 for(const sample in samples)for(const strength of [0,42,100])for(const progress of [0,10,100]) {
  const config={sample,strength,progress};const result=simulate(config);
  assert.deepEqual(result,simulate(config));
  assert.equal(result.spots.length,3);
  assert.equal(result.pairs.length,2);
  assert.ok(result.spots.every((a,i,spots)=>a.center>=ORIGIN_MM&&a.center<=result.front&&(!i||a.center>=spots[i-1].center)));
  if(progress===0)assert.equal(result.front,ORIGIN_MM);
  else for(const a of result.spots)assert.ok(Math.abs(calculateRf(ORIGIN_MM,a.center,result.front)-a.rf)<1e-10);
 }
});
test('strength advances modeled spots while higher load widens them',()=>{
 const a=simulate({strength:10,load:1}),b=simulate({strength:80,load:3});
 assert.ok(b.spots.every((spot,i)=>spot.center>a.spots[i].center&&spot.width>a.spots[i].width));
 const c=simulate({sample:'challenge',strength:42,load:1}),d=simulate({sample:'challenge',strength:42,load:3});
 assert.ok(c.pairs.every((pair,i)=>pair.resolution>d.pairs[i].resolution));
});
test('CSV escapes quotes and retains measurement precision',()=>{
 assert.match(reportCsv([{sample:'A"B',strength:50,origin:10,front:70,spot:42.72,rf:.545333}]),/"A""B","50","10.0","70.0","42.7","0.545"/);
});

test('solvent front development is independent of mixture and load',()=>{
 const first=simulate({sample:'ink',progress:25,load:1});
 const second=simulate({sample:'pigment',progress:25,load:3});
 const full=simulate({sample:'ink',progress:100,load:1});
 assert.equal(first.front,second.front);
 assert.equal(first.front-ORIGIN_MM,(full.front-ORIGIN_MM)/2);
});
test('loading changes spot width but not modeled retention or center',()=>{
 const light=simulate({sample:'challenge',strength:42,progress:50,load:1});
 const heavy=simulate({sample:'challenge',strength:42,progress:50,load:3});
 for(let i=0;i<light.spots.length;i++){
  assert.equal(light.spots[i].rf,heavy.spots[i].rf);
  assert.equal(light.spots[i].center,heavy.spots[i].center);
  assert.ok(heavy.spots[i].width>light.spots[i].width);
 }
});

test('malformed simulation settings fall back to finite defaults',()=>{
 const baseline=simulate();
 assert.deepEqual(simulate(null),baseline);
 assert.deepEqual(simulate({sample:'constructor',strength:NaN,progress:Infinity,load:null}),baseline);
 assert.deepEqual(simulate({sample:'__proto__',strength:'',progress:'bad',load:undefined}),baseline);
 assert.deepEqual(simulate({strength:'42',progress:'100',load:'1'}),baseline);
});
test('Rf cursor rounding interval scales with solvent travel and respects plate boundaries',()=>{
 const a=rfReadingInterval(10,30,50);
 assert.ok(Math.abs(a.low-.49875)<1e-12);
 assert.ok(Math.abs(a.high-.50125)<1e-12);
 const b=rfReadingInterval(10,15,20);
 assert.ok(b.high-b.low>a.high-a.low);
 assert.equal(rfReadingInterval(10,10,50).low,0);
 assert.equal(rfReadingInterval(10,50,50).high,1);
 for(const args of [[10,10,10],[10,9,50],[10,30,50,0],[10,30,50,NaN]])assert.equal(rfReadingInterval(...args),null);
});
