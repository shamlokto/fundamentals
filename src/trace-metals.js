/*META
{"title":"Trace Metals and Nutritional Immunity","eyebrow":"Metabolism · an animated primer","h1":"Fighting over iron, manganese and zinc without poisoning the cytoplasm","parts":["Affinity & Fenton chemistry","Nutritional immunity","Bacterial metal piracy","Manganese & metalloregulators"],"foot":"Buffered cytosolic free-metal concentrations follow metalloregulator calibration studies (Robinson, Helmann and Imlay); pneumococcal PsaA zinc locking follows McDevitt et al.","description":"The Irving–Williams affinity series and inverse cytosolic metal buffering, the Fe³⁺ solubility crisis and Fenton hydroxyl radicals, host nutritional immunity (transferrin, hepcidin, calprotectin, lipocalin-2, NRAMP1 and phagosomal Cu/Zn poisoning), siderophores, stealth salmochelin, TonB and Isd relays, manganese rescue and Zn²⁺ locking of PsaA, and Fur/Zur/MntR/CueR/CopY metalloregulation."}
META*/

function expPlate(n,spec){
  const ex=explorer(n,spec,{y:24});
  if(!spec._note)return ex;
  const h0=+ex.vb.split(' ')[3];
  const p=para(n?16:24,h0+2,spec._note,n?42:78,'note start f13',17,.6);
  return {vb:n?slim(p.y+10):wide(p.y+12),s:ex.s+p.s};
}

function metalIntroArt(cx,cy){
  let s='';
  const c0=cx-54, y0=cy-14;
  s+=`<rect x="${c0-18}" y="${y0-18}" width="32" height="32" fill="none" stroke="${INK}" stroke-width="1.2"/>`;
  s+=`<rect x="${c0-8}" y="${y0-8}" width="32" height="32" fill="none" stroke="${INK}" stroke-width="1.2"/>`;
  s+=ln(c0-18,y0-18,c0-8,y0-8,INK,1)+ln(c0+14,y0-18,c0+24,y0-8,INK,1)+ln(c0-18,y0+14,c0-8,y0+24,INK,1)+ln(c0+14,y0+14,c0+24,y0+24,INK,1);
  [[-18,-18,PAL.ochre],[14,-18,PAL.gold],[-18,14,PAL.gold],[14,14,PAL.ochre],[-8,-8,PAL.gold],[24,-8,PAL.ochre],[-8,24,PAL.ochre],[24,24,PAL.gold]].forEach(p=>{
    s+=`<circle cx="${c0+p[0]}" cy="${y0+p[1]}" r="5.2" fill="${p[2]}" stroke="${INK}" stroke-width=".9"/>`;
  });
  s+=T(c0+4,cy+42,'[4Fe–4S] cluster','note mid f11');
  s+=tbox(cx+54,cy-20,76,'Cu⁺ / Zn²⁺',{fill:PAL.rose,fs:10});
  s+=arw(cx+11,cy-18,cx-14,cy-10,{red:1});
  s+=Tc(cx+54,cy+10,'excess strips Fe',RED,11,'note mid')+T(cx+54,cy+26,'& poisons sites','note mid f11');
  return s;
}

/* Plate 1 · Intro */
function scM1(n){
  return introPlate(n,{
    q:'How do cells load the right metal into 35% of their proteome while starving or poisoning an invader?',
    belief:'Roughly a third of all enzymes need transition-metal cofactors for catalysis or electron transfer, yet the same ions catalyse DNA-shredding Fenton radicals or displace weaker metals from active sites. Infection therefore turns into a tug-of-war of metal starvation and targeted metal intoxication.',
    items:[
      'Irving–Williams series and metal buffers',
      'Insoluble Fe³⁺ and Fenton •OH radicals',
      'Host starvation: calprotectin & hepcidin',
      'Phagosomal NRAMP1 drain vs Cu/Zn poison',
      'Siderophores, salmochelin, TonB and Isd',
      'Mn²⁺ rescue and Zn²⁺ locking of PsaA',
      'Metalloregulators: Fur, Zur, MntR, CopY'
    ],
    art:(cx,cy)=>metalIntroArt(cx,cy),artH:156
  });
}

/* Plate 2 · The Irving–Williams series & inverse cytoplasmic free-metal buffering (<55 words) */
function scM2(n){
  const A=n?axes(58,28,272,152,{xr:[1,6],yr:[-18,-4],xt:[[1,'Mn'],[2,'Fe'],[3,'Co'],[4,'Ni'],[5,'Cu'],[6,'Zn']],yt:[[-6,'µM'],[-12,'pM'],[-18,'aM']],xlab:'Irving–Williams divalent metal series',ylab:'buffered cytosolic pool'})
    :axes(106,30,468,160,{xr:[1,6],yr:[-18,-4],xt:[[1,'Mn²⁺'],[2,'Fe²⁺'],[3,'Co²⁺'],[4,'Ni²⁺'],[5,'Cu²⁺/Cu⁺'],[6,'Zn²⁺']],yt:[[-6,'10⁻⁶ M (µM)'],[-12,'10⁻¹² M (pM)'],[-18,'10⁻¹⁸ M (aM)']],ydx:78,xlab:'Irving–Williams series (rising ligand binding affinity →)',ylab:'buffered free pool'});
  const aff=x=>-17+[0,1.8,4.2,6.8,11.6,9.5][Math.round(x)-1];
  const pool=x=>[-5.5,-6.2,-10.5,-12.5,-17.8,-13.5][Math.round(x)-1];
  const pts=[1,2,3,4,5,6];
  let s=A.s;
  const poly=(fn,col,dash)=>{
    const d=pts.map((v,i)=>(i?'L':'M')+FX(A.px(v))+' '+FX(A.py(fn(v)))).join(' ');
    return `<path d="${d}" stroke="${col}" stroke-width="2.3" fill="none"${dash?` stroke-dasharray="${dash}"`:''}/>`
      +pts.map(v=>`<circle cx="${FX(A.px(v))}" cy="${FX(A.py(fn(v)))}" r="3.8" fill="${col}"/>`).join('');
  };
  s+=G('a-fade',.2,
    poly(pool,BLUE,'')
    +Tc(FX(A.px(1.3)),FX(A.py(-5.2)),'free cytosolic pool (M)',BLUE,11,'lab start','600')
    +poly(aff,'#6A5B47','5 3')
    +T(FX(A.px(1.6)),FX(A.py(-16.2)),'protein binding affinity (↑)','note start f11 halo')
  );
  const p=para(n?18:24,n?226:236,'Inverse rule: attomolar Cu⁺ and pM–fM Zn²⁺ prevent tight binders from displacing µM Mn²⁺ and Fe²⁺.',n?44:82,'note start f12',16,.6);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:s+p.s};
}

/* Plate 3 · The iron solubility crisis & Fenton hydroxyl radicals (<55 words) */
function scM3(n){
  let s='';
  const N=n?{
    an:{x:92,y:42,w:152,t:'Anaerobic Earth|soluble Fe²⁺',f:PAL.blue},
    ox:{x:268,y:42,w:166,t:'+ O₂ → Fe(OH)₃|free Fe³⁺ ≈ 10⁻¹⁸ M',f:PAL.gold}
  }:{
    an:{x:164,y:46,w:224,t:'Anaerobic early oceans',sub:'abundant soluble Fe²⁺',f:PAL.blue},
    ox:{x:476,y:46,w:236,t:'Great Oxidation Event (+ O₂)',sub:'rusts to Fe³⁺ ≈ 10⁻¹⁸ M at pH 7',f:PAL.gold}
  };
  s+=G('a-fade',0,flow(N,[['an','ox','O₂',{blue:1}]]));
  // Bottom: Fenton damage box
  if(!n){
    s+=G('a-fade',.4,
      box(36,104,568,104,PAL.cream,5)
      +Tc(320,128,'Fenton reaction:  Fe²⁺ + H₂O₂  →  Fe³⁺ + OH⁻ + •OH',RED,13,'mono mid','600')
      +T(186,158,'• Superoxide (O₂•⁻) strips Fe²⁺ from','note start f12')
      +T(198,176,'exposed [4Fe–4S] dehydratases','lab start f12')
      +Tc(406,158,'• •OH hydroxyl radical shatters',RED,11,'note start')
      +Tc(418,176,'DNA backbones & bases',RED,12,'lab start')
    );
    return {vb:wide(224),s};
  }
  s+=G('a-fade',.4,
    box(16,96,328,112,PAL.cream,5)
    +Tc(180,118,'Fenton chemistry',RED,12,'lab mid','600')
    +Tc(180,138,'Fe²⁺ + H₂O₂ → Fe³⁺ + OH⁻ + •OH',RED,11,'mono mid','600')
    +T(180,164,'O₂•⁻ leaches Fe²⁺ from [4Fe–4S] clusters','note mid f11')
    +Tc(180,184,'•OH radical cleaves nearby DNA strands',RED,11,'lab mid')
  );
  return {vb:slim(224),s};
}

/* Plate 4 · Extracellular host nutritional immunity (<55 words) */
function scM4(n){
  let s='';
  if(!n){
    s+=G('a-fade',0,
      `<rect x="28" y="22" width="584" height="190" rx="8" fill="${PAL.sand}" fill-opacity=".42"/>`
      +T(320,42,'Extracellular serum & mucosal metal blockade','cname mid f14')
      // 4 host weapons
      +box(48,60,246,56,PAL.gold,4)
      +T(171,82,'Transferrin & Lactoferrin','lab mid f13')
      +T(171,100,'hold free serum Fe³⁺ below 10⁻²⁴ M','note mid f11')
      +box(346,60,246,56,PAL.lilac,4)
      +T(469,82,'Liver Hepcidin (IL-6)','lab mid f13')
      +Tc(469,100,'hepcidin ⊣ macrophage ferroportin',RED,11,'note mid')
      +box(48,134,246,56,PAL.blue,4)
      +T(171,156,'Neutrophil Calprotectin','lab mid f13')
      +T(171,174,'S100A8/A9 chelates Mn²⁺ & Zn²⁺','note mid f11')
      +box(346,134,246,56,PAL.teal,4)
      +T(469,156,'Lipocalin-2 (NGAL)','lab mid f13')
      +Tc(469,174,'confiscates Fe³⁺–enterobactin',RED,11,'note mid')
    );
    return {vb:wide(226),s};
  }
  const boxes=[
    [26,'Transferrin & Lactoferrin','hold free Fe³⁺ < 10⁻²⁴ M (lactoferrin at low pH)',PAL.gold,0],
    [82,'Hepcidin (IL-6 hormone)','degrades ferroportin (⊣ serum Fe export)',PAL.lilac,1],
    [138,'Calprotectin (S100A8/A9)','neutrophil dimer starving Mn²⁺ & Zn²⁺',PAL.blue,0],
    [194,'Lipocalin-2 (NGAL)','sequesters bacterial Fe³⁺–enterobactin',PAL.teal,1]
  ];
  boxes.forEach((b,i)=>{
    s+=G('a-fade',(i*.15).toFixed(2),
      box(18,b[0],324,48,b[3],4)
      +T(180,b[0]+19,b[1],'lab mid f12')
      +(b[4]?Tc(180,b[0]+37,b[2],RED,11,'note mid'):T(180,b[0]+37,b[2],'note mid f11'))
    );
  });
  return {vb:slim(256),s};
}

/* Plate 5 · Macrophage phagosome: starve Fe/Mn out, pump toxic Cu/Zn in (<55 words) */
function scM5(n){
  let s='';
  if(!n){
    s+=G('a-fade',0,
      `<rect x="40" y="22" width="560" height="196" rx="22" fill="${PAL.sand}" fill-opacity=".45" stroke="${INK}" stroke-width="1.2"/>`
      +T(116,44,'macrophage cytosol','note mid f12')
      +`<ellipse cx="320" cy="122" rx="146" ry="70" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.8"/>`
      +T(320,72,'acidified phagolysosome','lab mid f12')
      +rodCell2(320,126,144,20,{fill:PAL.green})
      +T(320,130,'engulfed bacterium','mono mid f10')
    );
    s+=G('a-pop',.3,
      box(148,104,66,34,PAL.teal,5)+Tc(181,125,'NRAMP1','#3A2E22',11,'mono mid','600')
      +arw(144,121,116,121,{blue:1})
      +T(82,115,'Fe²⁺ & Mn²⁺','lab mid f11')+T(82,131,'pumped OUT','note mid f10')
    );
    s+=G('a-pop',.5,
      box(432,86,66,28,PAL.rose,5)+Tc(465,104,'ATP7A','#3A2E22',11,'mono mid','600')
      +arw(428,100,400,108,{red:1})
      +box(432,128,70,28,PAL.rose,5)+Tc(467,146,'SLC30A1','#3A2E22',10,'mono mid','600')
      +arw(428,142,400,134,{red:1})
      +Tc(550,114,'toxic Cu⁺',RED,12,'lab mid','600')
      +Tc(550,132,'& Zn²⁺ IN',RED,12,'lab mid','600')
    );
    return {vb:wide(232),s};
  }
  s+=G('a-fade',0,
    `<rect x="16" y="20" width="328" height="224" rx="16" fill="${PAL.sand}" fill-opacity=".45" stroke="${INK}" stroke-width="1.2"/>`
    +T(180,38,'Macrophage phagolysosome','cname mid f13')
    +`<ellipse cx="180" cy="130" rx="116" ry="54" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.6"/>`
    +rodCell2(180,130,108,17,{fill:PAL.green})
    +T(180,134,'bacterium','mono mid f10')
    +box(142,66,76,24,PAL.teal,4)+Tc(180,82,'NRAMP1','#3A2E22',10,'mono mid','600')
    +arw(180,64,180,46,{blue:1})+T(270,62,'Fe²⁺/Mn²⁺ OUT','lab mid f11')
    +box(114,172,132,24,PAL.rose,4)+Tc(180,188,'ATP7A & SLC30A1','#3A2E22',10,'mono mid','600')
    +arw(180,170,180,152,{red:1})+Tc(180,224,'pumps toxic Cu⁺ & Zn²⁺ IN',RED,11,'lab mid')
  );
  return {vb:slim(254),s};
}

/* Plate 6 · Bacterial metal piracy: Salmochelin + TonB vs Gram+ Isd haem relay (<55 words) */
function scM6(n){
  let s='';
  if(!n){
    // Left half: Gram-negative stealth salmochelin + OM FepA/IroN + TonB-ExbBD PMF
    s+=G('a-fade',0,
      T(164,24,'Gram-negative: stealth siderophore & TonB','cname mid f13')
      +tbox(102,54,116,'salmochelin',{fill:PAL.gold})+T(234,58,'(+2 Glc evades NGAL)','note mid f10')
      +membraneBand(32,296,86,14,{sides:['','periplasm'],sideX:38})
      +box(134,78,60,30,PAL.blue,4)+Tc(164,97,'IroN','#3A2E22',11,'mono mid','600')
      +membraneBand(32,296,156,16,{sides:['','cytoplasm'],sideX:38})
      +box(96,146,84,32,PAL.teal,4)+Tc(138,166,'TonB–ExbBD','#3A2E22',10,'mono mid','600')
      +box(204,146,68,32,PAL.lilac,4)+Tc(238,166,'ABC-ATP','#3A2E22',10,'mono mid','600')
      +arw(138,144,154,112,{blue:1})+T(106,132,'PMF pull','note end f10')
      +arw(176,112,226,144,{blue:1})
    );
    // Right half: Gram-positive thick PG Isd haem relay (S. aureus) & PsaBCA
    s+=G('a-fade',.4,
      T(482,24,'Gram-positive: S. aureus Isd haem relay','cname mid f13')
      +tbox(482,52,148,'host haemoglobin',{fill:PAL.rose})
      +`<rect x="348" y="76" width="268" height="62" rx="4" fill="${PAL.gold}" fill-opacity=".45"/>`
      +T(392,110,'thick PG','note mid f11')
      +box(450,80,64,22,PAL.sand,3)+Tc(482,95,'IsdB/H','#3A2E22',10,'mono mid','600')
      +box(450,112,64,22,PAL.sand,3)+Tc(482,127,'IsdA/C','#3A2E22',10,'mono mid','600')
      +membraneBand(348,616,156,16,{sides:['','cytoplasm'],sideX:354})
      +box(442,146,80,32,PAL.lilac,4)+Tc(482,166,'IsdEF ABC','#3A2E22',10,'mono mid','600')
      +arw(482,68,482,78)+arw(482,103,482,111)+arw(482,135,482,145,{blue:1})
      +T(482,202,'IsdG/I haem oxygenase frees Fe²⁺ inside','note mid f11')
    );
    return {vb:wide(218),s};
  }
  const N={
    gn:{x:180,y:36,w:320,t:'Gram−: salmochelin (+Glc evades NGAL)',sub:'OM IroN plug opened by PMF TonB–ExbBD',f:PAL.blue},
    gp:{x:180,y:116,w:320,t:'Gram+: S. aureus Isd NEAT relay',sub:'IsdB/H → IsdA → IsdC → IsdEF → IsdG/I',f:PAL.gold},
    ps:{x:180,y:196,w:320,t:'S. pneumoniae PsaBCA lipoprotein ABC',sub:'high-affinity Mn²⁺ capture below capsule',f:PAL.teal}
  };
  return {vb:slim(240),s:G('a-fade',0,flow(N,[['gn','gp','',{none:1}],['gp','ps','',{none:1}]]))};
}

/* Plate 7 · Manganese oxidative rescue & Zn²⁺ dead-end locking of PsaA (<55 words) */
function scM7(n){
  let s='';
  if(!n){
    s+=G('a-fade',0,
      box(34,22,572,46,PAL.sand,5)
      +T(320,42,'H₂O₂ defence: swap mononuclear Fe²⁺ enzymes to non-Fenton Mn²⁺ + run SodA (Mn-SOD)','lab mid f12')
      +T(320,59,'vital in catalase-negative Streptococcus pneumoniae (high endogenous SpxB H₂O₂)','note mid f11')
    );
    s+=G('a-fade',.3,
      membraneBand(34,292,158,16,{sides:['','cytoplasm'],sideX:40})
      +box(130,146,68,36,PAL.teal,4)+Tc(164,168,'PsaBC','#3A2E22',11,'mono mid','600')
      +blob(164,114,34,18,PAL.blue)+Tc(164,118,'PsaA','#3A2E22',11,'mono mid','600')
      +`<circle cx="164" cy="84" r="8" fill="${PAL.green}" stroke="${INK}" stroke-width="1"/>`+Tc(164,88,'Mn',INK,9,'mono mid','600')
      +arw(164,184,164,204,{blue:1})
      +T(164,220,'reversible Mn²⁺ release → survival','lab mid f11')
    );
    s+=G('a-fade',.5,
      membraneBand(348,606,158,16,{sides:['','cytoplasm'],sideX:354})
      +box(444,146,68,36,PAL.grey,4)+Tc(478,168,'PsaBC','#3A2E22',11,'mono mid','600')
      +blob(478,114,34,18,PAL.rose)+Tc(478,118,'PsaA','#3A2E22',11,'mono mid','600')
      +`<circle cx="478" cy="84" r="8" fill="${RED}" stroke="${INK}" stroke-width="1"/>`+Tc(478,88,'Zn','#F3EDE0',9,'mono mid','600')
      +inh(478,133,478,144)
      +Tc(478,220,'host Zn²⁺ locks PsaA shut → Mn²⁺ starvation!',RED,11,'lab mid')
    );
    return {vb:wide(238),s};
  }
  s+=G('a-fade',0,
    box(16,20,328,46,PAL.sand,4)
    +T(180,39,'Mn²⁺ replaces Fenton-prone Fe²⁺ + powers SodA','lab mid f11')
    +T(180,56,'essential in catalase-negative S. pneumoniae','note mid f10')
  );
  s+=G('a-fade',.3,
    membraneBand(18,342,148,16,{sides:['','cytoplasm'],sideX:22})
    +box(62,138,60,34,PAL.teal,4)+Tc(92,159,'PsaBC','#3A2E22',10,'mono mid','600')
    +blob(92,108,34,16,PAL.blue)+Tc(92,112,'PsaA+Mn','#3A2E22',10,'mono mid','600')
    +arw(92,174,92,194,{blue:1})+T(92,212,'Mn²⁺ imported','lab mid f11')
    +box(238,138,60,34,PAL.grey,4)+Tc(268,159,'PsaBC','#3A2E22',10,'mono mid','600')
    +blob(268,108,34,16,PAL.rose)+Tc(268,112,'PsaA+Zn','#3A2E22',10,'mono mid','600')
    +inh(268,125,268,136)+Tc(268,212,'Zn²⁺ locks PsaA!',RED,11,'lab mid')
  );
  return {vb:slim(228),s};
}

/* Plate 8 · Metalloregulators: Fur/Zur/MntR co-repression vs CueR/CopY efflux activation (<55 words) */
function scM8(n){
  let s='';
  if(!n){
    s+=G('a-fade',0,
      T(36,32,'1 · Uptake co-repressors (Fur–Fe²⁺, Zur–Zn²⁺, MntR–Mn²⁺)','cname start f13')
      +dsDNA(44,580,72,DNA,8,{ends:true})
      +prot(214,76,44,16,PAL.lilac,'Fur · Fe²⁺')
      +inh(214,54,312,54)
      +T(432,58,'uptake & siderophore genes OFF','lab mid f12')
      +T(320,114,'(starved apo-Fur leaves DNA → uptake ON + RyhB iron-sparing)','note mid f11')
    );
    s+=G('a-fade',.4,
      T(36,148,'2 · Efflux switches (CueR / CopY–Cu⁺, ZntR / SczA–Zn²⁺)','cname start f13')
      +dsDNA(44,580,206,DNA,8,{ends:true})
      +bend(292,206,18,20)
      +prot(176,172,44,15,PAL.gold,'CopY · Cu⁺')
      +arw(176,198,176,188,{blue:1})
      +T(446,174,'CopA ATPase & CzcD efflux ON','lab mid f12')
      +wave(330,564,190)
      +T(320,246,'(CopY releases DNA on Cu⁺ binding; CueR twists DNA to activate RNAP)','note mid f11')
    );
    return {vb:wide(264),s};
  }
  s+=G('a-fade',0,
    T(18,28,'1 · Uptake co-repressors (Fur, Zur, MntR)','cname start f12')
    +dsDNA(28,332,62,DNA,7,{ends:true})
    +prot(124,65,38,14,PAL.lilac,'Fur·Fe²⁺')
    +Tc(246,52,'⊣ uptake OFF',RED,11,'lab mid')
    +T(180,104,'starved apo-Fur leaves DNA → uptake ON','note mid f10')
  );
  s+=G('a-fade',.4,
    T(18,136,'2 · Efflux induction (CopY / CueR, CzcD)','cname start f12')
    +dsDNA(28,332,190,DNA,7,{ends:true})
    +bend(184,190,15,16)+wave(212,324,175)
    +prot(104,158,38,13,PAL.gold,'CopY·Cu⁺')
    +T(264,158,'CopA / CzcD ON','lab mid f11')
    +T(180,228,'femtomolar–attomolar excess triggers efflux','note mid f10')
  );
  return {vb:slim(244),s};
}

/* Plate 9 · Interactive chips explorer comparing Fe, Mn, Zn and Cu */
const METS=[
  {k:'Iron (Fe²⁺ / Fe³⁺)',sub:'Redox workhorse & Fenton hazard',
   art:(cx,cy)=>`<circle cx="${cx-44}" cy="${cy}" r="18" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.3"/>`+Tc(cx-44,cy+4,'Fe²⁺',INK,11,'mono mid','600')
     +arw(cx-18,cy,cx+16,cy,{red:1})+Tc(cx+62,cy+4,'•OH + Fe³⁺',RED,12,'mono mid','600'),
   rows:[
     ['Cytosol pool','≈10⁻⁶–10⁻⁵ M labile Fe²⁺ (stored safely inside ferritin / bacterioferritin / Dps)'],
     ['Core roles','[2Fe–2S] & [4Fe–4S] clusters, cytochromes, catalases, Class Ia RNR, TCA dehydratases'],
     ['Toxicity','Fenton reaction with H₂O₂ generates DNA-damaging hydroxyl radicals (•OH)'],
     ['Host weapon','Transferrin, lactoferrin, hepcidin (⊣ ferroportin), lipocalin-2 (NGAL) and phagosomal NRAMP1'],
     ['Bug sensors','Fur co-repressor + RyhB iron-sparing sRNA; siderophores, TonB and Isd haem relays']
   ],
   note:'Borrelia burgdorferi (Lyme spirochaete) eliminated iron cofactors completely in favour of manganese!'},
  {k:'Manganese (Mn²⁺)',sub:'Non-Fenton antioxidant cofactor',
   art:(cx,cy)=>`<circle cx="${cx-40}" cy="${cy}" r="18" fill="${PAL.green}" stroke="${INK}" stroke-width="1.3"/>`+Tc(cx-40,cy+4,'Mn²⁺',INK,11,'mono mid','600')
     +arw(cx-14,cy,cx+18,cy,{blue:1})+tbox(cx+66,cy,76,'SodA ON',{fill:PAL.teal}),
   rows:[
     ['Cytosol pool','≈10⁻⁶–10⁻⁴ M free Mn²⁺ (weakest binder on the Irving–Williams ladder)'],
     ['Core roles','Mn-superoxide dismutase (SodA), Class Ib RNR (NrdEF) and backup for mononuclear Fe²⁺ enzymes'],
     ['Toxicity','Over-accumulation can mismetallate Mg²⁺/Fe²⁺ sites (buffered by MntP / MntE exporters)'],
     ['Host weapon','Neutrophil calprotectin (S100A8/A9), phagosomal NRAMP1 pump and extracellular Zn²⁺ locking PsaA'],
     ['Bug sensors','MntR / PsaR co-repressors controlling MntH (NRAMP) and PsaBCA ABC importers']
   ],
   note:'Because Mn²⁺ sits lowest on the Irving–Williams ladder, cells must keep free Zn²⁺ and Cu⁺ tiny to metallate Mn enzymes.'},
  {k:'Zinc (Zn²⁺)',sub:'Redox-inert picomolar Lewis acid',
   art:(cx,cy)=>`<circle cx="${cx-44}" cy="${cy}" r="18" fill="${PAL.blue}" stroke="${INK}" stroke-width="1.3"/>`+Tc(cx-44,cy+4,'Zn²⁺',INK,11,'mono mid','600')
     +inh(cx-18,cy,cx+18,cy)+tbox(cx+66,cy,78,'PsaA shut',{fill:PAL.rose}),
   rows:[
     ['Cytosol pool','≈10⁻¹²–10⁻¹⁵ M buffered free Zn²⁺ (despite ≈0.2 mM total bound zinc in the cell)'],
     ['Core roles','RNA polymerase, ribosomal proteins, zinc fingers, β-lactamases (NDM-1) and carbonic anhydrase'],
     ['Toxicity','High Irving–Williams affinity locks Mn²⁺ importers (PsaA) and displaces Fe²⁺/Mn²⁺ inside enzymes'],
     ['Host weapon','Starved outside by calprotectin; pumped INTO macrophage phagosomes via SLC30A1 (ZnT1)'],
     ['Bug sensors','Zur uptake co-repressor (ZnuABC/AdcABC) paired with ZntR/SczA efflux regulators (ZntA/CzcD)']
   ],
   note:'Calprotectin chelates Zn²⁺ so tightly in abscesses that metallo-β-lactamases such as NDM-1 risk losing catalytic zinc.'},
  {k:'Copper (Cu⁺ / Cu²⁺)',sub:'Attomolar-buffered top binder',
   art:(cx,cy)=>`<circle cx="${cx-44}" cy="${cy}" r="18" fill="${PAL.rose}" stroke="${INK}" stroke-width="1.3"/>`+Tc(cx-44,cy+4,'Cu⁺',INK,11,'mono mid','600')
     +arw(cx-18,cy,cx+18,cy,{blue:1})+tbox(cx+68,cy,82,'CopA out',{fill:PAL.gold}),
   rows:[
     ['Cytosol pool','<10⁻¹⁸ M (attomolar — effectively zero free Cu⁺ atoms inside the cytoplasm!)'],
     ['Core roles','Periplasmic/membrane respiratory cytochrome oxidases, CueO multicopper oxidase, Cu,Zn-SOD (SodC)'],
     ['Toxicity','Strips iron atoms directly out of solvent-exposed [4Fe–4S] clusters even without oxygen'],
     ['Host weapon','IFN-γ traffics ATP7A to the macrophage phagolysosome to bombard bacteria with Cu⁺'],
     ['Bug sensors','CueR / CopY sensors inducing CopA P-type ATPase, CupA chaperones and CusCBA efflux']
   ],
   note:'Bacteria locate copper enzymes in the periplasm or outer membrane leaflet so Cu⁺ need never linger in the cytosol.'}
];
let metSel=0;
function scM9(n){
  const c=METS[metSel];
  return expPlate(n,{h:c.k,sub:c.sub,art:c.art,artH:66,rows:c.rows,_note:c.note});
}

const S=[
  {p:1,title:'Indispensable cofactors, lethal toxins',draw:scM1,text:"Roughly 30–40% of all enzymes require metal cofactors to position substrates or shuttle electrons. Yet transition metals obey strict coordination chemistry and radical kinetics: the wrong metal in an active site paralyses metabolism, and free redox-active ions destroy DNA and iron–sulfur clusters."},
  {p:1,title:'The Irving–Williams affinity ladder',draw:scM2,text:"Divalent metal binding to protein ligands rises up the Irving–Williams series: Mn²⁺ < Fe²⁺ < Co²⁺ < Ni²⁺ < Cu²⁺ > Zn²⁺. To stop tight-binding copper and zinc from mismetallating every enzyme, cells hold free cytosolic Cu⁺ at attomolar levels and Zn²⁺ at picomolar–femtomolar levels while keeping Mn²⁺ and Fe²⁺ micromolar."},
  {p:1,title:'Ocean rust and the Fenton trap',draw:scM3,text:"Early anaerobic life evolved around abundant soluble Fe²⁺. Once cyanobacterial oxygen rusted the oceans, free Fe³⁺ fell to ~10⁻¹⁸ M at pH 7 while intracellular Fe²⁺ became a hazard: superoxide leaches Fe²⁺ from exposed [4Fe–4S] dehydratases, and Fe²⁺ reacts with H₂O₂ via Fenton chemistry to release DNA-cleaving hydroxyl radicals (•OH)."},
  {p:2,title:'Extracellular nutritional immunity',draw:scM4,text:"Vertebrates weaponise metal scarcity. Transferrin and acid-stable mucosal lactoferrin push free Fe³⁺ below 10⁻²⁴ M; IL-6-induced hepcidin degrades macrophage ferroportin to clear iron from plasma; lipocalin-2 confiscates enterobactin; and neutrophil calprotectin (S100A8/A9) starves abscesses of both Mn²⁺ and Zn²⁺."},
  {p:2,title:'The phagosome: starve and poison',draw:scM5,text:"Inside an activated macrophage phagolysosome, nutritional immunity works in both directions at once. The proton-coupled transporter NRAMP1 pumps essential Fe²⁺ and Mn²⁺ out of the lumen into the cytosol, while IFN-γ recruits ATP7A and SLC30A1 to pump toxic Cu⁺ and Zn²⁺ in to attack bacterial [4Fe–4S] clusters."},
  {p:3,title:'Bacterial piracy: salmochelin, TonB and Isd',draw:scM6,text:"Pathogens fight back with high-affinity piracy. Salmonella C-glucosylates enterobactin into stealth salmochelin (IroB) so lipocalin-2 cannot bind it, then powers outer-membrane uptake via the inner-membrane PMF transducer TonB–ExbBD; Gram-positive Staphylococcus aureus relays host haem across thick peptidoglycan via sortase-anchored Isd NEAT proteins."},
  {p:4,title:'Manganese rescue and Zn²⁺ locking of PsaA',draw:scM7,text:"Under H₂O₂ stress — continuous in catalase-negative Streptococcus pneumoniae — bacteria replace vulnerable mononuclear Fe²⁺ cofactors with non-Fenton Mn²⁺ and rely on Mn-dependent SodA. Host Zn²⁺ surges exploit this Achilles heel: tetrahedral Zn²⁺ binds the pneumococcal PsaA lipoprotein irreversibly, locking the importer shut and starving the cell of Mn²⁺."},
  {p:4,title:'Metalloregulators: uptake versus efflux',draw:scM8,text:"Cytosolic sensors set the inverse metal buffer transcriptionally. Fur (Fe²⁺), Zur (Zn²⁺) and MntR (Mn²⁺) act as holo-co-repressors that shut down importers once their cognate pool is full (aided by RyhB iron-sparing sRNA), whereas attomolar–femtomolar Cu⁺ or excess Zn²⁺ triggers CopY, CueR or SczA to switch on CopA and CzcD efflux pumps."},
  {p:4,title:'Four battleground metals compared',chips:'metal',draw:scM9,text:"Compare how iron, manganese, zinc and copper are buffered inside the bacterial cytoplasm, why each turns toxic in excess, and which host weapons and bacterial sensors govern the contest during infection."}
];
const CHIPS={metal:{list:METS.map(m=>m.k),get:()=>metSel,set:k=>metSel=k}};
