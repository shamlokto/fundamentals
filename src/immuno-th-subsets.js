/*META
{"title":"T Helper Subsets","eyebrow":"Immunology · an animated primer","h1":"Polarisation, target-cell actions, single-cell continuums and T-cell exhaustion","parts":["Foundational polarisation","Subsets & continuum","Cross-regulation & exhaustion","Species and history"],"foot":"Research-grade primer (Pass 2: primary literature and single-cell transcriptomics). Subsets represent transcriptional modules along a tissue-shaped continuum.","description":"Naive CD4 Signal 3/STAT/master-TF polarisation, target-cell effector actions of Th1, Th2, Th17, Tfh and Treg, single-cell effector continuum, homeostatic vs pathogenic Th17, Tph and CD4 CTLs, tissue-repair Tregs, acute memory vs TOX/TCF1+ Tpex exhaustion kinetics, and targeted biologics."}
META*/
const SUB=[
 {k:'Th1 & CD4 CTL',h:'Th1 & cytotoxic CD4 CTL',rows:[
  ['Drivers','IL-12 (STAT4) and IFN-γ (STAT1)'],
  ['Factors','T-bet (plus Eomes / RUNX3 in CD4 CTLs)'],
  ['Outputs','IFN-γ, TNF; perforin & granzyme B in CD4 CTLs'],
  ['Disease','granulomas, type 1 diabetes, coeliac enteropathy']],
  note:'CD4 CTLs directly kill MHC-II⁺ infected or tumour cells.'},
 {k:'Th2',h:'Th2 barrier & anti-helminth module',rows:[
  ['Drivers','IL-4 (STAT6) + alarmins TSLP, IL-33 and IL-25'],
  ['Factors','GATA3; tissue Th2 express ST2 (IL-33R) & CRTH2'],
  ['Outputs','IL-4 (IgE/IgG4), IL-5 (eosinophils), IL-13 (mucus)'],
  ['Disease','asthma, atopic dermatitis and food allergy']],
  note:'Type 2 immunity drives weep-and-sweep expulsion.'},
 {k:'Th17 (two states)',h:'Barrier vs pathogenic Th17',rows:[
  ['Barrier','TGF-β1 + IL-6 → RORγt⁺ IL-17A⁺ IL-10⁺ gut guard'],
  ['Pathogenic','IL-1β + IL-6 + IL-23 → GM-CSF⁺ IFN-γ⁺ ex-Th17'],
  ['Targets','neutrophils & epithelial AMPs vs Candida/bacteria'],
  ['Disease','psoriasis, spondyloarthritis, MS, Crohn’s disease']],
  note:'Anti-IL-23p19 spares protective barrier IL-17A.'},
 {k:'Tfh & Tph',h:'Follicular Tfh & peripheral Tph',rows:[
  ['Tfh','Bcl6⁺ CXCR5⁺ PD-1⁺; IL-21 + CD40L + ICOS in GCs'],
  ['Tph cells','PD-1ʰⁱ CXCR5⁻ (Rao 2017): IL-21 + CXCL13 in tissues'],
  ['Function','Tfh run lymphoid GCs; Tph drive ectopic B niches'],
  ['Disease','Tph expand in rheumatoid joints, lupus and tumours']],
  note:'Human Tfh respond to IL-12/TGF-β as well as IL-6.'},
 {k:'Treg (specialised)',h:'Suppressive & tissue-repair Tregs',rows:[
  ['Lineage','Foxp3⁺ (STAT5, CNS2 demethylated); tTreg & pTreg'],
  ['Mimicry','co-opt T-bet, GATA3, RORγt or Bcl6 (GC Tfr)'],
  ['Repair Tregs','ST2⁺ fat/lung/muscle Tregs secrete amphiregulin'],
  ['Brakes','CTLA-4 strips CD80/86; IL-10, TGF-β & IL-2 sink']],
  note:'Tregs pair immunosuppression with tissue regeneration.'}];
let subSel=0;

function scH1(n){
  return introPlate(n,{
    q:'How does one naive CD4 T cell tailor defence for viruses, worms, fungi or B cells — or restrain the whole response?',
    belief:'Polarising cytokines activate specific JAK–STAT dimers and master transcription factors to coordinate macrophages, barriers and germinal centres. Single-cell atlases now show these classical subsets act as tunable modules along a tissue continuum, joined by Tph cells, repair Tregs and TOX-driven exhaustion.',
    items:['Naive CD4 → STAT → master TF map','How Th1, Th2, Th17, Tfh & Treg work','Pioneer TFs & single-cell continuum','Pathogenic Th17, Tph & repair Tregs','Acute memory vs TOX/Tpex exhaustion','Biologics, mouse vs human & milestones'],
    art:(cx,cy)=>blob(cx,cy-24,26,20,CAT[6])+T(cx,cy-20,'CD4','lab mid f12')
      +[-96,-48,0,48,96].map((d,i)=>arw(cx+d*.22,cy-4,cx+d,cy+28,{w:1.2})+blob(cx+d,cy+44,18,14,CAT[i])
        +T(cx+d,cy+48,['Th1','Th2','Th17','Tfh','Treg'][i],'mono mid f10')).join(''),
    artH:135});
}

/* Plate 2: NEW pure SVG diagram (<60 words) — Naive CD4 polarisation: Signal 1+2+3 -> STAT -> master TF */
function scH2(n){
  let s='';
  const arms=[
    ['IL-12, IFN-γ','STAT4 / 1','Th1 · T-bet',CAT[0]],
    ['IL-4','STAT6','Th2 · GATA3',CAT[1]],
    ['IL-6, TGF-β, IL-23','STAT3','Th17 · RORγt',CAT[2]],
    ['IL-6 / 21 + ICOS','STAT3 / 4','Tfh · Bcl6',CAT[3]],
    ['TGF-β + IL-2','STAT5','Treg · Foxp3',CAT[4]]];
  if(!n){
    s+=G('a-fade',0,blob(84,152,58,40,PAL.sand)+T(84,146,'Naive CD4⁺ T','cname mid f13')+T(84,164,'Signal 1 + 2','mono mid f10'));
    arms.forEach(([cyt,st,tf,f],i)=>{
      const y=42+i*54;
      s+=G('a-fade',(.15+i*.12).toFixed(2),arw(144,152,216,y,{w:1.4,blue:1})
        +T(224,y-5,cyt,'mono start f10')+T(224,y+10,st,'note start f11')
        +arw(366,y,422,y,{w:1.5,blue:1})
        +box(428,y-17,176,34,f,6)+T(516,y+4,tf,'mono mid f12'));
    });
    return {vb:wide(300),s};
  }
  s+=G('a-fade',0,box(64,16,232,34,PAL.sand,14)+T(180,37,'Naive CD4⁺ (Signals 1 + 2)','cname mid f13'));
  arms.forEach(([cyt,st,tf,f],i)=>{
    const y=84+i*56;
    s+=G('a-fade',(.15+i*.12).toFixed(2),box(14,y-18,158,36,PAL.cream,5)
      +T(22,y-2,cyt,'mono start f10')+T(22,y+12,'→ '+st,'note start f10')
      +arw(176,y,204,y,{w:1.5,blue:1})
      +box(208,y-18,138,36,f,6)+T(277,y+4,tf,'mono mid f11'));
  });
  return {vb:slim(344),s};
}

/* Plate 3: NEW pure SVG diagram (<60 words) — How Th1, Th2, Th17, Tfh and Treg physically act on target cells */
function scH3(n){
  let s='';
  const rows=[
    ['Th1','IFN-γ + CD40L','Macrophage','intracellular killing',CAT[0],PAL.teal,0],
    ['Th2','IL-4, IL-5, IL-13','Eosinophil & goblet','mucus & worm expulsion',CAT[1],PAL.gold,0],
    ['Th17','IL-17, IL-22','Epithelium & PMN','AMPs & fungal clearance',CAT[2],PAL.sand,0],
    ['Tfh','IL-21 + CD40L','GC B cell','SHM & class switching',CAT[3],PAL.blue,0],
    ['Treg','IL-10, TGF-β, CTLA-4','DC & effector T','dominant brake',CAT[4],PAL.lilac,1]];
  rows.forEach(([th,sig,targ,job,f1,f2,isInh],i)=>{
    const y=38+i*(n?58:54);
    if(!n){
      s+=G('a-fade',(.12*i).toFixed(2),blob(68,y,38,18,f1)+T(68,y+4,th,'mono mid f12')
        +(isInh?inh(112,y,252,y,{}):arw(112,y,252,y,{w:1.7,blue:1}))
        +T(182,y-8,sig,(isInh?'note':'mono')+' mid f10')
        +box(258,y-18,148,36,f2,8)+T(332,y+4,targ,'lab mid f12')
        +T(422,y+4,job,isInh?'note start f12':'note start f12'));
    }else{
      s+=G('a-fade',(.12*i).toFixed(2),blob(42,y,28,17,f1)+T(42,y+4,th,'mono mid f11')
        +(isInh?inh(74,y,154,y,{}):arw(74,y,154,y,{w:1.5,blue:1}))
        +T(114,y-8,sig.split(',')[0],'mono mid f10')
        +box(160,y-19,184,38,f2,7)+T(252,y-2,targ,'lab mid f11')+T(252,y+13,job,'note mid f10'));
    }
  });
  return {vb:n?slim(322):wide(302),s};
}

/* Plate 4: Pioneer TFs and single-cell continuum (<60 words, widened boxes so 0 text-box!) */
function scH4(n){
  const N=n?{
    dc:{x:180,y:38,w:232,t:'DC niche + TCR dwell time',f:CAT[3]},
    t:{x:180,y:112,w:232,t:'pioneer TFs: BATF & IRF4|open cytokine chromatin',f:CAT[6]},
    c:{x:180,y:190,w:232,t:'Signal 3 → JAK–STAT|& master TFs bind',f:CAT[2]},
    e:{x:180,y:268,w:232,t:'tissue-shaped effector|continuum & metabolism',f:CAT[0]}}
  :{
    dc:{x:156,y:54,w:236,t:'DC niche + TCR|strength & dwell time',f:CAT[3]},
    t:{x:474,y:54,w:244,t:'pioneer TFs: BATF & IRF4|open enhancer chromatin',f:CAT[6]},
    c:{x:474,y:154,w:244,t:'Signal 3 → JAK–STAT|& lineage super-enhancers',f:CAT[2]},
    e:{x:156,y:154,w:236,t:'plastic tissue-shaped|effector continuum',f:CAT[0]}};
  let s=G('a-fade',0,flow(N,[['dc','t',''],['t','c',''],['c','e','',{blue:1}]]));
  const fy=n?316:210;
  s+=G('a-fade',.6,T(n?180:320,fy,n?'Th1/17: glycolysis · Treg/memory: fatty-acid oxidation':'Th1/Th17: mTORC1 glycolysis · Treg/memory: AMPK fatty-acid oxidation','note mid f11'));
  return {vb:n?slim(fy+18):wide(fy+20),s};
}

/* Plate 5: Effector modules explorer */
function scH5(n){
  const c=SUB[subSel];
  return explorer(n,{h:c.h,sub:'CD4 effector module',rows:c.rows,note:c.note},{y:32});
}

/* Plate 6: Cross-regulation and plasticity (<60 words) */
function scH6(n){
  const P=n?{t1:[88,60],t2:[272,60],t17:[88,176],tr:[272,176]}:{t1:[164,62],t2:[476,62],t17:[164,182],tr:[476,182]};
  const node=(k,lab,f)=>{const [x,y]=P[k];return box(x-(n?64:84),y-19,n?128:168,38,f,4)+T(x,y+5,lab,'mono mid f12');};
  let s=G('a-pop',.1,node('t1','Th1: T-bet',CAT[0])+node('t2','Th2: GATA3',CAT[1])+node('t17','Th17: RORγt',CAT[2])+node('tr','Treg: Foxp3',CAT[4]));
  const off=n?68:88;
  s+=G('a-fade',.5,inh(P.t1[0]+off,P.t1[1]-7,P.t2[0]-off,P.t2[1]-7,{})+inh(P.t2[0]-off,P.t2[1]+7,P.t1[0]+off,P.t1[1]+7,{})
    +inh(P.t17[0]+off,P.t17[1]-7,P.tr[0]-off,P.tr[1]-7,{dash:'4 3'})+inh(P.tr[0]-off,P.tr[1]+7,P.t17[0]+off,P.t17[1]+7,{dash:'4 3'}));
  s+=G('a-fade',.7,T(n?180:320,P.t1[1]-26,'T-bet ⊣ ⊢ GATA3  (and Bcl6 ⊣ ⊢ Blimp-1)','note mid f11')
    +T(n?180:320,P.t17[1]+38,n?'TGF-β: IL-6/3-oxoLCA vs IL-2/butyrate':'shared TGF-β: IL-6 / 3-oxoLCA vs IL-2 / butyrate','note mid f11')
    +arw(P.t17[0],P.t17[1]-21,P.t1[0],P.t1[1]+22,{w:1.5,blue:1,dash:'4 3'})
    +T(P.t17[0]+(n?8:12),(P.t1[1]+P.t17[1])/2+4,'IL-23 → IFN-γ⁺ ex-Th17','note start f11 halo'));
  return {vb:n?slim(232):wide(238),s};
}

/* Plate 7: JAK-STAT genetics & clinical table (fixed narrow col widths!) */
function scH7(n){
  const rows=[
   ['Th1','STAT4, STAT1','IL-12, IFN-γ','IL12RB1/IFNGR1 loss → MSMD'],
   ['Th2','STAT6','IL-4, IL-13','dupilumab blocks IL-4Rα'],
   ['Th17','STAT3','IL-6, IL-21, IL-23','STAT3 loss → Job syndrome'],
   ['Tfh','STAT3 (STAT4)','IL-6, IL-21, IL-12','JAK1/2 & TYK2 inhibitors'],
   ['Treg','STAT5','IL-2','low-dose IL-2 expands Tregs']];
  const t=wtable(n,['Module','STAT','Cytokines','Clinical link'],rows,n?[[10,7],[64,9],[136,12],[222,18]]:[[24,10],[112,15],[242,18],[392,30]],{y0:30,R:n?352:620});
  const p=para(n?16:24,t.y+14,'Human inborn errors directly validate these circuits: dominant-negative STAT3 mutations ablate Th17 cells and cause candidiasis and staphylococcal abscesses (Job syndrome), while selective JAK and TYK2 (deucravacitinib) inhibitors treat autoimmunity.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

/* Plate 8: NEW pure SVG axes/curve kinetic plot (<60 words) — Acute memory vs Chronic antigen TOX exhaustion */
function scH8(n){
  const A=axes(n?58:72,36,n?278:516,n?168:188,{
    xr:[0,8],yr:[0,1.05],xt:[[0,'0'],[1.5,'peak'],[4,'4'],[8,'8']],yt:[[0,'0'],[0.5,'mid'],[1,'high']],
    xlab:'time after infection or tumour onset (weeks)',ylab:'functional T-cell output'});
  const fAcute=x=>x<1.4?0.05+0.92*Math.sin((x/1.4)*Math.PI/2):0.34+0.63*Math.exp(-(x-1.4)/0.85);
  const fChron=x=>x<1.2?0.05+0.66*Math.sin((x/1.2)*Math.PI/2):0.08+0.63*Math.exp(-(x-1.2)/1.9);
  const fPd1=x=>0.25+0.36*Math.exp(-Math.pow((x-5.4)/1.2,2));
  let s=G('a-fade',0,A.s);
  /* Acute curve (BLUE) */
  s+=G('a-fade',.3,curve(A,fAcute,{col:BLUE,w:2.4})
    +T(FX(A.px(1.5)),FX(A.py(0.98)-8),'effector peak','lab mid f11')
    +T(FX(A.px(6.4)),FX(A.py(0.36)-10),'acute: memory + TRM','lab mid f11 halo'));
  /* Chronic exhaustion curve (RED) */
  s+=G('a-fade',.6,curve(A,fChron,{col:RED,w:2.2,dash:'6 3'})
    +`<circle cx="${FX(A.px(3.2))}" cy="${FX(A.py(fChron(3.2)))}" r="4" fill="${PAL.gold}" stroke="${INK}"/>`
    +T(FX(A.px(3.2)-(n?6:10)),FX(A.py(fChron(3.2))+18),'TCF1⁺ Tpex','mono end f10 halo')
    +Tc(FX(A.px(6.8)),FX(A.py(0.11)+15),'TOX⁺ terminal Tex',RED,10,'mono mid'));
  /* Anti-PD-1 rescue burst from TCF1+ Tpex */
  s+=G('a-fade',.9,curve(A,fPd1,{col:GREEN,w:1.9,from:3.2,to:7.4,dash:'3 2'})
    +Tc(FX(A.px(5.5)),FX(A.py(0.61)-8),'anti-PD-1 burst',GREEN,10,'mono mid','600'));
  return {vb:n?slim(A.y+A.h+52):wide(A.y+A.h+54),s};
}

/* Plate 9: Exhaustion, TRM, CD4 help & CD4 CTLs cards */
function scH9(n){
  const items=[
   ['TOX & TCF1⁺ Tpex (2019)','Chronic TCR NFAT without AP-1 induces TOX, locking epigenetic exhaustion (PD-1, TIM-3, LAG-3). Anti-PD-1 immunotherapy expands stem-like TCF1⁺ progenitor exhausted (Tpex) cells, not terminal Tex.'],
   ['Tissue-resident memory (TRM)','CD69⁺CD103⁺ TRM cells (driven by Hobit/Blimp-1 and TGF-β) permanently patrol skin, lung and gut without recirculating, firing immediate local IFN-γ alarms on re-exposure.'],
   ['CD4 help prevents helpless CD8s','CD4 T cells license cDC1s via CD40L and supply IL-2 to programme recallable CD8 memory; “helpless” CD8 T cells upregulate TRAIL and die upon secondary restimulation.'],
   ['CD4 CTLs & tissue Tph','Viral and tumour scRNA-seq atlases revealed abundant granzyme-B⁺ CD4 CTLs killing MHC-II⁺ targets directly, alongside CXCR5⁻ Tph cells driving B-cell follicles in inflamed organs.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

/* Plate 10: Targeted clinical biologics diagram (<60 words) */
function scH10(n){
  const N=n?{
    t2:{x:242,y:42,w:190,t:'IL-4Rα → Th2|(asthma, eczema)',f:CAT[1]},
    t23:{x:242,y:116,w:190,t:'IL-23p19 → path. Th17|(psoriasis & Crohn’s)',f:CAT[2]},
    t17:{x:242,y:190,w:190,t:'IL-17A → barrier/skin|(psoriasis; ✕ Crohn’s)',f:PAL.sand},
    pd:{x:242,y:264,w:190,t:'PD-1 brake on TCF1⁺|Tpex in tumours',f:CAT[0]}}
  :{
    t2:{x:206,y:56,w:210,t:'IL-4Rα → Th2|(asthma, eczema)',f:CAT[1]},
    t23:{x:516,y:56,w:210,t:'IL-23p19 → path. Th17|(psoriasis & Crohn’s)',f:CAT[2]},
    t17:{x:206,y:154,w:210,t:'IL-17A → skin vs gut|(psoriasis; ✕ Crohn’s)',f:PAL.sand},
    pd:{x:516,y:154,w:210,t:'PD-1 brake on|TCF1⁺ Tpex (cancer)',f:CAT[0]}};
  let s=G('a-fade',0,flow(N,[]));
  const drugs=n?[
    [18,42,140,42,'dupilumab'],
    [18,116,140,116,'risankizumab'],
    [18,190,140,190,'secukinumab'],
    [18,264,140,264,'anti-PD-1']]
  :[
    [22,56,94,56,'dupilumab'],
    [332,56,404,56,'risankizumab'],
    [22,154,94,154,'secukinumab'],
    [332,154,404,154,'anti-PD-1']];
  drugs.forEach(([x1,y1,x2,y2,d],i)=>{
    s+=G('a-fade',(.25+i*.15).toFixed(2),inh(x1+68,y1,x2,y2,{})+Tc(x1+64,y1+4,d,RED,11,'note end','600'));
  });
  return {vb:n?slim(306):wide(196),s};
}

/* Plate 11: Mouse vs human caveats */
function scH11(n){
  const items=[
   ['Cleaner dichotomy in mice','Classic Th1/Th2 polarisation came from inbred mice (Th2-biased BALB/c vs Th1-biased C57BL/6); outbred human memory CD4 T cells are routinely polyfunctional (e.g., Th1/Th17).'],
   ['Tfh & Th17 cytokine recipes','Mouse Tfh differentiation relies on IL-6 and IL-21, whereas human Tfh also uses IL-12 + TGF-β/Activin A; human naive Th17 induction needs IL-1β + IL-6 + IL-23.'],
   ['Transient human FOXP3','Activated human conventional CD4 T cells transiently express FOXP3 without becoming suppressive — human Treg identity requires CD25ʰⁱCD127ˡᵒ and CNS2 TSDR demethylation.'],
   ['Non-homologous IgG readouts','Mouse Th1 → IgG2a/c and Th2 → IgG1/IgE do not match human subclass names (human Th1 favours IgG1/IgG3; chronic Th2 favours IgG4 and IgE).']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

/* Plate 12: Milestones (fixed narrow col x=78 so 1995-2003 never overlaps!) */
function scH12(n){
  const rows=[
   ['1986','Mosmann & Coffman','define Th1 and Th2 mouse helper clones'],
   ['1995–03','Sakaguchi; Brunkow; Ramsdell','CD25⁺ Tregs & Foxp3 (Nobel Prize 2025)'],
   ['2005','Harrington; Park et al.','Th17 established as an IL-23/RORγt lineage'],
   ['2009','Johnston; Nurieva; Yu','Bcl6 identified as Tfh master regulator'],
   ['2017','Rao, Brenner et al.','CXCR5⁻ PD-1ʰⁱ Tph cells in inflamed joints'],
   ['2019','Khan; Scott; Alfei; Yao','TOX drives epigenetic T-cell exhaustion'],
   ['2021','Kiner, Benoist et al.','in vivo scRNA-seq CD4 tissue continuum']];
  const t=wtable(n,['Year','Who','Finding'],rows,n?[[10,8],[76,14],[182,21]]:[[24,9],[106,24],[312,38]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

const S=[
 {p:1,title:'Division of labour among CD4 T cells',draw:scH1,text:"Intracellular bacteria, large helminths, mucosal fungi and germinal-centre B cells demand completely different effector tools. Naive CD4 T cells read innate cytokines to deploy specialised helper programmes — or Foxp3⁺ regulatory restraint."},
 {p:1,title:'Naive CD4 polarisation: STAT to master TF',draw:scH2,text:"Once Signals 1 (pMHC–TCR) and 2 (CD80/86–CD28) prime a naive CD4 T cell, Signal 3 cytokines trigger specific JAK–STAT dimers that switch on lineage transcription factors: STAT4/1 → T-bet (Th1), STAT6 → GATA3 (Th2), STAT3 → RORγt (Th17), STAT3/4 → Bcl6 (Tfh) and STAT5 → Foxp3 (Treg)."},
 {p:1,title:'How the five subsets act on target cells',draw:scH3,text:"Each helper module arms a distinct partner cell: Th1 IFN-γ + CD40L supercharges macrophage killing; Th2 IL-4/5/13 recruits eosinophils and goblet mucus; Th17 IL-17/22 induces epithelial antimicrobial peptides and neutrophils; Tfh IL-21 + CD40L selects GC B cells; and Treg CTLA-4, IL-10 and TGF-β enforce tolerance."},
 {p:2,title:'Pioneer TFs and the single-cell continuum',draw:scH4,text:"TCR signalling first deploys pioneer factors BATF and IRF4 to open chromatin before STATs and master TFs bind. In vivo scRNA-seq (Cano-Gamez 2020; Kiner 2021) revealed that real CD4 effectors form a continuous, tissue-imprinted gradient rather than rigid in vitro boxes."},
 {p:2,title:'The effector modules in research depth',chips:'sub',draw:scH5,text:"Inspect each module’s modern frontier: cytotoxic CD4 CTLs, barrier IL-10⁺ versus IL-23-driven pathogenic Th17, non-lymphoid Tph cells in autoimmune tissues, and ST2⁺ amphiregulin-secreting tissue-repair Tregs."},
 {p:3,title:'Cross-regulation and plasticity',draw:scH6,text:"Reciprocal antagonism (T-bet ⊣ GATA3; Bcl6 ⊣ Blimp-1) stabilises fate, while microbial metabolites (3-oxoLCA vs butyrate/isoalloLCA) tip the TGF-β-dependent Th17/Treg balance. Bivalent histone marks let Th17 cells convert into pathogenic IFN-γ⁺ ex-Th17 cells in chronic inflammation."},
 {p:3,title:'JAK–STAT genetics and human disease',draw:scH7,text:"Human genetics confirms every STAT wire: STAT3 loss abolishes Th17 defence in Hyper-IgE (Job) syndrome, IL-12Rβ1/IFN-γR defects cause Mendelian susceptibility to mycobacterial disease (MSMD), and low-dose IL-2 selectively boosts STAT5 in Tregs."},
 {p:3,title:'Acute memory vs chronic T-cell exhaustion',draw:scH8,text:"When acute infection clears, 90% of effectors contract while survivors form long-lived memory and barrier TRM. Under chronic antigen (tumours, HIV, LCMV clone 13), persistent NFAT induces TOX to lock exhaustion — and anti-PD-1 works by triggering a proliferative burst from TCF1⁺ stem-like progenitor exhausted (Tpex) cells."},
 {p:3,title:'Exhaustion, TRM, CD4 help and Tph',draw:scH9,text:"Durable immunity depends on spatial and cellular cooperation: Hobit/Blimp-1-driven TRM guard mucosal portals, CD40L/IL-2 help rescues CD8 memory from TRAIL-mediated death, and TCF1⁺ Tpex sustain anti-tumour checkpoint responses."},
 {p:4,title:'Clinical biologics and a gut surprise',draw:scH10,text:"Helper biology underpins precision biologics — and taught a sharp clinical lesson: blocking IL-17A clears psoriasis plaques yet worsens Crohn’s disease because homeostatic IL-17A repairs gut tight junctions, whereas blocking upstream IL-23p19 selectively starves pathogenic Th17 cells and heals both."},
 {p:4,title:'Mouse vs human caveats',draw:scH11,text:"Human activated effectors transiently express FOXP3 without becoming Tregs, human Tfh cells respond strongly to IL-12/TGF-β, and mouse vs human IgG subclass numbers do not align — critical traps in translational immunology."},
 {p:4,title:'Primary milestones',draw:scH12,text:"From Mosmann and Coffman’s 1986 Th1/Th2 clones to Tfh (2009), Tph (2017), TOX exhaustion (2019), scRNA-seq continuums (2021) and the 2025 Treg Nobel Prize, CD4 biology links chromatin mechanics directly to clinical immunotherapy."}];
const CHIPS={sub:{list:SUB.map(s=>s.k),get:()=>subSel,set:k=>subSel=k}};
