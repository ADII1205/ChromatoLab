export const PLATE_MM=80, ORIGIN_MM=10;
export const samples={
  ink:{name:'Studio ink',spots:[{name:'Amber',color:'#f1a344',retention:.18,width:2.5},{name:'Magenta',color:'#e95383',retention:.48,width:2.9},{name:'Indigo',color:'#7877e7',retention:.74,width:2.7}]},
  pigment:{name:'Leaf pigment model',spots:[{name:'Gold',color:'#edb93d',retention:.12,width:2.6},{name:'Moss',color:'#83b447',retention:.40,width:3.3},{name:'Forest',color:'#2b8f77',retention:.60,width:3.0}]},
  challenge:{name:'Close-running pair',spots:[{name:'Coral',color:'#ec7380',retention:.45,width:3},{name:'Violet',color:'#a674e5',retention:.49,width:3},{name:'Sky',color:'#52bcee',retention:.78,width:2.4}]},
};
export const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
export function calculateRf(origin,spot,front){
  if(![origin,spot,front].every(Number.isFinite)||front<=origin||spot<origin||spot>front) return null;
  return (spot-origin)/(front-origin);
}
// Illustrative rounding interval for the spot cursor only, with fixed origin and front.
export function rfReadingInterval(origin,spot,front,step=0.1){
  if(calculateRf(origin,spot,front)===null||!Number.isFinite(step)||step<=0) return null;
  const half=step/2;
  return {low:calculateRf(origin,Math.max(origin,spot-half),front),high:calculateRf(origin,Math.min(front,spot+half),front)};
}
export function simulate(input={}){
  const {sample='ink',strength=42,progress=100,load=1}=input&&typeof input==='object'?input:{};
  const preset=typeof sample==='string'&&Object.hasOwn(samples,sample)?samples[sample]:samples.ink;
  const numeric=(value,fallback)=>typeof value==='number'&&Number.isFinite(value)?value:typeof value==='string'&&value.trim()!==''&&Number.isFinite(Number(value))?Number(value):fallback;
  const s=clamp(numeric(strength,42),0,100)/100,p=clamp(numeric(progress,100),0,100)/100,l=clamp(numeric(load,1),1,3);
  const front=ORIGIN_MM+62*Math.sqrt(p);
  const spots=preset.spots.map(a=>{
    const rf=clamp(1/(1+Math.exp(-(2.2+4.5*s-6.25*a.retention))),.02,.98);
    const center=ORIGIN_MM+(front-ORIGIN_MM)*rf;
    const width=a.width*Math.sqrt(p)+.65*l;
    return {...a,rf,center,width};
  }).sort((a,b)=>a.center-b.center);
  const pairs=spots.slice(1).map((spot,i)=>({first:spots[i].name,second:spot.name,resolution:2*(spot.center-spots[i].center)/(spot.width+spots[i].width)}));
  return {origin:ORIGIN_MM,front,spots,pairs};
}
export function reportCsv(rows){
  const escape=v=>'"'+String(v??'').replaceAll('"','""')+'"';
  return ['sample,strength_pct,origin_mm,front_mm,spot_mm,rf',...rows.map(r=>[r.sample,r.strength,r.origin.toFixed(1),r.front.toFixed(1),r.spot.toFixed(1),r.rf.toFixed(3)].map(escape).join(','))].join('\n')+'\n';
}

