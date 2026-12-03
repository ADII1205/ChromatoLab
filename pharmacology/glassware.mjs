export const specs=[
 ['water','Water beaker','beaker',150],['stock','Dye stock beaker','beaker',100],['blank','Blank tube','tube',12],['s25','Standard A','tube',12],['s50','Standard B','tube',12],['s75','Standard C','tube',12],['unknown','Unknown tube','tube',12],['cell','Cuvette','cell',4]
];
const targets={s25:25,s50:50,s75:75};const slope=.01,offset=.024;
const empty=(v=0,mass=0)=>({v,mass,mixed:true});
const okay=(message)=>({ok:true,message}), fail=(message)=>({ok:false,message});
export const concentration=(c)=>c.v?c.mass/c.v:0;
export function makeBench(kit=1){
 return {kit,glass:{water:empty(120),stock:empty(80,8000),blank:empty(),s25:empty(),s50:empty(),s75:empty(),unknown:empty(8,8*([42,58,34][kit-1]||42)),cell:empty()},tip:null,zero:null,readings:{},unknown:null,serial:0};
}
const limit=id=>specs.find(s=>s[0]===id)?.[3];
export function step(s,action,a,b){
 const g=s.glass;
 if(action==='draw'){
  const v=Number(b);
  if(!Object.hasOwn(g,a)||!Number.isFinite(v)||v<.5||v>5||!Number.isInteger(v*2))return fail('Select a source and a pipette volume from 0.5 to 5 mL.');
  if(s.tip)return fail('The pipette is already loaded. Dispense or clear it first.');
  if(g[a].v<v-1e-9)return fail('Not enough liquid in that vessel.');
  if(!g[a].mixed)return fail('Mix this tube before drawing from it.');
  const m=concentration(g[a])*v;g[a].v-=v;g[a].mass-=m;if(g[a].v<1e-8)Object.assign(g[a],empty());s.tip={source:a,v,mass:m};return okay('Pipette loaded with '+v+' mL.');
 }
 if(action==='dispense'){
  if(!s.tip)return fail('Draw liquid into the pipette first.');
  if(!Object.hasOwn(g,a)||['water','stock','unknown'].includes(a))return fail('Choose a preparation tube or the cuvette. Stock and unknown are source-only.');
  const c=g[a];if(a==='cell'&&c.dirty)return fail('Rinse the cuvette before loading another sample.');if(c.v+s.tip.v>limit(a)+1e-9)return fail('This transfer would overflow the vessel.');
  const was=c.v>0 && Math.abs(concentration(c)-concentration(s.tip))>1e-6;
  c.mixed=c.mixed&&!was;c.v+=s.tip.v;c.mass+=s.tip.mass;
  if(a==='cell'){c.source=c.source&&c.source!==s.tip.source?'multiple':s.tip.source;c.dirty=false;}
  const v=s.tip.v;s.tip=null;return okay('Dispensed '+v+' mL.');
 }
 if(action==='mix'){
  if(!['blank','s25','s50','s75'].includes(a)||!g[a].v)return fail('Choose a preparation tube with liquid to mix.');
  g[a].mixed=true;return okay('Tube mixed. Its sample is ready to transfer.');
 }
 if(action==='rinse'){
  if(a==='tip'){s.tip=null;return okay('Pipette cleared at the virtual rinse sink.');}
  if(!['blank','s25','s50','s75','cell'].includes(a))return fail('Choose a preparation tube or cuvette to empty and rinse.');
  g[a]=empty();return okay(a==='cell'?'Cuvette rinsed.':'Tube emptied and rinsed.');
 }
 if(action==='read'){
  const c=g.cell;if(c.v<2)return fail('Load at least 2 mL into the cuvette.');
  if(!c.mixed||c.source==='multiple')return fail('Rinse the cuvette and load a single, mixed sample.');
  if(c.dirty)return fail('This cuvette has already been read. Rinse and load the next sample.');
  const q=concentration(c), raw=offset+slope*q;
  if(c.source==='blank'){
   if(q>1e-6)return fail('The blank contains dye. Rinse and prepare a water-only blank.');
   s.zero=raw;s.readings={};s.unknown=null;
  }else if(s.zero===null){return fail('Zero the instrument with the water blank first.');}
  else if(Object.hasOwn(targets,c.source)){
   const expected=targets[c.source];if(Math.abs(q-expected)>1e-6)return fail('This standard is outside its assigned concentration. Check your stock and water volumes.');
   s.readings[c.source]={c:expected,a:raw-s.zero,serial:++s.serial};s.unknown=null;
  }else if(c.source==='unknown'){
   const fit=calibrate(s);if(!fit)return fail('Read all three standards before reading the unknown.');
   s.unknown={a:raw-s.zero,c:(raw-s.zero-fit.intercept)/fit.slope};
  }else return fail('Transfer from a labeled preparation tube, not directly from a stock beaker.');
  c.dirty=true;return okay(c.source==='blank'?'Blank accepted. Instrument zeroed.':'Absorbance recorded.');
 }
 return fail('Choose a bench action.');
}
export function calibrate(s){
 const p=Object.values(s.readings);if(p.length!==3)return null;
 const x=p.reduce((a,b)=>a+b.c,0)/p.length,y=p.reduce((a,b)=>a+b.a,0)/p.length;
 const denominator=p.reduce((a,b)=>a+(b.c-x)**2,0), m=p.reduce((a,b)=>a+(b.c-x)*(b.a-y),0)/denominator;
 if(!Number.isFinite(m)||m<=0)return null;return {slope:m,intercept:y-m*x};
}
export function resultsCsv(s){
 const rows=['sample,concentration_model_units,absorbance_AU',...Object.entries(s.readings).map(([id,v])=>id+','+v.c+','+v.a.toFixed(3))];
 if(s.unknown)rows.push('unknown,'+s.unknown.c.toFixed(2)+','+s.unknown.a.toFixed(3));return rows.join('\n')+'\n';
}
