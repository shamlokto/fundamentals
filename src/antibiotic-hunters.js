/*META
{"title":"The Antibiotic Hunters","eyebrow":"History · an animated primer","h1":"From magic-bullet dyes and mould juice to systematic soil screens","parts":["Magic bullets & sulfa","Penicillin","Soil screens & resistance"],"foot":"Plates, extraction columns, animal trials and metabolic steps are schematic. Historical dates and experimental counts follow Ehrlich and Hata (1910), Fleming (1929), Domagk (1935), Tréfouël et al. (1935), Woods (1940), Chain et al. (1940) and Schatz, Bugie and Waksman (1944).","description":"Ehrlich and Hata’s Salvarsan 606 (1909–1910), Domagk’s Prontosil and Tréfouël’s sulfanilamide (1932–1935), Woods and Fildes’s PABA antimetabolite model (1940), Fleming’s Penicillium plate (1928), Oxford counter-current extraction and the 1940 mouse trial, Peoria deep-tank scale-up, Schatz and Waksman’s streptomycin (1943–1944), and the Golden Age versus the post-1987 discovery void."}
META*/
const NBSP='\u00a0';
const ITAL=s=>s.replace(/(Treponema\u00a0pallidum|Streptococcus\u00a0pyogenes|Staphylococcus\u00a0aureus|Mycobacterium\u00a0tuberculosis|Penicillium\u00a0notatum|Penicillium\u00a0chrysogenum|Penicillium\u00a0rubens|Streptomyces\u00a0griseus|P\.\u00a0notatum|P\.\u00a0chrysogenum|S\.\u00a0griseus|M\.\u00a0tuberculosis|E\.\u00a0coli|B\.\u00a0subtilis|Streptococcus|Staphylococcus|Penicillium|Streptomyces)/g,'<tspan font-style="italic">$1</tspan>');

function titlePlateQuad(n,o,l1,l2){
  const out=titlePlate(n,{...o,name:'__QUAD__'});
  const mx=n?180:130, my=n?118:132, k=n?.8:.95, y1=my+112*k+20, y2=my+112*k+38;
  let s=out.s.replace(`<text x="${mx}" y="${y1}" class="cname mid f14">__QUAD__</text>`,
    T(mx,y1,l1,'cname mid f14')+T(mx,y1+17,l2,'cname mid f14'))
    .replace(`<text x="${mx}" y="${y2}" class="note mid f12">${o.dates}</text>`,
    T(mx,y2+17,o.dates,'note mid f12'));
  const m=out.vb.split(' '), H=Math.max(+m[3],Math.ceil(y2+34));
  return {vb:`0 0 ${m[2]} ${H}`,s};
}

function scAH1(n){
  return titlePlateQuad(n,{
    dates:'1909–1952',glasses:true,
    q:'Can a molecule kill bacteria inside a living patient without poisoning the patient’s own cells?',
    belief:'Antiseptics such as carbolic acid or bichloride of mercury coagulated germ and host tissues alike. Internal disinfection of the bloodstream was widely judged chemically impossible.',
    items:[
      'Ehrlich & Hata’s Salvarsan (606), 1909',
      'Prontosil, sulfanilamide & PABA, 1935',
      'Fleming’s 1928 mould plate',
      'Oxford extraction & 1940 mouse trial',
      'Schatz, Waksman & the soil screen'
    ]
  },'Ehrlich, Fleming,','Florey & Waksman');
}

/* Plate 2: Ehrlich & Hata (1909-1910) — selective staining -> systematic arsenical library -> 606 Salvarsan */
function scAH2(n){
  let s='';
  const x0=n?18:28;
  /* Left: Selective staining + chemical series 1 -> 418 -> 606 */
  s+=G('a-fade',0,
    T(x0,24,'Selective affinity → compound 606','cname start f14')
    /* host cell unstained, spirochaetes stained blue */
    +`<ellipse cx="${x0+62}" cy="84" rx="48" ry="30" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.2"/>`
    +`<circle cx="${x0+46}" cy="84" r="11" fill="${PAL.sand}" stroke="${INK}" stroke-width=".9"/>`
    +T(x0+62,128,'host cell spared','note mid f11')
    +`<path d="M${x0+130} 66 q5 -8 10 0 t10 0 t10 0 t10 0" stroke="${BLUE}" stroke-width="2.4" fill="none"/>`
    +`<path d="M${x0+134} 94 q5 -8 10 0 t10 0 t10 0 t10 0" stroke="${BLUE}" stroke-width="2.4" fill="none"/>`
    +T(x0+154,128,'spirochaetes bound','note mid f11')
  );

  /* Right/Below: Atoxyl -> hundreds of organoarsenicals -> #606 Salvarsan (1909-10) */
  const N=n?{
    a:{x:180,y:170,w:230,t:'Atoxyl (arsenical lead)|toxic to optic nerve',f:CAT[5]},
    b:{x:180,y:236,w:230,t:'605 systematic analogues|Ehrlich & Bertheim',f:CAT[2]},
    c:{x:180,y:304,w:250,t:'#606 Salvarsan (1909–10)|Hata cures rabbit syphilis',f:CAT[1]}
  }:{
    a:{x:334,y:62,w:170,t:'Atoxyl lead|optic toxicity',f:CAT[5]},
    b:{x:532,y:62,w:176,t:'Derivatives 1–605|chemical library',f:CAT[2]},
    c:{x:434,y:146,w:280,t:'Compound 606 (Salvarsan, 1909–10)|Hata clears Treponema pallidum',f:CAT[1]}
  };
  const E=n?[
    ['a','b','modify As ring',{side:1}],
    ['b','c','screen in rabbits',{side:1,blue:1}]
  ]:[
    ['a','b','modify',{side:-1}],
    ['b','c','',{blue:1}]
  ];
  s+=G('a-fade',.5,flow(N,E)+(n?'':T(520,108,'Hata’s rabbit assay','note start f11')));

  const by=n?358:204;
  const b=bullets(n?20:24,by,[
    ['From dyes to magic bullets','Paul Ehrlich noticed that aniline dyes colour specific bacteria while leaving adjacent host cells clear. If a toxin were aimed with the same chemical selectivity, it could act as a Zauberkugel (magic bullet).'],
    ['Compound 606, 1909–1910','After Alfred Bertheim solved Atoxyl’s true aminophenylarsonic structure, Ehrlich’s team synthesised hundreds of derivatives until Sahachiro Hata proved in 1909 that number 606 (Salvarsan) cured experimental Treponema pallidum infection.']
  ],n?43:86,{d0:.9,gap:24});
  return {vb:n?slim(b.y):wide(b.y),s:s+b.s};
}

/* Plate 3: Domagk's Prontosil puzzle (1932-1935) solved by Tréfouël, Nitti & Bovet (Nov 1935) */
function scAH3(n){
  let s='';
  const c1=n?90:142, c2=n?264:380, y0=74;
  /* Top left: Agar dish with Streptococcus + red Prontosil drop -> FAILS in vitro */
  const cols=colonySet(20,9,36);
  s+=G('a-fade',0,
    T(c1,24,'In an agar dish','cname mid f13')
    +dish(c1,y0,38,cols)
    +`<circle cx="${c1}" cy="${y0}" r="8" fill="${PAL.rose}" stroke="${INK}" stroke-width=".9"/>`
    +T(c1,y0+54,'Prontosil: dense growth','lab mid f11')
    +Tc(c1,y0+70,'✕ inactive in vitro',RED,10,'mono mid','600')
  );
  /* Top right: Infected mouse + Prontosil -> CURES in vivo! */
  s+=G('a-fade',.4,
    T(c2,24,'In mice (1932)','cname mid f13')
    +syringe(c2-52,y0-12,30)+mouse(c2+18,y0-8,.95,{dead:false})
    +mouse(c2+18,y0+22,.82,{dead:true})
    +T(c2,y0+54,'+ Prontosil: all survive','lab mid f11')
    +T(c2,y0+70,'untreated controls: die','note mid f11')
  );

  /* Bottom/Right: Institut Pasteur Nov 1935 cleavage of azo bond -> active sulfanilamide */
  const py=n?178:174, x0=n?20:28, w=n?320:584;
  s+=G('a-fade',.8,
    box(x0,py,w,64,PAL.cream,4)
    +T(x0+12,py+20,n?'Pasteur cleavage (Tréfouël, Nov 1935)':'Institut Pasteur solution (Tréfouël, Nitti & Bovet, Nov 1935)','cname start '+(n?'f12':'f13'))
    +box(x0+12,py+30,n?88:124,24,PAL.rose,3)+Tc(x0+(n?56:74),py+46,'Prontosil',INK,11,'mono mid','600')
    +arw(x0+(n?104:142),py+42,x0+(n?162:228),py+42,{blue:1})
    +T(x0+(n?133:185),py+35,'host –N=N– cut','note mid f10')
    +box(x0+(n?168:236),py+30,n?138:176,24,PAL.blue,3)+Tc(x0+(n?237:324),py+46,'sulfanilamide',INK,11,'mono mid','600')
  );
  if(!n)s+=T(424,py+46,'active in dish & patient!','lab start f12');

  const by=n?264:262;
  const p=para(n?20:24,by,'Gerhard Domagk found in December 1932 (published 1935; 1939 Nobel Prize) that the red azo dye Prontosil rescued mice from lethal Streptococcus infection despite doing nothing on agar. Months later the Pasteur team proved Prontosil is a prodrug: metabolic cleavage frees colourless, off-patent sulfanilamide.',n?48:90,'note start f13',17,1.1);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:s+p.s};
}

/* Plate 4: Woods & Fildes (1940) — PABA antimetabolite inhibition of bacterial folate synthesis */
function scAH4(n){
  const N=n?{
    p:{x:110,y:52,w:150,t:'PABA + pteridine',f:CAT[5]},
    e:{x:110,y:134,w:176,t:'dihydropteroate|synthase (FolP)',f:CAT[0]},
    f:{x:110,y:218,w:166,t:'tetrahydrofolate|(THF coenzyme)',f:CAT[1]},
    d:{x:110,y:292,w:166,t:'dTMP & purines|DNA synthesis',f:CAT[2]}
  }:{
    p:{x:94,y:116,w:136,t:'PABA +|pteridine',f:CAT[5]},
    e:{x:268,y:116,w:152,t:'dihydropteroate|synthase',f:CAT[0]},
    f:{x:442,y:116,w:140,t:'tetrahydro-|folate (THF)',f:CAT[1]},
    d:{x:574,y:116,w:100,t:'dTMP &|DNA',f:CAT[2]}
  };
  const E=[['p','e',''], ['e','f',''], ['f','d','']];
  let s=G('a-fade',0,
    T(n?20:24,22,n?'Bacterial folate synthesis (1940)':'Bacteria synthesise folate de novo (Woods & Fildes, 1940)','cname start '+(n?'f13':'f14'))
    +flow(N,E)
  );
  /* Sulfanilamide inhibition T-bar onto dihydropteroate synthase */
  s+=G('a-fade',.4,
    n?inh(248,134,204,134,{drug:'sulfanilamide',dx:4})
     :inh(268,62,268,90,{drug:'sulfanilamide (PABA mimic)',dy:-2})
  );

  /* Human contrast band */
  const hy=n?332:172, x0=n?20:24, w=n?320:592;
  s+=G('a-fade',.7,
    box(x0,hy,w,54,PAL.green,4)
    +T(x0+12,hy+21,'Why human cells are spared','lab start f13')
    +T(x0+12,hy+39,n?'Humans lack FolP & import dietary folate':'Human cells lack dihydropteroate synthase and import preformed folate (vitamin B₉)','note start f12')
  );

  const b=bullets(n?20:24,hy+78,[
    ['Competitive antimetabolite','Donald Woods and Paul Fildes showed in 1940 that sulfanilamide mimics para-aminobenzoic acid (PABA). Adding excess PABA outcompetes the drug and restores bacterial growth.'],
    ['Selective metabolic target','Because mammals obtain folic acid from food rather than building it from PABA, blocking FolP starves bacteria of DNA precursors without touching a human enzyme.']
  ],n?43:86,{d0:1,gap:24});
  return {vb:n?slim(b.y):wide(b.y),s:s+b.s};
}

/* Plate 5: Alexander Fleming's St Mary's Staphylococcus plate (September 1928) */
function scAH5(n){
  let s='';
  const cx=n?180:158, cy=124, R0=88;
  /* Custom recreation of Fleming's Sept 1928 plate: large Penicillium colony near top, clear halo, ghost colonies, dense Staphylococcus below */
  let p=dish(cx,cy,R0,[],{agar:AGAR});
  /* Large white/blue-green Penicillium mould pad near top */
  p+=`<ellipse cx="${cx-6}" cy="${cy-50}" rx="30" ry="20" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.1"/>`
    +`<ellipse cx="${cx-6}" cy="${cy-50}" rx="20" ry="13" fill="${PAL.teal}" stroke="${INK}" stroke-width=".7"/>`;
  /* Faint translucent ghost colonies at edge of inhibition zone */
  [[-46,-6,3.2],[-18,-4,3],[14,-6,3.1],[40,-10,3.3],[-32,8,3.4],[2,6,3.2],[30,8,3.5]].forEach(c=>{
    p+=`<circle cx="${cx+c[0]}" cy="${cy+c[1]}" r="${c[2]}" fill="${COLC}" fill-opacity=".25" stroke="${INK}" stroke-width=".5" stroke-dasharray="1.5 1.5"/>`;
  });
  /* Healthy golden Staphylococcus colonies in lower half far from mould */
  [[-52,24,4.4],[-28,28,4.6],[-2,26,4.5],[24,25,4.7],[50,22,4.3],[-40,46,4.8],[-14,48,4.6],[14,46,4.9],[38,44,4.5],[-22,64,4.4],[8,66,4.7],[28,60,4.2]].forEach(c=>{
    p+=`<circle cx="${cx+c[0]}" cy="${cy+c[1]}" r="${c[2]}" fill="${COLC}" stroke="${INK}" stroke-width=".6"/>`;
  });
  s+=G('a-fade',0,
    T(cx,24,'St Mary’s plate, Sept 1928','cname mid f13')
    +p
    +T(cx-6,cy-74,'Penicillium mould','note mid f11 halo')
    +T(cx+4,cy-20,'clear lysis zone','mono mid f10 halo')
    +T(cx,cy+R0+18,'Staphylococcus colonies below','note mid f11')
  );

  const it=[
    ['Spoiled plate, sharp eye','Returning to St Mary’s Hospital in September 1928, Alexander Fleming noticed a stray Penicillium colony (now typed as P. rubens) surrounded by staphylococcal colonies turning transparent and lysing.'],
    ['Why it stalled for a decade','Penicillin’s strained β-lactam ring broke down whenever chemists boiled or evaporated water extracts, leaving Fleming to use crude “mould juice” mainly as a selective reagent on agar plates.']
  ];
  const b=n?bullets(20,cy+R0+44,it,43,{d0:.6,gap:24}):bullets(286,44,it,40,{d0:.6,gap:26});
  return {vb:n?slim(b.y):wide(Math.max(b.y,cy+R0+34)),s:s+b.s};
}

/* Plate 6: Oxford team (Florey, Chain & Heatley, 1939-1940) — pH back-extraction + 25 May 1940 8-mouse trial */
function scAH6(n){
  let s='';
  /* Left: Heatley & Chain cold pH-shifted amyl-acetate/water back-extraction */
  const N=n?{
    a:{x:180,y:38,w:304,t:'Chilled filtrate at pH 2|extract into amyl acetate',f:CAT[2]},
    b:{x:180,y:106,w:304,t:'Back into water at pH 6.8|freeze-dry to stable powder',f:CAT[0]}
  }:{
    a:{x:148,y:64,w:244,t:'Cold filtrate at pH 2|into amyl acetate',f:CAT[2]},
    b:{x:148,y:144,w:244,t:'Back into water pH 6.8|freeze-dry stable salt',f:CAT[0]}
  };
  s+=G('a-fade',0,flow(N,[['a','b','Heatley counter-current',{side:1,blue:1}]]));

  /* Right/Below: Saturday 25 May 1940 — 8 mice infected with Streptococcus pyogenes */
  const rx=n?18:312, ry=n?158:26, rw=n?324:304;
  let mice='';
  for(let i=0;i<4;i++){
    mice+=mouse(rx+42+i*64,ry+56,.78,{dead:false});
    mice+=mouse(rx+42+i*64,ry+118,.78,{dead:true});
  }
  s+=G('a-fade',.5,
    box(rx,ry,rw,152,PAL.cream,4)
    +T(rx+12,ry+20,'Oxford trial · 25 May 1940 (8 mice)','cname start f13')
    +mice
    +T(rx+12,ry+82,'4 given penicillin: all 4 survive','lab start f12')
    +Tc(rx+12,ry+142,'4 untreated controls: all dead in 17 h',RED,11,'note start')
  );

  const by=n?334:204;
  const b=bullets(n?20:24,by,[
    ['Solving chemical instability','At Oxford in 1939–40 Howard Florey, Ernst Chain and Norman Heatley shuttled chilled penicillin between organic solvent at pH 2 and neutral water, then lyophilised it before the ring could hydrolyse.'],
    ['From mice to patients','All four treated mice survived a lethal Streptococcus pyogenes dose on 25 May 1940. Human trials in early 1941 showed dramatic recoveries—but exhausted Oxford’s entire bedpan supply within days.']
  ],n?43:86,{d0:.9,gap:24});
  return {vb:n?slim(b.y):wide(b.y),s:s+b.s};
}

/* Plate 7: Peoria USDA deep-tank scale-up, corn-steep liquor & Mary Hunt's cantaloupe strain */
function scAH7(n){
  let s='';
  const fx=n?86:112, fy=40;
  /* Aerated submerged deep-tank fermenter drawing */
  s+=G('a-fade',0,
    T(fx,24,'Aerated deep tank','cname mid f13')
    +`<rect x="${fx-48}" y="${fy+8}" width="96" height="126" rx="14" fill="${GLASSF}" stroke="${GLASSE}" stroke-width="1.6"/>`
    +`<rect x="${fx-46}" y="${fy+34}" width="92" height="98" rx="10" fill="${BROTH}"/>`
    /* stirrer shaft + impeller blades + sterile air sparger bubbles */
    +ln(fx,fy-4,fx,fy+112,INK,2)
    +`<rect x="${fx-24}" y="${fy+66}" width="48" height="6" rx="2" fill="${INK}"/>`
    +`<rect x="${fx-24}" y="${fy+98}" width="48" height="6" rx="2" fill="${INK}"/>`
    +[[-26,118],[-12,86],[14,114],[24,80],[-8,52],[18,54]].map(p=>`<circle cx="${fx+p[0]}" cy="${fy+p[1]}" r="3" fill="#FFF" stroke="${GLASSE}" stroke-width=".8"/>`).join('')
    +T(fx,fy+152,'sterile air + impeller','note mid f11')
  );

  /* Yield progression bar chart (units/mL) */
  const hx=n?20:226, hy=n?216:36, hw=n?320:390;
  const hb=hbars(n,hx,hy+22,hw,[
    ['Fleming (1929)',4,PAL.sand,'~2–4 u/mL'],
    ['Corn-steep med.',40,PAL.teal,'~40 u/mL'],
    ['Cantaloupe 1951',250,PAL.blue,'~250 u/mL'],
    ['UV mutant Q-176',1800,PAL.green,'>1,500 u/mL']
  ],{max:1900,lw:n?124:146,vw:76,bh:18,gap:14});
  s+=G('a-fade',.5,T(hx,hy,'Penicillin yield leaps (1929–1945)','cname start f13')+hb.s);

  const by=n?hb.y+18:218;
  const p=para(n?20:24,by,'In July 1941 Florey and Heatley brought their mould to the USDA laboratory in Peoria, Illinois. Andrew Moyer’s corn-steep liquor medium, Mary Hunt’s 1943 mouldy-cantaloupe Penicillium chrysogenum and X-ray/UV mutagenesis scaled output to 650 billion units a month by 1945, the year Dorothy Hodgkin solved the β-lactam crystal structure.',n?48:90,'note start f13',17,1);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:s+p.s};
}

/* Plate 8: Schatz & Waksman (1943-1944) — systematic Streptomyces soil screen & streptomycin */
function scAH8(n){
  let s='';
  const cx=n?180:152, cy=118, R0=84;
  /* Waksman-Schatz cross-streak agar antagonism assay */
  let d=dish(cx,cy,R0,[],{agar:AGAR});
  /* Vertical Streptomyces griseus streak on left of dish */
  d+=`<rect x="${cx-48}" y="${cy-60}" width="14" height="120" rx="6" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.1"/>`;
  /* Four perpendicular test bacteria: 3 inhibited (wide clear gap!), 1 resistant */
  const tests=[
    [-38,'E. coli',42,PAL.blue],
    [-12,'B. subtilis',48,PAL.teal],
    [14,'M. tuberculosis',46,PAL.gold],
    [40,'resistant control',4,PAL.rose]
  ];
  tests.forEach(t=>{
    const sx=cx-30+t[2], ex=cx+58;
    d+=`<rect x="${sx}" y="${cy+t[0]-4}" width="${ex-sx}" height="8" rx="3" fill="${t[3]}" stroke="${INK}" stroke-width=".8"/>`;
  });
  s+=G('a-fade',0,
    T(cx,22,'Cross-streak soil screen, 1943','cname mid f13')
    +d
    +T(cx-41,cy+74,'S. griseus','note mid f10 halo')
    +T(cx+18,cy+2,'M. tuberculosis','note mid f10 halo')
  );

  const it=[
    ['Turning chance into a platform','Penicillin missed Gram-negative rods and Mycobacterium tuberculosis. At Rutgers, Selman Waksman and PhD student Albert Schatz systematically cross-streaked hundreds of soil actinomycetes against live pathogens.'],
    ['Streptomycin, October 1943','Schatz isolated streptomycin from Streptomyces griseus (published January 1944). It became the first effective cure for tuberculosis and was validated in the landmark 1948 British MRC randomised trial.']
  ];
  const b=n?bullets(20,cy+R0+34,it,43,{d0:.6,gap:24}):bullets(274,40,it,41,{d0:.6,gap:26});
  return {vb:n?slim(b.y):wide(Math.max(b.y,cy+R0+28)),s:s+b.s};
}

/* Plate 9: Interactive predictPlate — Selective toxicity & resistance across the 4 classic discoveries */
const HUNTTEST={
  dh:126,dhn:126,
  hyps:[
    ['General protoplasmic poison','General poison'],
    ['Arouses host immunity only','Host immunity'],
    ['Hits a bacterial-only target','Selective lock']
  ],
  conds:[
    {
      n:'Prontosil vs sulfanilamide',
      d:'Tréfouël et al. (1935): compare intact red Prontosil against its host-cleaved fragment sulfanilamide on Streptococcus in minimal medium.',
      draw:(cx,y)=>dish(cx-68,y+56,34,colonySet(14,4,32))+T(cx-68,y+104,'Prontosil','note mid f11')+arw(cx-24,y+56,cx+18,y+56,{blue:1})+dish(cx+68,y+56,34,[])+T(cx+68,y+104,'sulfanilamide','note mid f11'),
      pred:[
        ['both poison all cells','corrosive to germs and host'],
        ['neither works in dish','no phagocytes on agar'],
        ['fragment halts growth','prodrug frees FolP inhibitor']
      ],
      obs:['fragment halts growth','sulfanilamide works directly in vitro'],
      note:'Tréfouël’s cleavage discovery defeated the belief (championed by Almroth Wright) that internal drugs could work only by stimulating host immunity.'
    },
    {
      n:'Sulfanilamide + PABA rescue',
      d:'Woods and Fildes (1940): supplement minimal broth containing bacteriostatic sulfanilamide with trace para-aminobenzoic acid (PABA).',
      draw:(cx,y)=>tube(cx-54,y+96,{h:68,w:20,turbid:0})+T(cx-54,y+112,'+ sulfa','note mid f11')+Tc(cx,y+56,'+ PABA',BLUE,11,'mono mid','600')+arw(cx-26,y+64,cx+26,y+64,{blue:1})+tube(cx+54,y+96,{h:68,w:20,turbid:1})+T(cx+54,y+112,'rescued','note mid f11'),
      pred:[
        ['stays dead','coagulated proteins stay dead'],
        ['no change in broth','no immune cells present'],
        ['PABA restores growth','outcompetes drug at FolP']
      ],
      obs:['PABA restores growth','competitive metabolic rescue'],
      note:'Competitive reversal by the natural substrate proved sulfanilamide binds one specific active site absent from human cells.'
    },
    {
      n:'Penicillin: wall vs WBCs',
      d:'Oxford team (1940): expose dividing staphylococci and human white blood cells to purified penicillin.',
      draw:(cx,y)=>coccus(cx-78,y+54,11,{fill:PAL.gold})+Tc(cx-78,y+58,'✕',RED,14,'mono mid','600')+T(cx-78,y+88,'lysed wall','note mid f11')+`<ellipse cx="${cx+58}" cy="${y+54}" rx="28" ry="18" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.2"/><circle cx="${cx+52}" cy="${y+54}" r="7" fill="${PAL.blue}"/>`+mark(cx+98,y+54,true,7)+T(cx+58,y+88,'leucocyte fine','note mid f11'),
      pred:[
        ['kills leucocytes too','poisons both membranes'],
        ['fails without serum','needs whole host response'],
        ['lyses bacteria only','blocks peptidoglycan cross-links']
      ],
      obs:['lyses bacteria only','leucocytes survive 500× dose'],
      note:'Human cells build zero peptidoglycan, giving β-lactams an extraordinary therapeutic window against dividing bacteria.'
    },
    {
      n:'β-lactamase & 30S mutants',
      d:'Test Abraham and Chain’s 1940 E. coli extract on penicillin, or a single rpsL (30S ribosome) mutant of M. tuberculosis on streptomycin.',
      draw:(cx,y)=>ribosome(cx-76,y+64,.36,{mrna:true,sites:false})+Tc(cx-76,y+106,'30S rpsL mutant',INK,10,'mono mid','600')+inh(cx+66,y+56,cx+16,y+56,{drug:'streptomycin'})+Tc(cx+41,y+38,'✕ blocked',RED,10,'mono mid','600'),
      pred:[
        ['no single-gene escape','bulk damage cannot be dodged'],
        ['host state decides','bacterial mutant irrelevant'],
        ['drug-specific escape','enzyme or 30S lock altered']
      ],
      obs:['drug-specific escape','resistant to one class only'],
      note:'Precise molecular locks invite precise resistance keys: β-lactamases cleave the β-lactam ring, and single 30S mutations shed streptomycin during monotherapy.'
    }
  ]
};
let huntSel=0;
function scAH9(n){return predictPlate(n,HUNTTEST,huntSel);}

/* Plate 10: The 1940-1962 Golden Age vs the post-1987 discovery void */
function scAH10(n){
  let s='';
  const x0=n?20:28, w=n?320:584;
  /* Timeline bar of antibiotic class discovery eras */
  const y0=46;
  s+=G('a-fade',0,
    T(x0,24,n?'Golden Age to discovery void':'Clinical antibiotic classes: Golden Age to discovery void','cname start '+(n?'f13':'f14'))
    +box(x0,y0,w*0.24,42,PAL.blue,3)
    +Tc(x0+w*0.12,y0+18,'1910–35',INK,10,'mono mid','600')
    +T(x0+w*0.12,y0+34,n?'606, sulfa':'Salvarsan, sulfa','note mid f10')
    +box(x0+w*0.26,y0,w*0.42,42,PAL.green,3)
    +Tc(x0+w*0.47,y0+18,n?'1940–1962':'1940–1962 Golden Age',INK,11,'mono mid','600')
    +T(x0+w*0.47,y0+34,n?'Golden Age':'β-lactams to quinolones','note mid f10')
    +box(x0+w*0.70,y0,w*0.30,42,PAL.sand,3)
    +Tc(x0+w*0.85,y0+18,'post-1987',INK,10,'mono mid','600')
    +T(x0+w*0.85,y0+34,n?'void':'discovery void','note mid f10')
  );

  const rows=[
    ['1940–1952','Penicillin, streptomycin, chloramphenicol, tetracyclines (Duggar, 1948), erythromycin'],
    ['1953–1962','Vancomycin, rifamycins, metronidazole, nalidixic acid (quinolones), trimethoprim'],
    ['1963–1987','Rediscovery bottleneck in random soil screens; lipopeptides (daptomycin) & oxazolidinones'],
    ['Post-1987','Global plasmid resistance surges while new Gram-negative classes stall; genome mining & uncultured-soil chips reopen the hunt']
  ];
  const tb=wtable(n,['Era','Major classes & turning points'],rows,n?[[18,11],[106,33]]:[[28,14],[144,68]],{y0:118,d0:.4,R:n?344:612});
  return {vb:n?slim(tb.y+10):wide(tb.y+12),s:s+tb.s};
}

const S=[
  {p:1,title:'Ehrlich, Fleming, Florey & Waksman',draw:scAH1,text:'Before 1909 every known antiseptic poisoned human tissue faster than it cleared a bloodstream infection. Over four decades four distinct strategies—organochemical synthesis, prodrug metabolism, rescuing a labile fungal metabolite and systematic soil screening—created modern antimicrobial therapy.'},
  {p:1,title:'Ehrlich, Hata and compound 606',draw:scAH2,text:'Inspired by dyes that stained bacteria while leaving host cells clear, Paul Ehrlich and Alfred Bertheim modified the arsenical Atoxyl across hundreds of analogues. In 1909 Sahachiro Hata showed that compound 606, marketed in 1910 as Salvarsan, cured Treponema pallidum syphilis in rabbits: the first magic bullet.'},
  {p:1,title:'Domagk’s Prontosil paradox, 1932–1935',draw:scAH3,text:'At Bayer in 1932 Gerhard Domagk found that the red azo dye Prontosil saved mice from lethal streptococcal sepsis yet left the same streptococci unharmed on an agar dish. In November 1935 Jacques and Thérèse Tréfouël, Federico Nitti and Daniel Bovet solved the riddle: the host cleaves Prontosil to release active sulfanilamide.'},
  {p:1,title:'Woods, Fildes and folate antagonism',draw:scAH4,text:'In 1940 Donald Woods and Paul Fildes explained why sulfanilamide spares human cells. Sulfanilamide is a steric mimic of para-aminobenzoic acid (PABA) that blocks bacterial dihydropteroate synthase; human cells lack the enzyme altogether and import preformed dietary folate instead.'},
  {p:2,title:'Fleming’s mould plate, September 1928',draw:scAH5,text:'At St Mary’s Hospital in September 1928 Alexander Fleming spotted a contaminant Penicillium colony dissolving nearby Staphylococcus colonies on a benchtop agar plate. Because penicillin hydrolysed rapidly during chemical concentration, crude filtrate remained a laboratory curiosity for ten years.'},
  {p:2,title:'Oxford extraction and the May 1940 mice',draw:scAH6,text:'In 1939 Howard Florey, Ernst Chain and Norman Heatley revived penicillin at Oxford, inventing a chilled pH-switch extraction between amyl acetate and neutral water followed by freeze-drying. On Saturday 25 May 1940 all four penicillin-treated mice survived lethal Streptococcus pyogenes while all four controls died overnight.'},
  {p:2,title:'Peoria deep tanks and a cantaloupe, 1941–1945',draw:scAH7,text:'With wartime Britain bombarded, Florey and Heatley carried their strain to Peoria, Illinois in July 1941. Aerated submerged fermenters, corn-steep liquor, Mary Hunt’s mouldy-cantaloupe Penicillium chrysogenum and UV mutagenesis multiplied yields nearly a thousand-fold in time for D-Day in 1944.'},
  {p:3,title:'Schatz, Waksman and streptomycin, 1943–1944',draw:scAH8,text:'Where Fleming met an accidental mould, Selman Waksman and graduate student Albert Schatz built a deliberate screening engine out of soil actinomycetes. In October 1943 Schatz isolated streptomycin from Streptomyces griseus—the first antibiotic to cure Mycobacterium tuberculosis.'},
  {p:3,title:'Selective locks and resistance keys',chips:'hunt',draw:scAH9,text:'Compare three hypotheses across four landmark tests. Antibiotics spare the host because they jam bacterial-only structures—folate synthase, peptidoglycan transpeptidases and the 70S ribosome—and that very molecular precision allows single enzymes or point mutations to confer resistance.'},
  {p:3,title:'The Golden Age and the discovery void',draw:scAH10,text:'Waksman’s soil platform unleashed a twenty-year Golden Age (1940–1962) that delivered most clinical antibiotic classes still prescribed today. By the late 1980s random soil screens hit severe rediscovery diminishing returns just as plasmid-borne resistance spread worldwide, framing today’s search for new antimicrobials.'}
];
S.forEach(sc=>{const d=sc.draw;sc.draw=n=>{const o=d(n);return {vb:o.vb,s:ITAL(o.s)};};});
const CHIPS={hunt:{list:['1. Prontosil cut','2. + PABA rescue','3. Wall vs WBC','4. Resistance keys'],get:()=>huntSel,set:k=>huntSel=k}};
