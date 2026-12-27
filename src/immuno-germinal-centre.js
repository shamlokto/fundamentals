/*META
{"title":"The Germinal Centre","eyebrow":"Immunology · an animated primer","h1":"Pre-GC switching, c-Myc division timers, clonal bursts and antibody feedback","parts":["Starting a response","Inside the germinal centre","Outputs & feedback","Species and history"],"foot":"Research-grade primer (Pass 2: primary literature, live imaging and fate-mapping studies). Most kinetic mechanisms were resolved in mice and validated in human lymph-node/tonsil fine-needle aspirates.","description":"Pre-GC class switching at the T-B border, dark and light zone CXCR4/CXCR5 dynamics, AID, c-Myc/mTORC1 division timers, Confetti clonal bursting vs permissive selection, temporal memory-to-plasma output switch, antibody feedback epitope masking, and Tfr control."}
META*/
const FATE=[
 {k:'Plasma cell (late GC)',rows:[['Identity','Blimp-1 (Prdm1), IRF4ʰⁱ and XBP1 switch on; Pax5 and Bcl6 switch off'],['Signals','strongest BCR affinity + maximal CD40L/IL-21 Tfh help; emerges mainly from late germinal centres (Weisel et al., 2016)'],['Niche','migrates via CXCR4 to CXCL12⁺/APRIL⁺/IL-6⁺ bone-marrow stromal niches'],['Lifespan','long-lived plasma cells (LLPCs) can persist for decades in humans without dividing']]},
 {k:'Memory B cell (early GC)',rows:[['Identity','Bach2ʰⁱ, Hhex⁺, CCR6⁺; exits predominantly from early germinal centres'],['Affinity & breadth','lower affinity and fewer mutations than LLPCs — deliberately preserving broad cross-reactivity against future viral variants'],['Recall','re-enters plasmablast bursts within days; can re-enter secondary GCs when circulating antibody masks dominant epitopes']]},
 {k:'Dark-zone re-entry',rows:[['Timer mechanism','Tfh help (CD40L + ICOSL–ICOS feedforward loop) induces c-Myc and mTORC1 in proportion to pMHC-II density (Victora/Nussenzweig)'],['Division count','c-Myc/mTORC1 and Cyclin D3 programme 1 to 6 consecutive dark-zone divisions without returning to the light zone (“inertial cycling”)'],['Selection','clones failing to capture antigen or win Tfh help die by apoptosis and are cleared by tingible-body macrophages']]}];
let fateSel=0;
function scG1(n){return introPlate(n,{q:'How do germinal centres balance rapid affinity maturation with keeping enough diversity to handle mutating pathogens?',
  belief:'Live multiphoton imaging and Brainbow/Confetti fate-mapping transformed germinal-centre (GC) biology: class switching actually happens mostly before GC entry, T follicular helper (Tfh) help programmes a c-Myc/mTORC1 division timer, early GCs export broad memory B cells before late GCs export high-affinity plasma cells, and secreted antibody feeds back to mask immunodominant epitopes.',
  items:['Pre-GC switching at the T–B border (Roco 2019)','DZ/LZ cycling and c-Myc/mTORC1 timers','AID, SHM and off-target translocations','Clonal bursts, permissive selection & antibody feedback','Early memory vs late LLPC temporal switch','Tfr cells, human FNA studies & milestones'],
  art:(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="52" fill="${CAT[6]}" stroke="${INK}"/>`+`<path d="M${cx-52} ${cy} a52 52 0 0 1 104 0 z" fill="${CAT[0]}" stroke="${INK}"/>`+T(cx,cy-18,'dark zone','note mid f12')+T(cx,cy+24,'light zone','note mid f12'),artH:130});}
function scG2(n){
  const N=n?{b:{x:180,y:40,w:235,t:'B cell binds antigen;|upregulates CCR7 & EBI2',f:CAT[0]},t:{x:180,y:120,w:235,t:'T–B border: Tfh help &|pre-GC class switching!',f:CAT[1]},x:{x:90,y:210,w:155,t:'extrafollicular|plasmablasts',f:CAT[2]},g:{x:270,y:210,w:155,t:'germinal centre|(Bcl6⁺ S1PR2⁺)',f:CAT[3]}}
    :{b:{x:110,y:60,w:185,t:'B cell binds antigen;|CCR7 & EBI2 up',f:CAT[0]},t:{x:335,y:60,w:210,t:'T–B border: Tfh help &|pre-GC class switching!',f:CAT[1]},x:{x:225,y:170,w:185,t:'extrafollicular|plasmablasts',f:CAT[2]},g:{x:465,y:170,w:175,t:'germinal centre|(Bcl6⁺ S1PR2⁺)',f:CAT[3]}};
  const E=[['b','t','',{}],['t','x','',{}],['t','g','',{}]];
  let s=G('a-fade',0,flow(N,E));
  const it=[['Textbook correction — CSR precedes the GC','Roco et al. (Immunity, 2019) proved that class-switch recombination (CSR) occurs overwhelmingly at the T–B border BEFORE germinal-centre entry, triggered by early activation-induced cytidine deaminase (AID) and T-cell cytokines; once inside the GC, CSR drops sharply while somatic hypermutation (SHM) dominates.'],
   ['Chemotactic confinement','B cells entering the GC switch on Bcl6 and S1PR2 (which confines them to the follicle centre against surrounding sphingosine-1-phosphate [S1P] gradients), while early extrafollicular plasmablasts supply rapid low-affinity IgM/IgG.'],
   ['Linked recognition','The B cell endocytoses intact antigen via its B-cell receptor (BCR) and presents peptides on major histocompatibility complex class II (MHC-II) to a cognate Tfh cell — enabling non-protein antigens (like polysaccharides in conjugates) to recruit T-cell help.']];
  const b=bullets(n?24:30,n?290:240,it,n?44:88,{d0:.6,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scG3(n){
  const cx=n?180:180, cy=n?120:130, R=n?90:100;
  let s=G('a-fade',0,`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${CAT[6]}" stroke="${INK}" stroke-width="1.4"/>`+`<path d="M${cx-R} ${cy} a${R} ${R} 0 0 1 ${2*R} 0 z" fill="${CAT[0]}" stroke="${INK}" stroke-width="1.4"/>`);
  s+=G('a-fade',.3,T(cx,cy-R/2,'dark zone (CXCR4ʰⁱ)','lab mid f13')+T(cx,cy-R/2+18,'FOXO1, AID, 1–6 divisions','note mid f12')+T(cx,cy+R/2-6,'light zone (CXCR5⁺)','lab mid f13')+T(cx,cy+R/2+12,'FDC capture & Tfh help','note mid f12'));
  s+=G('a-fade',.6,arw(cx+R*0.55,cy-12,cx+R*0.55,cy+22,{w:1.6})+arw(cx-R*0.55,cy+22,cx-R*0.55,cy-12,{w:1.6})+T(cx+R*0.55+7,cy+16,'test','note start f12 halo')+T(cx-R*0.55-7,cy+16,'c-Myc','note end f12 halo'));
  const it=[['Dark zone (CXCR4 → CXCL12)','FOXO1 sustains the dark-zone programme: B cells divide every 6–12 h while AID mutates V(D)J exons.'],
   ['Light zone (CXCR5 → CXCL13)','Centrocytes mechanically pull intact immune complexes off follicular dendritic cells (FDCs) using myosin IIA — a physical affinity test — then present peptide–MHC-II (pMHC-II) to Tfh cells.'],
   ['ICOSL–ICOS feedforward loop','Strong Tfh CD40L upregulates B-cell inducible T-cell costimulator ligand (ICOSL), which binds Tfh ICOS to enlarge the T–B contact area and trigger c-Myc and mTORC1 (Liu et al., Nature 2015).']];
  const b=bullets(n?24:300,n?cy+R+24:40,it,n?44:44,{d0:.9,gap:20});
  const h=n?b.y:Math.max(b.y,cy+R+20);
  return {vb:n?slim(h-4):wide(h),s:s+b.s};
}
function scG4(n){
  const items=[['Mechanism of AID','Activation-induced cytidine deaminase deaminates cytosine to uracil specifically in single-stranded DNA exposed during RNA Pol II pausing and R-loop formation at WRCY hotspots in Ig loci.'],
   ['Error-prone repair = SHM','Replication over U gives C→T transitions; uracil-DNA glycosylase (UNG) base excision + Rev1 yields transversions; MSH2/MSH6 mismatch repair + Pol η mutates A:T pairs — yielding ~10⁻³ mutations/bp/division (~1 per V region).'],
   ['Off-target hazard','AID also hits highly transcribed super-enhancer oncogenes (MYC, BCL6), causing the t(8;14) MYC–IGH translocation of Burkitt lymphoma and mutations in diffuse large B-cell lymphoma (DLBCL).'],
   ['Hyper-IgM type 2','Biallelic AICDA mutations abolish both CSR and SHM, leaving patients with elevated unmutated IgM and recurrent bacterial infections.']];
  const c=cards(n,items,{y:24});
  const p=para(n?16:24,c.y+12,'Muramatsu, Honjo and colleagues discovered AID in 2000; subsequent genome-wide mapping revealed how transcription-coupled super-enhancers direct AID — and why B-cell lymphomas arise overwhelmingly from germinal-centre B cells.',n?50:92,'note start f13',17,1);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:c.s+p.s};
}
function scG5(n){
  const A=axes(n?62:70,n?40:40,n?274:500,n?150:170,{xr:[0,6],yr:[0,4],xt:[0,2,4,6],yt:[],xlab:'weeks after immunisation',ylab:'average affinity (illustrative)'});
  let s=G('a-fade',0,A.s);
  s+=G('a-draw',.4,curve(A,x=>0.5+2.1*(1-Math.exp(-x/1.5))+(x>4?1.1*(1-Math.exp(-(x-4)/0.7)):0),{col:BLUE}));
  s+=G('a-fade',.8,`<line x1="${A.px(4)}" y1="${A.py(0)}" x2="${A.px(4)}" y2="${A.py(3.9)}" stroke="${INK}" stroke-dasharray="4 3" stroke-width="1"/>`+T(A.px(4)+6,A.py(3.75),'booster','note start f12'));
  const it=[['Clonal bursts vs permissive selection','Brainbow/Confetti fate-mapping (Tas et al., Science 2016) showed some GCs undergo rapid “clonal bursts” where one high-affinity clone takes over, while neighbouring GCs remain astonishingly polyclonal, preserving low-affinity clones (Kuraoka et al., 2016).'],
   ['Antibody feedback & epitope masking','Secreted high-affinity IgG enters ongoing GCs and masks immunodominant epitopes on FDCs, steering selection towards subdominant or conserved epitopes (Tas et al., Nature 2022; Schaefer-Babajew et al., 2023).'],
   ['Tfr restraint','Foxp3⁺ Bcl6⁺ follicular regulatory T cells (Tfr) secrete neuritin and suppress self-reactive B-cell and IgE emergence inside the GC.']];
  const b=bullets(n?24:30,n?250:270,it,n?44:88,{d0:.9,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scG6(n){const c=FATE[fateSel];return explorer(n,{h:c.k,sub:'outcome for a light-zone B cell',rows:c.rows,note:'Weisel et al. (Immunity, 2016) demonstrated a temporal switch: early GCs preferentially export broad, lower-affinity memory B cells; late GCs preferentially export high-affinity bone-marrow plasma cells.'},{y:32});}
function scG7(n){
  const items=[['Bone-marrow LLPC niches','Long-lived plasma cells (CD19⁻CD38ʰⁱCD138⁺ in humans) settle beside CXCL12⁺ stromal cells and eosinophils/megakaryocytes supplying APRIL and IL-6, surviving for decades without dividing.'],
   ['Persistent human GCs after mRNA','Ultrasound-guided human lymph-node fine-needle aspiration (FNA; Turner/Ellebedy, Nature 2021) proved SARS-CoV-2 mRNA vaccines sustain active human GCs for >6 months — far longer than textbook 3-week mouse GCs.'],
   ['Secondary GC bottleneck','On boosting, memory B cells dominate rapid plasmablast output, whereas secondary GCs are seeded largely by naive B cells (Mesin et al., Cell 2020) — unless epitope masking or variant antigens recruit memory B cells back in.'],
   ['Affinity vs breadth trade-off','Early memory B-cell export acts as evolutionary insurance: lower-affinity mutated clones retain enough cross-reactivity to recognise drifted viral variants later.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scG8(n){
  const items=[['Human FNA revolution','Historically human GCs were studied only in resected tonsils; serial ultrasound-guided lymph-node FNA now tracks live human vaccine GCs longitudinally in healthy volunteers.'],
   ['GC duration','Protein-in-alum GCs in mice typically peak at 2 weeks and wane by 4–6 weeks; human mRNA-vaccine and mucosal Peyer’s patch GCs persist for many months.'],
   ['Chronic mucosal GCs','Human gut and tonsils run continuous microbiota-driven GCs; specific-pathogen-free (SPF) laboratory mice have far quieter baseline GCs.'],
   ['IgG subclass mapping','Mouse GC outputs (IgG1, IgG2a/c, IgG2b, IgG3) do not map 1:1 onto human IgG1–4 and IgA1/2.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scG9(n){
  const rows=[['1964','Eisen and Siskind','measure progressive affinity maturation over weeks'],
   ['1991','Jacob, Kelsoe et al.','microdissection proves SHM happens in germinal centres'],
   ['2000','Muramatsu, Honjo et al.','AID drives both somatic hypermutation and class switching'],
   ['2010','Victora, Nussenzweig et al.','two-photon photoactivation proves Tfh help is the limiting selection signal'],
   ['2016','Tas et al.; Weisel et al.','Confetti clonal bursts & temporal switch from memory to LLPC output'],
   ['2019','Roco, Vinuesa et al.','CSR occurs predominantly BEFORE GC entry at the T–B border'],
   ['2021–22','Turner/Ellebedy; Tas et al.','>6-month human mRNA GCs by FNA; antibody feedback masks dominant epitopes']];
  const t=wtable(n,['Year','Who','Finding'],rows,n?[[10,7],[66,14],[176,22]]:[[24,8],[100,24],[310,38]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
const S=[
 {p:1,title:'Affinity maturation re-examined',draw:scG1,text:"Live imaging, Confetti fate-mapping and human lymph-node FNA have overturned several germinal-centre dogmas: CSR precedes GC entry, Tfh help sets a c-Myc division timer, and secreted antibody actively steers ongoing selection."},
 {p:1,title:'Pre-GC switching at the T–B border',draw:scG2,text:"Crucial update to textbooks: class-switch recombination happens overwhelmingly at the T–B border before B cells enter the germinal centre (Roco et al., 2019), whereas somatic hypermutation takes over inside the GC."},
 {p:2,title:'Dark and light zone dynamics',draw:scG3,text:"Light-zone B cells mechanically pull antigen off FDCs and compete for Tfh help via an ICOSL–ICOS feedforward loop, which induces c-Myc and mTORC1 to programme 1–6 dark-zone divisions."},
 {p:2,title:'AID, SHM and lymphoma risk',draw:scG4,text:"AID deaminates cytosines in R-loops at Ig loci; error-prone base-excision and mismatch repair create ~1 mutation per V region per division — at the cost of off-target MYC/BCL6 translocations in GC B-cell lymphomas."},
 {p:2,title:'Clonal bursts and antibody feedback',draw:scG5,text:"GCs balance rapid clonal bursts against permissive retention of low-affinity clones. Circulating high-affinity IgG feeds back onto FDCs to mask immunodominant sites and redirect selection to conserved subdominant epitopes."},
 {p:3,title:'Temporal switch in GC output',chips:'fate',draw:scG6,text:"GCs switch output over time: early GCs export broad, lower-affinity memory B cells as insurance against viral drift, while late GCs export high-affinity bone-marrow plasma cells."},
 {p:3,title:'Persistent human GCs and recall',draw:scG7,text:"Serial human lymph-node fine-needle aspirates revealed SARS-CoV-2 mRNA GCs lasting over six months, while secondary GCs on boosting are seeded mostly by naive B cells unless epitope masking recruits memory clones."},
 {p:4,title:'Mouse vs human GCs',draw:scG8,text:"Serial human FNA now bridges classic mouse fate-mapping to real human vaccine kinetics, revealing much longer GC persistence than textbook 3-week mouse alum models."},
 {p:4,title:'Primary milestones',draw:scG9,text:"From Eisen and Siskind (1964) to photoactivation (2010), pre-GC CSR (2019), human FNA (2021) and antibody-feedback epitope masking (2022), the germinal centre is a quantitative evolutionary engine."}];
const CHIPS={fate:{list:FATE.map(f=>f.k),get:()=>fateSel,set:k=>fateSel=k}};
