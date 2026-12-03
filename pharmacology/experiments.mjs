import {catalog,simulations,pdf,find} from './experiment-data.mjs';
const $=id=>document.getElementById(id),el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
const qs=new URLSearchParams(location.search);const allowed=new Set(catalog.map(([,id])=>id));let subject=allowed.has(qs.get('subject'))?qs.get('subject'):'all';
$('topic').value=(qs.get('q')||'').slice(0,100);$('topic').maxLength=100;
const choose=[['All subjects','all'],...catalog.map(([name,id])=>[name,id])].map(([label,id])=>{const b=el('button',label);b.type='button';b.onclick=()=>{subject=id;$('topic').value='';render();};$('subjects').append(b);return [b,id];});
const anchor=(href,title)=>Object.assign(el('a',title),{href});
function render(){
 const search=$('topic').value,matches=find(subject,search),p=new URLSearchParams();if(subject!=='all')p.set('subject',subject);if(search)p.set('q',search);history.replaceState(null,'',location.pathname+(p.size?'?'+p:''));
 choose.forEach(([b,id])=>b.setAttribute('aria-pressed',String(id===subject)));
 $('resultsTitle').textContent=subject==='all'?'All subjects':catalog.find(([,id])=>id===subject)[0];
 const count=matches.reduce((sum,[,,sections])=>sum+sections.reduce((k,[,,,topics])=>k+topics.length,0),0);
 $('count').textContent=count+' topics · '+matches.length+' subjects';$('entries').replaceChildren();
 if(!count){const line=el('p','No matching topics. Try an abbreviation like PP or a course code.');line.className='empty';$('entries').append(line);return;}
 for(const [name,id,groups] of matches){const block=el('article');block.className='subject-block';block.append(el('h3',name));
 for(const [sem,code,page,topics] of groups){const c=el('section');c.className='course-block';const h=el('h4','SEM '+sem+' · '+code+' ');h.append(anchor(pdf+'#page='+page,'PCI practical section ↗'));const list=el('ul');
 for(const [label,i] of topics){const item=el('li');item.append(el('span',label));const sim=simulations[code]?.[i];if(sim){const a=anchor(sim[0],sim[1]+' ↗');a.className='launch';item.append(a);}list.append(item);}
 c.append(h,list);block.append(c);} $('entries').append(block);}
}
$('topic').oninput=render;render();
