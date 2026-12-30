/*META
{"title":"Antigen Presentation","eyebrow":"Immunology · an animated primer","h1":"MHC class I and II pathways, peptide editing, phagosomal rupture and metabolite display","parts":["Foundational pathways","Editing & cross-presentation","Non-classical CD1 & MR1","Polymorphism & restriction"],"foot":"Research-grade primer (Pass 2: primary literature, cryo-EM PLC structures and cross-presentation mechanisms). Pathways highlight key molecular checkpoints.","description":"Cytosolic MHC-I and endolysosomal MHC-II pathways, cryo-EM peptide-loading complex and TAPBPR editing, DRiPs, HLA-DM/DO and autophagy, DNGR-1/NOX2 phagosomal rupture, CD1 lipids and MR1 5-OP-RU/MR1T cancer sensing, HLA polymorphism, and Zinkernagel and Doherty's 1974 MHC restriction proof."}
META*/
function mhcIcon(cx,cy,k,f,lab,two,sub){
  return `<path d="M${FX(cx-26*k)} ${FX(cy)} q${FX(6*k)} ${FX(-22*k)} ${FX(20*k)} ${FX(-24*k)} l${FX(12*k)} 0 q${FX(14*k)} ${FX(2*k)} ${FX(20*k)} ${FX(24*k)} z" fill="${f}" stroke="${INK}" stroke-width="1.2"/>`
   +`<rect x="${FX(cx-10*k)}" y="${FX(cy-22*k)}" width="${FX(20*k)}" height="${FX(5*k)}" rx="2" fill="${CAT[2]}" stroke="${INK}" stroke-width=".9"/>`
   +(two?`<rect x="${FX(cx-13*k)}" y="${FX(cy)}" width="${FX(10*k)}" height="${FX(22*k)}" fill="${f}" stroke="${INK}" stroke-width="1"/>`
        +`<rect x="${FX(cx+3*k)}" y="${FX(cy)}" width="${FX(10*k)}" height="${FX(22*k)}" fill="${f}" stroke="${INK}" stroke-width="1"/>`
      :`<rect x="${FX(cx-11*k)}" y="${FX(cy)}" width="${FX(10*k)}" height="${FX(22*k)}" fill="${f}" stroke="${INK}" stroke-width="1"/>`
        +`<circle cx="${FX(cx+7*k)}" cy="${FX(cy+7*k)}" r="${FX(7*k)}" fill="${CAT[6]}" stroke="${INK}" stroke-width="1"/>`)
   +(lab?T(cx,FX(cy+38*k),lab,'note mid f12'):'')+(sub?T(cx,FX(cy+38*k+18),sub,'mono mid f11'):'');
}

function scP1(n){
  return introPlate(n,{
    q:'How does a cell show T cells what is happening inside its cytosol, its endosomes and its metabolism?',
    belief:'T cells cannot see intact native proteins. Two classical pathways — cytosolic MHC class I for CD8 T cells and endolysosomal MHC class II for CD4 T cells — load peptides curated by molecular editors, while cDC1 phagosomal rupture and monomorphic CD1 and MR1 expose dead-cell cargo, lipids and microbial metabolites.',
    items:['MHC class I & II architecture','Cytosolic MHC-I & endosomal MHC-II','PLC cryo-EM, TAPBPR & HLA-DM/DO','DNGR-1/NOX2 cross-presentation','CD1 lipids & MR1 5-OP-RU / MR1T','Zinkernagel–Doherty restriction proof'],
    art:(cx,cy)=>mhcIcon(cx-58,cy+6,1.35,CAT[0],'class I',0,'α + β₂m')+mhcIcon(cx+58,cy+6,1.35,CAT[1],'class II',1,'α + β'),
    artH:165});
}

/* Plate 2: Class I vs Class II architecture table */
function scP2(n){
  const rows=[
   ['Expression','all nucleated cells (loss triggers NK missing-self)','APCs, thymic epithelia, IFN-γ-induced tissues'],
   ['Chains & groove','α + β₂m; closed ends (8–10 aa; bulged to 14)','α + β; open ends (13–25+ aa; flanks touch TCR)'],
   ['Antigen source','cytosolic proteins, DRiPs & cross-presented cargo','endocytosed cargo + cytosolic autophagy'],
   ['Peptide editors','tapasin (in PLC) + TAPBPR + ERAP1/2 ruler','HLA-DM exchange modulated by HLA-DO'],
   ['Readout','CD8 (binds α3) → cytolysis & IFN-γ','CD4 (binds β2) → Tfh, macrophage & CD8 help']];
  const t=wtable(n,['Feature','MHC class I','MHC class II'],rows,n?[[10,10],[96,17],[230,17]]:[[24,15],[172,31],[404,32]],{y0:30,R:n?352:620});
  const p=para(n?16:24,t.y+14,'MHC class I surveys intracellular protein synthesis for viruses and tumours, whereas MHC class II samples vesicular cargo to coordinate helper T cells — yet active peptide editors govern kinetic stability in both.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

/* Plate 3: NEW pure SVG diagram (<60 words) — Foundational cytosolic MHC-I pathway */
function scP3(n){
  let s='';
  const W=n?360:640;
  /* Plasma membrane across top */
  s+=G('a-fade',0,membraneBand(n?16:32,W-(n?16:32),54,15,{sides:['outside (CD8 T cell)','cytosol'],sideX:n?18:36}));
  if(!n){
    /* 1. Cytosol proteasome (bottom left) -> 2. TAP1/2 into ER lumen -> 3. Calnexin/tapasin PLC -> 4. Golgi -> 5. Surface CD8 */
    s+=G('a-fade',.2,T(94,132,'1. Cytosolic protein','lab mid f12')
      +wave(48,140,146,RNAC,2.4)
      +arw(94,154,94,182,{w:1.5})
      +box(52,188,84,42,PAL.gold,8)+T(94,206,'proteasome','mono mid f11')+T(94,220,'peptides','note mid f10'));
    /* ER compartment bottom-centre */
    s+=G('a-fade',.4,`<rect x="196" y="158" width="256" height="120" rx="12" fill="${PAL.sand}" opacity=".65"/>`
      +T(324,178,'3. Endoplasmic reticulum (ER)','cname mid f13')
      +box(184,196,24,36,PAL.teal,4)+T(178,246,'2. TAP1/2','mono mid f11')
      +arw(140,212,180,212,{w:1.6,blue:1})
      +arw(212,212,248,212,{w:1.5,blue:1})
      +box(254,196,74,38,PAL.lilac,5)+T(291,212,'calnexin','mono mid f10')+T(291,226,'fold α+β₂m','note mid f10')
      +arw(332,215,358,215,{w:1.4})
      +box(362,194,76,42,CAT[0],5)+T(400,211,'tapasin','mono mid f10')+T(400,226,'PLC load','mono mid f10'));
    /* Golgi -> Surface */
    s+=G('a-fade',.7,`<ellipse cx="534" cy="166" rx="54" ry="22" fill="${PAL.green}" opacity=".55" stroke="${INK}"/>`
      +T(534,170,'4. Golgi','lab mid f12')
      +arw(442,208,510,188,{w:1.6,blue:1})
      +arw(534,140,534,88,{w:1.8,blue:1})
      +box(514,42,40,34,CAT[0],4)+T(534,63,'MHC-I','mono mid f10')
      +`<rect x="524" y="36" width="20" height="6" rx="2" fill="${PAL.gold}" stroke="${INK}"/>`
      +blob(534,14,44,12,PAL.blue)+T(460,24,'5. CD8⁺ TCR','cname end f13')+arw(466,20,486,20,{w:1.4}));
    return {vb:wide(294),s};
  }
  /* Narrow layout */
  s+=G('a-fade',.2,box(22,102,94,38,PAL.gold,7)+T(69,119,'1. proteasome','mono mid f10')+T(69,133,'peptides','note mid f10')
    +arw(69,144,69,176,{w:1.5,blue:1}));
  s+=G('a-fade',.4,`<rect x="20" y="192" width="320" height="108" rx="12" fill="${PAL.sand}" opacity=".65"/>`
    +box(52,180,36,20,PAL.teal,4)+T(98,190,'2. TAP1/2','mono start f10')
    +T(34,218,'3. ER lumen','cname start f13')
    +box(34,234,116,38,PAL.lilac,5)+T(92,257,'calnexin + β₂m','mono mid f10')
    +arw(154,253,184,253,{w:1.4})
    +box(188,234,136,38,CAT[0],5)+T(256,251,'tapasin PLC','mono mid f10')+T(256,265,'8–10 aa load','note mid f10'));
  s+=G('a-fade',.7,`<ellipse cx="268" cy="126" rx="58" ry="20" fill="${PAL.green}" opacity=".55" stroke="${INK}"/>`
    +T(268,130,'4. Golgi','lab mid f12')
    +arw(268,228,268,150,{w:1.6,blue:1})
    +arw(268,102,268,82,{w:1.7,blue:1})
    +box(248,44,40,30,CAT[0],4)+T(268,63,'MHC-I','mono mid f10')
    +T(268,24,'5. CD8⁺ T cell','cname mid f13'));
  return {vb:slim(314),s};
}

/* Plate 4: NEW pure SVG diagram (<60 words) — Foundational endolysosomal MHC-II pathway */
function scP4(n){
  let s='';
  const W=n?360:640;
  s+=G('a-fade',0,membraneBand(n?16:32,W-(n?16:32),54,15,{sides:['outside (CD4 T)','APC cytosol'],sideX:n?126:256}));
  if(!n){
    /* Left: Endocytosis of microbe -> endolysosome; Bottom: ER MHC-II + Ii plug -> Center MIIC (cathepsins -> CLIP; HLA-DM swap) -> Right surface CD4 */
    s+=G('a-fade',.2,rod(102,30,20,7,-15,'#8C6D46')+T(166,32,'1. exogenous antigen','note start f11')
      +arw(102,42,102,106,{w:1.6})
      +`<circle cx="102" cy="144" r="32" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.2"/>`
      +T(102,142,'endosome','lab mid f11')+T(102,157,'proteases','note mid f10')
      +arw(138,154,234,174,{w:1.6}));
    /* ER at bottom-left */
    s+=G('a-fade',.4,`<rect x="44" y="216" width="184" height="68" rx="10" fill="${PAL.sand}" opacity=".65"/>`
      +T(136,236,'2. ER: MHC-II + Ii (CD74)','lab mid f12')
      +T(136,254,'Ii plugs groove in ER','note mid f11')
      +arw(232,248,266,216,{w:1.6}));
    /* MIIC central chamber */
    s+=G('a-fade',.6,`<rect x="242" y="128" width="214" height="126" rx="16" fill="${PAL.lilac}" opacity=".35"/>`
      +T(349,150,'3. MIIC compartment','cname mid f14')
      +box(258,166,84,34,CAT[1],4)+T(300,187,'Ii → CLIP','mono mid f10')
      +arw(346,183,368,183,{w:1.5,blue:1})
      +box(372,166,70,34,PAL.teal,4)+T(407,187,'HLA-DM','mono mid f10')
      +T(349,224,'cathepsins trim Ii; HLA-DM','note mid f11')
      +T(349,240,'swaps CLIP for 13–25 aa peptide','note mid f11'));
    /* Surface export to CD4 T cell */
    s+=G('a-fade',.9,arw(460,170,540,88,{w:1.8,blue:1})
      +box(520,42,44,34,CAT[1],4)+T(542,63,'MHC-II','mono mid f10')
      +`<rect x="530" y="36" width="24" height="6" rx="2" fill="${PAL.gold}" stroke="${INK}"/>`
      +T(542,22,'4. CD4⁺ helper T cell','cname mid f13'));
    return {vb:wide(298),s};
  }
  s+=G('a-fade',.2,rod(74,30,18,6,-15,'#8C6D46')+T(96,34,'1. uptake','note start f11')
    +arw(74,42,74,98,{w:1.5})
    +`<circle cx="74" cy="130" r="28" fill="${PAL.cream}" stroke="${INK}"/>`+T(74,134,'endosome','note mid f10'));
  s+=G('a-fade',.4,`<rect x="18" y="252" width="144" height="62" rx="9" fill="${PAL.sand}" opacity=".65"/>`
    +T(90,274,'2. ER: MHC-II + Ii','lab mid f11')+T(90,292,'Ii blocks groove','note mid f10')
    +arw(120,248,162,216,{w:1.4}));
  s+=G('a-fade',.6,`<rect x="128" y="128" width="214" height="106" rx="14" fill="${PAL.lilac}" opacity=".35"/>`
    +arw(104,142,132,158,{w:1.4})
    +T(235,148,'3. MIIC endolysosome','cname mid f13')
    +box(142,160,78,30,CAT[1],4)+T(181,179,'Ii → CLIP','mono mid f10')
    +arw(224,175,244,175,{w:1.4,blue:1})
    +box(248,160,78,30,PAL.teal,4)+T(287,179,'HLA-DM','mono mid f10')
    +T(235,212,'swaps CLIP for peptide','note mid f11'));
  s+=G('a-fade',.9,arw(276,124,276,82,{w:1.8,blue:1})
    +box(254,44,44,30,CAT[1],4)+T(276,63,'MHC-II','mono mid f10')
    +T(276,24,'4. CD4⁺ T cell','cname mid f13'));
  return {vb:slim(328),s};
}

/* Plate 5: Active MHC-I immunopeptidome editing (DRiPs, ERAP1/2, cryo-EM PLC, TAPBPR) (<60 words) */
function scP5(n){
  const N=n?{
    c:{x:180,y:38,w:232,t:'DRiPs & spliced peptides|(immunoproteasome)',f:CAT[6]},
    t:{x:180,y:116,w:232,t:'TAP1/2 → ERAP1/2 ruler|(trims to 8–9 aa)',f:CAT[4]},
    l:{x:180,y:194,w:232,t:'cryo-EM PLC: 2× tapasin|–ERp57–calreticulin',f:CAT[0]},
    b:{x:180,y:272,w:232,t:'Golgi TAPBPR 2nd check|→ kinetic stability',f:CAT[1]}}
  :{
    c:{x:152,y:56,w:236,t:'DRiPs & spliced peptides|(immunoproteasome)',f:CAT[6]},
    t:{x:474,y:56,w:236,t:'TAP1/2 → ERAP1/2 ruler|(trims to 8–9 aa)',f:CAT[4]},
    l:{x:474,y:156,w:236,t:'cryo-EM PLC: 2× tapasin|–ERp57–calreticulin',f:CAT[0]},
    b:{x:152,y:156,w:236,t:'Golgi TAPBPR 2nd check|→ surface pMHC-I',f:CAT[1]}};
  let s=G('a-fade',0,flow(N,[['c','t',''],['t','l',''],['l','b','',{blue:1}]]));
  const ry=n?326:216;
  s+=G('a-fade',.6,arw(n?180:474,n?298:182,n?180:474,ry,{w:1.4,red:1,dash:'4 3'})
    +Tc(n?180:474,ry+16,'weak low-affinity peptides ejected',RED,11,'note mid'));
  return {vb:n?slim(ry+30):wide(ry+32),s};
}

/* Plate 6: Active MHC-II editing: HLA-DM vs HLA-DO, autophagy & MARCH1 (<60 words) */
function scP6(n){
  const N=n?{
    a:{x:92,y:42,w:158,t:'endocytosed|pathogen cargo',f:CAT[2]},
    g:{x:268,y:42,w:158,t:'autophagy (20–30%|cytosolic cargo)',f:CAT[5]},
    m:{x:180,y:132,w:220,t:'MIIC: HLA-DM widens|P1 pocket, swaps CLIP',f:CAT[4]},
    s:{x:180,y:222,w:220,t:'stable surface pMHC-II|on mature APC',f:CAT[1]}}
  :{
    a:{x:118,y:52,w:180,t:'endocytosed|pathogen cargo',f:CAT[2]},
    g:{x:118,y:140,w:180,t:'autophagy (20–30%|cytosolic cargo)',f:CAT[5]},
    m:{x:342,y:96,w:204,t:'MIIC: HLA-DM widens|P1 pocket, swaps CLIP',f:CAT[4]},
    s:{x:342,y:196,w:204,t:'stable surface pMHC-II|on mature APC',f:CAT[1]}};
  let s=G('a-fade',0,flow(N,[['a','m',''],['g','m',''],['m','s','',{blue:1}]]));
  if(!n){
    s+=G('a-fade',.6,inh(500,96,450,96,{})+Tc(506,94,'HLA-DO',RED,11,'mono start','600')+T(506,110,'(B cells / thymus)','note start f10')
      +inh(500,196,450,196,{})+Tc(506,194,'PRR ⊣ MARCH1',RED,11,'mono start','600')+T(506,210,'locks MHC-II','note start f10'));
    return {vb:wide(238),s};
  }
  s+=G('a-fade',.6,inh(22,272,54,272,{})+Tc(62,276,'HLA-DO ⊣ HLA-DM; PRR ⊣ MARCH1',RED,10,'note start'));
  return {vb:slim(296),s};
}

/* Plate 7: NEW pure SVG diagram (<60 words) — Cross-presentation: DNGR-1 / NOX2 phagosomal rupture & cross-dressing */
function scP7(n){
  let s='';
  if(!n){
    s+=G('a-fade',0,`<rect x="24" y="28" width="592" height="236" rx="16" fill="${PAL.lilac}" opacity=".22"/>`
      +T(46,52,'cDC1 cross-presentation (XCR1⁺ CLEC9A⁺)','cname start f14'));
    /* Phagosome with necrotic cell F-actin + DNGR-1 -> SYK -> NOX2 rupture */
    s+=G('a-fade',.2,`<path d="M214 108 A58 58 0 1 0 214 176" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.5"/>`
      +`<path d="M214 108 l10 12 l-8 12 M214 176 l10 -12 l-8 -12" stroke="${RED}" stroke-width="2" fill="none"/>`
      +blob(150,142,26,18,PAL.sand)+T(150,145,'corpse','note mid f11')
      +box(186,88,58,20,PAL.teal,3)+T(215,102,'DNGR-1','mono mid f10')
      +T(154,218,'SYK → NOX2 ROS','mono mid f11')+Tc(154,235,'phagosome ruptures',RED,11,'note mid'));
    /* Spilled antigen -> proteasome -> SEC22B/TAP -> MHC-I -> CD8 */
    s+=G('a-fade',.5,arw(224,142,286,142,{w:1.8,red:1})+T(255,130,'escape','note mid f11')
      +box(292,124,90,36,PAL.gold,6)+T(337,146,'proteasome','mono mid f11')
      +arw(386,142,428,142,{w:1.6,blue:1})
      +box(432,120,104,44,CAT[0],5)+T(484,139,'TAP + PLC','mono mid f11')+T(484,154,'(SEC22B)','note mid f10')
      +arw(540,142,586,142,{w:1.8,blue:1})+T(572,114,'CD8 CTL','cname mid f13'));
    /* Vacuolar IRAP & Cross-dressing notes */
    s+=G('a-fade',.8,box(292,194,144,36,PAL.sand,4)+T(364,210,'vacuolar route','lab mid f11')+T(364,224,'cathepsin S + IRAP','mono mid f10')
      +box(452,194,146,36,PAL.sand,4)+T(525,210,'cross-dressing','lab mid f11')+T(525,224,'intact pMHC-I transfer','note mid f10'));
    return {vb:wide(280),s};
  }
  s+=G('a-fade',0,`<rect x="14" y="20" width="332" height="292" rx="14" fill="${PAL.lilac}" opacity=".22"/>`
    +T(180,42,'cDC1 cross-presentation','cname mid f14'));
  s+=G('a-fade',.2,`<path d="M156 76 A46 46 0 1 0 156 144" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.4"/>`
    +`<path d="M156 76 l8 10 l-6 10 M156 144 l8 -10 l-6 -10" stroke="${RED}" stroke-width="2" fill="none"/>`
    +T(104,114,'dead cell','note mid f11')
    +box(130,58,56,18,PAL.teal,3)+T(158,71,'DNGR-1','mono mid f10')
    +T(110,174,'SYK → NOX2 ROS','mono mid f10')+Tc(110,190,'rupture',RED,11,'note mid'));
  s+=G('a-fade',.5,arw(168,110,214,110,{w:1.7,red:1})
    +box(220,92,108,36,PAL.gold,5)+T(274,114,'proteasome','mono mid f10')
    +arw(274,132,274,162,{w:1.6,blue:1})
    +box(212,166,120,40,CAT[0],5)+T(272,184,'TAP + PLC','mono mid f10')+T(272,198,'→ CD8 priming','note mid f10'));
  s+=G('a-fade',.8,box(26,226,148,40,PAL.sand,4)+T(100,244,'vacuolar route','lab mid f11')+T(100,258,'cathepsin S / IRAP','mono mid f10')
    +box(186,226,148,40,PAL.sand,4)+T(260,244,'cross-dressing','lab mid f11')+T(260,258,'intact pMHC-I','note mid f10'));
  return {vb:slim(326),s};
}

/* Plate 8: Non-classical CD1 & MR1 explorer */
const PRES=[
 {h:'MHC class I',rows:[
  ['Ligand','8–10 aa peptides (bulged up to 14 aa)'],
  ['Editors','tapasin (PLC), TAPBPR and ERAP1/2'],
  ['Read by','CD8 T cells + NK KIR / Ly49 receptors'],
  ['Genetics','hyperpolymorphic HLA-A, HLA-B, HLA-C']],
  note:'Viral MHC-I downregulation triggers NK killing.'},
 {h:'MHC class II',rows:[
  ['Ligand','13–25+ aa peptides in an open-ended groove'],
  ['Editors','HLA-DM exchange tuned by HLA-DO'],
  ['Sources','endocytosis + 20–30% cytosolic autophagy'],
  ['Genetics','hyperpolymorphic HLA-DP, HLA-DQ, HLA-DR']],
  note:'Open groove ends let flanking residues contact TCR.'},
 {h:'CD1 (a, b, c, d)',rows:[
  ['Ligand','lipids & glycolipids in deep hydrophobic pockets'],
  ['Human set','CD1a (skin), CD1b (mycolic acids), CD1c, CD1d'],
  ['Mouse trap','mice have only CD1d (iNKT); group 1 a–c absent'],
  ['Genetics','virtually monomorphic across all humans']],
  note:'Acyl tails bury inside CD1; polar heads face TCR.'},
 {h:'MR1 (MAIT & MR1T)',rows:[
  ['Vitamin B₂','5-OP-RU adduct from microbial riboflavin synthesis'],
  ['MAIT pool','1–10% of human blood T cells; ~40% in liver'],
  ['Cancer MR1T','MR1T cells sense tumour nucleobase adducts'],
  ['Genetics','monomorphic — universal T-cell therapy target']],
  note:'5-OP-RU forms a covalent Schiff base with MR1 Lys43.'}];
let presSel=0;
function scP8(n){
  const c=PRES[presSel];
  return explorer(n,{h:c.h,sub:'presenting molecule',rows:c.rows,note:c.note},{y:32});
}

/* Plate 9: NEW pure SVG diagram (<60 words) — Three grooves: Peptide (MHC), Lipid tails (CD1), Vitamin B2 adduct (MR1) */
function scP9(n){
  let s='';
  const drawCleft=(cx,cy,f,title,sub1,sub2,mode)=>{
    let g=`<path d="M${cx-66} ${cy} v36 q0 18 18 18 h96 q18 0 18 -18 v-36 h-22 v20 q0 8 -8 8 h-72 q-8 0 -8 -8 v-20 z" fill="${f}" stroke="${INK}" stroke-width="1.2"/>`;
    if(mode===0){
      /* Peptide backbone lying horizontally across pockets */
      g+=`<rect x="${cx-40}" y="${cy+6}" width="80" height="10" rx="4" fill="${PAL.gold}" stroke="${INK}"/>`
        +`<rect x="${cx-30}" y="${cy+16}" width="6" height="10" fill="${PAL.gold}" stroke="${INK}"/>`
        +`<rect x="${cx+24}" y="${cy+16}" width="6" height="10" fill="${PAL.gold}" stroke="${INK}"/>`;
    }else if(mode===1){
      /* Glycolipid: sugar head on top, two hydrophobic acyl tails buried deep in A'/F' channels */
      g+=`<polygon points="${cx},${cy-10} ${cx+12},${cy-2} ${cx+7},${cy+10} ${cx-7},${cy+10} ${cx-12},${cy-2}" fill="${PAL.lilac}" stroke="${INK}"/>`
        +`<path d="M${cx-6} ${cy+10} C${cx-26} ${cy+16} ${cx-28} ${cy+36} ${cx-18} ${cy+42} M${cx+6} ${cy+10} C${cx+26} ${cy+16} ${cx+28} ${cy+36} ${cx+18} ${cy+42}" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    }else{
      /* Small metabolite 5-OP-RU tethered covalently to Lys43 */
      g+=`<circle cx="${cx}" cy="${cy+12}" r="9" fill="${PAL.teal}" stroke="${INK}" stroke-width="1.2"/>`
        +ln(cx,cy+21,cx,cy+28,BLUE,2)+T(cx,cy+44,'Lys43 Schiff base','mono mid f10');
    }
    return g+T(cx,cy-22,title,'cname mid f14')+T(cx,cy+72,sub1,'mono mid f11')+T(cx,cy+88,sub2,'note mid f11');
  };
  if(!n){
    s+=G('a-fade',0,drawCleft(116,74,CAT[0],'MHC-I / II','8–25 aa peptide','anchor pockets',0));
    s+=G('a-fade',.3,drawCleft(320,74,CAT[1],'CD1a–d','lipid / mycolic acid','deep A′/F′ tunnels',1));
    s+=G('a-fade',.6,drawCleft(524,74,CAT[3],'MR1','5-OP-RU (riboflavin)','MAIT & cancer MR1T',2));
    return {vb:wide(184),s};
  }
  s+=G('a-fade',0,drawCleft(180,46,CAT[0],'MHC-I / II','8–25 aa peptide','anchor pockets',0));
  s+=G('a-fade',.3,drawCleft(180,178,CAT[1],'CD1a–d','glycolipid acyl tails','deep hydrophobic pockets',1));
  s+=G('a-fade',.6,drawCleft(180,310,CAT[3],'MR1','5-OP-RU vitamin B₂ adduct','MAIT & cancer MR1T',2));
  return {vb:slim(416),s};
}

/* Plate 10: HLA locus, polygeny & balancing selection (<60 words on diagram + crisp caption) */
function scP10(n){
  const cy=64, x0=n?14:38, gw=n?39:70, gap=n?3:5;
  const genes=n?['DP','DQ','DR','B','C','A']:['HLA-DP','HLA-DQ','HLA-DR','HLA-B','HLA-C','HLA-A'];
  let s=G('a-fade',0,T(x0+(n?76:106),34,'class II (CD4)','note start f12')+T(x0+(n?76:106)+3*(gw+gap),34,'class I (CD8 & NK)','note start f12'));
  ['maternal 6p21','paternal 6p21'].forEach((who,r)=>{
    const y=cy+r*44;
    s+=G('a-fade',(.2+r*.2).toFixed(1),T(x0,y+5,n?who.split(' ')[0]:who,'note start f12'));
    genes.forEach((g,i)=>{
      const x=x0+(n?76:106)+i*(gw+gap);
      s+=G('a-pop',(.3+r*.2+i*.05).toFixed(2),box(x,y-12,gw,24,i<3?CAT[1]:CAT[0],3)+T(x+gw/2,y+4,g,'mono mid f10'));
    });
  });
  const rows=[
   ['>35,000 HLA alleles','pathogen balancing selection + heterozygote advantage'],
   ['Disease anchors','B*27 spondyloarthritis; B*57 HIV control; DQ2/8 coeliac'],
   ['HLA-E leader check','displays HLA-A/B/C leader peptides to NK NKG2A brake']];
  const t=wtable(n,['Principle','Immunological consequence'],rows,n?[[12,15],[136,27]]:[[36,22],[230,48]],{y0:148,R:n?350:614,d0:.7});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:s+t.s};
}

/* Plate 11: Zinkernagel & Doherty (1974) experimental schematic (<60 words) */
function scP11(n){
  let s='';
  if(!n){
    s+=G('a-fade',0,T(28,32,'Zinkernagel & Doherty (1974): LCMV ⁵¹Cr cytotoxicity assay','cname start f15'));
    s+=G('a-fade',.2,mouse(86,120,1.25,{})+T(86,162,'LCMV-infected','lab mid f12')+T(86,178,'H-2ᵃ mouse','mono mid f11')
      +arw(134,120,186,120,{w:1.6})
      +blob(228,120,34,26,CAT[0])+T(228,120,'CD8 CTL','mono mid f11')+T(228,134,'(H-2ᵃ)','mono mid f10'));
    const tg=[
      ['LCMV + H-2ᵃ target','lysed (⁵¹Cr release)',true,PAL.green],
      ['LCMV + H-2ᵇ (wrong MHC)','not killed',false,PAL.sand],
      ['uninfected H-2ᵃ (no virus)','not killed',false,PAL.sand]];
    tg.forEach(([lab,res,ok,f],i)=>{
      const y=70+i*62;
      s+=G('a-fade',(.4+i*.25).toFixed(2),arw(268,120,346,y,{w:1.4,blue:ok})
        +blob(384,y,28,19,f)+mark(384,y,ok,10)
        +T(424,y-3,lab,'lab start f12')+Tc(424,y+14,res,ok?GREEN:RED,11,'note start','600'));
    });
    s+=G('a-fade',1.2,box(64,234,512,32,PAL.sand,5)+T(320,254,'Conclusion: one TCR simultaneously recognises viral peptide + self MHC','lab mid f13'));
    return {vb:wide(282),s};
  }
  s+=G('a-fade',0,T(16,28,'Zinkernagel & Doherty (1974)','cname start f14')
    +mouse(68,72,1.0,{})+T(68,104,'LCMV H-2ᵃ','mono mid f10')
    +arw(112,72,162,72,{w:1.5})
    +blob(214,72,38,22,CAT[0])+T(214,76,'H-2ᵃ CTL','mono mid f10')
    +arw(214,98,214,122,{w:1.4,blue:1}));
  const tg=[['LCMV + H-2ᵃ (matched)',true],['LCMV + H-2ᵇ (wrong MHC)',false],['uninfected H-2ᵃ',false]];
  tg.forEach(([lab,ok],i)=>{
    const y=148+i*50;
    s+=G('a-fade',(.4+i*.25).toFixed(2),blob(64,y,24,16,ok?PAL.green:PAL.sand)+mark(64,y,ok,9)
      +T(102,y+4,lab,'lab start f12'));
  });
  s+=G('a-fade',1.2,box(16,288,328,34,PAL.sand,5)+T(180,309,'TCR sees viral peptide + self MHC','lab mid f12'));
  return {vb:slim(336),s};
}

/* Plate 12: Mouse vs human caveats */
function scP12(n){
  const items=[
   ['HLA vs H-2 & ERAP2','Human HLA (chr 6: A/B/C, DP/DQ/DR) vs mouse H-2 (chr 17: K/D/L, I-A/I-E; C57BL/6 lacks I-E and L). Mice also lack ERAP2, altering N-terminal peptide trimming.'],
   ['Inbred vs outbred diversity','Inbred mice carry one homozygous haplotype (H-2ᵇ in C57BL/6, H-2ᵈ in BALB/c), masking the heterozygosity and linkage disequilibrium that shape human vaccine responses.'],
   ['Group 1 CD1 absence','Humans express CD1a, b, c and d; mice possess only CD1d, so human T-cell immunity to mycobacterial mycolic acids and skin lipids requires humanised CD1 transgenics.'],
   ['MAIT abundance gap','MAIT cells make up 1–10% of human blood T cells (up to 40% in liver) versus <0.1% in SPF lab mice, requiring CAST/EiJ strains or microbial priming to model human levels.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

/* Plate 13: Milestones */
function scP13(n){
  const rows=[
   ['1974','Zinkernagel & Doherty','LCMV killing proves MHC restriction (Nobel 1996)'],
   ['1985–86','Townsend et al.','CTL recognise short cytosolic viral peptides'],
   ['1987','Bjorkman & Wiley','HLA-A2 crystal reveals peptide in the groove'],
   ['1994–96','Cresswell; Mellins; Wiley','HLA-DM catalyses CLIP-to-peptide exchange'],
   ['2014','Corbett, McCluskey, Rossjohn','MR1 presents microbial riboflavin adduct 5-OP-RU'],
   ['2017','Blees, Tampé et al.','cryo-EM structure of the native MHC-I PLC'],
   ['2020–21','Crowther; Canton et al.','pan-cancer MR1T cells; DNGR-1/NOX2 phagosome rupture']];
  const t=wtable(n,['Year','Who','Finding'],rows,n?[[10,7],[66,14],[176,22]]:[[24,8],[100,24],[310,38]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

const S=[
 {p:1,title:'Displaying interior and exterior',draw:scP1,text:"T-cell receptors cannot bind native folded proteins; they inspect molecular fragments cradled in presenting grooves. Classical MHC class I and II pathways survey cytosolic synthesis and vesicular traffic, while phagosomal rupture, CD1 and MR1 expand surveillance to dead cells, lipids and metabolites."},
 {p:1,title:'Class I and class II architecture',draw:scP2,text:"MHC class I pairs a polymorphic α chain with β₂-microglobulin to form a closed 8–10-residue groove on almost every nucleated cell. MHC class II pairs polymorphic α and β chains into an open-ended groove on professional APCs for CD4 helper T cells."},
 {p:1,title:'The cytosolic MHC class I pathway',draw:scP3,text:"Cytosolic proteins (viral or self) are cleaved by the proteasome and pumped into the ER lumen through the ABC transporter TAP1/2. There, calnexin/calreticulin and tapasin inside the peptide-loading complex load 8–10-residue peptides onto MHC-I for export via the Golgi to CD8⁺ cytotoxic T cells."},
 {p:1,title:'The endolysosomal MHC class II pathway',draw:scP4,text:"In the ER, the invariant chain (Ii, CD74) plugs the MHC-II groove so endogenous ER peptides cannot bind and shepherds MHC-II into acidifying MIIC endolysosomes. Cathepsins trim Ii down to the short stub CLIP, which HLA-DM ejects in favour of endocytosed 13–25-residue pathogen peptides for CD4⁺ T cells."},
 {p:2,title:'Active MHC-I immunopeptidome editing',draw:scP5,text:"Rapidly degraded Defective Ribosomal Products (DRiPs; Yewdell) and proteasome-spliced peptides feed TAP within minutes of viral translation. Human ERAP1/2 trims N-termini to 8–9 residues (ERAP1 variants drive ankylosing spondylitis), cryo-EM revealed two symmetric tapasin–ERp57–calreticulin modules flanking TAP (Blees, Nature 2017), and TAPBPR re-edits complexes in the Golgi."},
 {p:2,title:'MHC-II editing: DM/DO, autophagy and MARCH1',draw:scP6,text:"HLA-DM wedges open the MHC-II P1 pocket to strip CLIP and weak binders, modulated in B cells and thymic DCs by the competitive inhibitor HLA-DO. Macroautophagy delivers 20–30% of MHC-II peptides from cytosolic/nuclear proteins, and innate PRR maturation shuts off MARCH1 to lock pMHC-II at the surface."},
 {p:2,title:'Cross-presentation: DNGR-1 and rupture',draw:scP7,text:"How do uninfected cDC1s load dead-cell viral antigens onto MHC-I? DNGR-1 (CLEC9A) binds F-actin exposed on necrotic corpses and activates SYK and NOX2 reactive oxygen species to rupture phagosomal membranes into the cytosol (Canton, Nature 2021), complemented by vacuolar cathepsin S/IRAP trimming and direct pMHC-I cross-dressing."},
 {p:3,title:'Classical and non-classical presenters',chips:'pres',draw:scP8,text:"Compare hyperpolymorphic classical MHC class I and II with monomorphic CD1a–d and MR1, which enable donor-unrestricted T-cell responses across unrelated individuals."},
 {p:3,title:'Peptides, lipids and vitamin B₂ adducts',draw:scP9,text:"Evolution reshaped the MHC fold for three chemistries: classical MHC hydrogen-bonds peptide backbones, CD1 buries hydrophobic acyl chains such as mycobacterial mycolic acids inside deep nonpolar A′/F′ tunnels, and MR1 forms a Lys43 Schiff base with microbial riboflavin precursor adducts (5-OP-RU) for MAIT cells and tumour metabolites for MR1T cells."},
 {p:4,title:'HLA polygeny and balancing selection',draw:scP10,text:"Codominant expression of maternal and paternal HLA-A, -B, -C and -DP, -DQ, -DR gives a heterozygous person up to six class I and six class II molecules. Pathogen-driven balancing selection maintains over 35,000 HLA alleles, while non-classical HLA-E presents classical leader peptides to inhibitory NK NKG2A receptors."},
 {p:4,title:'Zinkernagel & Doherty: MHC restriction',draw:scP11,text:"In 1974 Rolf Zinkernagel and Peter Doherty infected H-2ᵃ mice with LCMV and found their killer T cells lysed LCMV-infected H-2ᵃ targets, but spared both uninfected H-2ᵃ cells and LCMV-infected H-2ᵇ cells (1996 Nobel Prize). Townsend’s peptide proof and Bjorkman and Wiley’s 1987 HLA-A2 crystal sealed the structural paradigm."},
 {p:4,title:'Mouse vs human caveats',draw:scP12,text:"Mice lack ERAP2 and group 1 CD1a/b/c, maintain tiny MAIT pools in SPF housing, and are studied as homozygous inbred H-2 haplotypes — essential caveats when translating human antigen-presentation biology."},
 {p:4,title:'Primary milestones',draw:scP13,text:"From 1974 MHC restriction and the 1987 HLA-A2 groove crystal to MR1 5-OP-RU (2014), native PLC cryo-EM (2017), pan-cancer MR1T recognition (2020) and DNGR-1/NOX2 phagosomal rupture (2021), antigen presentation links metabolism directly to T-cell surveillance."}];
const CHIPS={pres:{list:['MHC class I','MHC class II','CD1 (a–d)','MR1 (MAIT & MR1T)'],get:()=>presSel,set:k=>presSel=k}};
