/*META
{"title":"Building the Cell","eyebrow":"Metabolism · an animated primer","h1":"Turning twelve central-carbon precursors into amino acids, nucleotides, lipids and carriers","parts":["Precursors & nitrogen","Amino acids & nucleotides","Fatty acids & Und-P","Bottlenecks & drugs"],"foot":"Dry-weight macromolecular budgets and ATP/NADPH demands reflect fast-growing Escherichia coli, contrasted with Gram-positive pathways in Streptococcus and Staphylococcus.","description":"Bacterial dry-weight budget, the twelve central-carbon precursors and NADPH redox poise, GS–GOGAT versus GDH nitrogen assimilation, DAP/lysine and shikimate envelope cross-talk, de novo purine and pyrimidine synthesis with antifolate thymineless death, Type II fatty-acid synthesis (FASII), and MEP versus mevalonate assembly of undecaprenyl phosphate (Und-P)."}
META*/

function expPlate(n,spec){
  const ex=explorer(n,spec,{y:24});
  if(!spec._note)return ex;
  const h0=+ex.vb.split(' ')[3];
  const p=para(n?16:24,h0+2,spec._note,n?42:78,'note start f13',17,.6);
  return {vb:n?slim(p.y+10):wide(p.y+12),s:ex.s+p.s};
}

function budgetIntroArt(cx,cy){
  const segs=[
    ['Protein 55%',72,CAT[0]],
    ['RNA 20%',26,CAT[2]],
    ['Lipid 9%',14,CAT[1]],
    ['LPS/WTA/CPS 6%',10,CAT[3]],
    ['DNA + PG 6%',10,CAT[4]]
  ];
  let y=cy-84, x=cx-66, s='';
  segs.forEach(g=>{
    s+=`<rect x="${x}" y="${y}" width="38" height="${g[1]}" fill="${g[2]}" stroke="${INK}" stroke-width=".9"/>`;
    s+=T(x+46,y+g[1]/2+4,g[0],'note start f11');
    y+=g[1]+2;
  });
  s+=T(cx,cy+80,'1 g dry cell ≈ 25–30 mmol ATP + NADPH','note mid f10');
  return s;
}

/* Plate 1 · Intro */
function scA1(n){
  return introPlate(n,{
    q:'How does a cell assemble thousands of building blocks from a single carbon source without running out of carriers?',
    belief:'Over half the dry mass of a growing bacterium is protein and a fifth is RNA, yet every amino acid, nucleotide, fatty acid and cell-wall lipid starts from just twelve central-carbon intermediates, ammonia, ATP and a strongly reduced pool of NADPH.',
    items:[
      'Dry-weight budget: 55% protein, 20% RNA',
      'Twelve carbon precursors and high NADPH',
      'Nitrogen entry: GS–GOGAT versus GDH',
      'DAP/lysine and shikimate wall cross-talk',
      'Purines, pyrimidines and FolP/FolA drugs',
      'Type II fatty-acid synthesis (FASII)',
      'MEP vs mevalonate routes to Und-P (C55)'
    ],
    art:(cx,cy)=>budgetIntroArt(cx,cy),artH:184
  });
}

/* Plate 2 · The 12 precursor metabolites & NADPH vs NADH pools (<55 words) */
function scA2(n){
  const N=n?{
    up:{x:102,y:40,w:172,t:'G6P · F6P · GAP',sub:'upper glycolysis (3)',f:CAT[0]},
    pp:{x:274,y:40,w:136,t:'R5P · E4P',sub:'pentose-P (2)',f:CAT[2]},
    lo:{x:180,y:112,w:216,t:'3PG · PEP · Pyruvate',sub:'lower glycolysis (3)',f:CAT[0]},
    tc:{x:180,y:186,w:276,t:'Ac-CoA · OAA · α-KG · Succ-CoA',sub:'acetyl-CoA & TCA cycle (4)',f:CAT[1]}
  }:{
    up:{x:130,y:52,w:184,t:'G6P · F6P · GAP',sub:'upper glycolysis (3)',f:CAT[0]},
    pp:{x:388,y:52,w:156,t:'R5P · E4P',sub:'pentose-P shunt (2)',f:CAT[2]},
    lo:{x:130,y:146,w:196,t:'3PG · PEP · Pyruvate',sub:'lower glycolysis (3)',f:CAT[0]},
    tc:{x:396,y:146,w:256,t:'Ac-CoA · OAA · α-KG · Succ-CoA',sub:'acetyl-CoA & TCA hub (4)',f:CAT[1]}
  };
  const E=n?[
    ['up','pp',''],['up','lo',''],['lo','tc','',{blue:1}]
  ]:[
    ['up','pp','PPP',{side:-1}],['up','lo',''],['lo','tc','PDH / anaplerosis',{blue:1,side:1}]
  ];
  let s=G('a-fade',0,flow(N,E));
  if(!n){
    s+=G('a-fade',.4,
      box(534,34,90,140,PAL.sand,5)
      +T(579,56,'Two pools','cname mid f12')
      +Tc(579,82,'NADH/NAD⁺',INK,10,'mono mid','600')
      +T(579,98,'≪ 1 (≈0.03)','note mid f11')
      +Tc(579,128,'NADPH/NADP⁺',BLUE,10,'mono mid','600')
      +Tc(579,144,'≫ 1 (≈10–50)',BLUE,11,'lab mid','600')
      +T(579,164,'pushes reduction','note mid f10')
    );
    return {vb:wide(196),s};
  }
  s+=G('a-fade',.4,
    box(18,228,324,42,PAL.sand,4)
    +T(180,245,'Catabolic NADH/NAD⁺ ≪ 1 (oxidised sink)','note mid f11')
    +Tc(180,262,'Anabolic NADPH/NADP⁺ ≫ 1 (reductive push)',BLUE,11,'lab mid')
  );
  return {vb:slim(282),s};
}

/* Plate 3 · Nitrogen assimilation: GS–GOGAT vs GDH (<55 words) */
function scA3(n){
  const N=n?{
    lo:{x:94,y:40,w:156,t:'Low NH₄⁺ (<0.1 mM)',f:PAL.blue},
    gs:{x:94,y:112,w:156,t:'GS: Glu + ATP → Gln',sub:'high affinity (GlnA)',f:PAL.gold},
    go:{x:94,y:190,w:156,t:'GOGAT + α-KG',sub:'+ NADPH → 2 Glu',f:PAL.teal},
    hi:{x:268,y:40,w:152,t:'High NH₄⁺ (>1 mM)',f:PAL.sand},
    gd:{x:268,y:112,w:152,t:'GDH + α-KG',sub:'+ NADPH → Glu (0 ATP)',f:PAL.green},
    dn:{x:268,y:190,w:152,t:'Glu = α-NH₂ donor|Gln = amide donor',f:PAL.lilac}
  }:{
    lo:{x:166,y:40,w:216,t:'Low NH₄⁺ (<0.1 mM)',f:PAL.blue},
    gs:{x:166,y:108,w:224,t:'GS (GlnA): Glu + NH₄⁺ + ATP',sub:'→ Gln (Km ≈ 0.1 mM)',f:PAL.gold},
    go:{x:166,y:186,w:224,t:'GOGAT: Gln + α-KG + NADPH',sub:'→ 2 Glutamate (costs 1 ATP)',f:PAL.teal},
    hi:{x:476,y:40,w:216,t:'Abundant NH₄⁺ (>1 mM)',f:PAL.sand},
    gd:{x:476,y:108,w:224,t:'GDH: α-KG + NH₄⁺ + NADPH',sub:'→ Glutamate (0 ATP spent)',f:PAL.green},
    dn:{x:476,y:186,w:228,t:'Glu = transaminase NH₂|Gln = amide N (purines/CTP)',f:PAL.lilac}
  };
  const E=[
    ['lo','gs',''],['gs','go','',{blue:1}],['hi','gd',''],['gd','dn',''],['go','dn','']
  ];
  return {vb:n?slim(234):wide(230),s:G('a-fade',0,flow(N,E))};
}

/* Plate 4 · Amino-acid branches feeding peptidoglycan & carriers: DAP/Lys and Shikimate (<55 words) */
function scA4(n){
  const N=n?{
    asp:{x:92,y:36,w:148,t:'OAA → Aspartate',f:PAL.sand},
    dap:{x:92,y:112,w:148,t:'meso-DAP',sub:'Gram− PG cross-link',f:PAL.teal},
    lys:{x:92,y:192,w:148,t:'LysA → L-Lysine',sub:'proteins & Gram+ PG',f:PAL.blue},
    pe:{x:268,y:36,w:152,t:'PEP + E4P',f:PAL.sand},
    ch:{x:268,y:112,w:152,t:'shikimate|→ chorismate',f:PAL.gold},
    ar:{x:268,y:192,w:152,t:'Phe/Tyr/Trp · PABA|menaquinone',f:PAL.lilac}
  }:{
    asp:{x:156,y:38,w:196,t:'OAA → L-Aspartate',f:PAL.sand},
    dap:{x:156,y:114,w:210,t:'meso-diaminopimelate',sub:'direct Gram− PG stem peptide',f:PAL.teal},
    lys:{x:156,y:194,w:210,t:'LysA → L-Lysine',sub:'translation & Gram+ PG stem',f:PAL.blue},
    pe:{x:476,y:38,w:196,t:'PEP + E4P',f:PAL.sand},
    ch:{x:476,y:114,w:210,t:'shikimate → chorismate',sub:'AroA (EPSP synthase)',f:PAL.gold},
    ar:{x:476,y:194,w:232,t:'Phe, Tyr, Trp · folate PABA|menaquinone & enterobactin',f:PAL.lilac}
  };
  const E=[
    ['asp','dap',''],['dap','lys','',{blue:1}],
    ['pe','ch',''],['ch','ar','',{blue:1}]
  ];
  let s=G('a-fade',0,flow(N,E));
  if(!n){
    s+=G('a-fade',.4,inh(406,74,468,74)+Tc(400,78,'glyphosate ⊣ AroA',RED,11,'note end'));
    return {vb:wide(238),s};
  }
  s+=G('a-fade',.4,
    Tc(256,70,'glyphosate',RED,10,'note end')
    +Tc(256,83,'⊣ AroA',RED,10,'note end')
  );
  return {vb:slim(238),s};
}

/* Plate 5 · De novo purines (built ON PRPP) vs pyrimidines (ring built FIRST) (<55 words) */
function scA5(n){
  const N=n?{
    p0:{x:92,y:40,w:164,t:'Purines: start PRPP',f:PAL.blue},
    p1:{x:92,y:114,w:154,t:'build ring on PRPP',sub:'Gln, Gly, formyl-THF',f:PAL.gold},
    p2:{x:92,y:190,w:154,t:'IMP → AMP & GMP',f:PAL.blue},
    y0:{x:268,y:40,w:154,t:'Pyrimidines: Car-P',sub:'+ Aspartate first',f:PAL.green},
    y1:{x:268,y:114,w:154,t:'orotate + PRPP',sub:'PyrD uses quinone!',f:PAL.teal},
    y2:{x:268,y:190,w:154,t:'UMP → UTP → CTP',f:PAL.green},
    rn:{x:180,y:262,w:312,t:'RNR + NADPH → dNTPs for DNA',f:PAL.lilac}
  }:{
    p0:{x:162,y:42,w:236,t:'Purines: start on PRPP',f:PAL.blue},
    p1:{x:162,y:114,w:252,t:'build bicyclic ring on ribose',sub:'Gln, Gly, Asp, HCO₃⁻, 2× f-THF',f:PAL.gold},
    p2:{x:162,y:188,w:236,t:'IMP → AMP & GMP',f:PAL.blue},
    y0:{x:478,y:42,w:256,t:'Pyrimidines: ring built first',sub:'carbamoyl-P + Aspartate',f:PAL.green},
    y1:{x:478,y:114,w:252,t:'orotate + PRPP → OMP',sub:'DHODH (PyrD) feeds quinones',f:PAL.teal},
    y2:{x:478,y:188,w:236,t:'UMP → UTP → CTP',f:PAL.green},
    rn:{x:320,y:256,w:426,t:'Ribonucleotide reductase (RNR): NDP/NTP → dNTP',f:PAL.lilac}
  };
  const E=[
    ['p0','p1',''],['p1','p2','',{blue:1}],['p2','rn',''],
    ['y0','y1',''],['y1','y2','',{blue:1}],['y2','rn','']
  ];
  return {vb:n?slim(294):wide(290),s:G('a-fade',0,flow(N,E))};
}

/* Plate 6 · Sequential antifolate synergy & thymineless death (<55 words) */
function scA6(n){
  const N=n?{
    pa:{x:148,y:32,w:176,t:'PABA + pteridine',f:PAL.sand},
    dhf:{x:148,y:106,w:176,t:'dihydrofolate (DHF)',sub:'made by FolP (DHPS)',f:PAL.gold},
    thf:{x:148,y:182,w:176,t:'THF → CH₂-THF',sub:'made by FolA (DHFR)',f:PAL.teal},
    dt:{x:180,y:256,w:224,t:'ThyA: dUMP → dTMP',sub:'oxidises THF back to DHF!',f:PAL.blue}
  }:{
    pa:{x:94,y:86,w:142,t:'PABA +|pteridine',f:PAL.sand},
    dhf:{x:284,y:86,w:144,t:'dihydrofolate|(DHF)',f:PAL.gold},
    thf:{x:496,y:86,w:160,t:'THF →|5,10-CH₂-THF',f:PAL.teal},
    dt:{x:390,y:192,w:224,t:'ThyA: dUMP → dTMP',sub:'consumes CH₂-THF → DHF',f:PAL.blue}
  };
  if(!n){
    let s=G('a-fade',0,flow(N,[
      ['pa','dhf','FolP',{side:-1}],
      ['dhf','thf','FolA',{blue:1,side:1}],
      ['thf','dt','',{blue:1}],
      ['dt','dhf','oxidised DHF',{side:1,bend:24}]
    ]));
    s+=G('a-fade',.4,
      inh(189,144,189,96)+Tc(189,160,'sulfonamides ⊣ FolP',RED,11,'note mid')
      +inh(384,32,384,76)+Tc(384,22,'trimethoprim ⊣ FolA',RED,11,'note mid')
      +Tc(390,238,'dTTP collapse → uracil excision cycles → thymineless death',RED,11,'lab mid')
    );
    return {vb:wide(256),s};
  }
  let s=G('a-fade',0,flow(N,[
    ['pa','dhf','FolP',{side:1}],['dhf','thf','FolA',{blue:1,side:1}],['thf','dt','',{blue:1}]
  ]));
  s+=G('a-fade',.4,
    inh(232,68,158,68)+Tc(238,72,'sulfonamides',RED,10,'note start')
    +inh(232,144,158,144)+Tc(238,148,'trimethoprim',RED,10,'note start')
    +Tc(180,296,'dTTP starvation → bactericidal thymineless death',RED,11,'lab mid')
  );
  return {vb:slim(314),s};
}

/* Plate 7 · Bacterial Type II fatty-acid synthesis (FASII) vs human FASI (<55 words) */
function scA7(n){
  let s='';
  if(!n){
    const N={
      ac:{x:102,y:66,w:152,t:'Acetyl-CoA →|Malonyl-CoA',sub:'AccABCD (biotin)',f:PAL.sand},
      md:{x:102,y:156,w:152,t:'FabD → Mal-ACP|FabH initiation',f:PAL.gold}
    };
    s+=G('a-fade',0,flow(N,[['ac','md','']])+arw(182,156,262,134,{blue:1}));
    s+=G('a-fade',.3,
      cycle(406,126,80,[
        {t:'FabB / FabF|+2C condense',w:116,f:PAL.blue},
        {t:'FabG|NADPH reduce',w:114,f:PAL.teal},
        {t:'FabZ / FabA|dehydrate',w:112,f:PAL.green},
        {t:'FabI|enoyl reduce',w:110,f:PAL.lilac}
      ],{a0:-90})
      +T(406,126,'ACP-shuttled','lab mid f11')+T(406,141,'FASII','mono mid f11')
    );
    s+=G('a-fade',.6,
      Tc(406,20,'platensimycin / cerulenin ⊣ FabF/B',RED,11,'note mid')
      +Tc(320,242,'isoniazid (InhA) & triclosan ⊣ FabI',RED,11,'note mid')
      +T(320,262,'Unsaturated branch: E. coli FabA/FabB vs Streptococcus FabM (vs human megasynthase FASI)','note mid f11')
    );
    return {vb:wide(278),s};
  }
  s+=G('a-fade',0,
    tbox(180,32,268,'AccABCD → FabD/FabH (Mal-ACP)',{fill:PAL.sand})
    +arw(180,48,180,74,{blue:1})
  );
  s+=G('a-fade',.3,
    cycle(180,170,74,[
      {t:'FabB / FabF',w:96,f:PAL.blue},
      {t:'FabG (NADPH)',w:102,f:PAL.teal},
      {t:'FabZ / FabA',w:96,f:PAL.green},
      {t:'FabI (InhA)',w:96,f:PAL.lilac}
    ],{a0:-90})
    +T(180,174,'FASII','mono mid f11')
  );
  s+=G('a-fade',.6,
    Tc(180,268,'platensimycin ⊣ FabF · isoniazid/triclosan ⊣ FabI',RED,11,'note mid')
    +T(180,288,'Streptococcus uses FabM; humans use FASI','note mid f10')
  );
  return {vb:slim(304),s};
}

/* Plate 8 · MEP/DOXP vs Mevalonate pathways to Undecaprenyl Phosphate (Und-P, C55-P) (<55 words) */
function scA8(n){
  const N=n?{
    mep:{x:92,y:38,w:154,t:'MEP / DOXP route',sub:'Gram−, Mtb, apicoplast',f:PAL.blue},
    mev:{x:268,y:38,w:154,t:'Mevalonate route',sub:'Strep, Staph, humans',f:PAL.green},
    ipp:{x:180,y:116,w:244,t:'IPP + DMAPP → FPP (C15)',f:PAL.gold},
    upp:{x:180,y:186,w:276,t:'UppS (+8 cis) → Und-PP (C55)',f:PAL.teal},
    und:{x:180,y:258,w:296,t:'BacA / UppP → Und-P carrier',sub:'shared by PG, WTA & capsule!',f:PAL.lilac}
  }:{
    mep:{x:162,y:40,w:236,t:'MEP / DOXP (Pyr + GAP)',sub:'E. coli, M. tuberculosis, apicoplast',f:PAL.blue},
    mev:{x:478,y:40,w:236,t:'Mevalonate (3 Acetyl-CoA)',sub:'Streptococcus, Staphylococcus, humans',f:PAL.green},
    ipp:{x:320,y:114,w:284,t:'IPP + DMAPP → Farnesyl-PP (C15)',f:PAL.gold},
    upp:{x:320,y:178,w:324,t:'UppS adds 8 cis-C5 → Und-PP (C55-PP)',f:PAL.teal},
    und:{x:320,y:246,w:348,t:'BacA / UppP → Und-P (C55-P) carrier',sub:'ferries Lipid II (PG), WTA, O-antigen & capsule',f:PAL.lilac}
  };
  const E=[
    ['mep','ipp','IspC'],
    ['mev','ipp','HMG-CoA'],
    ['ipp','upp',''],
    ['upp','und','',{blue:1}]
  ];
  let s=G('a-fade',0,flow(N,E));
  if(!n){
    s+=G('a-fade',.4,
      Tc(96,88,'fosmidomycin ⊣ IspC',RED,11,'note mid')
      +Tc(534,214,'bacitracin ⊣ Und-PP',RED,11,'note mid')
    );
    return {vb:wide(282),s};
  }
  s+=G('a-fade',.4,
    Tc(84,82,'fosmidomycin ⊣ IspC',RED,10,'note mid halo')
    +Tc(180,298,'bacitracin ⊣ Und-PP dephosphorylation',RED,11,'note mid')
  );
  return {vb:slim(314),s};
}

/* Plate 9 · Growth ATP cost breakdown & carrier choke-points */
function scA9(n){
  let s=G('a-fade',0,T(n?18:24,28,n?'Biosynthetic ATP share in E. coli':'Share of biosynthetic & polymerisation ATP in growing E. coli','cname start f14'));
  const L=[
    ['Protein (4 ATP/bond)',75,CAT[0],'~75%'],
    ['RNA synthesis',12,CAT[2],'~12%'],
    ['Lipids (FASII)',7,CAT[1],'~7%'],
    ['Envelope glycans',4,CAT[3],'~4%'],
    ['DNA replication',2,CAT[4],'~2%']
  ];
  const hb=hbars(n,n?18:28,44,n?324:568,L,{max:80,lw:n?146:196});
  const b=bullets(n?24:30,hb.y+18,[
    ['Translation dominates energy','Forming one peptide bond costs 4 high-energy phosphate equivalents (aminoacyl-tRNA charging + EF-Tu + EF-G), making ribosomes and amino-acid supply the largest drain on ATP and NADPH.'],
    ['Tiny carrier pools are lethal choke-points','Undecaprenyl phosphate (Und-P, ~10⁵ molecules per cell) and tetrahydrofolate cycle catalytically. If a late capsule or teichoic-acid block traps Und-P in dead-end intermediates, peptidoglycan Lipid II starves and the cell lyses.']
  ],n?42:82,{d0:.5,gap:20});
  return {vb:n?slim(b.y-2):wide(b.y-2),s:s+hb.s+b.s};
}

/* Plate 10 · Interactive chips explorer across 5 anabolic bottlenecks & drugs */
const ANAB=[
  {k:'Shikimate (AroA)',sub:'PEP + E4P → chorismate branch hub',
   art:(cx,cy)=>tbox(cx-64,cy,96,'PEP + E4P',{fill:PAL.sand})+arw(cx-10,cy,cx+24,cy)+tbox(cx+74,cy,92,'chorismate',{fill:PAL.gold})+Tc(cx+7,cy-14,'⊣ AroA',RED,11,'note mid'),
   rows:[
     ['Pathway','Seven-step shikimate pathway condensing PEP and erythrose-4-phosphate'],
     ['Inhibitor','Glyphosate (PEP transition-state analogue)'],
     ['Target','AroA (5-enolpyruvylshikimate-3-phosphate synthase)'],
     ['Selectivity','Pathway present in bacteria, fungi, plants and apicomplexans; absent in mammals'],
     ['Outcome','Starves Phe, Tyr, Trp, folate precursor PABA, ubiquinone/menaquinone and enterobactin']
   ],
   note:'Live-attenuated Salmonella aroA vaccine strains cannot make PABA or enterobactin in host tissues, limiting growth safely.'},
  {k:'Folate (FolP + FolA)',sub:'Sequential one-carbon blockade',
   art:(cx,cy)=>tbox(cx-78,cy,66,'PABA',{fill:PAL.sand})+arw(cx-40,cy,cx-14,cy)+tbox(cx+18,cy,56,'DHF',{fill:PAL.gold})+arw(cx+50,cy,cx+76,cy)+tbox(cx+106,cy,52,'THF',{fill:PAL.teal})+Tc(cx-27,cy-13,'⊣',RED,12,'mono mid')+Tc(cx+63,cy-13,'⊣',RED,12,'mono mid'),
   rows:[
     ['Pathway','De novo folate synthesis (FolP) coupled to dihydrofolate recycling (FolA)'],
     ['Inhibitor','Sulfamethoxazole (⊣ FolP) + trimethoprim (⊣ FolA) = co-trimoxazole'],
     ['Target','Dihydropteroate synthase (DHPS) and bacterial dihydrofolate reductase (DHFR)'],
     ['Selectivity','Humans lack FolP (dietary folate uptake) and human DHFR resists trimethoprim >10,000×'],
     ['Outcome','ThyA depletes THF into DHF; dTTP collapses and triggers bactericidal thymineless death']
   ],
   note:'Exogenous thymidine rescues bacteria from co-trimoxazole, lowering activity in thymidine-rich pus.'},
  {k:'FASII (FabI / InhA)',sub:'ACP-shuttled fatty-acid cycle',
   art:(cx,cy)=>tbox(cx-58,cy,96,'enoyl-ACP',{fill:PAL.green})+arw(cx-4,cy,cx+28,cy)+tbox(cx+78,cy,88,'acyl-ACP',{fill:PAL.lilac})+Tc(cx+12,cy-14,'⊣ FabI',RED,11,'note mid'),
   rows:[
     ['Pathway','Prokaryotic Type II dissociated fatty-acid and mycolic-acid synthesis'],
     ['Inhibitor','Isoniazid (activated by KatG to INH–NAD adduct), triclosan, afabicin'],
     ['Target','Enoyl-ACP reductase FabI (InhA in Mycobacterium tuberculosis)'],
     ['Selectivity','Mammals use a single-polypeptide Type I megasynthase (FASI) with distinct active-site geometry'],
     ['Outcome','Blocks mycolic-acid cell-wall armour in M. tuberculosis and phospholipid acyl chains']
   ],
   note:'Streptococcus pneumoniae uses the flavoprotein enoyl reductase FabK instead of FabI, escaping triclosan.'},
  {k:'MEP isoprenoids',sub:'Non-mevalonate C5 isoprene route',
   art:(cx,cy)=>tbox(cx-64,cy,96,'Pyr + GAP',{fill:PAL.sand})+arw(cx-10,cy,cx+24,cy)+tbox(cx+78,cy,96,'IPP / DMAPP',{fill:PAL.blue})+Tc(cx+7,cy-14,'⊣ IspC',RED,11,'note mid'),
   rows:[
     ['Pathway','2-C-methyl-D-erythritol 4-phosphate (MEP / DOXP) isoprenoid pathway'],
     ['Inhibitor','Fosmidomycin'],
     ['Target','IspC (Dxr, 1-deoxy-D-xylulose 5-phosphate reductoisomerase)'],
     ['Selectivity','Used by Gram-negatives, M. tuberculosis and Plasmodium apicoplasts; humans use mevalonate'],
     ['Outcome','Depletes IPP/DMAPP needed for Und-P wall carrier and quinoneprenyl tails']
   ],
   note:'Streptococcus and Staphylococcus use the mevalonate pathway instead of MEP and resist fosmidomycin.'},
  {k:'Und-PP carrier cycle',sub:'C55 lipid ferry for wall & capsule',
   art:(cx,cy)=>tbox(cx-62,cy,88,'Und-PP',{fill:PAL.teal})+arw(cx-12,cy,cx+22,cy)+tbox(cx+72,cy,88,'Und-P',{fill:PAL.lilac})+Tc(cx+5,cy-14,'⊣ bacitracin',RED,11,'note mid'),
   rows:[
     ['Pathway','UppS cis-prenyltransferase synthesis and BacA/UppP Und-PP dephosphorylation'],
     ['Inhibitor','Bacitracin (chelates metal + Und-PP pyrophosphate headgroup)'],
     ['Target','Extracellular Und-PP substrate before BacA/UppP can recycle it to Und-P'],
     ['Selectivity','Bacteria rely on C55 Und-P at the plasma membrane; human ER uses C95 dolichol-P'],
     ['Outcome','Sequestering the tiny Und-P pool halts peptidoglycan Lipid II, teichoic acid and capsule assembly']
   ],
   note:'Late Wzx/Wzy capsule or WTA mutations likewise trap Und-P in dead-end intermediates and trigger lysis.'}
];
let anabSel=0;
function scA10(n){
  const c=ANAB[anabSel];
  return expPlate(n,{h:c.k,sub:c.sub,art:c.art,artH:66,rows:c.rows,_note:c.note});
}

const S=[
  {p:1,title:'The macromolecular budget of a cell',draw:scA1,text:"A fast-growing bacterium is roughly 55% protein, 20% RNA, 9% lipid, 6% surface glycans, 3% DNA and 3% peptidoglycan by dry weight. Building one gram of cells consumes 25–30 mmol of ATP plus a dedicated reductive currency, NADPH, all fed from just twelve central-carbon intermediates."},
  {p:1,title:'Twelve precursors and high NADPH',draw:scA2,text:"Six glycolytic intermediates, two pentose-phosphate sugars and four acetyl-CoA/TCA intermediates supply every carbon skeleton in biosynthesis. Cells separate catabolism from anabolism by redox poise: NAD⁺ is kept ~30:1 oxidised to pull catabolic dehydrogenases forward, whereas NADP⁺ is held strongly reduced (NADPH/NADP⁺ ≫ 1) to drive reductive synthesis."},
  {p:1,title:'Nitrogen entry: GS–GOGAT versus GDH',draw:scA3,text:"Nearly all cellular nitrogen enters through glutamate (the transaminase α-amino donor) and glutamine (the amide donor for purines, CTP, tryptophan, histidine and glucosamine). Under scarce ammonia, bacteria spend 1 ATP per nitrogen via the high-affinity GS–GOGAT cycle; when ammonia is abundant, glutamate dehydrogenase (GDH) assimilates it directly without spending ATP."},
  {p:2,title:'Envelope cross-talk: DAP and shikimate',draw:scA4,text:"Bacterial amino-acid pathways double as cell-envelope factories. The aspartate branch makes meso-diaminopimelate (meso-DAP) for Gram-negative peptidoglycan cross-links one step before LysA decarboxylates it to L-lysine. Meanwhile, PEP plus E4P feed the shikimate pathway (blocked at AroA by glyphosate) to make aromatic amino acids, folate’s PABA ring, menaquinone and catecholate siderophores."},
  {p:2,title:'De novo purines versus pyrimidines',draw:scA5,text:"Purines and pyrimidines obey opposite assembly logics. Purines build their bicyclic IMP ring atom by atom directly on phosphoribosyl pyrophosphate (PRPP), spending two formyl-THF one-carbon units; pyrimidines first close the six-membered orotate ring from carbamoyl-phosphate and aspartate (passing electrons to respiratory quinones via PyrD) before attaching PRPP, and RNR reduces ribonucleotides to dNTPs."},
  {p:2,title:'Folate cycling and thymineless death',draw:scA6,text:"Unlike formyl transfers that leave tetrahydrofolate reduced, thymidylate synthase (ThyA) oxidises 5,10-CH₂-THF back to dihydrofolate for every dTMP made. Sequential inhibition of FolP by sulfonamides and FolA by trimethoprim traps the folate pool, collapses dTTP, drives futile uracil excision at stalled forks and triggers bactericidal thymineless death."},
  {p:3,title:'Bacterial Type II fatty-acid synthesis',draw:scA7,text:"Whereas mammals fuse fatty-acid synthesis into a single FASI megasynthase polypeptide, bacteria shuttle acyl chains on a small soluble acyl carrier protein (ACP) across dissociated FASII enzymes (AccABCD, FabD, FabH and the FabB/F–FabG–FabZ/A–FabI cycle). That structural gulf gives high selectivity to isoniazid (targeting mycobacterial InhA/FabI), triclosan and platensimycin."},
  {p:3,title:'Two routes to Undecaprenyl Phosphate',draw:scA8,text:"Peptidoglycan, wall teichoic acids, O-antigen and Wzx/Wzy capsules all ride across the membrane on one shared C55 polyisoprenoid carrier, undecaprenyl phosphate (Und-P). Gram-negatives and mycobacteria make its C5 precursors via the MEP/DOXP pathway (inhibited at IspC by fosmidomycin), whereas Streptococcus and Staphylococcus use the mevalonate route before UppS adds eight cis-isoprenes to FPP and BacA/UppP generate Und-P."},
  {p:4,title:'Energy shares and carrier choke-points',draw:scA9,text:"Protein synthesis consumes ~75% of a growing cell’s biosynthetic ATP budget (four ATP equivalents per peptide bond), dwarfing envelope and DNA polymerisation. Yet tiny catalytic carrier pools — above all Und-P (~10⁵ copies per cell) — act as razor-thin bottlenecks: trapping Und-P in incomplete capsule or teichoic intermediates starves Lipid II and lyses the cell."},
  {p:4,title:'Anabolic bottlenecks and selective drugs',chips:'anab',draw:scA10,text:"Explore five signature anabolic choke-points — AroA in shikimate synthesis, sequential FolP/FolA antifolates, FASII enoyl reduction, MEP isoprenoid synthesis and Und-PP carrier recycling — to see why each spares human cells and how pathway architecture shapes resistance."}
];
const CHIPS={anab:{list:ANAB.map(a=>a.k),get:()=>anabSel,set:k=>anabSel=k}};
