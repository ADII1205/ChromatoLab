export const exercises={
 titration:{subject:'Pharmaceutical Analysis',title:'Acid–base titration',tag:'BP108P / ANALYSIS',task:'Use a burette to find the endpoint of a synthetic 1:1 titration, then calculate the unknown concentration.',note:'All concentrations and volumes are simulator values. The color transition is an instructional cue, not a validated indicator model.'},
 sieve:{subject:'Physical Pharmaceutics',title:'Sieve analysis',tag:'BP407P / PARTICLE SIZE',task:'Load a powder onto a stack, shake it, weigh each fraction, and calculate the mass retained.',note:'Particle sizes and measured masses are synthetic. No operating instructions for a real shaker are implied.'},
 friability:{subject:'Industrial Pharmacy',title:'Tablet friability',tag:'BP506P / TABLET TESTING',task:'Weigh a mock tablet batch, tumble it in a virtual drum, then calculate the percentage of mass lost.',note:'Synthetic data for practice. This is not a compendial test protocol or an acceptance decision.'}
};
const kits=[
 {endpoint:13.4,fractions:[8.2,17.4,14.1,9.5],before:6.54,after:6.48},
 {endpoint:18.2,fractions:[6.1,14.5,20.8,8.1],before:6.62,after:6.49},
 {endpoint:9.7,fractions:[11.5,13.9,16.2,7.6],before:6.57,after:6.55}
];
export const sieveNames=['Coarse screen','Middle screen','Fine screen','Collection pan'];
export function make(type,kit=0){if(!Object.hasOwn(exercises,type))throw new RangeError('Unknown practical');
 return {type,kit:kit%3,stage:0,decigrams:0,logs:[],readings:{},result:null};}
export function modelKit(s){return kits[s.kit];}
export function visual(s){if(s.type!=='titration')return '';const d=s.decigrams/10-modelKit(s).endpoint;if(d>.101)return 'overshot';if(d>=-.101)return 'endpoint';if(d>=-.6)return 'near';return 'clear';}
const fail=message=>({ok:false,message}), okay=(s,message)=>{s.logs.push(message);return {ok:true,message};};
export function perform(s,action,arg){
 const k=modelKit(s);
 if(s.result!==null)return fail('This run is complete. Start another sample to repeat.');
 if(s.type==='titration'){
   if(action==='burette'&&s.stage===0){s.stage=1;return okay(s,'Burette charged with 0.100 mol/L model titrant.');}
   if(action==='flask'&&s.stage===1){s.stage=2;return okay(s,'Flask placed: 20.0 mL model sample with indicator.');}
   if(action==='add'&&s.stage===2){if(![1,5,10].includes(arg))return fail('Select a valid delivery increment.');if(s.decigrams+arg>250)return fail('The virtual burette is empty. Reset the run.');s.decigrams+=arg;return okay(s,'Delivered '+(s.decigrams/10).toFixed(1)+' mL total.');}
   if(action==='record'&&s.stage===2){const looks=visual(s);if(looks==='overshot')return fail('Endpoint overshot. Reset and approach it with smaller additions.');if(looks!=='endpoint')return fail('Endpoint not reached. Continue until the faint pink remains.');s.result={key:'Calculated concentration',value:.1*(s.decigrams/10)/20,unit:'mol/L'};s.stage=3;return okay(s,'Recorded endpoint at '+(s.decigrams/10).toFixed(1)+' mL.');}
 }else if(s.type==='sieve'){
   if(action==='load'&&s.stage===0){s.stage=1;return okay(s,'Loaded a 50.00 g model sample onto the sieve stack.');}
   if(action==='run'&&s.stage===1){s.stage=2;return okay(s,'Shaking the sieve stack…');}
   if(action==='finish'&&s.stage===2){s.stage=3;return okay(s,'Shaker stopped. Weigh each fraction separately.');}
   if(action==='weigh'&&s.stage===3&&Number.isInteger(arg)&&arg>=0&&arg<4&&!Object.hasOwn(s.readings,arg)){s.readings[arg]=k.fractions[arg];return okay(s,sieveNames[arg]+': '+k.fractions[arg].toFixed(2)+' g.');}
   if(action==='record'&&s.stage===3){const v=Object.values(s.readings);if(v.length!==4)return fail('Weigh all four fractions before calculating recovery.');s.result={key:'Mass recovery',value:v.reduce((a,b)=>a+b,0)/50*100,unit:'%'};s.stage=4;return okay(s,'Fraction percentages and total recovery calculated.');}
 }else if(s.type==='friability'){
   if(action==='weighBefore'&&s.stage===0){s.stage=1;s.readings.before=k.before;return okay(s,'Starting mass: '+k.before.toFixed(2)+' g.');}
   if(action==='load'&&s.stage===1){s.stage=2;return okay(s,'Tablet batch transferred to the drum.');}
   if(action==='run'&&s.stage===2){s.stage=3;return okay(s,'Drum rotating…');}
   if(action==='finish'&&s.stage===3){s.stage=4;return okay(s,'Drum stopped. Remove the virtual surface dust before weighing.');}
   if(action==='dedust'&&s.stage===4){s.stage=5;return okay(s,'Tablets dedusted. The batch is ready to weigh.');}
   if(action==='weighAfter'&&s.stage===5){s.stage=6;s.readings.after=k.after;return okay(s,'Final mass: '+k.after.toFixed(2)+' g.');}
   if(action==='record'&&s.stage===6){s.stage=7;s.result={key:'Mass lost',value:100*(k.before-k.after)/k.before,unit:'%'};return okay(s,'Friability calculated from the recorded masses.');}
 }
 return fail('This action is not available at the current stage.');
}
export function records(s){
 if(s.type==='titration')return [['Sample volume',s.stage>=2?'20.0 mL':'—'],['Titrant strength',s.stage>=1?'0.100 mol/L':'—'],['Burette delivery',(s.decigrams/10).toFixed(1)+' mL']];
 if(s.type==='friability')return [['Starting mass',s.readings.before===undefined?'—':s.readings.before.toFixed(2)+' g'],['Final mass',s.readings.after===undefined?'—':s.readings.after.toFixed(2)+' g']];
 return sieveNames.map((n,i)=>[n,s.readings[i]===undefined?'—':s.readings[i].toFixed(2)+' g'+(s.result?' ('+(s.readings[i]*2).toFixed(1)+'% of input)':'')]);
}
export function resultCsv(s){if(!s.result)return null;return ['measurement,reading',...records(s).map(r=>r.join(',')),s.result.key+','+s.result.value.toFixed(4)+' '+s.result.unit].join('\n')+'\n';}
