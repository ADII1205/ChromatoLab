import {materials,categories,cases,findCases,bench,checkAnswer} from './lab-data.mjs';
const $=id=>document.getElementById(id), q=(sel)=>[...document.querySelectorAll(sel)];
const select=$('sample'),slider=$('temp'),stir=$('stir'),key='chromatolab-studio:v1';
const byId=new Map(cases.map(c=>[c.id,c]));
let current=cases[0],page=0,flame=false,view='bench',notebook=[];
const make=(tag,text)=>{const el=document.createElement(tag);if(text!==undefined)el.textContent=text;return el;};
const option=(text,value)=>Object.assign(make('option',text),{value});
const chip=(label,fn)=>{const b=make('button',label);b.type='button';b.addEventListener('click',fn);return b;};
materials.forEach((x,i)=>select.append(option(x[0],i)));categories.forEach(x=>$('subject').append(option(x,x)));
try{let saved=JSON.parse(localStorage.getItem(key));if(Array.isArray(saved))notebook=saved.filter(n=>n&&['case','bench'].includes(n.kind)&&typeof n.name==='string'&&typeof n.summary==='string'&&typeof n.at==='string').slice(0,200);}catch{}
function switchView(section){view=section;for(const p of q('[data-panel]'))p.hidden=p.dataset.panel!==view;for(const b of q('[data-view]')){if(b.dataset.view===view)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');}if(view==='journal')showNotes();}
q('[data-view]').forEach(b=>b.addEventListener('click',()=>switchView(b.dataset.view)));
const state=()=>({material:Number(select.value),temp:Number(slider.value),stir:Number(stir.value)});
function renderBench(){const s=state(),r=bench(s),stage=$('stage');
 stage.dataset.mode=s.material!==0?'liquid':s.temp<=0?'ice':s.temp>=100?'steam':'liquid';stage.dataset.kind=r.kind;stage.dataset.stir=r.effectiveStir>0?'yes':'no';stage.dataset.speed=r.effectiveStir>66?'fast':r.effectiveStir>33?'mid':'slow';stage.dataset.heat=s.temp>=65?'warm':'cool';stage.dataset.flame=flame?'yes':'no';
 $('tempDisplay').textContent=$('tempRange').textContent=s.temp+' °C';$('stirRange').textContent=s.stir+'%';$('phase').textContent=r.phase;
 $('materialName').textContent=r.name+' / '+r.formula;$('materialNote').textContent=r.note;$('observation').textContent=r.observation;
 $('mixNotice').textContent=r.effectiveStir?'Model stir intensity: '+r.effectiveStir+'%.':s.stir?'Stirring is paused at this phase setting.':'Stirring is off.';
}
for(const input of [select,slider,stir])input.addEventListener('input',renderBench);
q('[data-temp]').forEach(b=>b.addEventListener('click',()=>{slider.value=b.dataset.temp;renderBench();}));
$('concept').onclick=()=>{flame=!flame;$('concept').setAttribute('aria-pressed',String(flame));$('concept').textContent=flame?'Hide conceptual flame':'Show conceptual flame';renderBench();};
function save(entry,target){if(entry.kind==='case'&&notebook.some(n=>n.id===entry.id)){target.textContent='This case is already in your notebook.';return;}
 if(notebook.length===200){target.textContent='Notebook is full. Export a copy or remove an entry.';return;}
 notebook.unshift({...entry,at:new Date().toISOString()});const okay=persist();target.textContent=okay?'Saved to notebook.':'Saved for this session only; browser storage is unavailable.';
}
function persist(){try{localStorage.setItem(key,JSON.stringify(notebook));return true;}catch{return false;}}
$('record').onclick=()=>{const s=state(),r=bench(s);save({kind:'bench',name:r.name,summary:s.temp+' °C · '+r.phase+' · '+r.effectiveStir+'% effective stirring'},$('recordStatus'));};
const num=v=>String(v);
function selectCase(c,{focus=false}={}){current=c;$('detail').hidden=!c;if(!c)return;
 $('caseId').textContent=c.id+' / '+c.subject.toUpperCase();$('caseTitle').textContent=c.title;$('casePrompt').textContent=c.prompt;
 $('values').replaceChildren(...[[c.aLabel,c.a],[c.bLabel,c.b]].map(([label,value])=>{const node=make('div');node.append(make('dt',label),make('dd',num(value)));return node;}));
 $('unit').textContent='('+c.unit+')';$('feedback').textContent='';$('solution').hidden=true;$('answer').value='';if(focus){$('caseTitle').focus();}
}
function renderList(reset=false){const matched=findCases($('query').value,$('subject').value),limit=8,max=Math.max(0,Math.ceil(matched.length/limit)-1);page=Math.min(page,max);const subset=matched.slice(page*limit,page*limit+limit);
 $('results').textContent=matched.length?matched.length.toLocaleString('en-IN')+' cases · page '+(page+1)+' of '+(max+1):'No matching cases.';
 $('prev').disabled=page===0;$('next').disabled=page===max;
 $('caseList').replaceChildren(...subset.map(c=>{const li=make('li'),button=chip(c.title,()=>selectCase(c,{focus:true}));button.append(make('small',c.id+' · Dataset '+c.variant+' / 25'));li.append(button);return li;}));
 if(reset||!current||!matched.some(c=>current.id===c.id))selectCase(subset[0]);}
for(const el of [$('query'),$('subject')])el.addEventListener('input',()=>{page=0;renderList(true);});
$('prev').onclick=()=>{page--;renderList(true);};$('next').onclick=()=>{page++;renderList(true);};
$('answerForm').onsubmit=e=>{e.preventDefault();if(!current)return;const good=checkAnswer($('answer').value,current.answer);
 $('feedback').textContent=good===null?'Enter a number, without the units.':good?'Correct for this virtual dataset.':'Not quite. Check the given values or open the worked answer.';};
$('reveal').onclick=()=>{if(!current)return;const el=$('solution');el.replaceChildren(make('strong','Answer: '+num(current.answer)+' '+current.unit),make('p',current.why),make('p','Given values: '+num(current.a)+' and '+num(current.b)+'. Round only at the end.'));el.hidden=false;};
$('saveCase').onclick=()=>{if(current)save({kind:'case',id:current.id,name:current.title,summary:current.id+' · Dataset '+current.variant},$('feedback'));};
function showNotes(){$('export').disabled=!notebook.length;
 $('notes').replaceChildren(...(notebook.length?notebook.map((n,i)=>{const li=make('li'),date=new Date(n.at);
 li.append(make('strong',n.name),make('small',n.summary+(Number.isNaN(date.valueOf())?'':' · '+date.toLocaleDateString())));
 if(n.kind==='case'&&byId.has(n.id))li.append(chip('Open case',()=>{switchView('library');selectCase(byId.get(n.id),{focus:true});}));
 const rm=chip('Remove',()=>{notebook.splice(i,1);persist();showNotes();});rm.setAttribute('aria-label','Remove '+n.name+' from notebook');li.append(rm);return li;}):[make('li','No observations or cases saved yet.')]));}
$('export').onclick=()=>{if(!notebook.length)return;const a=make('a'),u=URL.createObjectURL(new Blob([JSON.stringify({version:1,entries:notebook},null,2)],{type:'application/json'}));a.href=u;a.download='chromatolab-notebook.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
renderBench();renderList();
