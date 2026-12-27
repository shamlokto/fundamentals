/*META
{"title":"Class Switching and Effector Functions","eyebrow":"Immunology · an animated primer","h1":"Loop-extrusion CSR, Fc glycosylation, hexameric IgG, IgG4 arm-exchange and TRIM21","parts":["Classes & structures","Loop-extrusion CSR","Fc effectors & glycans","Species and history"],"foot":"Research-grade primer (Pass 2: primary literature, cryo-EM structures and Fc glycoengineering). Serum levels are adult human reference ranges.","description":"Asymmetric cryo-EM IgM pentamers, IgG4 Fab-arm exchange, cohesin loop-extrusion CSR with 53BP1-Shieldin, Fc N297 afucosylation and sialylation, hexameric IgG C1q recruitment, FcRn engineering, cytosolic TRIM21, and human vs mouse IgG subclasses."}
META*/
function scC1(n){return introPlate(n,{q:'How does an antibody’s constant region fine-tune complement, phagocytes, half-life and even intracellular viral destruction?',
  belief:'Effector function is far richer than five static isotypes: cohesin loop extrusion aligns switch regions for deletional class-switch recombination (CSR), crystallisable fragment (Fc) N297 afucosylation tunes antibody-dependent cellular cytotoxicity (ADCC) 10–100-fold, IgG assembles into hexamers to recruit C1q, IgG4 swaps antigen-binding (Fab) arms in vivo, and cytosolic TRIM21 destroys antibody-coated viruses inside cells.',
  items:['Asymmetric IgM, boomerang SIgA & IgG4 arm exchange','Cohesin loop-extrusion CSR & 53BP1–Shieldin','Fc receptors & N297 Fc glycosylation (afucosylation)','Hexameric IgG & C1q complement geometry','FcRn recycling, biologics & cytosolic TRIM21','Human vs mouse IgG subclasses & milestones'],
  art:(cx,cy)=>['IgM','IgG','IgA','IgE'].map((t,i)=>{const x=cx-117+i*60;return box(x,cy-14,54,28,CAT[i],4)+T(x+27,cy+5,t,'mono mid f12');}).join('')+T(cx,cy+40,'same V region,','note mid f12')+T(cx,cy+56,'engineered C effector','note mid f12'),artH:120});}
function scC2(n){
  const rows=[['IgM','asymmetric pentamer + J chain (+ serum AIM/CD5L in 50° gap; cryo-EM 2020)','~1.5','potent C1q fixer; decavalent avidity'],
   ['IgD','monomer (long flexible hinge)','~0.03','co-expressed on naive B cells; mucosal basophil arming'],
   ['IgG1–4','monomer (IgG4 undergoes Fab-arm exchange → bispecific monovalent)','~12','main serum antibody; neonatal Fc receptor (FcRn)-recycled; crosses placenta'],
   ['IgA1–2','monomer (blood); asymmetric boomerang dimer + secretory component (SC; secretions)','~3','mucosal guard & microbiota sculptor'],
   ['IgE','monomer (rigid bent Fcε3–4)','trace','ultra-high affinity (Kd ~0.1 nM) for FcεRI on mast cells']];
  const t=wtable(n,['Class','Modern structural form','mg/mL','Key role'],rows,n?[[10,5],[58,12],[160,6],[214,16]]:[[24,6],[85,26],[320,8],[395,29]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Two major structural updates: (1) serum IgM is not a symmetric 5-pointed star — cryo-electron microscopy (cryo-EM; Li et al., Science 2020) shows a pentagon with a 50° gap occupied by J chain and AIM/CD5L; (2) human IgG4 dynamically swaps half-molecules in vivo (Fab-arm exchange), becoming functionally monovalent and non-cross-linking — prominent after allergen immunotherapy and repeated mRNA boosts.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scC3(n){
  const W=n?360:640, y=n?60:70, x0=n?14:30;
  const genes=['VDJ','μ','δ','γ3','γ1','α1','γ2','γ4','ε','α2'];
  const gw=n?29:52, gap=n?4:8;
  let s=G('a-fade',0,ln(x0,y,W-x0,y,INK,1.2));
  genes.forEach((g,i)=>{const x=x0+i*(gw+gap);s+=G('a-pop',(.1+i*.06).toFixed(2),box(x,y-12,gw,24,i===0?CAT[0]:(g==='γ1'?CAT[2]:CAT[6]),3)+T(x+gw/2,y+5,g,'mono mid '+(n?'f10':'f12')));});
  s+=G('a-fade',.9,T(x0,y+34,'human IGH constant locus (cohesin aligns Sμ with target Sx)','note start f12'));
  const y2=y+80;
  const after=['VDJ','γ1','α1','γ2','γ4','ε','α2'];
  let r=ln(x0,y2,x0+after.length*(gw+gap)-gap+6,y2,INK,1.2);
  after.forEach((g,i)=>{const x=x0+i*(gw+gap);r+=box(x,y2-12,gw,24,i===0?CAT[0]:(i===1?CAT[2]:CAT[6]),3)+T(x+gw/2,y2+5,g,'mono mid '+(n?'f10':'f12'));});
  const cx=x0+after.length*(gw+gap)+(n?34:40), cr=n?19:20;
  r+=`<circle cx="${cx}" cy="${y2}" r="${cr}" fill="none" stroke="${INK}" stroke-dasharray="3 2"/>`+T(cx,y2+4,n?'μδγ3':'μ δ γ3','mono mid f10');
  s+=G('a-fade',1.2,r+T(x0,y2+34,n?'after IgG1: μ, δ, γ3 excised as switch circle':'after IgG1: μ, δ, γ3 excised as a switch circle; sequential switching (e.g., IgG1 → IgE) remains possible','note start f12'));
  const it=[['Cohesin loop extrusion & R-loops','Cytokine-induced germline transcription opens G-rich switch regions into stable R-loops (ssDNA exposed for activation-induced cytidine deaminase [AID]) while cohesin extrudes the 3′ regulatory region (3′RR) to align donor Sμ and acceptor Sx in deletional orientation (Zhang, Alt et al., Nature 2019).'],
   ['53BP1–Shieldin enforces NHEJ','Double-strand breaks at Sμ and Sx are protected from end resection by 53BP1–RIF1–Shieldin so classical non-homologous end joining (NHEJ) joins them productively rather than inverting or deleting via homologous recombination.'],
   ['Sequential switching','High-affinity IgE rarely switches directly from IgM; it usually arises via sequential switching (IgM → IgG1 memory B cell → IgE) to inherit affinity-matured V regions.']];
  const b=bullets(n?24:30,y2+62,it,n?44:88,{d0:1.4,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
const CYT=[
 {k:'IL-4 / IL-13',rows:[['Source','T helper 2 (Th2) and T follicular helper (Tfh2/Tfh13) cells (Tfh13 drives high-affinity anaphylactic IgE; Gowthaman et al., Science 2019)'],['Human','IgG4 and IgE (via STAT6)'],['Mouse','IgG1 and IgE'],['Clinical note','dupilumab (anti-IL-4Rα) blocks this axis in asthma and atopic dermatitis']]},
 {k:'IFN-γ',rows:[['Source','Th1, natural killer (NK) and Tfh1 cells'],['Human','favours IgG1 and IgG3 (plus T-bet⁺ B cells)'],['Mouse','IgG2a (IgG2c in C57BL/6)'],['Setting','viral and intracellular bacterial infections']]},
 {k:'TGF-β (αvβ8)',rows:[['Source','activated locally by dendritic-cell (DC) integrin αvβ8 in Peyer’s patches & isolated lymphoid follicles (ILFs)'],['Human','IgA1 and IgA2 (APRIL boosts colonic IgA2)'],['Mouse','IgA and IgG2b'],['Setting','mucosal tissues, coupled with retinoic acid']]},
 {k:'IL-21',rows:[['Source','Tfh and T peripheral helper (Tph) cells'],['Human','drives IgG1, IgG3 and Blimp-1 plasma-cell differentiation; suppresses IgE in mice'],['Mouse','co-operates with IL-4/interferon-γ (IFN-γ) and sustains germinal-centre (GC) B-cell proliferation'],['Setting','T–B border and germinal centres']]}];
let cytSel=0;
function scC4(n){const c=CYT[cytSel];return explorer(n,{h:c.k,sub:'cytokine directing germline switch transcription',rows:c.rows,note:'Recall from Primer LX (Roco et al., 2019): most CSR occurs at the T–B border before germinal-centre entry, requiring CD40L + NF-κB alongside cytokine-driven STAT/SMAD germline transcripts.'},{y:32});}
function scC5(n){
  const items=[['FcγR activating vs inhibitory balance','Activating receptors (FcγRI, FcγRIIA, FcγRIIIA) signal via immunoreceptor tyrosine-based activation motifs (ITAMs); FcγRIIB is the sole inhibitory FcγR (immunoreceptor tyrosine-based inhibition motif [ITIM] → SHIP1). The activating-to-inhibitory (A/I) ratio sets the threshold for phagocytosis and ADCC.'],
   ['N297 Fc glycosylation (critical!)','Every IgG CH2 domain carries a biantennary glycan at Asn297. Loss of core fucose (afucosylation) boosts FcγRIIIA affinity 10–100-fold — driving potent NK ADCC (used in obinutuzumab) but also severe inflammation in dengue antibody-dependent enhancement (ADE) and COVID-19. Terminal α2,6-sialylation shifts IgG toward anti-inflammatory activity.'],
   ['FcεRI & FcαRI','Mast-cell/basophil FcεRI binds IgE at Kd ~0.1 nM; human myeloid FcαRI (CD89, absent in mice) toggles between inhibitory ITAMi (monomeric IgA) and activating ITAM (IgA immune complexes).'],
   ['Polymorphisms matter','FcγRIIA H131R (IgG2 binding in pneumococcal immunity) and FcγRIIIA V158F (NK ADCC efficacy of rituximab/trastuzumab) directly alter clinical outcomes.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scC6(n){
  const rows=[['IgM','very strong (single surface-bound pentamer undergoes staple-like bend exposing C1q site)'],['IgG3','strongest IgG (long 62-aa hinge gives high Fab reach)'],['IgG1','strong once Fc regions assemble into hexamers'],['IgG2','weak unless densely arrayed on repeating polysaccharides'],['IgG4','none (Fab-arm exchange prevents dense arrays; weak C1q site)'],['IgA, IgE','none by classical pathway (IgA can engage lectin/alternative routes weakly)']];
  const t=wtable(n,['Human class','Classical-pathway complement (C1q)'],rows,n?[[10,12],[140,22]]:[[24,18],[220,44]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Hexameric IgG discovery (Diebolder et al., Science 2014; Ugurlar et al., 2018): IgG does not bind C1q as a lone monomer. Antigen-bound IgG molecules diffuse laterally in the membrane to assemble non-covalent Fc hexamers that dock the 6-headed C1q bouquet — explaining why antigen density, epitope height and membrane fluidity dictate complement lysis (and enabling HexaBody engineered antibodies).',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scC7(n){
  const items=[['FcRn pH-dependent recycling','Endothelial and myeloid cells pinocytose IgG and albumin; at endosomal pH ~6.0, FcRn binds IgG Fc (His310/His435) and recycles it to pH 7.4 blood — giving IgG1/2/4 a ~21-day half-life (IgG3 ~7 days due to Arg435).'],
   ['Placental transport & engineering','FcRn transports maternal IgG across syncytiotrophoblasts. Half-life-extended monoclonal antibodies (mAbs; YTE/LS mutations, e.g., nirsevimab for infant respiratory syncytial virus [RSV]) last ~3–6 months; FcRn blockers (efgartigimod, rozanolixizumab) rapidly deplete pathogenic autoantibodies in myasthenia gravis.'],
   ['TRIM21 — intracellular antibody immunity','Non-enveloped viruses (adenovirus, rotavirus, norovirus) enter the cytosol still coated with IgG/IgA/IgM. The cytosolic Fc receptor and E3 ubiquitin ligase TRIM21 binds Fc, targets the virion to the proteasome and triggers NF-κB/IRF3 antiviral signalling (James lab).'],
   ['Antibody-dependent enhancement (ADE)','Sub-neutralising, afucosylated anti-dengue IgG cross-links FcγRIIIA/IIA on myeloid cells, enhancing viral entry and cytokine storm — a key hurdle in dengue vaccine design.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scC8(n){
  const rows=[['Subclasses','IgG1, IgG2, IgG3, IgG4','IgG1, IgG2a (or IgG2c in C57BL/6), IgG2b, IgG3'],
   ['High A/I & C1q fixers','IgG1 and IgG3','IgG2a/c and IgG2b'],
   ['Low A/I / inhibitory-biased','IgG2 and IgG4 (Fab-arm exchange)','IgG1 (no Fab-arm exchange)'],
   ['Anti-carbohydrate bias','IgG2 (FcγRIIA-H131 dependent)','IgG3 (forms self-associating cooperative arrays)'],
   ['FcγR & FcαRI','FcγRIIA, FcγRIIIB (GPI-linked on neutrophils), FcαRI','FcγRIV (no IIA, no IIIB, no FcαRI)']];
  const t=wtable(n,['','Human','Mouse'],rows,n?[[10,12],[120,16],[240,16]]:[[24,22],[225,31],[440,28]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Human and mouse IgG subclasses diverged independently after speciation: never equate mouse IgG1 with human IgG1. Moreover, human neutrophils use FcγRIIA, glycosylphosphatidylinositol (GPI)-linked FcγRIIIB and FcαRI whereas mice rely on FcγRIII/IV, so therapeutic mAb effector testing requires humanised FcγR mice.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scC9(n){
  const rows=[['1959–69','Porter; Edelman','antibody chain and domain structure (Nobel 1972)'],
   ['1978','Honjo and Kataoka','class switching deletes intervening constant-region DNA'],
   ['1989','Simister and Mostov','FcRn cloned (confirming Brambell’s 1964 recycling hypothesis)'],
   ['2007','van der Neut Kolfschoten et al.','human IgG4 Fab-arm exchange generates bispecific antibodies in vivo'],
   ['2010','Mallery, James et al.','cytosolic Fc receptor TRIM21 neutralises viruses inside cells'],
   ['2014','Diebolder et al.','antigen-bound IgG assembles into ordered Fc hexamers to bind C1q'],
   ['2019–20','Zhang/Alt; Li et al.','cohesin loop extrusion in CSR; cryo-EM asymmetric IgM pentamer']];
  const t=wtable(n,['Year','Who','Finding'],rows,n?[[10,7],[66,14],[176,22]]:[[24,8],[100,24],[310,38]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
const S=[
 {p:1,title:'Same binding, engineered effector',draw:scC1,text:"Constant regions are not passive handles. Loop-extrusion CSR, Fc N297 glycosylation, hexameric C1q assembly, IgG4 arm exchange and cytosolic TRIM21 turn one specificity into a precision effector toolkit."},
 {p:1,title:'Modern structures of the five classes',draw:scC2,text:"Cryo-EM showed serum IgM is an asymmetric pentamer housing J chain and AIM/CD5L in a 50° gap, while human IgG4 dynamically swaps Fab arms in vivo to become functionally monovalent."},
 {p:2,title:'Cohesin loop-extrusion CSR',draw:scC3,text:"Germline transcription opens R-loops for AID while cohesin extrudes the 3′ regulatory region to align Sμ and target switch regions; 53BP1–Shieldin blocks end resection to enforce deletional NHEJ."},
 {p:2,title:'Cytokines and Tfh13',chips:'cyt',draw:scC4,text:"Cytokines select target switch regions via germline transcription at the T–B border — including Tfh13-driven IL-4/IL-13 directing high-affinity anaphylactic IgE."},
 {p:3,title:'Fc receptors and N297 glycosylation',draw:scC5,text:"FcγR activating-to-inhibitory ratios and human FcγR polymorphisms govern effector potency, while core afucosylation of the conserved N297 Fc glycan boosts FcγRIIIA ADCC affinity 10–100-fold."},
 {p:3,title:'Hexameric IgG and complement',draw:scC6,text:"IgG recruits the six-headed C1q bouquet only after assembling into ordered Fc hexamers on an antigenic surface — explaining why antigen density and geometry govern complement fixation."},
 {p:3,title:'FcRn engineering and TRIM21',draw:scC7,text:"FcRn pH-dependent recycling underpins half-life-extended mAbs and autoantibody-depleting drugs, while cytosolic TRIM21 intercepts antibody-coated non-enveloped viruses inside cells and sends them to the proteasome."},
 {p:4,title:'Human vs mouse IgG & FcRs',draw:scC8,text:"Mouse and human IgG subclasses and myeloid Fc receptors evolved independently (mice lack FcγRIIA, FcγRIIIB, FcαRI and IgG4 arm exchange), requiring humanised FcγR models for translational antibody work."},
 {p:4,title:'Primary milestones',draw:scC9,text:"From Porter/Edelman and Honjo to IgG4 Fab-arm exchange (2007), TRIM21 (2010), hexameric IgG (2014) and cohesin CSR / IgM cryo-EM (2019–20), antibody effector biology now drives rational therapeutic design."}];
const CHIPS={cyt:{list:CYT.map(c=>c.k),get:()=>cytSel,set:k=>cytSel=k}};
