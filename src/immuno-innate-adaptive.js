/*META
{"title":"Innate Instructs Adaptive","eyebrow":"Immunology · an animated primer","h1":"How innate sensing, inflammasomes and dendritic-cell niches license adaptive immunity","parts":["The problem","Innate sensing","Dendritic cells","Three signals"],"foot":"Research-grade primer (Pass 2: primary literature and current debates). Receptor lists and DC taxonomy reflect modern single-cell and structural studies.","description":"Anatomical DC migration from barrier tissue to lymph node, the three-signal immunological synapse, compartmentalised PRR and guard sensing, cGAS-STING and bacterial CBASS origins, GSDMD and NINJ1 pyroptosis, modern DC subsets (cDC2A/B, DC3, mregDC, Thetis), and mouse vs human innate caveats."}
META*/
const PRRS=[
 {k:'TLRs, surface',h:'Surface Toll-like receptors',rows:[
  ['Examples','TLR2 (with TLR1 or TLR6), TLR4 (MD-2/CD14), TLR5'],
  ['Ligands','bacterial lipoproteins, LPS lipid A, flagellin'],
  ['Adaptors','MyD88 (TIRAP); endocytosed TLR4 switches to TRIF'],
  ['Output','NF-κB, MAPK and TRIF-driven IRF3 type I IFN']],
  note:'Compartment switch links NF-κB to IFN-I.'},
 {k:'TLRs, endosomal',h:'Endosomal nucleic-acid TLRs',rows:[
  ['Examples','TLR3, TLR7, TLR8, TLR9 (chaperoned by UNC93B1)'],
  ['Ligands','dsRNA (TLR3), ssRNA fragments (TLR7/8), CpG DNA (TLR9)'],
  ['Safeguard','endolysosomal cleavage + UNC93B1 block self-DNA/RNA'],
  ['Output','IRF7/IRF3 type I interferons and IL-12 / IL-6']],
  note:'Nucleic-acid TLRs signal inside endosomes.'},
 {k:'CLRs',h:'C-type lectin receptors',rows:[
  ['Examples','Dectin-1 (CLEC7A), Dectin-2, Mincle, DNGR-1 (CLEC9A)'],
  ['Ligands','fungal β-glucans/mannans, TDM, necrotic F-actin'],
  ['Signalling','hemITAM / FcRγ → Syk → CARD9–BCL10–MALT1'],
  ['Output','IL-1β, IL-6, IL-23 (Th17); DNGR-1 cross-presents']],
  note:'CLRs drive Th17 and dead-cell sensing.'},
 {k:'NLRs & Guard',h:'Cytosolic NLRs & guard sensors',rows:[
  ['Sensors','NOD1/2, NAIP–NLRC4, NLRP3, NLRP1 and Pyrin'],
  ['Cues','muropeptides, T3SS/flagellin, K⁺ efflux, RhoA block'],
  ['Complex','RIPK2 (NODs) or ASC speck → caspase-1 (casp-4/5/11)'],
  ['Execution','IL-1β/IL-18 release, GSDMD pores & NINJ1 rupture']],
  note:'Guard sensors detect virulence activity.'},
 {k:'RLRs',h:'Cytosolic RIG-I-like receptors',rows:[
  ['Sensors','RIG-I, MDA5 and regulator LGP2'],
  ['Ligands','5′-ppp short dsRNA (RIG-I); long dsRNA (MDA5)'],
  ['Adaptor','CARD oligomerisation on mitochondrial MAVS'],
  ['Output','TBK1–IRF3 type I and type III interferons']],
  note:'RLRs detect cytosolic viral dsRNA.'},
 {k:'cGAS–STING',h:'Cytosolic DNA & CBASS origins',rows:[
  ['Sensor','cGAS (silenced on nuclear nucleosome acidic patches)'],
  ['Messenger','2′3′-cGAMP binds ER STING → Golgi TBK1–IRF3'],
  ['Origins','evolved from bacterial anti-phage CBASS defence'],
  ['Output','type I IFN, autophagy and senescence signals']],
  note:'cGAS, STING and TIRs began in bacteria.'}];
let prrSel=0;

function dcCell(cx,cy,r,fill){
  let d='';
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6, rr=i%2?r*0.58:r*1.12;
    d+=(i?' L':'M')+FX(cx+rr*Math.cos(a))+' '+FX(cy+rr*Math.sin(a));
  }
  return `<path d="${d} Z" fill="${fill}" stroke="${INK}" stroke-width="1.2" class="tint"/>`;
}

function scA1(n){
  return introPlate(n,{
    q:'How does a naive T cell know a peptide comes from a pathogen rather than harmless self?',
    belief:'A T cell cannot read danger from peptide sequence alone. Innate sensors — Toll-like receptors, cGAS–STING and guard inflammasomes — license specialised dendritic cells, which migrate to lymph-node niches to deliver signals 1, 2 and 3.',
    items:['Tissue-to-lymph-node DC journey','The three-signal synapse','Compartmentalised PRR & guard sensing','Inflammasomes, GSDMD pores & NINJ1','Modern DC taxonomy & LN niches','Mouse, human and wildling caveats'],
    art:(cx,cy)=>dcCell(cx-56,cy,30,PAL.lilac)+T(cx-56,cy+4,'DC','lab mid f13')
      +blob(cx+58,cy,25,25,PAL.blue)+T(cx+58,cy+4,'T','lab mid f13')
      +arw(cx-20,cy-9,cx+29,cy-9,{w:1.5})+arw(cx-20,cy+3,cx+29,cy+3,{w:1.5})+arw(cx-20,cy+15,cx+29,cy+15,{w:1.5,blue:1,dash:'4 3'})
      +T(cx+4,cy-28,'signals 1, 2, 3','note mid f12'),
    artH:130});
}

/* Plate 2: NEW pure SVG diagram (<60 words) — Anatomical journey from barrier tissue via afferent lymph to LN T-zone */
function scA2(n){
  let s='';
  if(!n){
    /* Wide: 3 anatomical zones left-to-right */
    s+=G('a-fade',0,`<rect x="18" y="34" width="168" height="224" rx="10" fill="${PAL.sand}" opacity=".55"/>`
      +T(102,54,'1. Barrier tissue','cname mid f14')
      +rod(68,94,18,6,-20,'#8C6D46')+rod(88,104,18,6,25,'#8C6D46')+T(132,100,'microbes','note mid f11')
      +dcCell(96,156,30,PAL.lilac)+T(96,160,'DC','lab mid f12')
      +arw(80,108,88,124,{w:1.4})+T(102,206,'PRR capture','note mid f12')+T(102,224,'CCR7 turns on','mono mid f11'));
    /* Afferent lymphatic conduit */
    s+=G('a-fade',.4,`<path d="M194 128 H378 M194 176 H378" stroke="#6A5B47" stroke-width="1.4" stroke-dasharray="5 3"/>`
      +`<rect x="196" y="130" width="180" height="44" fill="${PAL.teal}" opacity=".28"/>`
      +T(286,116,'2. Afferent lymph','cname mid f14')
      +dcCell(256,152,18,PAL.lilac)
      +arw(280,152,366,152,{w:2.2,blue:1})
      +T(286,196,'CCR7 → CCL21 gradient','note mid f12'));
    /* Lymph node */
    s+=G('a-fade',.8,`<ellipse cx="504" cy="148" rx="116" ry="114" fill="${PAL.blue}" opacity=".35" stroke="${INK}" stroke-width="1.4"/>`
      +`<ellipse cx="556" cy="96" rx="44" ry="30" fill="${PAL.gold}" opacity=".55" stroke="${INK}" stroke-width="1"/>`
      +T(556,100,'B follicle','note mid f11')
      +T(484,58,'3. Lymph node','cname mid f14')
      +T(474,78,'T-cell zone (CCL19/21)','note mid f11')
      +dcCell(458,154,28,PAL.lilac)+T(458,158,'DC','lab mid f12')
      +blob(534,158,20,20,PAL.blue)+T(534,162,'T','lab mid f12')
      +arw(488,156,510,156,{w:1.6,blue:1})
      +box(488,210,84,24,PAL.cream,10)+T(530,226,'HEV entry','mono mid f10')
      +arw(530,208,532,182,{w:1.3}));
    return {vb:wide(280),s};
  }
  /* Narrow: stacked top-to-bottom */
  s+=G('a-fade',0,`<rect x="18" y="20" width="324" height="112" rx="10" fill="${PAL.sand}" opacity=".55"/>`
    +T(32,42,'1. Barrier tissue','cname start f14')
    +rod(68,78,18,6,-18,'#8C6D46')+rod(86,88,18,6,22,'#8C6D46')+T(76,112,'microbes','note mid f11')
    +dcCell(174,80,26,PAL.lilac)+T(174,84,'DC','lab mid f12')
    +arw(102,82,142,82,{w:1.4})
    +T(272,74,'PRR sensing','note mid f12')+T(272,94,'CCR7 turns on','mono mid f11'));
  s+=G('a-fade',.4,`<path d="M148 138 V222 M212 138 V222" stroke="#6A5B47" stroke-width="1.4" stroke-dasharray="5 3"/>`
    +`<rect x="150" y="140" width="60" height="80" fill="${PAL.teal}" opacity=".28"/>`
    +dcCell(180,164,15,PAL.lilac)+arw(180,184,180,216,{w:2,blue:1})
    +T(224,168,'2. Afferent lymph','cname start f13')
    +T(224,188,'CCR7 → CCL21','note start f12'));
  s+=G('a-fade',.8,`<ellipse cx="180" cy="322" rx="154" ry="90" fill="${PAL.blue}" opacity=".35" stroke="${INK}" stroke-width="1.4"/>`
    +`<ellipse cx="272" cy="278" rx="44" ry="24" fill="${PAL.gold}" opacity=".55" stroke="${INK}" stroke-width="1"/>`
    +T(272,282,'B follicle','note mid f10')
    +T(136,262,'3. LN T-cell zone','cname mid f14')
    +T(136,280,'CCL19 / CCL21','note mid f11')
    +dcCell(114,332,26,PAL.lilac)+T(114,336,'DC','lab mid f12')
    +blob(204,332,20,20,PAL.blue)+T(204,336,'T','lab mid f12')
    +arw(144,332,180,332,{w:1.6,blue:1})
    +box(164,372,82,22,PAL.cream,9)+T(205,387,'HEV entry','mono mid f10')
    +arw(204,370,204,356,{w:1.2}));
  return {vb:slim(426),s};
}

/* Plate 3: Drawn 3-signal immunological synapse (<60 words) */
function scA3(n){
  let s='';
  if(!n){
    /* Left: Mature DC face; Right: Naive T cell face + JAK/STAT interior */
    s+=G('a-fade',0,`<path d="M24 30 H216 Q236 30 236 50 V282 Q236 302 216 302 H24 Z" fill="${PAL.lilac}" opacity=".42" stroke="${INK}" stroke-width="1.4"/>`
      +`<path d="M616 30 H424 Q404 30 404 50 V282 Q404 302 424 302 H616 Z" fill="${PAL.blue}" opacity=".42" stroke="${INK}" stroke-width="1.4"/>`
      +T(124,56,'Mature DC','cname mid f15')+T(516,56,'Naive T cell','cname mid f15'));
    /* Signal 1: pMHC -> TCR */
    s+=G('a-fade',.3,badge(320,82,'1')+T(320,100,'specificity','note mid f11')
      +box(196,108,52,24,CAT[1],3)+T(222,124,'pMHC','mono mid f11')
      +`<circle cx="256" cy="120" r="6" fill="${PAL.gold}" stroke="${INK}"/>`
      +box(384,108,56,24,CAT[0],3)+T(412,124,'TCR–CD3','mono mid f11')
      +arw(266,120,378,120,{w:1.8})
      +arw(444,120,502,120,{w:1.4})+T(554,124,'ZAP-70 / NFAT','mono mid f11'));
    /* Signal 2: CD80/86 -> CD28 (+ coinhibitor brake) */
    s+=G('a-fade',.6,badge(320,156,'2')+T(320,174,'innate licence','note mid f11')
      +box(184,182,64,24,PAL.teal,3)+T(216,198,'CD80/86','mono mid f11')
      +box(384,182,56,24,PAL.teal,3)+T(412,198,'CD28','mono mid f11')
      +arw(252,194,378,194,{w:1.8})
      +arw(444,194,502,194,{w:1.4})+T(554,198,'PI3K / IL-2','mono mid f11')
      +inh(474,224,424,210,{})+Tc(480,228,'CTLA-4 / PD-1',RED,11,'note start'));
    /* Signal 3: Polarising cytokines -> JAK/STAT */
    s+=G('a-fade',.9,badge(320,234,'3')+T(320,252,'effector class','note mid f11')
      +T(130,270,'IL-12, IL-4, IL-6, TGF-β','mono mid f11')
      +arw(234,266,378,266,{w:1.8,blue:1,dash:'5 4'})
      +box(384,254,64,24,PAL.gold,3)+T(416,270,'CytokR','mono mid f11')
      +arw(452,266,502,266,{w:1.5,blue:1})+T(558,270,'JAK–STAT → TF','mono mid f11'));
    return {vb:wide(322),s};
  }
  /* Narrow: Top DC membrane, bottom T-cell membrane */
  s+=G('a-fade',0,`<path d="M18 18 H342 V112 Q342 126 328 126 H32 Q18 126 18 112 Z" fill="${PAL.lilac}" opacity=".42" stroke="${INK}" stroke-width="1.4"/>`
    +`<path d="M18 398 H342 V244 Q342 230 328 230 H32 Q18 230 18 244 Z" fill="${PAL.blue}" opacity=".42" stroke="${INK}" stroke-width="1.4"/>`
    +T(180,42,'Mature dendritic cell','cname mid f14')
    +T(180,382,'Naive T cell','cname mid f14'));
  const cols=[[68,'1','pMHC','TCR','NFAT',CAT[1],CAT[0],0],[180,'2','CD80/86','CD28','IL-2',PAL.teal,PAL.teal,0],[292,'3','IL-12/6','CytokR','JAK–STAT',PAL.gold,PAL.gold,1]];
  cols.forEach(([x,b,topT,botT,outT,f1,f2, sec],i)=>{
    s+=G('a-fade',(.3+i*.25).toFixed(2),badge(x,64,b)
      +(sec?T(x,110,topT,'mono mid f10'):box(x-34,102,68,24,f1,3)+T(x,118,topT,'mono mid f10'))
      +arw(x,132,x,212,{w:1.7,blue:sec,dash:sec?'5 4':0})
      +box(x-34,218,68,24,f2,3)+T(x,234,botT,'mono mid f10')
      +arw(x,246,x,286,{w:1.4,blue:sec})
      +T(x,304,outT,'mono mid f10'));
  });
  s+=G('a-fade',1.1,inh(180,344,180,314,{})+Tc(180,358,'CTLA-4 / PD-1 brake',RED,11,'note mid'));
  return {vb:slim(414),s};
}

/* Plate 4: Milestones */
function scA4(n){
  const rows=[['1973','Steinman & Cohn','identify dendritic cells in mouse spleen'],
   ['1989','Janeway','predicts germline pattern-recognition receptors'],
   ['1996–98','Hoffmann; Medzhitov; Beutler','fly Toll, human TLR4 and mouse Lps locus'],
   ['2013','Sun, Wu, Chen et al.','cGAS and 2′3′-cGAMP sense cytosolic DNA'],
   ['2015','Shi; Kayagaki et al.','Gasdermin D cleavage opens pyroptotic pores'],
   ['2021','Kayagaki et al.','NINJ1 executes active membrane rupture']];
  const t=wtable(n,['Year','Who','Finding'],rows,n?[[10,7],[64,13],[168,23]]:[[24,8],[100,22],[290,40]],{y0:30,R:n?352:620});
  const p=para(n?16:24,t.y+14,'Steinman, Beutler and Hoffmann shared the 2011 Nobel Prize. Structural phylogenetics later revealed that cGAS–STING, gasdermins and TIR domains all evolved from bacterial anti-phage defence systems.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

/* Plate 5: PRR explorer */
function scA5(n){
  const c=PRRS[prrSel];
  return explorer(n,{h:c.h,sub:c.k,rows:c.rows,note:c.note},{y:32});
}

/* Plate 6: Compartmentalised sensing pure SVG diagram (<60 words) */
function scA6(n){
  const W=n?360:640, x1=n?16:36, x2=W-(n?16:36), my=56;
  let s=G('a-fade',0,membraneBand(x1,x2,my,16,{sides:['outside','cytosol']}));
  const surf=n?[['TLR2',74],['TLR4',180],['TLR5',286]]:[['TLR1/2',110],['TLR4',250],['TLR5',390],['Dectin-1',525]];
  surf.forEach(([t,x],i)=>{
    s+=G('a-pop',(.2+i*.12).toFixed(2),box(x-7,my-20,14,48,PAL.teal,3)+T(x,my-27,t,'mono mid f10'));
  });
  s+=G('a-fade',.5,T(n?180:250,my+46,'MyD88 → NF-κB','mono mid f10'));
  /* Endosome on left, cytosol cGAS/RIG-I + nucleus on right */
  if(!n){
    s+=G('a-fade',.7,`<circle cx="154" cy="204" r="62" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.3"/>`
      +T(154,168,'Endosome','cname mid f13')+T(154,186,'UNC93B1 + cleavage','note mid f11')
      +T(154,208,'TLR3, TLR7/8, TLR9','mono mid f11')+T(154,226,'endocytosed TLR4','note mid f11')
      +arw(154,270,154,298,{w:1.5,blue:1})+T(154,314,'TRIF / IRF7 → IFN-I','mono mid f11'));
    s+=G('a-fade',.9,box(300,150,136,42,PAL.gold,6)+T(368,168,'RIG-I / MDA5','mono mid f11')+T(368,184,'MAVS → IFN-I','note mid f11')
      +box(300,214,136,46,CAT[0],6)+T(368,232,'cGAS → cGAMP','mono mid f11')+T(368,248,'ER STING → IRF3','note mid f11'));
    s+=G('a-fade',1.1,`<ellipse cx="538" cy="206" rx="68" ry="62" fill="${PAL.lilac}" opacity=".45" stroke="${INK}" stroke-width="1.3"/>`
      +T(538,184,'Nucleus','cname mid f13')+T(538,204,'nucleosome','note mid f11')+T(538,220,'acidic patch','note mid f11')
      +inh(484,234,442,234,{})+Tc(538,250,'silences cGAS',RED,11,'note mid'));
    return {vb:wide(332),s};
  }
  s+=G('a-fade',.7,`<circle cx="104" cy="196" r="66" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.3"/>`
    +T(104,166,'Endosome','cname mid f13')+T(104,184,'UNC93B1','note mid f11')
    +T(104,204,'TLR3/7/8/9','mono mid f10')+T(104,220,'TLR4–TRIF','mono mid f10')
    +arw(104,266,104,292,{w:1.5,blue:1})+T(104,308,'IRF3/7 IFN-I','mono mid f10'));
  s+=G('a-fade',.9,box(196,140,144,40,PAL.gold,5)+T(268,158,'RIG-I / MDA5','mono mid f10')+T(268,172,'MAVS → IFN-I','note mid f10')
    +box(196,194,144,42,CAT[0],5)+T(268,212,'cGAS → cGAMP','mono mid f10')+T(268,228,'STING → IRF3','note mid f10'));
  s+=G('a-fade',1.1,`<ellipse cx="268" cy="294" rx="72" ry="38" fill="${PAL.lilac}" opacity=".45" stroke="${INK}" stroke-width="1.3"/>`
    +T(268,290,'Nucleosome','lab mid f12')+Tc(268,308,'acidic patch ⊣ cGAS',RED,10,'note mid')
    +inh(268,254,268,240,{}));
  return {vb:slim(344),s};
}

/* Plate 7: Inflammasomes, GSDMD pores and NINJ1 rupture (<60 words) */
function scA7(n){
  const N=n?{
    a:{x:92,y:38,w:152,t:'TLR priming +|K⁺ efflux / NEK7',f:PAL.teal},
    c:{x:268,y:38,w:152,t:'cytosolic LPS →|casp-4/5 (11)',f:PAL.gold},
    d:{x:180,y:122,w:196,t:'NLRP3–ASC / casp-1|cleaves GSDMD',f:PAL.lilac}}
  :{
    a:{x:130,y:46,w:184,t:'TLR priming +|K⁺ efflux / NEK7',f:PAL.teal},
    c:{x:130,y:134,w:184,t:'cytosolic LPS →|caspase-4/5 (mouse 11)',f:PAL.gold},
    d:{x:388,y:90,w:204,t:'ASC speck + caspase-1|cleaves GSDMD & IL-1β',f:PAL.lilac}};
  const E=[['a','d',''],['c','d','']];
  let s=G('a-fade',0,flow(N,E));
  const my=n?196:194, x1=n?18:40, x2=n?342:600;
  const px1=n?98:206, px2=n?262:456;
  s+=G('a-fade',.5,membraneBand(x1,px1-22,my,16,{sides:['cytosol','outside']})
    +membraneBand(px1+22,px2-26,my,16,{})
    +membraneBand(px2+26,x2,my,16,{})
    /* GSDMD ~21 nm pore */
    +box(px1-22,my-4,12,24,PAL.teal,3)+box(px1+10,my-4,12,24,PAL.teal,3)
    +arw(px1,my-14,px1,my+36,{w:1.8,blue:1})
    +T(px1,my+54,'IL-1β / IL-18','mono mid f11')+T(px1,my+70,'GSDMD pore (21 nm)','lab mid f11')+T(px1,my+86,'hyperactive live DC','note mid f11')
    /* NINJ1 membrane rupture */
    +box(px2-24,my-6,11,26,RED,2)+box(px2+13,my-6,11,26,RED,2)
    +arw(px2,my-14,px2,my+36,{w:1.8,red:1})
    +Tc(px2,my+54,'DAMPs + lysis',RED,11,'mono mid','600')
    +T(px2,my+70,'NINJ1 rupture','lab mid f11')+Tc(px2,my+86,'pyroptotic death',RED,11,'note mid'));
  s+=G('a-fade',.7,arw(n?146:350,n?146:116,px1,my-22,{w:1.3})+arw(n?214:426,n?146:116,px2,my-22,{w:1.3,red:1}));
  return {vb:n?slim(298):wide(296),s};
}

/* Plate 8: NEW pure SVG diagram (<60 words) — Immature capture vs Mature presenter & MARCH1 switch */
function scA8(n){
  let s='';
  if(!n){
    s+=G('a-fade',0,`<rect x="24" y="32" width="244" height="214" rx="12" fill="${PAL.sand}" opacity=".55"/>`
      +T(146,56,'Immature tissue DC','cname mid f15')
      +dcCell(146,118,32,PAL.lilac)+T(146,122,'DC','lab mid f12')
      +T(146,174,'phagocytosis high','note mid f12')
      +Tc(146,194,'MARCH1 degrades MHC-II',RED,11,'mono mid')
      +T(146,214,'CD80/86 low · CCR7⁻ · OXPHOS','note mid f11'));
    s+=G('a-fade',.4,arw(278,136,362,136,{w:2,blue:1})+T(320,118,'PRR signal','mono mid f11')
      +inh(320,154,320,174,{})+Tc(320,190,'MARCH1 off',RED,11,'note mid'));
    s+=G('a-fade',.7,`<rect x="372" y="32" width="244" height="214" rx="12" fill="${PAL.blue}" opacity=".32"/>`
      +T(494,56,'Mature migrating DC','cname mid f15')
      +dcCell(494,118,30,PAL.lilac)+T(494,122,'DC','lab mid f12')
      +box(450,76,20,10,CAT[1],2)+box(518,76,20,10,CAT[1],2)
      +box(442,138,20,10,PAL.teal,2)+box(526,138,20,10,PAL.teal,2)
      +T(494,174,'uptake off · surface pMHC-II locked','note mid f12')
      +T(494,194,'CD80/86ʰⁱ · CD40ʰⁱ · CCR7⁺','mono mid f11')
      +T(494,214,'glycolytic burst','note mid f11'));
    return {vb:wide(264),s};
  }
  s+=G('a-fade',0,`<rect x="18" y="20" width="324" height="148" rx="12" fill="${PAL.sand}" opacity=".55"/>`
    +T(180,42,'Immature tissue DC','cname mid f14')
    +dcCell(68,96,26,PAL.lilac)+T(68,100,'DC','lab mid f11')
    +T(216,80,'phagocytosis high','note mid f12')
    +Tc(216,102,'MARCH1 degrades MHC-II',RED,11,'mono mid')
    +T(216,124,'CD80/86 low · CCR7⁻ · OXPHOS','note mid f11'));
  s+=G('a-fade',.4,arw(180,174,180,212,{w:2,blue:1})+T(124,196,'PRR trigger','mono end f11')+Tc(236,196,'⊣ MARCH1 off',RED,11,'note start'));
  s+=G('a-fade',.7,`<rect x="18" y="220" width="324" height="152" rx="12" fill="${PAL.blue}" opacity=".32"/>`
    +T(180,242,'Mature migrating DC','cname mid f14')
    +dcCell(68,298,26,PAL.lilac)+T(68,302,'DC','lab mid f11')
    +box(38,264,16,9,CAT[1],2)+box(84,264,16,9,CAT[1],2)
    +T(216,282,'surface pMHC-II locked','note mid f12')
    +T(216,304,'CD80/86ʰⁱ · CD40ʰⁱ · CCR7⁺','mono mid f11')
    +T(216,326,'glycolytic burst','note mid f11'));
  return {vb:slim(388),s};
}

/* Plate 9: Modern DC taxonomy table */
function scA9(n){
  const rows=[
   ['cDC1 (IRF8)','CD8α⁺/CD103⁺; XCR1','CD141⁺; XCR1, CLEC9A','cross-priming, IL-12, CD8/Th1'],
   ['cDC2A / 2B','T-bet⁺ (2A) vs RORγt⁺ (2B)','CD1c⁺ (2A/2B); IRF4','CD4 priming (Tfh, Th2, Th17)'],
   ['DC3 & mregDC','CD14⁺ DC3; CCR7⁺LAMP3⁺','CD14⁺CD163⁺ DC3; mregDC','inflammation & tumour control'],
   ['pDC & Thetis','Siglec-H⁺ pDC; RORγt⁺ Thetis','CD123⁺ pDC; RORγt⁺ APCs','IFN-I (pDC); gut pTregs (Thetis)']];
  const t=n?wtable(n,['Subset','Mouse / human','Main job'],rows.map(r=>[r[0],r[1]+' / '+r[2],r[3]]),[[10,11],[100,19],[240,15]],{y0:30,R:352})
    :wtable(n,['Subset','Mouse','Human','Main job'],rows,[[24,13],[144,21],[308,21],[464,22]],{y0:30,R:620});
  const p=para(n?16:24,t.y+14,'Single-cell atlases split cDC2 into anti-inflammatory T-bet⁺ (2A) and pro-inflammatory RORγt⁺ (2B) states, separated monocyte-like DC3s, defined conserved CCR7⁺ mregDCs in tumours, and identified gut-tolerogenic RORγt⁺ Thetis cells.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

/* Plate 10: NEW pure SVG diagram (<60 words) — Spatial LN choreography & XCL1-XCR1 three-cell licensing */
function scA10(n){
  let s='';
  if(!n){
    /* Left: Outer T-zone / T-B border (cDC2); Right: Deep paracortex (XCR1+ cDC1 3-cell cluster) */
    s+=G('a-fade',0,`<rect x="20" y="30" width="268" height="224" rx="12" fill="${PAL.gold}" opacity=".32"/>`
      +T(154,54,'Outer T zone / T–B border','cname mid f14')
      +T(154,72,'EBI2 oxysterol positioning','note mid f11')
      +dcCell(98,148,28,PAL.teal)+T(98,152,'cDC2','mono mid f11')
      +blob(212,148,24,24,PAL.blue)+T(212,152,'CD4','lab mid f12')
      +arw(132,148,184,148,{w:1.8,blue:1})
      +T(154,210,'MHC-II priming → Tfh, Th2, Th17','note mid f12'));
    s+=G('a-fade',.5,`<rect x="308" y="30" width="312" height="224" rx="12" fill="${PAL.blue}" opacity=".25"/>`
      +T(464,54,'Deep paracortex: 3-cell licensing','cname mid f14')
      +dcCell(456,150,30,PAL.lilac)+T(456,154,'cDC1','mono mid f11')+T(456,192,'XCR1⁺','mono mid f10')
      +blob(358,108,22,22,CAT[1])+T(358,112,'CD4','lab mid f12')
      +blob(566,108,22,22,CAT[0])+T(566,112,'CD8','lab mid f12')
      +arw(380,120,424,138,{w:1.7,blue:1})+T(376,154,'CD40L → CD40','mono mid f10')
      +arw(544,116,490,136,{w:1.5,dash:'4 3'})+T(542,154,'XCL1 recruits','note mid f11')
      +arw(486,126,542,106,{w:1.8,blue:1})+T(512,92,'pMHC-I + IL-12','mono mid f10')
      +T(464,228,'licensed cross-priming of CTL memory','note mid f12'));
    return {vb:wide(272),s};
  }
  s+=G('a-fade',0,`<rect x="16" y="20" width="328" height="148" rx="12" fill="${PAL.gold}" opacity=".32"/>`
    +T(180,42,'Outer T zone (EBI2⁺)','cname mid f14')
    +dcCell(104,100,26,PAL.teal)+T(104,104,'cDC2','mono mid f11')
    +blob(244,100,22,22,PAL.blue)+T(244,104,'CD4','lab mid f12')
    +arw(136,100,218,100,{w:1.8,blue:1})
    +T(180,148,'MHC-II → Tfh, Th2, Th17','note mid f12'));
  s+=G('a-fade',.5,`<rect x="16" y="184" width="328" height="196" rx="12" fill="${PAL.blue}" opacity=".25"/>`
    +T(180,206,'Deep paracortex: 3-cell licensing','cname mid f14')
    +dcCell(180,294,28,PAL.lilac)+T(180,298,'cDC1','mono mid f11')+T(180,334,'XCR1⁺','mono mid f10')
    +blob(70,248,21,21,CAT[1])+T(70,252,'CD4','lab mid f12')
    +blob(290,248,21,21,CAT[0])+T(290,252,'CD8','lab mid f12')
    +arw(92,260,148,282,{w:1.7,blue:1})+T(86,296,'CD40L','mono mid f10')
    +arw(268,260,212,282,{w:1.4,dash:'4 3'})+T(274,296,'XCL1','mono mid f10')
    +arw(210,270,268,248,{w:1.7,blue:1})+T(234,238,'pMHC-I + IL-12','mono mid f10')
    +T(180,362,'licensed CD8 memory priming','note mid f12'));
  return {vb:slim(396),s};
}

/* Plate 11: Signal 3 explorer */
const POL=[
 {k:'IL-12',h:'Th1 polarisation',rows:[
  ['Source','cDC1 (IRF8⁺) after TLR/MyD88 or protozoan cues'],
  ['Factors','T-bet driven by STAT4 and IFN-γ/STAT1'],
  ['Cytokine','IFN-γ and TNF'],
  ['Role','macrophage killing & CD8 help vs intracellular microbes']],
  note:'CD4 states form a tissue continuum.'},
 {k:'IL-4 / TSLP',h:'Th2 polarisation',rows:[
  ['Source','epithelial TSLP, IL-33, IL-25 + early ILC2/basophil IL-4'],
  ['Factors','GATA3 driven by STAT6'],
  ['Cytokines','IL-4, IL-5 and IL-13'],
  ['Role','helminth expulsion & repair; misdirected in allergy']],
  note:'Alarmins license cDC2s by blocking IL-12.'},
 {k:'IL-6 + IL-23',h:'Th17 (barrier vs pathogenic)',rows:[
  ['Barrier','TGF-β1 + IL-6 → homeostatic IL-10⁺ mucosal Th17'],
  ['Pathogenic','IL-1β + IL-6 + IL-23 → GM-CSF⁺/IFN-γ⁺ Th17'],
  ['Factors','RORγt driven by STAT3 (cDC2 CLR/CARD9 cues)'],
  ['Role','neutrophils & epithelial AMPs vs fungi/bacteria']],
  note:'IL-23 turns barrier Th17 pathogenic.'},
 {k:'TGF-β + RA',h:'Peripheral Treg (pTreg)',rows:[
  ['Source','RORγt⁺ Thetis cells & gut DCs via integrin αvβ8'],
  ['Cofactor','vitamin A metabolite retinoic acid (RA) + IL-2'],
  ['Factors','Foxp3 (plus RORγt in microbiota pTregs; STAT5)'],
  ['Role','IL-10 & TGF-β enforce oral and commensal tolerance']],
  note:'Integrin αvβ8 unlocks latent TGF-β.'},
 {k:'IL-6 / IL-12',h:'T follicular helper (Tfh)',rows:[
  ['Species','IL-6 + IL-21 in mice; IL-12 + TGF-β/Activin A in humans'],
  ['Source','outer-zone cDC2s, then cognate B-cell ICOSL–ICOS'],
  ['Factors','Bcl6 driven by STAT3 / STAT4'],
  ['Role','germinal-centre selection and affinity maturation']],
  note:'B-cell ICOSL sustains follicular Bcl6.'}];
let polSel=0;
function scA11(n){
  const c=POL[polSel];
  return explorer(n,{h:c.h,sub:'signal 3: '+c.k,rows:c.rows,note:c.note},{y:32});
}

/* Plate 12: Mouse, human and wildling caveats */
function scA12(n){
  const items=[
   ['Divergent TLR & caspase sets','Humans express TLR10 and LPS-sensing caspase-4/5; mice lack functional TLR10, carry TLR11/12/13 (sensing Toxoplasma profilin and bacterial 23S rRNA) and use caspase-11.'],
   ['TLR8 & B-cell TLR4','Human TLR8 is a major ssRNA sensor in myeloid DCs and monocytes (weak in mice); conversely, mouse B cells proliferate briskly to LPS via TLR4 whereas human B cells express minimal TLR4.'],
   ['DC markers across species','Surface markers diverge (mouse CD8α/CD103 vs human CD141 on cDC1), and human blood carries abundant DC3s; conserved TFs and receptors (IRF8, IRF4, XCR1, CLEC9A) anchor translation.'],
   ['SPF vs wildling mice','Specific-pathogen-free (SPF) laboratory mice have neonate-like immune systems lacking mucosal memory; microbially experienced “wildling” mice predict human clinical responses far better.']];
  const c=cards(n,items,{y:24});
  const p=para(n?16:24,c.y+10,'Check both species genetics and microbial exposure history (SPF vs wildling) whenever translating mouse innate-immunity mechanisms to human trials.',n?48:90,'note start f13',17,1);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:c.s+p.s};
}

const S=[
 {p:1,title:'Two systems, one response',draw:scA1,text:"Adaptive lymphocytes cannot tell a pathogen peptide from harmless self or food by sequence alone. Innate pattern-recognition and guard sensors license specialised dendritic cells, which travel to draining lymph nodes to deliver signals 1, 2 and 3."},
 {p:1,title:'From barrier tissue to lymph node',draw:scA2,text:"Immature dendritic cells sample microbes beneath barrier epithelia. PRR activation switches on the chemokine receptor CCR7, guiding the maturing DC up haptotactic CCL21 gradients through afferent lymphatics into the CCL19/CCL21-rich T-cell zone, where naive T cells entering across high endothelial venules scan its surface."},
 {p:1,title:'The three-signal immunological synapse',draw:scA3,text:"Naive T-cell priming integrates three distinct cues across the immunological synapse. Signal 1 (peptide–MHC to TCR–CD3) defines antigen specificity; without Signal 2 (PRR-induced CD80/CD86 engaging CD28, opposed by CTLA-4 and PD-1), Signal 1 induces anergy or tolerance; Signal 3 cytokines activate JAK–STAT dimers to programme effector lineage."},
 {p:1,title:'From Toll to GSDMD and NINJ1',draw:scA4,text:"After Steinman’s discovery of dendritic cells (1973), Janeway’s PRR prediction (1989) and Toll/TLR4 genetics (1996–98), modern innate biology uncovered cGAS–STING (2013), Gasdermin D pores (2015) and NINJ1 membrane rupture (2021) — all with evolutionary roots in bacterial anti-phage defence."},
 {p:2,title:'Receptor and guard families',chips:'prr',draw:scA5,text:"Innate immunity pairs direct microbial-pattern receptors (TLRs, CLRs, RLRs, cGAS) with guard sensors (NLRP1, Pyrin) that detect pathogen virulence enzymes. Select a family to compare its ligands, adaptors and bacterial origins."},
 {p:2,title:'Compartmentalised PRR sensing',draw:scA6,text:"Subcellular location prevents self-reactivity while diversifying output. TLR4 signals via MyD88 at the surface and switches to TRIF after CD14-mediated endocytosis; UNC93B1 trafficking and endolysosomal proteolysis gate TLR3/7/8/9; and nuclear cGAS is locked onto the nucleosome acidic patch so host chromosomes do not trigger STING."},
 {p:2,title:'Inflammasomes, GSDMD pores and NINJ1',draw:scA7,text:"Canonical inflammasomes (NLRP3 licensed by NEK7 and K⁺ efflux, assembling ASC specks to activate caspase-1) and non-canonical cytosolic LPS sensors (human caspase-4/5, mouse caspase-11) cleave Gasdermin D. GSDMD N-termini form ~21 nm pores that release mature IL-1β/IL-18 from live hyperactive DCs, or proceed via NINJ1 oligomerisation to full pyroptotic lysis."},
 {p:3,title:'Immature capture to mature presenter',draw:scA8,text:"Immature tissue DCs actively engulf cargo while the E3 ubiquitin ligase MARCH1 continuously internalises and degrades surface MHC-II. Innate PRR signalling shuts MARCH1 off — freezing pathogen-loaded pMHC-II on the plasma membrane — while driving a glycolytic burst and high CD80, CD86, CD40 and CCR7 expression."},
 {p:3,title:'Modern dendritic-cell taxonomy',draw:scA9,text:"Single-cell transcriptomics resolved dendritic cells well beyond the classic textbook trio: cDC2 splits into T-bet⁺ cDC2A and RORγt⁺ cDC2B, inflammatory DC3 arises via a distinct myeloid pathway, LAMP3⁺CCR7⁺ mregDCs tune tumour immunity, and gut RORγt⁺ Thetis cells induce peripheral Tregs during weaning."},
 {p:3,title:'Lymph-node niches and 3-cell licensing',draw:scA10,text:"Inside the lymph node, cDC2s use EBI2 to settle at the outer T zone and T–B border for CD4 priming, whereas XCR1⁺ cDC1s reside in the deep paracortex. There, antigen-engaged CD8 T cells secrete XCL1 to attract cDC1s while cognate CD4 helper T cells deliver CD40L–CD40 licensing required for durable cytotoxic CD8 memory."},
 {p:4,title:'Signal 3 steers effector fate',chips:'pol',draw:scA11,text:"Specific cytokine and metabolite recipes — including the split between barrier IL-10⁺ Th17 and IL-23-driven pathogenic Th17, αvβ8-activated TGF-β for gut pTregs, and divergent mouse vs human Tfh cues — steer CD4 differentiation."},
 {p:4,title:'Mouse, human and wildling caveats',draw:scA12,text:"Species differences in TLR8/TLR10, human B-cell TLR4, caspase-4/5 versus caspase-11, and the naive immune baseline of SPF laboratory mice versus wildling mice are essential checks when translating innate immunology."}];
const CHIPS={pol:{list:POL.map(p=>p.k),get:()=>polSel,set:k=>polSel=k},prr:{list:PRRS.map(p=>p.k),get:()=>prrSel,set:k=>prrSel=k}};
