/*META
{"title":"Jacob, Monod and the Operon","eyebrow":"History · an animated primer","h1":"How bacteria switch genes on and off: the lac repressor, the operator and messenger RNA","parts":["Two puzzles","PaJaMo & the operon","mRNA & the repressor"],"foot":"Curves, matings and partial-diploid genotypes are schematic. Kinetics and phenotypes follow Monod (1942), Pardee, Jacob and Monod (1959), Jacob and Monod (1961), Brenner, Jacob and Meselson (1961) and Gilbert and Müller-Hill (1966).","description":"Monod’s glucose–lactose diauxie, Lwoff and Jacob’s phage lambda zygotic induction, the 1959 PaJaMo mating experiment, F′ lac cis/trans partial diploids, unstable messenger RNA (1961), isolation of LacI (1966), positive control by AraC, and the 1965 Nobel Prize."}
META*/
const NBSP='\u00a0';
const ITAL=s=>s.replace(/(E\.\u00a0coli|B\.\u00a0megaterium|lacZYA|lacI|lacO|lacZ|lacY|lacA|lacP|araBAD|AraC)/g,'<tspan font-style="italic">$1</tspan>');

/* Uses titlePlate while splitting a long dual-laureate caption cleanly on two lines under the medallion */
function titlePlateDual(n,o,l1,l2){
  const out=titlePlate(n,{...o,name:'__DUAL__'});
  const mx=n?180:130, my=n?118:132, k=n?.8:.95, y1=my+112*k+20, y2=my+112*k+38;
  let s=out.s.replace(`<text x="${mx}" y="${y1}" class="cname mid f14">__DUAL__</text>`,
    T(mx,y1,l1,'cname mid f14')+T(mx,y1+17,l2,'cname mid f14'))
    .replace(`<text x="${mx}" y="${y2}" class="note mid f12">${o.dates}</text>`,
    T(mx,y2+17,o.dates,'note mid f12'));
  const m=out.vb.split(' '), H=Math.max(+m[3],Math.ceil(y2+34));
  return {vb:`0 0 ${m[2]} ${H}`,s};
}

function scJM1(n){
  return titlePlateDual(n,{
    dates:'1920–2013 · 1910–1976',glasses:false,
    q:'How does a cell make β-galactosidase within minutes of meeting lactose, and zero enzyme without it?',
    belief:'Many biochemists thought lactose acted as a physical mould folding a nascent polypeptide into an active site, while each ribosome served as a permanent gene-specific factory.',
    items:[
      'Monod’s glucose–lactose diauxie, 1942',
      'Lwoff, Jacob and zygotic induction',
      'The 1959 PaJaMo mating experiment',
      'Cis operator vs trans lacI repressor',
      'Unstable mRNA & isolating LacI, 1966'
    ]
  },'François Jacob','& Jacques Monod');
}

/* Plate 2: Monod's glucose-lactose diauxic growth curve (1941-1942) */
function scJM2(n){
  const A=n?axes(54,32,276,162,{xr:[0,6],yr:[0,1],xt:[0,2,4,6],yt:[[0,'0'],[0.5,'0.5'],[1,'1.0']],xlab:'time (h)',ylab:'biomass & enzyme'})
           :axes(68,34,300,192,{xr:[0,6],yr:[0,1],xt:[0,2,4,6],yt:[[0,'0'],[0.5,'0.5'],[1,'1.0']],xlab:'time (h)',ylab:'biomass & enzyme'});
  const bio=t=>t<2.4?0.06+0.42/(1+Math.exp(-3*(t-1.35))):0.47+0.48/(1+Math.exp(-3*(t-4.3)));
  const enz=t=>t<2.55?0.02:0.90*(1-Math.exp(-(t-2.55)/0.85));
  let s=G('a-fade',0,A.s);
  s+=G('a-fade',.3,
    `<rect x="${FX(A.px(2.25))}" y="${A.y}" width="${FX(A.px(3.05)-A.px(2.25))}" height="${A.h}" fill="${PAL.sand}" opacity=".55"/>`
    +curve(A,bio,{col:BLUE,w:2.3})
    +curve(A,enz,{col:GREEN,w:2.1,dash:'5 3'})
    +T(FX(A.px(1.2)),FX(A.py(0.56)),'glucose','note mid f11 halo')
    +T(FX(A.px(2.65)),A.y+16,'lag','mono mid f10')
    +T(FX(A.px(4.8)),FX(A.py(0.84)),'lactose','note mid f11 halo')
    +Tc(FX(A.px(5.8)),FX(A.py(0.32)),'β-gal',GREEN,11,'mono end','600')
  );

  const it=[
    ['Two growth phases, 1942','Given glucose and lactose together, E. coli burns every trace of glucose first, pauses for ~45 min, and only then synthesises β-galactosidase to grow on lactose.'],
    ['Gratuitous inducers','Thiogalactosides such as IPTG induce enzyme synthesis 1,000-fold without being cleaved, proving the inducer flips a separate regulatory target rather than stabilising catalysis.']
  ];
  const b=n?bullets(20,A.y+A.h+54,it,43,{d0:.7,gap:24}):bullets(394,44,it,30,{d0:.7,gap:26});
  return {vb:n?slim(b.y):wide(Math.max(b.y,A.y+A.h+48)),s:s+b.s};
}

/* Plate 3: Lwoff's UV prophage induction + Wollman & Jacob's zygotic induction */
function scJM3(n){
  let s='';
  const x0=n?18:28;
  /* Row 1: Lwoff 1950 UV induction of silent prophage */
  s+=G('a-fade',0,
    T(x0,24,'1. Lwoff (1950): UV prophage induction','cname start '+(n?'f13':'f14'))
    +rodCell2(x0+58,80,86,20,{fill:'#E4E8D4'})
    +`<ellipse cx="${x0+58}" cy="80" rx="24" ry="11" fill="none" stroke="${DNA}" stroke-width="2"/>`
    +`<path d="M${x0+58} 69 A24 11 0 0 1 ${x0+82} 80" fill="none" stroke="${PURP}" stroke-width="3.6"/>`
    +T(x0+58,116,'silent λ lysogen','note mid f11')
    +photon(x0+112,54,x0+148,74,BLUE)+T(x0+130,48,'UV','mono mid f10')
    +arw(x0+112,80,x0+164,80,{blue:1})
    /* bursting cell releasing phages */
    +`<ellipse cx="${x0+226}" cy="80" rx="42" ry="20" fill="${PAL.rose}" fill-opacity=".35" stroke="${RED}" stroke-width="1.4" stroke-dasharray="4 3"/>`
    +[[-16,-4],[4,-6],[18,2],[-2,6]].map(p=>`<circle cx="${x0+226+p[0]}" cy="${80+p[1]}" r="4.5" fill="${PAL.lilac}" stroke="${INK}" stroke-width=".9"/>`).join('')
    +T(x0+226,116,'mass phage lysis','note mid f11')
  );

  /* Row 2: Wollman & Jacob (1954-56) zygotic induction */
  const y2=n?150:148;
  s+=G('a-fade',.5,
    T(x0,y2,'2. Zygotic induction (1956)','cname start '+(n?'f13':'f14'))
    /* Hfr(lambda) donor */
    +rodCell2(x0+58,y2+46,88,20,{fill:PAL.lilac})
    +Tc(x0+58,y2+45,'Hfr(λ)',INK,11,'mono mid','600')
    +T(x0+58,y2+82,'has immunity','note mid f11')
    /* conjugation bridge */
    +`<path d="M${x0+102} ${y2+42} H${x0+162} M${x0+102} ${y2+50} H${x0+162}" stroke="${INK}" stroke-width="1.2"/>`
    +arw(x0+108,y2+46,x0+156,y2+46,{blue:1})
    +T(x0+132,y2+34,'λ DNA','mono mid f10')
    /* non-lysogenic F- recipient bursts! */
    +`<ellipse cx="${x0+218}" cy="${y2+46}" rx="48" ry="20" fill="#E4E8D4" stroke="${RED}" stroke-width="1.5" stroke-dasharray="5 3"/>`
    +Tc(x0+218,y2+44,'F⁻ (no λ)',INK,11,'mono mid','600')
    +Tc(x0+218,y2+58,'✕ lyses',RED,10,'mono mid','600')
    +T(x0+218,y2+82,'no repressor inside','note mid f11')
  );

  const rx=n?20:344, ry=n?254:40;
  const it=[
    ['Cytoplasmic immunity','A λ lysogen keeps its prophage silent with a cytoplasmic factor. Crossing Hfr(λ) into another lysogen stays completely quiet.'],
    ['One Pasteur corridor','Crossing Hfr(λ) into a non-lysogenic F⁻ triggers instant lysis upon DNA entry—the exact clue that inspired the PaJaMo lactose mating downstairs.']
  ];
  const b=n?bullets(rx,ry,it,43,{d0:.9,gap:24}):bullets(rx,ry,it,37,{d0:.9,gap:26});
  return {vb:n?slim(b.y):wide(Math.max(b.y,246)),s:s+b.s};
}

/* Plate 4: The PaJaMo experiment (Pardee, Jacob & Monod, 1959) */
function scJM4(n){
  let s='';
  const x0=n?20:26;
  /* Top/Left: Mating Hfr lacI+ lacZ+ -> F- lacI- lacZ- (no inducer) */
  s+=G('a-fade',0,
    T(x0,24,'Mating without inducer (1959)','cname start f13')
    +rodCell2(x0+56,64,96,21,{fill:PAL.blue})
    +Tc(x0+56,62,'Hfr I⁺ Z⁺',INK,11,'mono mid','600')
    +T(x0+56,98,'repressor stays behind','note mid f10')
    +`<path d="M${x0+104} 60 H${x0+148} M${x0+104} 68 H${x0+148}" stroke="${INK}" stroke-width="1.2"/>`
    +arw(x0+108,64,x0+144,64,{blue:1})
    +rodCell2(x0+206,64,108,21,{fill:'#E4E8D4'})
    +Tc(x0+206,62,'F⁻ I⁻ Z⁻',INK,11,'mono mid','600')
    +T(x0+206,98,'empty cytoplasm','note mid f10')
  );

  /* Kinetic plot: enzyme synthesis starts at t=0, plateaus at ~75 min, resumes if IPTG added */
  const ax=n?56:356, ay=n?132:32, aw=n?274:254, ah=n?150:166;
  const A=axes(ax,ay,aw,ah,{xr:[0,140],yr:[0,1],xt:[0,60,90,140],yt:[[0,'0'],[0.5,'0.5'],[1,'1.0']],xlab:'time after Z⁺ entry (min)',ylab:'β-galactosidase'});
  const noInd=t=>0.46*(1-Math.exp(-t/34));
  const plusInd=t=>t<90?noInd(t):noInd(90)+0.52*(t-90)/50;
  s+=G('a-fade',.4,
    A.s
    +ln(FX(A.px(90)),A.y,FX(A.px(90)),A.y+A.h,'#6A5B47',1,'3 3')
    +curve(A,plusInd,{col:GREEN,w:2.1,dash:'5 3',from:90,to:140})
    +curve(A,noInd,{col:BLUE,w:2.3})
    +T(FX(A.px(90)),A.y-6,'+ IPTG','mono mid f10')
    +T(FX(A.px(136)),FX(A.py(0.35)),'no inducer','note end f11 halo')
    +Tc(FX(A.px(136)),FX(A.py(0.88)),'+ IPTG',GREEN,10,'mono end','600')
  );

  const by=n?A.y+A.h+52:136;
  const it=[
    ['Immediate start, then shut-off','The moment lacZ⁺ enters the repressor-free F⁻ cell, β-galactosidase synthesis starts at top speed—without any lactose! After ~60–90 min, newly made LacI accumulates and switches synthesis off.'],
    ['Two revolutions in one graph','Control is negative (a diffusible repressor that IPTG blocks), and protein synthesis stops right after gene shut-off, implying a short-lived RNA messenger.']
  ];
  const b=n?bullets(20,by,it,43,{d0:.8,gap:24}):bullets(24,by,it,41,{d0:.8,gap:22});
  return {vb:n?slim(b.y):wide(Math.max(b.y,A.y+A.h+46)),s:s+b.s};
}

/* Plate 5: Architecture of the lac operon — OFF (no lactose) vs ON (+ lactose / allolactose) */
function operonRow(x,y,w,on){
  let s=dsDNA(x,x+w,y+9,DNA,8);
  const segs=[[.02,.15,'lacI',PAL.lilac],[.23,.10,'P',PAL.gold],[.33,.10,'O',PAL.sand],[.43,.22,'lacZ',PAL.blue],[.65,.17,'lacY',PAL.teal],[.82,.15,'lacA',PAL.green]];
  segs.forEach(g=>{
    const gx=x+w*g[0], gw=w*g[1];
    s+=box(gx,y,gw,24,g[3],3)+Tc(gx+gw/2,y+16,g[2],INK,11,'mono mid','600');
  });
  if(!on){
    /* Repressor bound on O, blocking RNAP at P */
    s+=rnap(x+w*.26,y-14,.62,false,true)
      +prot(x+w*.38,y-14,24,12,PAL.lilac,'LacI',{fs:11})
      +inh(x+w*.38,y-2,x+w*.38,y+1)
      +Tc(x+w*.68,y-12,'✕ no lacZYA mRNA',RED,11,'mono mid','600');
  } else {
    /* Inducer inhibits LacI; RNAP transcribes polycistronic lacZYA mRNA */
    s+=prot(x+w*.14,y-36,24,11,PAL.lilac,'LacI',{fs:10,op:.7})
      +inh(x+w*.28,y-36,x+w*.21,y-36,{drug:'allolactose',dx:4})
      +rnap(x+w*.30,y-12,.65,true,false)
      +arw(x+w*.36,y-12,x+w*.46,y-12,{blue:1})
      +wave(x+w*.43,x+w*.95,y+38,RNAC,2.6)
      +T(x+w*.69,y+54,'polycistronic lacZYA mRNA','note mid f11');
  }
  return s;
}
function scJM5(n){
  let s='';
  const x0=n?16:28, w=n?328:584;
  s+=G('a-fade',0,
    T(x0,24,'1. No lactose: LacI binds operator O and blocks RNAP','cname start '+(n?'f12':'f14'))
    +operonRow(x0,62,w,false)
  );
  s+=G('a-fade',.6,
    T(x0,130,'2. With lactose: allolactose releases LacI; operon fires','cname start '+(n?'f12':'f14'))
    +operonRow(x0,184,w,true)
  );
  const p=para(n?20:24,264,'Jacob and Monod (J. Mol. Biol., June 1961): one cis-acting operator DNA site (O) governs three linked structural genes (lacZ, lacY, lacA) transcribed as a single polycistronic messenger, switched by the trans-acting LacI repressor.',n?48:90,'note start f13',17,1);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:s+p.s};
}

/* Plate 6: Interactive predictPlate — F' lac partial diploids (cis vs trans genetics) */
function dipDraw(topG,botG,enzTxt,okCol){
  return (cx,y,n)=>{
    const w=n?220:280, x=cx-w/2;
    let s=box(x,y+14,w,32,PAL.cream,4)+Tc(cx,y+34,'F′:  '+topG,BLUE,11,'mono mid','600');
    if(botG)s+=box(x,y+56,w,32,PAL.sand,4)+Tc(cx,y+76,'Chr: '+botG,INK,11,'mono mid','600');
    s+=pill(cx-58,y+112,enzTxt,okCol);
    return s;
  };
}
const DIPTEST={
  dh:128,dhn:128,
  hyps:[
    ['Lactose moulds enzyme folding','Folding mould'],
    ['Both lacI and lacO act in trans','Two trans genes'],
    ['Trans LacI binds cis operator','Operon model']
  ],
  conds:[
    {
      n:'Haploid lacI⁻ lacZ⁺',
      d:'A single loss-of-function mutation in lacI, grown in glycerol medium completely free of lactose or IPTG.',
      draw:dipDraw('lacI⁻  lacO⁺  lacZ⁺',null,'ON without lactose',GREEN),
      pred:[
        ['OFF without lactose','no lactose mould to fold Z'],
        ['constitutive ON','repressor gene is broken'],
        ['constitutive ON','no LacI to bind operator']
      ],
      obs:['constitutive ON','full active β-gal without lactose'],
      note:'Active β-galactosidase folds perfectly in a cell that has never met a galactoside, killing the instructional-folding theory.'
    },
    {
      n:'F′ I⁺ Z⁻ / Chr I⁻ Z⁺',
      d:'Trans complementation: functional lacI⁺ sits on F′ next to broken lacZ⁻; broken lacI⁻ sits on the chromosome next to intact lacZ⁺.',
      draw:dipDraw('lacI⁺  lacO⁺  lacZ⁻','lacI⁻  lacO⁺  lacZ⁺','OFF → ON + lactose',BLUE),
      pred:[
        ['OFF without lactose','needs lactose mould'],
        ['inducible (OFF → ON)','F′ supplies lacI⁺ in trans'],
        ['inducible (OFF → ON)','diffusible LacI silences Chr O⁺']
      ],
      obs:['inducible (OFF → ON)','repressed; induced by lactose'],
      note:'Wild-type lacI⁺ is dominant in trans over lacI⁻: its product diffuses through the cytoplasm from F′ to silence the chromosome.'
    },
    {
      n:'F′ O⁺ Z⁻ / Chr Oᶜ Z⁺',
      d:'Cis dominance: operator mutant lacOᶜ sits next to intact lacZ⁺ on the chromosome, while wild-type lacO⁺ sits next to broken lacZ⁻ on F′.',
      draw:dipDraw('lacI⁺  lacO⁺  lacZ⁻','lacI⁺  lacOᶜ  lacZ⁺','constitutive ON',GREEN),
      pred:[
        ['OFF without lactose','needs lactose mould'],
        ['inducible (OFF → ON)','F′ supplies wild-type lacO⁺'],
        ['constitutive ON','lacOᶜ acts only in cis on Z⁺']
      ],
      obs:['constitutive ON','Z⁺ ignores LacI on its own DNA'],
      note:'Wild-type lacO⁺ on F′ cannot rescue lacOᶜ in trans (whereas swapping Z⁺ onto the lacO⁺ molecule restores repression): O is a DNA site, not a diffusible product.'
    },
    {
      n:'F′ Iˢ Z⁺ / Chr I⁺ Z⁺',
      d:'Super-repressor: mutant lacIˢ (whose repressor cannot bind inducer) shares the cell with wild-type lacI⁺ and two good lacZ⁺ genes.',
      draw:dipDraw('lacIˢ  lacO⁺  lacZ⁺','lacI⁺  lacO⁺  lacZ⁺','locked OFF + lactose',RED),
      pred:[
        ['ON with lactose','lactose folds both Z⁺ chains'],
        ['inducible if I⁺ wins','wild-type I⁺ still present'],
        ['uninducible (OFF)','LacIˢ stays bound to both O⁺']
      ],
      obs:['uninducible (OFF)','locked OFF even with IPTG'],
      note:'Super-repressor lacIˢ is dominant in trans over wild-type lacI⁺ because LacIˢ stays clamped onto both operators even when IPTG floods the cell.'
    }
  ]
};
let dipSel=0;
function scJM6(n){return predictPlate(n,DIPTEST,dipSel);}

/* Plate 7: Brenner, Jacob & Meselson (1961) — heavy ribosomes hired by new phage T4 mRNA */
function scJM7(n){
  let s='';
  const x0=n?20:32;
  /* Left: Heavy 15N 13C pre-infection ribosome hired by new T4 mRNA in light 14N 12C medium */
  s+=G('a-fade',0,
    T(x0,24,'Hireable ribosomes (May 1961)','cname start f13')
    +ribosome(n?176:156,112,.68,{mrna:true,sites:false,chainOn:'P',chainN:4})
    +T(n?176:156,52,'old heavy ¹⁵N¹³C E. coli ribosome','note mid f11')
    +Tc(n?176:156,144,'new ³²P T4 mRNA tape',RNAC,11,'mono mid','600')
  );

  /* Right: Two CsCl density tubes comparing "new ribosome" prediction vs observed heavy band */
  const tx1=n?104:392, tx2=n?244:532, ty=n?274:162;
  const gradTube=(cx,by,bandY,bCol,cap1,cap2)=>{
    return `<path d="M${cx-22} ${by-96} V${by-22} a22 22 0 0 0 44 0 V${by-96}" fill="${GLASSF}" stroke="${GLASSE}" stroke-width="1.6"/>`
      +`<line x1="${cx-20}" y1="${by-72}" x2="${cx+20}" y2="${by-72}" stroke="${PAL.grey}" stroke-width="4"/>`
      +`<line x1="${cx-20}" y1="${by-34}" x2="${cx+20}" y2="${by-34}" stroke="${INK}" stroke-width="5"/>`
      +`<line x1="${cx-19}" y1="${bandY}" x2="${cx+19}" y2="${bandY}" stroke="${bCol}" stroke-width="4.5"/>`
      +T(cx-26,by-68,'light','note end f10')
      +T(cx-26,by-30,'heavy','note end f10')
      +T(cx,by+16,cap1,'lab mid f11')
      +T(cx,by+31,cap2,'note mid f10');
  };
  s+=G('a-fade',.5,
    T(n?180:462,n?168:24,'CsCl density gradient','cname mid f13')
    +gradTube(tx1,ty,ty-72,RED,'If new ribosomes','³²P/³⁵S at light band')
    +gradTube(tx2,ty,ty-34,RNAC,'Observed (1961)','³²P RNA on heavy band')
  );

  const by=n?328:224;
  const b=bullets(n?20:24,by,[
    ['Heavy-to-light shift at Caltech','Sydney Brenner, François Jacob and Matthew Meselson grew E. coli in heavy ¹⁵N¹³C medium, shifted to light ¹⁴N¹²C medium upon phage T4 infection, and pulse-labelled new RNA and protein.'],
    ['Tape-player, not template','Zero new light ribosomes appeared. Newly made T4 messenger RNA rode on the pre-existing heavy bacterial ribosomes to direct phage protein synthesis.']
  ],n?43:86,{d0:.9,gap:24});
  return {vb:n?slim(b.y):wide(b.y),s:s+b.s};
}

/* Plate 8: Gilbert & Müller-Hill (1966-67) — equilibrium dialysis with 14C-IPTG isolates LacI */
function scJM8(n){
  let s='';
  const cx=n?180:168, cy=114;
  /* Beaker + semi-permeable dialysis sac holding LacI protein + 14C-IPTG dots */
  s+=G('a-fade',0,
    T(cx,24,'Equilibrium dialysis (1966)','cname mid f13')
    +`<path d="M${cx-84} ${cy-66} V${cy+58} q0 10 10 10 h148 q10 0 10 -10 V${cy-66}" fill="${GLASSF}" fill-opacity=".55" stroke="${GLASSE}" stroke-width="1.6"/>`
    +`<rect x="${cx-82}" y="${cy-46}" width="164" height="110" fill="${BROTH}" fill-opacity=".45"/>`
    /* dialysis sac inside */
    +`<rect x="${cx-38}" y="${cy-36}" width="76" height="84" rx="22" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.4" stroke-dasharray="4 2"/>`
    +prot(cx-12,cy-8,16,10,PAL.lilac,'LacI',{fs:9})
    +prot(cx+14,cy+18,16,10,PAL.lilac,'LacI',{fs:9})
    /* bound + free 14C-IPTG dots (enriched inside sac!) */
    +[[-12,-8],[14,18],[-18,22],[12,-14],[2,4],[-66,-22],[62,-16],[-60,30],[64,32]].map((p,i)=>
      `<circle cx="${cx+p[0]}" cy="${cy+p[1]}" r="3.4" fill="${i<2?GREEN:BLUE}"/>`).join('')
    +T(cx,cy+84,'excess ¹⁴C-IPTG inside sac','mono mid f10')
  );

  const it=[
    ['Ten molecules per cell','Until 1966 no one knew whether Jacob and Monod’s repressor was RNA or protein: wild-type E. coli holds only ~10–20 copies (~0.002% of cell protein).'],
    ['Caught with radiolabelled IPTG','Walter Gilbert and Benno Müller-Hill used a tight-binding lacI mutant and ¹⁴C-IPTG equilibrium dialysis to purify LacI—a homotetramer protein—and in 1967 showed it binds lacO DNA directly in vitro.']
  ];
  const b=n?bullets(20,224,it,43,{d0:.6,gap:24}):bullets(302,42,it,39,{d0:.6,gap:26});
  return {vb:n?slim(b.y):wide(Math.max(b.y,224)),s:s+b.s};
}

/* Plate 9: Positive control (Englesberg's AraC, 1965) & completing diauxie via CAP-cAMP */
function scJM9(n){
  let s='';
  const x0=n?20:28, w=n?320:584;
  /* Top: Englesberg's AraC positive activation */
  s+=G('a-fade',0,
    T(x0,24,'1. Englesberg (1965): AraC positive control','cname start '+(n?'f12':'f14'))
    +dsDNA(x0,x0+w,62,DNA,8)
    +box(x0+w*.10,53,w*.18,24,PAL.green,3)+Tc(x0+w*.19,69,'araI',INK,11,'mono mid','600')
    +box(x0+w*.34,53,w*.12,24,PAL.gold,3)+Tc(x0+w*.40,69,'P',INK,11,'mono mid','600')
    +box(x0+w*.48,53,w*.42,24,PAL.teal,3)+Tc(x0+w*.69,69,'araBAD',INK,11,'mono mid','600')
    +prot(x0+w*.18,38,30,11,PAL.green,'AraC',{fs:10})
    +rnap(x0+w*.41,38,.58,true,false)
    +arw(x0+w*.18+34,36,x0+w*.41-22,36,{blue:1})
  );

  /* Bottom: Dual control of lac explaining Monod's 1942 diauxie (CAP-cAMP + LacI) */
  s+=G('a-fade',.5,
    T(x0,112,n?'2. Dual control solves diauxie':'2. Solving 1942 diauxie: CAP–cAMP ON + LacI OFF','cname start '+(n?'f12':'f14'))
    +dsDNA(x0,x0+w,198,DNA,8)
    +box(x0+w*.08,189,w*.18,24,PAL.blue,3)+Tc(x0+w*.17,205,'CAP site',INK,10,'mono mid','600')
    +box(x0+w*.28,189,w*.11,24,PAL.gold,3)+Tc(x0+w*.335,205,'lacP',INK,10,'mono mid','600')
    +box(x0+w*.41,189,w*.11,24,PAL.sand,3)+Tc(x0+w*.465,205,'lacO',INK,10,'mono mid','600')
    +box(x0+w*.54,189,w*.38,24,PAL.teal,3)+Tc(x0+w*.73,205,'lacZYA',INK,11,'mono mid','600')
    +prot(x0+w*.17,172,36,11,PAL.blue,'CAP–cAMP',{fs:10})
    +rnap(x0+w*.34,172,.58,true,false)
    +inh(x0+w*.17,148,x0+w*.17,159,{drug:'glucose'})
  );

  const b=bullets(n?20:24,246,[
    ['Activators are real','Monod long favoured pure repression, yet Ellis Englesberg proved in 1965 that AraC actively recruits RNA polymerase to araBAD when arabinose binds.'],
    ['Why glucose wins first','Glucose transport excludes lactose entry and keeps cAMP low. Only when glucose runs out does CAP–cAMP recruit polymerase while allolactose lifts the LacI brake.']
  ],n?43:86,{d0:.9,gap:24});
  return {vb:n?slim(b.y):wide(b.y),s:s+b.s};
}

/* Plate 10: 1965 Nobel Prize (Jacob, Lwoff, Monod) & synthetic gene circuits */
function scJM10(n){
  let s='';
  const mx=n?180:112, my=n?68:104;
  s+=G('a-fade',0,medal(mx,my,44,'1965',[['Jacob · Lwoff · Monod','cname mid f13'],['Institut Pasteur, Paris','note mid f12']]));

  /* Right/Below: Mutual-repression bistable toggle circuit (lambda CI/Cro -> synthetic toggle switch) */
  const rx=n?20:236, ry=n?192:30, rw=n?320:376;
  const c1=rx+rw*0.26, c2=rx+rw*0.74, cy=ry+74;
  s+=G('a-fade',.5,
    T(rx,ry,'From λ & lac to genetic logic circuits','cname start f14')
    +box(c1-52,cy-18,104,36,PAL.lilac,4)+Tc(c1,cy+4,'Repressor A',INK,11,'mono mid','600')
    +box(c2-52,cy-18,104,36,PAL.teal,4)+Tc(c2,cy+4,'Repressor B',INK,11,'mono mid','600')
    +inh(c1+54,cy-7,c2-56,cy-7)
    +inh(c2-54,cy+7,c1+56,cy+7)
    +T((c1+c2)/2,cy-22,'mutual repression','note mid f11')
    +T((c1+c2)/2,cy+40,'λ CI / Cro (1967) → synthetic toggle switch (2000)','note mid f11')
  );

  const by=n?ry+142:212;
  const b=bullets(n?20:24,by,[
    ['Universal regulatory grammar','Mark Ptashne isolated the phage λ CI repressor in 1967 beside Gilbert’s LacI. Sequence-specific transcription factors soon proved to govern development across all domains of life.'],
    ['Biotechnology’s switch','Every IPTG-inducible T7-lac expression vector and engineered bistable genetic toggle descends directly from the Pasteur attic experiments of 1958–1961.']
  ],n?43:86,{d0:.9,gap:24});
  return {vb:n?slim(b.y):wide(b.y),s:s+b.s};
}

const S=[
  {p:1,title:'François Jacob & Jacques Monod',draw:scJM1,text:'At the Institut Pasteur in Paris, two lines of work—Jacques Monod’s quantitative study of bacterial enzyme adaptation and François Jacob and André Lwoff’s genetics of phage lambda lysogeny—converged between 1958 and 1961 to reveal how cells switch genes on and off.'},
  {p:1,title:'Diauxic growth, 1941–1942',draw:scJM2,text:'Feeding E. coli a mixture of glucose and lactose in occupied Paris, Monod saw a two-step growth curve separated by a quiet lag. Cells made almost zero β-galactosidase while glucose lasted, then surged a thousand-fold—and non-metabolisable thiogalactosides such as IPTG triggered the same surge gratuitously.'},
  {p:1,title:'Prophage and zygotic induction',draw:scJM3,text:'Upstairs in Lwoff’s attic, silent prophage lambda erupted into lytic growth whenever UV light hit a lysogen or whenever Hfr conjugation pushed lambda DNA into a recipient lacking cytoplasmic immunity. A diffusible cytoplasmic factor was keeping viral genes switched off.'},
  {p:2,title:'The PaJaMo experiment, 1959',draw:scJM4,text:'Arthur Pardee, Jacob and Monod mated an Hfr lacI⁺ lacZ⁺ donor into an F⁻ lacI⁻ lacZ⁻ recipient with no inducer present. Enzyme synthesis began at full speed upon lacZ⁺ entry and stopped an hour later once newly made repressor accumulated—overturning instructional folding and pointing straight to an unstable messenger.'},
  {p:2,title:'The lac operon, 1961',draw:scJM5,text:'Jacob and Monod synthesised their genetics into the operon model: a trans-acting repressor encoded by lacI binds a cis-acting operator site (lacO) adjacent to the promoter, blocking transcription of lacZ, lacY and lacA into one polycistronic RNA until allolactose lifts the repressor off DNA.'},
  {p:2,title:'Partial diploids: cis versus trans',chips:'dip',draw:scJM6,text:'Using F′ lac partial diploids to place two copies of the locus in one cell, Jacob and Monod separated diffusible proteins from DNA binding sites. Step through the four classic genotypes: lacI⁺ complements lacI⁻ in trans, lacOᶜ acts strictly in cis, and super-repressor lacIˢ shuts both copies down in trans.'},
  {p:3,title:'Unstable messenger RNA, 1961',draw:scJM7,text:'If ribosomes were permanent gene-specific templates, enzyme synthesis could not start and stop within minutes. In May 1961 Sydney Brenner, Jacob and Matthew Meselson used heavy isotopes and phage T4 infection to prove that pre-existing ribosomes are general-purpose machines programmed by short-lived messenger RNA.'},
  {p:3,title:'Isolating the LacI protein, 1966',draw:scJM8,text:'Because wild-type E. coli holds scarcely ten repressor tetramers, the physical molecule eluded biochemists for seven years. In 1966 Walter Gilbert and Benno Müller-Hill trapped it by equilibrium dialysis against radioactive IPTG, proving the repressor is a protein that binds operator DNA directly.'},
  {p:3,title:'Positive control and CAP–cAMP',draw:scJM9,text:'Negative repression was only half of bacterial gene control. In 1965 Ellis Englesberg proved positive transcriptional activation by AraC, and the discovery of CAP–cAMP soon completed Monod’s 1942 diauxie puzzle: high lac transcription needs both lactose to remove LacI and low glucose to recruit polymerase.'},
  {p:3,title:'1965 Nobel Prize and gene circuits',draw:scJM10,text:'Jacob, Lwoff and Monod shared the 1965 Nobel Prize in Physiology or Medicine. From phage lambda’s bistable CI/Cro switch to IPTG-inducible protein expression and synthetic toggle circuits, molecular biology still runs on the regulatory logic worked out in Paris.'}
];
S.forEach(sc=>{const d=sc.draw;sc.draw=n=>{const o=d(n);return {vb:o.vb,s:ITAL(o.s)};};});
const CHIPS={dip:{list:['1. Haploid I⁻','2. I⁺/I⁻ trans','3. Oᶜ cis test','4. Super-repressor Iˢ'],get:()=>dipSel,set:k=>dipSel=k}};
