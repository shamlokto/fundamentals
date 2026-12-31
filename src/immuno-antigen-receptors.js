/*META
{"title":"Antigen Receptors and Genes","eyebrow":"Immunology · an animated primer","h1":"Antibody and TCR architecture, V(D)J recombination, cohesin scanning and repertoire biophysics","parts":["Receptor structures","V(D)J recombination","Junctions & diversity","Exclusion & history"],"foot":"Research-grade primer (Pass 2: primary literature, cryo-EM structures and chromatin-mechanics studies). Gene-segment counts are human functional averages and vary by haplotype.","description":"IgG Y-architecture, cryo-EM BCR and TCR-CD3 complexes, catch-bond mechanosensing, step-by-step IGH V(D)J rearrangement, cohesin loop extrusion, the 12/23 rule and ProtoRAG, RAG hairpins, Artemis and TdT coding vs signal joints, real repertoire diversity, allelic exclusion, and Tonegawa's 1976 experiment."}
META*/
const HC=CAT[0], LC=CAT[2];
function abY(cx,cy,k,o={}){
  const d=(x,y,f,t)=>`<rect x="${FX(x-11*k)}" y="${FX(y-12*k)}" width="${FX(22*k)}" height="${FX(24*k)}" rx="${FX(6*k)}" fill="${f}" stroke="${INK}" stroke-width="1.1"/>`
    +(t&&o.lab?T(FX(x),FX(y+4),t,'mono mid f10'):'');
  let s='';
  /* disulphide hinge bars */
  s+=ln(FX(cx-12*k),FX(cy+1*k),FX(cx+12*k),FX(cy+1*k),INK,1.3)+ln(FX(cx-12*k),FX(cy+5*k),FX(cx+12*k),FX(cy+5*k),INK,1.3);
  [-1,1].forEach(sg=>{
    const hx=cx+sg*38*k, lx=cx+sg*64*k;
    s+=ln(FX(hx),FX(cy-10*k),FX(cx+sg*12*k),FX(cy+2*k),INK,1.5);
    s+=d(cx+sg*12*k,cy+18*k,HC,'CH2')+d(cx+sg*12*k,cy+44*k,HC,'CH3');
    if(o.gly)s+=`<circle cx="${FX(cx+sg*2*k)}" cy="${FX(cy+18*k)}" r="${FX(3*k)}" fill="${PAL.teal}" stroke="${INK}" stroke-width=".8"/>`;
    s+=d(hx,cy-22*k,HC,'CH1')+d(hx,cy-48*k,HC,'VH');
    s+=d(lx,cy-22*k,LC,'CL')+d(lx,cy-48*k,LC,'VL');
    if(o.cdr){
      s+=`<path d="M${FX(hx-8*k)} ${FX(cy-60*k)} h${FX(16*k)} M${FX(lx-8*k)} ${FX(cy-60*k)} h${FX(16*k)}" stroke="${BLUE}" stroke-width="3" stroke-linecap="round"/>`;
    }
  });
  return s;
}

function scR1(n){
  return introPlate(n,{
    q:'How do B and T cells build millions of receptors from DNA pieces and sense force?',
    belief:'Developing B and T cells stitch variable, diversity and joining segments into a unique antigen-receptor exon per cell. Cohesin loop extrusion reels megabases of chromatin past RAG, and intact BCR and TCR complexes decode antigen via ITAMs and mechanical catch bonds.',
    items:['IgG domains, Fab, hinge and Fc','Membrane BCR and TCR–CD3 cryo-EM','Step-by-step IGH V(D)J rearrangement','Cohesin loop extrusion & 12/23 rule','RAG hairpins, Artemis & TdT joints','Tonegawa’s 1976 proof & exclusion'],
    art:(cx,cy)=>abY(cx,cy+4,1.25,{cdr:1,gly:1}),
    artH:150});
}

/* Plate 2: Pure SVG diagram (<60 words) — Y-shaped IgG architecture */
function scR2(n){
  const cx=n?158:285, cy=n?132:142, k=n?1.5:1.85;
  let s=G('a-fade',0,abY(cx,cy,k,{lab:1,cdr:1,gly:1}));
  if(!n){
    /* Left & right callouts */
    s+=G('a-fade',.3,Tc(cx,cy-122,'6 CDR loops (CDR3 at VDJ junction)',BLUE,12,'lab mid','600')
      +ln(cx-70,cy-114,cx-88,cy-100,'#6A5B47',.9)+ln(cx+70,cy-114,cx+88,cy-100,'#6A5B47',.9));
    /* Fab bracket on left, Hinge & Fc brackets on right */
    s+=G('a-fade',.5,`<path d="M124 40 H112 V118 H124" stroke="#6A5B47" stroke-width="1.2" fill="none"/>`
      +T(104,76,'Fab arm','cname end f14')+T(104,94,'antigen binding','note end f12')
      +ln(312,146,426,146,'#6A5B47',.9,'3 3')+T(434,150,'flexible hinge (S–S)','note start f12')
      +ln(292,175,426,178,'#6A5B47',.9)+T(434,182,'N297 glycan','mono start f11')
      +`<path d="M336 156 H348 V244 H336" stroke="#6A5B47" stroke-width="1.2" fill="none"/>`
      +T(360,204,'Fc stem','cname start f14')+T(360,222,'FcγR, C1q, FcRn','note start f12'));
    s+=G('a-fade',.7,box(156,268,18,12,HC,2)+T(180,278,'heavy chain (2×)','note start f12')
      +box(316,268,18,12,LC,2)+T(340,278,'light chain κ or λ (2×)','note start f12'));
    return {vb:wide(300),s};
  }
  s+=G('a-fade',.3,Tc(cx,24,'6 CDR loops (paratope)',BLUE,11,'lab mid','600')
    +`<path d="M276 48 H286 V112 H276" stroke="#6A5B47" stroke-width="1.1" fill="none"/>`
    +T(292,84,'Fab','cname start f13')
    +ln(178,136,284,136,'#6A5B47',.8,'3 3')+T(292,140,'hinge','note start f12')
    +`<path d="M194 148 H204 V216 H194" stroke="#6A5B47" stroke-width="1.1" fill="none"/>`
    +T(212,178,'Fc stem','cname start f13')+T(212,196,'N297 glycan','mono start f10'));
  s+=G('a-fade',.6,box(28,242,16,11,HC,2)+T(50,252,'heavy chain','note start f12')
    +box(184,242,16,11,LC,2)+T(206,252,'light chain (κ/λ)','note start f12'));
  return {vb:slim(270),s};
}

/* Plate 3: NEW pure SVG diagram (<60 words) — Membrane BCR (Igα/Igβ) alongside αβ TCR-CD3 octamer */
function scR3(n){
  const W=n?360:640, x1=n?14:28, x2=W-(n?14:28), my=n?146:154;
  let s=G('a-fade',0,membraneBand(x1,x2,my,16,{sides:['outside','cytoplasm'],sideX:n?16:32}));
  const bx=n?86:164, tx=n?258:466;
  /* Left: Membrane BCR + Igα/Igβ */
  s+=G('a-fade',.3,T(bx,30,'Membrane BCR','cname mid f14')
    +abY(bx-14,96,n?0.85:1.0,{cdr:1})
    +`<rect x="${bx-22}" y="${my-14}" width="6" height="34" rx="2" fill="${HC}" stroke="${INK}"/>`
    +`<rect x="${bx-12}" y="${my-14}" width="6" height="34" rx="2" fill="${HC}" stroke="${INK}"/>`
    /* Igα / Igβ heterodimer docked asymmetrically on one side */
    +box(bx+10,my-34,16,58,PAL.lilac,4)+box(bx+28,my-34,16,58,PAL.lilac,4)
    +T(bx+27,my-42,'Igα/β','mono mid f10')
    +box(bx+11,my+30,14,18,PAL.gold,2)+box(bx+29,my+30,14,18,PAL.gold,2)
    +T(bx+27,my+62,'2 ITAMs','mono mid f11')
    +arw(bx+27,my+68,bx+27,my+96,{w:1.6,blue:1})+T(bx+27,my+112,'Syk → BLNK','mono mid f11'));
  /* Right: αβ TCR-CD3 octamer (TCRαβ + CD3γε + CD3δε + ζζ = 10 ITAMs) */
  s+=G('a-fade',.6,T(tx,30,'αβ TCR–CD3 octamer','cname mid f14')
    +arw(tx,62,tx,42,{w:1.4,blue:1})+T(tx+(n?0:54),n?74:54,'~10 pN catch bond','note mid f10')
    /* TCR α and β */
    +box(tx-20,84,18,32,CAT[1],4)+T(tx-11,104,'Vα','mono mid f10')
    +box(tx+2,84,18,32,CAT[1],4)+T(tx+11,104,'Vβ','mono mid f10')
    +box(tx-20,118,18,26,CAT[1],3)+box(tx+2,118,18,26,CAT[1],3)
    +`<rect x="${tx-14}" y="${my-10}" width="6" height="28" fill="${CAT[1]}" stroke="${INK}"/>`
    +`<rect x="${tx+8}" y="${my-10}" width="6" height="28" fill="${CAT[1]}" stroke="${INK}"/>`
    /* Flanking CD3γε (left), CD3δε (right), central ζζ tails */
    +box(tx-54,my-28,15,50,PAL.teal,4)+box(tx-38,my-28,15,50,PAL.teal,4)+T(tx-39,my-34,'γε','mono mid f10')
    +box(tx+23,my-28,15,50,PAL.teal,4)+box(tx+39,my-28,15,50,PAL.teal,4)+T(tx+39,my-34,'δε','mono mid f10')
    +/* ITAMs: 1 each on γ,ε,δ,ε + 3 each on ζ,ζ = 10 ITAMs */
    [-47,-31,30,46].map(dx=>box(tx+dx-5,my+26,10,13,PAL.gold,2)).join('')
    +[-9,3].map(dx=>ln(tx+dx,my+18,tx+dx,my+66,INK,1.4)+[24,38,52].map(dy=>box(tx+dx-5,my+dy,10,10,PAL.gold,2)).join('')).join('')
    +T(tx-26,my+58,'ζζ','mono end f10')
    +T(tx+28,my+58,'10 ITAMs','mono start f10')
    +arw(tx,my+72,tx,my+96,{w:1.6,blue:1})+T(tx,my+112,'Lck → ZAP-70','mono mid f11'));
  return {vb:n?slim(my+128):wide(my+130),s};
}

/* Plate 4: BCR vs TCR biophysics table */
function scR4(n){
  const rows=[
   ['Complex','mIg + 1 asymmetric Igα/Igβ dimer (2022)','αβ + CD3δε + CD3γε + ζζ octamer (2019)'],
   ['ITAMs','2 ITAMs → Lyn / Syk / BTK','10 ITAMs → Lck & ZAP-70'],
   ['Force sensing','pulls intact antigen off FDCs (myosin IIA)','catch bonds (~10 pN prolongs agonist dwell)'],
   ['Ligands','native proteins, glycans, lipids, haptens','αβ: pMHC; γδ: BTN3A1/2A1, CD1, stress cues'],
   ['After priming','CSR (pre-GC) and SHM (inside GC)','sequence fixed; never hypermutates']];
  const t=wtable(n,['Feature','B-cell receptor','T-cell receptor'],rows,n?[[10,10],[96,18],[228,17]]:[[24,14],[164,34],[400,32]],{y0:30,R:n?352:620});
  const p=para(n?16:24,t.y+14,'TCRs pick out a single foreign peptide among 10,000 self peptides by kinetic proofreading (sequential ITAM phosphorylation needs sustained dwell time) and mechanical catch bonds: ~10 pN pulling force locks agonist pMHC contacts while self antagonists slip apart.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

/* Plate 5: Gene segments and haplotypes (fixed narrow column spacing!) */
function scR5(n){
  const rows=[
   ['Variable (V)','38–46 (haplotype CNV)','34–38','29–33'],
   ['Diversity (D)','23 (3 reading frames)','none','none'],
   ['Joining (J)','6','5','4–5'],
   ['Constant (C)','9 (μ,δ,γ3,γ1,α1,γ2,γ4,ε,α2)','1 (Cκ)','4–5 (Cλ)']];
  const t=wtable(n,['Segment','IGH heavy','IGK κ','IGL λ'],rows,n?[[10,11],[104,16],[224,7],[286,8]]:[[24,16],[180,28],[405,10],[505,10]],{y0:30,R:n?352:620});
  const W=n?360:640, y=t.y+36, x0=n?18:40, x1=W-(n?18:40);
  let s=t.s+G('a-fade',.5,ln(x0,y,x1,y,DNA,2));
  const seg=[['V (38–46)',CAT[0],n?5:9],['D (23)',CAT[1],n?3:4],['J (6)',CAT[2],n?3:4],['C (9)',CAT[3],n?2:3]];
  let x=x0+8;
  seg.forEach(([lab,f,k],j)=>{
    const xStart=x;
    for(let i=0;i<k;i++){s+=G('a-pop',(.6+j*.15).toFixed(2),box(x,y-9,n?10:12,18,f,2));x+=n?13:15;}
    s+=G('a-fade',(.7+j*.15).toFixed(2),T((xStart+x-3)/2,y+25,n?lab.split(' ')[0]:lab,'mono mid f11'));
    x+=n?16:28;
  });
  s+=G('a-fade',1.2,T(x1,y-15,'human IGH (~1.2 Mb, chr 14q32)','note end f11'));
  const p=para(n?16:24,y+46,'Long-read assemblies revealed pervasive human IGH structural polymorphism: individuals differ by dozens of deleted or duplicated V alleles, governing germline neutralising capacity such as IGHV1-69*01 against the influenza haemagglutinin stem.',n?48:90,'note start f13',17,1.3);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:s+p.s};
}

/* Plate 6: Step-by-step germline IGH V(D)J rearrangement (<60 words, fixed x0 so labels never clip!) */
function locRow(x0,y,items,sw,gs,gb,o={}){
  const C={V:CAT[0],D:CAT[1],J:CAT[2],C:CAT[3]}; let x=x0, bx='';
  items.forEach(it=>{
    if(it==='|'){x+=gb-gs;return;}
    if(it==='+'){x-=gs;return;}
    bx+=box(x,y-11,sw,22,C[it[0]],3)+T(x+sw/2,y+4,it,'mono mid f10');
    x+=sw+gs;
  });
  const line=o.rna?wave(x0-8,x-gs+8,y,RNAC,2.5):`<path d="M${x0-8} ${y} H${FX(x-gs+8)}" stroke="${DNA}" stroke-width="2.2"/>`;
  return {s:line+bx,x:x-gs};
}
function scR6(n){
  const sw=n?23:28, gs=n?3:4, gb=n?11:18, x0=n?20:176, dy=n?74:66, y0=n?48:42;
  const rows=[
    ['1. Germline DNA',['V1','V2','|','D1','D2','|','J1','J2','|','Cμ','Cδ'],0,''],
    ['2. D-to-J join',['V1','V2','|','D1','+','J1','J2','|','Cμ','Cδ'],0,'D2 excised'],
    ['3. V-to-DJ exon',['V1','+','D1','+','J1','J2','|','Cμ','Cδ'],0,'V2 excised'],
    ['4. Spliced mRNA',['V1','+','D1','+','J1','+','Cμ'],1,'5′→3′ IgM μ']];
  let s='';
  rows.forEach((r,i)=>{
    const y=y0+i*dy, d=(i*.35).toFixed(2), R=locRow(x0,y,r[1],sw,gs,gb,{rna:r[2]});
    const lab=n?T(x0-4,y-20,r[0],'cname start f13'):T(x0-16,y+5,r[0],'cname end f13');
    s+=G('a-fade',d,lab+R.s+(r[3]?T(R.x+(n?12:16),y+4,r[3],'note start f11'):''));
    if(i<3)s+=G('a-fade',d,arw(x0+(n?110:120),y+15,x0+(n?110:120),y+dy-(n?34:18),{w:1.3,blue:i===2}));
  });
  return {vb:n?slim(y0+3*dy+34):wide(y0+3*dy+36),s};
}

/* Plate 7: NEW pure SVG diagram (<60 words) — Cohesin loop extrusion & linear RAG scanning */
function scR7(n){
  let s='';
  if(!n){
    /* Recombination centre at right; cohesin ring extruding chromatin loop leftward until convergent CTCF */
    s+=G('a-fade',0,T(320,34,'Cohesin reels megabase IGH DNA past tethered RAG1/2','cname mid f15'));
    /* Chromatin loop path */
    s+=G('a-fade',.2,`<path d="M56 178 H210 C210 72 410 72 410 156 H584" stroke="${DNA}" stroke-width="2.6" fill="none"/>`
      +`<path d="M56 206 H584" stroke="${DNA}" stroke-width="2.6" fill="none"/>`
      /* Convergent CTCF barrier on upstream V region */
      +`<polygon points="122,166 142,178 122,190" fill="${RED}" stroke="${INK}"/>`
      +Tc(132,156,'CTCF barrier',RED,11,'mono mid','600')
      /* Upstream V and D blocks riding the extruding loop */
      +box(248,76,34,22,CAT[0],3)+T(265,91,'VH','mono mid f11')
      +box(340,86,32,22,CAT[1],3)+T(356,101,'DH','mono mid f11')
      +arw(292,108,356,126,{w:1.8,blue:1})+T(310,152,'linear scan (WAPL↓)','note mid f11')
      /* Cohesin ring squeezing the two strands at neck x=410 */
      +ring(410,180,18,38,PAL.teal,'cohesin',{ldy:54})
      /* Recombination centre with RAG1/2 bound to JH + Eμ enhancer */
      +blob(486,182,42,32,PAL.lilac)+T(486,180,'RAG1/2','mono mid f11')+T(486,195,'centre','note mid f10')
      +box(470,196,32,20,CAT[2],3)+T(486,210,'JH','mono mid f10')
      +box(536,196,34,20,PAL.gold,3)+T(553,210,'Eμ','mono mid f10')
      /* Downstream CTCF pointing left */
      +`<polygon points="582,194 562,206 582,218" fill="${RED}" stroke="${INK}"/>`);
    return {vb:wide(256),s};
  }
  s+=G('a-fade',0,T(180,28,'Cohesin loop extrusion & RAG scan','cname mid f14'));
  s+=G('a-fade',.2,`<path d="M22 176 H96 C96 74 236 74 236 154 H338" stroke="${DNA}" stroke-width="2.4" fill="none"/>`
    +`<path d="M22 204 H338" stroke="${DNA}" stroke-width="2.4" fill="none"/>`
    +`<polygon points="52,165 70,176 52,187" fill="${RED}" stroke="${INK}"/>`
    +Tc(58,154,'CTCF',RED,10,'mono mid','600')
    +box(126,76,30,20,CAT[0],3)+T(141,90,'VH','mono mid f10')
    +box(182,84,28,20,CAT[1],3)+T(196,98,'DH','mono mid f10')
    +arw(148,116,198,136,{w:1.6,blue:1})+T(166,148,'WAPL↓ scan','note mid f11')
    +ring(232,180,15,36,PAL.teal,'cohesin',{ldy:52})
    +blob(288,182,36,28,PAL.lilac)+T(288,180,'RAG1/2','mono mid f10')
    +box(274,194,28,18,CAT[2],3)+T(288,207,'JH','mono mid f10'));
  return {vb:slim(252),s};
}

/* Plate 8: Pure SVG diagram (<60 words) — 12/23 rule and ProtoRAG */
function scR8(n){
  const W=n?360:640, y=68, x0=n?18:48;
  let s=G('a-fade',0,ln(x0,y,W-x0,y,DNA,2.2));
  const sw=n?30:44, rs=n?{12:22,23:36}:{12:30,23:50};
  let x=x0+(n?6:22);
  const seg=(lab,f)=>{const r=box(x,y-13,sw,26,f,3)+T(x+sw/2,y+5,lab,'mono mid f12');x+=sw;return r;};
  const rss=(sp,dir)=>{const w=rs[sp], y1=y-8, y2=y+8, ym=y;
    const pts=dir>0?`${x},${y1} ${x+w},${ym} ${x},${y2}`:`${x+w},${y1} ${x},${ym} ${x+w},${y2}`;
    const r=`<polygon points="${pts}" fill="${sp===12?PAL.teal:PAL.gold}" stroke="${INK}" stroke-width="1"/>`+T(x+w/2,y-15,sp+'-RSS','mono mid f10');
    x+=w;return r;};
  const vx=x+sw+rs[23]/2;
  s+=G('a-pop',.2,seg('V',CAT[0])+rss(23,1)); x+=n?18:44;
  const d1x=x+rs[12]/2;
  s+=G('a-pop',.4,rss(12,-1)+seg('D',CAT[1]));
  const d2x=x+rs[12]/2;
  s+=G('a-pop',.4,rss(12,1)); x+=n?18:44;
  const jx=x+rs[23]/2;
  s+=G('a-pop',.6,rss(23,-1)+seg('J',CAT[2]));
  /* Allowed 12+23 arches below; forbidden 23+23 V-to-J arch above with red X */
  s+=G('a-fade',.8,`<path d="M${FX(d2x)} ${y+14} Q${FX((d2x+jx)/2)} ${y+56} ${FX(jx)} ${y+14}" stroke="${BLUE}" stroke-width="1.8" fill="none"/>`
    +T((d2x+jx)/2,n?y+65:y+54,'12 + 23 ✓ (D→J)','mono mid f10')
    +`<path d="M${FX(vx)} ${y+14} Q${FX((vx+d1x)/2)} ${y+56} ${FX(d1x)} ${y+14}" stroke="${BLUE}" stroke-width="1.8" fill="none"/>`
    +T((vx+d1x)/2,n?y+50:y+54,'23 + 12 ✓ (V→DJ)','mono mid f10')
    +`<path d="M${FX(vx)} ${y-28} Q${FX((vx+jx)/2)} ${y-68} ${FX(jx)} ${y-28}" stroke="${RED}" stroke-width="1.4" stroke-dasharray="4 3" fill="none"/>`
    +Tc((vx+jx)/2,y-50,'direct V→J (23 + 23) ✕ blocked',RED,11,'mono mid','600'));
  s+=G('a-fade',1,box(n?18:72,y+80,n?324:496,36,PAL.sand,5)
    +T(W/2,y+102,n?'heptamer CACAGTG – 12/23 spacer – nonamer':'RSS = heptamer (CACAGTG) – 12 or 23 bp spacer – AT-rich nonamer (from ProtoRAG transposon)','note mid f11'));
  return {vb:n?slim(y+130):wide(y+132),s};
}

/* Plate 9: NEW pure SVG diagram (<60 words) — RAG hairpins, Artemis nicking, TdT N-nucleotides, coding vs signal joint */
function scR9(n){
  let s='';
  const lx=n?18:34, rx=n?342:606, mid=n?180:320;
  /* Step 1: RAG cleavage -> coding hairpins + blunt RSS ends */
  s+=G('a-fade',0,badge(lx+8,26,'1')+T(lx+24,30,'RAG1/2 seals coding hairpins','cname start f13')
    +dsDNA(lx+10,mid-(n?56:88),60,CAT[0],10,{ends:true})
    +`<path d="M${mid-(n?56:88)} 60 A5 5 0 0 1 ${mid-(n?56:88)} 70" stroke="${CAT[0]}" stroke-width="2.4" fill="none"/>`
    +cut(mid-(n?52:84),55)
    +`<polygon points="${mid-(n?32:54)},57 ${mid-(n?14:28)},65 ${mid-(n?32:54)},73" fill="${PAL.gold}" stroke="${INK}"/>`
    +`<polygon points="${mid+(n?32:54)},57 ${mid+(n?14:28)},65 ${mid+(n?32:54)},73" fill="${PAL.teal}" stroke="${INK}"/>`
    +`<path d="M${mid+(n?56:88)} 60 A5 5 0 0 0 ${mid+(n?56:88)} 70" stroke="${CAT[1]}" stroke-width="2.4" fill="none"/>`
    +cut(mid+(n?52:84),55)
    +dsDNA(mid+(n?56:88),rx-10,60,CAT[1],10));
  /* Step 2: Artemis off-centre hairpin nick + TdT random N-additions */
  s+=G('a-fade',.4,badge(lx+8,112,'2')+T(lx+24,116,'Artemis nicks hairpins (P); TdT adds N bases','cname start f13')
    +dsDNA(lx+10,mid-(n?58:86),146,CAT[0],10)
    +`<path d="M${mid-(n?58:86)} 146 h18" stroke="${CAT[0]}" stroke-width="2.4"/>`
    +Tc(mid-(n?50:76),138,'P',INK,10,'mono mid','600')
    +`<path d="M${mid-(n?36:60)} 146 h${n?72:120} M${mid-(n?36:60)} 156 h${n?72:120}" stroke="${NEW}" stroke-width="2.8" stroke-dasharray="5 3"/>`
    +Tc(mid,138,n?'TdT +N':'TdT: +N nucleotides',NEW,10,'mono mid','600')
    +`<path d="M${mid+(n?40:68)} 156 h18" stroke="${CAT[1]}" stroke-width="2.4"/>`
    +dsDNA(mid+(n?58:86),rx-10,146,CAT[1],10));
  /* Step 3: NHEJ -> variable CDR3 coding joint + excised circular signal joint */
  const cy=224;
  s+=G('a-fade',.8,badge(lx+8,190,'3')+T(lx+24,194,'NHEJ (Ku70/80–XRCC4–LigIV) joins ends','cname start f13')
    +box(lx+10,cy-14,n?56:116,26,CAT[0],3)+T(lx+(n?38:68),cy+3,'V / D','mono mid f11')
    +box(lx+(n?66:126),cy-14,n?88:112,26,NEWL,3)+T(lx+(n?110:182),cy+3,'CDR3 (P+N)','mono mid f10')
    +box(lx+(n?154:238),cy-14,n?56:116,26,CAT[1],3)+T(lx+(n?182:296),cy+3,'D / J','mono mid f11')
    +T(lx+(n?110:182),cy+28,'imprecise coding joint','note mid f11')
    /* Excised signal joint circle on right */
    +`<circle cx="${n?294:504}" cy="${cy}" r="22" fill="none" stroke="${INK}" stroke-width="1.3" stroke-dasharray="4 2"/>`
    +`<polygon points="${n?294:504},${cy-27} ${n?284:492},${cy-19} ${n?294:504},${cy-15}" fill="${PAL.gold}" stroke="${INK}"/>`
    +`<polygon points="${n?294:504},${cy-27} ${n?304:516},${cy-19} ${n?294:504},${cy-15}" fill="${PAL.teal}" stroke="${INK}"/>`
    +T(n?294:504,cy+6,'TREC','mono mid f10')
    +T(n?294:504,cy+36,'signal joint','note mid f11'));
  return {vb:n?slim(274):wide(274),s};
}

/* Plate 10: Diversity explorer (0 clipping/overlap) */
const DIV=[
 {h:'Combinatorial & VH bias',rows:[
  ['Arithmetic','~40 V × 23 D × 6 J ≈ 5,500 H × 320 L ≈ 1.8×10⁶'],
  ['Non-uniform','RSS strength, CTCF loops and CNV skew V usage'],
  ['Germline V','IGHV1-69 hits flu stem; IGHV3-53 hits SARS2 RBD']],
  note:'AIRR-seq shows repertoires are germline-biased.'},
 {h:'Junctional diversity (CDR3)',rows:[
  ['P-bases','asymmetric Artemis hairpin nicking creates palindromes'],
  ['TdT N-bases','untemplated bases; high in pro-B (IGH) & TCRα/β'],
  ['Dominance','CDR3 carries >99.9% of theoretical sequence variety']],
  note:'Pre-B light chains lack TdT, keeping CDR3L short.'},
 {h:'Real vs theoretical space',rows:[
  ['Theoretical','textbooks quote >10¹⁵ potential BCR or TCR sequences'],
  ['Human body','~10¹¹–10¹² lymphocytes; ~10⁸–10¹⁰ naive clonotypes'],
  ['Public clones','low-N fetal or convergent clones recur across people']],
  note:'Real repertoires sample a structured fraction.'}];
let divSel=0;
function scR10(n){
  const c=DIV[divSel];
  return explorer(n,{h:c.h,sub:'repertoire diversity',rows:c.rows,note:c.note},{y:32});
}

/* Plate 11: Allelic exclusion flow diagram (<60 words) */
function scR11(n){
  const N=n?{
    h:{x:180,y:40,w:236,t:'1st IGH allele rearranges|V-to-DJ asynchronously',f:CAT[0]},
    p:{x:180,y:124,w:236,t:'pre-BCR (μ + VpreB/λ5)|signals via Syk / BTK',f:CAT[3]},
    s:{x:180,y:208,w:236,t:'RAG2 degraded; 2nd IGH|compacted at lamina',f:CAT[1]},
    l:{x:180,y:292,w:236,t:'RAG returns in small pre-B:|IGK → IGL light chain',f:CAT[2]}}
  :{
    h:{x:172,y:56,w:248,t:'1st IGH allele rearranges|V-to-DJ asynchronously',f:CAT[0]},
    p:{x:468,y:56,w:248,t:'pre-BCR (μ + VpreB/λ5)|signals via Syk / BTK',f:CAT[3]},
    s:{x:468,y:164,w:248,t:'RAG2 degraded; 2nd IGH|compacted at lamina',f:CAT[1]},
    l:{x:172,y:164,w:248,t:'RAG returns in small pre-B:|IGK → IGL light chain',f:CAT[2]}};
  let s=G('a-fade',0,flow(N,[['h','p',''],['p','s',''],['s','l','']]));
  const iy=n?342:222;
  s+=G('a-fade',.6,inh(n?28:200,iy,n?68:260,iy,{})+Tc(n?76:272,iy+4,n?'silences 2nd IGH (10–30% dual TCRα)':'blocks 2nd IGH (exception: 10–30% dual TCRα)',RED,11,'note start'));
  return {vb:n?slim(iy+22):wide(iy+24),s};
}

/* Plate 12: NEW pure SVG diagram (<60 words) — Tonegawa's 1976 restriction-digest proof */
function scR12(n){
  let s='';
  const lx=n?16:36;
  s+=G('a-fade',0,T(lx,28,n?'Tonegawa (1976): somatic DNA join':'Hozumi & Tonegawa (1976): somatic DNA rearrangement','cname start '+(n?'f13':'f15')));
  if(!n){
    /* Left: Restriction maps of Embryo vs Myeloma DNA; Right: Gel bands */
    const y1=88, y2=174;
    s+=G('a-fade',.2,T(36,y1-26,'Embryo germline DNA (BamHI cuts)','lab start f13')
      +dsDNA(36,396,y1,DNA,8)
      +cut(56,y1-4)+box(96,y1-7,46,22,CAT[0],3)+T(119,y1+8,'V','mono mid f11')+cut(186,y1-4)
      +cut(246,y1-4)+box(306,y1-7,46,22,CAT[3],3)+T(329,y1+8,'C','mono mid f11')+cut(380,y1-4)
      +T(120,y1+30,'fragment A','note mid f11')+T(314,y1+30,'fragment B','note mid f11'));
    s+=G('a-fade',.5,T(36,y2-26,'B-cell (myeloma) DNA: middle cut site deleted','lab start f13')
      +dsDNA(36,320,y2,DNA,8)
      +cut(56,y2-4)+box(116,y2-7,46,22,CAT[0],3)+T(139,y2+8,'V','mono mid f11')
      +box(164,y2-7,46,22,CAT[3],3)+T(187,y2+8,'C','mono mid f11')+cut(286,y2-4)
      +T(172,y2+30,'single joined V+C fragment','note mid f11'));
    /* Southern / hybridisation gel on right */
    s+=G('a-fade',.8,box(436,56,168,162,PAL.cream,6)
      +T(482,76,'Embryo','mono mid f11')+T(558,76,'B cell','mono mid f11')
      +ln(448,84,592,84,'#6A5B47',1)
      /* Embryo: two separate bands */
      +`<rect x="460" y="104" width="44" height="8" rx="2" fill="${CAT[3]}" stroke="${INK}"/>`+T(454,112,'C','mono end f10')
      +`<rect x="460" y="168" width="44" height="8" rx="2" fill="${CAT[0]}" stroke="${INK}"/>`+T(454,176,'V','mono end f10')
      /* B cell: one co-migrating band! */
      +`<rect x="536" y="136" width="22" height="10" rx="2" fill="${CAT[0]}" stroke="${INK}"/>`
      +`<rect x="558" y="136" width="22" height="10" rx="2" fill="${CAT[3]}" stroke="${INK}"/>`
      +T(558,162,'V + C together','note mid f11')
      +T(520,204,'Nobel Prize 1987','mono acc mid f11'));
    return {vb:wide(236),s};
  }
  const y1=80, y2=160;
  s+=G('a-fade',.2,T(16,y1-24,'Embryo DNA: V and C on 2 fragments','lab start f12')
    +dsDNA(16,340,y1,DNA,7)
    +cut(28,y1-4)+box(62,y1-7,36,20,CAT[0],3)+T(80,y1+7,'V','mono mid f10')+cut(142,y1-4)
    +cut(196,y1-4)+box(246,y1-7,36,20,CAT[3],3)+T(264,y1+7,'C','mono mid f10')+cut(326,y1-4));
  s+=G('a-fade',.5,T(16,y2-24,'B-cell DNA: somatic join deletes middle site','lab start f12')
    +dsDNA(16,280,y2,DNA,7)
    +cut(28,y2-4)+box(96,y2-7,36,20,CAT[0],3)+T(114,y2+7,'V','mono mid f10')
    +box(134,y2-7,36,20,CAT[3],3)+T(152,y2+7,'C','mono mid f10')+cut(254,y2-4));
  s+=G('a-fade',.8,box(46,196,268,116,PAL.cream,6)
    +T(116,216,'Embryo','mono mid f11')+T(234,216,'B cell','mono mid f11')
    +ln(62,224,298,224,'#6A5B47',1)
    +`<rect x="94" y="238" width="44" height="8" rx="2" fill="${CAT[3]}" stroke="${INK}"/>`+T(86,246,'C','mono end f10')
    +`<rect x="94" y="280" width="44" height="8" rx="2" fill="${CAT[0]}" stroke="${INK}"/>`+T(86,288,'V','mono end f10')
    +`<rect x="212" y="258" width="22" height="9" rx="2" fill="${CAT[0]}" stroke="${INK}"/>`
    +`<rect x="234" y="258" width="22" height="9" rx="2" fill="${CAT[3]}" stroke="${INK}"/>`
    +T(234,284,'V + C co-migrate','note mid f11')
    +T(180,304,'Nobel Prize 1987','mono acc mid f10'));
  return {vb:slim(328),s};
}

/* Plate 13: Milestones */
function scR13(n){
  const rows=[
   ['1965','Dreyer & Bennett','propose separate V and C genes for one chain'],
   ['1976','Hozumi & Tonegawa','somatic V–C DNA rearrangement (Nobel 1987)'],
   ['1989–90','Schatz, Oettinger, Baltimore','clone RAG1 and RAG2 recombinase genes'],
   ['2016','Huang et al.','discover living ProtoRAG transposon in amphioxus'],
   ['2019','Dong et al.','cryo-EM structure of intact human TCR–CD3 octamer'],
   ['2019–20','Zhang, Jain, Alt et al.','cohesin loop extrusion drives linear RAG scanning'],
   ['2022','Ma; Dong; Su et al.','cryo-EM structures of intact IgM and IgG BCRs']];
  const t=wtable(n,['Year','Who','Finding'],rows,n?[[10,7],[66,14],[176,22]]:[[24,8],[100,24],[310,38]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

const S=[
 {p:1,title:'One cell, one specificity',draw:scR1,text:"Humans carry fewer than 25,000 protein-coding genes yet build billions of distinct antigen receptors. Developing lymphocytes solve this by cutting and pasting V, D and J gene segments inside their own chromosomes, then coupling the resulting receptors to ITAM signalling modules."},
 {p:1,title:'Antibody Y-architecture: Fab, hinge and Fc',draw:scR2,text:"An IgG monomer pairs two identical heavy chains (VH–CH1–hinge–CH2–CH3) with two κ or λ light chains (VL–CL). Six hypervariable CDR loops at the VH/VL tips form two antigen-binding Fab sites, a disulphide hinge gives reach, and the glycosylated CH2–CH3 Fc stem engages Fc receptors, C1q and FcRn."},
 {p:1,title:'Membrane BCR and TCR–CD3 complexes',draw:scR3,text:"Neither transmembrane antibody nor αβ TCR has signalling tails of its own. Intact cryo-EM structures showed that a membrane BCR docks asymmetrically onto one Igα/Igβ heterodimer (2 ITAMs → Syk, Science 2022), whereas αβ TCR assembles with CD3γε, CD3δε and ζζ into an octamer housing 10 ITAMs (Lck/ZAP-70, Nature 2019)."},
 {p:1,title:'BCR and TCR biophysics',draw:scR4,text:"BCRs bind intact 3D epitopes and pull antigen mechanically off follicular dendritic cells, whereas αβ TCRs inspect linear peptide–MHC using kinetic proofreading and ~10 pN mechanical catch bonds that prolong agonist lifetime while letting self peptides slip away."},
 {p:2,title:'Gene segments and human haplotypes',draw:scR5,text:"Heavy chains assemble V, D and J segments upstream of nine functional constant genes; κ and λ light chains join V directly to J. Long-read genome assemblies revealed striking human IGH copy-number variation that shapes germline neutralising responses across individuals."},
 {p:2,title:'Step-by-step IGH V(D)J rearrangement',draw:scR6,text:"Heavy-chain assembly always runs in strict order on chromosomal DNA: first a D segment joins a J segment by deleting intervening DNA, then an upstream V joins DJ to complete the variable exon. Remaining downstream J segments are transcribed into primary RNA and removed by ordinary RNA splicing to Cμ (and Cδ)."},
 {p:2,title:'Cohesin loop extrusion and RAG scanning',draw:scR7,text:"Distant V segments across the 1.2 Mb IGH locus do not find RAG by slow 3D diffusion. Pro-B cells downregulate the cohesin-unloader WAPL so cohesin extrudes chromatin linearly past J-tethered RAG1/2 in the recombination centre until convergent CTCF barriers stall scanning (Alt lab, 2019–20)."},
 {p:2,title:'The 12/23 rule and ProtoRAG',draw:scR8,text:"RAG synapsis pairs one 12-bp (~1 DNA turn) and one 23-bp (~2 turns) recombination signal sequence, forbidding direct V-to-J skips on IGH (backed by beyond-12/23 sequence rules on TCRβ). RAG1/2 evolved ~500 million years ago from a domesticated transposon whose cousin ProtoRAG still jumps in amphioxus; cryptic RSS cuts can trigger ALL translocations."},
 {p:3,title:'RAG hairpins, Artemis and TdT joints',draw:scR9,text:"RAG nicks one DNA strand and catalyses transesterification to seal coding ends into covalent hairpins while leaving blunt RSS ends. DNA-PKcs activates Artemis to nick hairpins off-centre (yielding palindromic P-nucleotides), TdT adds random template-free N-nucleotides into CDR3, and Ku70/80–XRCC4–Ligase IV NHEJ seals both the coding joint and the excised TREC/KREC signal circle."},
 {p:3,title:'Real vs theoretical repertoire diversity',chips:'div',draw:scR10,text:"Although junctional arithmetic exceeds 10¹⁵ possible receptors, deep repertoire sequencing proves a human body carries ~10⁸–10¹⁰ unique naive clonotypes shaped by germline VH motifs and shared low-N public clonotypes."},
 {p:4,title:'Allelic exclusion mechanics',draw:scR11,text:"Asynchronous replication and nuclear-lamina tethering let one IGH allele attempt V-to-DJ first. A productive μ chain forms a pre-BCR with VpreB/λ5, triggering CDK2-coupled RAG2 degradation and compaction of the second IGH allele — whereas TCRα rearranges biallelically until positive selection succeeds, leaving 10–30% of T cells with two TCRα chains."},
 {p:4,title:'Tonegawa’s 1976 restriction-digest proof',draw:scR12,text:"How did immunologists prove genes move in somatic cells? Nobumichi Hozumi and Susumu Tonegawa cut mouse embryo DNA versus myeloma B-cell DNA with BamHI: V and C probes hit two separate large restriction fragments in embryos, but converged onto a single rearranged fragment in B cells (1987 Nobel Prize)."},
 {p:4,title:'Primary milestones',draw:scR13,text:"From Dreyer and Bennett’s 1965 two-gene hypothesis and Tonegawa’s 1976 digest to RAG cloning (1989–90), ProtoRAG (2016), cohesin scanning (2019–20) and intact TCR/BCR cryo-EM (2019–22), receptor assembly is now understood from transposon evolution to atomic structure."}];
const CHIPS={div:{list:['Combinatorial & bias','Junctional (CDR3)','Real vs theoretical'],get:()=>divSel,set:k=>divSel=k}};
