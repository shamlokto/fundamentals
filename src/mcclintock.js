/*META
{"title":"McClintock and Jumping Genes","eyebrow":"History · an animated primer","h1":"Genes need not sit still: how variegated maize kernels revealed mobile DNA","parts":["Chromosomes break","Ac and Ds","Vindication"],"foot":"Chromosome maps, breakage–fusion–bridge stages and maize kernel sectors are schematic. Marker order on maize chromosome 9S and cross logic follow Creighton and McClintock (1931) and McClintock (1941, 1950, 1951).","description":"Creighton and McClintock’s 1931 cytological proof of crossing-over, the breakage–fusion–bridge cycle, mosaic maize kernels and the two-element Ac/Ds system, bacterial IS elements and transposons, the 1983 Nobel Prize, and mariner Tn-seq."}
META*/
const NBSP='\u00a0';
const ITAL=s=>s.replace(/(E\.\u00a0coli|Drosophila|Zea\u00a0mays|himar1|Ac\/Ds|c-m1|\bAc\b|\bDs\b|\bWx\b|\bwx\b|\bBz\b|\bbz\b|\bSh\b|\bIS1\b|\bIS2\b|\bIS10\b|\bTn3\b|\bTn5\b|\bTn10\b|\bgal\b|\blac\b|\bbla\b)/g,'<tspan font-style="italic">$1</tspan>');

function scMC1(n){
  return titlePlate(n,{
    name:'Barbara McClintock',dates:'1902–1992',glasses:true,
    q:'Are genes fixed like beads on a chromosomal string, or can genetic elements move and switch genes on and off?',
    belief:'Chromosomes were mapped as permanent linear arrays of genes. Mutations were treated as static chemical scars at fixed loci, never as mobile DNA segments jumping to new addresses.',
    items:[
      'Physical crossing-over in maize, 1931',
      'The breakage–fusion–bridge cycle',
      'Mosaic kernels and Ac/Ds transposition',
      'IS elements and bacterial transposons',
      '1983 Nobel Prize and modern Tn-seq'
    ]
  });
}

/* Plate 2: Creighton & McClintock (1931) — physical knob + translocation on chromosome 9 */
function chrom9(x,y,w,o={}){
  /* knob on left (short arm 9S), centromere pinch, optional long translocated tail on right */
  const c1=o.col||PAL.blue, c2=o.col2||c1, cx=x+w*0.58;
  let s='';
  if(o.knob)s+=`<circle cx="${x-7}" cy="${y}" r="7.5" fill="${INK}"/>`;
  s+=`<rect x="${x}" y="${y-5}" width="${cx-x-4}" height="10" rx="4" fill="${c1}" stroke="${INK}" stroke-width="1.1"/>`
    +`<circle cx="${cx}" cy="${y}" r="3.8" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.1"/>`
    +`<rect x="${cx+4}" y="${y-5}" width="${w-(cx-x)-4}" height="10" rx="4" fill="${c2}" stroke="${INK}" stroke-width="1.1"/>`;
  if(o.tail)s+=`<rect x="${x+w}" y="${y-4}" width="36" height="8" rx="3" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.1"/>`;
  (o.labs||[]).forEach(l=>s+=Tc(x+w*l[0],y+(l[2]||-10),l[1],INK,11,'mono mid','600'));
  return s;
}
function scMC2(n){
  let s='';
  const x0=n?34:48, w=n?116:170;
  /* Left: Parental homologues with knob + C + wx vs knobless + c + Wx + chr8 interchange */
  s+=G('a-fade',0,
    T(x0-10,24,'Heterozygous chromosome 9','cname start f13')
    +chrom9(x0,56,w,{knob:1,col:PAL.blue,labs:[[.18,'C',-10],[.44,'wx',-10]]})
    +T(x0-14,38,'knob','note start f11')
    +chrom9(x0,96,w,{knob:0,tail:1,col:PAL.teal,labs:[[.18,'c',20],[.44,'Wx',20]]})
    +T(x0+w+2,118,'chr 8 piece','note start f11')
    /* crossover X between C and Wx */
    +`<path d="M${x0+w*.26} 62 L${x0+w*.38} 90 M${x0+w*.38} 62 L${x0+w*.26} 90" stroke="${BLUE}" stroke-width="1.8"/>`
    +T(x0-10,138,'crossing-over between C and Wx','note start f11')
  );

  const rx=n?34:368, ry=n?178:24;
  s+=G('a-fade',.6,
    T(rx-10,ry,'Recombinant C Wx offspring','cname start f13')
    +chrom9(rx,ry+38,w,{knob:1,tail:1,col:PAL.blue,col2:PAL.teal,labs:[[.18,'C',-10],[.44,'Wx',-10]]})
    +T(rx-14,ry+20,'knob','note start f11')
    +T(rx+w+2,ry+60,'chr 8 piece','note start f11')
    +box(rx-10,ry+74,n?306:244,44,PAL.sand,4)
    +T(rx+2,ry+93,'Inherits BOTH physical landmarks','lab start f12')
    +T(rx+2,ry+110,'coloured (C) and starchy (Wx)','note start f12')
  );
  if(!n)s+=arw(272,76,338,62,{blue:1});

  const by=n?326:186;
  const b=bullets(n?20:24,by,[
    ['Two visible markers, 1931','Harriet Creighton and Barbara McClintock tracked a chromosome 9 pair carrying a dark terminal knob on one homologue and a translocated tail of chromosome 8 on the other.'],
    ['Recombination is physical','Every genetic crossover between C (kernel colour) and Wx (starchy endosperm) swapped the physical knob and the translocated tail under the light microscope.']
  ],n?43:86,{d0:1,gap:24});
  return {vb:n?slim(b.y):wide(b.y),s:s+b.s};
}

/* Plate 3: Breakage-Fusion-Bridge (BFB) cycle (1938-1941) */
function scMC3(n){
  let s='';
  const cols=n?2:4, cw=n?154:140, gap=n?12:14, x0=n?20:19;
  const stages=[
    ['1. Broken end','No telomere cap', (cx,cy)=>
      `<rect x="${cx-44}" y="${cy-5}" width="74" height="10" rx="4" fill="${PAL.blue}" stroke="${INK}" stroke-width="1.1"/>`
      +`<circle cx="${cx-16}" cy="${cy}" r="3.6" fill="${PAL.cream}" stroke="${INK}"/>`
      +`<path d="M${cx+32} ${cy-9} l4 6 l-4 6 l4 6" stroke="${RED}" stroke-width="2" fill="none"/>`
      +Tc(cx+44,cy+4,'cut',RED,10,'note start')],
    ['2. Sister fusion','Sticky ends join', (cx,cy)=>
      `<path d="M${cx-42} ${cy-12} H${cx+24} A12 12 0 0 1 ${cx+24} ${cy+12} H${cx-42}" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/>`
      +`<path d="M${cx-42} ${cy-12} H${cx+24} A12 12 0 0 1 ${cx+24} ${cy+12} H${cx-42}" stroke="${PAL.blue}" stroke-width="6" fill="none" stroke-linecap="round"/>`
      +`<circle cx="${cx-14}" cy="${cy-12}" r="3.5" fill="${PAL.cream}" stroke="${INK}"/>`
      +`<circle cx="${cx-14}" cy="${cy+12}" r="3.5" fill="${PAL.cream}" stroke="${INK}"/>`],
    ['3. Anaphase bridge','Two poles pull', (cx,cy)=>
      arw(cx-36,cy,cx-54,cy)+arw(cx+36,cy,cx+54,cy)
      +`<rect x="${cx-36}" y="${cy-4}" width="72" height="8" rx="3" fill="${PAL.blue}" stroke="${INK}" stroke-width="1"/>`
      +`<circle cx="${cx-26}" cy="${cy}" r="3.5" fill="${PAL.cream}" stroke="${INK}"/>`
      +`<circle cx="${cx+26}" cy="${cy}" r="3.5" fill="${PAL.cream}" stroke="${INK}"/>`
      +`<path d="M${cx+6} ${cy-12} L${cx+2} ${cy+12}" stroke="${RED}" stroke-width="2" stroke-dasharray="2 2"/>`],
    ['4. Uneven snap','New broken ends', (cx,cy)=>
      `<rect x="${cx-48}" y="${cy-12}" width="52" height="8" rx="3" fill="${PAL.blue}" stroke="${INK}" stroke-width="1"/>`
      +`<circle cx="${cx-32}" cy="${cy-8}" r="3.2" fill="${PAL.cream}" stroke="${INK}"/>`
      +`<rect x="${cx+10}" y="${cy+4}" width="38" height="8" rx="3" fill="${PAL.blue}" stroke="${INK}" stroke-width="1"/>`
      +`<circle cx="${cx+32}" cy="${cy+8}" r="3.2" fill="${PAL.cream}" stroke="${INK}"/>`
      +Tc(cx+8,cy-4,'✕',RED,11,'mono mid','600')]
  ];
  stages.forEach((st,i)=>{
    const c=i%cols, r=Math.floor(i/cols), bx=x0+c*(cw+gap), by=20+r*134;
    s+=G('a-fade',(i*.25).toFixed(2),
      box(bx,by,cw,120,PAL.cream,4)
      +T(bx+10,by+20,st[0],'lab start f13')
      +T(bx+10,by+36,st[1],'note start f11')
      +st[2](bx+cw/2,by+82)
    );
  });

  const py=n?302:166;
  const b=bullets(n?20:24,py,[
    ['Self-perpetuating breaks, 1938–41','Without a natural telomere, replicated sister chromatids fuse at their raw ends, stretch into a dicentric bridge at anaphase and snap unevenly at a new site.'],
    ['Genome shock','Embryo cells eventually heal the broken end, whereas triploid endosperm keeps cycling—and in 1944 BFB progeny at Cold Spring Harbor unleashed bursts of mutable genes.']
  ],n?43:86,{d0:1,gap:24});
  return {vb:n?slim(b.y):wide(b.y),s:s+b.s};
}

/* Helper to draw maize kernels: uniform purple, colourless, early wedges, or tiny late dots */
function kernel(cx,cy,k,mode){
  const w=38*k, h=46*k;
  const d=`M${FX(cx-w*.72)} ${FX(cy-h*.35)} Q${FX(cx-w*.85)} ${FX(cy-h*.95)} ${FX(cx)} ${FX(cy-h*.95)} Q${FX(cx+w*.85)} ${FX(cy-h*.95)} ${FX(cx+w*.72)} ${FX(cy-h*.35)} L${FX(cx+w*.42)} ${FX(cy+h*.78)} Q${FX(cx)} ${FX(cy+h*.96)} ${FX(cx-w*.42)} ${FX(cy+h*.78)} Z`;
  const base=mode==='purple'?PURP:'#F0DFAA';
  let s=`<path d="${d}" fill="${base}" stroke="${INK}" stroke-width="1.4" class="tint"/>`
    +`<path d="M${FX(cx-w*.26)} ${FX(cy+h*.52)} Q${FX(cx)} ${FX(cy+h*.32)} ${FX(cx+w*.26)} ${FX(cy+h*.52)} L${FX(cx+w*.22)} ${FX(cy+h*.82)} Q${FX(cx)} ${FX(cy+h*.9)} ${FX(cx-w*.22)} ${FX(cy+h*.82)} Z" fill="#E3CCA0" opacity=".65"/>`;
  if(mode==='early'){
    s+=`<path d="M${FX(cx-w*.12)} ${FX(cy-h*.1)} L${FX(cx-w*.66)} ${FX(cy-h*.62)} Q${FX(cx-w*.3)} ${FX(cy-h*.92)} ${FX(cx-w*.04)} ${FX(cy-h*.92)} Z" fill="${PURP}"/>`
      +`<path d="M${FX(cx+w*.14)} ${FX(cy+h*.06)} L${FX(cx+w*.42)} ${FX(cy-h*.72)} Q${FX(cx+w*.72)} ${FX(cy-h*.56)} ${FX(cx+w*.64)} ${FX(cy-h*.22)} Z" fill="${PURP}"/>`
      +[[-12,10,3.2],[6,-20,2.8],[16,14,2.4],[-20,-4,2.5]].map(p=>`<circle cx="${FX(cx+p[0]*k)}" cy="${FX(cy+p[1]*k)}" r="${FX(p[2]*k)}" fill="${PURP}"/>`).join('');
  }
  if(mode==='late'){
    [[-18,-26],[-6,-32],[10,-28],[20,-18],[-22,-8],[0,-12],[16,-4],[-14,8],[8,10],[18,16],[-4,20],[-20,16],[6,-22],[-10,-18]].forEach(p=>{
      s+=`<circle cx="${FX(cx+p[0]*k)}" cy="${FX(cy+p[1]*k)}" r="${FX(1.5*k)}" fill="${PURP}"/>`;
    });
  }
  return s;
}

/* Plate 4: Chromosome 9S locus map + variegated maize kernels */
function scMC4(n){
  let s='';
  const mx=n?20:28, mw=n?320:584, my=52;
  /* Chromosome 9S map: telomere — C — Sh — Bz — Wx — Ds — centromere */
  s+=G('a-fade',0,
    T(mx,24,'Maize chromosome 9 short arm (9S)','cname start f14')
    +ln(mx+8,my,mx+mw-16,my,DNA,4)
    +`<circle cx="${mx+10}" cy="${my}" r="7" fill="${INK}"/>`
    +`<circle cx="${mx+mw-18}" cy="${my}" r="7" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.6"/>`
    +[[.17,'C',PAL.lilac,'colour'],[.33,'Sh',PAL.blue,'shrunken'],[.49,'Bz',PAL.gold,'bronze'],[.65,'Wx',PAL.green,'waxy'],[.81,'Ds',PAL.rose,'break site']].map(g=>{
      const gx=mx+mw*g[0];
      return box(gx-20,my-13,40,26,g[2],4)+Tc(gx,my+4,g[1],INK,12,'mono mid','600')+T(gx,my+28,g[3],'note mid f11');
    }).join('')
    +T(mx+10,my-14,'knob','note mid f10')
    +T(mx+mw-18,my-14,'cent.','note mid f10')
    +cut(mx+mw*.81,my-15)
  );

  /* Three maize kernels below */
  const ky=154, xs=n?[62,180,298]:[120,320,520];
  const ks=[
    ['purple','Wild-type C','full anthocyanin'],
    ['pale','c::Ds (no Ac)','stable colourless'],
    ['early','c::Ds + Ac','purple excision sectors']
  ];
  ks.forEach((k,i)=>{
    s+=G('a-fade',(.4+i*.25).toFixed(2),
      kernel(xs[i],ky,n?.92:1.05,k[0])
      +T(xs[i],ky+62,k[1],'lab mid '+(n?'f12':'f13'))
      +T(xs[i],ky+78,k[2],'note mid f11')
    );
  });

  const p=para(n?20:24,258,'Each purple wedge on a mosaic kernel is a clone of cells descended from one mitosis in which Ds jumped out of the C pigment gene, restoring anthocyanin synthesis. Early jumps paint broad wedges; late jumps leave tiny dots.',n?48:90,'note start f13',17,1.2);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:s+p.s};
}

/* Plate 5: Two-element mechanism — autonomous Ac supplies transposase in trans to move non-autonomous Ds */
function scMC5(n){
  let s='';
  const x0=n?20:36, w=n?320:568;
  /* Top: Ac on another chromosome making transposase */
  s+=G('a-fade',0,
    T(x0,24,'1. Autonomous Ac supplies transposase in trans','cname start '+(n?'f12':'f14'))
    +dsDNA(x0,x0+w,44,DNA,8)
    +box(x0+w*(n?.22:.28),36,w*(n?.56:.44),24,PAL.gold,4)
    +Tc(x0+w*.5,52,n?'Ac (transposase)':'Ac (intact transposase gene)',INK,11,'mono mid','600')
    +arw(x0+w*.5,64,x0+w*.5,90,{blue:1})
    +prot(x0+w*.5,108,62,15,PAL.gold,'Ac transposase',{fs:11})
    +arw(x0+w*.5,125,x0+w*.5,146,{blue:1})
  );
  /* Middle: Ds sitting inside C pigment gene, blocking it */
  s+=G('a-fade',.5,
    T(x0,164,'2. Non-autonomous Ds sits inside C and silences it','cname start '+(n?'f12':'f14'))
    +dsDNA(x0,x0+w,198,DNA,8)
    +box(x0+w*.14,189,w*.26,26,PAL.lilac,3)
    +box(x0+w*.40,189,w*.18,26,PAL.teal,3)
    +box(x0+w*.58,189,w*.22,26,PAL.lilac,3)
    +Tc(x0+w*.27,206,'C (5′)',INK,11,'mono mid','600')
    +Tc(x0+w*.49,206,'Ds',INK,11,'mono mid','600')
    +Tc(x0+w*.69,206,'C (3′)',INK,11,'mono mid','600')
    +cut(x0+w*.40,185)+cut(x0+w*.58,185)
    +Tc(x0+w*.90,206,'✕ off',RED,11,'mono mid','600')
    +arw(x0+w*.5,220,x0+w*.5,244,{blue:1})
  );
  /* Bottom: Ds excises -> C+ restored -> purple sector, while Ds lands elsewhere */
  s+=G('a-fade',.9,
    T(x0,264,n?'3. Ds excises → C⁺ purple restored':'3. Somatic excision restores C⁺; Ds lands at a new locus','cname start '+(n?'f12':'f14'))
    +dsDNA(x0,x0+w*.60,288,DNA,8)
    +box(x0+w*.08,279,w*.46,26,PAL.lilac,4)
    +Tc(x0+w*.31,296,n?'C⁺ → purple':'restored C⁺ → purple',INK,11,'mono mid','600')
    +box(x0+w*.64,279,w*.34,26,PAL.teal,4)
    +Tc(x0+w*.81,296,n?'Ds moves':'Ds → new site',INK,11,'mono mid','600')
  );

  const p=para(n?20:24,332,'Published in PNAS in June 1950: Ds (Dissociator) has terminal repeats recognised by Ac (Activator) but lacks its own transposase. Without Ac, a Ds insertion behaves like an ordinary stable recessive mutant.',n?48:90,'note start f13',17,1.2);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:s+p.s};
}

/* Plate 6: Interactive predictPlate — 4 classic Ac/Ds crosses */
const ACDSTEST={
  dh:126,dhn:126,
  hyps:[
    ['Static recessive loss at C','Static scar'],
    ['Unstable C allele on its own','Single locus'],
    ['Mobile Ds moved in trans by Ac','Mobile Ac/Ds']
  ],
  conds:[
    {
      n:'c-m1 alone (Ac bred out)',
      d:'Self or outcross the variegated stock so chromosome 9 carries c-m1 alone, with zero copies of Ac anywhere in the genome.',
      draw:(cx,y)=>kernel(cx-56,y+58,.95,'pale')+kernel(cx,y+58,.95,'pale')+kernel(cx+56,y+58,.95,'pale')+T(cx,y+114,'no Ac present','note mid f11'),
      pred:[
        ['stable colourless','a static mutant stays white'],
        ['variegated spots','an unstable C reverts alone'],
        ['stable colourless','Ds cannot move without Ac']
      ],
      obs:['stable colourless','uniformly colourless kernels'],
      note:'Removing Ac freezes Ds in place: thousands of kernels remain pure colourless, ruling out an intrinsically unstable single gene.'
    },
    {
      n:'Cross Ac back in (1 dose of Ac)',
      d:'Pollinate the stable colourless c-m1 ear with an unlinked tester carrying one copy of Ac on another chromosome.',
      draw:(cx,y)=>kernel(cx-76,y+58,.9,'pale')+Tc(cx-34,y+62,'× Ac',BLUE,12,'mono mid','600')+arw(cx-6,y+58,cx+26,y+58,{blue:1})+kernel(cx+68,y+58,.95,'early'),
      pred:[
        ['stable colourless','unlinked cross cannot heal C'],
        ['stable colourless','parental C stayed quiet'],
        ['bold purple wedges','Ac excises Ds early in trans']
      ],
      obs:['bold purple wedges','wide purple sectors reappear'],
      note:'A factor on a completely different chromosome suddenly awakens reversion at C, proving trans activation of excision.'
    },
    {
      n:'Raise Ac dosage to 2 or 3 copies',
      d:'Use triploid endosperm genetics (2 maternal + 1 paternal genome) to compare 1, 2 and 3 doses of Ac.',
      draw:(cx,y)=>kernel(cx-70,y+56,.9,'early')+T(cx-70,y+112,'1 Ac','mono mid f10')+arw(cx-24,y+56,cx+20,y+56)+kernel(cx+68,y+56,.9,'late')+T(cx+68,y+112,'3 Ac','mono mid f10'),
      pred:[
        ['stable colourless','still mutant'],
        ['more purple area','more mutator gives more spots'],
        ['tiny late dots','high Ac delays Ds excision']
      ],
      obs:['tiny late dots','late pinprick purple spots'],
      note:'McClintock’s signature dosage effect: extra copies of Ac delay transposition until the final divisions of kernel development.'
    },
    {
      n:'Ds jumps to a new locus',
      d:'Screen progeny in which C regained full colour for sudden instability at neighbouring loci such as Bz or Wx.',
      draw:(cx,y)=>box(cx-118,y+44,78,28,PAL.lilac,4)+Tc(cx-79,y+62,'C⁺ healed',INK,11,'mono mid','600')+arw(cx-34,y+58,cx+12,y+58,{blue:1})+box(cx+18,y+44,104,28,PAL.gold,4)+Tc(cx+70,y+62,'wx::Ds mosaic',INK,11,'mono mid','600'),
      pred:[
        ['no new mutants','loci mutate independently'],
        ['stays at C only','instability belongs to C'],
        ['new locus mosaic','excised Ds lands in Bz or Wx']
      ],
      obs:['new locus mosaic','new Ac-controlled wx or bz'],
      note:'Loss of Ds at one chromosomal site coincides with the birth of an Ac-dependent insertion at a brand-new locus: physical transposition.'
    }
  ]
};
let acdsSel=0;
function scMC6(n){return predictPlate(n,ACDSTEST,acdsSel);}

/* Plate 7: Controlling elements and the 1951 Cold Spring Harbor Symposium silence */
function scMC7(n){
  let s='';
  const c=cards(n,[
    ['Why 1951 met silence','At the June 1951 Cold Spring Harbor Symposium, DNA’s double helix (1953) and the bacterial operon (1961) still lay ahead. Three-generation triploid endosperm pedigrees baffled most listeners.'],
    ['“Controlling elements”','McClintock saw Ac/Ds and Spm (Suppressor-mutator, 1954) not as random junk but as switches tuning when and how strongly genes act during development.'],
    ['Stepping back from journals','From 1953 she stopped sending transposition papers to outside journals, recording her data in Carnegie Institution Year Books while mapping native Latin American maize races.'],
    ['Waiting for DNA tools','Until physical DNA fragments could be hybridized, restricted and sequenced, no one could watch a defined piece of DNA jump in real time.']
  ],{y:22,cw:6.3});
  return {vb:n?slim(c.y+8):wide(c.y+10),s:c.s};
}

/* Plate 8: Bacterial vindication — IS1/IS2 polar insertions (1967-69) and Tn3/Tn5/Tn10 (1974-75) */
function scMC8(n){
  let s='';
  const x0=n?20:32, w=n?320:268;
  /* Left: EM heteroduplex stem-loop of IS1/IS2 inserted in E. coli gal/lac */
  s+=G('a-fade',0,
    T(x0,24,'IS loop in E. coli gal / lac','cname start f13')
    +ln(x0+10,126,x0+w*.38,126,DNA,2.6)+ln(x0+10,132,x0+w*.38,132,NEW,2.6)
    +ln(x0+w*.62,126,x0+w-10,126,DNA,2.6)+ln(x0+w*.62,132,x0+w-10,132,NEW,2.6)
    /* single-stranded insertion loop above duplex */
    +`<path d="M${x0+w*.38} 126 V94 C${x0+w*.24} 42 ${x0+w*.76} 42 ${x0+w*.62} 94 V126" stroke="${DNA}" stroke-width="2.6" fill="none"/>`
    +`<path d="M${x0+w*.38} 132 H${x0+w*.62}" stroke="${NEW}" stroke-width="2.6"/>`
    +T(x0+w*.5,48,'IS1 / IS2 DNA loop','mono mid f11')
    +T(x0+w*.5,154,'wild-type × polar mutant duplex','note mid f11')
  );

  /* Right/Below: Composite antibiotic-resistance transposon (Tn10 / Tn5) */
  const rx=n?20:334, ry=n?186:24, rw=n?320:280;
  s+=G('a-fade',.5,
    T(rx,ry,'Resistance transposon (Tn10)','cname start f13')
    +dsDNA(rx,rx+rw,ry+62,DNA,8)
    +box(rx+18,ry+50,58,32,PAL.teal,3)
    +box(rx+76,ry+50,rw-152,32,PAL.gold,3)
    +box(rx+rw-76,ry+50,58,32,PAL.teal,3)
    +Tc(rx+47,ry+70,'IS10L',INK,10,'mono mid','600')
    +Tc(rx+rw/2,ry+70,'tetR',INK,12,'mono mid','600')
    +Tc(rx+rw-47,ry+70,'IS10R',INK,10,'mono mid','600')
    +arw(rx+24,ry+42,rx+66,ry+42,{blue:1})
    +arw(rx+rw-24,ry+42,rx+rw-66,ry+42,{blue:1})
    +T(rx+rw/2,ry+104,'inverted repeats + drug marker','note mid f11')
  );

  const by=n?320:188;
  const b=bullets(n?20:24,by,[
    ['Insertion sequences, 1967–69','Peter Starlinger, Heinz Saedler and James Shapiro proved that strongly polar mutations in E. coli gal and lac operons were 800–1,400 bp DNA insertions (IS1, IS2).'],
    ['Transposons, 1974–75','Robert Hedges and Alan Jacob named ampicillin-carrying Tn3 a “transposon”; Douglas Berg (Tn5) and Nancy Kleckner (Tn10) turned resistance jumping into a workhorse of bacterial genetics.']
  ],n?43:86,{d0:.9,gap:24});
  return {vb:n?slim(b.y):wide(b.y),s:s+b.s};
}

/* Plate 9: Cut-and-paste DNA transposons vs copy-and-paste retrotransposons + genome share */
function scMC9(n){
  let s='';
  const x0=n?20:24, w=n?320:320;
  /* Two mechanism boxes on left (wide) or top (slim) */
  s+=G('a-fade',0,
    box(x0,24,w,82,PAL.cream,4)
    +T(x0+12,44,'Class II · Cut-and-paste DNA','cname start f13')
    +T(x0+12,62,'Ac/Ds, Tn5, Tn10, Drosophila P, mariner','note start f12')
    +box(x0+12,72,74,22,PAL.teal,3)+Tc(x0+49,87,'DNA',INK,10,'mono mid','600')
    +arw(x0+92,83,x0+136,83,{blue:1})+T(x0+114,76,'excise','note mid f10')
    +box(x0+142,72,96,22,PAL.teal,3)+Tc(x0+190,87,'new locus',INK,10,'mono mid','600')
  );
  s+=G('a-fade',.4,
    box(x0,118,w,92,PAL.cream,4)
    +T(x0+12,138,'Class I · Copy-and-paste via RNA','cname start f13')
    +T(x0+12,156,'Yeast Ty1, human LINE-1 & Alu, maize LTRs','note start f12')
    +box(x0+12,170,62,22,PAL.lilac,3)+Tc(x0+43,185,'DNA',INK,10,'mono mid','600')
    +arw(x0+78,181,x0+106,181)+wave(x0+110,x0+162,181,RNAC,2.4)+T(x0+136,199,'RNA','note mid f10')
    +arw(x0+166,181,x0+196,181,{blue:1})+T(x0+181,173,'RT','mono mid f10')
    +box(x0+202,170,84,22,PAL.lilac,3)+Tc(x0+244,185,'new copy',INK,10,'mono mid','600')
  );

  /* Right/Below: % of genome derived from transposable elements */
  const hx=n?20:366, hy=n?232:34, hw=n?320:250;
  const hb=hbars(n,hx,hy+22,hw,[
    ['Maize',85,PAL.gold,'~85%'],
    ['Human',45,PAL.lilac,'~45%'],
    ['Fruit fly',20,PAL.teal,'~20%'],
    ['E. coli K-12',2,PAL.blue,'~1–2%']
  ],{max:100,lw:n?88:84,vw:48,bh:18,gap:14});
  s+=G('a-fade',.7,T(hx,hy,'Mobile DNA share of genome','cname start f13')+hb.s);

  const by=n?hb.y+18:234;
  const p=para(n?20:24,by,'In 1983 Nina Fedoroff, Joachim Messing and Peter Starlinger cloned maize Ac and Ds directly, confirming that Ds units are internal deletions of the autonomous 4.6 kb Ac transposon.',n?48:90,'note start f13',17,1);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:s+p.s};
}

/* Plate 10: 1983 Unshared Nobel Prize + modern mariner Tn-seq */
function scMC10(n){
  let s='';
  const mx=n?180:106, my=n?70:104;
  s+=G('a-fade',0,medal(mx,my,44,'1983',[['Barbara McClintock','cname mid f14'],['unshared prize, age 81','note mid f12']]));

  const rx=n?20:218, ry=n?192:28, rw=n?320:398;
  /* Tn-seq insertion profile across non-essential vs essential gene */
  const gx1=rx+16, gw1=(rw-44)*0.46, gx2=gx1+gw1+16, gw2=(rw-44)*0.46, gy=ry+96;
  let pins='';
  [0.08,0.18,0.27,0.39,0.51,0.63,0.75,0.88].forEach(f=>{
    const px=gx1+gw1*f;
    pins+=ln(px,gy-34,px,gy-2,BLUE,1.6)+`<circle cx="${FX(px)}" cy="${gy-36}" r="2.4" fill="${BLUE}"/>`;
  });
  s+=G('a-fade',.5,
    T(rx,ry,'From jumping genes to mariner Tn-seq','cname start f14')
    +T(rx,ry+20,'100,000+ random himar1 insertions sequenced in parallel','note start f12')
    +ln(rx+6,gy+12,rx+rw-6,gy+12,DNA,2.6)
    +pins
    +box(gx1,gy,gw1,24,PAL.green,3)+Tc(gx1+gw1/2,gy+16,'non-essential',INK,11,'mono mid','600')
    +box(gx2,gy,gw2,24,PAL.rose,3)+Tc(gx2+gw2/2,gy+16,'essential gene',INK,11,'mono mid','600')
    +Tc(gx2+gw2/2,gy-16,'✕ zero survivors',RED,11,'mono mid','600')
  );

  const by=n?ry+152:216;
  const b=bullets(n?20:24,by,[
    ['Unshared 1983 Nobel Prize','Thirty-two years after the 1951 Cold Spring Harbor Symposium, McClintock became the first woman to win an unshared Nobel Prize in Physiology or Medicine.'],
    ['Genome-wide fitness maps','Modern Tn-seq uses cut-and-paste mariner (himar1) transposase to saturate TA sites across a bacterial genome, revealing every essential or conditionally required gene by insertion dropout.']
  ],n?43:86,{d0:.9,gap:24});
  return {vb:n?slim(b.y):wide(b.y),s:s+b.s};
}

const S=[
  {p:1,title:'Barbara McClintock',draw:scMC1,text:'Working alone in her Cold Spring Harbor maize field and microscope room, Barbara McClintock overturned the assumption that genomes are static strings of beads. By following individual broken chromosomes and spotted corn kernels across generations, she discovered mobile DNA elements twenty years before molecular biology had tools to clone them.'},
  {p:1,title:'Physical crossing-over, 1931',draw:scMC2,text:'In August 1931 Harriet Creighton and McClintock paired a maize chromosome 9 carrying a dark terminal knob and a translocated tail with genetic markers for kernel colour and starch. Recombinants inherited both physical landmarks together, proving that genetic crossing-over is a physical swap of chromosome segments.'},
  {p:1,title:'Breakage–fusion–bridge, 1938–1941',draw:scMC3,text:'When a chromosome loses its protective telomere, its replicated sister chromatids fuse into a two-centromere bridge that is ripped apart at anaphase, creating fresh broken ends at every division. Selfing plants surviving this genome shock in 1944 triggered an outbreak of newly unstable maize loci.'},
  {p:2,title:'Variegated kernels on chromosome 9S',draw:scMC4,text:'Mapping the short arm of chromosome 9, McClintock noticed a break hotspot she called Ds (Dissociator) that failed to stay at one map position. When Ds hopped into the C anthocyanin gene, kernels turned pale—and whenever Ds hopped back out during endosperm growth, clonal wedges of purple pigment reappeared.'},
  {p:2,title:'Two elements: Ac and Ds',draw:scMC5,text:'Crosses proved that Ds never moves or breaks chromosomes on its own. It requires a second mobile element, Ac (Activator), which encodes a diffusible transposase acting in trans on Ds’s terminal repeats either to break chromosome 9S or to transpose Ds to a fresh site.'},
  {p:2,title:'Fixed scar or mobile element?',chips:'acds',draw:scMC6,text:'Test three rival explanations against McClintock’s four classic crosses. Breeding Ac out freezes Ds as a stable recessive mutant; crossing Ac back restores bold sectors; extra doses of Ac paradoxically delay excision into tiny late dots; and excision from C spawns brand-new Ac-dependent mutants elsewhere.'},
  {p:2,title:'The 1951 Cold Spring Harbor silence',draw:scMC7,text:'When McClintock presented her “controlling elements” at Cold Spring Harbor in June 1951, most geneticists reacted with baffled silence. Before the double helix or the lac operon, regulatory elements that physically leapt around the genome seemed incomprehensible, and from 1953 she stopped publishing journal papers on transposition.'},
  {p:3,title:'Bacteria vindicate maize, 1967–1975',draw:scMC8,text:'In the late 1960s James Shapiro, Peter Starlinger and Heinz Saedler found that polar mutations in E. coli gal and lac operons were discrete insertion sequences (IS1 and IS2). Within a few years antibiotic-resistance transposons such as Tn3, Tn5 and Nancy Kleckner’s Tn10 showed that mobile DNA reshapes bacterial genomes everywhere.'},
  {p:3,title:'Cut-and-paste and copy-and-paste',draw:scMC9,text:'Cloning maize Ac and Ds in 1983 confirmed McClintock’s genetic inference base for base: Ds elements are internal deletions of Ac. Genome sequencing soon revealed that cut-and-paste DNA transposons and RNA-mediated retrotransposons make up nearly half of the human genome and about 85 percent of maize.'},
  {p:3,title:'1983 Nobel Prize and modern Tn-seq',draw:scMC10,text:'At eighty-one McClintock received the unshared 1983 Nobel Prize in Physiology or Medicine. Today bacteriologists harness cut-and-paste mariner transposons such as himar1 for Tn-seq, sequencing hundreds of thousands of random insertions at once to map every gene a pathogen needs to survive.'}
];
S.forEach(sc=>{const d=sc.draw;sc.draw=n=>{const o=d(n);return {vb:o.vb,s:ITAL(o.s)};};});
const CHIPS={acds:{list:['1. No Ac','2. +1 Ac','3. 2–3 Ac doses','4. Jumps to new gene'],get:()=>acdsSel,set:k=>acdsSel=k}};
