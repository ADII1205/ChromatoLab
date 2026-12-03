import test from 'node:test';
import assert from 'node:assert/strict';
import {catalog,simulations,find} from './experiment-data.mjs';
test('all 13 subject groups include code and official page references',()=>{assert.equal(catalog.length,13);for(const [name,id,groups] of catalog)for(const [sem,code,page,topics] of groups){assert.match(code,/^BP\d{3}P$/);assert.equal(Number(code[2]),sem);assert.ok(page>=31&&page<=150);assert.ok(topics.length>=2);}});
test('matching recognizes names, subject acronyms and codes',()=>{assert.equal(find('all','BP406P')[0][0],'Medicinal Chemistry');assert.equal(find('all','PP viscosity')[0][1],'pp');assert.ok(find('poc','steam').length);assert.equal(find('med','steam').length,0);});
test('simulator links point only to selected topics and preserve topic index after search',()=>{const result=find('pa','TLC')[0][2][0];assert.equal(result[1],'BP705P');const i=result[3][0][1];assert.equal(simulations.BP705P[i][0],'https://chromatolab-tan.vercel.app/');});
