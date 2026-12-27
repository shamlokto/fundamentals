/*META
{"title":"Lymphocyte Development","eyebrow":"Immunology · an animated primer","h1":"Checkpoints, kinetic lineage choice, thymic mimetic cells and tolerance","parts":["B cells","T cells","Tolerance & mimetic mTECs","Species and history"],"foot":"Research-grade primer (Pass 2: primary literature and current debates). Includes 2022–2025 thymic mimetic-cell and peripheral-tolerance advances.","description":"B-cell development and receptor editing, follicular/MZ/B-1 and ABC subsets, kinetic signalling in CD4/CD8 choice, two-step tTreg commitment, AIRE, FEZF2 and thymic mimetic cells, and mouse vs human caveats."}
META*/
function scD1(n){return introPlate(n,{q:'How does the immune system test random receptors against thousands of peripheral organs inside one tiny thymus and bone marrow?',
  belief:'Central tolerance goes far beyond simple deletion: B cells extensively re-edit self-reactive light chains, T cells use kinetic signalling duration to pick CD4 vs CD8, and medullary thymic epithelial cells differentiate into “mimetic cells” that physically imitate peripheral organs.',
  items:['B-cell bone-marrow checkpoints','B-cell subsets & age-associated B cells (ABCs)','T-cell kinetic signalling (ThPOK vs RUNX3)','Affinity model & two-step thymic Treg (tTreg) commitment','B-cell receptor editing & peripheral tolerance','AIRE, FEZF2 and thymic mimetic cells'],
  art:(cx,cy)=>blob(cx-60,cy,30,26,CAT[0])+T(cx-60,cy+4,'B','lab mid f14')+blob(cx+60,cy,30,26,CAT[1])+T(cx+60,cy+4,'T','lab mid f14')
    +T(cx-60,cy+44,'bone marrow','note mid f12')+T(cx+60,cy+44,'thymus','note mid f12'),artH:120});}
function scD2(n){
  const rows=[['Pro-B (PAX5/EBF1)','immunoglobulin heavy-chain (IGH) D–J then V–DJ (cohesin loop extrusion)','Igα/Igβ only'],
   ['Large pre-B','μ heavy chain tested with surrogate light chain (VpreB + λ5)','pre-B-cell receptor (pre-BCR) → proliferative burst'],
   ['Small pre-B','IL-7R signalling drops; FOXO1 turns recombination-activating gene (RAG) back on; IGK → IGL','none'],
   ['Immature B','tested on marrow self antigens; ~25–50% undergo light-chain editing','IgM'],
   ['Transitional → Mature','T1/T2 spleen survival driven by B-cell activating factor (BAFF)–BAFF-R + tonic BCR','IgM and IgD']];
  const t=wtable(n,['Stage','Molecular checkpoint','Surface'],rows,n?[[10,10],[100,18],[250,11]]:[[24,18],[185,43],[475,21]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Pre-BCR signalling requires Bruton’s tyrosine kinase (BTK); BTK mutations arrest human B-cell development at the pro-B/pre-B transition (X-linked agammaglobulinaemia). In the periphery, BAFF availability acts as a competition filter that culls anergic self-reactive transitional B cells.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
const BSUB=[
 {h:'Follicular B cells',rows:[['Niche','spleen and lymph-node follicles; recirculate via blood/lymph'],['Signals','tonic BCR + BAFF-R; low Notch2'],['Answer','T-dependent proteins and glycoconjugates'],['Outcome','germinal centres, somatic hypermutation (SHM), memory B cells and bone-marrow (BM) long-lived plasma cells']]},
 {h:'Marginal-zone (MZ) B cells',rows:[['Niche','splenic marginal sinus (mice: sessile; humans: IgM⁺CD27⁺ also recirculate and carry SHM)'],['Signals','Notch2–DLL1 signalling + high complement receptor 2 (CR2, CD21) and Toll-like receptors (TLRs)'],['Answer','blood-borne encapsulated bacteria and T-independent type 2 (TI-2) polysaccharides'],['Outcome','rapid plasmablast wave and shuttle of complement-coated antigen to follicular dendritic cells (FDCs)']]},
 {h:'B-1a / B-1b & ABCs',rows:[['B-1 (mouse)','fetal-liver-derived, self-renewing in serosal cavities; B-1a supply natural IgM, B-1b make TI memory; human B-1 identity remains contested'],['ABCs (age-associated)','T-bet⁺ CD11c⁺ CXCR5⁻ B cells driven by TLR7/9 + IFN-γ + IL-21'],['Role of ABCs','accumulate with age, chronic viral/malaria infection and autoimmunity (systemic lupus erythematosus [SLE]), where they drive extrafollicular autoantibodies']]}];
function scD3(n){const c=BSUB[bsubSel];return explorer(n,{h:c.h,sub:'mature B-cell compartment',rows:c.rows,note:'Beyond the textbook trio, T-bet⁺ CD11c⁺ age-associated / atypical B cells (ABCs) are now recognised as major players in chronic infection and systemic lupus.'},{y:32});}
function scD4(n){
  const N=n?{dn:{x:180,y:40,w:235,t:'DN1–3 (Notch1):|TCRβ rearranges',f:CAT[6]},b:{x:180,y:120,w:235,t:'β-selection: pre-TCR|(β + pTα) + CXCR4',f:CAT[3]},dp:{x:180,y:200,w:235,t:'DP (CD4⁺CD8⁺):|sequential TCRα',f:CAT[4]},sel:{x:180,y:280,w:235,t:'cortex positive →|kinetic CD4/CD8 choice',f:CAT[2]},sp:{x:180,y:360,w:235,t:'medulla (CCR7): negative|selection & tTreg',f:CAT[1]}}
    :{dn:{x:100,y:60,w:170,t:'DN1–3 (Notch1):|TCRβ rearranges',f:CAT[6]},b:{x:300,y:60,w:170,t:'β-selection:|pre-TCR signals',f:CAT[3]},dp:{x:510,y:60,w:175,t:'DP (CD4⁺CD8⁺):|sequential TCRα',f:CAT[4]},sel:{x:510,y:170,w:175,t:'kinetic CD4/CD8|choice (ThPOK/RUNX3)',f:CAT[2]},sp:{x:270,y:170,w:210,t:'medulla (CCR7): negative|selection & tTreg',f:CAT[1]}};
  const E=[['dn','b','',{}],['b','dp','',{}],['dp','sel','',{}],['sel','sp','',{}]];
  let s=G('a-fade',0,flow(N,E));
  const it=[['Kinetic signalling model (Singer lab)','After positive selection in the cortex, all double-positive (DP; CD4⁺CD8⁺) thymocytes first downregulate CD8 (becoming CD4⁺CD8ˡᵒ). If T-cell receptor (TCR) signalling persists (major histocompatibility complex class II [MHC-II]), GATA3 and ThPOK lock in the CD4 fate; if signalling drops because CD8 was lost (MHC-I), IL-7 signalling induces RUNX3 and the CD8 fate.'],
   ['Cortical thymoproteasome','Cortical thymic epithelial cells (TECs) express a unique β5t proteasome subunit that generates low-affinity “private” self peptides optimised for positive selection of a broad CD8 repertoire.'],
   ['Two-wave negative selection','Strong self-reactivity triggers Bim-dependent deletion either in the cortex (ubiquitous self antigens) or after CCR7-driven migration to the medulla (tissue-restricted antigens).']];
  const b=bullets(n?24:30,n?420:240,it,n?44:88,{d0:.6,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scD5(n){
  const x0=n?24:60, x1=n?336:580, y=n?90:90, w=x1-x0;
  const z=[[0,.28,n?'neglect':'death by neglect',CAT[6]],[.28,.64,n?'positive':'positive selection',CAT[1]],[.64,.82,n?'tTreg/agonist':'tTreg / IEL',CAT[2]],[.82,1,n?'deleted':'deleted',CAT[3]]];
  let s='';
  z.forEach(([a,b,lab,f],i)=>{s+=G('a-pop',(.2+i*.2).toFixed(2),box(x0+a*w,y-20,(b-a)*w,40,f,0)+T(x0+(a+b)/2*w,y+5,lab,'mono mid '+(n?'f10':'f11')));});
  s+=G('a-fade',.9,arw(x0,y+40,x1,y+40,{w:1.4})+T((x0+x1)/2,y+64,'strength & duration of self peptide–MHC TCR signal','note mid f12'));
  const it=[['Death by neglect (>90%)','DP thymocytes fail to engage self peptide–MHC (pMHC) within ~3–4 days and die; multiple sequential TCRα rearrangements give each cell several chances.'],
   ['Agonist selection','High-affinity self-recognition does not only delete cells: it diverts clones into thymic Tregs (tTregs), CD8αα⁺ gut intraepithelial lymphocyte (IEL) precursors and invariant natural killer T (iNKT) cells.'],
   ['Two-step tTreg commitment','Strong self-TCR signalling first generates CD25⁺Foxp3⁻ or CD25⁻Foxp3ˡᵒ precursors; IL-2/STAT5 then induces Foxp3 and demethylates the CNS2 Treg-specific demethylated region (TSDR) enhancer for lifelong lineage stability.']];
  const b=bullets(n?24:30,y+90,it,n?44:88,{d0:1.1,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scD6(n){
  const items=[['Receptor editing (primary mechanism)','Wardemann and Nussenzweig showed ~55–75% of newly formed human bone-marrow B cells are self-reactive. Secondary IGK → IGL light-chain editing rescues ~25–50% of the normal mature B-cell repertoire before deletion is needed.'],
   ['Clonal deletion','Multivalent membrane-bound self antigens that cannot be edited away trigger apoptosis in the bone marrow.'],
   ['Anergy & BAFF competition','Soluble self antigens induce anergy (downregulated IgM, preserved IgD, damped Syk signalling); anergic B cells compete poorly for BAFF and die within days unless BAFF is excessive (as in SLE).'],
   ['Peripheral checkpoints','Even mature human blood retains ~20% autoreactive naive B cells, held in check by T-cell tolerance, inhibitory receptors (CD22, FcγRIIB, Siglec-G) and follicular regulatory T (Tfr) cells inside germinal centres.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scD7(n){
  const items=[['AIRE & FEZF2','Autoimmune regulator (AIRE) in medullary TECs (mTECs) releases paused RNA Pol II across thousands of silent tissue-restricted genes; FEZF2 controls an independent set of self antigens. Biallelic AIRE loss causes autoimmune polyendocrinopathy–candidiasis–ectodermal dystrophy (APECED / APS-1).'],
   ['Thymic mimetic cells (2022–24)','Paradigm shift (Michelson, Benoist & Mathis, Cell 2022): post-AIRE mTECs co-opt peripheral lineage-defining transcription factors (TFs: POU2F3, HNF4, SOX8, MYOG) to differentiate into thymic tuft, microfold, enterocyte, keratinocyte and muscle-like mimetic cells!'],
   ['Antigen handover to DCs','mTECs and mimetic cells transfer self proteins directly to thymic XCR1⁺ conventional dendritic cells (cDC1s) and Sirpα⁺ cDC2s, which cross-present them for efficient negative selection and tTreg induction.'],
   ['Foxp3 & 2025 Nobel','Loss of Foxp3 causes fatal autoimmunity (scurfy mice; human immune dysregulation, polyendocrinopathy, enteropathy, X-linked [IPEX]). Brunkow, Ramsdell and Sakaguchi shared the 2025 Nobel Prize for peripheral tolerance and regulatory T cells.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scD8(n){
  const items=[['Thymic involution vs adult output','The human thymus involutes rapidly after puberty; adults maintain their naive T-cell pool mainly by peripheral homeostatic proliferation, whereas young laboratory mice still rely heavily on continuous thymic output.'],
   ['Human B-1 & MZ debates','Mouse B-1a/B-1b cells are well defined in body cavities; whether human CD20⁺CD27⁺CD43⁺ cells are true B-1 equivalents is debated. Human MZ-like IgM⁺CD27⁺ B cells recirculate and carry somatic mutations, unlike sessile mouse MZ cells.'],
   ['IL-7R vs B-cell development','IL-7 signalling is strictly required for mouse B-cell lymphopoiesis, whereas humans with IL7R mutations lack T cells (severe combined immunodeficiency [SCID]) yet still make B cells.'],
   ['Markers & timing','Precursor markers differ (mouse B220 vs human CD19/CD10), and human fetal immunity matures far earlier in gestation than mouse immunity, which completes maturation postnatally.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scD9(n){
  const rows=[['1956–65','Glick; Miller; Cooper & Good','separate bursal (B) and thymic (T) lymphocyte lineages'],
   ['1987–93','Kappler/Marrack; Goodnow; Nemazee','thymic deletion, B-cell anergy and light-chain receptor editing'],
   ['2002','Anderson et al.','AIRE drives ectopic tissue-antigen expression in mTECs'],
   ['2003','Wardemann, Nussenzweig et al.','55–75% of nascent human B cells are self-reactive, pruned at two checkpoints'],
   ['2008','Singer et al.','kinetic signalling model (ThPOK vs RUNX3) explains CD4/CD8 lineage choice'],
   ['2022','Michelson, Benoist & Mathis','post-AIRE thymic mimetic cells mirror peripheral organs for T-cell tolerance'],
   ['2025','Brunkow, Ramsdell & Sakaguchi','Nobel Prize for regulatory T cells and peripheral immune tolerance']];
  const t=wtable(n,['Year','Who','Finding'],rows,n?[[10,7],[66,14],[176,22]]:[[24,8],[100,24],[310,38]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
const S=[
 {p:1,title:'Random receptors, layered checkpoints',draw:scD1,text:"Receptor assembly generates massive self-reactivity by default. Bone-marrow receptor editing, kinetic thymic lineage choice, AIRE/FEZF2 and thymic mimetic cells prune and repurpose self-reactive clones into a tolerant repertoire."},
 {p:1,title:'B-cell checkpoints and BTK',draw:scD2,text:"B-cell precursors pass a BTK-dependent pre-BCR checkpoint before light-chain rearrangement and extensive receptor editing, then compete for BAFF in the spleen to survive to maturity."},
 {p:1,title:'B-cell subsets and ABCs',chips:'bsub',draw:scD3,text:"Beyond follicular, marginal-zone and mouse B-1 cells, T-bet⁺ CD11c⁺ age-associated B cells (ABCs) expand during chronic infection, ageing and lupus. Pick a compartment to inspect."},
 {p:2,title:'Kinetic CD4/CD8 lineage choice',draw:scD4,text:"After positive selection on β5t-generated cortical peptides, DP thymocytes transiently downregulate CD8: persistent MHC-II signalling induces ThPOK (CD4), whereas interrupted MHC-I signalling plus IL-7 induces RUNX3 (CD8)."},
 {p:2,title:'Selection and two-step tTregs',draw:scD5,text:"Strong self-reactivity in the thymus does not only delete cells — it also drives agonist selection into tTregs, where TCR signals prime CD25⁺Foxp3⁻ precursors and IL-2/STAT5 demethylates CNS2 for lifelong stability."},
 {p:3,title:'B-cell editing and peripheral restraint',draw:scD6,text:"Over half of nascent human B cells are autoreactive; receptor editing rescues a huge fraction, while BAFF competition, CD22/FcγRIIB and T-cell tolerance keep the surviving ~20% autoreactive mature B cells quiet."},
 {p:3,title:'AIRE, FEZF2 and thymic mimetic cells',draw:scD7,text:"A 2022 paradigm shift revealed that post-AIRE medullary TECs physically differentiate into “mimetic cells” — thymic tuft, enterocyte, microfold and muscle-like cells — handing peripheral self antigens to thymic DCs."},
 {p:4,title:'Mouse vs human caveats',draw:scD8,text:"Adult humans sustain naive T cells largely by peripheral proliferation after thymic involution, do not require IL-7R for B-cell genesis, and have recirculating mutated MZ-like B cells."},
 {p:4,title:'Primary milestones',draw:scD9,text:"From thymectomy and clonal deletion to kinetic signalling, thymic mimetic cells (2022) and the 2025 Nobel Prize for Tregs, tolerance is now understood as an active, multi-layered programme."}];
let bsubSel=0;
const CHIPS={bsub:{list:['Follicular','Marginal zone','B-1 & ABCs'],get:()=>bsubSel,set:k=>bsubSel=k}};
