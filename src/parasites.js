/*META
{"title":"Eukaryotic Parasites","eyebrow":"Viruses, hosts and disease · an animated primer","h1":"Protozoa and helminths: multi-host life cycles, antigenic coats and relict plastids","parts":["Scale & plastids","Malaria & antimalarials","Trypanosomes & diversity","Antiparasitic immunity"],"foot":"Life-cycle stages, drug targets and immune effectors follow standard medical parasitology conventions for Plasmodium, Toxoplasma, Trypanosoma, Leishmania and Schistosoma.","description":"Protozoa versus helminths, definitive and intermediate hosts, apicomplexan moving-junction invasion and the four-membrane apicoplast, Plasmodium falciparum schizogony, chloroquine and Tu Youyou’s artemisinin, Trypanosoma brucei VSG coat switching, and Type-1 versus Type-2 antiparasitic immunity."}
META*/

function paraIntroArt(cx,cy){
  let s='';
  // Left: Apicomplexan merozoite with apical rhoptries + 4-membrane apicoplast
  s+=`<path d="M${cx-52} ${cy-42} C${cx-24} ${cy-28} ${cx-22} ${cy+24} ${cx-52} ${cy+36} C${cx-82} ${cy+24} ${cx-80} ${cy-28} ${cx-52} ${cy-42} Z" fill="${PAL.sand}" stroke="${INK}" stroke-width="1.5"/>`;
  s+=`<ellipse cx="${cx-57}" cy="${cy-18}" rx="5" ry="11" fill="${PAL.teal}" stroke="${INK}" stroke-width=".9" transform="rotate(-12 ${cx-57} ${cy-18})"/>`;
  s+=`<ellipse cx="${cx-47}" cy="${cy-18}" rx="5" ry="11" fill="${PAL.teal}" stroke="${INK}" stroke-width=".9" transform="rotate(12 ${cx-47} ${cy-18})"/>`;
  s+=`<circle cx="${cx-52}" cy="${cy+4}" r="9" fill="${PAL.green}" stroke="${INK}" stroke-width="1"/><circle cx="${cx-52}" cy="${cy+4}" r="6" fill="none" stroke="${INK}" stroke-width=".7"/>`;
  s+=`<circle cx="${cx-52}" cy="${cy+22}" r="6.5" fill="${PAL.blue}" stroke="${INK}" stroke-width=".9"/>`;
  // Right: Flagellated Trypanosoma with undulating membrane
  s+=`<path d="M${cx+16} ${cy+28} C${cx+30} ${cy+6} ${cx+36} ${cy-14} ${cx+62} ${cy-30} C${cx+70} ${cy-14} ${cx+52} ${cy+12} ${cx+26} ${cy+34} Z" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.4"/>`;
  s+=`<path d="M${cx+20} ${cy+26} Q${cx+18} ${cy+4} ${cx+42} ${cy-4} Q${cx+64} ${cy-12} ${cx+76} ${cy-42}" stroke="${INK}" stroke-width="1.5" fill="none"/>`;
  s+=`<circle cx="${cx+42}" cy="${cy+2}" r="5.5" fill="${PAL.lilac}" stroke="${INK}" stroke-width=".9"/>`;
  s+=T(cx-52,cy+52,'apicomplexan','note mid f11')+T(cx+46,cy+52,'trypanosome','note mid f11');
  return s;
}

/* Plate 1 · Intro */
function scP1(n){
  return introPlate(n,{
    q:'How do single-celled protozoa and metre-long worms persist for months or years inside immune hosts?',
    belief:'Eukaryotic parasites split into two biological worlds: unicellular protozoa that multiply exponentially inside a single host, and multicellular helminths whose pathology scales with worm burden. Across both, multi-host cycles, stealth vacuoles, relict algal plastids and shifting surface coats outmanoeuvre adaptive immunity.',
    items:[
      'Protozoa multiply; helminth load scales',
      'Definitive versus intermediate hosts',
      'Apical invasion and 4-membrane apicoplast',
      'Plasmodium cycle and artemisinin action',
      'Trypanosoma brucei VSG coat switching',
      'Major human protozoan and worm threats',
      'Th1 macrophage versus Th2 weep-and-sweep'
    ],
    art:(cx,cy)=>paraIntroArt(cx,cy),artH:160
  });
}

/* Plate 2 · Scale & life-cycle logic: protozoa vs helminths; definitive vs intermediate hosts (<55 words) */
function scP2(n){
  let s='';
  const protoPanel=(cx,cy,w)=>`<rect x="${cx-w/2}" y="${cy-48}" width="${w}" height="98" rx="6" fill="${PAL.blue}" fill-opacity=".28"/>`
    +T(cx,cy-28,'Protozoa (2–50 µm, unicellular)','lab mid f12')
    +`<circle cx="${cx-54}" cy="${cy+4}" r="11" fill="${PAL.sand}" stroke="${INK}" stroke-width="1.3"/>`
    +arw(cx-34,cy+4,cx-4,cy+4,{blue:1})
    +[[-2,-10],[18,-12],[8,6],[28,4],[46,-8],[44,10],[62,0]].map(p=>`<circle cx="${cx+p[0]}" cy="${cy+p[1]+4}" r="6.5" fill="${PAL.gold}" stroke="${INK}" stroke-width="1"/>`).join('')
    +T(cx,cy+38,'multiply inside one host: 1 cell → millions','note mid f11');

  const helmPanel=(cx,cy,w)=>`<rect x="${cx-w/2}" y="${cy-48}" width="${w}" height="98" rx="6" fill="${PAL.green}" fill-opacity=".28"/>`
    +T(cx,cy-28,'Helminths (mm–m, multicellular)','lab mid f12')
    +`<path d="M${cx-74} ${cy+6} C${cx-48} ${cy-16} ${cx-14} ${cy+26} ${cx+18} ${cy+2} C${cx+44} ${cy-16} ${cx+64} ${cy+16} ${cx+78} ${cy+2}" stroke="${INK}" stroke-width="9" stroke-linecap="round" fill="none"/>`
    +`<path d="M${cx-74} ${cy+6} C${cx-48} ${cy-16} ${cx-14} ${cy+26} ${cx+18} ${cy+2} C${cx+44} ${cy-16} ${cx+64} ${cy+16} ${cx+78} ${cy+2}" stroke="${PAL.lilac}" stroke-width="6.4" stroke-linecap="round" fill="none"/>`
    +T(cx,cy+38,'adults shed eggs; disease scales with worm burden','note mid f11');

  if(!n){
    s+=G('a-fade',0,protoPanel(166,68,276)+helmPanel(474,68,276));
    s+=G('a-fade',.4,
      box(30,136,262,56,PAL.sand,5)
      +T(161,158,'Definitive host','cname mid f14')+T(161,178,'sexual reproduction & gamete fusion','note mid f11')
      +arw(298,164,342,164,{both:1})
      +box(348,136,262,56,PAL.cream,5)
      +T(479,158,'Intermediate host','cname mid f14')+T(479,178,'obligatory asexual expansion','note mid f11')
      +T(320,214,'Malaria twist: Anopheles is the definitive host; humans are the intermediate host','note mid f11')
    );
    return {vb:wide(230),s};
  }
  s+=G('a-fade',0,protoPanel(180,62,324)+helmPanel(180,172,324));
  s+=G('a-fade',.4,
    box(18,234,324,48,PAL.sand,5)
    +T(180,254,'Definitive host = sexual fusion','lab mid f12')+T(180,271,'(e.g. Anopheles mosquito in malaria)','note mid f11')
    +box(18,292,324,48,PAL.cream,5)
    +T(180,312,'Intermediate host = asexual growth','lab mid f12')+T(180,329,'(e.g. human liver & red cells in malaria)','note mid f11')
  );
  return {vb:slim(354),s};
}

function expPlate(n,spec){
  const ex=explorer(n,spec,{y:24});
  if(!spec._note)return ex;
  const h0=+ex.vb.split(' ')[3];
  const p=para(n?16:24,h0+2,spec._note,n?42:78,'note start f13',17,.6);
  return {vb:n?slim(p.y+10):wide(p.y+12),s:ex.s+p.s};
}

/* Plate 3 · Apicomplexan active invasion & the 4-membrane apicoplast (<55 words) */
function scP3(n){
  let s='';
  if(!n){
    s+=G('a-fade',0,
      `<rect x="348" y="32" width="256" height="174" rx="10" fill="${PAL.sand}" fill-opacity=".45"/>`
      +T(512,52,'host cell cytosol','note mid f12')
      +`<path d="M348 32 V72 C416 72 444 90 444 120 C444 150 416 168 348 168 V206" stroke="#B89A5E" stroke-width="5" fill="none"/>`
      +T(526,116,'non-fusogenic','lab mid f12')+T(526,132,'parasitophorous','lab mid f12')+T(526,148,'vacuole','lab mid f12')
    );
    s+=G('a-fade',.2,
      `<path d="M418 120 C370 76 210 74 146 120 C210 166 370 164 418 120 Z" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.6"/>`
      +`<circle cx="348" cy="83" r="5" fill="${BLUE}"/><circle cx="348" cy="157" r="5" fill="${BLUE}"/>`
      +T(348,24,'RON–AMA1 moving junction','lab mid f12')
      +`<ellipse cx="368" cy="110" rx="22" ry="6" fill="${PAL.teal}" stroke="${INK}" stroke-width="1"/>`
      +`<ellipse cx="368" cy="130" rx="22" ry="6" fill="${PAL.teal}" stroke="${INK}" stroke-width="1"/>`
      +[394,402,396].map((x,i)=>`<circle cx="${x}" cy="${113+i*7}" r="2.8" fill="${PAL.gold}" stroke="${INK}" stroke-width=".7"/>`).join('')
      +T(448,194,'rhoptries & micronemes','note mid f11')
      +`<ellipse cx="198" cy="120" rx="22" ry="16" fill="${PAL.blue}" fill-opacity=".65" stroke="${INK}" stroke-width="1.1"/>`
      +T(198,124,'nucleus','mono mid f10')
      +[26,21,16,11].map((r,i)=>`<circle cx="278" cy="120" r="${r}" fill="${i===3?PAL.green:'none'}" stroke="${INK}" stroke-width="${i===0?1.3:.9}"/>`).join('')
      +T(246,60,'4-membrane apicoplast','lab mid f12')
      +T(264,172,'70S & MEP isoprenoids','note start f11')
    );
    s+=G('a-fade',.5,
      Tc(28,194,'doxycycline / clindamycin',RED,11,'note start')
      +Tc(28,210,'(delayed-death phenotype)',RED,10,'note start')
      +inh(182,192,256,144)
    );
    return {vb:wide(228),s};
  }
  s+=G('a-fade',0,
    `<rect x="190" y="34" width="152" height="148" rx="8" fill="${PAL.sand}" fill-opacity=".45"/>`
    +`<path d="M190 34 V64 C248 64 268 84 268 108 C268 132 248 152 190 152 V182" stroke="#B89A5E" stroke-width="4.5" fill="none"/>`
    +T(306,96,'host','note mid f11')+T(306,112,'vacuole','note mid f11')
    +`<path d="M250 108 C212 72 82 72 34 108 C82 144 212 144 250 108 Z" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.5"/>`
    +`<circle cx="190" cy="76" r="4.5" fill="${BLUE}"/><circle cx="190" cy="140" r="4.5" fill="${BLUE}"/>`
    +T(186,22,'moving junction','lab mid f12')
    +`<ellipse cx="210" cy="100" rx="16" ry="5" fill="${PAL.teal}" stroke="${INK}" stroke-width=".9"/>`
    +`<ellipse cx="210" cy="116" rx="16" ry="5" fill="${PAL.teal}" stroke="${INK}" stroke-width=".9"/>`
    +`<ellipse cx="78" cy="108" rx="17" ry="13" fill="${PAL.blue}" fill-opacity=".65" stroke="${INK}" stroke-width="1"/>`
    +T(78,112,'nuc','mono mid f10')
    +[22,17,12,8].map((r,i)=>`<circle cx="144" cy="108" r="${r}" fill="${i===3?PAL.green:'none'}" stroke="${INK}" stroke-width="1"/>`).join('')
    +T(144,168,'4-membrane apicoplast (70S + MEP)','lab mid f11')
    +inh(144,198,144,176)
    +Tc(180,214,'doxycycline / clindamycin ⊣ 70S (delayed death)',RED,11,'note mid')
  );
  return {vb:slim(232),s};
}

/* Plate 4 · Plasmodium falciparum cycle (<55 words) */
function scP4(n){
  let s='';
  if(!n){
    const N={
      mos:{x:106,y:58,w:152,t:'Anopheles bite|sporozoites',f:PAL.sand},
      liv:{x:106,y:154,w:168,t:'hepatocyte schizont',sub:'P. vivax: hypnozoite',f:PAL.gold}
    };
    s+=G('a-fade',0,flow(N,[['mos','liv','']])
      +arw(194,154,284,124,{blue:1})+T(236,120,'merozoites','note mid f11 halo')
    );
    s+=G('a-fade',.3,
      cycle(440,130,84,[
        {t:'RBC ring',w:96,f:PAL.blue},
        {t:'trophozoite|+ PfEMP1',w:112,f:PAL.lilac},
        {t:'schizont|(16–32)',w:104,f:PAL.rose},
        {t:'merozoite|lysis (48 h)',w:116,f:PAL.teal}
      ],{a0:-90})
      +T(440,134,'48 h RBC','lab mid f12')+T(440,149,'cycle','note mid f11')
    );
    s+=G('a-fade',.6,
      arw(356,162,222,224)+box(28,208,188,32,PAL.green,4)+Tc(122,228,'gametocytes → mosquito','#3A2E22',11,'mono mid','600')
      +T(440,248,'PfEMP1 knobs glue infected RBCs to brain & placental endothelium','note mid f11')
    );
    return {vb:wide(264),s};
  }
  s+=G('a-fade',0,
    tbox(94,34,148,'Anopheles bite',{fill:PAL.sand})
    +arw(172,34,194,34)
    +tbox(272,34,148,'liver schizont',{fill:PAL.gold})
    +T(272,60,'(P. vivax: hypnozoite)','note mid f10')
    +arw(180,54,180,82,{blue:1})
  );
  s+=G('a-fade',.3,
    cycle(180,178,74,[
      {t:'RBC ring',w:92,f:PAL.blue},
      {t:'trophozoite|PfEMP1',w:104,f:PAL.lilac},
      {t:'schizont',w:88,f:PAL.rose},
      {t:'48 h lysis',w:96,f:PAL.teal}
    ],{a0:-90})
    +T(180,182,'48 h','mono mid f11')
  );
  s+=G('a-fade',.6,
    arw(180,270,180,294)
    +tbox(180,312,216,'gametocytes → Anopheles',{fill:PAL.green})
  );
  return {vb:slim(338),s};
}

/* Plate 5 · Haem detoxification, chloroquine and Tu Youyou’s artemisinin (<55 words) */
function scP5(n){
  let s='';
  if(!n){
    s+=G('a-fade',0,
      `<rect x="36" y="24" width="568" height="190" rx="12" fill="${PAL.sand}" fill-opacity=".45"/>`
      +T(320,44,'Plasmodium acidic digestive vacuole (pH ≈ 5.2)','cname mid f14')
    );
    const N={
      hb:{x:114,y:122,w:140,t:'host haemoglobin',f:PAL.rose},
      hm:{x:308,y:122,w:140,t:'toxic free haem',sub:'reactive Fe²⁺ / Fe³⁺',f:PAL.gold},
      hz:{x:516,y:122,w:148,t:'inert haemozoin',sub:'malaria pigment',f:PAL.grey}
    };
    s+=G('a-fade',.2,flow(N,[['hb','hm','proteases',{side:-1}],['hm','hz','',{blue:1}]]));
    s+=G('a-fade',.5,
      Tc(412,68,'chloroquine ⊣ haemozoin (PfCRT efflux)',RED,11,'note mid')
      +inh(412,76,412,114)
      +arw(308,148,308,176,{red:1})
      +Tc(308,196,'Tu Youyou’s artemisinin + haem-Fe²⁺ → protein-damaging radicals',RED,11,'note mid')
    );
    return {vb:wide(228),s};
  }
  const N={
    hb:{x:180,y:42,w:188,t:'host haemoglobin',f:PAL.rose},
    hm:{x:180,y:116,w:188,t:'toxic free haem (Fe²⁺)',f:PAL.gold},
    hz:{x:180,y:212,w:188,t:'inert haemozoin crystal',f:PAL.grey}
  };
  s+=G('a-fade',0,flow(N,[['hb','hm','vacuole proteases'],['hm','hz','',{blue:1}]]));
  s+=G('a-fade',.4,
    Tc(22,160,'chloroquine',RED,11,'note start')
    +Tc(22,174,'(PfCRT efflux)',RED,10,'note start')
    +inh(108,164,170,164)
    +arw(180,230,180,256,{red:1})
    +Tc(180,272,'artemisinin cleaved by haem-Fe²⁺ → radicals',RED,11,'note mid')
    +T(180,290,'(Kelch13 mutations slow ring endocytosis)','note mid f10')
  );
  return {vb:slim(306),s};
}

/* Plate 6 · Trypanosoma brucei VSG sawtooth parasitaemia & gene-conversion archive (<55 words) */
function scP6(n){
  const A=n?axes(58,26,274,118,{xr:[0,8],yr:[3,8],xt:[0,2,4,6,8],yt:[[4,'10⁴'],[6,'10⁶'],[8,'10⁸']],xlab:'time in bloodstream (weeks)',ylab:'parasitaemia (cells/mL)'})
    :axes(74,28,516,124,{xr:[0,8],yr:[3,8],xt:[0,2,4,6,8],yt:[[4,'10⁴'],[6,'10⁶'],[8,'10⁸']],xlab:'time in bloodstream (weeks)',ylab:'parasitaemia (cells/mL)'});
  const waveFn=(pk)=>x=>3.4+4.2*Math.exp(-Math.pow((x-pk)/0.58,2));
  let s=A.s;
  const cols=[BLUE,'#4F7A3F','#7D4A98','#6A5B47'], pks=[1.2,3.1,5.0,6.9], lbs=['VSG-A','VSG-B','VSG-C','VSG-D'];
  pks.forEach((pk,i)=>{
    s+=G('a-fade',(.2+i*.15).toFixed(2),
      curve(A,waveFn(pk),{col:cols[i],from:Math.max(0,pk-1.15),to:Math.min(8,pk+1.15),w:2.1})
      +Tc(FX(A.px(pk)),FX(A.py(7.85)),lbs[i],cols[i],10,'mono mid','600')
    );
  });
  const y0=n?196:204;
  if(!n){
    s+=G('a-fade',.7,
      T(44,y0,'Silent archive (>1,000 VSGs)','lab start f12')
      +[0,1,2,3].map(i=>box(246+i*46,y0-13,38,20,CAT[i],3)+Tc(265+i*46,y0+1,'v'+(i+1),'#3A2E22',10,'mono mid','600')).join('')
      +arw(292,y0+10,446,y0+34,{blue:1})+T(432,y0+14,'gene conversion','note start f11')
      +T(44,y0+50,'1 active subtelomeric BES (of ≈15)','lab start f12')
      +ln(268,y0+46,568,y0+46,INK,2)+bend(278,y0+46,12,14)
      +box(436,y0+34,92,24,PAL.green,4)+Tc(482,y0+50,'active VSG','#3A2E22',11,'mono mid','600')
      +T(574,y0+50,'tel','mono start f10')
    );
    return {vb:wide(y0+74),s};
  }
  s+=G('a-fade',.7,
    T(18,y0,'Archive (>1,000 silent VSGs)','lab start f11')
    +[0,1,2].map(i=>box(212+i*42,y0-12,36,18,CAT[i],3)+Tc(230+i*42,y0+1,'v'+(i+1),'#3A2E22',10,'mono mid','600')).join('')
    +arw(254,y0+9,254,y0+34,{blue:1})+T(244,y0+26,'gene conversion','note end f10')
    +T(18,y0+50,'1 active BES','lab start f11')
    +ln(114,y0+46,322,y0+46,INK,1.8)+bend(122,y0+46,10,12)
    +box(214,y0+35,84,22,PAL.green,4)+Tc(256,y0+50,'active VSG','#3A2E22',10,'mono mid','600')
  );
  return {vb:slim(y0+72),s};
}

/* Plate 7 · Interactive chips explorer across 5 major eukaryotic parasites */
const PARAS=[
  {k:'Plasmodium falciparum',sub:'Apicomplexan malaria protozoan',
   art:(cx,cy)=>`<circle cx="${cx-44}" cy="${cy}" r="24" fill="${PAL.rose}" fill-opacity=".55" stroke="${INK}" stroke-width="1.3"/>`
     +`<circle cx="${cx-44}" cy="${cy+3}" r="10" fill="none" stroke="${BLUE}" stroke-width="2.2"/><circle cx="${cx-40}" cy="${cy-5}" r="3" fill="${BLUE}"/>`
     +arw(cx-12,cy,cx+16,cy,{blue:1})
     +`<circle cx="${cx+48}" cy="${cy}" r="24" fill="${PAL.rose}" fill-opacity=".55" stroke="${INK}" stroke-width="1.3"/>`
     +[[-8,-7],[6,-8],[-9,6],[5,7],[0,0]].map(p=>`<circle cx="${cx+48+p[0]}" cy="${cy+p[1]}" r="4" fill="${PAL.gold}" stroke="${INK}" stroke-width=".8"/>`).join(''),
   rows:[
     ['Group & host','Apicomplexan protozoan; definitive host Anopheles, intermediate host human'],
     ['Vector/route','Female Anopheles mosquito bite injecting sporozoites'],
     ['Host niche','Hepatocyte schizont, then 48 h intraerythrocytic ring–trophozoite–schizont cycle'],
     ['Evasion','≈60 var genes switching PfEMP1 microvascular adhesins; intracellular RBC shelter'],
     ['Treatment','Artemisinin-based combination therapy (ACT); parenteral artesunate for severe malaria']
   ],
   note:'P. vivax and P. ovale add dormant liver hypnozoites requiring primaquine or tafenoquine (after G6PD testing) for radical cure.'},
  {k:'Trypanosoma brucei',sub:'Bloodstream VSG kinetoplastid',
   art:(cx,cy)=>`<path d="M${cx-54} ${cy+12} C${cx-22} ${cy-18} ${cx+18} ${cy+18} ${cx+52} ${cy-10} C${cx+34} ${cy+22} ${cx-12} ${cy-4} ${cx-46} ${cy+20} Z" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.4"/>`
     +`<path d="M${cx-50} ${cy+14} Q${cx-14} ${cy-22} ${cx+68} ${cy-20}" stroke="${INK}" stroke-width="1.5" fill="none"/>`
     +T(cx,cy+30,'≈10⁷ identical VSG dimers coat the surface','note mid f10'),
   rows:[
     ['Group & host','Kinetoplastid flagellate (T. b. gambiense & T. b. rhodesiense) in mammals'],
     ['Vector/route','Tsetse fly (Glossina) bite'],
     ['Host niche','Strictly extracellular in blood and lymph, later crossing into cerebrospinal fluid'],
     ['Evasion','Monoallelic VSG coat (~10 million dimers) switched from >1,000 silent VSG templates'],
     ['Treatment','Oral fexinidazole or NECT (nifurtimox–eflornithine) for CNS disease']
   ],
   note:'Human serum lyses animal T. b. brucei via APOL1; SRA and TgsGP let human subspecies resist APOL1.'},
  {k:'Toxoplasma gondii',sub:'Cyst-forming tissue apicomplexan',
   art:(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="28" fill="${PAL.lilac}" fill-opacity=".35" stroke="${INK}" stroke-width="1.6"/>`
     +[[-12,-8],[4,-10],[12,2],[-10,8],[4,10],[-2,0]].map(p=>`<ellipse cx="${cx+p[0]}" cy="${cy+p[1]}" rx="6" ry="3.2" fill="${PAL.teal}" stroke="${INK}" stroke-width=".8" transform="rotate(24 ${cx+p[0]} ${cy+p[1]})"/>`).join(''),
   rows:[
     ['Group & host','Apicomplexan; definitive host felids (cats), intermediate hosts warm-blooded animals'],
     ['Vector/route','Ingesting cat-shed oocysts, undercooked meat tissue cysts, or transplacental spread'],
     ['Host niche','Fast tachyzoites in any nucleated cell, converting under IFN-γ into bradyzoite cysts'],
     ['Evasion','Non-fusogenic parasitophorous vacuole + ROP18 kinase disarming mouse IRG GTPases'],
     ['Treatment','Pyrimethamine + sulfadiazine (+ folinic acid) targeting DHFR and DHPS']
   ],
   note:'Latent bradyzoite cysts reactivate into encephalitis when CD4⁺ T cells collapse in AIDS or heavy immunosuppression.'},
  {k:'Leishmania donovani',sub:'Intramacrophage kinetoplastid',
   art:(cx,cy)=>blob(cx,cy,54,28,PAL.sand)
     +[[-22,-4],[0,-8],[20,-2],[-10,10],[14,10]].map(p=>`<circle cx="${cx+p[0]}" cy="${cy+p[1]}" r="6" fill="${PAL.blue}" stroke="${INK}" stroke-width="1"/>`).join('')
     +T(cx,cy+38,'amastigotes inside macrophage phagolysosome','note mid f10'),
   rows:[
     ['Group & host','Kinetoplastid protozoan causing visceral leishmaniasis (kala-azar)'],
     ['Vector/route','Female phlebotomine sandfly bite injecting promastigotes'],
     ['Host niche','Obligate intracellular amastigotes multiplying inside acidic macrophage phagolysosomes'],
     ['Evasion','LPG coat delays maturation; GP63 metalloprotease cleaves host signalling phosphatases'],
     ['Treatment','Liposomal amphotericin B, miltefosine or paromomycin']
   ],
   note:'Cure needs IL-12 and Th1 IFN-γ to drive macrophage iNOS nitric oxide; IL-10 dominance allows fatal visceral spread.'},
  {k:'Schistosoma & hookworms',sub:'Venous flukes & gut nematodes',
   art:(cx,cy)=>`<path d="M${cx-52} ${cy+8} C${cx-28} ${cy-20} ${cx+12} ${cy+22} ${cx+48} ${cy-6}" stroke="${PAL.teal}" stroke-width="10" stroke-linecap="round" fill="none"/>`
     +`<path d="M${cx-52} ${cy+8} C${cx-28} ${cy-20} ${cx+12} ${cy+22} ${cx+48} ${cy-6}" stroke="${INK}" stroke-width="1.4" fill="none"/>`
     +`<ellipse cx="${cx+54}" cy="${cy+14}" rx="12" ry="7" fill="${PAL.gold}" stroke="${INK}" stroke-width="1"/><path d="M${cx+64} ${cy+17} l6 4" stroke="${INK}" stroke-width="1.3"/>`,
   rows:[
     ['Group & host','Multicellular trematodes (Schistosoma) and nematodes (Necator, Ancylostoma)'],
     ['Vector/route','Skin penetration by freshwater snail cercariae (Schistosoma) or soil filariform larvae'],
     ['Host niche','Mesenteric/vesical veins (paired adult flukes) or small-intestinal mucosa (hookworms)'],
     ['Evasion','Host-antigen masking on tegument, Treg/IL-10 induction and decade-long adult survival'],
     ['Treatment','Praziquantel for schistosomiasis; albendazole or mebendazole for hookworms']
   ],
   note:'In schistosomiasis, pathology comes from Th2 granulomas and periportal fibrosis around tissue-trapped eggs.'}
];
let paraSel=0;
function scP7(n){
  const c=PARAS[paraSel];
  return expPlate(n,{h:c.k,sub:c.sub,art:c.art,artH:82,rows:c.rows,_note:c.note});
}

/* Plate 8 · Type-1 vs Type-2 antiparasitic immunity (<55 words) */
function scP8(n){
  const N=n?{
    p1:{x:92,y:36,w:154,t:'intracellular|protozoa',f:PAL.blue},
    dc:{x:92,y:108,w:154,t:'DC → IL-12',f:PAL.teal},
    t1:{x:92,y:178,w:154,t:'Th1 / NK: IFN-γ',f:PAL.blue},
    m1:{x:92,y:252,w:154,t:'M1 macrophage|iNOS NO & ROS',f:PAL.gold},
    p2:{x:268,y:36,w:154,t:'multicellular|helminths',f:PAL.green},
    al:{x:268,y:108,w:154,t:'alarmins:|IL-25, IL-33, TSLP',f:PAL.sand},
    t2:{x:268,y:178,w:154,t:'ILC2 & Th2|IL-4, IL-5, IL-13',f:PAL.lilac},
    ef:{x:268,y:252,w:154,t:'IgE, eosinophils|weep & sweep',f:PAL.green}
  }:{
    p1:{x:162,y:38,w:236,t:'Intracellular protozoa',sub:'Toxoplasma, Leishmania',f:PAL.blue},
    dc:{x:162,y:110,w:220,t:'Dendritic cell: IL-12',f:PAL.teal},
    t1:{x:162,y:178,w:220,t:'Th1 & NK (T-bet): IFN-γ',f:PAL.blue},
    m1:{x:162,y:250,w:244,t:'M1 macrophage killing',sub:'iNOS nitric oxide, ROS, IRGs',f:PAL.gold},
    p2:{x:478,y:38,w:236,t:'Tissue & gut helminths',sub:'Schistosoma, hookworms',f:PAL.green},
    al:{x:478,y:110,w:248,t:'Epithelial alarmins|IL-25, IL-33 & TSLP',f:PAL.sand},
    t2:{x:478,y:178,w:248,t:'ILC2 & Th2 cytokines|IL-4, IL-5 & IL-13',f:PAL.lilac},
    ef:{x:478,y:250,w:248,t:'IgE, eosinophils & M2',sub:'goblet mucus “weep & sweep”',f:PAL.green}
  };
  const E=[
    ['p1','dc',''],['dc','t1','',{blue:1}],['t1','m1','',{blue:1}],
    ['p2','al',''],['al','t2',''],['t2','ef','']
  ];
  let s=G('a-fade',0,flow(N,E));
  return {vb:n?slim(296):wide(296),s};
}

/* Plate 9 · Immunopathology & helminth Treg modulation */
function scP9(n){
  const items=[
    ['Too little vs too much Th1','Without IFN-γ or IL-12, Leishmania and Toxoplasma disseminate fatally; yet unchecked TNF and CD8⁺ activation fuel cerebral malaria sequestration and mucocutaneous leishmaniasis tissue destruction.'],
    ['Egg granulomas and fibrosis','In schistosomiasis, IL-4/IL-13-driven Th2 granulomas wall off proteolytic eggs trapped in portal venules, saving the liver acutely at the price of chronic periportal Symmers pipe-stem fibrosis and portal hypertension.'],
    ['Helminth Treg & IL-10 détente','Long-lived worms secrete TGF-β mimics, phosphorylcholine glycoproteins and proteases that expand Foxp3⁺ regulatory T cells and IL-10, dampening lethal host inflammation — and blunting bystander allergies.'],
    ['Vaccine hurdles','Multi-stage antigen repertoires, polymorphic surface coats (PfEMP1, VSGs) and parasite-induced immune regulation explain why R21/RTS,S circumsporozoite malaria vaccines require potent adjuvants and boosters.']
  ];
  const c=cards(n,items,{y:20});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

const S=[
  {p:1,title:'Two scales of eukaryotic parasitism',draw:scP1,text:"Eukaryotic parasites range from 2 µm intracellular protozoa to metre-long tapeworms and blood flukes. Despite their shared eukaryotic cell biology, they diverge sharply in how they replicate, switch hosts and evade adaptive immunity."},
  {p:1,title:'Protozoa, helminths and host roles',draw:scP2,text:"Protozoa multiply exponentially inside a single host, so one infectious bite can produce lethal parasitaemia. Most adult helminths cannot multiply inside humans; disease intensity tracks total worm burden from repeated exposures. By definition, sexual gamete fusion occurs in the definitive host — making Anopheles the definitive host of malaria and humans the intermediate host."},
  {p:1,title:'Apical invasion and the apicoplast',draw:scP3,text:"Apicomplexans (Plasmodium, Toxoplasma, Cryptosporidium) do not wait for phagocytosis: microneme adhesins and rhoptry neck proteins build a RON–AMA1 moving junction that pulls the parasite into a non-fusogenic parasitophorous vacuole. Most also harbour a four-membrane apicoplast from a secondary red-algal endosymbiont; doxycycline and clindamycin stall its 70S ribosomes, blocking MEP isoprenoid supply and causing delayed death one cycle later."},
  {p:2,title:'The Plasmodium falciparum cycle',draw:scP4,text:"Anopheles mosquitoes inject sporozoites that amplify silently inside hepatocytes (while P. vivax and P. ovale leave dormant hypnozoites) before releasing merozoites into the blood. Every 48 hours, asexual rings, trophozoites and schizonts burst erythrocytes in synchronous fever waves, while exported PfEMP1 adhesins anchor infected cells to brain and placental microvessels."},
  {p:2,title:'Haemozoin, chloroquine and artemisinin',draw:scP5,text:"Trophozoites digest host haemoglobin inside an acidic digestive vacuole, liberating toxic Fe²⁺/Fe³⁺ haem that must be crystallised into inert haemozoin. Chloroquine caps growing haemozoin crystals (defeated when PfCRT pumps the drug out), whereas Tu Youyou’s artemisinin uses haem-Fe²⁺ itself to cleave an endoperoxide bridge into carbon-centred radicals that alkylate parasite proteins."},
  {p:3,title:'Trypanosoma brucei VSG coat switching',draw:scP6,text:"Living naked in plasma, Trypanosoma brucei shields its invariant receptors behind ~10 million identical variant surface glycoprotein (VSG) homodimers transcribed monoallelically from one of ~15 subtelomeric expression sites. As IgM and IgG clear the dominant wave, rare parasites copy a new cassette from an archive of >1,000 silent VSG genes and pseudogenes, producing classic sawtooth parasitaemia."},
  {p:3,title:'Major human eukaryotic parasites',chips:'para',draw:scP7,text:"Compare five major human parasites across protozoan and helminth phyla: their vectors or transmission routes, anatomic niches, signature immune-evasion strategies and first-line antiparasitic therapies."},
  {p:4,title:'Type-1 versus Type-2 immunity',draw:scP8,text:"The immune system deploys two opposite programmes depending on parasite size and location. Intracellular protozoa require dendritic-cell IL-12 and Th1 IFN-γ to arm M1 macrophages with nitric oxide and vacuole-disrupting GTPases; large multicellular worms trigger epithelial IL-25, IL-33 and TSLP, driving ILC2 and Th2 IL-4/5/13 for IgE, eosinophils and mucosal weep-and-sweep expulsion."},
  {p:4,title:'Immunopathology and Treg détente',draw:scP9,text:"Chronic parasitic disease is as much an immune-balancing act as a pathogen burden. Unchecked Th1 inflammation drives cerebral malaria or mucosal ulcers, Th2 granulomas around Schistosoma eggs scar the liver, and long-lived helminths actively induce host Foxp3⁺ Tregs and IL-10 to negotiate years of co-existence."}
];
const CHIPS={para:{list:PARAS.map(p=>p.k),get:()=>paraSel,set:k=>paraSel=k}};
