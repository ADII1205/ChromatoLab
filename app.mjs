import {simulate,calculateRf,rfReadingInterval,reportCsv,samples} from './engine.mjs';
const $=id=>document.getElementById(id);
const inputs=['sample','strength','load','progress','reading','spot-select'];
const value=id=>Number($(id).value);
let run, frame, rows=[];
try{const saved=JSON.parse(localStorage.getItem('chromatolab-v1'));if(Array.isArray(saved))rows=saved.filter(r=>r&&Object.values(samples).some(s=>s.name===r.sample)&&[r.strength,r.origin,r.front,r.spot,r.rf].every(Number.isFinite));}catch{}
const y=mm=>232-mm*2.4;
function render(){
  run=simulate({sample:$('sample').value,strength:value('strength'),load:value('load'),progress:value('progress')});
  const last=$('spot-select').value;
  $('spot-select').replaceChildren(...run.spots.map(a=>new Option(a.name,a.name)));
  if(run.spots.some(a=>a.name===last))$('spot-select').value=last;
  $('strength-val').textContent=value('strength')+'%';
  $('load-val').textContent=value('load')+'×';
  $('progress-val').textContent=value('progress')+'%';
  $('reading-val').textContent=value('reading').toFixed(1)+' mm';
  $('origin').textContent=run.origin.toFixed(1);
  $('front').textContent=run.front.toFixed(1);
  const rf=calculateRf(run.origin,value('reading'),run.front);
  $('rf').textContent=rf===null?'–':rf.toFixed(3);
  const interval=rfReadingInterval(run.origin,value('reading'),run.front,Number($('reading').step));
  $('rf-interval').textContent=interval===null?'Develop the plate and select a valid reading to estimate cursor rounding.':`Rf rounding interval: ${(Math.floor(interval.low*10000)/10000).toFixed(4)}–${(Math.ceil(interval.high*10000)/10000).toFixed(4)} (spot cursor only; origin and front held fixed).`;
  $('save').disabled=rf===null;
  $('caliper').disabled=run.front===run.origin;
  const tickMarks=Array.from({length:9},(_,i)=>i*10).map(mm=>'<line x1="39" y1="'+y(mm)+'" x2="48" y2="'+y(mm)+'" stroke="#8294b6"/><text x="33" y="'+(y(mm)+3)+'" text-anchor="end" fill="#b3bace">'+mm+'</text>').join('');
  const marks=run.spots.map(a=>'<ellipse cx="146" cy="'+y(a.center)+'" rx="24" ry="'+(a.width*1.2)+'" fill="'+a.color+'" opacity=".76"><title>'+a.name+'</title></ellipse>').join('');
  const marker=(mm,color,name,dash)=>'<line x1="62" x2="228" y1="'+y(mm)+'" y2="'+y(mm)+'" stroke="'+color+'" stroke-dasharray="'+dash+'"/><text x="239" y="'+(y(mm)+4)+'" fill="'+color+'">'+name+'</text>';
  $('plate').innerHTML='<defs><linearGradient id="paper" x2="1" y2="1"><stop stop-color="#e3e2df"/><stop offset="1" stop-color="#bdbfd0"/></linearGradient><linearGradient id="wet" x1="0" x2="0" y1="1" y2="0"><stop stop-color="#7774ad" stop-opacity=".45"/><stop offset="1" stop-color="#7774ad" stop-opacity=".05"/></linearGradient></defs><g font-family="monospace" font-size="10"><rect x="52" y="37" width="185" height="199" rx="9" fill="url(#paper)"/><path d="M57 '+y(run.front)+' H232 V231 H57Z" fill="url(#wet)"/>'+tickMarks+marks+marker(run.origin,'#63828b','ORIGIN','3,4')+(run.front>run.origin?marker(run.front,'#8f7fd9','SOLVENT FRONT','5,3'):'')+'<path d="M72 '+y(value('reading'))+' H220" stroke="#27355b" stroke-width="1.5" stroke-dasharray="2,4"/><text x="242" y="228" fill="#b3bace">mm</text></g>';
  $('quality').textContent=value('progress')===0?'Develop the plate to estimate how well neighboring spots have separated.':'Approximate separation index: '+run.pairs.map(p=>p.first+' / '+p.second+' '+p.resolution.toFixed(2)).join(' · ')+'. Below 1.00 indicates appreciable overlap in this model.';
}
function notebook(){
 const target=$('rows'); target.replaceChildren(); $('export').disabled=!rows.length;
 if(!rows.length){ const p=document.createElement('p');p.className='hint';p.textContent='Recorded measurements will appear here.';target.append(p);return;}
 const table=document.createElement('table');table.setAttribute('aria-label','Recorded chromatography measurements');
 const header=table.createTHead().insertRow();
 for(const label of ['Sample','Strength','Origin (mm)','Front (mm)','Spot (mm)','Measured Rf']){const cell=document.createElement('th');cell.scope='col';cell.textContent=label;header.append(cell);}
 const body=table.createTBody();
 for(const r of [...rows].reverse()){const tr=body.insertRow();for(const v of [r.sample,r.strength+'%',r.origin.toFixed(1),r.front.toFixed(1),r.spot.toFixed(1),r.rf.toFixed(3)])tr.insertCell().textContent=v;}
 target.append(table);
}
for(const id of inputs)$(id).addEventListener('input',()=>{if(id==='progress')cancelAnimationFrame(frame);render();});
$('develop').addEventListener('click',()=>{
 cancelAnimationFrame(frame);const start=performance.now();
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){$('progress').value=100;render();return;}
 const step=now=>{const p=Math.min(100,Math.round((now-start)/24));$('progress').value=p;render();if(p<100)frame=requestAnimationFrame(step);};
 frame=requestAnimationFrame(step);
});
$('reset').addEventListener('click',()=>{cancelAnimationFrame(frame);for(const [id,v] of Object.entries({sample:'ink',strength:42,load:1,progress:0,reading:10}))$(id).value=v;$('status').textContent='Bench reset. Notebook retained.';render();});
$('caliper').addEventListener('click',()=>{const spot=run.spots.find(a=>a.name===$('spot-select').value);if(!spot)return;const rounded=Math.round(spot.center*10)/10;$('reading').value=Math.min(Math.floor(run.front*10)/10,rounded);render();});
$('save').addEventListener('click',()=>{
 const spot=value('reading'),rf=calculateRf(run.origin,spot,run.front);if(rf===null)return;
 rows.push({sample:samples[$('sample').value].name,strength:value('strength'),origin:run.origin,front:run.front,spot,rf});
 try{localStorage.setItem('chromatolab-v1',JSON.stringify(rows));}catch{}
 $('status').textContent='Recorded Rf '+rf.toFixed(3)+'.';notebook();
});
$('export').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([reportCsv(rows)],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download='chromatolab-measurements.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
render();notebook();

