import test from 'node:test';
import assert from 'node:assert/strict';
import {makeBench,step,concentration,calibrate,resultsCsv} from './glassware.mjs';
function go(s,...args){const r=step(s,...args);assert.equal(r.ok,true,r.message);}
function transfer(s,src,dst,v){go(s,'draw',src,v);go(s,'dispense',dst);}
function read(s,id){go(s,'rinse','cell');transfer(s,id,'cell',2);go(s,'read');}
test('manual blank, standards and unknown work end to end',()=>{const s=makeBench();transfer(s,'water','blank',2);read(s,'blank');
 for(const [id,v] of [['s25',1],['s50',2],['s75',3]]){transfer(s,'stock',id,v);transfer(s,'water',id,4-v);go(s,'mix',id);read(s,id);}
 assert.ok(Math.abs(calibrate(s).slope-.01)<1e-10);read(s,'unknown');assert.ok(Math.abs(s.unknown.c-42)<1e-10);assert.match(resultsCsv(s),/unknown,42.00,0.420/);
});
test('rejects unmixed samples and prevents overdrawing',()=>{const s=makeBench();assert.equal(step(s,'draw','s25',1).ok,false);transfer(s,'stock','s25',1);transfer(s,'water','s25',3);assert.equal(step(s,'draw','s25',1).ok,false);go(s,'mix','s25');assert.equal(concentration(s.glass.s25),25);});
test('rejects underfilled cuvette, early unknown and dirty refill',()=>{const s=makeBench();assert.equal(step(s,'read').ok,false);transfer(s,'unknown','cell',2);assert.match(step(s,'read').message,/Blank|Zero/);go(s,'rinse','cell');transfer(s,'water','blank',2);read(s,'blank');go(s,'draw','unknown',2);assert.match(step(s,'dispense','cell').message,/Rinse/);});
test('overflow and inappropriate destinations preserve loaded transfer',()=>{const s=makeBench();transfer(s,'water','cell',4);go(s,'draw','water',1);assert.equal(step(s,'dispense','cell').ok,false);assert.equal(step(s,'dispense','stock').ok,false);assert.equal(s.tip.v,1);assert.equal(s.glass.cell.v,4);});
test('mixed-source cuvette and unknown before calibration are rejected',()=>{const s=makeBench();transfer(s,'water','blank',2);read(s,'blank');go(s,'rinse','cell');transfer(s,'unknown','cell',2);assert.match(step(s,'read').message,/standards/);go(s,'rinse','cell');transfer(s,'stock','cell',1);transfer(s,'water','cell',1);assert.equal(step(s,'read').ok,false);});
