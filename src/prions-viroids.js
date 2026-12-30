/*META
{"title":"Prions and Subviral Agents","eyebrow":"Viruses, hosts and disease · an animated primer","h1":"Infectious proteins without genomes, and naked catalytic RNAs without capsids","parts":["The scrapie anomaly","Prion conversion & strains","Epigenetic prions","Viroids & satellites"],"foot":"Radiation target curves, PrP conversion kinetics, fungal and bacterial prion domains, and viroid rolling-circle mechanisms follow primary structural and biochemical studies.","description":"Alper and Griffith’s scrapie UV anomaly, Prusiner’s protein-only prion hypothesis and Weissmann’s Prnp-knockout mouse proof, templated cross-β polymerisation and fibril fragmentation, nucleic-acid-free prion strains and RT-QuIC, fungal [PSI⁺] and bacterial Clostridium Rho prions, and Diener’s naked viroids versus hepatitis D virus."}
META*/

function subviralIntroArt(cx,cy){
  let s='';
  // Left: cross-beta PrPSc stack
  for(let i=0;i<4;i++){
    const y=cy-28+i*14;
    s+=`<rect x="${cx-76}" y="${y}" width="46" height="10" rx="2" fill="${PAL.lilac}" stroke="${INK}" stroke-width="1.1"/>`;
  }
  s+=T(cx-53,cy+44,'PrPSc amyloid','note mid f11')+T(cx-53,cy+58,'(0 nucleic acids)','note mid f10');
  // Right: base-paired rod-like naked circular viroid RNA
  s+=`<rect x="${cx+10}" y="${cy-14}" width="72" height="18" rx="9" fill="none" stroke="${RNAC}" stroke-width="2.6"/>`;
  for(let x=cx+22;x<=cx+70;x+=8)s+=ln(x,cy-12,x,cy+2,INK,.9);
  s+=T(cx+46,cy+44,'circular viroid RNA','note mid f11')+T(cx+46,cy+58,'(0 proteins / capsid)','note mid f10');
  return s;
}

function expPlate(n,spec){
  const ex=explorer(n,spec,{y:24});
  if(!spec._note)return ex;
  const h0=+ex.vb.split(' ')[3];
  const p=para(n?16:24,h0+2,spec._note,n?42:78,'note start f13',17,.6);
  return {vb:n?slim(p.y+10):wide(p.y+12),s:ex.s+p.s};
}

/* Plate 1 · Intro */
function scPV1(n){
  return introPlate(n,{
    q:'What is the bare minimum needed for an infectious, heritable agent?',
    belief:'Every canonical virus pairs a nucleic-acid genome with a protein coat. Subviral biology strips away one half or the other: prions propagate heritable strain information solely through self-templating protein folds, whereas viroids infect plants as tiny naked circular RNAs that encode no protein at all.',
    items:[
      'Alper’s UV test: no nucleic acid target',
      'Prusiner’s prion and Prnp⁰/⁰ knockout mice',
      'Templated cross-β refolding and seeding',
      'Strains without genes and RT-QuIC assays',
      'Fungal [PSI⁺] and bacterial Rho prions',
      'Diener’s naked viroids and ribozymes',
      'Hepatitis D stealing HBV’s envelope'
    ],
    art:(cx,cy)=>subviralIntroArt(cx,cy),artH:156
  });
}

/* Plate 2 · The scrapie UV anomaly (Alper & Griffith, 1966–1967) (<55 words) */
function scPV2(n){
  const A=n?axes(58,28,274,154,{xr:[0,10],yr:[-6,0],xt:[[0,'0'],[5,'5'],[10,'10']],yt:[[0,'1'],[-3,'10⁻³'],[-6,'10⁻⁶']],xlab:'254 nm UV dose (kJ/m²)',ylab:'surviving infectivity (log)'})
    :axes(74,30,360,164,{xr:[0,10],yr:[-6,0],xt:[[0,'0'],[5,'5'],[10,'10']],yt:[[0,'1'],[-2,'10⁻²'],[-4,'10⁻⁴'],[-6,'10⁻⁶']],xlab:'254 nm UV dose targeting nucleic acids (kJ/m²)',ylab:'surviving infectivity (log)'});
  let s=A.s;
  s+=G('a-fade',.2,
    curve(A,x=>-0.25*x/10,{col:BLUE,w:2.6})
    +Tc(FX(A.px(6.8)),FX(A.py(-0.65)),'scrapie agent',BLUE,11,'lab mid','600')
    +curve(A,x=>-0.62*x,{col:'#6A5B47',dash:'5 3',to:9.6})
    +T(FX(A.px(6.8)),FX(A.py(-3.7)),'viroid (359 nt)','note start f11 halo')
    +curve(A,x=>-1.35*x,{col:'#7D4A98',dash:'3 3',to:4.4})
    +T(FX(A.px(3.5)),FX(A.py(-5.2)),'small virus','note start f11 halo')
    +curve(A,x=>-3.2*x,{col:RED,to:1.85})
    +Tc(FX(A.px(1.5)),FX(A.py(-2.3)),'phage T4',RED,11,'note start')
  );
  if(!n){
    s+=G('a-fade',.6,
      box(456,48,160,126,PAL.sand,5)
      +T(536,72,'Alper & Griffith','cname mid f13')
      +T(536,90,'(1966–1967)','note mid f11')
      +T(536,116,'254 nm UV: resists','lab mid f11')
      +Tc(536,138,'280 nm / SDS / urea:',RED,11,'note mid')
      +Tc(536,154,'inactivated (protein!)',RED,11,'lab mid')
    );
    return {vb:wide(234),s};
  }
  s+=G('a-fade',.6,
    box(20,224,320,44,PAL.sand,4)
    +T(180,242,'Alper (1967): resists 254 nm nucleic-acid UV','lab mid f11')
    +Tc(180,259,'inactivated by 280 nm UV, urea & SDS (protein target)',RED,11,'note mid')
  );
  return {vb:slim(282),s};
}

/* Plate 3 · Prusiner (1982) & Weissmann’s 1993 Prnp⁰/⁰ knockout mouse proof (<55 words) */
function scPV3(n){
  let s='';
  if(!n){
    s+=G('a-fade',0,T(320,26,'Prusiner (1982): protein-only prion · Büeler & Weissmann (1993): Prnp⁰/⁰ test','cname mid f14'));
    // Row 1: Wild-type Prnp+/+
    s+=G('a-fade',.2,
      box(28,48,154,48,PAL.lilac,4)+Tc(105,69,'PrPSc inoculum','#3A2E22',11,'mono mid','600')+T(105,86,'scrapie brain','note mid f10')
      +syringe(192,72,34,0)
      +mouse(288,74,1)+T(288,108,'Prnp⁺/⁺ (makes PrPC)','lab mid f11')
      +arw(346,72,414,72,{red:1})
      +mouse(472,72,1,{dead:true})
      +Tc(536,68,'spongiform',RED,12,'lab start','600')+Tc(536,84,'disease + PrPSc',RED,11,'note start')
    );
    // Row 2: Knockout Prnp0/0
    s+=G('a-fade',.5,
      box(28,136,154,48,PAL.lilac,4)+Tc(105,157,'PrPSc inoculum','#3A2E22',11,'mono mid','600')+T(105,174,'same dose','note mid f10')
      +syringe(192,160,34,0)
      +mouse(288,162,1)+T(288,196,'Prnp⁰/⁰ (no PrPC)','lab mid f11')
      +arw(346,160,414,160,{blue:1})
      +mouse(472,162,1)+mark(518,158,true,10)
      +Tc(536,156,'healthy; zero',GREEN,12,'lab start','600')+Tc(536,172,'prion replication',GREEN,11,'note start')
    );
    return {vb:wide(214),s};
  }
  s+=G('a-fade',0,T(180,24,'Weissmann’s Prnp⁰/⁰ mouse test (1993)','cname mid f14'));
  s+=G('a-fade',.2,
    tbox(64,66,96,'PrPSc',{fill:PAL.lilac})+arw(118,66,146,66)
    +mouse(184,68,.9)+T(184,98,'Prnp⁺/⁺ (PrPC+)','note mid f10')
    +arw(222,66,256,66,{red:1})+mouse(296,66,.9,{dead:true})+Tc(296,98,'fatal scrapie',RED,11,'lab mid')
  );
  s+=G('a-fade',.5,
    tbox(64,148,96,'PrPSc',{fill:PAL.lilac})+arw(118,148,146,148)
    +mouse(184,150,.9)+T(184,180,'Prnp⁰/⁰ (no PrPC)','note mid f10')
    +arw(222,148,256,148,{blue:1})+mouse(296,150,.9)+Tc(296,180,'100% resistant',GREEN,11,'lab mid')
  );
  return {vb:slim(200),s};
}

/* Plate 4 · Templated conformational conversion & fibril fragmentation (<55 words) */
function scPV4(n){
  let s='';
  const fibril=(x,y,rows)=>{let g='';for(let i=0;i<rows;i++)g+=`<rect x="${x}" y="${y+i*11}" width="44" height="9" rx="2" fill="${PAL.lilac}" stroke="${INK}" stroke-width="1"/>`;return g;};
  if(!n){
    // Normal PrPC (alpha-helical) + PrPSc seed -> elongated cross-beta fibril -> fragmentation -> 2 seeds
    s+=G('a-fade',0,
      `<circle cx="78" cy="76" r="22" fill="${PAL.blue}" stroke="${INK}" stroke-width="1.3"/>`
      +`<path d="M66 76 q6 -10 12 0 t12 0" stroke="${INK}" stroke-width="1.6" fill="none"/>`
      +T(78,114,'α-helical PrPC','lab mid f12')+T(78,130,'protease-sensitive','note mid f10')
      +Tc(128,80,'+','#3A2E22',16,'mono mid','600')
      +fibril(154,58,3)
      +T(176,114,'PrPSc seed','lab mid f12')+T(176,130,'cross-β core','note mid f10')
      +arw(214,76,274,76,{blue:1})+T(244,62,'templating','note mid f11')
      +fibril(288,42,6)
      +T(310,126,'growing amyloid fibril','note mid f11')
      +arw(348,76,422,76,{blue:1})+T(385,62,'fragmentation','note mid f11')
      +fibril(438,40,3)+fibril(438,84,3)
      +T(548,64,'2× growing ends','lab mid f12')+T(548,82,'exponential spread','note mid f11')
    );
    // 3 entry routes into PrPSc
    s+=G('a-fade',.5,
      box(34,158,176,46,PAL.sand,4)+T(122,177,'1 · Sporadic (~85%)','lab mid f12')+T(122,193,'rare spontaneous sCJD seed','note mid f10')
      +box(232,158,176,46,PAL.gold,4)+T(320,177,'2 · Familial (~10–15%)','lab mid f12')+T(320,193,'germline PRNP mutations','note mid f10')
      +box(430,158,176,46,PAL.rose,4)+T(518,177,'3 · Acquired (<1%)','lab mid f12')+T(518,193,'kuru, BSE→vCJD, CWD','note mid f10')
    );
    return {vb:wide(220),s};
  }
  s+=G('a-fade',0,
    `<circle cx="48" cy="58" r="18" fill="${PAL.blue}" stroke="${INK}" stroke-width="1.2"/>`
    +T(48,92,'PrPC (α)','lab mid f11')
    +Tc(82,62,'+','#3A2E22',14,'mono mid','600')
    +fibril(96,42,3)+T(118,92,'PrPSc seed','lab mid f11')
    +arw(148,58,182,58,{blue:1})
    +fibril(190,32,5)+T(212,102,'fibril','note mid f10')
    +arw(242,58,276,58,{blue:1})
    +fibril(284,28,2)+fibril(284,64,3)+T(306,108,'2× seeds','lab mid f11')
  );
  s+=G('a-fade',.5,
    box(18,126,324,34,PAL.sand,4)+T(180,147,'Sporadic (~85%): rare spontaneous sCJD seed','lab mid f11')
    +box(18,168,324,34,PAL.gold,4)+T(180,189,'Familial: PRNP mutations (E200K, D178N, P102L)','lab mid f11')
    +box(18,210,324,34,PAL.rose,4)+T(180,231,'Acquired: kuru, BSE → vCJD, iatrogenic, cervid CWD','lab mid f11')
  );
  return {vb:slim(258),s};
}

/* Plate 5 · Prion strains without nucleic acids & RT-QuIC diagnostics (<55 words) */
function scPV5(n){
  let s='';
  const foldA=(cx,cy)=>`<path d="M${cx-42} ${cy-14} H${cx+20} a8 8 0 0 1 0 16 H${cx-24} a8 8 0 0 0 0 16 H${cx+38}" stroke="${BLUE}" stroke-width="4" fill="none" stroke-linecap="round"/>`
    +T(cx,cy+38,'Strain A fold (21 kDa core)','lab mid f11');
  const foldB=(cx,cy)=>`<path d="M${cx-36} ${cy-18} L${cx+8} ${cy-18} L${cx-20} ${cy+2} L${cx+34} ${cy+2} L${cx-8} ${cy+18} L${cx+36} ${cy+18}" stroke="#7D4A98" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    +T(cx,cy+38,'Strain B fold (19 kDa core)','lab mid f11');

  const A=n?axes(58,158,272,112,{xr:[0,40],yr:[0,1],xt:[0,20,40],yt:[[0,'0'],[1,'max']],xlab:'RT-QuIC shaking time (h)',ylab:'ThT fluorescence'})
    :axes(354,36,246,136,{xr:[0,40],yr:[0,1],xt:[0,20,40],yt:[[0,'0'],[1,'max']],xlab:'RT-QuIC shaking time (h)',ylab:'ThT fluorescence'});
  const sig=x=>1/(1+Math.exp(-(x-16)/2.4));

  if(!n){
    s+=G('a-fade',0,
      T(154,28,'Same PrP sequence, distinct cross-β folds','cname mid f13')
      +foldA(154,66)+foldB(154,148)
      +T(154,206,'encodes incubation time, lesion map & species barrier','note mid f11')
    );
    s+=A.s+G('a-fade',.4,
      curve(A,sig,{col:BLUE,w:2.4})+Tc(FX(A.px(23)),FX(A.py(0.84)),'+ CSF seed (fg)',BLUE,11,'lab start','600')
      +curve(A,()=>0.05,{col:'#6A5B47',dash:'4 3'})+T(FX(A.px(25)),FX(A.py(0.14)),'unseeded rPrP','note start f11')
    );
    return {vb:wide(226),s};
  }
  s+=G('a-fade',0,
    T(180,22,'Same sequence, distinct cross-β folds','cname mid f13')
    +foldA(92,62)+foldB(268,62)
  );
  s+=A.s+G('a-fade',.4,
    curve(A,sig,{col:BLUE,w:2.3})+Tc(FX(A.px(21)),FX(A.py(0.82)),'+ CSF seed',BLUE,11,'lab start','600')
    +curve(A,()=>0.05,{col:'#6A5B47',dash:'4 3'})+T(FX(A.px(22)),FX(A.py(0.16)),'unseeded','note start f10')
  );
  return {vb:slim(312),s};
}

/* Plate 6 · Epigenetic prions in fungi ([PSI⁺]/Sup35) and bacteria (C. botulinum Rho, 2017) (<55 words) */
function scPV6(n){
  let s='';
  if(!n){
    // Top: Yeast [PSI+] Sup35 translation terminator
    s+=G('a-fade',0,
      `<rect x="28" y="22" width="584" height="92" rx="6" fill="${PAL.sand}" fill-opacity=".5"/>`
      +T(44,44,'Yeast [PSI⁺]: Sup35 translation terminator (Wickner, 1994)','cname start f13')
      +wave(44,244,76)+Tc(164,70,'UAA',RED,11,'mono mid','600')
      +prot(164,92,26,11,PAL.blue,'Sup35')
      +T(144,108,'[psi⁻]: stops at UAA','note mid f10')
      +arw(268,76,326,76,{blue:1})+T(297,64,'Hsp104','note mid f10')
      +[0,1,2].map(i=>`<rect x="338" y="${58+i*11}" width="38" height="9" rx="2" fill="${PAL.lilac}" stroke="${INK}" stroke-width="1"/>`).join('')
      +wave(394,580,76)+Tc(484,70,'UAA',RED,11,'mono mid','600')
      +arw(430,88,554,88,{blue:1})
      +T(492,106,'[PSI⁺] amyloid: stop-codon readthrough','lab mid f11')
    );
    // Bottom: Bacterial Clostridium botulinum Rho prion (Yuan & Hochschild, 2017)
    s+=G('a-fade',.4,
      `<rect x="28" y="130" width="584" height="106" rx="6" fill="${PAL.green}" fill-opacity=".28"/>`
      +T(44,152,'Bacterial prion: Clostridium botulinum Cb-Rho (Yuan & Hochschild, 2017)','cname start f13')
      +dsDNA(44,240,184,DNA,7,{ends:true})
      +ring(184,187,18,14,PAL.teal,'Rho',{ldy:4})
      +T(142,224,'soluble hexamer: terminates','note mid f10')
      +arw(268,187,326,187,{blue:1})
      +[0,1,2].map(i=>`<rect x="338" y="${170+i*11}" width="38" height="9" rx="2" fill="${PAL.lilac}" stroke="${INK}" stroke-width="1"/>`).join('')
      +dsDNA(394,580,184,DNA,7,{ends:true})
      +wave(420,576,166)
      +T(488,224,'prion state: genome-wide RNA readthrough','lab mid f11')
    );
    return {vb:wide(250),s};
  }
  // Narrow stacked
  s+=G('a-fade',0,
    box(16,20,328,104,PAL.sand,5)
    +T(28,40,'Yeast [PSI⁺]: Sup35 (eRF3)','cname start f13')
    +T(28,60,'[psi⁻] soluble Sup35 → stops at UAA','note start f11')
    +T(28,80,'[PSI⁺] Sup35 amyloid (split by Hsp104)','lab start f11')
    +T(28,98,'→ heritable stop-codon readthrough','lab start f11')
  );
  s+=G('a-fade',.4,
    box(16,138,328,108,PAL.cream,5)
    +T(28,158,'Bacterial Cb-Rho (Yuan & Hochschild 2017)','cname start f13')
    +T(28,178,'Clostridium botulinum Rho terminator','note start f11')
    +T(28,198,'Asn-rich prion amyloid sequesters Rho','lab start f11')
    +T(28,216,'→ epigenetic transcription readthrough','lab start f11')
  );
  return {vb:slim(260),s};
}

/* Plate 7 · Viroids: Diener’s naked circular catalytic RNAs (1971) (<55 words) */
function scPV7(n){
  let s='';
  if(!n){
    // Top left: Pospiviroidae (PSTVd) nuclear Pol II rod
    s+=G('a-fade',0,
      `<rect x="28" y="24" width="276" height="168" rx="6" fill="${PAL.gold}" fill-opacity=".28"/>`
      +T(166,46,'Pospiviroidae (PSTVd, Diener 1971)','cname mid f13')
      +`<rect x="68" y="72" width="196" height="22" rx="11" fill="none" stroke="${RNAC}" stroke-width="2.8"/>`
      +[86,102,118,134,150,166,182,198,214,230,244].map(x=>ln(x,74,x,92,INK,.9)).join('')
      +T(166,118,'246–401 nt circular rod · 0 ORFs','lab mid f11')
      +T(166,138,'host nuclear RNA Pol II','note mid f11')
      +T(166,156,'asymmetric rolling-circle replication','note mid f11')
    );
    // Top right: Avsunviroidae (ASBVd) chloroplast hammerhead ribozyme
    s+=G('a-fade',.3,
      `<rect x="336" y="24" width="276" height="168" rx="6" fill="${PAL.green}" fill-opacity=".28"/>`
      +T(474,46,'Avsunviroidae (chloroplast)','cname mid f13')
      +`<path d="M406 88 H460 V62 a10 10 0 1 1 20 0 V88 H538 a10 10 0 1 1 0 18 H406 a10 10 0 1 1 0 -18 Z" fill="none" stroke="${RNAC}" stroke-width="2.5"/>`
      +cut(470,96)
      +T(474,126,'branched circular ssRNA · 0 ORFs','lab mid f11')
      +Tc(474,146,'built-in hammerhead ribozyme',RED,11,'lab mid')
      +T(474,164,'self-cleaves rolling-circle concatemers','note mid f11')
    );
    return {vb:wide(206),s};
  }
  s+=G('a-fade',0,
    `<rect x="16" y="20" width="328" height="114" rx="6" fill="${PAL.gold}" fill-opacity=".28"/>`
    +T(180,40,'Pospiviroidae (PSTVd, Diener 1971)','cname mid f13')
    +`<rect x="72" y="56" width="216" height="20" rx="10" fill="none" stroke="${RNAC}" stroke-width="2.6"/>`
    +[92,112,132,152,172,192,212,232,252,270].map(x=>ln(x,58,x,74,INK,.9)).join('')
    +T(180,98,'246–401 nt naked circular RNA · 0 proteins','lab mid f11')
    +T(180,116,'hijacks nuclear RNA polymerase II','note mid f11')
  );
  s+=G('a-fade',.3,
    `<rect x="16" y="148" width="328" height="118" rx="6" fill="${PAL.green}" fill-opacity=".28"/>`
    +T(180,168,'Avsunviroidae (chloroplast ribozymes)','cname mid f13')
    +`<path d="M104 204 H166 V182 a9 9 0 1 1 18 0 V204 H252 a8 8 0 1 1 0 16 H104 a8 8 0 1 1 0 -16 Z" fill="none" stroke="${RNAC}" stroke-width="2.4"/>`
    +cut(175,212)
    +Tc(180,240,'hammerhead ribozyme self-cleaves concatemers',RED,11,'lab mid')
    +T(180,256,'symmetric rolling circle in chloroplasts','note mid f11')
  );
  return {vb:slim(280),s};
}

/* Plate 8 · Hepatitis D virus (HDV): a human viroid-like satellite stealing HBV’s envelope (<55 words) */
function scPV8(n){
  let s='';
  const hdvParticle=(cx,cy,r)=>{
    let g=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${PAL.teal}" fill-opacity=".35" stroke="${INK}" stroke-width="1.5"/>`;
    for(let i=0;i<12;i++){
      const a=i*30*Math.PI/180;
      g+=`<circle cx="${FX(cx+(r+5)*Math.cos(a))}" cy="${FX(cy+(r+5)*Math.sin(a))}" r="2.8" fill="${PAL.blue}" stroke="${INK}" stroke-width=".7"/>`;
    }
    g+=`<rect x="${cx-r*.58}" y="${cy-7}" width="${r*1.16}" height="14" rx="7" fill="none" stroke="${RNAC}" stroke-width="2.4"/>`;
    g+=cut(cx+6,cy-8);
    return g;
  };
  if(!n){
    s+=G('a-fade',0,
      hdvParticle(144,108,52)
      +T(144,34,'Hepatitis D virion (≈36 nm)','cname mid f13')
      +T(144,182,'outer coat: stolen HBV HBsAg','lab mid f11')
    );
    const N={
      rna:{x:388,y:58,w:216,t:'1.7 kb circular (−)ssRNA',sub:'HDV ribozyme + host Pol II',f:PAL.gold},
      ag:{x:388,y:134,w:216,t:'1 ORF: S-HDAg & L-HDAg',sub:'ADAR1 edits UAG stop → L-HDAg',f:PAL.lilac},
      hbv:{x:388,y:204,w:216,t:'requires HBV HBsAg coat',sub:'NTCP entry · fulminant hepatitis',f:PAL.blue}
    };
    s+=G('a-fade',.3,flow(N,[['rna','ag',''],['ag','hbv','',{blue:1}]]));
    return {vb:wide(238),s};
  }
  s+=G('a-fade',0,
    T(180,24,'Hepatitis D: human viroid-like satellite','cname mid f13')
    +hdvParticle(180,92,44)
    +T(180,154,'stolen HBV HBsAg envelope outside','lab mid f11')
  );
  const N={
    rna:{x:180,y:192,w:260,t:'1.7 kb circular ribozyme RNA',sub:'replicated by host RNA Pol II',f:PAL.gold},
    ag:{x:180,y:262,w:260,t:'1 ORF: S-HDAg → edited L-HDAg',sub:'ADAR1 editing switches replication to assembly',f:PAL.lilac}
  };
  s+=G('a-fade',.3,flow(N,[['rna','ag','',{blue:1}]]));
  return {vb:slim(300),s};
}

/* Plate 9 · Interactive chips explorer comparing Virion, Prion, Viroid, Satellite/HDV, Epigenetic Prion */
const SUBV=[
  {k:'Canonical virion',sub:'Genome + protein capsid (± envelope)',
   art:(cx,cy)=>{
     let p='';for(let i=0;i<6;i++){const a=(-90+i*60)*Math.PI/180;p+=(i?'L':'M')+FX(cx+24*Math.cos(a))+' '+FX(cy+24*Math.sin(a));}
     return `<path d="${p}Z" fill="${PAL.blue}" stroke="${INK}" stroke-width="1.4"/>`+wave(cx-12,cx+12,cy);
   },
   rows:[
     ['Nucleic acid','DNA or RNA (2 kb to 2.5 Mb across Baltimore classes I–VII)'],
     ['Proteins','Self-encoded capsid, spikes and often replicase/protease'],
     ['Replication','Host ribosomes translate viral mRNAs inside cytosolic or nuclear factories'],
     ['Host disease','Broad viral diseases across bacteria, archaea, plants and animals'],
     ['Inactivation','Sensitive to 254 nm UV and standard heat/bleach sterilisation']
   ],
   note:'Every canonical virus encodes at least one structural capsid protein and carries a mutable nucleic-acid genome.'},
  {k:'Mammalian prion',sub:'Infectious PrPSc fold (0 nt)',
   art:(cx,cy)=>[0,1,2,3].map(i=>`<rect x="${cx-26}" y="${cy-22+i*11}" width="52" height="9" rx="2" fill="${PAL.lilac}" stroke="${INK}" stroke-width="1"/>`).join(''),
   rows:[
     ['Nucleic acid','None (0 nt)'],
     ['Proteins','Host-encoded GPI-anchored PrPC converted into cross-β PrPSc'],
     ['Replication','Templated conformational conversion + fibril fragmentation'],
     ['Host disease','Fatal transmissible spongiform encephalopathies (sCJD, vCJD, kuru, BSE, CWD)'],
     ['Inactivation','Resists 254 nm UV, formalin and standard autoclaving; needs NaOH / 134 °C SDS']
   ],
   note:'Strain diversity is encoded in distinct cross-β steric-zipper conformations and glycoform ratios rather than base sequences.'},
  {k:'Plant viroid',sub:'Naked circular ssRNA (0 ORFs)',
   art:(cx,cy)=>`<rect x="${cx-48}" y="${cy-9}" width="96" height="18" rx="9" fill="none" stroke="${RNAC}" stroke-width="2.6"/>`
     +[-32,-16,0,16,32].map(d=>ln(cx+d,cy-7,cx+d,cy+7,INK,.9)).join(''),
   rows:[
     ['Nucleic acid','246–401 nt covalently closed circular ssRNA (0 ORFs)'],
     ['Proteins','None — no capsid, no envelope, no viroid-encoded enzyme'],
     ['Replication','Rolling circle via host nuclear Pol II (Pospi-) or chloroplast RNAP + hammerhead ribozyme (Avsun-)'],
     ['Host disease','Plant diseases: potato spindle tuber, citrus exocortis, avocado sunblotch'],
     ['Inactivation','Inactivated by RNases (when denatured), hypochlorite and high UV doses']
   ],
   note:'Viroids cause disease largely through RNA-silencing (vd-siRNA) cleavage of host plant mRNAs and structural interactions.'},
  {k:'Satellite / HDV',sub:'Helper-dependent RNA / Hepatitis D',
   art:(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="24" fill="${PAL.teal}" fill-opacity=".4" stroke="${INK}" stroke-width="1.4"/>`
     +`<rect x="${cx-15}" y="${cy-5}" width="30" height="10" rx="5" fill="none" stroke="${RNAC}" stroke-width="2.2"/>`+cut(cx+4,cy-6),
   rows:[
     ['Nucleic acid','Plant satellite RNAs (≈200–1,500 nt) or human HDV circular (−)ssRNA (≈1.7 kb)'],
     ['Proteins','HDV encodes one antigen (S-/L-HDAg) and steals HBV’s HBsAg envelope'],
     ['Replication','Host RNA Pol II rolling circle + endogenous HDV ribozyme self-cleavage'],
     ['Host disease','HDV + HBV co-infection/superinfection: fastest progression to cirrhosis and HCC'],
     ['Inactivation','Prevented by HBV vaccination! Entry blocked clinically by bulevirtide (⊣ NTCP)']
   ],
   note:'HDV bridges plant viroids and animal viruses: a circular ribozyme rod encoding a single antigen.'},
  {k:'Epigenetic prion',sub:'Fungal & bacterial protein heredity',
   art:(cx,cy)=>[-26,0,26].map(d=>`<rect x="${cx-18}" y="${cy+d-10}" width="36" height="8" rx="2" fill="${PAL.gold}" stroke="${INK}" stroke-width="1"/>`).join(''),
   rows:[
     ['Nucleic acid','None — inherited cytoplasmically despite unchanged nuclear/chromosomal DNA'],
     ['Proteins','Asn/Gln-rich domains: yeast Sup35 [PSI⁺], Ure2 [URE3], Podospora HET-s, Clostridium Rho'],
     ['Replication','Amyloid seeding + Hsp104 disaggregase severing fibrils into inheritable propagons'],
     ['Host disease','Not lethal brain disease: bet-hedging translation/transcription readthrough or heterokaryon defence'],
     ['Inactivation','Cured reversibly by transient Hsp104 inhibition (guanidine HCl) or chaperone shifts']
   ],
   note:'Yuan and Hochschild (2017) found the Clostridium botulinum Rho prion, proving protein heredity spans eukaryotes and bacteria.'}
];
let subvSel=1;
function scPV9(n){
  const c=SUBV[subvSel];
  return expPlate(n,{h:c.k,sub:c.sub,art:c.art,artH:76,rows:c.rows,_note:c.note});
}

const S=[
  {p:1,title:'The minimal physical basis of infection',draw:scPV1,text:"Viruses strip cellular life down to a coated genome, yet two classes of infectious agent go further still. Prions transmit heritable biological traits and fatal brain diseases with zero nucleic acid, while viroids infect plants as tiny naked circular RNAs with zero protein."},
  {p:1,title:'The scrapie radiation anomaly',draw:scPV2,text:"In 1966–1967, Tikvah Alper and John Stanley Griffith showed that the sheep scrapie agent survived doses of 254 nm ultraviolet and ionising radiation that obliterated phages, viruses and even 359-nucleotide viroids. Conversely, its action spectrum peaked at 280 nm and fell to protein denaturants, pointing to a protein target lacking nucleic acid."},
  {p:1,title:'Prusiner’s prion and the Prnp⁰/⁰ test',draw:scPV3,text:"Stanley Prusiner purified the protease-resistant scrapie core in 1982 and coined the term prion. The decisive genetic test came in 1993 from Charles Weissmann’s group: mice lacking the host Prnp gene (Prnp⁰/⁰) remained healthy and replicated zero infectivity after scrapie inoculation, proving propagation requires endogenous PrPC substrate."},
  {p:2,title:'Templated refolding and fragmentation',draw:scPV4,text:"Normal GPI-anchored PrPC is rich in α-helices and easily digested by proteases. Contact with an oligomeric PrPSc seed templates its refolding into a parallel in-register cross-β amyloid stack; fibril fragmentation multiplies free growing ends for exponential spread, triggered sporadically (sCJD), by germline PRNP mutations, or by ingestion/iatrogenic exposure (kuru, BSE→vCJD, CWD)."},
  {p:2,title:'Strains without genes and RT-QuIC',draw:scPV5,text:"Even without DNA or RNA, prions exhibit true heritable strains: identical PrP polypeptides pack into distinct cross-β cryo-EM polymorphs with characteristic protease-resistant core sizes and glycoform ratios, fixing incubation time and species barriers. Real-time quaking-induced conversion (RT-QuIC) exploits seeded shaking of recombinant PrP to detect femtogram seeds in cerebrospinal fluid."},
  {p:3,title:'Epigenetic prions in fungi and bacteria',draw:scPV6,text:"Prions are not merely mammalian accidents. In yeast, Reed Wickner and Susan Lindquist showed that amyloid conversion of the Sup35 release factor ([PSI⁺]), fragmented into inheritable propagons by Hsp104, creates epigenetic stop-codon readthrough; in 2017, Yuan and Hochschild found an Asn-rich prion domain in Clostridium botulinum Rho transcription terminator, extending prions to bacteria."},
  {p:4,title:'Viroids: naked circular catalytic RNAs',draw:scPV7,text:"At the opposite pole, Theodor Diener discovered in 1971 that potato spindle tuber disease is caused by a 359 nt naked circular single-stranded RNA encoding zero proteins. Nuclear Pospiviroidae fold into tight rods copied by host RNA polymerase II, whereas chloroplast Avsunviroidae carry built-in hammerhead ribozymes to self-cleave their rolling-circle concatemers."},
  {p:4,title:'Hepatitis D: a human viroid-like satellite',draw:scPV8,text:"Humans harbour a striking chimeric relative: Hepatitis D virus (HDV) packs a ~1.7 kb rod-like circular (−)ssRNA with genomic and antigenomic ribozymes that hijacks host RNA polymerase II. Unlike plant viroids, HDV encodes one protein (S-HDAg, RNA-edited by ADAR1 into L-HDAg) and steals Hepatitis B virus’s HBsAg envelope to enter hepatocytes via NTCP."},
  {p:4,title:'Subviral and minimal agents compared',chips:'subv',draw:scPV9,text:"Compare canonical virions against mammalian prions, plant viroids, satellite RNAs / Hepatitis D virus and fungal/bacterial epigenetic prions across genome content, replication machinery and sterilisation resistance."}
];
const CHIPS={subv:{list:SUBV.map(x=>x.k),get:()=>subvSel,set:k=>subvSel=k}};
