/*META
{"title":"What IgA Does","eyebrow":"Immunology · an animated primer","h1":"Sculpting the microbiota and blocking pathogens without inflaming the gut","parts":["At the surface","The microbiota","Tissue and deficiency"],"foot":"Research-grade primer (Pass 2: primary literature and current debates). Drawings are schematic; prevalence figures vary by ancestry.","description":"Neutralisation, immune exclusion, enchained growth, bacterial transcriptional reprogramming, IgA-seq and mutualistic anchoring, FcαRI ITAMi/ITAM signalling, maternal SIgA imprinting, and selective IgA deficiency."}
META*/
const JOB=[
 {k:'Neutralise',rows:[['Mechanism','secretory IgA (SIgA) blocks adhesins, toxins or viral entry proteins in mucus and inside endosomes during polymeric immunoglobulin receptor (pIgR) transcytosis'],['Example','blocks cholera toxin B-subunit binding to GM1 and neutralises rotavirus VP6 intracellularly'],['Extra twist','secretory component (SC) and Fc N/O-glycans also act as decoy ligands for bacterial lectins independently of the antigen-binding (Fab) site']]},
 {k:'Exclude',rows:[['Mechanism','cross-links dense microbes into aggregates trapped in the outer mucus layer'],['Limit','classical agglutination requires high bacterial density so cells collide by diffusion'],['Outcome','cleared by peristalsis and mucociliary flow without epithelial contact']]},
 {k:'Enchain growth',rows:[['Mechanism','binds rapidly dividing bacteria and tethers daughter cells together at septation (Moor et al., 2017)'],['Why it matters','works at low pathogen densities where classical agglutination fails, and blocks conjugative plasmid transfer'],['Evidence','oral Salmonella vaccine in mice; forces monoclonal clumps cleared in stool']]},
 {k:'Excrete & sample',rows:[['Mechanism','lamina propria dimeric IgA binds breached antigens and pIgR exports the complex back into the lumen'],['Retrograde sampling','SIgA–antigen complexes bind Dectin-1 / transferrin receptor on M cells for controlled Peyer’s patch sampling'],['Outcome','clears tissue antigen quietly while updating mucosal immunity']]}];
let jobSel=0;
function dimF(x,y,a=0){return `<g transform="rotate(${a} ${x} ${y})">`+[-1,1].map(d=>`<path d="M${x+d*3} ${y} h${d*8} l${d*7} -6 M${x+d*11} ${y} l${d*7} 6" stroke="${BLUE}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join('')+`<circle cx="${x}" cy="${y}" r="3" fill="${CAT[2]}" stroke="${INK}"/></g>`;}
function scF1(n){return introPlate(n,{q:'The gut holds trillions of bacteria. How does IgA control pathogens and shape commensals without triggering colitis?',
  belief:'Secretory IgA (SIgA) does far more than passively block attachment. It enchains dividing bacteria, rewrites bacterial gene expression, helps selected commensals anchor in mucus, and — via maternal milk — sets long-term neonatal regulatory T-cell (Treg) thresholds.',
  items:['Four jobs at the surface','Physical modes: block, clump, enchain','Reprogramming bacteria and innate glycan binding','IgA-seq and mutualistic anchoring','FcαRI (CD89): quiet in lumen, active in tissue','Maternal SIgA imprinting and IgA deficiency'],
  art:(cx,cy)=>[[-34,-8,20],[34,-6,-20],[0,26,90]].map(([x,y,a])=>blob(cx+x*1.7,cy+y*1.2,20,9,CAT[1])).join('')+dimF(cx,cy-8)+dimF(cx-26,cy+16,55)+dimF(cx+26,cy+16,-55),artH:130});}
function scF2(n){const c=JOB[jobSel];return explorer(n,{h:c.k,sub:'a mechanism of secretory IgA',rows:c.rows,note:'These mechanisms act in parallel: high-affinity IgA enchains fast-dividing pathogens, while polyreactive SIgA and its glycans buffer dense commensal communities.'},{y:32});}
function scFd(n){
  const W=n?320:190,H=150,P=[0,1,2].map(i=>n?[20,24+i*216]:[22+i*203,24]);
  const heads=['Block attachment','Clump','Enchain'],caps=['IgA covers adhesins or toxins so microbes cannot bind epithelial cells.','At high density, IgA links colliding microbes into mucus-trapped clumps.','At low density, IgA ties daughter cells together as they divide, clearing clones intact.'];
  let s='';
  P.forEach(([x,y],i)=>{const cx=x+W/2,cells=[0,1,2,3].map(k=>box(FX(x+8+k*(W-16)/4),y+H-30,FX((W-16)/4-3),30,CAT[0],4)).join('');
    let g=badge(x+10,y+2,i+1)+T(x+26,y+7,heads[i],'lab start f14')+cells;
    if(i===0)g+=rodCell2(cx,y+64,44,11,{fill:CAT[1]})+dimF(cx-38,y+64)+dimF(cx+38,y+64)+dimF(cx,y+91);
    if(i===1)g+=rodCell2(cx-35,y+50,34,9,{fill:CAT[1]})+rodCell2(cx+35,y+50,34,9,{fill:CAT[1]})+rodCell2(cx,y+92,34,9,{fill:CAT[1]})+dimF(cx,y+50)+dimF(cx-20,y+72,50)+dimF(cx+20,y+72,-50);
    if(i===2)g+=[0,1,2,3].map(k=>rodCell2(cx,y+36+k*21,40,7,{fill:CAT[1]})).join('')+[0,1,2].map(k=>dimF(cx+(k%2?-10:10),y+46.5+k*21,90)).join('');
    s+=G('a-fade',(.2+i*.4).toFixed(1),g+wrap(caps[i],n?46:27).map((l,j)=>T(x+4,y+H+18+j*16,l,'note start f12')).join(''));});
  return {vb:n?slim(P[2][1]+H+58):wide(24+H+88),s};
}
function scF4(n){
  const c=cards(n,[['Flagellin down-regulation','Anti-flagellin IgA binds motile gut bacteria and triggers transcriptional repression of flagellar genes, immobilising bacteria without killing them (Cullender et al., 2013).'],
   ['Metabolic remodelling','Monoclonal IgA against Bacteroides thetaiotaomicron alters expression of polysaccharide utilisation loci (PULs) and outer-membrane proteins (Peterson et al., 2007; Rollenske et al., 2021).'],
   ['Blocking gene transfer','By enchaining bacteria and sterically separating donor and recipient cells, luminal IgA sharply reduces conjugative plasmid transfer in the gut (Slack lab).'],
   ['Innate glycan binding','Heavy N- and O-glycans on SC and IgA bind bacterial lectins independently of the Fab region; conversely, Streptococcus pneumoniae CbpA (SpsA) hijacks human pIgR/SC to invade epithelia.']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scF5(n){
  const c=cards(n,[['IgA-seq and pathobionts','Sorting stool bacteria by IgA coating and sequencing them (IgA-seq; Palm et al., 2014; Kau et al., 2015) showed that heavily IgA-coated taxa are enriched for mucus-invading, colitogenic microbes in inflammatory bowel disease (IBD) and malnutrition.'],
   ['Mutualistic anchoring','IgA is not purely exclusionary: Bacteroides fragilis expresses commensal colonisation factors (CCF) that remodel its capsule to recruit host IgA and anchor itself in colonic crypt mucus (Donaldson et al., 2018).'],
   ['Polyreactive vs specific','Natural T-independent IgA binds conserved glycans across many commensals; T-dependent Peyer’s patch (PP) germinal-centre (GC) IgA targets specific strains and can drive evolutionary antigenic drift in vivo.'],
   ['Ecological feedback','IgA-deficient mice and humans show altered microbial composition, increased bacterial translocation to mesenteric lymph nodes, and compensatory systemic IgG against commensals.']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scF3(n){
  const t=wtable(n,['','Secretory IgA (lumen)','IgA complexes (tissue)','IgG (tissue)'],[['Complement','no C1q binding','no classical pathway','IgG1/IgG3 strong'],['Receptor','few phagocytes in lumen','FcαRI (CD89) ITAM activation','FcγR activation'],['Outcome','quiet exclusion & sculpting','NETosis, reactive oxygen species (ROS), ADCC, cytokines','phagocytosis & lysis']],n?[[10,11],[100,14],[190,14],[280,13]]:[[24,18],[160,24],[335,24],[500,20]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Human FcαRI (CD89, absent in mice) is a dual switch: monomeric serum IgA induces inhibitory immunoreceptor tyrosine-based activation motif (ITAMi) signalling (via SHP-1) to keep myeloid cells quiet, whereas IgA immune complexes cross-link FcαRI to trigger potent neutrophil activation (including antibody-dependent cellular cytotoxicity [ADCC]). In IgA nephropathy, galactose-deficient IgA1 (Gd-IgA1) forms immune complexes that deposit in kidney glomeruli.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scF6(n){
  const A=axes(n?60:70,40,n?276:500,n?150:170,{xr:[0,12],yr:[0,4],xt:[0,3,6,9,12],yt:[],xlab:'months after birth',ylab:'antibody (schematic)'});
  let s=G('a-fade',0,A.s);
  s+=G('a-draw',.3,curve(A,x=>3.5*Math.exp(-x/1.5),{col:'#6A5B47'}))+G('a-draw',.7,curve(A,x=>2.6*(1-Math.exp(-x/6)),{col:BLUE}));
  s+=G('a-fade',1,T(A.px(1.6),A.py(2.2),'maternal IgG in blood','note start f12 halo')+T(A.px(7),A.py(2.35),'the infant’s own IgG','note start f12 halo'));
  const b=bullets(n?24:30,n?250:270,[['Two compartments','Maternal IgG crosses the placenta via the neonatal Fc receptor (FcRn) to protect infant blood; colostrum and milk deliver SIgA to the infant gut lumen (little enters human blood).'],
   ['Matched to the mother’s gut','Entero-mammary homing populates the lactating breast with IgA plasma cells primed against the mother’s own gut microbes.'],
   ['Multigenerational Treg imprinting','In mice, maternal milk IgA sets the fraction of colonic RORγt⁺ Tregs in offspring — a non-genetic trait transmitted across generations (Ramanan et al., 2020).']],n?44:88,{d0:1.2,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scF7(n){
  const c=cards(n,[['Genetics and ancestry','Selective IgA deficiency (serum IgA < 0.07 g/L) affects ~1 in 500–700 people of European ancestry (linked to the human leukocyte antigen [HLA]-B8/DR3/DQ2 haplotype) but only ~1 in 15,000–18,000 in East Asia.'],
   ['Imperfect IgM compensation','Secretory IgM uses pIgR and compensates in part, so most people are well — yet Fadlallah et al. (2018) showed gut dysbiosis and systemic anti-commensal IgG still persist.'],
   ['Disease associations','Higher risk of Giardia and sinopulmonary infections, allergy, coeliac disease and autoimmunity; rare anaphylaxis to IgA-containing blood products.'],
   ['Diagnostic trap','Coeliac disease is screened with anti-tissue transglutaminase (tTG) IgA, so total serum IgA must be measured alongside it; otherwise IgA-deficient patients test falsely negative.']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scF8(n){
  const t=wtable(n,['Year','Who','Finding'],[['1919','Besredka','local gut immunity can protect independently of serum antibody'],['1963','Chodirker and Tomasi','IgA is the predominant immunoglobulin in human secretions'],['1972','Williams and Gibbons','SIgA blocks attachment of oral streptococci to epithelia'],['2013','Cullender et al.','anti-flagellin IgA transcriptionally silences bacterial motility'],['2014','Palm et al.','IgA-seq identifies colitogenic pathobionts in human IBD'],['2017','Moor et al.','enchained growth clears dividing Salmonella at low density'],['2018','Donaldson et al.','B. fragilis recruits IgA via CCF to anchor in colonic crypts'],['2020','Ramanan et al.','maternal milk IgA sets multigenerational RORγt⁺ Treg levels']],n?[[10,7],[62,15],[176,22]]:[[24,8],[100,26],[310,40]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
const S=[
 {p:1,title:'An ecological sculptor',draw:scF1,text:"Secretory IgA does not simply coat and discard bacteria. It blocks entry, enchains dividing pathogens, rewrites bacterial gene expression and selectively anchors commensals while keeping the gut wall calm."},
 {p:1,title:'Four luminal jobs',chips:'job',draw:scF2,text:"Secretory IgA neutralises toxins and viruses, excludes dense clumps, enchains dividing daughter cells at low density, and exports breached antigens back to the lumen. Pick a job to inspect its mechanism."},
 {p:1,title:'Block, clump, enchain',draw:scFd,text:"Classical agglutination fails when pathogens are sparse, because cells rarely collide. Enchained growth solves this: SIgA binds a bacterium and tethers its daughters at division so the whole clone is swept out."},
 {p:2,title:'Reprogramming bacteria and innate glycans',draw:scF4,text:"IgA binding actively alters microbial physiology — silencing flagellin, reshaping Bacteroides carbohydrate metabolism and blocking plasmid conjugation — while SC glycans act as innate decoys (sometimes hijacked by pneumococcus)."},
 {p:2,title:'IgA-seq and mutualistic anchoring',draw:scF5,text:"IgA-seq revealed a paradox: heavy IgA coating marks colitogenic pathobionts, yet commensals such as Bacteroides fragilis actively recruit host IgA via CCF to secure a niche in colonic crypt mucus."},
 {p:3,title:'Quiet in mucus, potent in tissue',draw:scF3,text:"IgA is quiet only in the lumen or as a serum monomer delivering FcαRI ITAMi signals. Once bacteria breach the barrier, IgA immune complexes cross-link human FcαRI (CD89) on neutrophils to trigger fierce inflammation."},
 {p:3,title:'Maternal SIgA and imprinting',draw:scF6,text:"Maternal IgG protects the newborn’s blood while milk SIgA guards the gut. Beyond passive defence, maternal milk IgA imprints the offspring’s colonic RORγt⁺ Treg set-point across generations in mice."},
 {p:3,title:'Selective IgA deficiency',draw:scF7,text:"The commonest primary antibody deficiency is often clinically mild because secretory IgM compensates in part, yet microbiome profiling reveals persistent dysbiosis and elevated systemic IgG against gut bacteria."},
 {p:3,title:'Primary milestones',draw:scF8,text:"Over the past decade, IgA-seq, enchained growth, bacterial transcriptional reprogramming and maternal Treg imprinting have transformed IgA from a passive barrier coat into an active host–microbiota regulator."}];
const CHIPS={job:{list:JOB.map(v=>v.k),get:()=>jobSel,set:k=>jobSel=k}};
