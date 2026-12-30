/*META
{"title":"What IgA Does","eyebrow":"Immunology · an animated primer","h1":"Sculpting the microbiota and blocking pathogens without inflaming the gut","parts":["At the surface","The microbiota","Tissue and deficiency"],"foot":"Research-grade primer (Pass 2: primary literature and current debates). Drawings are schematic; prevalence figures vary by ancestry.","description":"Neutralisation, classical agglutination vs enchained growth, stratified mucus exclusion without complement, bacterial transcriptional reprogramming, IgA-seq and mutualistic crypt anchoring, FcαRI dual signalling, maternal SIgA imprinting, and IgA deficiency."}
META*/
const JOB=[
 {k:'Neutralise',rows:[['Mechanism','secretory IgA (SIgA) blocks adhesins, toxins or viral entry proteins in mucus and inside endosomes during pIgR transcytosis'],['Example','blocks cholera toxin B-subunit binding to GM1 and neutralises rotavirus VP6 intracellularly'],['Extra twist','secretory component (SC) and Fc N/O-glycans act as innate decoy ligands for bacterial lectins independently of Fab']]},
 {k:'Exclude',rows:[['Mechanism','cross-links dense microbes into aggregates trapped in the outer mucus layer'],['Limit','classical agglutination requires high bacterial density (>10⁸/g) so cells collide by diffusion'],['Outcome','cleared quietly by peristalsis without C1q complement activation']]},
 {k:'Enchain growth',rows:[['Mechanism','binds dividing bacteria and cross-links daughter cells together at septation (Moor et al., Nature 2017)'],['Advantage','works at low luminal pathogen densities where random collisions fail, and blocks plasmid conjugation'],['Evidence','oral Salmonella vaccination in mice forces monoclonal chains cleared in faeces']]},
 {k:'Excrete & sample',rows:[['Mechanism','lamina propria dimeric IgA binds breached antigens and pIgR pumps complexes back out to the lumen'],['Sampling','SIgA–antigen complexes bind Dectin-1 / CD71 on M cells for controlled Peyer’s patch updates'],['Outcome','clears tissue antigen quietly while refreshing mucosal germinal centres']]}];
let jobSel=0;

function dimF(x,y,a=0){return `<g transform="rotate(${a} ${x} ${y})">`+[-1,1].map(d=>`<path d="M${x+d*3} ${y} h${d*8} l${d*7} -6 M${x+d*11} ${y} l${d*7} 6" stroke="${BLUE}" stroke-width="2.3" fill="none" stroke-linecap="round"/>`).join('')+`<circle cx="${x}" cy="${y}" r="2.8" fill="${CAT[2]}" stroke="${INK}"/></g>`;}

function scF1(n){return introPlate(n,{q:'The gut holds trillions of bacteria. How does IgA control pathogens and shape commensals without triggering colitis?',
  belief:'Secretory IgA (SIgA) does far more than passively block attachment. It enchains dividing bacteria at low density, excludes microbes in outer mucus without complement, rewrites bacterial gene expression, anchors mutualists and imprints neonatal regulatory T cells.',
  items:['Four luminal jobs of secretory IgA','Agglutination vs enchained growth','Stratified mucus exclusion (no C1q)','Bacterial reprogramming & IgA-seq','FcαRI (CD89): quiet lumen, hot tissue','Maternal milk SIgA & IgA deficiency'],
  art:(cx,cy)=>[[-34,-8],[34,-6],[0,26]].map(([x,y])=>blob(cx+x*1.7,cy+y*1.2,20,9,CAT[1])).join('')+dimF(cx,cy-8)+dimF(cx-26,cy+16,55)+dimF(cx+26,cy+16,-55),artH:130});}

function scF2(n){const c=JOB[jobSel];return explorer(n,{h:c.k,sub:'a mechanism of secretory IgA',rows:c.rows,note:'High-affinity SIgA enchains fast-dividing pathogens, whereas polyreactive SIgA and SC glycans buffer dense commensals.'},{y:32});}

function scFd(n){
  const W=n?324:286, H=178, P=n?[[18,22],[18,216]]:[[22,24],[332,24]];
  let s='';
  // Left panel: Classical agglutination (needs high density)
  {const [x,y]=P[0], cx=x+W/2;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'1. Classical agglutination','lab start f13')
      +T(x+12,y+37,'needs high density for collisions','note start f11');
    // Left half of box: high density clump; right half: sparse escapes
    g+=ln(cx+6,y+46,cx+6,y+150,'#6A5B47',0.8,'3 3');
    g+=T(x+14,y+56,'high (>10⁸/g)','mono start f10')+T(cx+14,y+56,'low density','mono start f10');
    g+=rodCell2(x+44,y+86,28,7,{fill:CAT[1]})+rodCell2(x+86,y+88,28,7,{fill:CAT[1]})+rodCell2(x+64,y+116,28,7,{fill:CAT[1]})
      +dimF(x+65,y+86)+dimF(x+52,y+102,55)+T(x+65,y+144,'clumped','note mid f11');
    g+=rodCell2(cx+54,y+80,28,7,{fill:CAT[1]})+rodCell2(cx+96,y+122,28,7,{fill:CAT[1]})
      +dimF(cx+54,y+96)+Tc(cx+72,y+144,'no collision ✕',RED,11,'note mid');
    g+=T(cx,y+168,'fails when invading pathogens are sparse','note mid f11');
    s+=G('a-fade',.15,g);
  }
  // Right panel: Enchained growth (Moor & Slack 2017)
  {const [x,y]=P[1], cx=x+W/2;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'2. Enchained growth (Moor 2017)','lab start f13')
      +T(x+12,y+37,'SIgA cross-links daughters as they divide','note start f11');
    // 1 -> 2 -> 4 clonal chain + peristalsis clearance
    g+=rodCell2(x+46,y+96,30,7,{fill:CAT[1]})+dimF(x+46,y+78)
      +T(x+46,y+122,'1 cell','note mid f11')+arw(x+70,y+96,x+102,y+96,{w:1.4,blue:1})+T(x+86,y+85,'divides','note mid f10');
    // 4-cell tethered clonal chain
    const x2=cx+46;
    [0,1,2,3].forEach(k=>{g+=rodCell2(x2,y+62+k*20,34,6.5,{fill:CAT[1]});});
    [0,1,2].forEach(k=>{g+=dimF(x2+(k%2?-9:9),y+72+k*20,90);});
    g+=arw(x2+28,y+94,x+W-14,y+94,{w:1.6,blue:1})+T(x2,y+144,'clonal chain','lab mid f11');
    g+=T(cx,y+168,'works at low density; peristalsis clears clone','note mid f11');
    s+=G('a-fade',.5,g);
  }
  return {vb:n?slim(406):wide(214),s};
}

function scF3a(n){
  const x0=n?16:36, W=n?328:568, cx=x0+W/2;
  let s='';
  // Peristalsis top arrow
  s+=G('a-fade',.1,T(x0,24,'gut lumen: peristaltic clearance','note start f12')+arw(x0+W-90,20,x0+W-14,20,{w:1.8,blue:1}));
  // Outer loose mucus
  s+=G('a-fade',.3,`<rect x="${x0}" y="34" width="${W}" height="68" rx="4" fill="${CAT[2]}" opacity=".42"/>`
    +T(x0+10,52,'outer loose mucus: SIgA traps microbes','lab start f12 halo')
    +rodCell2(x0+74,76,30,7,{fill:CAT[1]})+rodCell2(x0+114,80,30,7,{fill:CAT[1]})+dimF(x0+94,78)
    +rodCell2(cx+44,74,30,7,{fill:CAT[1]})+dimF(cx+44,89)
    +pill(n?x0+156:cx+98,74,'no C1q / MAC',RED,'#F3EDE0',10));
  // Inner dense sterile mucus
  s+=G('a-fade',.55,`<rect x="${x0}" y="104" width="${W}" height="38" rx="3" fill="${CAT[2]}"/>`
    +T(cx,127,'sterile dense inner MUC2 mucus (microbe-free)','lab mid f12 halo'));
  // Epithelial monolayer with tight junctions
  const nC=n?8:14, cw=W/nC;
  let ep='';
  for(let i=0;i<nC;i++){
    ep+=box(FX(x0+i*cw),144,FX(cw-2),34,i%4===2?CAT[1]:CAT[5],3);
    if(i<nC-1)ep+=ln(FX(x0+(i+1)*cw-1),147,FX(x0+(i+1)*cw-1),157,INK,2);
  }
  s+=G('a-fade',.75,ep+T(x0+8,196,n?'calm LP: tight junctions intact, no neutrophils':'calm lamina propria: tight junctions intact, no neutrophil influx','note start f12'));
  return {vb:n?slim(210):wide(212),s};
}

function scF3b(n){
  const W=n?324:286, H=154, P=n?[[18,22],[18,192]]:[[22,24],[332,24]];
  let s='';
  {const [x,y]=P[0], cx=x+W/2;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'1. Luminal toxin / adhesin block','lab start f13')
      +`<circle cx="${cx}" cy="${y+64}" r="14" fill="${CAT[3]}" stroke="${INK}"/>`+Tc(cx,y+68,'CTx','#3A2E22',10,'mono mid','600')
      +dimF(cx-28,y+64)+dimF(cx+28,y+64)
      +box(x+24,y+108,W-48,24,CAT[5],3)+T(cx,y+124,'enterocyte GM1 spared ✓','note mid f11');
    s+=G('a-fade',.15,g);
  }
  {const [x,y]=P[1], cx=x+W/2;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'2. Endosomal rotavirus block','lab start f13')
      +`<circle cx="${cx}" cy="${y+82}" r="32" fill="${CAT[5]}" stroke="${INK}" stroke-dasharray="3 2"/>`
      +`<circle cx="${cx-10}" cy="${y+82}" r="8" fill="${CAT[3]}" stroke="${INK}"/>`+dimF(cx+10,y+82)
      +T(cx,y+134,'pIgR dIgA blocks VP6 en route','note mid f11');
    s+=G('a-fade',.45,g);
  }
  return {vb:n?slim(360):wide(192),s};
}

function scF4(n){
  const c=cards(n,[['Flagellin silencing','Anti-flagellin SIgA binds motile gut bacteria and triggers transcriptional repression of flagellar genes, halting motility without lysis (Cullender et al., 2013).'],
   ['Metabolic remodelling','Monoclonal IgA against Bacteroides thetaiotaomicron shifts expression of polysaccharide utilisation loci (PULs) and surface proteins (Peterson et al., 2007; Rollenske et al., 2021).'],
   ['Blocking plasmid transfer','By enchaining dividing cells into separate monoclonal clumps, SIgA physically prevents donor–recipient contact and cuts conjugative antimicrobial-resistance plasmid transfer.'],
   ['SC glycans & CbpA hijack','Abundant N- and O-glycans on SC act as innate decoys for bacterial adhesins; conversely, Streptococcus pneumoniae CbpA (PspC) binds human pIgR/SC to invade nasopharyngeal cells.']],{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scF5(n){
  const W=n?324:286, P=n?[[18,22],[18,176]]:[[22,24],[332,24]];
  let s='';
  // Left: IgA-seq pathobiont coating
  {const [x,y]=P[0], cx=x+W/2;
    let g=box(x,y,W,138,CAT[7],6)+T(x+12,y+20,'IgA-seq: high coating','lab start f13')
      +rodCell2(cx-44,y+68,38,9,{fill:CAT[3]})+dimF(cx-68,y+68)+dimF(cx-20,y+68)+dimF(cx-44,y+50)
      +T(cx+44,y+64,'colitogenic','lab mid f12')+T(cx+44,y+80,'pathobiont','note mid f11')
      +T(cx,y+122,'Palm 2014 / Kau 2015: IBD & malnutrition','note mid f11');
    s+=G('a-fade',.15,g);
  }
  // Right: Mutualistic crypt anchoring (Donaldson 2018)
  {const [x,y]=P[1], cx=x+W/2;
    let g=box(x,y,W,138,CAT[7],6)+T(x+12,y+20,'Mutualistic crypt anchor','lab start f13')
      +`<path d="M${cx-70} ${y+44} H${cx-26} V${y+92} Q${cx} ${y+108} ${cx+26} ${y+92} V${y+44} H${cx+70}" stroke="${INK}" stroke-width="1.4" fill="${CAT[2]}" fill-opacity=".35"/>`
      +rodCell2(cx,y+80,30,7,{fill:CAT[1]})+dimF(cx,y+64)
      +T(cx,y+122,'B. fragilis CCF recruits SIgA in crypts','note mid f11');
    s+=G('a-fade',.45,g);
  }
  return {vb:n?slim(328):wide(176),s};
}

function scF3(n){
  const rows=[['C1q / MAC','no C1q binding','no C1q; lectin/alt possible','IgG1 / IgG3 fix C1q strongly'],
   ['Receptor','few phagocytes in lumen','FcαRI (CD89) ITAM cluster','activating FcγRs'],
   ['Outcome','quiet mucus exclusion','ROS, NETosis, ADCC, LTB4','phagocytosis & inflammation']];
  const t=wtable(n,['Feature','Lumen SIgA','Tissue IgA','Tissue IgG'],rows,n?[[10,10],[96,11],[184,11],[270,11]]:[[24,16],[150,24],[325,24],[500,20]],{y0:30,R:n?352:620});
  const p=para(n?16:24,t.y+14,'Human FcαRI (CD89, absent in mice) is a dual switch: monomeric serum IgA delivers inhibitory ITAMi signals via SHP-1 to calm myeloid cells, whereas cross-linked IgA complexes trigger fierce neutrophil NETosis and LTB4 chemotaxis. In IgA nephropathy, galactose-deficient IgA1 complexes deposit in kidney glomeruli.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

function scF6(n){
  const A=axes(n?54:70,38,n?282:500,n?148:168,{xr:[0,12],yr:[0,4],xt:[0,3,6,9,12],yt:[],xlab:'age after birth (months)',ylab:'antibody level'});
  let s=G('a-fade',0,A.s);
  s+=G('a-fade',.3,curve(A,x=>3.5*Math.exp(-x/1.8),{col:'#6A5B47',dash:'5 3'}))+G('a-fade',.6,curve(A,x=>2.7*(1-Math.exp(-x/5.5)),{col:BLUE}));
  s+=G('a-fade',.9,T(A.px(1.5),A.py(2.45),'maternal IgG (blood)','note start f11 halo')+Tc(A.px(7.2),A.py(2.45),'infant’s own IgG',BLUE,11,'lab start halo'));
  const by=n?230:250;
  s+=G('a-fade',1.1,box(n?16:28,by,n?328:584,36,CAT[7],4)
    +T(n?180:320,by+23,n?'Milk SIgA sets colonic RORγt⁺ Tregs (Ramanan 2020)':'Placental FcRn delivers blood IgG; milk SIgA sets offspring colonic RORγt⁺ Tregs (Ramanan 2020)','note mid f12'));
  return {vb:n?slim(by+48):wide(by+50),s};
}

function scF7(n){
  const c=cards(n,[['Genetics & ancestry','Selective IgA deficiency (serum IgA < 0.07 g/L) affects ~1 in 600 Europeans (linked to HLA-B8/DR3/DQ2) versus ~1 in 16,000 in East Asia.'],
   ['Partial IgM rescue','Secretory IgM also uses pIgR and compensates in part, yet Fadlallah et al. (Sci Transl Med 2018) revealed persistent gut dysbiosis and systemic anti-commensal IgG.'],
   ['Clinical associations','Elevated rates of sinopulmonary infections, Giardia lamblia, allergy, coeliac disease and autoimmunity; rare anti-IgA anaphylaxis on blood transfusion.'],
   ['Coeliac testing trap','Standard coeliac screening measures anti-tTG IgA; total serum IgA must be checked in parallel (or anti-tTG IgG used) to avoid false-negative results.']],{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scF7b(n){
  const t=wtable(n,['Aspect','Mouse','Human'],[['Myeloid FcαRI','absent (no CD89)','strong neutrophil ITAM / ITAMi switch'],['Upper-gut SIgA source','heavy hepatocyte bile delivery','local LP plasma cells dominate'],['IgA nephropathy','lacks IgA1 O-glycosylated hinge','Gd-IgA1 immune complexes hurt glomeruli'],['Milk SIgA absorption','gut closes around weaning','minimal gut-to-blood SIgA uptake']],n?[[12,14],[120,16],[238,16]]:[[24,22],[220,28],[430,28]],{y0:30,R:n?352:620});
  const p=para(n?16:24,t.y+14,'Enchained growth and maternal Treg imprinting were discovered in mouse models; tissue FcαRI neutrophil activation and IgA1 nephropathy require human studies or CD89/IgA1-transgenic mice.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

function scF8(n){
  const t=wtable(n,['Year','Who','Finding'],[['1919','Besredka','local gut immunity protects independently of serum antibody'],['1963','Chodirker & Tomasi','IgA is the dominant immunoglobulin of external secretions'],['1972','Williams & Gibbons','SIgA blocks bacterial adherence to mucosal epithelia'],['2013','Cullender et al.','anti-flagellin IgA silences bacterial motility transcription'],['2014','Palm et al.','IgA-seq identifies colitogenic pathobionts in human IBD'],['2017','Moor, Slack et al.','enchained growth clears dividing Salmonella at low density'],['2018','Donaldson et al.','B. fragilis recruits SIgA via CCF to anchor in colonic crypts'],['2020','Ramanan et al.','maternal milk IgA transmits colonic RORγt⁺ Treg set-points']],n?[[10,7],[64,15],[176,22]]:[[24,8],[100,26],[315,38]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

const S=[
 {p:1,title:'An ecological sculptor',draw:scF1,text:"Secretory IgA does not simply coat and discard bacteria. It blocks entry, enchains dividing pathogens, rewrites bacterial gene expression and selectively anchors commensals while keeping the gut wall calm."},
 {p:1,title:'Four luminal jobs',chips:'job',draw:scF2,text:"Secretory IgA neutralises toxins and viruses, excludes dense clumps, enchains dividing daughter cells at low density, and exports breached antigens back to the lumen. Pick a job to inspect its mechanism."},
 {p:1,title:'Agglutination vs enchained growth',draw:scFd,text:"Classical agglutination fails when invading pathogens are sparse (<10⁸/g), because cells rarely collide by diffusion. Moor, Slack et al. (Nature 2017) showed high-affinity SIgA instead cross-links dividing daughter bacteria at septation so rapid growth builds monoclonal chains swept out by peristalsis."},
 {p:1,title:'Stratified mucus exclusion',draw:scF3a,text:"SC glycans tether SIgA–bacteria complexes inside the mobile outer mucus layer while keeping the dense inner MUC2 sheet sterile. Because IgA lacks a C1q-binding site, exclusion clears microbes without complement lysis or neutrophil influx."},
 {p:1,title:'Luminal and intracellular neutralisation',draw:scF3b,text:"SIgA sterically blocks cholera toxin from binding enterocyte GM1 gangliosides in the lumen and intercepts viruses such as rotavirus VP6 inside pIgR endosomes during transcytosis, while exporting breached lamina propria antigens."},
 {p:2,title:'Reprogramming bacteria & SC glycans',draw:scF4,text:"IgA binding alters microbial physiology — silencing flagellin, reshaping Bacteroides carbohydrate metabolism and blocking plasmid conjugation — while SC glycans act as innate decoys."},
 {p:2,title:'IgA-seq and mutualistic anchoring',draw:scF5,text:"Sorting stool bacteria by IgA coating (IgA-seq; Palm et al., Cell 2014; Kau et al., 2015) identifies mucus-invading colitogenic pathobionts in IBD, yet commensal Bacteroides fragilis actively upregulates CCF capsule to recruit SIgA and anchor safely inside colonic crypts (Donaldson et al., Science 2018)."},
 {p:3,title:'Quiet in mucus, fierce in tissue',draw:scF3,text:"IgA stays non-inflammatory in mucus or as a serum monomer delivering FcαRI ITAMi signals. Once microbes breach tissue, IgA complexes cross-link human FcαRI (CD89) on neutrophils to drive potent killing."},
 {p:3,title:'Maternal milk SIgA & imprinting',draw:scF6,text:"Maternal IgG crosses the placenta via FcRn to protect infant blood, while breast-milk SIgA coats the newborn gut lumen (entering human blood minimally). In mice, maternal milk SIgA sets offspring colonic RORγt⁺ Treg proportions across generations (Ramanan et al., Nature 2020)."},
 {p:3,title:'Selective IgA deficiency',draw:scF7,text:"The commonest primary antibody deficiency is often mild thanks to secretory IgM compensation, yet microbiome sequencing reveals persistent dysbiosis and systemic anti-commensal IgG."},
 {p:3,title:'Mouse vs human caveats',draw:scF7b,text:"Because mice lack myeloid FcαRI (CD89) and human IgA1 hinge O-glycans, biliary SIgA flux and tissue IgA pathology differ sharply between mouse models and patients."},
 {p:3,title:'Primary milestones',draw:scF8,text:"Over the past decade, IgA-seq, enchained growth, bacterial transcriptional reprogramming and maternal Treg imprinting have transformed SIgA into a central host–microbiota regulator."}];
const CHIPS={job:{list:JOB.map(v=>v.k),get:()=>jobSel,set:k=>jobSel=k}};
