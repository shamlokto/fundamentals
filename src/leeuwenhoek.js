/*META
{"title":"Leeuwenhoek and the First Microscopes","eyebrow":"History · an animated primer","h1":"A Delft draper grinds a tiny glass bead and discovers an invisible living world","parts":["Two microscopes","Animalcules","Spontaneous generation"],"foot":"Optics, vessels and animalcules are schematic. Dates and letter numbers follow Clifford Dobell’s Antony van Leeuwenhoek and his “Little Animals” (1932) and the Philosophical Transactions of the Royal Society.","description":"Robert Hooke’s Micrographia (1665), Antonie van Leeuwenhoek’s single-lens brass microscopes, Berkelse Meer protists (1674), pepper-infusion bacteria (1676), Royal Society replication (1677), dental plaque animalcules (1683), Needham versus Spallanzani (1748–1776), and Lister’s 1830 achromatic lenses."}
META*/
const NBSP='\u00a0';
const ITAL=s=>s.replace(/(Micrographia|Mucor|Spirogyra|Giardia|Vorticella|Bacillus|Philosophical\u00a0Transactions)/g,'<tspan font-style="italic">$1</tspan>');

function scVH1(n){
  return titlePlate(n,{
    name:'Antonie van Leeuwenhoek',dates:'1632–1723',glasses:false,
    q:'What lives in a drop of water too small for the naked eye?',
    belief:'Living creatures were thought to end at cheese mites, fleas and mould. Putrefaction and stagnant water were widely assumed to breed tiny worms spontaneously from decaying matter.',
    items:[
      'Hooke’s compound microscope, 1665',
      'Leeuwenhoek’s single glass bead',
      'Lake protists & pepper bacteria, 1676',
      'Royal Society check & dental plaque',
      'Needham, Spallanzani & Lister’s lens'
    ]
  });
}

/* Plate 2: Hooke's Micrographia (1665) — compound tube + cork cells + Mucor sporangia */
function scVH2(n){
  let s='';
  const tx=n?104:116, ty=36;
  /* Hooke's inclined leather-and-brass compound tube with two uncorrected lenses */
  s+=G('a-fade',0,
    T(tx,22,'Hooke’s tube (~30×)','cname mid f13')
    +`<rect x="${tx-22}" y="${ty}" width="44" height="18" rx="3" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.2"/>`
    +`<rect x="${tx-28}" y="${ty+18}" width="56" height="92" rx="4" fill="${PAL.sand}" stroke="${INK}" stroke-width="1.3"/>`
    +`<rect x="${tx-16}" y="${ty+110}" width="32" height="24" rx="3" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.2"/>`
    +`<ellipse cx="${tx}" cy="${ty+16}" rx="18" ry="4.5" fill="${GLASSF}" stroke="${GLASSE}" stroke-width="1.2"/>`
    +`<ellipse cx="${tx}" cy="${ty+130}" rx="11" ry="3.5" fill="${GLASSF}" stroke="${GLASSE}" stroke-width="1.2"/>`
    +`<path d="M${tx-9} ${ty+130} L${tx-15} ${ty+16} M${tx+9} ${ty+130} L${tx+15} ${ty+16}" stroke="${BLUE}" stroke-width="1" stroke-dasharray="3 2"/>`
    +`<path d="M${tx} ${ty+162} L${tx-9} ${ty+130} M${tx} ${ty+162} L${tx+9} ${ty+130}" stroke="${BLUE}" stroke-width="1.1"/>`
    +`<rect x="${tx-24}" y="${ty+162}" width="48" height="6" rx="2" fill="${PAL.grey}" stroke="${INK}" stroke-width="1"/>`
    +T(tx+34,ty+19,'eyepiece','note start f11')
    +T(tx+24,ty+133,'objective','note start f11')
    +T(tx,ty+184,'specimen stage','note mid f11')
  );
  /* Two circular fields from Micrographia: cork "cells" and Mucor mould */
  const fx1=n?264:296, fx2=n?264:496, fy1=n?92:114, fy2=n?232:114, R0=n?50:62;
  let cork=`<circle cx="${fx1}" cy="${fy1}" r="${R0}" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.5"/>`;
  for(let r=-2;r<=2;r++)for(let c=-2;c<=2;c++){
    const hx=fx1+c*16+(r%2?8:0), hy=fy1+r*14;
    if(Math.hypot(hx-fx1,hy-fy1)<R0-11)cork+=`<rect x="${hx-6}" y="${hy-5}" width="12" height="10" rx="2" fill="none" stroke="${INK}" stroke-width="1"/>`;
  }
  s+=G('a-fade',.4,cork+T(fx1,fy1+R0+18,'cork “cells” (walls)','note mid f12'));

  let muc=`<circle cx="${fx2}" cy="${fy2}" r="${R0}" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.5"/>`
    +`<path d="M${fx2-R0+14} ${fy2+26} H${fx2+R0-14}" stroke="${BROWN}" stroke-width="2.4"/>`;
  [[-22,-12,8],[0,-22,10],[22,-8,7]].forEach(p=>{
    muc+=`<path d="M${fx2+p[0]*.7} ${fy2+26} Q${fx2+p[0]} ${fy2+6} ${fx2+p[0]} ${fy2+p[1]}" stroke="${INK}" stroke-width="1.3" fill="none"/>`
      +`<circle cx="${fx2+p[0]}" cy="${fy2+p[1]}" r="${p[2]}" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.1"/>`;
  });
  s+=G('a-fade',.8,muc+T(fx2,fy2+R0+18,'Mucor mould sporangia','note mid f12'));

  const by=n?316:244;
  const b=bullets(n?20:24,by,[
    ['Micrographia, 1665','Robert Hooke astonished London with copperplates of flea bristles, Mucor mould stalks and dead cork chambers, which he named “cells”.'],
    ['Stacked aberrations','Two uncorrected glass lenses multiplied spherical and chromatic blur above ~30–50×, leaving bacteria (1–2 µm) below Hooke’s resolution limit.']
  ],n?43:86,{d0:1.1,gap:24});
  return {vb:n?slim(b.y):wide(b.y),s:s+b.s};
}

/* Plate 3: Leeuwenhoek's brass paddle microscope + short-focal-length ray optics */
function scVH3(n){
  let s='';
  const px=n?92:130, py=34;
  /* Brass paddle front/side schematic */
  s+=G('a-fade',0,
    T(px,22,'Brass paddle (~7 cm)','cname mid f13')
    +`<rect x="${px-40}" y="${py+6}" width="80" height="122" rx="7" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.5" class="tint"/>`
    +[[-30,16],[30,16],[-30,118],[30,118]].map(p=>`<circle cx="${px+p[0]}" cy="${py+p[1]}" r="2.4" fill="${INK}"/>`).join('')
    +`<circle cx="${px}" cy="${py+42}" r="9" fill="${GLASSF}" stroke="${INK}" stroke-width="1.4"/>`
    +`<circle cx="${px}" cy="${py+42}" r="3.5" fill="#FFF" stroke="${GLASSE}" stroke-width="1"/>`
    /* specimen bracket + spike + focusing screws */
    +`<rect x="${px-14}" y="${py+74}" width="28" height="12" rx="2" fill="${PAL.sand}" stroke="${INK}" stroke-width="1.1"/>`
    +`<path d="M${px} ${py+74} V${py+48}" stroke="${INK}" stroke-width="2"/>`
    +`<circle cx="${px}" cy="${py+46}" r="2.4" fill="${PAL.teal}" stroke="${INK}" stroke-width=".8"/>`
    +`<rect x="${px-4}" y="${py+86}" width="8" height="58" rx="2" fill="${PAL.grey}" stroke="${INK}" stroke-width="1"/>`
    +`<rect x="${px+16}" y="${py+77}" width="36" height="6" rx="2" fill="${PAL.grey}" stroke="${INK}" stroke-width="1"/>`
    +T(px+48,py+45,'1–2 mm lens','note start f11')
    +T(px+56,py+84,'focus screw','note start f11')
    +T(px,py+162,'height screw','note mid f11')
  );

  /* Ray diagram of tiny high-curvature single bead */
  const rx0=n?20:300, ry0=n?236:40, rw=n?320:316, rh=136, cy=ry0+70;
  const lx=rx0+rw*0.48, sx=lx-34, ex=lx+68;
  s+=G('a-fade',.5,
    T(rx0+rw/2,ry0-10,'Single-bead ray path (200–270×)','cname mid f13')
    +ln(rx0+16,cy,rx0+rw-16,cy,'#6A5B47',.9,'3 3')
    /* tiny biconvex glass bead magnified */
    +`<path d="M${lx} ${cy-32} Q${lx-16} ${cy} ${lx} ${cy+32} Q${lx+16} ${cy} ${lx} ${cy-32} Z" fill="${GLASSF}" stroke="${GLASSE}" stroke-width="1.6"/>`
    /* brass pinhole plates flanking bead */
    +`<rect x="${lx-4}" y="${cy-50}" width="8" height="20" fill="${PAL.gold}" stroke="${INK}" stroke-width="1"/>`
    +`<rect x="${lx-4}" y="${cy+30}" width="8" height="20" fill="${PAL.gold}" stroke="${INK}" stroke-width="1"/>`
    /* specimen drop on pin */
    +`<path d="M${sx} ${cy+42} V${cy+4}" stroke="${INK}" stroke-width="2.2"/>`
    +`<circle cx="${sx}" cy="${cy}" r="5.5" fill="${PAL.blue}" stroke="${INK}" stroke-width="1"/>`
    /* diverging wide-angle cone bent sharply to eye */
    +`<path d="M${sx} ${cy-4} L${lx} ${cy-22} L${ex} ${cy-7} M${sx} ${cy+4} L${lx} ${cy+22} L${ex} ${cy+7}" stroke="${BLUE}" stroke-width="1.6" fill="none"/>`
    /* eye close to plate */
    +`<path d="M${ex+18} ${cy-16} Q${ex-4} ${cy} ${ex+18} ${cy+16}" stroke="${INK}" stroke-width="1.5" fill="none"/>`
    +`<circle cx="${ex+8}" cy="${cy}" r="5" fill="${INK}"/>`
    +T(sx,cy-18,'drop','note mid f11')
    +T(lx,cy+66,'f ≈ 1.2 mm','mono mid f11')
    +T(ex+12,cy+34,'eye','note mid f11')
  );

  const by=n?394:224;
  const b=bullets(n?20:24,by,[
    ['Radius sets power','Magnification rises as focal length shrinks. Grinding or flame-forming a 1–2 mm soda-lime sphere gave 200–270× with only one pair of glass surfaces.'],
    ['1.35 µm resolution','A surviving Utrecht Leeuwenhoek lens magnifies 266× and resolves ~1.35 µm, sharp enough to separate single bacterial rods and cocci.']
  ],n?43:86,{d0:1,gap:24});
  return {vb:n?slim(b.y):wide(b.y),s:s+b.s};
}

/* Plate 4: Berkelse Meer lake water (Sept 1674) + size ladder */
function scVH4(n){
  let s='';
  const cx=n?180:162, cy=124, R0=92;
  /* Microscope field of Berkelse Meer green water */
  let fld=`<circle cx="${cx}" cy="${cy}" r="${R0}" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.8"/>`
    +`<circle cx="${cx}" cy="${cy}" r="${R0-4}" fill="none" stroke="${GLASSE}" stroke-width=".7"/>`;
  /* Spirogyra spiral green filament */
  fld+=`<path d="M${cx-66} ${cy-28} L${cx+54} ${cy+20}" stroke="${GREEN}" stroke-width="11" opacity=".25" stroke-linecap="round"/>`
    +`<path d="M${cx-66} ${cy-33} L${cx+54} ${cy+15} M${cx-66} ${cy-23} L${cx+54} ${cy+25}" stroke="${INK}" stroke-width="1.1"/>`
    +`<path d="M${cx-62} ${cy-31} q8 10 16 2 q8 -6 16 8 q8 10 16 2 q8 -6 16 8 q8 10 16 2 q8 -6 16 8" stroke="${GREEN}" stroke-width="2" fill="none"/>`;
  /* Ciliates and flagellated protists */
  fld+=`<ellipse cx="${cx-26}" cy="${cy+34}" rx="18" ry="9" fill="${PAL.teal}" stroke="${INK}" stroke-width="1.1" transform="rotate(-18 ${cx-26} ${cy+34})"/>`
    +`<circle cx="${cx-26}" cy="${cy+34}" r="3.5" fill="${PAL.sand}" stroke="${INK}" stroke-width=".7"/>`
    +`<ellipse cx="${cx+30}" cy="${cy-38}" rx="13" ry="8" fill="${PAL.green}" stroke="${INK}" stroke-width="1.1"/>`
    +`<path d="M${cx+43} ${cy-38} q10 -6 18 2" stroke="${INK}" stroke-width="1.1" fill="none"/>`
    +[[-44,-4],[18,46],[46,-6],[-6,-50]].map(p=>`<circle cx="${cx+p[0]}" cy="${cy+p[1]}" r="4.2" fill="${PAL.green}" stroke="${INK}" stroke-width=".9"/>`).join('');
  s+=G('a-fade',0,fld+T(cx,cy-R0-10,'Berkelse Meer drop, Sept 1674','cname mid f13')
    +T(cx-12,cy-6,'Spirogyra spiral','note mid f11 halo')
    +T(cx-20,cy+58,'swimming ciliate','note mid f11 halo'));

  /* Resolution scale comparison */
  const sx=n?24:316, sy=n?252:48, sw=n?312:296;
  const bars=[
    ['Human hair',70,PAL.sand,'~70 µm'],
    ['Lake protists',35,PAL.green,'20–50 µm'],
    ['Red blood cell',7.5,PAL.rose,'7.5 µm'],
    ['Bacteria',2,PAL.blue,'1–3 µm']
  ];
  const hb=hbars(n,sx,sy+20,sw,bars,{max:75,lw:n?96:112,vw:58,bh:16,gap:12});
  s+=G('a-fade',.5,T(sx,sy,'Scale in micrometres (µm)','cname start f13')+hb.s
    +ln(sx+(n?96:112)+(sw-(n?96:112)-58)*25/75,sy+14,sx+(n?96:112)+(sw-(n?96:112)-58)*25/75,hb.y,'#6A5B47',1,'3 3')
    +T(sx+(n?96:112)+(sw-(n?96:112)-58)*25/75+4,hb.y+12,'naked-eye / Hooke gap','note start f11'));

  const by=n?hb.y+34:Math.max(cy+R0+30,hb.y+34);
  const p=para(n?20:24,by,'In September 1674 Leeuwenhoek drew green summer water from the inland lake Berkelse Meer into a thin glass tube. Inside it he reported spiral green filaments (Spirogyra) and darting “animalcules” a thousand times smaller than cheese mites.',n?48:90,'note start f13',17,1);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:s+p.s};
}

/* Plate 5: Pepper-water infusion and the first bacteria (Letter 18, 9 Oct 1676) */
function scVH5(n){
  let s='';
  const y0=48;
  if(!n){
    /* Step 1: Peppercorns in snow-water */
    s+=G('a-fade',0,
      T(106,26,'1. Pepper infusion','cname mid f13')
      +flask(106,y0+112,'straight',{r:38,turbid:1,seed:12})
      +[[-14,94],[-2,98],[11,93],[4,102]].map(p=>`<circle cx="${106+p[0]}" cy="${y0+p[1]}" r="3.4" fill="${INK}"/>`).join('')
      +T(106,y0+134,'pepper + snow-water','note mid f11')
      +T(106,y0+150,'steeped 3 weeks (1676)','note mid f11')
      +arw(158,y0+74,212,y0+74,{blue:1})
    );
    /* Step 2: Capillary tube at paddle lens */
    s+=G('a-fade',.4,
      T(272,26,'2. Glass capillary','cname mid f13')
      +`<rect x="262" y="${y0+24}" width="10" height="96" rx="3" fill="${GLASSF}" stroke="${GLASSE}" stroke-width="1.3"/>`
      +`<rect x="263.5" y="${y0+52}" width="7" height="66" fill="${TURB}"/>`
      +`<rect x="282" y="${y0+38}" width="12" height="66" rx="3" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.2"/>`
      +`<circle cx="282" cy="${y0+70}" r="5" fill="${GLASSF}" stroke="${INK}" stroke-width="1.1"/>`
      +T(272,y0+136,'24 April – May 1676','note mid f11')
      +arw(316,y0+74,370,y0+74,{blue:1})
    );
    /* Step 3: Four sorts of animalcules — 4th sort = bacteria */
    const fx=492, fy=y0+74, R0=72;
    s+=G('a-fade',.8,
      T(fx,26,'3. Fourth sort: bacteria','cname mid f13')
      +`<circle cx="${fx}" cy="${fy}" r="${R0}" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.6"/>`
      +`<ellipse cx="${fx-30}" cy="${fy-24}" rx="16" ry="8" fill="${PAL.green}" stroke="${INK}" stroke-width="1"/>`
      +`<ellipse cx="${fx+26}" cy="${fy-28}" rx="10" ry="6" fill="${PAL.teal}" stroke="${INK}" stroke-width="1"/>`
      +T(fx,fy-46,'protists (sorts 1–3)','note mid f11')
      +ln(fx-52,fy-4,fx+52,fy-4,'#6A5B47',.7,'2 3')
      +[[-36,16,15],[-14,26,-25],[10,14,40],[30,24,-10],[-4,38,5],[22,40,-35],[-28,38,30]].map(p=>rod(fx+p[0],fy+p[1],9,2.8,p[2],PAL.blue)).join('')
      +T(fx,fy+56,'tiny rods (~2 µm)','mono mid f11')
    );
  } else {
    s+=G('a-fade',0,
      flask(74,y0+96,'straight',{r:32,turbid:1,seed:12})
      +[[-10,80],[2,84],[10,79]].map(p=>`<circle cx="${74+p[0]}" cy="${y0+p[1]}" r="3" fill="${INK}"/>`).join('')
      +T(74,y0+114,'pepper water','note mid f11')
      +arw(116,y0+64,158,y0+64,{blue:1})
      +`<circle cx="246" cy="${y0+64}" r="66" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.5"/>`
      +`<ellipse cx="222" cy="${y0+38}" rx="14" ry="7" fill="${PAL.green}" stroke="${INK}" stroke-width="1"/>`
      +`<ellipse cx="268" cy="${y0+36}" rx="9" ry="5" fill="${PAL.teal}" stroke="${INK}" stroke-width="1"/>`
      +ln(198,y0+58,294,y0+58,'#6A5B47',.7,'2 3')
      +[[-28,74,15],[-8,82,-25],[14,72,40],[28,84,-10],[2,96,8]].map(p=>rod(246+p[0],y0+p[1],9,2.8,p[2],PAL.blue)).join('')
      +T(246,y0+112,'4th sort: bacteria','mono mid f10')
    );
  }
  const by=n?208:234;
  const b=bullets(n?20:24,by,[
    ['Testing why pepper burns','Leeuwenhoek soaked peppercorns simply to look for tiny spikes that might sting the tongue. Three weeks later the cloudy infusion teemed with four size classes of life.'],
    ['Letter 18 (9 October 1676)','In a 17-page Dutch letter to Henry Oldenburg at the Royal Society, he estimated that a million of the fourth, smallest creatures would not equal one coarse grain of sand: the first clear observation of bacteria.']
  ],n?43:86,{d0:1.1,gap:24});
  return {vb:n?slim(b.y):wide(b.y),s:s+b.s};
}

/* Plate 6: Royal Society scepticism and Hooke/Grew verification (1677) */
function scVH6(n){
  const N=n?{
    a:{x:180,y:36,w:240,t:'Letter 18 reaches London|October 1676',f:CAT[0]},
    b:{x:180,y:106,w:240,t:'Initial Royal Society doubt|compound lenses show nothing',f:CAT[5]},
    c:{x:180,y:178,w:240,t:'Hooke builds single-bead lens|steeped pepper water',f:CAT[2]},
    d:{x:180,y:250,w:250,t:'15 Nov 1677: Fellows witness|live bacteria; FRS in 1680',f:CAT[1]}
  }:{
    a:{x:108,y:76,w:176,t:'Letter 18 read|in London (1676)',f:CAT[0]},
    b:{x:320,y:76,w:184,t:'First checks fail|weak lenses (1677)',f:CAT[5]},
    c:{x:532,y:76,w:176,t:'Hooke crafts|single-bead lens',f:CAT[2]},
    d:{x:320,y:176,w:310,t:'15 Nov 1677: Hooke & Grew show|pepper animalcules to Fellows',f:CAT[1]}
  };
  const E=n?[
    ['a','b','scepticism',{side:1}],
    ['b','c','Grew & Hooke tasked',{side:1}],
    ['c','d','verified',{side:1,blue:1}]
  ]:[
    ['a','b','doubt',{side:-1}],
    ['b','c','higher power',{side:-1}],
    ['c','d','verified',{bend:-36,off:22,side:-1,lx:44,ly:10,blue:1}]
  ];
  let s=G('a-fade',0,flow(N,E));
  const by=n?304:236;
  const b=bullets(n?20:24,by,[
    ['Extraordinary claims','Leeuwenhoek kept his finest lenses in Delft and sent only long Dutch letters, signed testimonies from local pastors and notaries, and scale comparisons to sand grains and cheese mites.'],
    ['Independent replication','After early failures by Nehemiah Grew and Robert Hooke, Hooke ground tiny single-lens spheres of his own and demonstrated swimming pepper-water bacteria to the assembled Royal Society on 15 November 1677.']
  ],n?43:86,{d0:.7,gap:24});
  return {vb:n?slim(b.y):wide(b.y),s:s+b.s};
}

/* Plate 7: Dental plaque morphologies & scalding coffee experiment (Letter 39, 17 Sept 1683) */
function scVH7(n){
  let s='';
  const cx=n?180:168, cy=120, R0=90;
  /* Leeuwenhoek's classic Fig A-G plaque morphotypes */
  let plq=`<circle cx="${cx}" cy="${cy}" r="${R0}" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.8"/>`;
  /* Fig A: large rod; Fig B: motile rod with dotted loop trajectory; Fig E: cocci; Fig G: spirochaete */
  plq+=rod(cx-44,cy-36,28,5.5,-15,PAL.blue)+T(cx-42,cy-50,'large rod','note mid f11');
  plq+=rod(cx+26,cy-34,15,4,20,PAL.teal)
    +`<path d="M${cx-6} ${cy-22} C${cx+6} ${cy-46} ${cx+20} ${cy-8} ${cx+22} ${cy-30}" stroke="${INK}" stroke-width="1.1" stroke-dasharray="2 3" fill="none"/>`
    +T(cx+18,cy-52,'darting rod','note mid f11');
  [[-42,20],[-32,26],[-36,12],[-24,18],[-48,28]].forEach(p=>plq+=coccus(cx+p[0],cy+p[1],3.4,{fill:PAL.gold}));
  plq+=T(cx-36,cy+46,'cocci','note mid f11');
  plq+=`<path d="M${cx+2} ${cy+18} q6 -9 12 0 t12 0 t12 0 t12 0 t12 0" stroke="${INK}" stroke-width="2.2" fill="none"/>`
    +T(cx+32,cy+42,'spirochaete','note mid f11');
  s+=G('a-fade',0,plq+T(cx,cy-R0-10,'Tooth scrapings, Sept 1683','cname mid f13'));

  /* Front incisors (hot coffee kills) vs back molars (still swimming) */
  const rx=n?20:306, ry=n?238:42, rw=n?320:308;
  s+=G('a-fade',.5,
    T(rx,ry,'Natural heat test in one mouth','cname start f13')
    +box(rx,ry+14,rw,68,PAL.sand,4)
    +T(rx+12,ry+34,'Front teeth after scalding coffee','lab start f13')
    +T(rx+12,ry+52,'animalcules motionless (heat-killed)','note start f12')
    +Tc(rx+rw-16,ry+44,'✕',RED,15,'mono end','600')
    +box(rx,ry+94,rw,68,PAL.green,4)
    +T(rx+12,ry+114,'Back molars in the same mouth','lab start f13')
    +T(rx+12,ry+132,'coffee cooled; rods & spirals still swim','note start f12')
    +mark(rx+rw-22,ry+124,true,8)
  );

  const by=n?ry+186:244;
  const p=para(n?20:24,by,'In Letter 39 (17 September 1683) Leeuwenhoek scraped white plaque from his own clean teeth and drew the main bacterial shapes still taught today: bacilli, cocci and oral spirochaetes. Drinking hot coffee killed the microbes on his front teeth while sparing those sheltering on his molars.',n?48:90,'note start f13',17,1);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:s+p.s};
}

/* Plate 8: Needham (1748) vs Spallanzani (1765-1776) */
function scVH8(n){
  let s='';
  const c1=n?92:168, c2=n?268:472, by=158;
  s+=G('a-fade',0,
    T(c1,26,'Needham, 1748','cname mid f14')
    +flask(c1,by,'plug',{r:34,turbid:1,seed:4})
    +T(c1,by+20,'brief boil + cork plug','lab mid f12')
    +T(c1,by+37,'turns cloudy: “vital force”','note mid f11')
  );
  s+=G('a-fade',.5,
    T(c2,26,'Spallanzani, 1765–76','cname mid f14')
    +flask(c2,by,'sealed',{r:34,turbid:0})
    /* flame-fused seal glow mark */
    +`<circle cx="${c2}" cy="${by-94}" r="10" fill="${PAL.gold}" opacity=".35"/>`
    +T(c2,by+20,'boiled 1 h + flame-sealed','lab mid f12')
    +T(c2,by+37,'stays clear until cracked','note mid f11')
  );
  if(!n)s+=ln(320,30,320,204,'#6A5B47',.7,'3 3');

  const py=224;
  const b=bullets(n?20:24,py,[
    ['Why corked flasks spoiled','John Needham boiled mutton gravy for only a few minutes and stoppered it with porous cork. Surviving heat-hardy cells and leaky seals filled the broth with animalcules.'],
    ['Spallanzani’s flame seal','Lazzaro Spallanzani melted the glass necks shut and boiled infusions for up to an hour. They stayed sterile indefinitely, yet Needham objected that fierce heat had crippled the trapped air.']
  ],n?43:86,{d0:.9,gap:24});
  return {vb:n?slim(b.y):wide(b.y),s:s+b.s};
}

/* Plate 9: Interactive predictPlate — Spontaneous generation vs Ruined air vs Outside germs */
const SPALTEST={
  dh:146,dhn:146,
  hyps:[
    ['Decay breeds microbes afresh','Spontaneous'],
    ['Heat ruins sealed air','Ruined air'],
    ['Germs enter from outside air','Outside germs']
  ],
  conds:[
    {
      n:'Brief boil, cork plug',
      d:'John Needham (1748): mutton gravy is heated briefly in hot ashes and closed with an ordinary cork stopper.',
      draw:(cx,y)=>flask(cx,y+120,'plug',{r:30,turbid:1,seed:4})+T(cx+46,y+52,'porous cork','note start f11'),
      pred:[
        ['growth','gravy generates animalcules'],
        ['growth','unheated air seeps past cork'],
        ['growth','survivors and leaky cork']
      ],
      obs:['growth','swarms within days'],
      note:'All three explanations can account for a cloudy corked flask, which is why Needham’s result settled nothing on its own.'
    },
    {
      n:'Hour boil, flame-sealed',
      d:'Lazzaro Spallanzani (1765): infusion is sealed in the glassblower’s flame and boiled in water for 45–60 minutes.',
      draw:(cx,y)=>flask(cx,y+120,'sealed',{r:30,turbid:0})+T(cx+46,y+52,'fused glass seal','note start f11'),
      pred:[
        ['growth','broth and enclosed air remain'],
        ['no growth','enclosed air was heated'],
        ['no growth','boiled sterile and sealed tight']
      ],
      obs:['no growth','remains clear indefinitely'],
      note:'Simple spontaneous generation fails here, so Needham retreated to a narrower claim: prolonged boiling damaged the “elasticity” of the sealed air.'
    },
    {
      n:'Flame-sealed neck cracked',
      d:'Spallanzani control: a clear flame-sealed flask is lightly cracked open to admit room air.',
      draw:(cx,y)=>flask(cx,y+120,'broken',{r:30,turbid:1,seed:9})+arw(cx,y+22,cx,y+44,{blue:1})+T(cx+14,y+30,'room air','note start f11'),
      pred:[
        ['growth','fresh air triggers generation'],
        ['growth','unheated room air enters'],
        ['growth','dust-borne microbes fall in']
      ],
      obs:['growth','turns turbid in days'],
      note:'Cracking the neck proves the boiled broth itself is still fertile, yet fresh air brings both unheated oxygen and airborne dust at once.'
    },
    {
      n:'Cotton-filtered cool air',
      d:'Heinrich Schröder and Theodor von Dusch (1854) draw unheated room air into boiled broth through clean cotton wool.',
      draw:(cx,y)=>flask(cx-24,y+122,'plug',{r:30,turbid:0})+`<rect x="${cx-14}" y="${y+18}" width="58" height="14" rx="5" fill="${GLASSF}" stroke="${GLASSE}" stroke-width="1.3"/><rect x="${cx+2}" y="${y+20}" width="24" height="10" fill="${PAL.cream}" stroke="${INK}" stroke-width=".7"/>`+arw(cx+68,y+25,cx+47,y+25,{blue:1})+T(cx+72,y+29,'cool air','note start f11'),
      pred:[
        ['growth','organic broth meets fresh air'],
        ['growth','the air was never heated'],
        ['no growth','cotton traps airborne germs']
      ],
      obs:['no growth','broth stays sterile'],
      note:'Because the air is never heated, Needham’s “ruined air” objection collapses. Pasteur’s 1860 swan-neck flask soon dropped even the cotton plug.'
    }
  ]
};
let spalSel=0;
function scVH9(n){return predictPlate(n,SPALTEST,spalSel);}

/* Plate 10: Why microbiology waited until Lister's 1830 achromatic compound lenses */
function scVH10(n){
  let s='';
  /* Optical comparison: uncorrected fringe vs Lister 1830 achromatic flint-crown doublet */
  const y0=38, w=n?320:592, x0=n?20:24;
  s+=G('a-fade',0,
    box(x0,y0,w,n?114:104,PAL.cream,4)
    +T(x0+14,y0+22,n?'J. J. Lister’s doublet, 1830':'Joseph Jackson Lister’s achromatic doublet, 1830','cname start f14')
    /* crown biconvex + flint planoconcave cemented doublet */
    +`<path d="M${x0+42} ${y0+40} Q${x0+28} ${y0+68} ${x0+42} ${y0+96} Q${x0+56} ${y0+68} ${x0+42} ${y0+40} Z" fill="${GLASSF}" stroke="${GLASSE}" stroke-width="1.4"/>`
    +`<path d="M${x0+42} ${y0+40} Q${x0+56} ${y0+68} ${x0+42} ${y0+96} H${x0+58} V${y0+40} Z" fill="${PAL.blue}" fill-opacity=".55" stroke="${GLASSE}" stroke-width="1.4"/>`
    +`<path d="M${x0+12} ${y0+68} L${x0+36} ${y0+50} L${x0+104} ${y0+68} M${x0+12} ${y0+68} L${x0+36} ${y0+86} L${x0+104} ${y0+68}" stroke="${BLUE}" stroke-width="1.5" fill="none"/>`
    +`<circle cx="${x0+104}" cy="${y0+68}" r="3" fill="${BLUE}"/>`
    +T(x0+116,y0+58,n?'crown + flint glass':'crown + flint glass at aplanatic foci','lab start '+(n?'f12':'f13'))
    +T(x0+116,y0+78,n?'cancels colour & blur':'cancels chromatic fringes and spherical blur together','note start f12')
  );

  const ev=[
    ['1676–83','Leeuwenhoek sees bacteria in water and plaque, but keeps his finest beads private'],
    ['1830','J. J. Lister’s aplanatic compound objectives make high-power microscopy reproducible'],
    ['1835–37','Agostino Bassi links a fungus to silkworm disease; Schwann ties fermentation to live yeast'],
    ['1857–82','Cohn classifies bacteria; Pasteur and Koch connect specific microbes to fermentation and disease']
  ];
  const tl=timeline(n?16:24,y0+(n?142:134),ev,n?36:74,'f13',n?66:78,12,.5);
  return {vb:n?slim(tl.y+8):wide(tl.y+10),s:s+tl.s};
}

const S=[
  {p:1,title:'Antonie van Leeuwenhoek',draw:scVH1,text:'Antonie van Leeuwenhoek trained not as a university Latin scholar but as a cloth merchant and municipal official in Delft. Starting from thread-counting glasses, he ground tiny single lenses of unmatched sharpness and spent fifty years sending the Royal Society of London the first eyewitness reports of single-celled life.'},
  {p:1,title:'Hooke’s Micrographia, 1665',draw:scVH2,text:'In 1665 Robert Hooke’s Micrographia revealed cork “cells” and the sporangia of Mucor mould through a compound microscope of two large lenses. Stacked uncorrected lenses, however, compounded spherical and chromatic aberration above roughly thirty- to fifty-fold magnification, leaving bacteria completely unseen.'},
  {p:1,title:'One tiny glass bead',draw:scVH3,text:'Leeuwenhoek discarded the long two-lens tube altogether. He mounted a single soda-lime glass bead only one to two millimetres across between two riveted brass or silver plates and brought a drop on a metal pin within a millimetre of the glass, reaching 200 to 270 times magnification and roughly 1.35 micrometres resolution.'},
  {p:2,title:'A drop from Berkelse Meer, 1674',draw:scVH4,text:'In September 1674 Leeuwenhoek examined cloudy green water from the inland lake Berkelse Meer. Alongside green spiral ribbons of Spirogyra he watched swift ciliates and flagellates darting through the liquid, opening a microbial realm more than an order of magnitude smaller than mites.'},
  {p:2,title:'Pepper water and bacteria, 1676',draw:scVH5,text:'Hoping merely to see what gives black pepper its bite, Leeuwenhoek steeped peppercorns in snow-water in April 1676. In his famous Letter 18 of 9 October 1676 to Henry Oldenburg, the fourth and tiniest class of creatures he measured in that infusion were unmistakable bacteria.'},
  {p:2,title:'Verification in London, 1677',draw:scVH6,text:'London’s natural philosophers doubted at first that a drop of pepper water could hold millions of living beings. Tasked with repeating the experiment, Robert Hooke built fine single-bead microscopes of his own and, on 15 November 1677, showed live pepper-water bacteria directly to the Fellows of the Royal Society.'},
  {p:2,title:'Dental plaque and hot coffee, 1683',draw:scVH7,text:'In Letter 39 (17 September 1683) Leeuwenhoek scraped white plaque from between his teeth and sketched rods, cocci, darting paths and undulating spirochaetes. After he drank scalding coffee, scrapings from his front teeth held mostly dead animalcules while those from his cooler back molars still swarmed.'},
  {p:3,title:'Needham against Spallanzani',draw:scVH8,text:'Once animalcules were seen everywhere, naturalists argued over where they came from. In 1748 John Needham boiled mutton gravy briefly in corked vials and claimed its cloudiness proved spontaneous generation; in 1765 and 1776 Lazzaro Spallanzani boiled flame-sealed flasks for an hour and kept them completely sterile.'},
  {p:3,title:'Spontaneous or airborne?',chips:'spal',draw:scVH9,text:'Compare the three rival explanations across four experiments. Flame-sealing defeated naive spontaneous generation, yet left Needham free to argue that heating had damaged the sealed air itself, until nineteenth-century cotton-wool filters admitted unheated air while trapping airborne germs.'},
  {p:3,title:'Why germ theory waited until 1830',draw:scVH10,text:'Leeuwenhoek never taught his lens craft, and squinting millimetres from a brass paddle made sustained isolation almost impossible. Only after Joseph Jackson Lister eliminated chromatic and spherical blur with aplanatic compound lenses in 1830 could microscopists link specific microbes to fermentation and infectious disease.'}
];
S.forEach(sc=>{const d=sc.draw;sc.draw=n=>{const o=d(n);return {vb:o.vb,s:ITAL(o.s)};};});
const CHIPS={spal:{list:SPALTEST.conds.map((c,i)=>(i+1)+'. '+c.n.split(' (')[0]),get:()=>spalSel,set:k=>spalSel=k}};
