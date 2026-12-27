/*META
{"title":"T Helper Subsets","eyebrow":"Immunology · an animated primer","h1":"Effector continuums, pathogenic Th17, tissue-repair Tregs and T-cell exhaustion","parts":["Continuum & subsets","Cross-regulation","Plasticity, Tph & exhaustion","Species and history"],"foot":"Research-grade primer (Pass 2: primary literature and single-cell transcriptomics). Subsets represent transcriptional modules rather than rigid bins.","description":"Single-cell CD4 effector continuum, homeostatic vs pathogenic Th17, Tfh and peripheral helper Tph cells, cytotoxic CD4 CTLs, specialized and tissue-repair Tregs, TOX and TCF1+ progenitor exhausted T cells, and mouse vs human differences."}
META*/
const SUB=[
 {k:'Th1 & CD4 CTL',rows:[['Drivers','IL-12 (STAT4) and interferon-γ (IFN-γ; STAT1)'],['Factors','T-bet (Eomes / RUNX3 in cytotoxic CD4 T lymphocytes [CTLs])'],['Outputs','IFN-γ, tumour necrosis factor (TNF); CD4 CTLs also secrete perforin & granzyme B against major histocompatibility complex class II (MHC-II)⁺ infected or tumour cells'],['Pathology','granulomatous immunopathology, type 1 diabetes, coeliac enteropathy']]},
 {k:'Th2',rows:[['Drivers','IL-4 (STAT6) plus epithelial alarmins thymic stromal lymphopoietin (TSLP), IL-33 and IL-25'],['Factors','GATA3; tissue Th2 cells express ST2 (IL-33R) and CRTH2'],['Outputs','IL-4 (IgE/IgG4), IL-5 (eosinophils), IL-13 (mucus, goblet hyperplasia, fibrosis)'],['Role & pathology','helminth expulsion & wound repair; asthma, atopic dermatitis and food allergy']]},
 {k:'Th17 (two states)',rows:[['Homeostatic','transforming growth factor-β1 (TGF-β1) + IL-6 → RORγt⁺ IL-17A⁺ IL-10⁺ barrier-protective cells (commensal segmented filamentous bacteria [SFB])'],['Pathogenic','IL-1β + IL-6 + IL-23 (and TGF-β3) → RORγt⁺ T-bet⁺ granulocyte–macrophage colony-stimulating factor (GM-CSF)⁺ IFN-γ⁺ (“ex-Th17”) cells (Kuchroo lab)'],['Role','neutrophil recruitment and epithelial antimicrobial peptides (AMPs) against Candida and extracellular bacteria'],['Pathology','psoriasis, spondyloarthritis, multiple sclerosis (MS) and Crohn’s disease (targeted by anti-IL-17 and anti-IL-23p19)']]},
 {k:'Tfh & Tph',rows:[['Tfh','T follicular helper (Tfh): Bcl6⁺ CXCR5⁺ PD-1⁺ in follicles/germinal centres (GCs); IL-21 + CD40L + ICOS drive affinity maturation (IL-6/21 in mice; IL-12/TGF-β also in humans)'],['Tph (peripheral helper)','PD-1ʰⁱ CXCR5⁻ T cells (Rao et al., Nature 2017) that express IL-21 and CXCL13 to drive B-cell differentiation inside inflamed non-lymphoid tissues'],['Role','Tfh govern lymphoid GCs; Tph drive ectopic lymphoid structures in rheumatoid arthritis, systemic lupus erythematosus (SLE) and tumours']]},
 {k:'Treg (specialized)',rows:[['Lineage','Foxp3⁺ (STAT5, CNS2 demethylated); thymic Treg (tTreg) vs peripheral Treg (pTreg; gut RORγt⁺)'],['Modular mimicry','Tregs co-opt T-bet, GATA3, RORγt or Bcl6 (follicular regulatory T [Tfr]) to home to and suppress the matching effector class'],['Tissue-repair Tregs','visceral fat, muscle, lung and skin Tregs express ST2 (IL-33R) and secrete amphiregulin (AREG) to promote parenchymal repair — beyond immunosuppression']]}];
let subSel=0;
function scH1(n){return introPlate(n,{q:'Are CD4 T-cell subsets discrete lineages, or modular programmes along a tissue-shaped continuum?',
  belief:'Single-cell transcriptomics has replaced the rigid 5-box textbook scheme with a plastic continuum of cytokine modules. It also uncovered pathogenic vs barrier Th17 states, non-lymphoid peripheral helper T (Tph) cells, cytotoxic CD4 T lymphocytes (CTLs), tissue-repair regulatory T cells (Tregs) and TOX-driven T-cell exhaustion.',
  items:['Activation and transcriptional continuum','Th1/CD4 CTL, Th2, two Th17 states, Tfh/Tph, specialized Tregs','Cross-regulation and JAK–STAT pharmacology','Tissue-resident memory (TRM) and exhaustion (TCF1⁺ Tpex)','Mouse vs human differences & primary milestones'],
  art:(cx,cy)=>blob(cx,cy,24,22,CAT[6])+T(cx,cy+4,'CD4','lab mid f12')+[-110,-55,0,55,110].map((d,i)=>arw(cx+d*.25,cy+20,cx+d,cy+52,{w:1.1})+blob(cx+d,cy+66,16,14,CAT[i])).join(''),artH:140});}
function scH2(n){
  const N=n?{dc:{x:180,y:40,w:210,t:'DC niche + TCR strength|& dwell time',f:CAT[3]},t:{x:180,y:120,w:210,t:'pioneer TFs (BATF, IRF4)|open enhancer landscape',f:CAT[6]},c:{x:180,y:200,w:210,t:'signal 3 cytokines →|JAK–STAT phosphorylation',f:CAT[2]},m:{x:180,y:280,w:210,t:'lineage TFs + super-|enhancers tune modules',f:CAT[1]},e:{x:180,y:360,w:210,t:'effector continuum,|TRM & memory',f:CAT[0]}}
    :{dc:{x:105,y:60,w:170,t:'DC niche + TCR|strength & dwell',f:CAT[3]},t:{x:315,y:60,w:180,t:'pioneer TFs (BATF, IRF4)|open enhancers',f:CAT[6]},c:{x:530,y:60,w:170,t:'cytokines →|JAK–STAT',f:CAT[2]},m:{x:530,y:170,w:170,t:'lineage TFs +|super-enhancers',f:CAT[1]},e:{x:295,y:170,w:210,t:'effector continuum,|TRM & memory',f:CAT[0]}};
  const E=[['dc','t','',{}],['t','c','',{}],['c','m','',{}],['m','e','',{}]];
  let s=G('a-fade',0,flow(N,E));
  const it=[['Pioneer TFs before master TFs','T-cell receptor (TCR) signalling from the dendritic-cell (DC) niche first activates pioneer transcription factors (TFs: BATF and IRF4), which open chromatin at cytokine loci before Janus kinase (JAK)–STAT signals and master TFs (T-bet, GATA3, RORγt, Bcl6) bind.'],
   ['Single-cell continuum','In vivo single-cell RNA sequencing (scRNA-seq; Kiner et al., Nat Immunol 2021; Cano-Gamez et al., 2020) shows CD4 effectors occupy a continuous transcriptional spectrum shaped strongly by the tissue they enter, rather than pure in vitro Th1/Th2/Th17 bins.'],
   ['Metabolic coupling','Effector Th1/Th17 cells switch to mTORC1-driven aerobic glycolysis, whereas Tregs and memory T cells rely more on fatty-acid oxidation and AMPK.']];
  const b=bullets(n?24:30,n?420:240,it,n?44:88,{d0:.6,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scH3(n){const c=SUB[subSel];return explorer(n,{h:c.k,sub:'CD4 T-cell effector module',rows:c.rows,note:'Real immune responses mix modules (e.g., Th17.1 cells making both IL-17 and IFN-γ; Tfh1/Tfh2/Tfh17 steering distinct IgG/IgA/IgE isotypes).'},{y:32});}
function scH4(n){
  const P=n?{t1:[90,70],t2:[270,70],t17:[90,190],tr:[270,190]}:{t1:[150,70],t2:[490,70],t17:[150,200],tr:[490,200]};
  const node=(k,lab,f)=>{const [x,y]=P[k];return box(x-(n?60:80),y-20,n?120:160,40,f,4)+T(x,y+5,lab,'mono mid f12');};
  let s=G('a-pop',.1,node('t1','Th1: T-bet',CAT[0])+node('t2','Th2: GATA3',CAT[1])+node('t17','Th17: RORγt',CAT[2])+node('tr','Treg: Foxp3',CAT[3]));
  const off=n?62:82;
  s+=G('a-fade',.6,inh(P.t1[0]+off,P.t1[1]-8,P.t2[0]-off,P.t2[1]-8,{})+inh(P.t2[0]-off,P.t2[1]+8,P.t1[0]+off,P.t1[1]+8,{})
    +inh(P.t17[0]+off,P.t17[1]-8,P.tr[0]-off,P.tr[1]-8,{dash:'4 3'})+inh(P.tr[0]-off,P.tr[1]+8,P.t17[0]+off,P.t17[1]+8,{dash:'4 3'}));
  s+=G('a-fade',.9,T((P.t1[0]+P.t2[0])/2,P.t1[1]-24,'T-bet ⊣ GATA3 (reciprocal)','note mid f12')+T((P.t17[0]+P.tr[0])/2,P.t17[1]-24,'IL-6 vs IL-2 / bile acids','note mid f12'));
  const it=[['T-bet vs GATA3 & Bcl6 vs Blimp-1','Lineage TFs physically sequester each other and recruit opposing chromatin modifiers; similarly, Bcl6 (Tfh) and Blimp-1 (non-Tfh effectors) form a bistable switch.'],
   ['Th17 vs Treg balance','Both need TGF-β: IL-6/STAT3 and 3-oxoLCA (blocked by butyrate/isoalloLCA) tip the balance, while RORγt⁺Foxp3⁺ double-positive Tregs stably co-exist in the colon.'],
   ['Epigenetic plasticity','Th17 and Tfh loci keep bivalent (H3K4me3 + H3K27me3) histone marks, letting Th17 cells convert to pathogenic IFN-γ⁺ “ex-Th17” cells in inflamed joints or the central nervous system (CNS).']];
  const b=bullets(n?24:30,n?250:260,it,n?44:88,{d0:1,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scH5(n){
  const rows=[['Th1','STAT4, STAT1','IL-12, IFN-γ','JAK1/2, TYK2'],['Th2','STAT6','IL-4','JAK1/3 (dupilumab blocks IL-4Rα)'],['Th17','STAT3','IL-6, IL-21, IL-23','TYK2 (deucravacitinib); STAT3 loss → Job syndrome'],['Tfh','STAT3 (STAT4 human)','IL-6, IL-21, IL-12','JAK1/2/TYK2'],['Treg','STAT5','IL-2','JAK1/3 (low-dose IL-2 expands Tregs)']];
  const t=wtable(n,['Module','STAT','Cytokines','Clinical / genetic link'],rows,n?[[10,7],[68,10],[146,12],[232,16]]:[[24,10],[115,16],[250,18],[400,28]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Human inborn errors of immunity validate these circuits directly: STAT3 loss-of-function abolishes Th17 cells and causes chronic mucocutaneous candidiasis and Staphylococcus abscesses (Hyper-IgE / Job syndrome), while selective JAK/TYK2 inhibitors are now mainstream oral immunomodulators.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scH6(n){
  const items=[['T-cell exhaustion (TOX & Tpex)','Under chronic antigen (tumours, lymphocytic choriomeningitis virus [LCMV] clone 13, HIV), NFAT without AP-1 induces the epigenetic regulator TOX (2019 Nature papers), driving exhaustion (PD-1, TIM-3, LAG-3). TCF1⁺ stem-like progenitor exhausted (Tpex) cells — not terminally exhausted cells — expand upon anti-PD-1 checkpoint blockade.'],
   ['Tissue-resident memory (TRM)','CD69⁺CD103⁺ TRM cells (driven by Hobit/Blimp-1 and TGF-β) permanently patrol skin, lung and gut without recirculating, sounding an immediate IFN-γ alarm on re-infection.'],
   ['CD4 help for CD8 memory','CD4 help via CD40L-licensed conventional type 1 dendritic cells (cDC1s) and IL-2 prevents CD8 exhaustion and programmes recallable CD8 memory; helpless CD8 cells upregulate TRAIL and die on re-stimulation.'],
   ['Cytotoxic CD4 & Tph','Single-cell atlases of viral infections and tumours revealed abundant granzyme⁺ CD4 CTLs that kill MHC-II⁺ targets directly, alongside CXCR5⁻ Tph cells helping B cells inside inflamed tissues.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scH7(n){
  const items=[['Cleaner in mice','The Th1/Th2 dichotomy came from inbred mouse clones (BALB/c Th2-skewed vs C57BL/6 Th1-skewed); human T cells are routinely polyfunctional (e.g., Th1/Th17 hybrids).'],
   ['Tfh & Th17 recipes','Mouse Tfh differentiation depends mainly on IL-6/IL-21, whereas human Tfh also responds strongly to IL-12 + TGF-β/Activin A; human Th17 requires IL-1β + IL-6 + IL-23.'],
   ['Transient Foxp3 in humans','Unlike mice, activated human conventional CD4 T cells transiently express FOXP3 without becoming suppressive — so human Tregs must be confirmed by CD25ʰⁱCD127ˡᵒ and CNS2 Treg-specific demethylated region (TSDR) demethylation.'],
   ['Antibody read-outs','Mouse Th1 → IgG2a/c and Th2 → IgG1/IgE do not map onto human IgG1–4 (where human IgG4 and IgE reflect type 2 / chronic responses).']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scH8(n){
  const rows=[['1986','Mosmann and Coffman','Th1 and Th2 mouse helper clones'],
   ['1995–2003','Sakaguchi; Brunkow; Ramsdell; Rudensky','CD25⁺ Tregs and Foxp3 as master regulator (Nobel 2025)'],
   ['2005','Harrington; Park et al.','Th17 identified as an independent IL-23/RORγt lineage'],
   ['2009','Johnston; Nurieva; Yu et al.','Bcl6 established as the Tfh master regulator'],
   ['2017','Rao et al.','peripheral helper T cells (Tph, PD-1ʰⁱCXCR5⁻) in rheumatoid joints'],
   ['2019','Khan; Scott; Alfei; Yao et al.','TOX drives epigenetic programming of T-cell exhaustion'],
   ['2021','Kiner et al.','in vivo scRNA-seq reveals a tissue-shaped CD4 effector continuum']];
  const t=wtable(n,['Year','Who','Finding'],rows,n?[[10,7],[66,14],[176,22]]:[[24,8],[100,24],[310,38]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
const S=[
 {p:1,title:'From rigid bins to a continuum',draw:scH1,text:"Modern single-cell biology has moved past five rigid CD4 boxes to a plastic, tissue-shaped continuum — while adding pathogenic Th17, cytotoxic CD4 CTLs, non-lymphoid Tph, tissue-repair Tregs and T-cell exhaustion."},
 {p:1,title:'Pioneer TFs and chromatin',draw:scH2,text:"TCR signalling first deploys pioneer factors BATF and IRF4 to open chromatin; JAK–STAT signals and lineage TFs then sculpt super-enhancers along a metabolic and transcriptional continuum."},
 {p:2,title:'The effector modules',chips:'sub',draw:scH3,text:"Pick a module to inspect its cytokine drivers, transcription factors, non-canonical states (pathogenic Th17, Tph, tissue-repair Tregs) and clinical targets."},
 {p:3,title:'Cross-regulation and plasticity',draw:scH4,text:"Opposing transcription-factor pairs (T-bet/GATA3, Bcl6/Blimp-1) create bistable switches, yet bivalent chromatin lets Th17 cells convert to pathogenic IFN-γ⁺ ex-Th17 cells in chronic inflammation."},
 {p:3,title:'JAK–STAT and human genetics',draw:scH5,text:"Human inborn errors (such as STAT3 loss causing Job syndrome) and selective JAK/TYK2 and anti-IL-4Rα/IL-23p19 biologics directly validate the STAT signalling map in patients."},
 {p:3,title:'Exhaustion (TOX/Tpex) and TRM',draw:scH6,text:"Under chronic antigen, TOX locks in T-cell exhaustion; anti-PD-1 therapy works by expanding TCF1⁺ stem-like progenitor exhausted (Tpex) cells rather than reviving terminally exhausted cells."},
 {p:4,title:'Mouse vs human caveats',draw:scH7,text:"Activated human effector T cells transiently express FOXP3 without suppressive function, so human Tregs require CD25ʰⁱCD127ˡᵒ and CNS2 demethylation rather than FOXP3 staining alone."},
 {p:4,title:'Primary milestones',draw:scH8,text:"From Mosmann and Coffman’s 1986 Th1/Th2 clones to Tph (2017), TOX-driven exhaustion (2019) and single-cell effector continuums (2021), helper T-cell biology now directly guides targeted immunotherapy."}];
const CHIPS={sub:{list:SUB.map(s=>s.k),get:()=>subSel,set:k=>subSel=k}};
