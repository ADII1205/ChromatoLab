import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

class Element {
 constructor(value=''){this.value=value;this.children=[];this.handlers={};}
 addEventListener(event,handler){this.handlers[event]=handler;}
 dispatch(event){this.handlers[event]?.();}
 replaceChildren(...children){this.children=children;if(children[0] instanceof Option)this.value=children[0].value;}
 append(child){this.children.push(child);}
 setAttribute(key,value){this[key]=value;}
 createTHead(){const head=new Element();this.append(head);return head;}
 createTBody(){return this.createTHead();}
 insertRow(){return this.createTHead();}
 insertCell(){return this.createTHead();}
 click(){this.dispatch('click');}
}
test('public entry point wires development, spot measurement, notebook and reset',async()=>{
 const html=await readFile(new URL('./index.html',import.meta.url),'utf8');
 assert.match(html,/<script type="module" src="\.\/app\.mjs"><\/script>/);
 const nodes=new Map([...html.matchAll(/\bid="([^"]+)"/g)].map(([,id])=>[id,new Element()]));
 for(const [id,v] of Object.entries({sample:'ink',strength:42,load:1,progress:0,reading:10}))nodes.get(id).value=v;
 const storage=new Map();
 Object.assign(globalThis,{
  document:{getElementById:id=>nodes.get(id),createElement:()=>new Element()},
  localStorage:{getItem:key=>storage.get(key)??null,setItem:(key,value)=>storage.set(key,value)},
  Option:class {constructor(text,value){this.text=text;this.value=value;}},
  cancelAnimationFrame:()=>{},
  matchMedia:()=>({matches:true}),
 });
 await import('./app.mjs');
 const el=id=>nodes.get(id);
 assert.equal(el('save').disabled,true);
 el('develop').click();
 assert.equal(el('progress-val').textContent,'100%');
 assert.equal(el('front').textContent,'72.0');
 el('caliper').click();
 assert.match(el('rf').textContent,/^0\.\d{3}$/);
 assert.equal(el('save').disabled,false);
 el('save').click();
 assert.equal(el('export').disabled,false);
 assert.equal(JSON.parse(storage.get('chromatolab-v1')).length,1);
 assert.equal(el('rows').children[0].children[1].children.length,1);
 el('reset').click();
 assert.equal(el('save').disabled,true);
 assert.equal(el('export').disabled,false,'Reset keeps the notebook');
});

