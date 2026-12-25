/*META
{"title":"Methods in the Lab","eyebrow":"Methods · an animated primer","h1":"How microbiologists culture cells and quantify nucleic acids, proteins and interactions","parts":["Culture","Isolation","Molecules","Single cells"],"foot":"Research-grade primer (Pass 2: MIQE qPCR, quantitative western linearity, SPR/BLI/ITC biophysics, IP-MS controls and bacterial single-cell omics). Typical values vary by organism and protocol; cloning, sequencing, Tn-seq and CRISPR have their own primers.","description":"Aseptic technique and media, streak plates and pure culture, anaerobic methods, enrichment and culturomics, RT-qPCR and MIQE, quantitative western linearity, SPR/BLI/ITC binding assays, RNA-seq, proteomics, IP-MS controls, metabolomics, ChIP-seq, single-cell methods and reporter genes."}
META*/
const OMX=[
 {k:'RNA-seq',steps:['quench /|stabilise','deplete|rRNA','strand cDNA|library','sequence,|DESeq2'],meas:'steady-state transcripts of every gene at once, with strand; dRNA-seq maps transcription start sites and Ribo-seq measures ribosome occupancy',quant:'reads counted per gene and compared across conditions with negative-binomial models (DESeq2, edgeR); at least three biological replicates',pit:'Over 80% of bacterial RNA is rRNA and mRNAs lack poly(A) tails, so rRNA must be depleted; E. coli mRNAs turn over in ≈2–5 min, requiring instant quenching.',note:'mRNA abundance correlates only moderately with protein abundance because translation initiation and proteolysis are independently regulated.'},
 {k:'Proteomics',steps:['lyse,|trypsin','LC|separate','DIA or DDA|MS/MS','database|search'],meas:'global proteome from tryptic peptides, plus post-translational modifications (phosphorylation, acetylation) after enrichment',quant:'label-free (LFQ) compares intensities across runs (DIA improves reproducibility); TMT isobaric tags multiplex up to 18 samples per run, with SPS-MS3 reducing ratio compression',pit:'Low-abundance and hydrophobic membrane proteins are under-sampled; accurate peptide naming requires a matched strain-specific proteome database.',note:'In LC–MS/MS, liquid chromatography separates peptides before electrospray ionisation and fragmentation. A single DIA run on E. coli routinely quantifies ≈2,500–3,000 proteins.'},
 {k:'IP-MS & PL',steps:['pull-down|or TurboID','stringent|wash','tryptic|digest','enrichment|vs control'],meas:'protein–protein interactions: affinity purification–MS (AP-MS/IP-MS) captures stable complexes; proximity labelling (TurboID, APEX2) biotinylates neighbours within ≈10–20 nm',quant:'compare bait against matched untagged-strain, knockout or isotype-IgG controls (≥3 replicates) using volcano plots (FDR) or SAINT probability scoring',pit:'Sticky chaperones, ribosomal proteins and bead binders dominate raw lists; filter against negative controls and CRAPome (Mellacheruvu et al., 2013). Detergent lysis can dissociate weak complexes.',note:'TurboID (Branon et al., 2018; ≈10 min labelling) and APEX2 (1 min) capture transient or membrane-associated partners in live cells, but also label non-interacting bystanders.'},
 {k:'Metabolomics',steps:['cold quench|(<1 s)','extract|metabolites','LC–MS|or NMR','standard|verify'],meas:'small molecules: central-carbon intermediates, amino acids, nucleotides, cofactors, cell-envelope precursors and specialised metabolites',quant:'targeted: chosen panel against ¹³C/¹⁵N internal standards for absolute concentrations; untargeted: thousands of m/z features compared across samples, many unannotated',pit:'Central metabolites turn over in seconds, so filtration and cold-methanol quenching must be instantaneous; medium carry-over and ion suppression distort MS peak areas.',note:'LC–MS offers nanomolar sensitivity; NMR is less sensitive but non-destructive, inherently quantitative and resolves structures. ¹³C-glucose tracing measures pathway flux, not just pool size.'},
 {k:'ChIP-seq',steps:['cross-|link','shear|DNA','tag / Ab|pull-down','sequence,|call peaks'],meas:'genome-wide protein–DNA occupancy: transcription factors, σ factors, RNA polymerase and nucleoid-associated proteins (NAPs)',quant:'enrichment over matched input-DNA and untagged-mock controls; peaks called (e.g. MACS) at tens of bp resolution (ChIP-exo reaches base-pair scale)',pit:'Antibody cross-reactivity makes chromosomal epitope tags (3×FLAG, HA) preferable; formaldehyde captures indirect contacts and hyper-transcribed loci yield phantom peaks.',note:'Binding does not prove regulation: many ChIP peaks leave nearby transcription unchanged. Pairing ChIP-seq with mutant RNA-seq separates direct from indirect regulons.'}];
let omxSel=0;
const BIO=[
 {k:'SPR',h:'Surface plasmon resonance (real-time kinetics)',
  meas:'refractive-index shift (response units, RU) at a gold–buffer interface as analyte binds an immobilised ligand',
  out:'association rate k_on, dissociation rate k_off and equilibrium affinity K_D = k_off / k_on from a multi-concentration global fit',
  pit:'Mass-transport limitation (use low immobilisation R_max and fast flow), heterogeneous ligand orientation, and bulk refractive-index jumps (subtract an empty reference channel).',
  note:'Gold standard for label-free kinetics down to picomolar affinities and small-molecule analytes, but requires microfluidics and purified, aggregate-free samples.'},
 {k:'BLI',h:'Biolayer interferometry (dip-and-read kinetics)',
  meas:'white-light interference shift (nm) at the tip of an optical fibre as analyte thickens the immobilised biolayer',
  out:'k_on, k_off and K_D across 96- or 384-well plates in parallel, without microfluidic channels',
  pit:'Lower sensitivity for small molecules (<1 kDa); bivalent analytes (IgG, dimeric proteins) create avidity artefacts unless immobilised on the tip; check non-specific binding with quenched reference tips.',
  note:'Fluidics-free dipping tolerates crude lysates, serum and detergent-solubilised membrane proteins, making BLI ideal for high-throughput antibody and mutant screening.'},
 {k:'ITC',h:'Isothermal titration calorimetry (in-solution thermodynamics)',
  meas:'differential power (μcal s⁻¹) needed to hold a sample cell at constant temperature as ligand is titrated in',
  out:'enthalpy ΔH, stoichiometry n and K_D directly in one run, giving ΔG = RT ln(K_D) and entropy −TΔS = ΔG − ΔH',
  pit:'High sample consumption (≈10–50 μM macromolecule in cell, 10× ligand in syringe); buffer mismatch creates huge dilution heats (dialyse both in the same buffer); keep Wiseman c = n[M]/K_D between 10 and 500.',
  note:'Completely label-free and immobilisation-free: the only routine method that measures enthalpy, entropy and true solution stoichiometry simultaneously.'}];
let bioSel=0;
function streakDish(cx,cy,R){
  let s=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${AGAR}" stroke="${GLASSE}" stroke-width="1.8"/><circle cx="${cx}" cy="${cy}" r="${R-4}" fill="none" stroke="${GLASSE}" stroke-width=".6" opacity=".7"/>`;
  const rr=rnd(7), dens=[1,.3,.12,.1], k=R/80;
  let prev=null;
  for(let q=0;q<4;q++){const a=q*Math.PI/2, ca=Math.cos(a), sa=Math.sin(a), P=[];
    for(let i=0;i<7;i++){const lx=(-34+i*11)*k, ly=(i%2?-58:-36)*k; P.push([cx+lx*ca-ly*sa, cy+lx*sa+ly*ca]);}
    /* each new streak starts by dragging back through the end of the previous one */
    if(prev)P.unshift([(prev[5][0]+prev[6][0])/2,(prev[5][1]+prev[6][1])/2]);
    s+=`<path d="M${P.map(p=>FX(p[0])+' '+FX(p[1])).join(' L')}" stroke="#B89A5E" stroke-width="1" fill="none" opacity=".7"/>`;
    if(prev)P.shift();
    prev=P;
    for(let i=0;i<P.length-1;i++)for(let t=0;t<1;t+=.08){if(rr()<dens[q]){const x=P[i][0]+(P[i+1][0]-P[i][0])*t, y=P[i][1]+(P[i+1][1]-P[i][1])*t, r=q===3?3.6:q===2?3:2.2;
      s+=`<circle cx="${FX(x)}" cy="${FX(y)}" r="${r}" fill="${COLC}" stroke="${INK}" stroke-width=".5"/>`;}}
  }
  const lab=[[0,-1,'1'],[1,0,'2'],[0,1,'3'],[-1,0,'4']];
  lab.forEach(([dx,dy,l])=>{s+=Tc(FX(cx+dx*R*.22),FX(cy+dy*R*.22+4),l,'#6A5B47',12,'mono mid','600');});
  return s;}
function scL1(n){return introPlate(n,{q:'How do you turn a drop of pond water or a lysate into reproducible quantitative data?',
  belief:'Rigorous microbiology pairs disciplined culture and isolation with calibrated molecular assays — from MIQE-compliant RT-qPCR and linear western blots to real-time binding biophysics, controlled IP-MS and single-cell measurements.',
  items:['Aseptic technique, pure culture and CFU caveats','Defined, selective, differential and anaerobic media','Enrichment, culturomics and the plate count anomaly','RT-qPCR and the MIQE standard','Quantitative western blots and dynamic range','Biophysical binding: SPR, BLI and ITC','Omics workflows and IP-MS controls','Single-cell methods and reporter kinetics'],
  art:(cx,cy)=>streakDish(cx,cy-6,62)+T(cx,cy+76,'a quadrant streak plate','note mid f11'),artH:170});}
function scL2(n){
  return artBullets(n,(cx,cy)=>streakDish(cx,cy,n?84:96)+T(cx,cy+(n?84:96)+20,'streak in order 1 → 4','note mid f11'),220,230,
   [['Aseptic practice','Steam-sterilise media (autoclave 121 °C, 15 psi, 15–20 min; verified with Geobacillus stearothermophilus spore indicators), filter-sterilise heat-labile supplements (0.22 μm), and work in a laminar-flow biosafety cabinet or updraught cone.'],['The streak plate','Sterilise the loop between quadrants so each drag dilutes cells from the previous sector. By quadrants 3–4, isolated CFU form discrete colonies.'],['Pure culture and CFU caveats','A colony represents one colony-forming unit (CFU), not always one cell: chains of S. pneumoniae D39 or clumped bacilli undercount cells unless dispersed. Restreak and verify by microscopy or sequencing.'],['Solid media','Fanny Hesse proposed agar in Koch’s laboratory in 1881 and Julius Petri described his dish in 1887. Agar melts near 85 °C, gels near 40 °C, and resists digestion by most microbes.']],{gap:18});
}
function scL3(n){
  const rows=[['Defined','every ingredient chemically known','M9 + glucose (E. coli); chemically defined medium (CDM) for S. pneumoniae D39 auxotrophy tests'],['Complex','digests of yeast, meat or soy; exact composition varies by batch','LB (amino-acid limited, low sugar); Todd-Hewitt + yeast extract (THY) or tryptic soy broth'],['Selective','inhibits non-target groups while permitting target growth','MacConkey (bile salts, crystal violet inhibit Gram-positives); mannitol salt (7.5% NaCl); CNA blood agar'],['Differential','an indicator distinguishes metabolic or lytic phenotypes','MacConkey (lactose fermenters turn pink via neutral red); blood agar (α-haemolytic S. pneumoniae vs β-haemolytic S. pyogenes)'],['Enrichment','liquid conditions favouring a rare metabolic guild','nitrogen-free medium for N₂ fixers; selenite broth for Salmonella']];
  const t=wtable(n,['Medium','What defines it','Example'],rows,n?[[10,11],[100,16],[226,16]]:[[24,14],[150,34],[390,34]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+12,'Many clinical plates combine selection and differentiation (MacConkey, chromogenic agars). Modern diagnostic laboratories follow plate isolation with MALDI-TOF mass spectrometry of ribosomal proteins or whole-genome sequencing.',n?50:92,'note start f13',17,1);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scL4(n){
  const roll=(cx,cy)=>{let s=`<rect x="${cx-46}" y="${cy-11}" width="86" height="22" rx="11" fill="#DCE6E8" stroke="${GLASSE}" stroke-width="1.4"/><rect x="${cx+38}" y="${cy-13}" width="14" height="26" rx="2" fill="#3A3A3A"/>`;
    [[-30,-5],[-18,4],[-6,-6],[8,5],[20,-4],[-24,6],[14,-7]].forEach(([dx,dy])=>{s+=`<circle cx="${cx+dx}" cy="${cy+dy}" r="2.2" fill="${COLC}" stroke="${INK}" stroke-width=".4"/>`;});return s;};
  const chamber=(cx,cy)=>`<rect x="${cx-56}" y="${cy-22}" width="112" height="44" rx="4" fill="#DCE6E8" stroke="${GLASSE}" stroke-width="1.4"/><rect x="${cx+56}" y="${cy-10}" width="16" height="24" fill="#D8D2C2" stroke="${GLASSE}"/><circle cx="${cx-20}" cy="${cy+4}" r="9" fill="#3A3A3A"/><circle cx="${cx+20}" cy="${cy+4}" r="9" fill="#3A3A3A"/>`;
  const jar=(cx,cy)=>{let s=`<rect x="${cx-26}" y="${cy-24}" width="52" height="48" rx="6" fill="#DCE6E8" stroke="${GLASSE}" stroke-width="1.4"/><rect x="${cx-30}" y="${cy-28}" width="60" height="8" rx="2" fill="#6A5B47"/>`;
    for(let i=0;i<3;i++)s+=`<rect x="${cx-20}" y="${cy-14+i*10}" width="30" height="6" rx="1" fill="${AGAR}" stroke="${GLASSE}" stroke-width=".6"/>`;return s+`<rect x="${cx+13}" y="${cy-14}" width="8" height="28" fill="#F3EEE2" stroke="${INK}" stroke-width=".6"/>`;};
  const redox=(cx,cy)=>tube(cx-20,cy+26,{h:50,fill:'#E7A0B4'})+tube(cx+20,cy+26,{h:50,fill:'#EFE6D2'})+T(cx-34,cy+4,'oxidised','note end f10')+T(cx+34,cy+4,'reduced','note start f10');
  const items=[['Hungate roll tubes','Robert Hungate’s 1950s rumen method: boil medium to drive off O₂, dispense under anoxic N₂/CO₂, seal with gas-tight butyl rubber stoppers, and roll molten agar onto the inner glass wall.',roll],
    ['Anaerobic chambers','A glove box held under N₂ with ≈5% H₂ and 5–10% CO₂. A palladium catalyst scrubs trace O₂ with H₂ to water (<5 ppm O₂); an airlock cycles plates and tubes in and out.',chamber],
    ['Anaerobic jars','A sealed jar holding plates and an O₂-scavenging or H₂/CO₂-generating sachet. Practical for aerotolerant anaerobes and capnophiles, but less strict than a chamber.',jar],
    ['Redox indicators and buffers','Resazurin turns pink (resorufin) above E₀′ ≈ −51 mV and colourless (dihydroresorufin) when reduced. Cysteine, sulfide or Ti(III) citrate lower Eh below −300 mV for strict methanogens.',redox]];
  const c=cards(n,items,{y:20,artH:58});
  const p=para(n?16:24,c.y+10,'Strict anaerobes lack superoxide dismutase or catalase and die after minutes of air, so pre-reduce media before inoculation. Aerotolerant anaerobes such as S. pneumoniae grow in air but lack cytochromes and prefer 5% CO₂.',n?50:92,'note start f13',17,1.2);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:c.s+p.s};
}
function scL5(n){
  const N=n?{s:{x:90,y:36,w:150,t:'environmental|sample'},e:{x:270,y:36,w:150,t:'enrichment|culture',f:PAL.green},i:{x:270,y:116,w:150,t:'isolation|on plates',f:PAL.gold},p:{x:90,y:116,w:150,t:'pure culture',f:PAL.blue},d:{x:90,y:196,w:150,t:'identify|(MALDI-TOF, 16S)',f:PAL.lilac}}
    :{s:{x:74,y:44,w:124,t:'environmental|sample'},e:{x:202,y:44,w:100,t:'enrichment|culture',f:PAL.green},i:{x:322,y:44,w:100,t:'isolation|on plates',f:PAL.gold},p:{x:442,y:44,w:100,t:'pure|culture',f:PAL.blue},d:{x:566,y:44,w:120,t:'identify|(MALDI, 16S)',f:PAL.lilac}};
  let s=G('a-fade',0,flow(N,[['s','e',''],['e','i',''],['i','p',''],['p','d','']]));
  const b=bullets(n?24:30,n?254:110,[['Enrichment','Beijerinck and Winogradsky’s principle: tune electron donor, acceptor, pH or carbon source so a rare guild outgrows competitors, then isolate clones on solid media.'],['The great plate count anomaly','Staley and Konopka (1985): direct microscopic counts of soil or seawater exceed agar colony counts by 100- to 10,000-fold. Often under 1% of cells grow on standard nutrient agar.'],['Growing the uncultured','Slow division, syntrophic partners, dormancy or nutrient shock block growth. Dilution-to-extinction in natural seawater isolated SAR11 (Pelagibacter ubique, Rappé et al., 2002); the iChip diffusion chamber (Nichols et al., 2010) cultures cells in situ in soil.'],['Culturomics','Lagier, Raoult and colleagues (2012–2016) paired hundreds of culture conditions with high-throughput MALDI-TOF MS and 16S sequencing, isolating over 1,000 human gut species, hundreds previously uncultured.']],n?44:88,{d0:.8,gap:18});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scL6(n){
  const A=n?axes(54,40,280,140,{xr:[0,40],yr:[0,1],xt:[[0,'0'],[10,'10'],[20,'20'],[30,'30'],[40,'40']],yt:[],xlab:'PCR cycle',ylab:'fluorescence (a.u.)'})
    :axes(60,40,280,160,{xr:[0,40],yr:[0,1],xt:[[0,'0'],[10,'10'],[20,'20'],[30,'30'],[40,'40']],yt:[],xlab:'PCR cycle',ylab:'fluorescence (a.u.)'});
  const mids=[20.7,24,27.3], cols=['#2F5276','#4F7A3F','#C99A2E'], thr=.12;
  const sig=m=>x=>.95/(1+Math.exp(-(x-m)/1.4));
  let s=A.s+G('a-fade',.2,ln(A.x,FX(A.py(thr)),A.x+A.w,FX(A.py(thr)),'#6A5B47',1,'4 3')+T(A.x+A.w-2,FX(A.py(thr)-5),'threshold','note end f10 halo'));
  mids.forEach((m,i)=>{const ct=m-1.4*Math.log(.95/thr-1);s+=G('a-fade',(.4+i*.2).toFixed(1),curve(A,sig(m),{col:cols[i],n:160})+`<circle cx="${FX(A.px(ct))}" cy="${FX(A.py(thr))}" r="3" fill="${cols[i]}"/>`);});
  s+=G('a-fade',1,T(FX(A.px(17.2)),FX(A.py(.7)),'10⁶','mono end f11')+T(FX(A.px(30.7)),FX(A.py(.7)),'10⁴ copies','mono start f11')+T(FX(A.px(18)),FX(A.py(.03)+0),'Cq','note mid f10 halo'));
  const B=n?axes(54,A.y+A.h+90,280,110,{xr:[2,7],yr:[14,32],xt:[[2,'10²'],[4,'10⁴'],[6,'10⁶']],yt:[[15,'15'],[25,'25']],xlab:'starting copies (log₁₀)',ylab:'Cq'})
    :axes(410,40,190,160,{xr:[2,7],yr:[14,32],xt:[[2,'10²'],[4,'10⁴'],[6,'10⁶']],yt:[[15,'15'],[25,'25']],xlab:'starting copies (log₁₀)',ylab:'Cq'});
  const ct=x=>18+3.32*(6-x);
  s+=G('a-fade',1.2,B.s+curve(B,ct,{col:'#6A5B47',w:1.4,from:2,to:7})+[2,3,4,5,6,7].map(x=>`<circle cx="${FX(B.px(x))}" cy="${FX(B.py(ct(x)))}" r="3.2" fill="#2F5276"/>`).join('')+T(FX(B.px(5.6)),FX(B.py(29)),'slope −3.32','note mid f11 halo')+T(FX(B.px(5.6)),FX(B.py(26.5)),'= 100% efficient','note mid f11 halo'));
  const b=bullets(n?24:30,B.y+B.h+62,[['MIQE standard (Bustin et al., 2009; MIQE 2.0, 2025)','Report primer sequences, amplicon size (75–150 bp), standard-curve slope, R² ≥ 0.98 and efficiency E = 10^(−1/slope) − 1 (90–110%). Use Cq (quantification cycle) rather than Ct.'],['Relative quantification: ΔΔCq vs Pfaffl','Livak & Schmittgen (2001) fold change ≈ 2^(−ΔΔCq) assumes equal ≈100% efficiency for target and reference. When efficiencies differ, use Pfaffl (2001): (1+E_target)^ΔCq_target / (1+E_ref)^ΔCq_ref, with ΔCq = Cq_ctrl − Cq_sample.'],['Essential bacterial RT-qPCR controls','Because bacterial genes lack introns, DNase-treat RNA and run a no-RT control on every sample to detect gDNA carry-over, plus no-template controls (NTC). Normalise to ≥2 validated reference genes (e.g. gyrA, rpoB; avoid 16S rRNA, which is vastly overabundant and growth-rate dependent).'],['Chemistry and digital PCR','SYBR Green binds any dsDNA and requires a single-peak melt curve; TaqMan hydrolysis probes add sequence specificity. Digital PCR (dPCR) partitions templates into thousands of droplets for absolute Poisson counting without standard curves.']],n?44:88,{d0:1.4,gap:18});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scL7(n){
  const A=n?axes(58,40,276,150,{xr:[0,40],yr:[0,1.05],xt:[[0,'0'],[10,'10'],[20,'20'],[30,'30'],[40,'40']],yt:[[0,'0'],[1,'max']],xlab:'total lysate loaded (μg)',ylab:'measured signal'})
    :axes(64,40,316,170,{xr:[0,40],yr:[0,1.05],xt:[[0,'0'],[10,'10'],[20,'20'],[30,'30'],[40,'40']],yt:[[0,'0'],[1,'max']],xlab:'total lysate loaded (μg)',ylab:'measured signal'});
  const lin=x=>x/40;
  const flu=x=>.96*(1-Math.exp(-x/52))/(1-Math.exp(-40/52));
  const sat=x=>.98*(1-Math.exp(-x/7.5));
  let s=A.s+G('a-fade',.2,`<rect x="${FX(A.px(15))}" y="${A.y}" width="${FX(A.px(40)-A.px(15))}" height="${A.h}" fill="${PAL.rose}" opacity=".22"/>`
    +T(FX(A.px(27.5)),A.y+16,'ECL / housekeeping','note mid f10 halo')+T(FX(A.px(27.5)),A.y+30,'saturated zone','note mid f10 halo'));
  s+=G('a-fade',.4,curve(A,lin,{col:'#6A5B47',w:1.3,dash:'4 3'})+curve(A,flu,{col:BLUE,w:2.2})+curve(A,sat,{col:RED,w:2.2}));
  const lx=n?A.x+6:404, ly=n?A.y+A.h+58:62;
  const leg=[['ideal linear response','#6A5B47','4 3'],['near-IR fluorescence / TPN',BLUE,''],['ECL film / housekeeping',RED,'']];
  s+=G('a-fade',.9,leg.map(([t,c,d],i)=>`<path d="M${lx} ${ly+i*22-4} h22" stroke="${c}" stroke-width="2.2"${d?` stroke-dasharray="${d}"`:''}/>`+T(lx+28,ly+i*22,t,'note start f11')).join(''));
  const by=n?ly+leg.length*22+20:A.y+A.h+60;
  const b=bullets(n?24:30,by,[['Linear dynamic range','Enhanced chemiluminescence (ECL) on film saturates above ≈10–15 μg lysate, compressing real fold changes. Near-infrared fluorescence (CCD/laser scanners) stays linear across 3–4 orders of magnitude.'],['Total-protein normalisation (TPN)','Abundant housekeeping proteins (GAPDH, β-actin, GroEL) saturate before low-abundance targets enter the linear range and often shift under stress. Stain-free or Revert total-protein membrane stains normalise across the whole lane.'],['Empirical load verification','Before comparing conditions, run a 2-fold lysate dilution series (e.g. 2–32 μg) and pick a load where both target and total-protein signals fall strictly on the linear slope.'],['Antibody and transfer validation','Validate every antibody with a knockout or depletion strain (e.g. Δgene in E. coli or S. pneumoniae D39), verify apparent molecular weight, and check transfer efficiency for very large or hydrophobic membrane proteins.']],n?44:88,{d0:1.2,gap:18});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scL8(n){
  const m=BIO[bioSel];
  const art=(cx,cy)=>{
    const w=n?240:300, h=n?102:112, x=cx-w/2+14, y=cy-h/2-14;
    if(bioSel===0||bioSel===1){
      const A=axes(x,y,w,h,{xr:[0,100],yr:[0,1],xt:[[0,'0'],[45,'wash'],[100,'100']],yt:[],xlab:'time (s)',ylab:bioSel===0?'response (RU)':'shift (nm)'});
      const assoc=(Amax,k)=>t=>Amax*(1-Math.exp(-k*t));
      const diss=(Amax,k,kd)=>t=>Amax*(1-Math.exp(-k*45))*Math.exp(-kd*(t-45));
      const c1=t=>t<=45?assoc(.92,.09)(t):diss(.92,.09,.025)(t);
      const c2=t=>t<=45?assoc(.62,.055)(t):diss(.62,.055,.025)(t);
      const c3=t=>t<=45?assoc(.34,.03)(t):diss(.34,.03,.025)(t);
      return A.s+ln(FX(A.px(45)),A.y,FX(A.px(45)),A.y+A.h,'#6A5B47',1,'4 3')
        +curve(A,c1,{col:BLUE,w:2.1})+curve(A,c2,{col:GREEN,w:1.8})+curve(A,c3,{col:'#C99A2E',w:1.6})
        +T(FX(A.px(22)),A.y+14,'k_on','note mid f11 halo')+T(FX(A.px(74)),A.y+14,'k_off','note mid f11 halo');
    }
    const A=axes(x,y,w,h,{xr:[0,2.5],yr:[0,1],xt:[[0,'0'],[1,'1'],[2,'2']],yt:[],xlab:'molar ratio [L]/[M]',ylab:'−ΔH (kcal mol⁻¹)'});
    const iso=r=>.9/(1+Math.exp((r-1)/.16));
    return A.s+ln(FX(A.px(1)),A.y,FX(A.px(1)),A.y+A.h,'#6A5B47',1,'4 3')
      +curve(A,iso,{col:BLUE,w:2.2})
      +[.15,.35,.55,.75,.95,1.15,1.35,1.65,2.0,2.3].map(r=>`<circle cx="${FX(A.px(r))}" cy="${FX(A.py(iso(r)))}" r="2.6" fill="${BLUE}"/>`).join('')
      +T(FX(A.px(1.06)),A.y+14,'n = 1','mono start f11 halo')+T(FX(A.px(1.85)),FX(A.py(.42)),'slope → K_D','note mid f11 halo');
  };
  return explorer(n,{h:m.h,sub:m.k,rows:[['Measures',m.meas],['Parameters',m.out],['Pitfalls & controls',m.pit]],note:m.note,art,artH:n?172:184},{y:20});
}
function scL9(n){
  const o=OMX[omxSel];
  const art=(cx,cy)=>{const w=n?134:124, dx=n?164:152, N={};o.steps.forEach((t,i)=>{N['n'+i]=n?{x:cx+(i%2?1:-1)*dx/2,y:cy+(i<2?-34:34),w,t,fs:12,f:i===3?PAL.blue:'#EFE6D2'}:{x:cx+(i-1.5)*dx,y:cy,w,t,fs:12,f:i===3?PAL.blue:'#EFE6D2'};});
    return flow(N,[['n0','n1',''],['n1','n2',''],['n2','n3','']]);};
  return explorer(n,{h:o.k,rows:[['Measures',o.meas],['Quantification & controls',o.quant],['Pitfalls',o.pit]],note:o.note,art,artH:n?128:70},{y:20});
}
function scL10(n){
  const mm=(cx,cy)=>{let s=`<rect x="${cx-70}" y="${cy+12}" width="140" height="12" fill="#A9C4DC" opacity=".6"/>`;
    for(let i=0;i<6;i++){const x=cx-60+i*24;s+=`<rect x="${x-5}" y="${cy-24}" width="10" height="36" fill="#EFE6D2" stroke="${GLASSE}" stroke-width=".8"/>`+`<rect x="${x-3.5}" y="${cy-22}" width="7" height="13" rx="3.5" fill="#4F7A3F"/><rect x="${x-3.5}" y="${cy-8}" width="7" height="13" rx="3.5" fill="#A9C49A"/>`;}
    return s;};
  const fish=(cx,cy)=>{let s=`<rect x="${cx-60}" y="${cy-22}" width="120" height="44" rx="4" fill="#14181A"/>`;
    [[-36,-8,'#E7A99B'],[-8,6,'#7FD08A'],[20,-6,'#7FD08A'],[40,8,'#E7A99B']].forEach(([dx,dy,c])=>{s+=`<rect x="${cx+dx-12}" y="${cy+dy-6}" width="24" height="12" rx="6" fill="${c}" opacity=".85"/>`;});return s;};
  const flowc=(cx,cy)=>{let s=`<rect x="${cx-8}" y="${cy-26}" width="16" height="52" fill="#DCE6E8" stroke="${GLASSE}"/>`;
    [-18,-4,10].forEach(d=>{s+=`<rect x="${cx-3}" y="${cy+d-4}" width="6" height="9" rx="3" fill="#4F7A3F"/>`;});
    return s+`<line x1="${cx-60}" y1="${cy-4}" x2="${cx-10}" y2="${cy-4}" stroke="#2F5276" stroke-width="2"/>`+`<line x1="${cx+10}" y1="${cy-4}" x2="${cx+50}" y2="${cy-16}" stroke="#7FD08A" stroke-width="1.4" stroke-dasharray="3 2"/><line x1="${cx+10}" y1="${cy-4}" x2="${cx+54}" y2="${cy-2}" stroke="#7FD08A" stroke-width="1.4" stroke-dasharray="3 2"/>`;};
  const split=(cx,cy)=>{let s='';const C=['#2F5276','#4F7A3F','#8A6FA8','#C99A2E'];
    for(let r=0;r<3;r++)for(let c=0;c<3;c++){const x=cx-48+c*32, y=cy-18+r*14;s+=`<rect x="${x}" y="${y}" width="28" height="10" rx="2" fill="#EFE6D2" stroke="${INK}" stroke-width=".5"/><rect x="${x+2}" y="${y+2}" width="7" height="6" fill="${C[r]}"/><rect x="${x+10}" y="${y+2}" width="7" height="6" fill="${C[c]}"/><rect x="${x+18}" y="${y+2}" width="7" height="6" fill="${C[(r+c)%4]}"/>`;}
    return s;};
  const items=[['Microfluidics and the mother machine','Cells grow in dead-end channels ≈1 μm wide fed by flowing medium. In the mother machine (Wang, Jun et al., 2010), the old-pole cell is tracked for hundreds of generations to quantify adder size control and ageing.',mm],
    ['FISH and smFISH','Fluorescent oligonucleotide probes hybridise to 16S/23S rRNA for taxon identification in situ. Single-molecule FISH (smFISH) tiles ≈30–48 probes per gene to count individual mRNA molecules per cell.',fish],
    ['Flow cytometry and FACS','Cells pass single-file through focused lasers at thousands of events per second, recording forward/side scatter and fluorescence. FACS sorts rare subpopulations, such as antibiotic persisters or promoter-active mutants.',flowc],
    ['Bacterial single-cell RNA-seq','Demanding because each bacterium holds only ≈1,000–5,000 mRNAs without poly(A) tails. Split-pool barcoding (PETRI-seq, Blattman et al., 2020; microSPLiT, Kuchina et al., 2021) and droplet probe capture (ProBac-seq, BacDrop, 2023) now profile tens of thousands of cells.',split]];
  const c=cards(n,items,{y:20,artH:58});
  const p=para(n?16:24,c.y+10,'Population averages mask bimodal gene expression, antibiotic persisters, competence heterogeneity in B. subtilis and S. pneumoniae, and asymmetric pole inheritance.',n?50:92,'note start f13',17,1.2);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:c.s+p.s};
}
function scL11(n){
  const A=n?axes(54,40,280,140,{xr:[0,90],yr:[0,90],xt:[[0,'0'],[30,'30'],[60,'60'],[90,'90']],yt:[],xlab:'time after induction (min)',ylab:'signal (a.u.)'})
    :axes(70,40,280,160,{xr:[0,90],yr:[0,90],xt:[[0,'0'],[30,'30'],[60,'60'],[90,'90']],yt:[],xlab:'time after induction (min)',ylab:'signal (a.u.)'});
  const mat=tau=>t=>t-tau*(1-Math.exp(-t/tau));
  let s=A.s+G('a-fade',.3,curve(A,t=>t,{col:'#6A5B47',w:1.4,dash:'4 3'})+curve(A,mat(8),{col:'#4F7A3F'})+curve(A,mat(40),{col:'#C99A2E'}));
  s+=G('a-fade',.8,[['protein made','#6A5B47','4 3',88],['sfGFP (τ ≈ 8 min)','#4F7A3F','',76],['slow RFP (τ ≈ 40 min)','#C99A2E','',64]].map(([t,c,d,v])=>`<path d="M${FX(A.px(3))} ${FX(A.py(v)-4)} h22" stroke="${c}" stroke-width="2"${d?` stroke-dasharray="${d}"`:''}/>`+T(FX(A.px(3)+28),FX(A.py(v)),t,'note start f11')).join(''));
  const right=[['lacZ','β-galactosidase cleaves ONPG to yellow o-nitrophenol (Miller units, 1972) or X-gal to insoluble blue indigo on plates. High sensitivity, but requires lysis for quantitative assays.'],['Luciferase (luxCDABE)','From Photorhabdus or Vibrio: encodes enzyme and aldehyde substrate for real-time luminescence without additions. Needs O₂ and FMNH₂/ATP, so signal couples transcription to metabolic state.']];
  const low=[['Fluorescent proteins','GFP from Aequorea victoria (Chalfie et al., 1994) forms its chromophore autocatalytically, but requires O₂ and maturation time: superfolder GFP (Pédelacq et al., 2006) matures in ≈6–8 min, whereas many red FPs take 40–60 min.'],['Dynamic and anaerobic reporters','Wild-type GFP is long-lived (diluted mainly by cell division), so it reports cumulative expression; C-terminal ssrA tags (LVA, AAV) shorten half-life for dynamic tracking. Under anoxia, flavin-binding FbFPs (2007) or fluorogen-binding FAST tags (Plamont et al., 2016) replace GFP.']];
  let b;
  if(n)b=bullets(24,A.y+A.h+60,right.concat(low),44,{d0:1,gap:18});
  else{const r=bullets(410,52,right,28,{d0:1,gap:28,nonum:1});const lo=bullets(30,Math.max(r.y,A.y+A.h+60),low,88,{d0:1.4,gap:28,nonum:1});b={s:r.s+lo.s,y:lo.y};}
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
const S=[
 {p:1,title:'From sample to data',draw:scL1,text:"Laboratory microbiology begins with keeping cultures pure and ends with calibrated measurements of nucleic acids, proteins, metabolites and binding interactions. This primer covers culture and isolation, then the core molecular, biophysical and single-cell methods used at the bench."},
 {p:1,title:'Pure culture',draw:scL2,text:"Since Robert Koch’s laboratory in the 1880s, microbiology has relied on pure cultures grown from isolated colony-forming units. Aseptic practice excludes contaminants, while recognising that chain-forming bacteria such as S. pneumoniae can produce one colony from several linked cells."},
 {p:1,title:'Media',draw:scL3,text:"Media are formulated for a specific question. Defined media test biosynthetic requirements, complex media maximise growth rate, and selective and differential media isolate and distinguish taxa before confirmation by MALDI-TOF mass spectrometry or sequencing."},
 {p:1,title:'Growing anaerobes',draw:scL4,text:"Strict anaerobes, including most gut bacteria and all methanogens, die or arrest in air. Robert Hungate’s roll tubes, palladium-catalysed anaerobic chambers, anaerobic jars and resazurin redox buffers keep oxygen out from sampling to plating."},
 {p:2,title:'Enrichment and the uncultured majority',draw:scL5,text:"Enrichment culture selects for rare metabolic guilds, a principle established by Beijerinck and Winogradsky. Yet under 1% of environmental cells typically form colonies on standard agar — the great plate count anomaly — which dilution-to-extinction, iChip diffusion chambers and culturomics are steadily overcoming."},
 {p:3,title:'RT-qPCR and the MIQE standard',draw:scL6,text:"Quantitative PCR tracks amplification in real time so that tenfold more starting template crosses the exponential threshold ≈3.32 cycles earlier. Reproducible RT-qPCR follows the MIQE guidelines: verify 90–110% primer efficiency, use Pfaffl correction when efficiencies differ, run no-RT controls against bacterial genomic DNA, and normalise to at least two validated reference genes."},
 {p:3,title:'Quantitative western blots and linearity',draw:scL7,text:"A western blot is only quantitative inside its linear dynamic range. Chemiluminescence on film and abundant housekeeping controls saturate at routine lysate loads, compressing real differences; near-infrared fluorescence, a two-fold dilution curve and total-protein membrane normalisation preserve linearity."},
 {p:3,title:'Biophysical binding: SPR, BLI and ITC',chips:'bio',draw:scL8,text:"Measuring affinity and kinetics requires label-free biophysics. Pick a method to compare surface plasmon resonance and biolayer interferometry — which resolve association and dissociation rates in real time — against isothermal titration calorimetry, which measures enthalpy, entropy and stoichiometry directly in solution."},
 {p:3,title:'Omics and IP-MS controls',chips:'omx',draw:scL9,text:"High-throughput molecular assays profile transcripts, proteomes, protein interactomes, metabolites and DNA binding sites genome-wide. Pick a method to see its workflow, quantitative controls — including untagged controls and CRAPome filtering for IP-MS — and common artefacts."},
 {p:4,title:'Single cells',draw:scL10,text:"Clonal bacterial populations are heterogeneous. Microfluidic mother machines, single-molecule FISH, flow cytometry and bacterial single-cell RNA-seq resolve persisters, bistable switches and competence states that bulk averages erase."},
 {p:4,title:'Reporter genes',draw:scL11,text:"Reporter fusions convert promoter activity into colour, light or fluorescence, but every reporter filters the underlying signal. Fluorescent proteins lag behind transcription during oxygen-dependent chromophore maturation and accumulate unless destabilised with ssrA tags, while FbFP and FAST tags enable anaerobic imaging."}];
const CHIPS={bio:{list:BIO.map(b=>b.k),get:()=>bioSel,set:k=>bioSel=k},omx:{list:OMX.map(o=>o.k),get:()=>omxSel,set:k=>omxSel=k}};
