import {protocols,ladder,condition,effect,trace,stats,toCsv} from './response.mjs';
const $=id=>document.getElementById(id),all=sel=>[...document.querySelectorAll(sel)],key='chromatolab:pharm:1';
const elt=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e;};
const opt=(v,label)=>Object.assign(elt('option',label),{value:v});
const noMotion=matchMedia('(prefers-reduced-motion: reduce)');
const fmt=(v,d=2)=>typeof v==='number'?Number(v.toFixed(d)).toString():'—';
let protocol='competitive',runs={},notes={},active=-1,mode='trace',busy=false,cancel=false,progress=1,status='Ready. Acquire a point or run the selected concentration series.';
try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&Object.hasOwn(protocols,saved.protocol)){protocol=saved.protocol;
 for(const [id,p] of Object.entries(protocols)){const list=saved.runs?.[id];const seen=new Set();if(Array.isArray(list))runs[id]=list.slice(0,20).filter(r=>{if(!r||!p.series.includes(r.series)||!ladder.includes(r.c)||seen.has(r.series+':'+r.c))return false;seen.add(r.series+':'+r.c);return true;}).map(({series,c})=>({series,c,response:effect(id,series,c)}));if(typeof saved.notes?.[id]==='string')notes[id]=saved.notes[id].slice(0,2000);}
 }}catch{}
const list=()=>runs[protocol]??(runs[protocol]=[]);
function save(){try{localStorage.setItem(key,JSON.stringify({protocol,runs,notes}));}catch{}}
Object.entries(protocols).forEach(([id,p])=>$('protocol').append(opt(id,p.name)));ladder.forEach(v=>$('concentration').append(opt(v,fmt(v,1))));
const serie=()=>$('series').value;
function remaining(){return ladder.filter(c=>!list().some(r=>r.series===serie()&&r.c===c));}
function next(){const n=remaining()[0];if(n!==undefined)$('concentration').value=String(n);}
function configure(){const p=protocols[protocol];$('protocol').value=protocol;$('title').textContent=p.name;$('prep').textContent=p.prep;$('objective').textContent=p.objective;$('series').replaceChildren(...p.series.map(s=>opt(s,s+' · '+condition(protocol,s).title)));$('notes').value=notes[protocol]||'';active=list().length-1;next();render();}
function controls(){for(const id of ['protocol','series','concentration'])$(id).disabled=busy;
 const dup=list().some(r=>r.series===serie()&&r.c===Number($('concentration').value));$('acquire').disabled=busy||dup;$('run').disabled=busy||!remaining().length;$('undo').disabled=busy||!list().length;$('reset').disabled=busy||!list().length;$('export').disabled=busy||!list().length;$('traceExport').disabled=busy||active<0;$('stop').hidden=!busy;$('status').textContent=status;}
const ns='http://www.w3.org/2000/svg';
function plot(){
 const w=690,h=256,l=59,r=15,top=14,b=46,colors={A:'#6fe3ba',B:'#ffba75'},svg=document.createElementNS(ns,'svg');
 function draw(tag,attrs,label){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(label!==undefined)e.textContent=label;svg.append(e);return e;}
 svg.setAttribute('viewBox','0 0 '+w+' '+h);svg.setAttribute('role','img');svg.setAttribute('aria-labelledby','plotDescription');
 const row=list()[active],isTrace=mode==='trace',from=isTrace?0:-1,to=isTrace?20:Math.log10(3000);svg.setAttribute('preserveAspectRatio','xMidYMid meet');
 draw('title',{id:'plotDescription'},isTrace?(row?'Signal trace for '+fmt(row.c)+' virtual nM, peak '+fmt(row.response)+' percent.':'No responses recorded yet.'):'Log concentration versus observed peak response for each recorded condition.');
 const x=v=>l+(w-l-r)*(v-from)/(to-from),y=v=>h-b-(h-b-top)*v/105,txt=(x,y,label,attrs={})=>draw('text',{x,y,fill:'#b9ccd2','font-size':12,'font-family':'monospace',...attrs},label);
 const line=(x1,y1,x2,y2,stroke,more={})=>draw('line',{x1,y1,x2,y2,stroke,...more});
 [0,25,50,75,100].forEach(v=>{line(l,y(v),w-r,y(v),'#35505a');txt(l-8,y(v)+4,String(v),{'text-anchor':'end'});});
 (isTrace?[0,2,5,10,12,15,20]:[.1,1,10,100,1000,3000]).forEach(v=>{const px=x(isTrace?v:Math.log10(v));line(px,top,px,h-b,'#2e4751');txt(px,h-b+18,String(v),{'text-anchor':'middle'});});
 txt(l,11,'Response (% of reference)');txt(w/2,h-7,isTrace?'Virtual time (s)':'Concentration (virtual nM, log scale)',{'text-anchor':'middle'});
 function path(points,color,scale){if(!points.length)return;draw('polyline',{points:points.map(([a,b])=>x(scale(a)).toFixed(1)+','+y(b).toFixed(1)).join(' '),stroke:color,fill:'none','stroke-width':2.7,'stroke-linecap':'round','stroke-linejoin':'round'});}
 let caption='No acquisition yet. Start with Acquire response.';
 if(isTrace&&row){
  [2,12].forEach((v,i)=>{line(x(v),top,x(v),h-b,'#81949a',{'stroke-dasharray':'4 4'});txt(x(v)+5,top+13,i?'WASH':'APPLY');});
  const p=trace(protocol,row.series,row.c);path(p.slice(0,Math.max(2,Math.ceil(p.length*progress))),colors[row.series],v=>v);
  caption=row.series+' · '+condition(protocol,row.series).title+' · '+fmt(row.c,1)+' virtual nM · peak '+fmt(row.response)+'%';
 }else if(!isTrace){
  for(const s of protocols[protocol].series){const pts=list().filter(a=>a.series===s).sort((a,b)=>a.c-b.c).map(a=>[a.c,a.response]);path(pts,colors[s],Math.log10);
  pts.forEach(([c,v])=>draw('circle',{cx:x(Math.log10(c)),cy:y(v),r:3.8,stroke:'#152932','stroke-width':1.2,fill:colors[s]}));}
  caption=list().length?protocols[protocol].series.map(s=>s+' = '+condition(protocol,s).title).join('   /   ')+' · lines join observations; no nonlinear fit.':caption;
 }
 $('graph').replaceChildren(svg);$('caption').textContent=caption;$('graphTitle').textContent=isTrace?'Acquisition trace':'Concentration–response';for(const b of all('[data-plot]'))b.setAttribute('aria-pressed',String(b.dataset.plot===mode));
}
function render(){
 const model=protocols[protocol];controls();plot();
 $('metrics').replaceChildren(...model.series.map(s=>{const m=stats(list(),s),d=elt('div');d.className='metric';d.append(elt('strong',s+' · '+condition(protocol,s).title),elt('p',m.n+' observations · peak '+fmt(m.peak)+'%'));const a=elt('p','Apparent EC₅₀: ');a.append(elt('code',m.estimate===null?'Insufficient range':fmt(m.estimate)+' nM'));d.append(a);return d;}));
 const a=stats(list(),'A'),b=stats(list(),'B');$('interpret').textContent=a.estimate&&b.estimate?'B/A apparent potency shift: '+fmt(b.estimate/a.estimate)+'× in concentration. B–A observed peak: '+fmt(b.peak-a.peak)+' percentage points. EC₅₀ is interpolated on the log axis, not fitted.':'EC₅₀ appears after the recorded points cover the response range. It uses the midpoint of the observed low and high responses, not a nonlinear fit.';
 $('log').replaceChildren(...(list().length?[...list().entries()].reverse().map(([i,v])=>{const tr=elt('tr');if(active===i)tr.className='active';for(const x of [i+1,v.series,fmt(v.c,1),fmt(v.response)])tr.append(elt('td',x));const cell=elt('td'), btn=elt('button','View');btn.type='button';btn.disabled=busy;btn.setAttribute('aria-label','View trace '+(i+1));btn.onclick=()=>{active=i;progress=1;mode='trace';render();};cell.append(btn);tr.append(cell);return tr;}):[(()=>{const tr=elt('tr'),td=elt('td','No measurements yet.');td.colSpan=5;tr.append(td);return tr;})()]));
}
function logPoint(c){list().push({series:serie(),c,response:effect(protocol,serie(),c)});active=list().length-1;save();}
function acquire(auto){if(busy)return;const todo=auto?remaining():[Number($('concentration').value)].filter(v=>remaining().includes(v));if(!todo.length)return;
 busy=true;cancel=false;mode='trace';let i=0;function step(){
 if(cancel||i>=todo.length){busy=false;progress=1;status=cancel?'Series stopped. Recorded points were kept.':'Acquisition complete. '+list().length+' recorded point(s).';next();render();return;}
 const c=todo[i++];$('concentration').value=String(c);logPoint(c);status='Acquiring '+serie()+' at '+fmt(c,1)+' virtual nM…';
 const start=performance.now(), runtime=noMotion.matches?100:auto?260:640;progress=noMotion.matches?1:.06;render();
 const tick=now=>{if(cancel){step();return;}progress=noMotion.matches?1:Math.max(.06,Math.min((now-start)/runtime,1));plot();if(now-start<runtime){requestAnimationFrame(tick);}else step();};requestAnimationFrame(tick);
 }step();}
 $('protocol').onchange=()=>{protocol=$('protocol').value;mode='trace';progress=1;status='Experiment selected.';configure();save();};
 $('series').onchange=()=>{next();status='Condition '+serie()+' selected.';controls();};
 $('concentration').onchange=()=>{status=remaining().includes(Number($('concentration').value))?'Ready to acquire.':'This point is already recorded.';controls();};
 $('notes').oninput=()=>{notes[protocol]=$('notes').value;save();};
 $('acquire').onclick=()=>acquire(false);$('run').onclick=()=>acquire(true);$('stop').onclick=()=>{cancel=true;};
 $('undo').onclick=()=>{list().pop();active=list().length-1;status='Last acquisition removed.';next();save();render();};
 $('reset').onclick=()=>{if(!confirm('Clear every acquisition in this experiment? Session notes will be kept.'))return;runs[protocol]=[];active=-1;status='Run cleared.';next();save();render();};
 const download=(name,csv)=>{const u=URL.createObjectURL(new Blob([csv],{type:'text/csv'})),a=elt('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
 $('export').onclick=()=>download('chromatolab-'+protocol+'.csv',toCsv(protocol,list()));
 $('traceExport').onclick=()=>{const row=list()[active];if(!row)return;download('chromatolab-trace-'+(active+1)+'.csv',['condition,concentration_virtual_nM,time_virtual_s,response_percent_reference',...trace(protocol,row.series,row.c).map(([t,v])=>[row.series,row.c,t,v.toFixed(3)].join(','))].join('\n')+'\n');};
 for(const b of all('[data-plot]'))b.onclick=()=>{mode=b.dataset.plot;plot();};
 configure();
