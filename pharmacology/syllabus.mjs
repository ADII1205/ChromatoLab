import {versions,topics,labels,matchCourses} from './pci-data.mjs';
const $=id=>document.getElementById(id),create=(tag,txt)=>{const el=document.createElement(tag);if(txt!==undefined)el.textContent=txt;return el;},p=new URLSearchParams(location.search);
const kinds=['all','labs','T','E','X'];let semester=p.get('sem')==='all'||/^[1-8]$/.test(p.get('sem')||'')?p.get('sem'):'5';
$('scheme').value=p.get('scheme')==='revised'?'revised':'legacy';$('kind').value=kinds.includes(p.get('type'))?p.get('type'):'all';$('query').value=(p.get('q')||'').slice(0,100);$('query').maxLength=100;
const link=(label,href)=>Object.assign(create('a',label),{href});
const buttons=['all',...Array.from({length:8},(_,i)=>String(i+1))].map(s=>{const b=create('button',s==='all'?'All semesters':'Sem '+s);b.type='button';b.onclick=()=>{semester=s;render();};$('semesters').append(b);return [s,b];});
function render(){
 const scheme=$('scheme').value,kind=$('kind').value,query=$('query').value,v=versions[scheme],params=new URLSearchParams({scheme,sem:semester,type:kind});
 if(query)params.set('q',query);history.replaceState(null,'','?'+params.toString());
 $('official').href=v.pdf;$('versionNote').textContent=scheme==='legacy'?'Use this edition if your university follows the PCI scheme introduced in 2016–17. Semester VIII has electives and project work but no separate core practical paper.':'PCI directed implementation of the revised NEP syllabus from 2026–27. SEC, AEC and VAC options are listed separately; not every option is compulsory.';
 buttons.forEach(([s,b])=>b.setAttribute('aria-pressed',String(semester===s)));
 const courses=matchCourses({scheme,semester,kind,query});$('matches').textContent=courses.length+' courses and options';$('resultsHeading').textContent=semester==='all'?'All semesters':'Semester '+semester;
 const container=$('results');container.replaceChildren();
 if(!courses.length){const node=create('p','No matches. Try All semesters or a different course filter.');node.className='empty';container.append(node);return;}
 let last=null;
 for(const c of courses){
  if(last!==c.semester&&semester==='all'){const h=create('h3','Semester '+c.semester);h.className='semester';container.append(h);last=c.semester;}
  const row=create('article');row.className='course';const code=create('div');code.append(create('code',c.code),create('small',labels[c.type]));
  const title=create('div');title.append(create('strong',c.title));if(topics[scheme][c.code])title.append(create('small',topics[scheme][c.code]));
  const refs=create('div');refs.className='refs';
  const isPractical=['P','O'].includes(c.type);
  refs.append(link((isPractical?'PCI practicals':c.type==='X'?'PCI requirements':'PCI reference')+' · p. '+c.page,v.pdf+'#page='+c.page));
  if(scheme==='legacy'&&['BP408P','BP507P','BP810ET'].includes(c.code)||scheme==='revised'&&['BP309P','BP410P','BP510P'].includes(c.code)){const note=create('small');note.append(link('Related simulator ↗','./pharmacology.html'));refs.append(note);}
  if(scheme==='legacy'&&['BP108P','BP705P'].includes(c.code)||scheme==='revised'&&['BP111P','BP609P','BP709P'].includes(c.code)){const note=create('small');note.append(link('Related colorimetry bench ↗','./wetlab.html'));refs.append(note);}
  row.append(code,title,refs);container.append(row);
 }
}
for(const id of ['scheme','kind','query'])$(id).addEventListener('input',render);render();
