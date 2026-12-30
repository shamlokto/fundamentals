/*META
{"title":"Central Carbon Metabolism","eyebrow":"Metabolism and bioenergetics · an animated primer","h1":"Sugar to precursors, energy and reducing power: routes, trade-offs and the pyruvate node","parts":["Breaking sugar down","The TCA cycle","Overflow and regulation"],"foot":"Research-grade primer (Pass 2: primary literature). Yields are per glucose and idealised; real cells divert intermediates to biosynthesis. Enzyme names and regulation are those of E. coli K-12 unless another organism is named; the pyruvate-node plate is Streptococcus pneumoniae D39. Dates are years of publication.","description":"EMP, Entner–Doudoroff and pentose phosphate routes and their protein-cost trade-off, the twelve precursors, the TCA cycle and its variants, anaplerosis and the glyoxylate shunt, the acetate line of overflow metabolism, the SpxB–LctO hydrogen peroxide node of Streptococcus pneumoniae, and catabolite repression through the PTS, cAMP–CRP and CcpA."}
META*/
/* Species and gene names are set in italics after layout. Names keep a no-break space (E.\u00a0coli) so wrap() never splits them. */
const EC='E.\u00a0coli', BS='B.\u00a0subtilis', SPN='S.\u00a0pneumoniae', MTB='M.\u00a0tuberculosis', HI='H.\u00a0influenzae';
const ITAL=s=>s.replace(/(E\.\u00a0coli|B\.\u00a0subtilis|S\.\u00a0pneumoniae|M\.\u00a0tuberculosis|H\.\u00a0influenzae|Pseudomonas\u00a0saccharophila|Zymomonas\u00a0mobilis|Pseudomonas|Zymomonas|Lactococcus|Bacillus|Chlorobium|Aquifex|Desulfurella|\u0394?\b(?:spxB|spxR|lctO|ccpA|zwf|gnd)\b|\bcre\b)/g,'<tspan font-style="italic">$1</tspan>');
const it=f=>n=>{const o=f(n);return {vb:o.vb,s:ITAL(o.s)};};
/* shift the badge numbers of a second bullets() block so numbering continues */
const renum=(s,k)=>s.replace(/(r="8.5" fill="#2F5276"\/><text[^>]*>)(\d+)(<\/text>)/g,(m,a,d,z)=>a+(+d+k)+z);
const PATHS=[
 {k:'EMP (glycolysis)',atp:2,nadh:2,nadph:0,rows:[['Steps','glucose → fructose-1,6-bisphosphate → 2 triose phosphates → 2 pyruvate, in ten enzymes'],['Net yield','2 ATP, 2 NADH per glucose'],['Control points','phosphofructokinase (PfkA: activated by ADP, inhibited by PEP) and pyruvate kinase (PykF: activated by fructose-1,6-bisphosphate)'],['Trade-off','the most ATP per glucose, but several steps run close to equilibrium, so more enzyme protein is needed for the same flux'],['Who uses it',EC+', Bacillus, '+SPN+' and other fermenters; the rule among anaerobes, which need the extra ATP']]},
 {k:'Entner–Doudoroff',atp:1,nadh:1,nadph:1,rows:[['Steps','glucose-6-P → 6-phosphogluconate → KDPG (Edd), which KDPG aldolase (Eda) splits into pyruvate and glyceraldehyde-3-P'],['Net yield','1 ATP, 1 NADH, 1 NADPH per glucose'],['Found','Entner and Doudoroff, 1952, in Pseudomonas\u00a0saccharophila'],['Trade-off','half the ATP, but a steeper energy drop: calculated to need several-fold less enzyme protein than EMP for the same flux (Flamholz and colleagues, 2013)'],['Who uses it','Pseudomonas, Zymomonas, many aerobes and facultative anaerobes; '+EC+' for gluconate; also cyanobacteria and plants (2016)']]},
 {k:'Pentose phosphate',atp:0,nadh:0,nadph:2,rows:[['Oxidative','glucose-6-P → ribulose-5-P + CO₂, making 2 NADPH (Zwf, then Gnd)'],['Non-oxidative','transketolase and transaldolase interconvert sugars of 3–7 carbons; fully reversible'],['Purpose','NADPH for biosynthesis and defence against oxidants; ribose-5-P for nucleotides; erythrose-4-P for aromatic amino acids'],['Share of NADPH','in '+EC+' on glucose: this pathway 35–45%, the proton-driven transhydrogenase PntAB 35–45%, isocitrate dehydrogenase 20–25% (Sauer and colleagues, 2004)'],['Flexible','carbon can return to glycolysis as fructose-6-P and triose-P, or the non-oxidative arm can run alone to make ribose']]}];
let pathSel=0;
function scC1(n){return introPlate(n,{q:'How does a cell turn sugar into everything else?',
  belief:'A dozen precursor metabolites and three currencies (ATP, NADH and NADPH) connect almost all of metabolism. Central carbon metabolism supplies them all, and the route a cell chooses is a trade between ATP yield, protein cost and speed. The same map explains overflow, hydrogen peroxide from pneumococci, and why glucose is used first.',
  items:['EMP, ED and their protein-cost trade-off','Two modes of pentose phosphate flux','The twelve precursor metabolites','The TCA cycle, refilling and glyoxylate','Overflow and the pneumococcal pyruvate node','PTS group translocation and CcpA / CRP'],
  art:(cx,cy)=>{const N={g:{x:cx,y:cy-70,w:90,t:'glucose'},p:{x:cx,y:cy,w:90,t:'pyruvate'},t:{x:cx,y:cy+70,w:90,t:'TCA',f:PAL.gold}};return flow(N,[['g','p',''],['p','t','']]);},artH:190});}
function scC2(n){
  const p=PATHS[pathSel];
  let s='';const items=[['ATP',p.atp,PAL.gold],['NADH',p.nadh,PAL.blue],['NADPH',p.nadph,PAL.green]];
  const h=hbars(n,n?20:40,40,n?320:300,items,{max:2,lw:70,bh:18});
  s+=G('a-fade',0,T(n?20:40,26,pathSel===2?'net per glucose-6-P oxidised':'net per glucose','note start f12')+h.s);
  const ex=explorer(n,{h:p.k,rows:p.rows},{y:h.y+30});
  return {vb:ex.vb,s:s+ex.s};
}
function scCED(n){
  const A=n?axes(58,34,276,158,{xr:[0,10],yr:[-90,10],xt:[[0,'Glc'],[5,'triose-P'],[10,'2 Pyr']],yt:[[-80,'−80'],[-40,'−40'],[0,'0']],xlab:'pathway progress (schematic)',ylab:'cumulative ΔG′ (kJ/mol)',ydx:38})
    :axes(70,34,284,168,{xr:[0,10],yr:[-90,10],xt:[[0,'Glc'],[5,'triose-P'],[10,'2 Pyr']],yt:[[-80,'−80'],[-40,'−40'],[0,'0']],xlab:'pathway progress (schematic)',ylab:'cumulative ΔG′ (kJ/mol)',ydx:42});
  const fEMP=x=>x<2?-9*x:x<4?-18-11*(x-2):x<7.2?-40-1.2*(x-4):x<8.5?-43.8-4*(x-7.2):-49-18*(x-8.5);
  const fED=x=>-8.4*x-4*Math.sin(x*Math.PI/10);
  let s=G('a-fade',0,A.s+ln(A.x,FX(A.py(0)),A.x+A.w,FX(A.py(0)),'#6A5B47',.8,'3 3'));
  s+=G('a-fade',.3,curve(A,fEMP,{col:'#6A5B47',w:2,dash:'5 4'})+curve(A,fED,{col:BLUE,w:2.4})
    +T(FX(A.px(5.6)),FX(A.py(-33)),'EMP: flat middle','note mid f11 halo')
    +Tc(FX(A.px(4.2)),FX(A.py(-58)),'ED: steep drop',BLUE,11,'note start halo'));
  const bars=[['EMP (2 ATP)',4.0,PAL.sand,'≈3.5–5×'],['ED (1 ATP)',1.0,PAL.blue,'1×']];
  let hy;
  if(!n){
    const h=hbars(false,384,84,236,bars,{max:5,lw:96,vw:56,bh:18,gap:16});
    s+=G('a-fade',.6,T(384,56,'Enzyme mass per unit flux','lab start f13')+T(384,72,'Flamholz et al., 2013','note start f11')+h.s
      +T(384,h.y+18,'Aerobes save proteome for growth;','note start f12')+T(384,h.y+34,'anaerobes need the second ATP.','note start f12'));
    hy=A.y+A.h+58;
  }else{
    const h=hbars(true,16,A.y+A.h+66,328,bars,{max:5,lw:98,vw:56,bh:16,gap:12});
    s+=G('a-fade',.6,T(16,A.y+A.h+54,'Enzyme protein mass for equal flux','lab start f12')+h.s);
    hy=h.y+22;
  }
  const b=bullets(n?24:30,hy,[
    ['Near-equilibrium bottlenecks cost protein','In the EMP pathway, fructose-bisphosphate aldolase, triose-phosphate isomerase and GAPDH operate close to ΔG′ ≈ 0. Because forward-to-reverse flux scales as exp(−ΔG′/RT), near-equilibrium enzymes waste catalytic capacity on back-flux and require 3.5–5-fold more enzyme mass than the irreversible KDPG cleavage (Edd/Eda) of Entner–Doudoroff.'],
    ['Why aerobes choose Entner–Doudoroff','An aerobe such as Pseudomonas generates over 20 ATP per glucose by oxidative phosphorylation, so sacrificing 1 substrate-level ATP (1 ATP, 1 NADH, 1 NADPH vs 2 ATP, 2 NADH) barely dents total energy yield while freeing soluble proteome for ribosomes and rapid growth.'],
    ['Why fermenters stick to EMP','Strict fermenters such as '+SPN+' and Lactococcus get all their energy from substrate-level phosphorylation, so doubling ATP yield from 1 to 2 per glucose outweighs protein cost. The rare exception Zymomonas\u00a0mobilis ferments via ED by devoting nearly half its soluble protein to ED enzymes.']],n?44:88,{d0:.9,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
const PPPM=[
 {k:'NADPH + ribose',h:'Oxidative flow to ribose-5-P',sub:'growth: nucleotides + 2 NADPH',
  desc:'Glucose-6-P is oxidised by Zwf and Gnd to ribulose-5-P + CO₂ (yielding 2 NADPH), then isomerised by Rpi to ribose-5-P while transketolase and transaldolase draw erythrose-4-P for aromatics.'},
 {k:'Ribose only',h:'Non-oxidative reversal',sub:'high NADPH: ribose, zero NADPH',
  desc:'NADPH inhibits Zwf, shutting the oxidative arm. Fructose-6-P and glyceraldehyde-3-P enter the reversible Tkt/Tal carbon-shuffling lattice backwards to supply ribose-5-P with zero NADPH.'},
 {k:'Max NADPH',h:'Oxidative cycling to glycolysis',sub:'oxidant defence: max NADPH',
  desc:'Ribulose-5-P is reshuffled by Rpe, Tkt and Tal back into fructose-6-P and triose-P; phosphoglucose isomerase recycles fructose-6-P to glucose-6-P so 1 glucose ring can yield up to 12 NADPH + 6 CO₂.'}];
let pppSel=0;
function scCPPP(n){
  const m=pppSel;
  const N=n?{g6:{x:88,y:48,w:130,t:'glucose-6-P'},ru:{x:268,y:48,w:140,t:'ribulose-5-P|+ CO₂',f:PAL.green},
      f6:{x:88,y:156,w:134,t:'fructose-6-P|+ triose-P'},tk:{x:268,y:156,w:140,t:'Tkt / Tal|3C–7C shuffle',f:PAL.blue},
      r5:{x:268,y:256,w:140,t:'ribose-5-P|+ E4P',f:PAL.gold}}
    :{g6:{x:94,y:56,w:136,t:'glucose-6-P'},ru:{x:324,y:56,w:148,t:'ribulose-5-P|+ CO₂',f:PAL.green},r5:{x:546,y:56,w:132,t:'ribose-5-P|(nucleotides)',f:PAL.gold},
      f6:{x:94,y:172,w:144,t:'fructose-6-P|+ triose-P'},tk:{x:324,y:172,w:168,t:'Tkt / Tal shuffle|(Xu5P, S7P, E4P)',f:PAL.blue}};
  const E=[];
  E.push(['g6','ru',n?'2 NADPH':'Zwf, Gnd: 2 NADPH',m!==1?{blue:1,side:-1,off:11}:{dash:'4 3',side:-1,off:11}]);
  if(!n)E.push(['ru','r5','Rpi',m===0?{blue:1,side:-1,off:11}:{dash:'4 3',side:-1,off:11}]);
  else if(m===0)E.push(['ru','tk','Rpe',{dash:'4 3',side:1,off:9}],['tk','r5','Rpi / Tkt',{blue:1,side:1,off:10}]);
  if(m===0){
    if(!n)E.push(['ru','tk','Rpe',{blue:1,side:1,off:10}],['tk','f6','excess C',{dash:'4 3',side:1,off:11}]);
    else E.push(['g6','f6','Pgi',{dash:'4 3',side:-1,off:9}]);
  }else if(m===1){
    E.push(['g6','f6','Pgi, Pfk',{blue:1,side:-1,off:10}],['f6','tk',n?'F6P+G3P':'F6P + G3P',{blue:1,side:1,off:11}],['tk','r5',n?'Tkt, Tal':'Tkt (2C), Tal (3C)',{blue:1,side:1,off:10}]);
  }else{
    E.push(['ru','tk','Rpe',{blue:1,side:1,off:10}],['tk','f6',n?'F6P+G3P':'F6P + G3P',{blue:1,side:1,off:11}],['f6','g6','Pgi recycle',{blue:1,side:1,off:10}]);
    if(n)E.push(['tk','r5','',{dash:'4 3'}]);
  }
  let s=G('a-fade',0,flow(N,E));
  if(m===1)s+=G('a-fade',.4,Tc(n?178:210,n?96:104,'NADPH ⊣ Zwf',RED,11,'note mid halo'));
  const y0=n?304:224, x=n?16:24;
  s+=G('a-fade',.5,T(x,y0,PPPM[m].h,'cname start f15')+T(x,y0+18,PPPM[m].sub,'mono acc start f11'));
  const p=para(x,y0+40,PPPM[m].desc,n?48:90,'note start f13',17,.7);
  s+=p.s;
  const b=bullets(n?24:30,p.y+18,[
    ['Uncoupling redox from ribose','Cells rarely want NADPH and ribose-5-P in a fixed 2:1 ratio. Pairing an irreversible oxidative valve (Zwf and Gnd) with a reversible non-oxidative carbon-reshuffling lattice lets metabolism satisfy either demand independently.'],
    ['Two-carbon and three-carbon swaps','Transketolase uses thiamine pyrophosphate (TPP) to move a 2-carbon ketol unit, while transaldolase forms a Schiff base to move a 3-carbon dihydroxyacetone unit — converting three C₅ pentoses cleanly into two C₆ fructose-6-P and one C₃ triose-P without losing a carbon.']],n?44:88,{d0:.9,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scCPTS(n){
  const W=n?360:640, x1=n?10:24, x2=W-x1, my=56, mh=22;
  let s=G('a-fade',0,membraneBand(x1,x2,my,mh)+T(x1+4,my-8,'outside','note start f12')+T(x1+4,my+mh+15,'cytoplasm','note start f12'));
  const cxT=n?286:420;
  s+=G('a-fade',.2,box(cxT-44,my-8,88,mh+16,PAL.teal,6)+Tc(cxT,my+mh/2+4,'EIIC–EIIB',INK,11,'mono mid','600')
    +T(cxT,my-26,'glucose','mono mid f12')+arw(cxT,my-22,cxT,my-10,{blue:1,w:1.5})
    +arw(cxT-26,my+mh+10,cxT-62,my+mh+30,{blue:1,w:1.5})+T(cxT-66,my+mh+38,'glucose-6-P','mono end f11'));
  const ry=148, fy=232, dy=294;
  const N=n?{pep:{x:40,y:ry,w:52,t:'PEP'},ei:{x:106,y:ry,w:52,t:'EI~P'},hpr:{x:186,y:ry,w:78,t:'HPr|His15~P',f:PAL.blue},a:{x:286,y:ry,w:78,t:'EIIA~P',f:PAL.lilac},
      fbp:{x:58,y:fy,w:84,t:'high FBP',f:PAL.gold},hpk:{x:164,y:fy,w:76,t:'HPrK/P'},ser:{x:282,y:fy,w:112,t:'HPr(Ser-P)|+ CcpA',f:PAL.green}}
    :{pep:{x:66,y:ry,w:68,t:'PEP'},ei:{x:168,y:ry,w:64,t:'EI~P'},hpr:{x:284,y:ry,w:96,t:'HPr|(His15~P)',f:PAL.blue},a:{x:420,y:ry,w:88,t:'EIIA~P',f:PAL.lilac},
      fbp:{x:90,y:fy,w:108,t:'high FBP',f:PAL.gold},hpk:{x:246,y:fy,w:104,t:'HPrK/P|+ ATP'},ser:{x:432,y:fy,w:150,t:'HPr(Ser46-P)|+ CcpA',f:PAL.green}};
  const E=[['pep','ei','',{blue:1}],['ei','hpr','',{blue:1}],['hpr','a','',{blue:1}],['fbp','hpk','',{blue:1}],['hpk','ser','',{blue:1}]];
  s+=G('a-fade',.4,flow(N,E)+arw(cxT,ry-18,cxT,my+mh+11,{blue:1,w:1.5})+T(cxT+10,ry-30,'~P','mono start f11'));
  const dx1=n?40:180, dx2=n?326:580;
  s+=G('a-fade',.7,dsDNA(dx1,dx2,dy,DNA,7)+box(N.ser.x-28,dy-8,56,23,PAL.sand,3)+Tc(N.ser.x,dy+8,'cre',INK,11,'mono mid','600')
    +inh(N.ser.x,fy+24,N.ser.x,dy-11,{w:1.7})+Tc(n?180:380,dy+32,'HPr(Ser-P)–CcpA ⊣ non-preferred sugar operons',RED,11,'note mid'));
  const b=bullets(n?24:30,dy+58,[
    ['Group translocation via PEP','The phosphotransferase system (PTS; Kundig, Ghosh and Roseman, 1964) uses the high phosphoryl-transfer potential of PEP (−62 kJ/mol), via EI, HPr (His15) and sugar-specific EIIA/EIIB domains, to phosphorylate incoming sugar as it crosses EIIC — saving one ATP molecule of transport cost.'],
    ['Two switches on Firmicute HPr','Low-GC Gram-positives ('+BS+', '+SPN+' D39) lack adenylate cyclase and cAMP–CRP. Instead, high glycolytic fructose-1,6-bisphosphate activates bifunctional HPr kinase/phosphorylase (HPrK/P) to phosphorylate HPr on Ser46 using ATP, slowing His15~P uptake of alternative sugars and recruiting the LacI-family regulator CcpA to cre operator sites.']],n?42:86,{d0:.9,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scC3(n){
  const rows=[['glucose-6-P','glycolysis','polysaccharides, wall'],['fructose-6-P','glycolysis','amino sugars, peptidoglycan'],['ribose-5-P','pentose phosphate','nucleotides, histidine'],['erythrose-4-P','pentose phosphate','aromatic amino acids'],['triose-P','glycolysis','lipids (glycerol)'],['3-phosphoglycerate','glycolysis','serine, glycine, cysteine'],['phosphoenolpyruvate','glycolysis','aromatics; sugar uptake (PTS)'],['pyruvate','glycolysis','alanine, valine, leucine'],['acetyl-CoA','pyruvate dehydrogenase','fatty acids; acetyl groups'],['2-oxoglutarate','TCA','glutamate family; nitrogen assimilation'],['succinyl-CoA','TCA','lysine, methionine; haem in α-proteobacteria'],['oxaloacetate','TCA','aspartate family, pyrimidines']];
  const t=wtable(n,['Precursor','From','Builds'],rows,n?[[8,19],[148,11],[236,18]]:[[24,22],[220,22],[400,34]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+12,'Twelve precursor metabolites, drawn from glycolysis, the pentose phosphate pathway and the TCA cycle, are the starting points for every building block of the cell (Neidhardt’s scheme). Making the building blocks costs mostly NADPH; joining amino acids into protein costs about 4 ATP each. A growing cell therefore cannot burn all its sugar: carbon must keep leaving at these twelve points.',n?50:92,'note start f13',17,1);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scC4(n){
  const cx=n?180:204, cy=n?200:214, R=n?116:142;
  const items=n?[{t:'citrate|6C',w:62,fs:10},{t:'isocitrate|6C',w:84,fs:10},{t:'2-oxo-|glutarate 5C',w:112,fs:10,f:PAL.gold},{t:'succinyl-|CoA 4C',w:76,fs:10,f:PAL.gold},{t:'succinate|4C',w:80,fs:10},{t:'fumarate|4C',w:74,fs:10},{t:'malate|4C',w:54,fs:10},{t:'oxalo-|acetate 4C',w:86,fs:10,f:PAL.gold}]
    :[{t:'citrate (6C)',w:110},{t:'isocitrate (6C)',w:126},{t:'2-oxoglutarate (5C)',w:162,f:PAL.gold},{t:'succinyl-CoA (4C)',w:148,f:PAL.gold},{t:'succinate (4C)',w:118},{t:'fumarate (4C)',w:112},{t:'malate (4C)',w:96},{t:'oxaloacetate (4C)',w:150,f:PAL.gold}];
  const labs=n?['','NADPH|CO₂','NADH|CO₂','ATP or|GTP','QH₂|(via FAD)','','NADH','+ acetyl-|CoA (2C)']:['','NADPH, CO₂','NADH, CO₂','ATP (GTP in some)','QH₂ (via FAD,|complex II)','','NADH','+ acetyl-CoA (2C)'];
  let s=G('a-fade',0,cycle(cx,cy,R,items,{labs,lr:n?16:26}));
  const A=[['Per acetyl-CoA','2 CO₂, 1 ATP or GTP, 1 reduced quinone from succinate dehydrogenase and 3 NAD(P)H. In '+EC+' isocitrate dehydrogenase uses NADP⁺, so one of the three is NADPH; in mitochondria all three are NADH.'],['Also a hub','2-oxoglutarate, succinyl-CoA and oxaloacetate leave the cycle for biosynthesis, so it must be refilled.']];
  const B=[['Variants','Without oxygen '+EC+' runs two arms: oxidative to 2-oxoglutarate, reductive to succinate. Most cyanobacteria lack 2-oxoglutarate dehydrogenase and go round through succinic semialdehyde (2011). '+SPN+' has no cycle at all.'],['Run backwards','The reductive cycle fixes CO₂ in Chlorobium (1966) and Aquifex. In Desulfurella even citrate synthase runs in reverse during autotrophic growth (2018).']];
  if(n){const b=bullets(24,cy+R+64,A.concat(B),44,{d0:1,gap:20});return {vb:slim(b.y-4),s:s+b.s};}
  const b1=bullets(452,52,A,23,{d0:1,gap:20});
  const b2=bullets(30,Math.max(b1.y,cy+R+52),B,88,{d0:1.6,gap:22});
  s+=b1.s+renum(b2.s,2);
  return {vb:wide(b2.y-4),s};
}
function scC5(n){
  const N=n?{pep:{x:62,y:40,w:92,t:'PEP'},pyr:{x:62,y:130,w:92,t:'pyruvate'},aco:{x:62,y:220,w:100,t:'acetyl-CoA'},
      oaa:{x:262,y:40,w:124,t:'oxaloacetate',f:PAL.gold},ici:{x:262,y:130,w:124,t:'citrate →|isocitrate'},
      og:{x:288,y:226,w:126,t:'2-oxoglutarate|+ CO₂'},glx:{x:160,y:312,w:120,t:'glyoxylate|+ succinate',f:PAL.green},mal:{x:160,y:398,w:150,t:'malate →|oxaloacetate',f:PAL.gold}}
    :{pep:{x:84,y:48,w:96,t:'PEP'},pyr:{x:84,y:140,w:96,t:'pyruvate'},aco:{x:84,y:232,w:104,t:'acetyl-CoA'},
      oaa:{x:292,y:98,w:128,t:'oxaloacetate',f:PAL.gold},ici:{x:488,y:48,w:124,t:'citrate →|isocitrate'},
      og:{x:540,y:150,w:140,t:'2-oxoglutarate|+ CO₂'},glx:{x:438,y:236,w:124,t:'glyoxylate|+ succinate',f:PAL.green},mal:{x:212,y:236,w:84,t:'malate',f:PAL.green}};
  const E=n?[['pep','pyr','Pyk',{bend:12,side:1,off:10}],['pyr','pep','Pps',{bend:12,side:1,off:10}],['pyr','aco','PDH',{side:1}],
      ['pep','oaa','Ppc + CO₂',{bend:-12,blue:1,off:10,ly:-10}],['oaa','pep','Pck',{bend:-12,off:10,ly:8}],['pyr','oaa','Pyc',{blue:1,side:1,off:10}],
      ['oaa','ici','+ acetyl-CoA',{side:-1}],['ici','og','Icd',{side:-1,off:10}],['ici','glx','ICL',{blue:1,side:1,off:10}],['glx','mal','MS, + acetyl-CoA',{blue:1,side:-1}]]
    :[['pep','pyr','Pyk',{bend:12,side:1,off:10}],['pyr','pep','Pps',{bend:12,side:1,off:10}],['pyr','aco','PDH',{side:-1}],
      ['pep','oaa','Ppc + CO₂',{bend:-14,blue:1,off:10,ly:-12,lx:10}],['oaa','pep','Pck',{bend:-14,off:10,ly:10,lx:-10}],['pyr','oaa','Pyc',{blue:1,side:1,off:10}],
      ['oaa','ici','+ acetyl-CoA',{side:-1,off:10,ly:-8,lx:-6}],['ici','og','Icd',{side:-1,off:10}],['ici','glx','ICL',{blue:1,side:1,off:10}],
      ['glx','mal','MS, + acetyl-CoA',{blue:1,side:1,off:8}],['mal','oaa','Mdh',{side:1,off:10}]];
  let s=G('a-fade',0,flow(N,E));
  s+=G('a-fade',.8,Tc(n?288:540,n?262:186,'AceK ⊣ Icd on acetate',RED,11,'note mid'));
  s+=G('a-fade',1,T(n?16:24,n?446:284,'blue: refilling routes and the glyoxylate shunt','note start f12'));
  const b=bullets(n?24:30,n?476:314,[['Anaplerosis','Biosynthesis drains oxaloacetate, so it is refilled. '+EC+' uses PEP carboxylase (Ppc) and has no pyruvate carboxylase; '+BS+' relies on pyruvate carboxylase (Pyc).'],
    ['Glyoxylate shunt','Kornberg and Krebs, 1957. Isocitrate lyase (ICL) and malate synthase (MS) skip both decarboxylations, so growth on acetate or fatty acids keeps its carbon. '+MTB+' needs ICL to persist in mice (2000).'],
    ['Control at the branch','On acetate the kinase–phosphatase AceK phosphorylates and so inactivates isocitrate dehydrogenase (Icd) in '+EC+'; isocitrate rises and flows through the shunt.'],
    ['Gluconeogenesis','Pck, Pps and fructose-1,6-bisphosphatase bypass the irreversible steps of glycolysis. Reversing the flux is slow: '+EC+' moved from glucose to acetate lags for hours (Basan and colleagues, 2020).']],n?44:88,{d0:1,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scC6(n){
  const o={xr:[0,1.2],yr:[0,1],xt:[[0,'0'],[0.4,'0.4'],[0.8,'0.8'],[1.2,'1.2']],yt:[[0,'0'],[1,'high']],xlab:'growth rate (per h)',ylab:'acetate excreted (relative)'};
  const A=n?axes(54,40,280,160,o):axes(70,40,300,180,o);
  const xt=FX(A.px(.76));
  let s=A.s+G('a-fade',.3,curve(A,x=>x<.76?0:(x-.76)/.44*.9,{col:BLUE,n:240})+ln(xt,A.y,xt,A.y+A.h,'#6A5B47',1,'4 3')+T(FX(A.px(.76)-5),A.y+12,'threshold ≈0.76 per h','note end f11 halo'));
  const X=[['The acetate line',EC+' K-12 excretes no acetate below about 0.76 per hour (a 55-minute doubling) and linearly more above it, on many sugars and with ample oxygen (Basan, Hwa and colleagues, 2015).'],
    ['Why waste carbon?','Respiration makes more ATP per glucose but needs more protein per ATP. When the proteome limits growth, fermenting part of the flux frees protein for ribosomes.']];
  const Y=[['Membrane space','A second constraint: fast, large cells have less membrane per volume for respiratory enzymes (the membrane real estate hypothesis, 2017). The two explanations are not exclusive.'],
    ['Route and reversal','Acetyl-CoA → acetyl-phosphate → acetate through Pta and AckA, with 1 ATP. The pathway is reversible and slows as acetate builds up outside; Acs recovers the acetate later (the acetate switch).'],
    ['Elsewhere','Yeast makes ethanol (the Crabtree effect) and tumour cells lactate (the Warburg effect). Acetate slows growth and recombinant protein yield, so fed-batch cultures ration the sugar.']];
  if(n){const b=bullets(24,A.y+A.h+60,X.concat(Y),44,{d0:1,gap:20});return {vb:slim(b.y-4),s:s+b.s};}
  const b1=bullets(410,52,X,28,{d0:1,gap:20});
  const b2=bullets(30,Math.max(b1.y,A.y+A.h+62),Y,88,{d0:1.6,gap:22});
  s+=b1.s+renum(b2.s,2);
  return {vb:wide(b2.y-4),s};
}
/* pneumococcal pyruvate node (D39): chips change which routes carry the flux */
const PYR=[
 {k:'Glucose, with O₂',on:{gp:1,ldh:1,lct:1,spx:1,ack:1},prod:'lactate first, then acetate, CO₂ and H₂O₂',atp:'2 from glycolysis, plus 1 for each pyruvate sent through SpxB and AckA',extra:'NADH is also reoxidised by the water-forming NADH oxidase Nox.',kill:1},
 {k:'Glucose, no O₂',on:{gp:1,ldh:1},prod:'2 lactate (homolactic)',atp:'2 per glucose',extra:'SpxB and LctO need O₂, so both stand idle and no H₂O₂ is made.'},
 {k:'Galactose, low O₂',on:{gp:1,pfl:1,pta:1,ack:1,adh:1},prod:'2 formate, acetate and ethanol (mixed acids)',atp:'up to 3 per hexose',extra:'Slow sugars and sugar limitation shift pyruvate to pyruvate formate lyase (Pfl), which O₂ destroys.'}];
let pyrSel=0;
function scC7(n){
  const c=PYR[pyrSel], on=k=>c.on[k]?{blue:1}:{dash:'4 3'};
  const N=n?{glc:{x:64,y:40,w:100,t:pyrSel===2?'galactose':'glucose'},pyr:{x:64,y:140,w:100,t:'pyruvate',f:PAL.gold},lac:{x:64,y:304,w:100,t:'lactate'},
      acp:{x:266,y:140,w:150,t:'acetyl-phosphate'},ace:{x:266,y:40,w:100,t:'acetate'},aco:{x:266,y:252,w:150,t:'acetyl-CoA|+ formate'},eto:{x:266,y:352,w:100,t:'ethanol'}}
    :{glc:{x:72,y:160,w:100,t:pyrSel===2?'galactose':'glucose'},pyr:{x:218,y:160,w:96,t:'pyruvate',f:PAL.gold},lac:{x:218,y:48,w:96,t:'lactate'},
      acp:{x:446,y:160,w:144,t:'acetyl-phosphate'},ace:{x:580,y:160,w:76,t:'acetate'},aco:{x:446,y:262,w:130,t:'acetyl-CoA|+ formate'},eto:{x:580,y:262,w:76,t:'ethanol'}};
  const O=(k,x)=>Object.assign({},on(k),x);
  const E=n?[['glc','pyr','2 ATP,|2 NADH',O('gp',{side:1,off:10})],['pyr','lac','Ldh',O('ldh',{bend:12,off:10})],['lac','pyr','LctO: + O₂|→ H₂O₂',O('lct',{bend:12,off:10,ly:30})],
      ['pyr','acp','',O('spx',{})],['pyr','aco','Pfl',O('pfl',{side:1,off:10})],
      ['aco','acp','Pta',O('pta',{side:1,off:10})],['acp','ace','AckA:|+ ATP',O('ack',{side:1,off:10})],['aco','eto','AdhE:|2 NADH',O('adh',{side:-1,off:10})]]
    :[['glc','pyr','2 ATP,|2 NADH',O('gp',{side:-1,off:10})],['pyr','lac','Ldh:|NADH',O('ldh',{bend:-14,off:10})],['lac','pyr','LctO: + O₂|→ H₂O₂',O('lct',{bend:-14,off:10,ly:-12})],
      ['pyr','acp','SpxB: + O₂, Pᵢ|→ CO₂ + H₂O₂',O('spx',{side:-1,off:10})],['pyr','aco','Pfl',O('pfl',{side:1,off:10})],
      ['aco','acp','Pta',O('pta',{side:1,off:10})],['acp','ace','AckA:|+ ATP',O('ack',{side:-1,off:28})],['aco','eto','AdhE:|2 NADH',O('adh',{side:-1,off:28})]];
  let s=G('a-fade',0,flow(N,E));
  if(n)s+=G('a-fade',.2,T(152,98,'SpxB: + O₂, Pᵢ','note mid f11 halo')+T(152,111,'→ CO₂ + H₂O₂','note mid f11 halo'));
  s+=G('a-fade',.5,c.kill?Tc(n?16:330,n?358:44,'H₂O₂ ⊣ '+HI,RED,11,'note start'):'');
  const y0=n?398:312, x=n?16:24;
  s+=G('a-fade',.6,T(x,y0,'blue: routes carrying the flux; dashed: idle','note start f12'));
  const P=[['Products',c.prod],['ATP',c.atp],['Also',c.extra]];
  let y=y0+26;const vx=n?x+78:x+96, vw=n?36:76;
  P.forEach((r,i)=>{const V=wrap(r[1],vw);s+=G('a-fade',(.7+i*.1).toFixed(1),T(x,y,r[0],'lab start f13')+V.map((l,j)=>T(vx,y+j*16,l,'note start f13')).join(''));y+=(n?3:2)*16+8;});
  const b=bullets(n?24:30,y+14,[['A fermenter that makes peroxide',SPN+' has no respiratory chain, TCA cycle or catalase. In strain D39, SpxB makes most of the H₂O₂ (a ΔspxB mutant keeps under 13%; 2017) and LctO, which turns lactate back into pyruvate, the rest. Cultures can reach about 2 mM.'],
    ['What it buys','Acetyl-phosphate gives one more ATP through AckA: about a quarter of the pyruvate goes this way while glucose lasts (2008). The H₂O₂ kills neighbours such as '+HI+' (2000).'],
    ['Tied to capsule','SpxB also feeds the acetyl-CoA pool: ΔspxB mutants make less of the capsule types that carry acetylated sugars (2016). SpxR switches on spxB in D39 (2008).']],n?44:88,{d0:1,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
/* glucose PTS of E. coli: chips change the phosphorylation state of EIIA(Glc) */
let ccrSel=0;
function scC8(n){
  const glu=ccrSel===0, W=n?360:640, x1=n?8:24, x2=W-x1, my=62, mh=24;
  const X=n?{pep:30,ei:88,hpr:144,a:226,lacy:316,g6:196,cya:112,crp:276}:{pep:70,ei:170,hpr:262,a:372,lacy:540,g6:330,cya:250,crp:480};
  const ry=168, cy2=246;
  let s=G('a-fade',0,membraneBand(x1,x2,my,mh)+T(x1+2,my-8,'periplasm','note start f12')+T(x1+2,my+mh+16,'cytoplasm','note start f12'));
  const mp=(x,w,lab)=>`<rect x="${x-w/2}" y="${my-8}" width="${w}" height="${mh+16}" rx="6" fill="${PAL.teal}" stroke="${INK}" class="tint"/>`+Tc(x,my+mh/2+4,lab,'#3A2E22',12,'mono mid','600');
  s+=G('a-fade',.2,mp(X.a,n?56:64,'EIICB')+mp(X.lacy,n?50:58,'LacY')
    +T(X.a,my-30,'glucose','mono mid f12')+arw(X.a,my-26,X.a,my-11,{w:1.5,blue:glu,dash:glu?0:'4 3'})
    +T(X.lacy,my-30,'lactose','mono mid f12')+arw(X.lacy,my-26,X.lacy,my-11,{w:1.5,blue:!glu,dash:glu?'4 3':0}));
  // phosphate relay
  const N={pep:{x:X.pep,y:ry,w:n?44:60,t:'PEP'},ei:{x:X.ei,y:ry,w:n?36:50,t:'EI'},hpr:{x:X.hpr,y:ry,w:n?44:56,t:'HPr'},a:{x:X.a,y:ry,w:n?70:84,t:glu?'EIIA':'P-EIIA',f:PAL.lilac},
    cya:{x:X.cya,y:cy2,w:n?148:160,t:'adenylate cyclase',f:PAL.lilac},crp:{x:X.crp,y:cy2,w:n?110:130,t:glu?'little cAMP':'cAMP–CRP',f:glu?PAL.sand:PAL.green}};
  const E=[['pep','ei','P',{off:10}],['ei','hpr','P',{off:10}],['hpr','a','P',{off:10}],
    ['a','cya',glu?'':'activates',glu?{dash:'4 3',side:n?1:-1,off:10}:{blue:1,side:n?1:-1,off:10}],['cya','crp','',glu?{dash:'4 3'}:{blue:1}]];
  s+=G('a-fade',.4,flow(N,E));
  s+=G('a-fade',.6,arw(X.a,ry-18,X.a,my+mh+12,{w:1.5,blue:glu,dash:glu?0:'4 3'})+T(X.a+8,ry-30,'P','note start f11 halo')
    +arw(X.a-(n?20:24),my+mh+12,X.g6+(n?6:10),my+mh+36,{w:1.5,blue:glu,dash:glu?0:'4 3'})+T(X.g6,my+mh+50,'glucose-6-P','mono end f12'));
  s+=G('a-fade',.8,glu?inh(X.a+(n?38:46),ry-8,X.lacy-(n?8:10),my+mh+13)+Tc((X.a+X.lacy)/2+(n?26:34),ry-12,n?'exclusion':'inducer exclusion',RED,11,'note start')
    :arw(X.lacy,my+mh+11,X.lacy,my+mh+34,{w:1.5,blue:1})+T(X.lacy,my+mh+50,n?'in':'lactose in','mono mid f12'));
  s+=G('a-fade',1,T(X.crp,cy2+34,glu?'lac operon mostly off':'lac operon on','note mid f12'));
  const b=bullets(n?24:30,cy2+70,[['Diauxie','Jacques Monod (1941) saw '+EC+' on glucose plus lactose grow in two phases with a pause between: the first sign that glucose blocks the use of other sugars.'],
    ['One protein, two effects','The PTS passes phosphate from PEP through EI and HPr to EIIA(Glc) and on to the incoming glucose. While glucose flows, EIIA is mostly bare and binds LacY and other permeases (inducer exclusion, often the stronger effect). When glucose runs out, phosphorylated EIIA activates adenylate cyclase and cAMP–CRP switches on catabolic operons.'],
    ['A wider job for cAMP','2-oxoglutarate and other keto acids inhibit adenylate cyclase, so cAMP reports the balance of carbon against nitrogen and shares the proteome between catabolism and biosynthesis (You, Hwa and colleagues, 2013).'],
    ['Gram-positives differ',BS+' and '+SPN+' have no cAMP–CRP. HPr kinase, activated by fructose-1,6-bisphosphate, makes HPr-Ser46-P, which lets CcpA bind cre sites. In D39, CcpA affects up to 19% of genes, on glucose and on galactose (2011).']],n?44:88,{d0:1,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
const S=[
 {p:1,title:'The central map',draw:it(scC1),text:"Central carbon metabolism takes in a sugar and produces three things: ATP, reducing power as NADH and NADPH, and the precursor metabolites from which the whole cell is built. A few pathways do almost all of it, and each is a trade between how much ATP it yields and how much enzyme it needs."},
 {p:1,title:'Three ways to break down glucose',chips:'path',draw:it(scC2),text:"Bacteria break down glucose by the Embden–Meyerhof–Parnas pathway, the Entner–Doudoroff pathway or the oxidative pentose phosphate pathway, often more than one at once. Entner–Doudoroff makes half the ATP but is calculated to need several-fold less enzyme, which fits its use by aerobes that get their ATP from respiration. Pick a route to compare."},
 {p:1,title:'Thermodynamics vs enzyme cost: EMP and ED',draw:it(scCED),text:"Why would any cell settle for one ATP per glucose instead of two? Near-equilibrium reactions in the middle of EMP glycolysis run backwards almost as fast as forwards, tying up three to five times more enzyme protein than the steep downhill cleavage of Entner–Doudoroff."},
 {p:1,title:'Two modes of the pentose phosphate pathway',chips:'ppp',draw:it(scCPPP),text:"An irreversible oxidative arm generates two NADPH per glucose-6-phosphate, while reversible transketolase and transaldolase steps reshuffle three- to seven-carbon sugars. Switch between the three modes to see how cells uncouple NADPH supply from ribose-5-phosphate synthesis."},
 {p:1,title:'The precursor metabolites',draw:it(scC3),text:"Twelve intermediates of central metabolism are the starting points for all biosynthesis. Amino acids, nucleotides, lipids and wall components branch from them. This is why a growing cell must keep drawing carbon out of glycolysis and the TCA cycle, and why it needs NADPH as well as ATP."},
 {p:2,title:'The TCA cycle',draw:it(scC4),text:"Hans Krebs and William Johnson proposed the cycle in 1937. It oxidises acetyl-CoA to CO₂ and captures the electrons for the respiratory chain; in E. coli one of the three dehydrogenases makes NADPH rather than NADH. Bacteria run many variants: branched without oxygen, bypassed in cyanobacteria, absent in pneumococci, and backwards for CO₂ fixation."},
 {p:2,title:'Refilling and reversing',draw:it(scC5),text:"Because intermediates are drawn off for biosynthesis, the cycle is refilled by anaplerotic reactions, PEP carboxylase in E. coli and pyruvate carboxylase in Bacillus subtilis. On two-carbon substrates the glyoxylate shunt saves carbon, with AceK closing the competing step. Gluconeogenesis bypasses the irreversible steps of glycolysis, and switching direction costs the cell a long lag."},
 {p:3,title:'Overflow metabolism',draw:it(scC6),text:"E. coli growing faster than about 0.76 per hour excretes acetate even in oxygen, and the amount rises in a straight line with growth rate. Fermentation makes ATP with less protein than respiration, and perhaps with less membrane, so when those are limiting the cell spends carbon to save them."},
 {p:3,title:'The pneumococcal pyruvate node',chips:'pyr',draw:it(scC7),text:"Streptococcus pneumoniae has no respiratory chain and no TCA cycle, so everything is decided at pyruvate. With oxygen, pyruvate oxidase SpxB and lactate oxidase LctO turn it into acetyl-phosphate, extra ATP and millimolar hydrogen peroxide. Without oxygen it makes lactate, and on slow sugars such as galactose it shifts to mixed acids. Pick a condition."},
 {p:3,title:'PTS group translocation and Firmicute CcpA',draw:it(scCPTS),text:"The phosphotransferase system spends phosphoenolpyruvate to import and phosphorylate preferred sugars in one step. In Firmicutes such as Bacillus subtilis and Streptococcus pneumoniae, glycolytic fructose-1,6-bisphosphate triggers HPr Ser46 phosphorylation, allowing CcpA to repress competing catabolic operons at cre sites."},
 {p:3,title:'Catabolite repression',chips:'ccr',draw:it(scC8),text:"Given a mixture of sugars, bacteria use the best first. In E. coli the phosphorylation state of one PTS protein, EIIA, both blocks other permeases and sets the level of cAMP. Gram-positive bacteria reach the same end with HPr kinase and the regulator CcpA. Switch glucose on and off to see what changes."}];
const CHIPS={path:{list:PATHS.map(p=>p.k),get:()=>pathSel,set:k=>pathSel=k},ppp:{list:PPPM.map(p=>p.k),get:()=>pppSel,set:k=>pppSel=k},pyr:{list:PYR.map(p=>p.k),get:()=>pyrSel,set:k=>pyrSel=k},ccr:{list:['Glucose present','Glucose used up'],get:()=>ccrSel,set:k=>ccrSel=k}};
