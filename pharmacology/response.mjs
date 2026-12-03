export const protocols={
  graded:{name:'Graded concentration response',prep:'Virtual smooth-muscle strip',series:['A'],objective:'Estimate the concentration producing half the observed response range.'},
  competitive:{name:'Competitive antagonism',prep:'Virtual smooth-muscle strip',series:['A','B'],objective:'Compare the shift in apparent potency with a similar maximum response.'},
  partial:{name:'Full vs. partial agonist',prep:'Virtual receptor preparation',series:['A','B'],objective:'Compare observed maxima and relative potency on the same response scale.'}
};
export const ladder=[.1,.3,1,3,10,30,100,300,1000,3000];
export function condition(protocol,series){
 if(!Object.hasOwn(protocols,protocol)||!protocols[protocol].series.includes(series))throw new RangeError('Unknown condition');
 if(series==='A')return {title:'Reference agonist',ec50:10,max:100};
 return protocol==='competitive'?{title:'With competitive antagonist',ec50:38,max:100}:{title:'Partial agonist',ec50:15,max:57};
}
export function effect(protocol,series,c){
 if(!Number.isFinite(c)||c<=0||c>3000)throw new RangeError('Out of model range');
 const {ec50,max}=condition(protocol,series);return max/(1+Math.pow(ec50/c,1.14));
}
export function trace(protocol,series,c){
 const peak=effect(protocol,series,c);
 return Array.from({length:101},(_,i)=>{
 const t=i/5, factor=t<2?0:t<=12?(1-Math.exp(-(t-2)/1.7))/(1-Math.exp(-10/1.7)):Math.exp(-(t-12)/2.2);
 return [t,peak*factor];
 });
}
export function stats(rows,series){
 const points=rows.filter(r=>r.series===series).sort((a,b)=>a.c-b.c);
 const n=points.length;if(!n)return {n,peak:null,target:null,estimate:null};
 const peak=Math.max(...points.map(p=>p.response)),target=(Math.min(...points.map(p=>p.response))+peak)/2;
 if(n<6 || points.at(-1).c/points[0].c<100 || peak<5 || points[0].response>peak*.18 || points.at(-2).response<peak*.83)return {n,peak,target,estimate:null};
 for(let i=1;i<n;i++){
 const a=points[i-1],b=points[i];
 if(a.response<=target&&b.response>=target&&b.response>a.response){
   const k=(target-a.response)/(b.response-a.response);
   return {n,peak,target,estimate:10**(Math.log10(a.c)+k*(Math.log10(b.c)-Math.log10(a.c)))};
 }}
 return {n,peak,target,estimate:null};
}
export function toCsv(protocol,rows){
 if(!Object.hasOwn(protocols,protocol)||!Array.isArray(rows))throw new TypeError('Invalid run');
 return ['run_model,condition,concentration_virtual_nM,peak_percent_reference',...rows.map(r=>{
  if(!ladder.includes(r.c)||!Number.isFinite(r.response))throw new RangeError('Invalid measurement');
  return [protocol,condition(protocol,r.series).title,r.c,r.response.toFixed(3)].join(',');
 })].join('\n')+'\n';
}