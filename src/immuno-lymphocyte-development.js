/*META
{"title":"Lymphocyte Development","eyebrow":"Immunology · an animated primer","h1":"Bone-marrow and thymic checkpoints, kinetic lineage choice, mimetic cells and tolerance","parts":["B-cell development","Thymic T-cell journey","Central & mimetic tolerance","Species and history"],"foot":"Research-grade primer (Pass 2: primary literature and current debates). Includes 2022–2025 thymic mimetic-cell and regulatory-T-cell tolerance advances.","description":"Bone-marrow B-cell checkpoints and BTK, receptor editing vs deletion and anergy, follicular/MZ/B-1 and ABC subsets, thymic cortex-to-medulla T-cell development, kinetic CD4/CD8 choice, two-step tTreg commitment, AIRE, FEZF2 and post-AIRE thymic mimetic cells."}
META*/
function scD1(n){
  return introPlate(n,{
    q:'How does the body test random receptors against thousands of organs inside bone marrow and one small thymus?',
    belief:'Random V(D)J assembly creates massive self-reactivity by default. Bone-marrow light-chain editing rescues self-reactive B cells, thymocytes use signal persistence to choose CD4 versus CD8, and post-AIRE medullary epithelial cells become “mimetic cells” mirroring peripheral tissues.',
    items:['Bone-marrow B-cell checkpoints & BTK','Receptor editing vs deletion & anergy','Follicular, MZ, B-1 & ABC subsets','Thymic cortex-to-medulla T-cell map','Kinetic CD4/CD8 & two-step tTregs','AIRE, FEZF2 & thymic mimetic cells'],
    art:(cx,cy)=>blob(cx-58,cy,28,24,CAT[0])+T(cx-58,cy+5,'B','lab mid f14')
      +blob(cx+58,cy,28,24,CAT[1])+T(cx+58,cy+5,'T','lab mid f14')
      +T(cx-58,cy+42,'bone marrow','note mid f12')+T(cx+58,cy+42,'thymus','note mid f12'),
    artH:120});
}

/* Plate 2: NEW pure SVG diagram (<60 words) — Bone-marrow B-cell checkpoints */
function scD2(n){
  let s='';
  const stages=[
    ['Pro-B','IGH VDJ','Igα/β',CAT[6]],
    ['Large pre-B','pre-BCR','VpreB/λ5',CAT[0]],
    ['Small pre-B','IGK / IGL','RAG on',CAT[2]],
    ['Immature B','IgM⁺','self test',CAT[1]],
    ['Mature B','IgM⁺IgD⁺','BAFF-R',CAT[3]]];
  if(!n){
    s+=G('a-fade',0,`<rect x="18" y="34" width="468" height="168" rx="12" fill="${PAL.sand}" opacity=".5"/>`
      +`<rect x="500" y="34" width="122" height="168" rx="12" fill="${PAL.blue}" opacity=".25"/>`
      +T(252,54,'Bone marrow','cname mid f14')+T(561,54,'Spleen','cname mid f14'));
    const xs=[74,190,308,424,561];
    stages.forEach(([st,l1,l2,f],i)=>{
      const x=xs[i];
      s+=G('a-pop',(.2+i*.15).toFixed(2),blob(x,114,34,26,f)+T(x,112,st,'lab mid f11')+T(x,127,l1,'mono mid f10')+T(x,158,l2,'note mid f11'));
      if(i<4)s+=G('a-fade',(.3+i*.15).toFixed(2),arw(x+38,114,xs[i+1]-38,114,{w:1.5,blue:i===1||i===3}));
    });
    /* BTK checkpoint & XLA block under Large pre-B */
    s+=G('a-fade',.9,T(190,178,'BTK burst','mono mid f10')
      +inh(190,224,190,192,{})+Tc(190,238,'BTK loss → XLA arrest',RED,11,'note mid'));
    return {vb:wide(256),s};
  }
  stages.forEach(([st,l1,l2,f],i)=>{
    const y=38+i*66;
    s+=G('a-fade',(.15*i).toFixed(2),`<rect x="18" y="${y-22}" width="324" height="48" rx="9" fill="${i<4?PAL.sand:PAL.blue}" opacity=".35"/>`
      +blob(70,y+2,38,20,f)+T(70,y+6,st,'lab mid f11')
      +T(130,y-2,l1,'mono start f11')+T(130,y+14,l2,'note start f11')
      +(i===1?Tc(246,y+6,'BTK (XLA ⊣)',RED,10,'mono start'):''));
    if(i<4)s+=G('a-fade',(.15*i+.1).toFixed(2),arw(70,y+24,70,y+42,{w:1.4,blue:i===1}));
  });
  return {vb:slim(352),s};
}

/* Plate 3: B-cell molecular checkpoint table */
function scD3(n){
  const rows=[
   ['Pro-B (PAX5/EBF1)','IGH D–J then V–DJ via cohesin loop extrusion','Igα/Igβ only'],
   ['Large pre-B','μ chain paired with surrogate VpreB + λ5; BTK burst','pre-BCR'],
   ['Small pre-B','IL-7R drops; FOXO1 turns RAG1/2 back on; IGK → IGL','intracellular μ'],
   ['Immature B','tested on marrow self antigens (editing vs deletion)','surface IgM'],
   ['T1/T2 → Mature','splenic survival set by BAFF–BAFF-R + tonic BCR','IgM and IgD']];
  const t=wtable(n,['Stage','Molecular checkpoint','Surface'],rows,n?[[10,11],[104,19],[256,11]]:[[24,18],[184,42],[476,20]],{y0:30,R:n?352:620});
  const p=para(n?16:24,t.y+14,'Loss of Bruton’s tyrosine kinase (BTK) blocks human B-cell genesis at the pre-BCR checkpoint (X-linked agammaglobulinaemia). In the spleen, limited BAFF culls anergic self-reactive transitional clones.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

/* Plate 4: NEW pure SVG diagram (<60 words) — Self-antigen test: receptor editing vs deletion vs anergy */
function scD4(n){
  const N=n?{
    i:{x:180,y:38,w:248,t:'self-reactive immature IgM⁺ B|(55–75% of nascent marrow B)',f:CAT[0]},
    e:{x:180,y:126,w:248,t:'1. Receptor editing (RAG on):|new Jκ or λ swaps specificity',f:CAT[1]},
    d:{x:92,y:222,w:156,t:'2. Edit fails →|clonal deletion',f:PAL.rose},
    a:{x:268,y:222,w:156,t:'3. Soluble self →|anergy (IgM↓)',f:CAT[5]}}
  :{
    i:{x:150,y:118,w:228,t:'self-reactive immature|IgM⁺ B (55–75% nascent)',f:CAT[0]},
    e:{x:476,y:46,w:236,t:'1. Receptor editing (RAG):|new Jκ / λ rescues clone ✓',f:CAT[1]},
    d:{x:476,y:122,w:236,t:'2. Membrane self, edit fails:|clonal deletion (apoptosis)',f:PAL.rose},
    a:{x:476,y:198,w:236,t:'3. Soluble self antigen:|anergy (IgM↓, loses BAFF)',f:CAT[5]}};
  const E=n?[['i','e','',{blue:1}],['e','d','',{red:1}],['e','a','',{}]]
    :[['i','e','',{blue:1}],['i','d','',{red:1}],['i','a','',{}]];
  let s=G('a-fade',0,flow(N,E));
  const fy=n?276:252;
  s+=G('a-fade',.7,T(n?180:320,fy,n?'Editing rescues 25–50% of mature B cells':'Editing rescues 25–50% of mature B cells; ~20% weak self-reactivity remains','note mid f12'));
  return {vb:n?slim(fy+18):wide(fy+20),s};
}

/* Plate 5: Mature B-cell subsets & ABCs explorer (0 narrow overlap!) */
const BSUB=[
 {h:'Follicular B cells',rows:[
  ['Niche','lymph-node and spleen follicles; recirculating'],
  ['Signals','tonic BCR + BAFF-R; low Notch2'],
  ['Targets','T-dependent proteins and conjugate vaccines'],
  ['Output','germinal centres, memory B cells & BM LLPCs']],
  note:'Main precursors for affinity-matured IgG and IgA.'},
 {h:'Marginal-zone (MZ) B cells',rows:[
  ['Niche','splenic marginal sinus (human IgM⁺CD27⁺ recirculate)'],
  ['Signals','Notch2–DLL1 + high CR2 (CD21) and TLRs'],
  ['Targets','blood-borne encapsulated bacteria & TI-2 glycans'],
  ['Output','rapid plasmablast wave & antigen shuttle to FDCs']],
  note:'Splenectomy removes MZ defence against pneumococci.'},
 {h:'B-1 cells & ABCs',rows:[
  ['Mouse B-1','fetal-liver serosal B-1a (natural IgM) & B-1b'],
  ['ABCs','T-bet⁺ CD11c⁺ CXCR5⁻ B cells (TLR7/9 + IFN-γ)'],
  ['Clinical','ABCs expand in ageing, malaria, viral & SLE flares']],
  note:'T-bet⁺ ABCs drive extrafollicular lupus autoantibodies.'}];
let bsubSel=0;
function scD5(n){
  const c=BSUB[bsubSel];
  return explorer(n,{h:c.h,sub:'mature B-cell pool',rows:c.rows,note:c.note},{y:32});
}

/* Plate 6: NEW pure SVG diagram (<60 words) — Thymic cortex-to-medulla T-cell journey */
function scD6(n){
  let s='';
  if(!n){
    /* Left: Cortex (DN1-4 -> pre-TCR -> DP on β5t+ cTEC); Right: Medulla (CCR7 -> AIRE+/mimetic mTEC & DC -> SP CD4/CD8 + tTreg) */
    s+=G('a-fade',0,`<rect x="20" y="28" width="296" height="232" rx="14" fill="${PAL.blue}" opacity=".25"/>`
      +`<rect x="330" y="28" width="290" height="232" rx="14" fill="${PAL.lilac}" opacity=".32"/>`
      +ln(323,28,323,260,'#6A5B47',1.2,'5 4')
      +T(168,50,'Thymic cortex','cname mid f15')+T(475,50,'Thymic medulla','cname mid f15'));
    /* Cortex steps */
    s+=G('a-fade',.2,box(42,70,114,36,CAT[6],5)+T(99,86,'DN1–3 (Notch1)','mono mid f10')+T(99,100,'TCRβ VDJ','note mid f10')
      +arw(160,88,186,88,{w:1.5})
      +box(190,70,108,36,CAT[3],5)+T(244,86,'β-selection','mono mid f10')+T(244,100,'pre-TCR (pTα)','note mid f10')
      +arw(244,110,200,144,{w:1.5})
      +blob(136,172,46,28,CAT[0])+T(136,170,'DP (CD4⁺CD8⁺)','mono mid f10')+T(136,184,'TCRα VJ','note mid f10')
      +box(208,154,94,38,PAL.teal,5)+T(255,171,'β5t⁺ cTEC','mono mid f10')+T(255,185,'positive test','note mid f10')
      +arw(184,172,204,172,{w:1.4})
      +Tc(136,226,'>90% die by neglect',RED,11,'note mid'));
    /* CCR7 crossing CMJ to Medulla */
    s+=G('a-fade',.6,arw(284,132,366,104,{w:1.9,blue:1})+T(324,100,'CCR7','mono mid f10 halo')
      +box(372,72,154,42,PAL.gold,5)+T(449,91,'AIRE⁺ / mimetic mTEC','mono mid f10')+T(449,105,'+ thymic cDC1/2','note mid f10')
      +arw(404,118,358,162,{w:1.5,red:1})+Tc(354,182,'deleted ✕',RED,11,'note mid')
      +arw(464,118,464,158,{w:1.6,blue:1})
      +blob(464,184,38,20,CAT[2])+T(464,188,'Foxp3⁺ tTreg','mono mid f10')
      +arw(512,118,566,158,{w:1.7,blue:1})
      +blob(566,184,42,20,CAT[1])+T(566,188,'SP CD4 / CD8','mono mid f10')
      +T(520,234,'exit via S1PR1 to blood','note mid f11'));
    return {vb:wide(276),s};
  }
  /* Narrow: Cortex on top, Medulla below */
  s+=G('a-fade',0,`<rect x="16" y="20" width="328" height="172" rx="12" fill="${PAL.blue}" opacity=".25"/>`
    +T(180,40,'1. Thymic cortex','cname mid f14')
    +box(28,54,132,34,CAT[6],5)+T(94,75,'DN1–3: TCRβ VDJ','mono mid f10')
    +arw(164,71,192,71,{w:1.4})
    +box(196,54,136,34,CAT[3],5)+T(264,75,'pre-TCR β-select','mono mid f10')
    +arw(220,92,150,118,{w:1.4})
    +blob(106,138,54,22,CAT[0])+T(106,142,'DP: TCRα VJ','mono mid f10')
    +arw(164,138,198,138,{w:1.4})
    +box(202,120,128,36,PAL.teal,5)+T(266,142,'β5t⁺ cTEC (+sel)','mono mid f10')
    +Tc(180,178,'>90% die by neglect',RED,11,'note mid'));
  s+=G('a-fade',.5,arw(180,194,180,222,{w:1.8,blue:1})+T(224,212,'CCR7 → medulla','mono start f10')
    +`<rect x="16" y="226" width="328" height="156" rx="12" fill="${PAL.lilac}" opacity=".32"/>`
    +T(180,246,'2. Thymic medulla','cname mid f14')
    +box(68,258,224,34,PAL.gold,5)+T(180,279,'AIRE⁺ / mimetic mTEC + DCs','mono mid f10')
    +arw(110,296,68,326,{w:1.4,red:1})+Tc(68,346,'deleted ✕',RED,11,'note mid')
    +arw(180,296,180,324,{w:1.5,blue:1})+blob(180,344,40,18,CAT[2])+T(180,348,'tTreg','mono mid f10')
    +arw(250,296,292,324,{w:1.6,blue:1})+blob(292,344,42,18,CAT[1])+T(292,348,'CD4/CD8','mono mid f10'));
  return {vb:slim(396),s};
}

/* Plate 7: NEW pure SVG diagram (<60 words) — Kinetic signalling model: CD4 (ThPOK) vs CD8 (RUNX3) */
function scD7(n){
  const N=n?{
    dp:{x:180,y:40,w:236,t:'positively selected DP|drops CD8 → CD4⁺CD8ˡᵒ',f:CAT[0]},
    c4:{x:92,y:152,w:156,t:'MHC-II persists:|GATA3 / ThPOK|→ CD4⁺ helper',f:CAT[1]},
    c8:{x:268,y:152,w:156,t:'MHC-I stops + IL-7:|RUNX3 switch|→ CD8⁺ CTL',f:CAT[2]}}
  :{
    dp:{x:144,y:106,w:216,t:'positively selected DP|drops CD8 → CD4⁺CD8ˡᵒ',f:CAT[0]},
    c4:{x:474,y:54,w:244,t:'MHC-II: TCR signal persists|→ GATA3 & ThPOK → CD4⁺',f:CAT[1]},
    c8:{x:474,y:162,w:244,t:'MHC-I: TCR signal drops|+ IL-7 → RUNX3 → CD8⁺',f:CAT[2]}};
  const E=[['dp','c4','',{blue:1}],['dp','c8','',{}]];
  let s=G('a-fade',0,flow(N,E));
  if(!n){
    s+=G('a-fade',.6,inh(462,84,462,132,{})+inh(486,132,486,84,{})+Tc(500,112,'ThPOK ⊣ ⊢ RUNX3',RED,11,'mono start','600'));
    return {vb:wide(210),s};
  }
  s+=G('a-fade',.6,Tc(180,214,'reciprocal switch: ThPOK ⊣ RUNX3 and RUNX3 ⊣ ThPOK',RED,11,'note mid'));
  return {vb:slim(234),s};
}

/* Plate 8: Thymic affinity spectrum & two-step tTreg commitment (<60 words, fixed narrow label spacing!) */
function scD8(n){
  const x0=n?18:56, x1=n?342:584, y=64, w=x1-x0;
  const z=[
    [0,.27,n?'neglect':'death by neglect',PAL.grey],
    [.27,.58,n?'positive':'positive selection',CAT[1]],
    [.58,.80,n?'tTreg':'tTreg / agonist',CAT[2]],
    [.80,1,n?'deleted':'clonal deletion',PAL.rose]];
  let s='';
  z.forEach(([a,b,lab,f],i)=>{
    s+=G('a-pop',(.15+i*.15).toFixed(2),box(x0+a*w,y-20,(b-a)*w,40,f,0)+T(x0+(a+b)/2*w,y+4,lab,'mono mid f10'));
  });
  s+=G('a-fade',.7,arw(x0,y+36,x1,y+36,{w:1.5})+T((x0+x1)/2,y+56,'self peptide–MHC TCR signal strength','note mid f12'));
  /* Two-step tTreg commitment flow underneath */
  const N=n?{
    s1:{x:180,y:164,w:252,t:'Step 1: agonist self-TCR|→ CD25⁺Foxp3⁻ precursor',f:CAT[2]},
    s2:{x:180,y:242,w:252,t:'Step 2: IL-2 / STAT5 → Foxp3|+ CNS2 (TSDR) demethylation',f:CAT[1]}}
  :{
    s1:{x:176,y:172,w:244,t:'Step 1: agonist self-TCR|→ CD25⁺Foxp3⁻ precursor',f:CAT[2]},
    s2:{x:468,y:172,w:252,t:'Step 2: IL-2 / STAT5 → Foxp3|+ CNS2 (TSDR) demethylation',f:CAT[1]}};
  s+=G('a-fade',.9,flow(N,[['s1','s2','',{blue:1}]]));
  return {vb:n?slim(284):wide(218),s};
}

/* Plate 9: NEW pure SVG diagram (<60 words) — AIRE, FEZF2 and post-AIRE thymic mimetic cells */
function scD9(n){
  const N=n?{
    m:{x:180,y:40,w:236,t:'immature mTEC|(RANK / CD40 licensed)',f:PAL.sand},
    a:{x:180,y:120,w:236,t:'AIRE & FEZF2 unlock|silent peripheral genes',f:PAL.gold},
    p:{x:180,y:204,w:246,t:'post-AIRE mimetic cells:|tuft, gut, muscle, skin TFs',f:PAL.lilac},
    d:{x:180,y:288,w:246,t:'antigen handover to thymic|cDC1/2 → deletion or tTreg',f:PAL.teal}}
  :{
    m:{x:154,y:56,w:224,t:'immature mTEC|(RANK / CD40 licensed)',f:PAL.sand},
    a:{x:470,y:56,w:244,t:'AIRE & FEZF2 unlock|silent peripheral genes',f:PAL.gold},
    p:{x:470,y:156,w:252,t:'post-AIRE mimetic cells:|POU2F3, HNF4, SOX8, MYOG',f:PAL.lilac},
    d:{x:154,y:156,w:236,t:'handover to thymic cDC1/2|→ deletion or tTreg',f:PAL.teal}};
  let s=G('a-fade',0,flow(N,[['m','a',''],['a','p','',{blue:1}],['p','d','',{blue:1}]]));
  const fy=n?338:212;
  s+=G('a-fade',.7,Tc(n?180:320,fy,n?'AIRE loss → APECED; Foxp3 loss → IPEX (Nobel 2025)':'AIRE loss → APECED (APS-1); Foxp3 loss → IPEX (2025 Nobel Prize)',RED,11,'note mid'));
  return {vb:n?slim(fy+18):wide(fy+20),s};
}

/* Plate 10: Layered central & peripheral tolerance cards */
function scD10(n){
  const items=[
   ['AIRE & FEZF2 division','AIRE releases paused RNA Pol II across thousands of tissue-restricted genes in mTECs, while FEZF2 activates a distinct antigen set; biallelic AIRE loss causes human APECED / APS-1.'],
   ['Thymic mimetic cells (2022)','Michelson, Benoist and Mathis (Cell 2022) showed post-AIRE mTECs co-opt lineage factors (POU2F3, HNF4, MYOG) to differentiate into thymic tuft, enterocyte, microfold and muscle-like mimetic cells.'],
   ['Foxp3 & 2025 Nobel Prize','Loss of Foxp3 ablates Tregs and causes fatal multi-organ autoimmunity (mouse scurfy; human IPEX). Brunkow, Ramsdell and Sakaguchi shared the 2025 Nobel Prize for regulatory T-cell tolerance.'],
   ['Peripheral B-cell brakes','Roughly 20% of mature human naive B cells remain weakly autoreactive, restrained by T-cell absence of help, BAFF limits, inhibitory CD22/FcγRIIB and germinal-centre Tfr cells.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

/* Plate 11: B-cell vs T-cell development synthesis table */
function scD11(n){
  const rows=[
   ['Primary organ','bone marrow (+ spleen T1/T2)','thymus (cortex → medulla)'],
   ['Commitment TF','E2A, EBF1 and PAX5','Notch1, TCF1, GATA3 and BCL11B'],
   ['First-chain test','pre-BCR (μ + VpreB/λ5) → BTK','pre-TCR (β + pTα) → Lck/ZAP-70'],
   ['Receptor rescue','IGK → IGL editing of self-reactive BCR','sequential TCRα edits to pass +selection'],
   ['Self-antigen test','editing, deletion or BAFF-culled anergy','cTEC +selection; mTEC/DC deletion & tTreg']];
  const t=wtable(n,['Step','B-cell lineage','T-cell lineage'],rows,n?[[10,11],[100,17],[230,17]]:[[24,16],[176,30],[404,32]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

/* Plate 12: Mouse vs human caveats */
function scD12(n){
  const items=[
   ['Thymic involution','The human thymus involutes steeply after puberty so adults sustain naive T cells mainly by peripheral homeostatic division, whereas young lab mice rely on brisk thymic output.'],
   ['Human B-1 & MZ debates','Mouse serosal B-1a/B-1b subsets are clear; human B-1 equivalents remain debated, and human IgM⁺CD27⁺ MZ-like B cells recirculate with somatic mutations unlike sessile mouse MZ cells.'],
   ['IL-7R divergence','IL-7R signalling is essential for mouse B-cell development, whereas human IL7R mutations cause T⁻B⁺NK⁺ SCID — human B cells still develop without IL-7.'],
   ['Fetal timing & markers','Human adaptive immunity matures mid-gestation (far earlier than mice, which mature postnatally), and precursor markers differ (mouse B220 vs human CD19/CD10).']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

/* Plate 13: Milestones */
function scD13(n){
  const rows=[
   ['1956–65','Glick; Miller; Cooper & Good','separate bursal/marrow B and thymic T lineages'],
   ['1987–93','Kappler/Marrack; Goodnow; Nemazee','clonal deletion, B-cell anergy & receptor editing'],
   ['2002','Anderson, Mathis, Benoist','AIRE drives ectopic tissue antigens in mTECs'],
   ['2003','Wardemann & Nussenzweig','55–75% of nascent human B cells are autoreactive'],
   ['2008','Singer et al.','kinetic signalling model (ThPOK vs RUNX3)'],
   ['2022','Michelson, Benoist & Mathis','post-AIRE thymic mimetic cells mirror organs'],
   ['2025','Brunkow, Ramsdell & Sakaguchi','Nobel Prize for Foxp3⁺ Tregs & peripheral tolerance']];
  const t=wtable(n,['Year','Who','Finding'],rows,n?[[10,7],[66,14],[176,22]]:[[24,8],[100,24],[310,38]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

const S=[
 {p:1,title:'Random receptors, layered checkpoints',draw:scD1,text:"Random V(D)J recombination inevitably creates self-reactive and non-functional receptors. Bone marrow and thymus pair quality-control pre-receptors with active editing, kinetic lineage switches and peripheral-tissue mimicry to export a useful, self-tolerant repertoire."},
 {p:1,title:'Bone-marrow B-cell checkpoints',draw:scD2,text:"Committed PAX5⁺ pro-B cells rearrange heavy-chain VDJ first and test the μ protein inside a pre-BCR paired with surrogate light chain VpreB/λ5. Pre-BCR signalling through BTK drives clonal expansion (absent in X-linked agammaglobulinaemia), before small pre-B cells rearrange κ/λ light chains and immature IgM⁺ B cells face self-antigen testing and splenic BAFF competition."},
 {p:1,title:'B-cell stages, BTK and BAFF',draw:scD3,text:"Compare surface phenotype and molecular checkpoints across B-cell ontogeny: IL-7R withdrawal and FOXO1 reactivate RAG for light-chain assembly, while limiting BAFF in the spleen weeds out weakly autoreactive transitional B cells."},
 {p:1,title:'Receptor editing, deletion and anergy',draw:scD4,text:"Single-cell cloning showed 55–75% of newly assembled human bone-marrow B cells bind self (Wardemann & Nussenzweig, 2003). Rather than dying immediately, multivalent self-engagement keeps RAG active to swap light chains (IGK → distal Jκ → IGL), rescuing 25–50% of the repertoire; uneditable clones undergo apoptosis, while soluble self induces short-lived IgMˡᵒIgD⁺ anergy."},
 {p:1,title:'Mature B-cell subsets and ABCs',chips:'bsub',draw:scD5,text:"Beyond recirculating follicular B cells, Notch2-dependent marginal-zone B cells and mouse B-1 cells, T-bet⁺ CD11c⁺ age-associated B cells (ABCs) expand during chronic infection, ageing and lupus."},
 {p:2,title:'Thymic cortex-to-medulla journey',draw:scD6,text:"Thymic progenitors commit under Notch1, rearrange TCRβ at DN3 and pass pre-TCR β-selection to become DP (CD4⁺CD8⁺) cortical thymocytes. After rearranging TCRα and passing positive selection on β5t-proteasome peptides of cTECs (>90% fail and die by neglect), survivors upregulate CCR7 to enter the medulla, where AIRE⁺/mimetic mTECs and thymic DCs delete strong self-reactors or divert them into tTregs."},
 {p:2,title:'Kinetic signalling: CD4 vs CD8 choice',draw:scD7,text:"How does a DP thymocyte match coreceptor to MHC class? In Singer’s kinetic signalling model (2008), positively selected DP cells transiently downregulate CD8 (CD4⁺CD8ˡᵒ): MHC-II-restricted TCRs keep signalling and induce GATA3/ThPOK (locking in CD4), whereas MHC-I-restricted TCRs lose signal and switch on IL-7-driven RUNX3 (locking in CD8)."},
 {p:2,title:'Affinity window and two-step tTregs',draw:scD8,text:"Self-pMHC affinity maps onto four fates: neglect, positive selection, agonist selection (tTregs, iNKT, CD8αα⁺ IELs) and Bim-dependent deletion. Thymic Treg commitment takes two steps: strong self-TCR signals yield CD25⁺Foxp3⁻ precursors, and IL-2/STAT5 induces Foxp3 while demethylating the CNS2 (TSDR) enhancer for lifelong stability."},
 {p:3,title:'AIRE, FEZF2 and thymic mimetic cells',draw:scD9,text:"Medullary tolerance relies on AIRE and FEZF2 opening silent genes, followed by differentiation of post-AIRE mTECs into specialised thymic mimetic cells (tuft, enterocyte, microfold, muscle-like) that hand self-antigens directly to cross-presenting thymic cDC1s and cDC2s."},
 {p:3,title:'Central and peripheral tolerance layers',draw:scD10,text:"Human genetics proves every layer matters: AIRE mutations cause organ-specific APECED, Foxp3 mutations cause fatal IPEX (honoured by the 2025 Nobel Prize), and excess BAFF or defective FcγRIIB/Tfr brakes unleash the ~20% autoreactive B cells that reach peripheral blood."},
 {p:4,title:'Comparing B-cell and T-cell checkpoints',draw:scD11,text:"B and T lymphopoiesis solve parallel engineering problems with homologous logic: a surrogate partner chain tests the first VDJ locus, and secondary VJ rearrangements at the second locus rescue clones — to escape self in B cells, and to achieve positive selection in T cells."},
 {p:4,title:'Mouse vs human caveats',draw:scD12,text:"Post-pubertal thymic involution, IL-7R independence of human B-cell genesis, recirculating mutated human MZ B cells and early human mid-gestation maturity separate clinical human immunology from young inbred mice."},
 {p:4,title:'Primary milestones',draw:scD13,text:"From separating B and T lineages (1956–65) and receptor editing (1993) to AIRE (2002), kinetic signalling (2008), thymic mimetic cells (2022) and the 2025 Treg Nobel Prize, immune self-tolerance is an active developmental architecture."}];
const CHIPS={bsub:{list:['Follicular','Marginal zone','B-1 & ABCs'],get:()=>bsubSel,set:k=>bsubSel=k}};
