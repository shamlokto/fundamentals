/*META
{"title":"The Germinal Centre","eyebrow":"Immunology · an animated primer","h1":"T–B border choreography, dark- and light-zone selection, fate switches and antibody feedback","parts":["Meeting at the T–B border","Inside the germinal centre","Fate switch & feedback","Human GCs & history"],"foot":"Research-grade primer (Pass 2: primary literature, live imaging and fate-mapping studies). Kinetic mechanisms were resolved in mice and validated in human lymph-node fine-needle aspirates.","description":"Linked recognition and pre-GC class switching at the T-B border, dark- and light-zone CXCR4/CXCR5 cycling, AID somatic hypermutation, c-Myc/mTORC1 division timers, Bcl6 vs IRF4/Blimp-1 vs Bach2 exit fate switch, Confetti clonal bursts, antibody feedback epitope masking, and persistent human mRNA-vaccine GCs."}
META*/
const FATE=[
 {k:'Plasma cell (late GC)',h:'Long-lived plasma cell (late GC)',rows:[
  ['Switch','IRF4ʰⁱ, Blimp-1 (Prdm1) & XBP1 on; Bcl6 & Pax5 off'],
  ['Signals','highest BCR affinity + strong CD40L / IL-21 help'],
  ['Niche','CXCR4 homing to CXCL12⁺ APRIL⁺ IL-6⁺ bone marrow'],
  ['Lifespan','secretes antibody for decades without dividing']],
  note:'Late GCs export high-affinity bone-marrow LLPCs.'},
 {k:'Memory B cell (early GC)',h:'Broad memory B cell (early GC)',rows:[
  ['Switch','Bach2ʰⁱ, Hhex⁺, CCR6⁺ quiescent exit programme'],
  ['Signals','lower BCR affinity & modest Tfh help (early GC)'],
  ['Breadth','fewer mutations preserve variant cross-reactivity'],
  ['Recall','rapid plasmablast burst on booster challenge']],
  note:'Early memory export acts as viral-variant insurance.'},
 {k:'Dark-zone re-entry',h:'Cyclic dark-zone re-entry',rows:[
  ['Timer','Tfh CD40L + ICOSL–ICOS induce c-Myc & mTORC1'],
  ['Divisions','c-Myc & Cyclin D3 set 1–6 inertial DZ divisions'],
  ['Pruning','unhelped clones undergo apoptosis (tingible-body Mφ)']],
  note:'pMHC-II density sets how many times a winner divides.'}];
let fateSel=0;

function scG1(n){
  return introPlate(n,{
    q:'How do B cells mutate and evolve higher-affinity antibodies within days, without losing breadth against future variants?',
    belief:'Germinal centres are Darwinian micro-engines inside lymphoid follicles. Activated B cells and pre-Tfh first meet at the T–B border (where most class switching already occurs), then cycle between dark-zone mutation and light-zone Tfh selection while exporting early broad memory before late high-affinity plasma cells.',
    items:['T–B border & linked recognition','Pre-GC class switching (Roco 2019)','Dark-zone SHM & light-zone selection','AID C→U mutagenesis & lymphoma risk','Bcl6 vs Blimp-1 vs Bach2 fate switch','Antibody feedback & >6-mo human GCs'],
    art:(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="50" fill="${CAT[6]}" stroke="${INK}" stroke-width="1.3"/>`
      +`<path d="M${cx-50} ${cy} a50 50 0 0 1 100 0 z" fill="${CAT[0]}" stroke="${INK}" stroke-width="1.3"/>`
      +T(cx,cy-18,'dark zone','lab mid f12')+T(cx,cy+23,'light zone','lab mid f12'),
    artH:130});
}

/* Plate 2: NEW pure SVG diagram (<60 words) — Follicle + T-zone anatomy & linked recognition at T-B border */
function scG2(n){
  let s='';
  if(!n){
    s+=G('a-fade',0,`<rect x="18" y="28" width="240" height="218" rx="14" fill="${PAL.blue}" opacity=".25"/>`
      +`<rect x="382" y="28" width="240" height="218" rx="14" fill="${PAL.sand}" opacity=".6"/>`
      +`<rect x="262" y="28" width="116" height="218" rx="8" fill="${PAL.gold}" opacity=".32"/>`
      +T(138,50,'T-cell zone (CCL19/21)','cname mid f14')
      +T(320,50,'T–B border','cname mid f14')
      +T(502,50,'B follicle (CXCL13)','cname mid f14'));
    /* Left: DC primes pre-Tfh (CXCR5 up) */
    s+=G('a-fade',.2,blob(74,132,26,20,PAL.lilac)+T(74,136,'cDC2','mono mid f10')
      +arw(104,132,144,132,{w:1.5})
      +blob(182,132,30,22,CAT[1])+T(182,130,'pre-Tfh','lab mid f11')+T(182,144,'CXCR5↑','mono mid f10')
      +arw(216,132,272,132,{w:1.8,blue:1}));
    /* Right: B cell binds intact antigen (CCR7 up) */
    s+=G('a-fade',.4,blob(464,132,32,22,CAT[0])+T(464,130,'B cell','lab mid f11')+T(464,144,'CCR7↑','mono mid f10')
      +`<circle cx="556" cy="132" r="14" fill="${PAL.teal}" stroke="${INK}"/>`+T(556,136,'Ag','mono mid f10')
      +arw(538,132,500,132,{w:1.5})
      +arw(428,132,368,132,{w:1.8,blue:1}));
    /* Center T-B border conjugate: Linked recognition */
    s+=G('a-fade',.7,blob(296,132,22,20,CAT[1])+T(296,136,'Tfh','mono mid f10')
      +blob(344,132,22,20,CAT[0])+T(344,136,'B','mono mid f11')
      +T(320,182,'Linked recognition:','lab mid f12')
      +T(320,199,'BCR captures intact Ag →','note mid f11')
      +T(320,215,'presents peptide–MHC-II','note mid f11')
      +T(320,231,'to receive CD40L + IL-21','mono mid f10'));
    return {vb:wide(262),s};
  }
  /* Narrow: T zone left, Follicle right, Linked recognition zoom below */
  s+=G('a-fade',0,`<rect x="14" y="20" width="154" height="128" rx="10" fill="${PAL.blue}" opacity=".25"/>`
    +`<rect x="192" y="20" width="154" height="128" rx="10" fill="${PAL.sand}" opacity=".6"/>`
    +T(91,38,'T zone (CCL19/21)','cname mid f12')+T(269,38,'Follicle (CXCL13)','cname mid f12')
    +blob(76,88,34,20,CAT[1])+T(76,86,'pre-Tfh','lab mid f11')+T(76,100,'CXCR5↑','mono mid f10')
    +blob(284,88,34,20,CAT[0])+T(284,86,'B cell','lab mid f11')+T(284,100,'CCR7↑','mono mid f10')
    +arw(114,88,166,88,{w:1.7,blue:1})+arw(246,88,194,88,{w:1.7,blue:1})
    +T(180,136,'meet at T–B border','mono mid f10'));
  s+=G('a-fade',.5,`<rect x="18" y="162" width="324" height="106" rx="10" fill="${PAL.gold}" opacity=".32"/>`
    +T(180,184,'Linked recognition at T–B border','cname mid f13')
    +blob(104,224,30,19,CAT[1])+T(104,228,'pre-Tfh','mono mid f10')
    +arw(138,218,218,218,{w:1.5,blue:1})+T(178,210,'CD40L + IL-21','mono mid f10')
    +arw(218,232,138,232,{w:1.5})+T(178,248,'pMHC-II → TCR','mono mid f10')
    +blob(254,224,30,19,CAT[0])+T(254,228,'B (BCR Ag)','mono mid f10'));
  return {vb:slim(282),s};
}

/* Plate 3: Pre-GC class switching & bifurcation (<60 words) */
function scG3(n){
  const N=n?{
    b:{x:180,y:40,w:248,t:'T–B border: CD40L + cytokines|trigger early AID & CSR!',f:CAT[1]},
    x:{x:94,y:144,w:152,t:'extrafollicular|plasmablasts',f:CAT[2]},
    g:{x:268,y:144,w:152,t:'GC founders|(Bcl6⁺ S1PR2⁺)',f:CAT[0]},
    s:{x:268,y:236,w:152,t:'inside GC:|SHM dominates',f:CAT[3]}}
  :{
    b:{x:150,y:106,w:244,t:'T–B border: CD40L + cytokines|trigger pre-GC CSR (Roco 2019)',f:CAT[1]},
    x:{x:466,y:50,w:254,t:'1. Extrafollicular wave:|rapid day 3–5 IgM / IgG',f:CAT[2]},
    g:{x:466,y:134,w:254,t:'2. GC founders (Bcl6⁺ S1PR2⁺):|enter follicle centre',f:CAT[0]},
    s:{x:466,y:214,w:254,t:'inside GC: CSR shuts down;|AID focuses on V(D)J SHM',f:CAT[3]}};
  let s=G('a-fade',0,flow(N,[['b','x',''],['b','g','',{blue:1}],['g','s','',{blue:1}]]));
  return {vb:n?slim(274):wide(252),s};
}

/* Plate 4: Pure SVG two-zone Dark Zone <-> Light Zone cycle (<60 words!) */
function scG4(n){
  let s='';
  if(!n){
    const cx=236, cy=146, R=112;
    s+=G('a-fade',0,`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${CAT[6]}" stroke="${INK}" stroke-width="1.4"/>`
      +`<path d="M${cx-R} ${cy} a${R} ${R} 0 0 0 ${2*R} 0 z" fill="${CAT[0]}" opacity=".55" stroke="${INK}" stroke-width="1.4"/>`
      +ln(cx-R,cy,cx+R,cy,INK,1.1,'4 3'));
    /* Top: Dark Zone */
    s+=G('a-fade',.2,T(cx,cy-76,'Dark zone (CXCR4ʰⁱ → CXCL12)','cname mid f14')
      +T(cx,cy-56,'FOXO1⁺ centroblasts','note mid f12')
      +box(cx-96,cy-44,192,30,PAL.cream,5)+T(cx,cy-25,'1–6 divisions + AID SHM','mono mid f11'));
    /* Bottom: Light Zone */
    s+=G('a-fade',.4,T(cx,cy+24,'Light zone (CXCR5⁺ → CXCL13)','cname mid f14')
      +box(cx-92,cy+34,86,32,PAL.gold,5)+T(cx-49,cy+54,'1. FDC pull','mono mid f10')
      +arw(cx-2,cy+50,cx+12,cy+50,{w:1.3})
      +box(cx+16,cy+34,82,32,CAT[1],5)+T(cx+57,cy+54,'2. Tfh help','mono mid f10')
      +T(cx,cy+86,'CD40L + IL-21 + ICOSL–ICOS','mono mid f10'));
    /* Cycling arrows left & right + apoptosis exit */
    s+=G('a-fade',.7,`<path d="M${cx+R+8} ${cy-36} Q${cx+R+38} ${cy} ${cx+R+8} ${cy+36}" stroke="#6A5B47" stroke-width="1.8" fill="none" marker-end="url(#ahp)"/>`
      +T(cx+R+42,cy+4,'test BCR','note start f12')
      +`<path d="M${cx-R-8} ${cy+36} Q${cx-R-38} ${cy} ${cx-R-8} ${cy-36}" stroke="${BLUE}" stroke-width="2.1" fill="none" marker-end="url(#ahb)"/>`
      +Tc(cx-R-42,cy-4,'c-Myc',BLUE,12,'mono end','600')+T(cx-R-42,cy+12,'timer','note end f11')
      +arw(cx+96,cy+72,456,222,{w:1.5,red:1})
      +Tc(464,226,'no help → apoptosis ✕',RED,12,'lab start','600')
      +T(464,244,'(tingible-body macrophage)','note start f11'));
    return {vb:wide(276),s};
  }
  const cx=180, cy=136, R=106;
  s+=G('a-fade',0,`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${CAT[6]}" stroke="${INK}" stroke-width="1.4"/>`
    +`<path d="M${cx-R} ${cy} a${R} ${R} 0 0 0 ${2*R} 0 z" fill="${CAT[0]}" opacity=".55" stroke="${INK}" stroke-width="1.4"/>`);
  s+=G('a-fade',.2,T(cx,cy-68,'Dark zone (CXCR4ʰⁱ)','cname mid f13')
    +T(cx,cy-48,'FOXO1⁺ centroblasts','note mid f11')
    +box(cx-92,cy-36,184,26,PAL.cream,4)+T(cx,cy-19,'1–6 divisions + AID SHM','mono mid f10'));
  s+=G('a-fade',.4,T(cx,cy+22,'Light zone (CXCR5⁺)','cname mid f13')
    +box(cx-84,cy+32,78,28,PAL.gold,4)+T(cx-45,cy+50,'FDC pull','mono mid f10')
    +box(cx+6,cy+32,78,28,CAT[1],4)+T(cx+45,cy+50,'Tfh help','mono mid f10')
    +T(cx,cy+78,'CD40L + ICOSL–ICOS','mono mid f10'));
  s+=G('a-fade',.7,`<path d="M${cx+R+6} ${cy-28} Q${cx+R+28} ${cy} ${cx+R+6} ${cy+28}" stroke="#6A5B47" stroke-width="1.7" fill="none" marker-end="url(#ahp)"/>`
    +T(cx+R+24,cy+4,'test','note start f11')
    +`<path d="M${cx-R-6} ${cy+28} Q${cx-R-28} ${cy} ${cx-R-6} ${cy-28}" stroke="${BLUE}" stroke-width="2" fill="none" marker-end="url(#ahb)"/>`
    +Tc(cx-R-22,cy+4,'c-Myc',BLUE,10,'mono end','600')
    +arw(cx,cy+R+4,cx,cy+R+30,{w:1.5,red:1})
    +Tc(cx,cy+R+46,'no help → apoptosis ✕ (tingible-body Mφ)',RED,11,'note mid'));
  return {vb:slim(298),s};
}

/* Plate 5: NEW pure SVG diagram (<60 words) — AID C->U somatic hypermutation & off-target hazard */
function scG5(n){
  let s='';
  const W=n?360:640;
  /* Transcription bubble at V(D)J WRCY hotspot */
  s+=G('a-fade',0,T(W/2,28,'AID deaminates C → U on transcribed V(D)J ssDNA','cname mid '+(n?'f13':'f15'))
    +`<path d="M${n?24:90} 70 H${n?104:220} Q${W/2} 36 ${n?256:420} 70 H${W-(n?24:90)}" stroke="${DNA}" stroke-width="2.3" fill="none"/>`
    +`<path d="M${n?24:90} 78 H${n?104:220} Q${W/2} 112 ${n?256:420} 78 H${W-(n?24:90)}" stroke="${DNA}" stroke-width="2.3" fill="none"/>`
    +wave(n?114:236,W/2+24,86,RNAC,2.4)
    +blob(W/2,54,28,14,PAL.gold)+T(W/2,58,'AID','mono mid f11')
    +Tc(W/2+42,56,'C → U',BLUE,12,'mono start','600'));
  /* 3 error-prone repair branches */
  const N=n?{
    u:{x:180,y:134,w:188,t:'U:G mismatch in V(D)J',f:PAL.sand},
    r1:{x:180,y:202,w:278,t:'1. Replication: C→T transition',f:CAT[0]},
    r2:{x:180,y:256,w:278,t:'2. UNG + Rev1: transversions',f:CAT[1]},
    r3:{x:180,y:310,w:278,t:'3. MSH2/6 + Pol η: A:T mutations',f:CAT[2]}}
  :{
    u:{x:320,y:134,w:188,t:'U:G mismatch (~1/V/div)',f:PAL.sand},
    r1:{x:114,y:216,w:188,t:'1. Direct replication|C→T / G→A transition',f:CAT[0]},
    r2:{x:320,y:216,w:188,t:'2. UNG abasic + Rev1|C:G transversions',f:CAT[1]},
    r3:{x:526,y:216,w:188,t:'3. MSH2/6 + Pol η|mutates A:T pairs',f:CAT[2]}};
  const E=n?[['u','r1','']]:[['u','r1',''],['u','r2',''],['u','r3','']];
  s+=G('a-fade',.4,flow(N,E)+(n?arw(180,216,180,240,{w:1.2})+arw(180,270,180,294,{w:1.2}):''));
  const hy=n?354:268;
  s+=G('a-fade',.8,Tc(W/2,hy,n?'Off-target MYC/BCL6 → lymphoma; AICDA → HIGM2':'Off-target AID hits MYC / BCL6 → Burkitt t(8;14) & DLBCL; AICDA loss → Hyper-IgM2',RED,11,'note mid'));
  return {vb:n?slim(hy+18):wide(hy+20),s};
}

/* Plate 6: Affinity kinetics, c-Myc timer & Confetti bursts (<60 words) */
function scG6(n){
  const A=axes(n?60:82,34,n?276:502,n?146:166,{
    xr:[0,6],yr:[0,4],xt:[0,2,4,6],yt:[[1,'10×'],[2,'100×'],[3,'10³×']],ydx:44,
    xlab:'weeks after immunisation',ylab:'serum affinity gain'});
  let s=G('a-fade',0,A.s);
  s+=G('a-fade',.3,curve(A,x=>0.4+2.1*(1-Math.exp(-x/1.4))+(x>4?1.2*(1-Math.exp(-(x-4)/0.65)):0),{col:BLUE,w:2.4})
    +ln(A.px(4),A.py(0),A.px(4),A.py(3.9),INK,1.1,'4 3')+T(A.px(4)+6,A.py(3.75),'booster','note start f11'));
  const by=n?230:248;
  s+=G('a-fade',.7,box(n?16:56,by,n?328:528,44,PAL.sand,6)
    +T(n?180:320,by+18,n?'pMHC-II → c-Myc → 1–6 DZ divisions':'pMHC-II density → c-Myc dose → 1–6 DZ divisions','mono mid f10')
    +T(n?180:320,by+35,n?'Confetti: bursts + permissive breadth':'Confetti GCs mix monoclonal bursts with permissive breadth','note mid f11'));
  return {vb:n?slim(by+58):wide(by+60),s};
}

/* Plate 7: NEW pure SVG diagram (<60 words) — Exit fate switch: Bcl6 vs IRF4/Blimp-1 plasma cell vs Bach2 memory B cell */
function scG7(n){
  const N=n?{
    g:{x:180,y:42,w:220,t:'Light-zone GC B cell|Bcl6⁺ Pax5⁺',f:CAT[0]},
    m:{x:92,y:156,w:156,t:'Early GC:|Bach2ʰⁱ Hhex⁺|Memory B',f:CAT[1]},
    p:{x:268,y:156,w:156,t:'Late GC:|IRF4ʰⁱ Blimp-1⁺|BM LLPC',f:CAT[2]}}
  :{
    g:{x:152,y:112,w:216,t:'Light-zone GC B cell|Bcl6⁺ Pax5⁺',f:CAT[0]},
    m:{x:474,y:56,w:254,t:'Early GC / modest Tfh help:|Bach2ʰⁱ Hhex⁺ → Memory B',f:CAT[1]},
    p:{x:474,y:170,w:254,t:'Late GC / top affinity + IL-21:|IRF4ʰⁱ Blimp-1⁺ → BM LLPC',f:CAT[2]}};
  const E=n?[['g','m',''], ['g','p','',{blue:1}]]
    :[['g','m','early export',{side:-1}],['g','p','late export',{blue:1,side:1}]];
  let s=G('a-fade',0,flow(N,E));
  const iy=n?218:222;
  s+=G('a-fade',.6,Tc(n?180:320,iy,n?'Bcl6 ⊣ Blimp-1  and  Blimp-1 ⊣ Bcl6':'Bistable exit switch: Bcl6 ⊣ Blimp-1  and  IRF4ʰⁱ/Blimp-1 ⊣ Bcl6 & Pax5',RED,11,'mono mid','600'));
  return {vb:n?slim(iy+20):wide(iy+22),s};
}

/* Plate 8: Fate explorer (fixed short keys <= 10 chars so 0 narrow overlap!) */
function scG8(n){
  const c=FATE[fateSel];
  return explorer(n,{h:c.h,sub:'light-zone fate choice',rows:c.rows,note:c.note},{y:32});
}

/* Plate 9: NEW pure SVG diagram (<60 words) — Antibody feedback epitope masking & Tfr restraint */
function scG9(n){
  let s='';
  if(!n){
    /* FDC presenting antigen with dominant head (masked by secreted IgG) + conserved stem (exposed for broad clone!) */
    s+=G('a-fade',0,`<rect x="24" y="28" width="592" height="156" rx="12" fill="${PAL.sand}" opacity=".55"/>`
      +T(44,52,'Antibody-feedback epitope masking (Tas 2022)','cname start f14')
      +box(54,96,76,42,PAL.gold,6)+T(92,121,'FDC','lab mid f13')
      /* Antigen: conserved stem + dominant tip */
      +box(134,108,58,18,CAT[1],3)+T(163,121,'stem','mono mid f10')
      +`<circle cx="206" cy="117" r="14" fill="${CAT[0]}" stroke="${INK}"/>`+T(206,121,'head','mono mid f10')
      /* Secreted IgG capping the dominant head */
      +box(228,105,74,24,PAL.grey,4)+T(265,121,'serum IgG','mono mid f10')
      +inh(306,117,366,117,{})+Tc(374,121,'blocks head-specific B cells',RED,11,'note start')
      /* Broad stem B cell wins! */
      +arw(163,130,163,158,{w:1.7,blue:1})+T(163,174,'selects conserved-stem B cells ✓','lab start f12'));
    /* Bottom strip: Foxp3+ Bcl6+ Tfr restraint */
    s+=G('a-fade',.5,blob(106,222,46,20,PAL.lilac)+T(106,226,'Foxp3⁺ Tfr','mono mid f11')
      +inh(156,222,256,222,{})
      +Tc(266,226,'neuritin + CTLA-4 ⊣ autoreactive GC B & runaway IgE',RED,12,'note start'));
    return {vb:wide(258),s};
  }
  s+=G('a-fade',0,`<rect x="16" y="20" width="328" height="178" rx="12" fill="${PAL.sand}" opacity=".55"/>`
    +T(180,42,'Antibody-feedback epitope masking','cname mid f13')
    +box(28,78,56,34,PAL.gold,5)+T(56,99,'FDC','lab mid f12')
    +box(88,87,52,16,CAT[1],3)+T(114,99,'stem','mono mid f10')
    +`<circle cx="154" cy="95" r="13" fill="${CAT[0]}" stroke="${INK}"/>`+T(154,99,'tip','mono mid f10')
    +box(176,84,74,22,PAL.grey,4)+T(213,99,'serum IgG','mono mid f10')
    +Tc(213,128,'masks dominant tip ⊣',RED,11,'note mid')
    +arw(114,108,114,148,{w:1.6,blue:1})+T(180,168,'shifts selection to conserved stem ✓','lab mid f11'));
  s+=G('a-fade',.5,blob(68,230,42,19,PAL.lilac)+T(68,234,'Foxp3⁺ Tfr','mono mid f10')
    +inh(114,230,158,230,{})
    +Tc(166,226,'neuritin & CTLA-4 ⊣',RED,11,'note start')
    +T(166,242,'self-reactive B & IgE','note start f11'));
  return {vb:slim(264),s};
}

/* Plate 10: Textbook vs modern GC paradigm table */
function scG10(n){
  const rows=[
   ['Where CSR happens','inside the GC light zone','pre-GC at T–B border (Roco 2019)'],
   ['Clonal competition','strict winner-takes-all','permissive breadth + bursts (Tas 2016)'],
   ['Output schedule','memory & plasma together','early memory → late LLPC (Weisel 2016)'],
   ['Secreted IgG','passive end product','masks epitopes inside GC (Tas 2022)']];
  const t=wtable(n,['Question',n?'Old dogma':'Old textbook view',n?'Modern data':'Modern primary data'],rows,n?[[10,10],[96,17],[226,18]]:[[24,16],[180,28],[392,33]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

/* Plate 11: Persistent human GCs, bone-marrow niches & secondary recall cards */
function scG11(n){
  const items=[
   ['Bone-marrow LLPC niches','Long-lived plasma cells (human CD19⁻CD38ʰⁱCD138⁺) dock on CXCL12⁺ stromal cells beside APRIL/IL-6-producing myeloid cells, secreting antibody for decades without mitosis.'],
   ['>6-month human mRNA GCs','Serial ultrasound-guided lymph-node fine-needle aspiration (FNA; Turner & Ellebedy, Nature 2021) proved SARS-CoV-2 mRNA vaccines sustain active human GCs for over six months.'],
   ['Secondary GC bottleneck','On boosting, memory B cells make the rapid plasmablast wave, whereas secondary GCs recruit mainly fresh naive B cells (Mesin, Cell 2020) unless epitope masking pulls memory clones back in.'],
   ['Breadth vs affinity balance','Exporting lower-affinity memory B cells early preserves cross-reactive templates ready to recognise future drifted viral variants that evade peak-affinity serum IgG.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

/* Plate 12: Mouse vs human GCs */
function scG12(n){
  const items=[
   ['Serial human FNA access','Human GCs once required surgical tonsillectomy; ultrasound-guided axillary lymph-node FNA now tracks live vaccine GCs longitudinally in healthy volunteers.'],
   ['GC lifespan mismatch','Mouse protein-in-alum GCs peak at 2 weeks and wane by 4–6 weeks, whereas human mRNA-vaccine and mucosal GCs routinely mature across 4–6+ months.'],
   ['Chronic mucosal baseline','Human tonsils and Peyer’s patches run continuous microbiota-driven GCs throughout life; SPF laboratory mice have far quieter baseline lymphoid tissue.'],
   ['Subclass readout trap','Mouse GC outputs (IgG1, IgG2a/c, IgG2b, IgG3) do not map 1:1 onto human IgG1–4 and IgA1/2 subclasses.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

/* Plate 13: Milestones */
function scG13(n){
  const rows=[
   ['1964','Eisen & Siskind','quantify progressive serum affinity maturation'],
   ['1991','Jacob, Kelsoe et al.','prove somatic hypermutation occurs inside GCs'],
   ['2000','Muramatsu & Honjo','discover AID drives both SHM and CSR'],
   ['2010','Victora & Nussenzweig','photoactivation shows Tfh help limits selection'],
   ['2016','Tas et al.; Weisel et al.','Confetti bursts & early-memory/late-LLPC switch'],
   ['2019','Roco, Vinuesa et al.','CSR occurs predominantly pre-GC at T–B border'],
   ['2021–22','Turner/Ellebedy; Tas','>6-mo human FNA GCs & antibody epitope masking']];
  const t=wtable(n,['Year','Who','Finding'],rows,n?[[10,7],[66,14],[176,22]]:[[24,8],[100,24],[310,38]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

const S=[
 {p:1,title:'Evolving better antibodies in real time',draw:scG1,text:"Antibody affinity can climb 100- to 10,000-fold over weeks after infection or vaccination. Germinal centres achieve this by coupling targeted DNA mutation in dividing dark-zone B cells to physical antigen extraction and limiting Tfh selection in the light zone."},
 {p:1,title:'Meeting at the T–B border: linked recognition',draw:scG2,text:"How do a 1-in-100,000 cognate B cell and T cell find each other? Antigen-engaged B cells upregulate CCR7 to move towards the T zone while DC-primed pre-Tfh upregulate CXCR5 to move towards the follicle, meeting at the T–B border where the B cell presents BCR-captured peptide on MHC-II (linked recognition; see the three humoral co-stimulation interfaces in Innate Instructs Adaptive)."},
 {p:1,title:'Bifurcation and pre-GC class switching',draw:scG3,text:"Crucial textbook update (Roco et al., Immunity 2019): early AID and Tfh cytokines drive class-switch recombination overwhelmingly at the T–B border BEFORE germinal-centre entry. Progeny then split into rapid day-3–5 extrafollicular plasmablasts or Bcl6⁺S1PR2⁺ germinal-centre founders."},
 {p:2,title:'Dark-zone and light-zone selection cycle',draw:scG4,text:"CXCR4ʰⁱ dark-zone centroblasts divide every 6–12 hours while AID mutates their V(D)J exons, then switch to CXCR5⁺ light-zone centrocytes. There, cells mechanically tug intact antigen off FDCs via myosin IIA and compete for Tfh CD40L/IL-21 (amplified by ICOSL–ICOS); losers die by apoptosis while winners receive a c-Myc division timer."},
 {p:2,title:'AID and somatic hypermutation at V(D)J',draw:scG5,text:"AID deaminates cytosine to uracil inside ssDNA R-loops and transcription bubbles at Ig WRCY hotspots. Instead of repairing U:G faithfully, GC B cells channel it into UNG/Rev1 base excision and MSH2–6/Pol η mismatch repair to mutate both C:G and A:T pairs (~10⁻³ per bp per division) — at the risk of off-target MYC/BCL6 lymphoma translocations."},
 {p:2,title:'The c-Myc timer and clonal bursts',draw:scG6,text:"Victora and Nussenzweig showed pMHC-II density proportionally sets c-Myc, mTORC1 and Cyclin D3, programming 1 to 6 dark-zone divisions without re-testing. Brainbow/Confetti tracking (Tas, Science 2016) revealed that occasional monoclonal bursts coexist with permissive polyclonal GCs that preserve diversity."},
 {p:3,title:'Exit fate switch: Bcl6, Blimp-1 and Bach2',draw:scG7,text:"Leaving the GC depends on a mutual transcriptional switch: top affinity and strong late-GC CD40L/IL-21 induce high IRF4 and Blimp-1 (extinguishing Bcl6/Pax5 and activating XBP1 to build bone-marrow plasma cells), whereas modest early-GC help preserves high Bach2/Hhex to export broad memory B cells."},
 {p:3,title:'Comparing the three light-zone fates',chips:'fate',draw:scG8,text:"Explore the molecular programmes separating late high-affinity plasma-cell export, early variant-ready memory B-cell export (Weisel, Immunity 2016), and c-Myc-timed dark-zone re-entry."},
 {p:3,title:'Antibody feedback, epitope masking and Tfr',draw:scG9,text:"Secreted high-affinity serum IgG re-enters active GCs and masks immunodominant epitopes on FDCs, steering ongoing selection toward conserved subdominant sites (Tas, Nature 2022). Simultaneously, Foxp3⁺Bcl6⁺ Tfr cells secrete neuritin to suppress autoreactive B cells and IgE."},
 {p:4,title:'Affinity maturation re-examined',draw:scG10,text:"Multiphoton photoactivation, Confetti fate-mapping and Roco’s switch mapping overturned four textbook assumptions: CSR precedes the GC, selection is often permissive, memory precedes plasma cells, and secreted antibody actively steers epitope breadth."},
 {p:4,title:'Persistent human GCs and recall dynamics',draw:scG11,text:"Ultrasound-guided human lymph-node fine-needle aspirates proved mRNA vaccines keep human GCs mutating for over six months (Turner & Ellebedy, 2021), while secondary GCs recruit fresh naive clones alongside epitope-steered memory B cells."},
 {p:4,title:'Mouse vs human GCs',draw:scG12,text:"Serial human lymph-node FNA bridges mouse genetics to vaccine trials, highlighting multi-month human GC persistence, chronic mucosal GCs and non-homologous mouse vs human IgG subclasses."},
 {p:4,title:'Primary milestones',draw:scG13,text:"From Eisen and Siskind (1964) and Honjo’s discovery of AID (2000) to two-photon selection (2010), pre-GC CSR (2019), human FNA tracking (2021) and antibody epitope masking (2022), the germinal centre is our clearest window into somatic evolution."}];
const CHIPS={fate:{list:FATE.map(f=>f.k),get:()=>fateSel,set:k=>fateSel=k}};
