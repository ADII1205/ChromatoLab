export const families=[
 [
  "Chromatography",
  "TLC retention factor",
  "How far did the spot travel relative to the solvent front?",
  "Spot distance",
  "Front distance",
  [
   1.2,
   2.1,
   3,
   4.1,
   5.2
  ],
  [
   6,
   7,
   8,
   9,
   10
  ],
  "ratio",
  "Rf",
  "Divide spot travel by solvent-front travel; measure both from the origin."
 ],
 [
  "Chromatography",
  "Paper chromatography",
  "Find the distance travelled by a dye spot.",
  "Retention factor",
  "Front distance (cm)",
  [
   0.22,
   0.35,
   0.48,
   0.57,
   0.71
  ],
  [
   6,
   7,
   8,
   9,
   10
  ],
  "mul",
  "cm",
  "Multiply Rf by the front distance."
 ],
 [
  "Chromatography",
  "Column efficiency",
  "Find the number of theoretical plates using the baseline-width convention.",
  "Retention time (min)",
  "Peak width (min)",
  [
   3.1,
   4.5,
   5.4,
   6.3,
   7.5
  ],
  [
   0.22,
   0.31,
   0.42,
   0.51,
   0.63
  ],
  "plates",
  "plates",
  "Use N = 16 × (retention time / baseline width)²."
 ],
 [
  "Chromatography",
  "Peak resolution",
  "Find resolution for peaks with the same baseline width.",
  "Peak separation (min)",
  "Each peak width (min)",
  [
   0.25,
   0.38,
   0.46,
   0.68,
   0.81
  ],
  [
   0.2,
   0.3,
   0.4,
   0.5,
   0.6
  ],
  "ratio",
  "Rs",
  "For equal widths, divide separation by one baseline width."
 ],
 [
  "Pharmaceutical analysis",
  "Acid-base equivalence",
  "Estimate unknown concentration for a 1:1 model. Titrant is fixed at 0.100 mol/L.",
  "Titrant used (mL)",
  "Sample aliquot (mL)",
  [
   8.3,
   10.1,
   12.2,
   14.6,
   16.5
  ],
  [
   10,
   15,
   20,
   25,
   30
  ],
  "eq",
  "mol/L",
  "Multiply 0.100 mol/L by the volume ratio."
 ],
 [
  "Pharmaceutical analysis",
  "UV-visible calibration",
  "Estimate concentration for a zero-intercept calibration.",
  "Absorbance",
  "Calibration slope",
  [
   0.12,
   0.22,
   0.36,
   0.49,
   0.65
  ],
  [
   0.015,
   0.024,
   0.035,
   0.046,
   0.057
  ],
  "ratio",
  "µg/mL",
  "For a zero intercept, concentration = absorbance / calibration slope."
 ],
 [
  "Pharmaceutical analysis",
  "Standard recovery",
  "Find the percent recovery for a blank-corrected spike.",
  "Recovered mass (mg)",
  "Added mass (mg)",
  [
   45,
   46.5,
   48,
   50,
   51.5
  ],
  [
   46,
   48,
   50,
   52,
   54
  ],
  "pct",
  "%",
  "Divide recovered mass by the added mass and multiply by 100."
 ],
 [
  "Pharmaceutical analysis",
  "Concentration by dilution",
  "Find the dilution factor (final volume over aliquot).",
  "Final volume (mL)",
  "Aliquot (mL)",
  [
   25,
   50,
   75,
   100,
   125
  ],
  [
   2,
   3,
   5,
   8,
   10
  ],
  "ratio",
  "×",
  "Divide final volume by the aliquot volume."
 ],
 [
  "Physical pharmaceutics",
  "Solubility reading",
  "Calculate dissolved solute per 100 mL of solution.",
  "Dissolved mass (g)",
  "Solution volume (mL)",
  [
   0.4,
   0.8,
   1.2,
   1.6,
   2
  ],
  [
   20,
   25,
   40,
   50,
   75
  ],
  "pct",
  "g/100 mL",
  "Divide the dissolved mass by volume, then multiply by 100."
 ],
 [
  "Physical pharmaceutics",
  "Partition coefficient",
  "Find the apparent organic-to-aqueous distribution ratio.",
  "Organic phase (mg/L)",
  "Aqueous phase (mg/L)",
  [
   9,
   13,
   17,
   21,
   27
  ],
  [
   4,
   5,
   6,
   7,
   8
  ],
  "ratio",
  "D",
  "Divide organic-phase concentration by aqueous-phase concentration."
 ],
 [
  "Physical pharmaceutics",
  "Sedimentation volume",
  "Find F from the observed sediment and original suspension volume.",
  "Sediment volume (mL)",
  "Original volume (mL)",
  [
   6,
   10,
   14,
   18,
   22
  ],
  [
   30,
   35,
   40,
   45,
   50
  ],
  "ratio",
  "F",
  "Divide final sediment volume by original suspension volume."
 ],
 [
  "Physical pharmaceutics",
  "Bulk powder density",
  "Calculate untapped bulk density from volume and mass.",
  "Powder mass (g)",
  "Untapped volume (mL)",
  [
   13,
   17,
   21,
   25,
   29
  ],
  [
   34,
   40,
   46,
   52,
   60
  ],
  "ratio",
  "g/mL",
  "Divide powder mass by its untapped bulk volume."
 ],
 [
  "Pharmaceutics",
  "Prescription-strength conversion",
  "Express a mock concentration in percent mass per volume.",
  "Solute (g)",
  "Final volume (mL)",
  [
   0.25,
   0.5,
   0.75,
   1,
   1.25
  ],
  [
   30,
   45,
   60,
   75,
   100
  ],
  "pct",
  "% w/v",
  "Divide grams by final mL and multiply by 100. This is a calculation exercise, not dispensing."
 ],
 [
  "Pharmaceutics",
  "Cream yield",
  "Find percent mass recovered from a mock formulation record.",
  "Final mass (g)",
  "Nominal batch (g)",
  [
   24.4,
   25.2,
   26.1,
   27.4,
   28.3
  ],
  [
   29,
   30,
   31,
   32,
   34
  ],
  "pct",
  "%",
  "Divide final mass by nominal batch mass and multiply by 100."
 ],
 [
  "Pharmaceutics",
  "Buffer pH estimate",
  "Use the Henderson–Hasselbalch model with a fixed pKa of 4.76.",
  "Base concentration (mM)",
  "Acid concentration (mM)",
  [
   7,
   12,
   18,
   24,
   30
  ],
  [
   6,
   10,
   14,
   19,
   25
  ],
  "ph",
  "pH",
  "Use pH = 4.76 + log₁₀(base/acid). A classroom idealization."
 ],
 [
  "Pharmaceutics",
  "Emulsion phase fraction",
  "Find volume fraction as a percentage.",
  "Internal phase (mL)",
  "Total emulsion (mL)",
  [
   8,
   11,
   14,
   17,
   20
  ],
  [
   30,
   40,
   50,
   60,
   70
  ],
  "pct",
  "% v/v",
  "Divide internal-phase volume by total emulsion volume and multiply by 100."
 ],
 [
  "Industrial pharmacy",
  "Tablet friability",
  "Use the synthetic before-and-after mass data to find percentage loss.",
  "Initial mass (g)",
  "Final mass (g)",
  [
   6.53,
   6.54,
   6.55,
   6.56,
   6.57
  ],
  [
   6.47,
   6.48,
   6.49,
   6.5,
   6.51
  ],
  "loss",
  "%",
  "Subtract final mass from initial mass, then express it as a percentage of initial mass."
 ],
 [
  "Industrial pharmacy",
  "Tablet mass variation",
  "Calculate signed deviation from the batch mean.",
  "Tablet mass (mg)",
  "Batch mean (mg)",
  [
   482,
   491,
   500,
   509,
   518
  ],
  [
   485,
   495,
   505,
   515,
   525
  ],
  "dev",
  "%",
  "Use 100 × (tablet mass − batch mean) / batch mean."
 ],
 [
  "Industrial pharmacy",
  "Dissolution reading",
  "Find percent released from a mock in-vitro data point.",
  "Released mass (mg)",
  "Label mass (mg)",
  [
   38,
   53,
   68,
   83,
   98
  ],
  [
   100,
   110,
   120,
   130,
   140
  ],
  "pct",
  "%",
  "Divide released mass by label mass and multiply by 100."
 ],
 [
  "Industrial pharmacy",
  "Granule flow",
  "Calculate mass flow rate from modelled discharge measurements.",
  "Sample mass (g)",
  "Elapsed time (s)",
  [
   18,
   24,
   31,
   39,
   50
  ],
  [
   3,
   4,
   5,
   6,
   8
  ],
  "ratio",
  "g/s",
  "Divide discharged mass by elapsed time."
 ],
 [
  "Pharmaceutical engineering",
  "Drying and loss on drying",
  "Calculate loss on drying as a percentage of initial mass.",
  "Wet mass (g)",
  "Dry mass (g)",
  [
   11,
   12,
   13,
   14,
   15
  ],
  [
   8.5,
   9,
   9.5,
   10,
   10.5
  ],
  "loss",
  "%",
  "Divide the mass lost by the original wet mass and multiply by 100."
 ],
 [
  "Pharmaceutical engineering",
  "Sieve retention",
  "Calculate percent of a powder sample retained.",
  "Mass retained (g)",
  "Total sample (g)",
  [
   9,
   13,
   17,
   21,
   26
  ],
  [
   42,
   47,
   52,
   57,
   62
  ],
  "pct",
  "%",
  "Divide retained mass by total sample mass and multiply by 100."
 ],
 [
  "Pharmaceutical engineering",
  "Heat-transfer comparison",
  "Use a mock lumped heat model to estimate transferred energy.",
  "Heat capacity (kJ/K)",
  "Temperature change (K)",
  [
   0.31,
   0.44,
   0.59,
   0.73,
   0.91
  ],
  [
   8,
   11,
   14,
   17,
   20
  ],
  "mul",
  "kJ",
  "Multiply the heat capacity by the temperature change."
 ],
 [
  "Pharmaceutical engineering",
  "Flow and Reynolds number",
  "In a mock flow dataset, multiply speed by the supplied geometry/fluid factor.",
  "Speed (m/s)",
  "Factor (s/m)",
  [
   0.12,
   0.23,
   0.36,
   0.45,
   0.57
  ],
  [
   700,
   1100,
   1500,
   1900,
   2300
  ],
  "mul",
  "Re",
  "Re is dimensionless; the factor combines density, diameter and viscosity."
 ],
 [
  "Pharmacognosy",
  "Total ash",
  "Find ash content in an archived classroom dataset, without an ashing procedure.",
  "Residue (g)",
  "Air-dried sample (g)",
  [
   0.11,
   0.16,
   0.2,
   0.25,
   0.29
  ],
  [
   2,
   2.5,
   3,
   3.5,
   4
  ],
  "pct",
  "%",
  "Divide ash residue by the original air-dried sample mass and multiply by 100."
 ],
 [
  "Pharmacognosy",
  "Extractive value",
  "Calculate extractable solids as percentage of represented dry material.",
  "Solids (g)",
  "Dry material (g)",
  [
   0.13,
   0.21,
   0.29,
   0.37,
   0.45
  ],
  [
   1,
   1.4,
   1.8,
   2.2,
   2.6
  ],
  "pct",
  "%",
  "Use 100 × solids mass / represented dry material mass."
 ],
 [
  "Pharmacognosy",
  "Stomatal index",
  "Calculate stomatal index from a synthetic microscopy field.",
  "Stomata counted",
  "Other epidermal cells",
  [
   8,
   11,
   14,
   17,
   20
  ],
  [
   23,
   26,
   29,
   32,
   35
  ],
  "fraction",
  "%",
  "Divide stomata by the total counted cells including stomata, then multiply by 100."
 ],
 [
  "Pharmacognosy",
  "Moisture content",
  "Calculate moisture on a wet-mass basis from archive readings.",
  "Starting mass (g)",
  "Dried mass (g)",
  [
   5.6,
   5.8,
   6,
   6.2,
   6.4
  ],
  [
   4.4,
   4.6,
   4.8,
   5,
   5.2
  ],
  "loss",
  "%",
  "Divide mass lost by starting mass and multiply by 100."
 ],
 [
  "Pharmaceutical chemistry",
  "Percent yield",
  "Use abstract product masses to find percent yield. No reaction is specified.",
  "Recovered product (g)",
  "Theoretical yield (g)",
  [
   0.7,
   1.1,
   1.5,
   1.9,
   2.3
  ],
  [
   2.5,
   2.9,
   3.3,
   3.7,
   4.1
  ],
  "pct",
  "%",
  "Divide recovered product mass by theoretical yield and multiply by 100."
 ],
 [
  "Pharmaceutical chemistry",
  "Formula-mass interpretation",
  "Calculate mass for an abstract reference substance in a practice dataset.",
  "Amount (mol)",
  "Molar mass (g/mol)",
  [
   0.02,
   0.035,
   0.05,
   0.075,
   0.1
  ],
  [
   58,
   80,
   98,
   120,
   150
  ],
  "mul",
  "g",
  "Multiply substance amount by molar mass."
 ],
 [
  "Pharmaceutical chemistry",
  "Purity by assay",
  "Estimate sample purity from the corrected mass signal.",
  "Reference-equivalent mass (mg)",
  "Test portion (mg)",
  [
   83,
   87,
   91,
   95,
   99
  ],
  [
   100,
   104,
   108,
   112,
   116
  ],
  "pct",
  "%",
  "Divide the corrected equivalent mass by the test portion, then multiply by 100."
 ],
 [
  "Pharmaceutical chemistry",
  "Polarimetry interpretation",
  "Estimate an enantiomeric excess magnitude in an ideal linear dataset.",
  "Observed rotation (°)",
  "Pure-reference magnitude (°)",
  [
   1.2,
   2.5,
   3.8,
   5.1,
   6.4
  ],
  [
   7,
   8,
   9,
   10,
   11
  ],
  "pct",
  "%",
  "Divide magnitudes and multiply by 100; this does not establish stereochemical identity."
 ],
 [
  "Biochemistry",
  "Calibration-based protein estimate",
  "Convert a blank-corrected absorbance to a synthetic concentration.",
  "Corrected absorbance",
  "Calibration slope",
  [
   0.11,
   0.19,
   0.28,
   0.39,
   0.52
  ],
  [
   0.3,
   0.4,
   0.5,
   0.6,
   0.75
  ],
  "ratio",
  "mg/mL",
  "Use absorbance divided by slope within the assumed linear range."
 ],
 [
  "Biochemistry",
  "Enzyme-rate data reading",
  "Calculate mean signal change per minute from archival model data.",
  "Signal change (AU)",
  "Time interval (min)",
  [
   0.043,
   0.062,
   0.081,
   0.1,
   0.12
  ],
  [
   1,
   2,
   3,
   4,
   5
  ],
  "ratio",
  "AU/min",
  "Divide the observed signal change by the time interval."
 ],
 [
  "Biochemistry",
  "Mock glucose calibration",
  "Calculate a training sample concentration from a test-to-standard ratio. Standard: 100 mg/dL.",
  "Sample absorbance",
  "Standard absorbance",
  [
   0.2,
   0.26,
   0.32,
   0.38,
   0.44
  ],
  [
   0.3,
   0.35,
   0.4,
   0.45,
   0.5
  ],
  "pct",
  "mg/dL",
  "Multiply the sample-to-standard ratio by 100 mg/dL. Not a patient result."
 ],
 [
  "Biochemistry",
  "Serial dilution interpretation",
  "Find concentration after the stated total dilution factor.",
  "Stock (mg/mL)",
  "Total dilution factor",
  [
   8,
   12,
   16,
   20,
   24
  ],
  [
   2,
   4,
   8,
   16,
   32
  ],
  "ratio",
  "mg/mL",
  "Divide stock concentration by the total dilution factor."
 ],
 [
  "Quality control",
  "Acceptance band arithmetic",
  "Calculate signed percent deviation for a mock QC measurement.",
  "Measured value (mg)",
  "Target (mg)",
  [
   91,
   95,
   99,
   103,
   107
  ],
  [
   94,
   97,
   100,
   103,
   106
  ],
  "dev",
  "%",
  "Subtract target, divide by target, and multiply by 100. Limits depend on the applicable specification."
 ],
 [
  "Quality control",
  "Relative standard deviation",
  "Use synthetic summary statistics to find %RSD.",
  "Standard deviation",
  "Mean",
  [
   0.11,
   0.17,
   0.23,
   0.29,
   0.35
  ],
  [
   7,
   9,
   11,
   13,
   15
  ],
  "pct",
  "%",
  "Divide standard deviation by mean and multiply by 100."
 ],
 [
  "Quality control",
  "Control chart upper line",
  "Calculate a classroom upper line using mean plus three standard deviations.",
  "Process mean",
  "Standard deviation",
  [
   21,
   24,
   27,
   30,
   33
  ],
  [
   0.21,
   0.36,
   0.51,
   0.66,
   0.81
  ],
  "ucl",
  "units",
  "Use the stated teaching convention: mean + 3 × standard deviation."
 ],
 [
  "Quality control",
  "Blank correction",
  "Find net signal after subtracting a measured blank.",
  "Raw signal (AU)",
  "Blank signal (AU)",
  [
   0.21,
   0.29,
   0.37,
   0.45,
   0.53
  ],
  [
   0.02,
   0.04,
   0.06,
   0.08,
   0.1
  ],
  "sub",
  "AU",
  "Subtract the blank signal from the raw signal."
 ]
];
export const materials=[
 [
  "Water",
  "H₂O",
  "liquid",
  "Water is the reference material for the simplified phase-change model."
 ],
 [
  "Sodium chloride",
  "NaCl",
  "soluble",
  "A virtual electrolyte example."
 ],
 [
  "Potassium chloride",
  "KCl",
  "soluble",
  "Another virtual electrolyte for comparing mixing behavior."
 ],
 [
  "Sodium bicarbonate",
  "NaHCO₃",
  "soluble",
  "A reference salt in the library. No acid reaction is modelled."
 ],
 [
  "Citric acid",
  "C₆H₈O₇",
  "soluble",
  "Reference for an organic acid; no pH or reaction prediction."
 ],
 [
  "Tartaric acid",
  "C₄H₆O₆",
  "soluble",
  "A second organic acid reference."
 ],
 [
  "Sodium citrate",
  "Na₃C₆H₅O₇",
  "soluble",
  "A salt reference used in buffer discussions."
 ],
 [
  "Sucrose",
  "C₁₂H₂₂O₁₁",
  "soluble",
  "Compare a virtual carbohydrate with an insoluble powder."
 ],
 [
  "Glucose",
  "C₆H₁₂O₆",
  "soluble",
  "A monosaccharide reference."
 ],
 [
  "Lactose",
  "C₁₂H₂₂O₁₁",
  "soluble",
  "A common excipient example; no quantitative solubility estimate."
 ],
 [
  "Mannitol",
  "C₆H₁₄O₆",
  "soluble",
  "A model pharmaceutical excipient."
 ],
 [
  "Glycerol",
  "C₃H₈O₃",
  "miscible",
  "Qualitative mixing reference, not a viscosity estimate."
 ],
 [
  "Calcium carbonate",
  "CaCO₃",
  "dispersed",
  "The virtual particles disperse rather than dissolve in the model."
 ],
 [
  "Microcrystalline cellulose",
  "Polymer",
  "dispersed",
  "A common solid excipient, modeled as a dispersion."
 ],
 [
  "Starch",
  "Polymer",
  "dispersed",
  "The sandbox does not model starch gelatinization."
 ],
 [
  "Magnesium stearate",
  "C₃₆H₇₀MgO₄",
  "dispersed",
  "A lubricant reference. The model treats it as undissolved."
 ],
 [
  "Titanium dioxide",
  "TiO₂",
  "dispersed",
  "An opaque model powder, represented as a dispersion."
 ],
 [
  "Xanthan gum",
  "Polymer",
  "dispersed",
  "A model polymer. Actual hydration and rheology are not predicted."
 ],
 [
  "Vegetable oil",
  "Mixture",
  "layered",
  "Shows qualitative separation from water."
 ],
 [
  "Food dye",
  "Mixture",
  "color",
  "Makes virtual spreading visible; no formulation is implied."
 ]
];
export const categories=[...new Set(families.map(f=>f[0]))];
const fn={ratio:(a,b)=>a/b,mul:(a,b)=>a*b,plates:(a,b)=>16*(a/b)**2,eq:(a,b)=>.1*a/b,pct:(a,b)=>100*a/b,ph:(a,b)=>4.76+Math.log10(a/b),loss:(a,b)=>100*(a-b)/a,dev:(a,b)=>100*(a-b)/b,fraction:(a,b)=>100*a/(a+b),ucl:(a,b)=>a+3*b,sub:(a,b)=>a-b};
export const cases=families.flatMap((f,i)=>f[5].flatMap((a,j)=>f[6].map((b,k)=>({id:'CL-'+String(i*25+j*5+k+1).padStart(4,'0'),subject:f[0],title:f[1],prompt:f[2],aLabel:f[3],bLabel:f[4],a,b,unit:f[8],why:f[9],answer:Number(fn[f[7]](a,b).toPrecision(4)),variant:j*5+k+1}))));
export function findCases(query,subject){const tokens=query.toLowerCase().trim().split(/\s+/).filter(Boolean);return cases.filter(c=>(!subject||c.subject===subject)&&tokens.every(t=>(c.id+' '+c.title+' '+c.subject+' '+c.prompt).toLowerCase().includes(t)));}
export function checkAnswer(value,target){if(typeof value!=='string'||!value.trim()||!Number.isFinite(Number(value)))return null;return Math.abs(Number(value)-target)<=Math.max(Math.abs(target)*.006,1e-6);}
export function bench(s){
 if(!Number.isInteger(s.material)||!materials[s.material]||!Number.isFinite(s.temp)||s.temp < -20||s.temp>110||!Number.isFinite(s.stir)||s.stir<0||s.stir>100)throw RangeError('Invalid bench settings');
 const [name,formula,kind,note]=materials[s.material];
 const phase=s.material===0?(s.temp<0?'Ice':s.temp===0?'Ice / liquid boundary':s.temp>100?'Steam':s.temp===100?'Liquid / steam boundary':'Liquid water'):'Water-based mixture';
 const canMix=s.material!==0&&s.temp>0&&s.temp<100;
 return {name,formula,kind,note,phase,canMix,effectiveStir:canMix||s.material===0&&s.temp>0&&s.temp<100?s.stir:0,observation:canMix?({soluble:'Solute disperses into the liquid in this qualitative view.',dispersed:'Particles remain visible. Stirring redistributes rather than dissolves them.',layered:'Droplets spread while stirring; phases may separate when agitation stops.',miscible:'The liquid phases mix in this qualitative view.',color:'The dye spreads through the carrier.'})[kind]:s.material===0?'This uses nominal phase boundaries for pure water at one atmosphere.':'The sandbox pauses mixing outside the displayed liquid range; mixture phase limits are not predicted.'};
}
export const pci='https://www.pci.gov.in/en/course-wise-regulations/';
