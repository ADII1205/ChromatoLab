import {specs,makeBench,step,concentration,calibrate,resultsCsv} from './glassware.mjs';
const $=id=>document.getElementById(id),node=(tag,txt)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;return n;};
const name=Object.fromEntries(specs.map(x=>[x[0],x[1]]));let kit=1,s=makeBench(kit),selected='water',last=null;
const volumes=Array.from({length:10},(_,i)=>(i+1)/2);for(const v of volumes)$('volume').append(Object.assign(node('option',v+' mL'),{value:v}));$('volume').value='2';
const ns='http://www.w3.org/2000/svg';
function svg(tag,attrs){const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n;}
function makeGlass(type,id){const geometry={beaker:'M14 14 H44 L46 57 Q46 61 42 61 H19 Q15 61 15 57 Z',tube:'M21 9 H39 V50 Q39 62 30 62 Q21 62 21 50 Z',cell:'M18 14 H42 V61 H18 Z'},d=geometry[type];
 const g=svg('svg',{viewBox:'0 0 60 72','aria-hidden':'true'}),clip=svg('clipPath',{id:'clip-'+id}),form=svg('path',{d});
 clip.append(form);g.append(clip);const fluid=svg('rect',{x:10,y:61,width:40,height:0,'clip-path':'url(#clip-'+id+')'});g.append(fluid,svg('path',{d,fill:'none',stroke:'#d1eae0','stroke-width':'2'}));
 for(const n of [25,35,45,55])g.append(svg('path',{d:'M'+(type==='tube'?'32':'34')+' '+n+' h5',stroke:'#b4d9ce','stroke-width':'1'}));return [g,fluid];}
const items=specs.map(([id,label,type,cap])=>{const b=node('button'),[g,fluid]=makeGlass(type,id),text=node('strong',label),v=node('small','');
 b.type='button';b.dataset.vessel=id;b.append(g,text,v);b.onclick=()=>{selected=id;render();};$('vessels').append(b);return [id,cap,b,fluid,v];});
function renderCurve(){
 const g=svg('svg',{viewBox:'0 0 300 156',role:'img','aria-label':'Calibration chart: absorbance by model concentration'});
 const x=q=>40+q/100*245,y=a=>116-a*95;
 function line(x1,y1,x2,y2,stroke){g.append(svg('line',{x1,y1,x2,y2,stroke}));}
 function label(x,y,text){const t=svg('text',{x,y});t.textContent=text;g.append(t);}
 line(x(0),y(0),x(100),y(0),'#708b7e');line(x(0),y(0),x(0),y(1),'#708b7e');
 for(const n of [25,50,75,100]){line(x(n),y(0),x(n),y(1),'#d7e2d9');label(x(n)-7,131,n);}
 for(const n of [.25,.5,.75,1]){line(x(0),y(n),x(100),y(n),'#d7e2d9');label(4,y(n)+3,n.toFixed(2));}
 label(6,12,'AU');label(78,149,'Concentration (model units)');
 const fit=calibrate(s);if(fit)line(x(0),y(fit.intercept),x(95),y(fit.intercept+fit.slope*95),'#276748');
 for(const r of Object.values(s.readings))g.append(svg('circle',{cx:x(r.c),cy:y(r.a),r:4,fill:'#205b46'}));
 if(s.unknown)g.append(svg('rect',{x:x(s.unknown.c)-4,y:y(s.unknown.a)-4,width:8,height:8,fill:'#b04c1c'}));
 $('curve').replaceChildren(g);
}
function render(){
 for(const [id,cap,b,fluid,v] of items){const c=s.glass[id],pct=c.v/cap,level=pct?Math.max(3,Math.min(51,pct*51)):0;
 b.setAttribute('aria-pressed',String(id===selected));b.setAttribute('aria-label',name[id]+', '+c.v+' mL');fluid.setAttribute('y',61-level);fluid.setAttribute('height',level);fluid.setAttribute('fill',(id==='unknown'&&c.v)||(c.source==='unknown'&&c.v)?'#a389b8':c.mass?'#a458b6':'#70b8c2');fluid.setAttribute('opacity',c.mass?.35+Math.min(.6,concentration(c)*.006):.64);v.textContent=c.v+' mL';}
 const q=s.glass[selected];$('selected').textContent=name[selected];$('selectedInfo').textContent=q.v+' mL'+(!q.mixed?' · not mixed':'')+(q.dirty?' · rinse before next reading':'');
 $('loaded').textContent=s.tip?s.tip.v+' mL loaded':'Empty';$('lcd').textContent=last===null?'—':last.toFixed(3)+' AU';$('zero').textContent=s.zero===null?'NOT ZEROED':'BLANK SET';
 $('draw').disabled=!!s.tip;$('dispense').disabled=!s.tip;$('clearTip').disabled=!s.tip;
 const lines=[['Blank','0',s.zero===null?'—':'0.000'],...['s25','s50','s75'].map((id,i)=>[name[id],String((i+1)*25),s.readings[id]?.a.toFixed(3)||'—']),['Unknown',s.unknown?s.unknown.c.toFixed(2):'—',s.unknown?s.unknown.a.toFixed(3):'—']];
 $('results').replaceChildren(...lines.map(x=>{const r=node('tr');x.forEach(v=>r.append(node('td',v)));return r;}));
 const z=calibrate(s);$('conclusion').textContent=s.unknown?'Estimated unknown: '+s.unknown.c.toFixed(2)+' model units.':z?'Calibration ready. Load the blinded sample.':'Record the blank and three standards to build the curve.';
 $('csv').disabled=!Object.keys(s.readings).length;renderCurve();
}
function act(action,id=selected){const r=step(s,action,id,$('volume').value);$('benchStatus').textContent=r.message;$('benchStatus').dataset.ok=String(r.ok);
 if(r.ok&&action==='read'){const source=s.glass.cell.source;last=source==='blank'?0:source==='unknown'?s.unknown.a:s.readings[source].a;}render();
}
for(const id of ['draw','dispense','mix','rinse'])$(id).onclick=()=>act(id);
$('clearTip').onclick=()=>act('rinse','tip');$('measure').onclick=()=>act('read');
$('guide').onchange=()=>{$('walkthrough').hidden=!$('guide').checked;};
$('restart').onclick=()=>{if(!confirm('Start a new blinded sample and clear this run?'))return;kit=kit%3+1;s=makeBench(kit);selected='water';last=null;$('benchStatus').textContent='New bench ready.';$('benchStatus').dataset.ok='true';render();};
$('csv').onclick=()=>{const u=URL.createObjectURL(new Blob([resultsCsv(s)],{type:'text/csv'})),a=node('a');a.href=u;a.download='chromatolab-colorimetry.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
render();
