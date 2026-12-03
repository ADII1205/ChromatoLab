import {exercises,make,perform,records,resultCsv,visual,sieveNames} from './practical-model.mjs';
const $=id=>document.getElementById(id),mk=(tag,txt)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;return n;};
const query=new URLSearchParams(location.search);let type=Object.hasOwn(exercises,query.get('lab'))?query.get('lab'):'titration',kit=0,s=make(type,kit),timer=null,flash=null,status='Choose an action at the bench.',valid=true;
const guide={
 titration:['Fill the virtual burette, then place the prepared flask.','Add titrant in larger steps at first. When the flask changes color, deliver 0.1 mL at a time.','At the persistent pale-pink endpoint, record the reading. You can reset if you go past it.'],
 sieve:['Load the weighed powder on the top screen.','Start the shaker and wait for it to stop.','Weigh the coarse, middle and fine fractions and the pan, then calculate recovery.'],
 friability:['Weigh the initial tablet batch.','Load the drum and start the simulated run.','Dedust the tablets, weigh them again, and calculate mass lost.']
};
const base='<defs><linearGradient id="metal"><stop stop-color="#dce8e2"/><stop offset=".52" stop-color="#8eaaa1"/><stop offset="1" stop-color="#5f7f79"/></linearGradient><linearGradient id="glass"><stop stop-color="#edf8f5" stop-opacity=".4"/><stop offset=".58" stop-color="#e8f4f4" stop-opacity=".78"/><stop offset="1" stop-color="#adc8c2" stop-opacity=".69"/></linearGradient></defs><ellipse cx="245" cy="251" rx="175" ry="20" fill="#769982" opacity=".4"/>';
const art={
 titration:'<path d="M104 249h186v12H104zM133 246V32h7v214Z" fill="url(#metal)" stroke="#466963" stroke-width="2"/><path d="M140 68h91v8h-91" fill="#48746a"/><path d="M228 21h19v119l-7 12v11h-4v-11l-8-12Z" fill="url(#glass)" stroke="#476f67" stroke-width="2"/><path id="buretteLiquid" d="M232 29h11v109h-11z" fill="#7aabb6" opacity=".7"/><path d="M229 44h9m-9 11h7m-7 10h9m-9 11h7m-7 10h9m-9 11h7m-7 10h9m-9 11h7" stroke="#466963"/><path d="M222 149h31v6h-31z" fill="#566a6a"/><ellipse class="droplet" cx="238" cy="164" rx="3.5" ry="5" fill="#3b8298"/><g id="flask"><path d="M223 173h30v26l30 43q5 11-8 11h-75q-12 0-7-11l30-43Z" fill="url(#glass)" stroke="#547c70" stroke-width="2"/><path class="sampleFill" d="M209 219h58l14 23q4 8-5 8h-77q-8 0-4-8z" fill="#b6d7dc"/></g><text x="274" y="50">BURETTE</text><text x="306" y="229">SAMPLE FLASK</text>',
 sieve:'<rect x="151" y="221" width="185" height="32" rx="7" fill="#56726c" stroke="#284b43" stroke-width="2"/><rect x="179" y="233" width="89" height="12" rx="2" fill="#203931"/><text x="284" y="242" class="display">ON/OFF</text><g class="shake"><path d="M170 67h147v148H170z" fill="url(#metal)" stroke="#3a6359" stroke-width="2"/><path d="M162 67q0-10 11-10h141q11 0 11 10v10H162ZM165 101h157v14H165zm0 34h157v14H165zm0 34h157v14H165zm0 34h157v14H165z" fill="url(#metal)" stroke="#3e635d" stroke-width="2"/><g id="particles" fill="#936337"><circle cx="185" cy="89" r="4"/><circle cx="206" cy="89" r="6"/><circle cx="223" cy="92" r="3"/><circle cx="258" cy="126" r="4"/><circle cx="281" cy="129" r="3"/><circle cx="203" cy="158" r="3"/><circle cx="236" cy="162" r="2"/><circle cx="269" cy="191" r="2"/><circle cx="281" cy="194" r="2"/></g></g><text x="337" y="105">COARSE</text><text x="337" y="140">MIDDLE</text><text x="337" y="173">FINE</text><text x="337" y="207">PAN</text>',
 friability:'<rect x="111" y="213" width="274" height="42" rx="8" fill="url(#metal)" stroke="#355953" stroke-width="2"/><path d="M154 210V63q0-18 18-18h26v165z" fill="#557972" stroke="#3a5f58" stroke-width="2"/><circle cx="250" cy="128" r="85" fill="url(#glass)" stroke="#3b6259" stroke-width="5"/><g class="rotor"><path d="M251 53v148m-74-73h148m-126-54 102 104m0-104-102 104" stroke="#62897b" stroke-width="2" opacity=".65"/><circle cx="250" cy="128" r="12" fill="#638479"/></g><g id="tablets" fill="#eddfb7" stroke="#8c7c57" stroke-width="2"><rect class="tablet" x="204" y="177" width="22" height="10" rx="5"/><rect class="tablet" x="231" y="187" width="20" height="10" rx="5"/><rect class="tablet" x="261" y="174" width="22" height="11" rx="5"/><rect class="tablet" x="288" y="162" width="20" height="10" rx="5"/></g><rect x="273" y="224" width="96" height="19" rx="3" fill="#274840"/><text x="284" y="237" class="display">DRUM / 01</text><text x="342" y="100">DRUM</text>'
};
const option=(v,n)=>Object.assign(mk('option',n),{value:v});
Object.entries(exercises).forEach(([id,x])=>$('choose').append(option(id,x.title)));
const running=()=>type==='sieve'&&s.stage===2||type==='friability'&&s.stage===3;
function controls(){
 let actions=[];
 if(type==='titration'){
  actions=s.stage===0?[['burette','Fill burette']]:s.stage===1?[['flask','Place sample flask']]:s.stage===2?[['add','Add 1.0 mL',10],['add','Add 0.5 mL',5],['add','Add 0.1 mL',1],['record','Record endpoint']]:[];
 }else if(type==='sieve'){
  actions=s.stage===0?[['load','Load powder']]:s.stage===1?[['run','Start shaker']]:s.stage===3?[...sieveNames.map((n,i)=>['weigh','Weigh '+n.toLowerCase(),i,Object.hasOwn(s.readings,i)]),['record','Calculate recovery']]:[];
 }else{
  const a=[['weighBefore','Weigh initial tablets'],['load','Load drum'],['run','Start drum'],null,['dedust','Dedust tablets'],['weighAfter','Weigh final tablets'],['record','Calculate friability']][s.stage];if(a)actions=[a];
 }
 const focus=document.activeElement?.dataset?.actionKey;
 $('controls').replaceChildren(...actions.map(([id,label,arg,disabled],i)=>{const b=mk('button',label);b.type='button';b.disabled=!!disabled;b.dataset.actionKey=id+':'+arg;if(i===0||id==='record')b.className='primary';b.onclick=()=>action(id,arg);return b;}));
 if(focus){const bs=[...$('controls').querySelectorAll('button')];(bs.find(b=>!b.disabled&&b.dataset.actionKey===focus)||bs.find(b=>!b.disabled))?.focus({preventScroll:true});}
}
function setup(){const x=exercises[type];$('choose').value=type;
 $('title').textContent=x.title;$('task').textContent=x.task;$('tag').textContent=x.tag;$('modelNote').textContent=x.note;$('guide').replaceChildren(...guide[type].map(t=>mk('li',t)));
 $('instrument').innerHTML='<svg viewBox="0 0 500 285" role="img" aria-label="'+x.title+' virtual instrument">'+base+art[type]+'</svg><span class="runner" id="runner"></span>';render();}
function render(){
 $('instrument').dataset.running=String(running());$('instrument').dataset.color=visual(s);
 const l=$('buretteLiquid'),flask=$('flask'),particles=$('particles'),tablets=$('tablets');
 if(l){l.setAttribute('opacity',s.stage?'.72':'0');const height=Math.max(0,109*(1-s.decigrams/250));l.setAttribute('d','M232 '+(138-height)+'h11v'+height+'h-11z');}
 if(flask)flask.setAttribute('opacity',s.stage>=2?'1':'0.18');
 if(particles)particles.setAttribute('opacity',s.stage?'1':'0');
 if(tablets)tablets.setAttribute('opacity',s.stage>=2&&s.stage<=4?'1':'0');
 const color={near:'Faint color appears. Use smaller additions.',endpoint:'Pale pink persists. Endpoint available.',overshot:'Strong pink. Endpoint overshot.',clear:'Solution remains clear.'};
 $('runner').textContent=running()?'RUNNING':type==='titration'&&s.stage>=2?color[visual(s)]:s.result?'RUN COMPLETE':'READY';
 $('status').textContent=status;$('status').dataset.ok=String(valid);controls();
 $('record').replaceChildren(...records(s).map(([name,value])=>{const row=mk('div');row.append(mk('dt',name),mk('dd',value));return row;}));
 $('result').textContent=s.result?s.result.key+': '+s.result.value.toFixed(type==='titration'?4:2)+' '+s.result.unit:'No result yet.';
 $('log').replaceChildren(...(s.logs.length?[...s.logs].reverse().map(t=>mk('li',t)):[mk('li','No actions recorded.')]));
 $('export').disabled=!s.result;$('reset').disabled=running();$('newSample').disabled=running();$('choose').disabled=running();
}
function action(id,arg){const r=perform(s,id,arg);status=r.message;valid=r.ok;render();
 if(r.ok&&id==='add'){const e=$('instrument');e.removeAttribute('data-drop');clearTimeout(flash);requestAnimationFrame(()=>{e.dataset.drop='true';flash=setTimeout(()=>delete e.dataset.drop,340);});}
 if(r.ok&&id==='run'){timer=setTimeout(()=>{timer=null;action('finish');},matchMedia('(prefers-reduced-motion: reduce)').matches?700:2400);}
}
function reset(fresh=false){if(timer)clearTimeout(timer);if(flash)clearTimeout(flash);timer=null;if(fresh)kit=(kit+1)%3;s=make(type,kit);status='Equipment ready. Start a new run.';valid=true;setup();}
 $('choose').onchange=()=>{type=$('choose').value;kit=0;history.replaceState(null,'','?lab='+type);reset();};
 $('guideOn').onchange=()=>{$('guide').hidden=!$('guideOn').checked;};
 $('reset').onclick=()=>reset();$('newSample').onclick=()=>reset(true);
 $('export').onclick=()=>{const data=resultCsv(s);if(!data)return;const u=URL.createObjectURL(new Blob([data],{type:'text/csv'})),a=mk('a');a.href=u;a.download='chromatolab-'+type+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
 setup();
