/*META
{"title":"Class Switching and Effector Functions","eyebrow":"Immunology · an animated primer","h1":"Five antibody architectures, deletional switch loops, Fc signalling, hexameric C1q and FcRn rescue","parts":["Five antibody classes","Switch recombination","Fc receptors & complement","FcRn, TRIM21 & species"],"foot":"Research-grade primer (Pass 2: primary literature, cryo-EM structures and Fc glycoengineering). Serum concentrations are adult human reference values.","description":"Drawn architectures and valencies of IgM, IgD, IgG, IgA and IgE, IGH locus AID/cohesin switch-circle excision, cytokine and Tfh13 switch control, activating ITAM vs inhibitory FcgammaRIIB SHIP-1 signalling, N297 afucosylation, hexameric IgG C1q recruitment, pH-dependent FcRn recycling, cytosolic TRIM21, and human vs mouse subclasses."}
META*/
const CYT=[
 {k:'IL-4 / IL-13',h:'IL-4 and Tfh13 IL-13',rows:[
  ['Source','Th2, Tfh2 and Tfh13 (Tfh13 drives high-affinity IgE)'],
  ['Human','switches to IgG4 and IgE via STAT6'],
  ['Mouse','switches to IgG1 and IgE'],
  ['Therapy','dupilumab (anti-IL-4Rα) blocks type 2 switching']],
  note:'Most CSR happens pre-GC at the T–B border (Roco 2019).'},
 {k:'IFN-γ',h:'IFN-γ antiviral axis',rows:[
  ['Source','Th1, Tfh1 and NK cells'],
  ['Human','favours IgG1 and IgG3 (plus T-bet⁺ B cells)'],
  ['Mouse','switches to IgG2a (or IgG2c in C57BL/6)'],
  ['Role','high A/I FcγR opsonisation and C1q fixation']],
  note:'Pairs potent ADCC and complement with Th1 immunity.'},
 {k:'TGF-β (αvβ8)',h:'Mucosal TGF-β and APRIL',rows:[
  ['Source','gut DC integrin αvβ8 unlocks latent TGF-β'],
  ['Human','switches to IgA1 and colonic APRIL-driven IgA2'],
  ['Mouse','switches to IgA and IgG2b'],
  ['Setting','Peyer’s patches (SED) and isolated lymphoid follicles']],
  note:'Coupled with vitamin A retinoic-acid gut homing.'},
 {k:'IL-21',h:'Follicular IL-21 drive',rows:[
  ['Source','Tfh and non-lymphoid Tph cells'],
  ['Human','potent driver of IgG1, IgG3 and IgA switching'],
  ['Mouse','sustains GC B cells and dampens direct IgE'],
  ['Output','drives IRF4ʰⁱ Blimp-1⁺ plasma-cell differentiation']],
  note:'IL-21 + CD40L is the core T-dependent switch engine.'}];
let cytSel=0;

function miniY(cx,cy,k,col,ang=0){
  return `<g transform="translate(${FX(cx)} ${FX(cy)}) rotate(${FX(ang)}) scale(${k})">`
    +`<path d="M0 16 V-2 M0 -2 L-13 -16 M0 -2 L13 -16" stroke="${col}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
    +`<path d="M-8 -4 L-17 -13 M8 -4 L17 -13" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></g>`;
}

function scC1(n){
  return introPlate(n,{
    q:'How does swapping a constant tail retarget one binding site across blood, mucus and cells?',
    belief:'Class-switch recombination splices an unchanged VDJ exon onto new heavy-chain constant genes via cohesin loop extrusion. Downstream effector power is then sculpted by N297 Fc afucosylation, hexameric C1q docking, IgG4 Fab-arm exchange, pH-dependent FcRn rescue and cytosolic TRIM21.',
    items:['Shapes & valencies of IgM, D, G, A, E','IGH locus AID loop-out & switch circle','Activating ITAM vs FcγRIIB SHIP-1 brake','N297 afucosylation & hexameric IgG C1q','pH 6.0 → 7.4 FcRn endosomal rescue','Cytosolic TRIM21 & mouse vs human FcRs'],
    art:(cx,cy)=>['IgM','IgG','IgA','IgE'].map((t,i)=>{
      const x=cx-108+i*56;
      return box(x,cy-15,50,30,CAT[i],4)+T(x+25,cy+5,t,'mono mid f12');
    }).join('')+T(cx,cy+38,'unchanged VDJ paratope,','note mid f12')+T(cx,cy+54,'swapped Fc effector tail','note mid f12'),
    artH:125});
}

/* Plate 2: NEW pure SVG diagram (<60 words) — Side-by-side shapes & valencies of IgM, IgD, IgG, IgA, IgE */
function scC2(n){
  let s='';
  /* 1. IgM asymmetric pentamer (50° gap + J chain, 10 sites) */
  const drawIgM=(cx,cy,k)=>{
    let g=[0,62,124,186,248].map(a=>{
      const r=22*k, rad=(a-115)*Math.PI/180;
      return miniY(cx+r*Math.cos(rad),cy+r*Math.sin(rad),0.72*k,BLUE,a-25);
    }).join('');
    g+=`<circle cx="${cx}" cy="${cy}" r="${9*k}" fill="none" stroke="${INK}" stroke-width="1.1"/>`
      +`<circle cx="${FX(cx+15*k)}" cy="${FX(cy+10*k)}" r="${5*k}" fill="${PAL.gold}" stroke="${INK}"/>`;
    return g;
  };
  /* 2. IgD monomer with long hinge */
  const drawIgD=(cx,cy,k)=>miniY(cx,cy,1.0*k,CAT[4],0)+ln(cx-5*k,cy+2*k,cx+5*k,cy+2*k,PAL.gold,2.5);
  /* 3. IgG classic monomer */
  const drawIgG=(cx,cy,k)=>miniY(cx,cy,1.05*k,BLUE,0)+`<circle cx="${cx}" cy="${FX(cy+7*k)}" r="${2.6*k}" fill="${PAL.teal}" stroke="${INK}"/>`;
  /* 4. IgA J-chain boomerang dimer + SC */
  const drawIgA=(cx,cy,k)=>miniY(cx-16*k,cy-2*k,0.88*k,TEAL,-78)+miniY(cx+16*k,cy-2*k,0.88*k,TEAL,78)
    +`<circle cx="${cx}" cy="${FX(cy+2*k)}" r="${4.8*k}" fill="${PAL.gold}" stroke="${INK}"/>`
    +`<path d="M${FX(cx-10*k)} ${FX(cy-9*k)} Q${cx} ${FX(cy+12*k)} ${FX(cx+10*k)} ${FX(cy-9*k)}" stroke="${PAL.lilac}" stroke-width="2.4" fill="none"/>`;
  /* 5. IgE monomer with extra CH domain (4 C domains) */
  const drawIgE=(cx,cy,k)=>miniY(cx,cy-4*k,1.0*k,PURP,0)+`<rect x="${FX(cx-4*k)}" y="${FX(cy+10*k)}" width="${FX(8*k)}" height="${FX(10*k)}" rx="2" fill="${PAL.lilac}" stroke="${INK}"/>`;

  if(!n){
    const cols=[
      [78,'IgM',drawIgM,'pentamer + J','10 sites (50° gap)'],
      [204,'IgD',drawIgD,'long hinge','2 sites (naive B)'],
      [324,'IgG1–4',drawIgG,'monomer','2 sites (IgG4 swaps)'],
      [448,'SIgA',drawIgA,'J-chain dimer','4 sites (+ SC)'],
      [568,'IgE',drawIgE,'4-CH monomer','2 sites (FcεRI)']];
    cols.forEach(([x,nm,fn,l1,l2],i)=>{
      s+=G('a-fade',(.12*i).toFixed(2),T(x,34,nm,'cname mid f15')
        +fn(x,104,1.15)
        +T(x,172,l1,'mono mid f11')+T(x,190,l2,'note mid f11'));
    });
    return {vb:wide(212),s};
  }
  const items=[
    [68,68,'IgM',drawIgM,'pentamer + J','10 sites'],
    [186,68,'IgD',drawIgD,'long hinge','2 sites'],
    [296,68,'IgG',drawIgG,'monomer','2 sites'],
    [114,202,'SIgA',drawIgA,'J dimer + SC','4 sites'],
    [252,202,'IgE',drawIgE,'Cε1–4 stem','2 sites']];
  items.forEach(([x,y,nm,fn,l1,l2],i)=>{
    s+=G('a-fade',(.12*i).toFixed(2),T(x,y-36,nm,'cname mid f14')
      +fn(x,y+12,0.95)
      +T(x,y+64,l1,'mono mid f10')+T(x,y+78,l2,'note mid f10'));
  });
  return {vb:slim(296),s};
}

/* Plate 3: Quantitative profile table (fixed narrow column spacing so 0 overlap!) */
function scC3(n){
  const rows=[
   ['IgM','asymmetric pentamer + J + AIM','1.5','first response; fixes C1q strongly'],
   ['IgD','flexible-hinge monomer','0.03','naive B-cell BCR; mucosal basophils'],
   ['IgG1–4','monomer (IgG4 swaps Fab arms)','12','serum workhorse; FcRn; placental'],
   ['IgA1–2','blood monomer; mucosal J dimer','3','3–5 g/day mucosal barrier guard'],
   ['IgE','bent Cε2–4 monomer (no hinge)','trace','mast-cell FcεRI (Kd ~0.1 nM)']];
  const t=wtable(n,['Class','Structure','mg/mL',n?'Role':'Signature role'],rows,n?[[10,6],[58,15],[172,5],[228,17]]:[[24,8],[98,27],[316,7],[384,31]],{y0:30,R:n?352:620});
  const p=para(n?16:24,t.y+14,'Cryo-EM (Li et al., Science 2020) proved serum IgM is a five-membered ring with a 50° gap holding J chain and AIM/CD5L rather than a symmetric star, while human IgG4 swaps half-molecules in vivo (Fab-arm exchange) to become bispecific and non-cross-linking.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

/* Plate 4: Drawn IGH constant locus, AID at switch (S) regions & looped excision circle (<60 words!) */
function scC4(n){
  const W=n?360:640, x0=n?14:28, y1=56;
  const genes=['VDJ','Cμ','Cδ','Cγ3','Cγ1','Cα1','Cγ2','Cγ4','Cε','Cα2'];
  const gw=n?29:52, gap=n?4:7;
  let s=G('a-fade',0,T(x0,28,n?'1. IGH locus: AID cuts Sμ and Sγ1':'1. Human IGH locus: AID cuts R-loops at Sμ and Sγ1','cname start '+(n?'f13':'f14'))
    +ln(x0,y1,W-x0,y1,DNA,2));
  genes.forEach((g,i)=>{
    const x=x0+i*(gw+gap);
    const fill=i===0?CAT[0]:(g==='Cγ1'?CAT[2]:(i<4?PAL.sand:CAT[6]));
    if(i===1||i===4){
      s+=G('a-fade',.3,`<circle cx="${x-3}" cy="${y1}" r="3.5" fill="${PAL.gold}" stroke="${INK}"/>`+cut(x-3,y1-10));
    }
    s+=G('a-pop',(.08*i).toFixed(2),box(x,y1-12,gw,24,fill,3)+T(x+gw/2,y1+4,n?g.replace('C',''):g,'mono mid f10'));
  });
  /* Cohesin loop arch bridging Sμ (before Cμ, i=1) to Sγ1 (before Cγ1, i=4) */
  const sx1=x0+1*(gw+gap)-3, sx2=x0+4*(gw+gap)-3;
  s+=G('a-fade',.5,`<path d="M${sx1} ${y1+14} Q${(sx1+sx2)/2} ${y1+52} ${sx2} ${y1+14}" stroke="${BLUE}" stroke-width="1.6" stroke-dasharray="4 3" fill="none"/>`
    +T((sx1+sx2)/2,y1+48,'cohesin + 3′RR aligns Sμ–Sγ1','note mid f11'));
  /* Tier 2: Joined VDJ-Cγ1 chromosome + looped-out switch excision circle */
  const y2=158;
  const after=['VDJ','Cγ1','Cα1','Cγ2','Cγ4','Cε','Cα2'];
  s+=G('a-fade',.8,T(x0,y2-24,n?'2. NHEJ: same VDJ, new Cγ1 tail':'2. 53BP1–Shieldin & NHEJ: same VDJ, new Cγ1 tail','cname start '+(n?'f13':'f14'))
    +ln(x0,y2,x0+after.length*(gw+gap),y2,DNA,2));
  after.forEach((g,i)=>{
    const x=x0+i*(gw+gap);
    const fill=i===0?CAT[0]:(i===1?CAT[2]:CAT[6]);
    s+=G('a-fade',.9,box(x,y2-12,gw,24,fill,3)+T(x+gw/2,y2+4,n?g.replace('C',''):g,'mono mid f10'));
  });
  const cx=n?298:522, cr=n?28:34;
  s+=G('a-fade',1.1,`<circle cx="${cx}" cy="${y2+4}" r="${cr}" fill="${PAL.sand}" fill-opacity=".45" stroke="${INK}" stroke-width="1.3" stroke-dasharray="4 2"/>`
    +T(cx,y2+2,'Cμ–Cδ–Cγ3','mono mid f10')+T(cx,y2+16,'circle lost','note mid f10')
    +T(x0,y2+34,n?'VDJ unchanged · sequential Cε open':'VDJ unchanged · downstream Cε still available for sequential switch','note start f11'));
  return {vb:n?slim(y2+50):wide(y2+52),s};
}

/* Plate 5: Cytokines explorer (0 clipping on wide or narrow!) */
function scC5(n){
  const c=CYT[cytSel];
  return explorer(n,{h:c.h,sub:'switch cytokine: '+c.k,rows:c.rows,note:c.note},{y:32});
}

/* Plate 6: NEW pure SVG diagram (<60 words) — Activating FcγR (ITAM -> Syk) vs Inhibitory FcγRIIB (ITIM -> SHIP-1 brake) */
function scC6(n){
  const W=n?360:640, x1=n?14:32, x2=W-(n?14:32), my=126;
  let s=G('a-fade',0,membraneBand(x1,x2,my,16,{sides:n?['outside','cytosol']:['outside (IgG complex)','myeloid / NK cytosol'],sideX:n?14:36}));
  const ax=n?92:184, ix=n?268:464;
  /* Left: Activating FcγRI / IIA / IIIA + N297 afucosylated IgG */
  s+=G('a-fade',.2,T(ax,28,n?'Activating FcγR':'Activating FcγRI / IIA / IIIA','cname mid f14')
    +miniY(ax,76,1.15,BLUE,180)
    +`<circle cx="${ax+8}" cy="70" r="4" fill="${PAL.teal}" stroke="${INK}"/>`
    +T(ax+(n?0:14),48,'afucosylated N297 (10–100×)','note mid f10')
    +box(ax-18,my-22,36,48,PAL.teal,5)+T(ax,my+6,'FcγR','mono mid f10')
    +box(ax-16,my+32,32,18,PAL.gold,3)+T(ax,my+45,'ITAM','mono mid f10')
    +arw(ax,my+54,ax,my+82,{w:1.7,blue:1})
    +box(ax-48,my+86,96,34,CAT[0],5)+T(ax,my+102,'Syk → PIP₃','mono mid f11')+T(ax,my+115,'ADCC & uptake','note mid f10'));
  /* Right: Inhibitory FcγRIIB -> ITIM -> SHIP-1 -| PIP3 */
  s+=G('a-fade',.5,T(ix,28,'Inhibitory FcγRIIB','cname mid f14')
    +miniY(ix,76,1.15,BLUE,180)
    +box(ix-18,my-22,36,48,PAL.lilac,5)+T(ix,my+6,'IIB','mono mid f10')
    +box(ix-16,my+32,32,18,PAL.rose,3)+T(ix,my+45,'ITIM','mono mid f10')
    +arw(ix,my+54,ix,my+82,{w:1.6,red:1})
    +box(ix-44,my+86,88,34,PAL.sand,5)+Tc(ix,my+103,'SHIP-1',RED,11,'mono mid','600')+T(ix,my+115,'cleaves PIP₃','note mid f10')
    +inh(ix-48,my+103,ax+54,my+103,{})+Tc((ax+ix)/2,my+95,'A/I threshold',RED,10,'mono mid'));
  return {vb:n?slim(my+136):wide(my+138),s};
}

/* Plate 7: Fc glycoengineering, FcεRI, FcαRI & clinical polymorphisms cards (all headers <= 26 chars!) */
function scC7(n){
  const items=[
   ['N297 Fc glycosylation','Core afucosylation at Asn297 raises FcγRIIIA affinity 10–100-fold — engineered into obinutuzumab for NK ADCC, but driving severe dengue and COVID-19 pathology; α2,6-sialylation turns IgG anti-inflammatory.'],
   ['FcεRI & myeloid FcαRI','Mast-cell FcεRI pre-binds monomeric IgE at Kd ~0.1 nM; human myeloid FcαRI (CD89, absent in mice) toggles between inhibitory ITAMi (monomeric IgA) and activating ITAM (IgA complexes).'],
   ['Human FcγR polymorphisms','FcγRIIA-H131 binds IgG2 strongly and protects against encapsulated pneumococci; FcγRIIIA-V158 boosts NK ADCC efficacy of rituximab and trastuzumab.'],
   ['A/I ratio tuning','Cytokines regulate activating FcγRs versus inhibitory FcγRIIB on macrophages, while intravenous immunoglobulin (IVIG) upregulates FcγRIIB to quiet autoimmune cytopenias.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

/* Plate 8: NEW pure SVG diagram (<60 words) — Hexameric IgG assembly for C1q complement docking */
function scC8(n){
  let s='';
  const W=n?360:640;
  if(!n){
    /* Left: Sparse monomeric IgG -> no C1q; Right: Ordered IgG1/3 Fc hexamer on membrane -> 6-headed C1q -> MAC */
    s+=G('a-fade',0,`<rect x="22" y="30" width="236" height="198" rx="12" fill="${PAL.sand}" opacity=".55"/>`
      +T(140,54,'Sparse IgG monomer','cname mid f14')
      +membraneBand(40,240,174,14,{})
      +miniY(96,150,1.0,BLUE,180)+miniY(192,150,1.0,BLUE,180)
      +Tc(140,104,'lone Fc cannot hold C1q ✕',RED,11,'lab mid','600')
      +T(140,214,'IgG4 arm-exchange also blocks arrays','note mid f10'));
    s+=G('a-fade',.4,`<rect x="278" y="30" width="340" height="198" rx="12" fill="${PAL.blue}" opacity=".24"/>`
      +T(448,54,'Ordered Fc hexamer (Diebolder 2014)','cname mid f14')
      /* Top-down/angled Fc hexamer ring + 6 C1q stalks */
      +[0,1,2,3,4,5].map(k=>{
        const a=k*Math.PI/3, x=416+44*Math.cos(a), y=144+22*Math.sin(a);
        return ln(416,86,x,y-8,'#6A5B47',1.3)+`<circle cx="${FX(x)}" cy="${FX(y-8)}" r="5" fill="${PAL.gold}" stroke="${INK}"/>`
          +box(FX(x-10),FX(y),20,14,CAT[0],3);
      }).join('')
      +box(396,72,40,18,PAL.gold,4)+T(416,85,'C1q','mono mid f11')
      +arw(478,128,526,128,{w:1.8,blue:1})
      +box(530,108,76,40,PAL.teal,5)+T(568,125,'C3b &','mono mid f11')+T(568,139,'MAC pore','mono mid f10')
      +T(448,208,'6 surface-bound IgG1/3 assemble laterally via Fc–Fc','note mid f11'));
    return {vb:wide(244),s};
  }
  s+=G('a-fade',0,`<rect x="16" y="20" width="328" height="92" rx="10" fill="${PAL.sand}" opacity=".55"/>`
    +T(180,40,'Sparse monomer (or bispecific IgG4)','cname mid f13')
    +miniY(92,76,0.85,BLUE,180)+miniY(268,76,0.85,BLUE,180)
    +Tc(180,82,'lone Fc cannot bind C1q ✕',RED,11,'lab mid','600'));
  s+=G('a-fade',.4,`<rect x="16" y="126" width="328" height="168" rx="10" fill="${PAL.blue}" opacity=".24"/>`
    +T(180,148,'Surface IgG1/3 Fc hexamer + 6-head C1q','cname mid f13')
    +[0,1,2,3,4,5].map(k=>{
      const a=k*Math.PI/3, x=132+42*Math.cos(a), y=228+20*Math.sin(a);
      return ln(132,176,x,y-7,'#6A5B47',1.2)+`<circle cx="${FX(x)}" cy="${FX(y-7)}" r="4.5" fill="${PAL.gold}" stroke="${INK}"/>`
        +box(FX(x-9),FX(y),18,13,CAT[0],3);
    }).join('')
    +box(114,162,36,16,PAL.gold,3)+T(132,174,'C1q','mono mid f10')
    +arw(192,216,238,216,{w:1.7,blue:1})
    +box(242,196,86,40,PAL.teal,5)+T(285,213,'C3b &','mono mid f10')+T(285,227,'MAC lysis','mono mid f10')
    +T(180,280,'single staple-bent IgM pentamer also docks C1q','note mid f10'));
  return {vb:slim(308),s};
}

/* Plate 9: Complement table across human classes (fixed narrow header!) */
function scC9(n){
  const rows=[
   ['IgM','very strong (single surface pentamer bends into staple)'],
   ['IgG3','strongest IgG (long 62-aa hinge gives wide Fab reach)'],
   ['IgG1','strong once 6 Fc stems hexamerise on antigen'],
   ['IgG2','weak unless densely packed on bacterial polysaccharides'],
   ['IgG4','none (Fab-arm exchange + weak C1q interface)'],
   ['IgA, IgE','no C1q binding (IgA can trigger lectin/alternative)']];
  const t=wtable(n,['Class','C1q complement potency'],rows,n?[[10,8],[92,29]]:[[24,14],[180,48]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

/* Plate 10: NEW pure SVG diagram (<60 words) — pH-dependent FcRn endosomal rescue (pH 7.4 -> pH 6.0 -> pH 7.4) */
function scC10(n){
  const W=n?360:640, x1=n?16:36, x2=W-(n?16:36), my=70;
  let s=G('a-fade',0,T(W/2,30,'Blood lumen (pH 7.4): FcRn does not bind IgG','cname mid '+(n?'f13':'f14'))
    +membraneBand(x1,x2,my,15,{sides:['blood pH 7.4',n?'cytosol':'endothelial cytosol'],sideX:n?128:220}));
  const lx=n?62:132, cx=n?180:320, rx=n?298:508, ey=192;
  /* 1. Pinocytosis at left -> 2. Acidified sorting endosome (pH 6.0) at center -> 3a. Lysosome below vs 3b. Release at pH 7.4 right */
  s+=G('a-fade',.2,miniY(lx,46,0.75,BLUE,0)+`<circle cx="${lx+20}" cy="48" r="5" fill="${CAT[6]}" stroke="${INK}"/>`
    +arw(lx+8,94,cx-(n?36:48),ey-46,{w:1.6})+T(lx-(n?2:6),138,'1. uptake','note mid f11'));
  /* Acidic sorting endosome pH 6.0 */
  s+=G('a-fade',.4,`<ellipse cx="${cx}" cy="${ey}" rx="${n?72:86}" ry="44" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.4"/>`
    +T(cx,ey-18,'2. Endosome pH 6.0','cname mid f12')
    +box(cx-38,ey-4,34,18,PAL.teal,3)+T(cx-21,ey+9,'FcRn','mono mid f10')
    +miniY(cx+8,ey+4,0.68,BLUE,90)
    +T(cx,ey+28,'His310/435 binds FcRn','mono mid f10'));
  /* Branch down to Lysosome for unbound serum proteins (or efgartigimod block) */
  s+=G('a-fade',.6,arw(cx,ey+48,cx,ey+82,{w:1.5,red:1})
    +`<ellipse cx="${cx}" cy="${ey+106}" rx="${n?74:96}" ry="20" fill="${PAL.rose}" opacity=".45" stroke="${RED}"/>`
    +Tc(cx,ey+110,'lysosome degrades unbound ✕',RED,11,'note mid')
    +(n?inh(34,ey+54,cx-48,ey+32,{})+Tc(20,ey+70,'efgartigimod ⊣',RED,10,'note start')
       :inh(cx-154,ey+8,cx-90,ey+8,{})+Tc(cx-158,ey+12,'efgartigimod',RED,10,'note end')));
  /* Branch up-right back to pH 7.4 blood: release! */
  s+=G('a-fade',.8,arw(cx+(n?36:48),ey-46,rx,94,{w:1.9,blue:1})+T(rx+(n?2:6),138,'3. recycle','lab mid f11')
    +box(rx-16,my-6,32,26,PAL.teal,3)+T(rx,my+11,'FcRn','mono mid f10')
    +miniY(rx,44,0.75,BLUE,0)+(n?'':T(rx+46,48,'released (~21 d)','note start f11')));
  return {vb:n?slim(336):wide(338),s};
}

/* Plate 11: NEW pure SVG diagram (<60 words) — Cytosolic TRIM21 antiviral immunity vs Dengue ADE */
function scC11(n){
  let s='';
  if(!n){
    /* Left: Cytosolic TRIM21 intercepts antibody-coated non-enveloped virus -> proteasome + NF-κB/IRF3 */
    s+=G('a-fade',0,`<rect x="20" y="28" width="290" height="206" rx="12" fill="${PAL.teal}" opacity=".22"/>`
      +T(165,52,'Cytosolic TRIM21 (James 2010)','cname mid f14')
      +`<polygon points="84,104 102,94 120,104 120,124 102,134 84,124" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.2"/>`
      +T(102,118,'virus','mono mid f10')
      +miniY(134,114,0.75,BLUE,-90)
      +box(156,102,64,24,PAL.teal,4)+T(188,118,'TRIM21','mono mid f10')
      +arw(224,114,256,96,{w:1.6,red:1})+Tc(258,88,'proteasome ✕',RED,11,'mono mid','600')
      +arw(224,120,256,144,{w:1.6,blue:1})+T(258,160,'NF-κB / IRF3','mono mid f10')
      +T(165,198,'destroys non-enveloped adenovirus/norovirus','note mid f11')+T(165,214,'after antibody enters the cytosol','note mid f11'));
    /* Right: Dengue ADE */
    s+=G('a-fade',.4,`<rect x="330" y="28" width="290" height="206" rx="12" fill="${PAL.rose}" opacity=".22"/>`
      +T(475,52,'Antibody-dependent enhancement','cname mid f14')
      +`<circle cx="390" cy="114" r="16" fill="${PAL.gold}" stroke="${INK}"/>`+T(390,118,'DENV','mono mid f10')
      +miniY(422,114,0.75,BLUE,-90)
      +box(444,100,104,28,PAL.lilac,4)+T(496,118,'FcγRIIA/IIIA','mono mid f10')
      +arw(552,114,592,114,{w:1.7,red:1})
      +Tc(475,168,'sub-neutralising afucosylated IgG',RED,11,'lab mid','600')
      +T(475,196,'pulls virus into myeloid cells →','note mid f11')+T(475,212,'enhanced replication & storm','note mid f11'));
    return {vb:wide(250),s};
  }
  s+=G('a-fade',0,`<rect x="16" y="18" width="328" height="148" rx="12" fill="${PAL.teal}" opacity=".22"/>`
    +T(180,40,'1. Cytosolic TRIM21 defence','cname mid f14')
    +`<polygon points="48,84 64,74 80,84 80,102 64,112 48,102" fill="${PAL.gold}" stroke="${INK}"/>`
    +miniY(94,93,0.7,BLUE,-90)
    +box(114,81,64,24,PAL.teal,4)+T(146,97,'TRIM21','mono mid f10')
    +arw(182,89,232,76,{w:1.5,red:1})+Tc(286,78,'proteasome ✕',RED,10,'mono mid','600')
    +arw(182,97,232,112,{w:1.5,blue:1})+T(286,116,'NF-κB / IRF3','mono mid f10')
    +T(180,148,'clears IgG-coated cytosolic viruses','note mid f11'));
  s+=G('a-fade',.4,`<rect x="16" y="180" width="328" height="132" rx="12" fill="${PAL.rose}" opacity=".22"/>`
    +T(180,202,'2. Dengue ADE (sub-neutralising IgG)','cname mid f13')
    +`<circle cx="58" cy="246" r="15" fill="${PAL.gold}" stroke="${INK}"/>`+T(58,250,'DENV','mono mid f10')
    +miniY(88,246,0.7,BLUE,-90)
    +box(108,234,104,24,PAL.lilac,4)+T(160,250,'FcγRIIA/IIIA','mono mid f10')
    +arw(216,246,256,246,{w:1.6,red:1})+Tc(300,250,'entry ↑',RED,11,'mono mid','600')
    +T(180,294,'afucosylated IgG fuels myeloid infection','note mid f11'));
  return {vb:slim(326),s};
}

/* Plate 12: Human vs mouse IgG subclasses & FcRs (fixed narrow col spacing!) */
function scC12(n){
  const rows=[
   ['Subclasses','IgG1, IgG2, IgG3, IgG4','IgG1, IgG2a/c, IgG2b, IgG3'],
   ['High A/I & C1q','IgG1 and IgG3','IgG2a/c and IgG2b'],
   ['Low A/I class','IgG2 and bispecific IgG4','IgG1 (no arm exchange)'],
   ['Anti-glycan','IgG2 (via FcγRIIA-H131)','IgG3 (cooperative arrays)'],
   ['Myeloid FcRs','FcγRIIA, GPI-IIIB, FcαRI','FcγRIV (no IIA/IIIB/FcαRI)']];
  const t=wtable(n,['Feature','Human','Mouse'],rows,n?[[10,11],[106,17],[232,17]]:[[24,18],[200,32],[424,30]],{y0:30,R:n?352:620});
  const p=para(n?16:24,t.y+14,'Human and mouse IgG subclasses evolved independently after speciation: never equate mouse IgG1 with human IgG1. Testing therapeutic human antibodies in vivo requires humanised FcγR / FcRn transgenic mice.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

/* Plate 13: Milestones */
function scC13(n){
  const rows=[
   ['1959–69','Porter; Edelman','Fab/Fc cleavage & full IgG sequence (Nobel 1972)'],
   ['1978','Honjo & Kataoka','class switching deletes intervening CH genes'],
   ['1989','Simister & Mostov','clone FcRn (proving Brambell’s 1964 receptor)'],
   ['2007','van der Neut Kolfschoten','human IgG4 swaps Fab arms dynamically in vivo'],
   ['2010','Mallery & James','cytosolic TRIM21 destroys antibody-bound viruses'],
   ['2014','Diebolder, Heck, Parren','surface IgG forms ordered Fc hexamers for C1q'],
   ['2019–20','Zhang/Alt; Li et al.','cohesin loop-extrusion CSR & asymmetric IgM cryo-EM']];
  const t=wtable(n,['Year','Who','Finding'],rows,n?[[10,7],[66,14],[176,22]]:[[24,8],[100,24],[310,38]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

const S=[
 {p:1,title:'Same binding site, engineered effector',draw:scC1,text:"An antibody’s variable region decides what it binds; its constant region decides how the body disposes of the target. Class switching swaps the constant heavy-chain tail without touching the VDJ exon."},
 {p:1,title:'Shapes and valencies of the five classes',draw:scC2,text:"Compare the five architectures side by side: decavalent IgM pentamers (with a 50° J-chain/AIM gap), long-hinged naive B-cell IgD, monomeric IgG, tetravalent J-chain boomerang SIgA wrapped in secretory component, and four-constant-domain IgE."},
 {p:1,title:'Quantitative profile of human classes',draw:scC3,text:"IgG dominates serum (~12 mg/mL) while mucosal plasma cells synthesise 3–5 grams of IgA daily. Human IgG4 uniquely undergoes dynamic Fab-arm exchange in vivo, creating bispecific, functionally monovalent antibodies after allergen immunotherapy or repeated mRNA boosts."},
 {p:2,title:'Deletional class switching at IGH',draw:scC4,text:"Cytokine-driven germline transcription opens G-rich switch (S) regions into ssDNA R-loops for AID while cohesin extrudes the 3′ regulatory region to align donor Sμ with acceptor Sx (Alt lab, 2019). 53BP1–Shieldin blocks end resection so NHEJ excises intervening C genes as a switch circle, keeping VDJ unchanged and allowing sequential IgM → IgG1 → IgE switching."},
 {p:2,title:'Cytokines and Tfh13 steer switch choice',chips:'cyt',draw:scC5,text:"Pick a cytokine to compare human and mouse target isotypes — including IL-13-producing Tfh13 cells that drive high-affinity anaphylactic IgE (Gowthaman, Science 2019)."},
 {p:3,title:'Activating ITAM vs inhibitory FcγRIIB',draw:scC6,text:"Immune complexes co-ligate ITAM-coupled activating FcγRs (activating Syk and PI3K for phagocytosis and NK ADCC) alongside ITIM-bearing FcγRIIB, which recruits the lipid phosphatase SHIP-1 to hydrolyse PIP₃ and set a strict activation-to-inhibition (A/I) threshold."},
 {p:3,title:'Fc glycosylation and clinical variants',draw:scC7,text:"Removing core fucose from the conserved Asn297 Fc glycan boosts FcγRIIIA binding 10–100-fold, powering glycoengineered cancer antibodies (obinutuzumab) while explaining severe afucosylated-IgG inflammation in dengue and COVID-19."},
 {p:3,title:'Hexameric IgG and C1q docking',draw:scC8,text:"Why does IgG need high epitope density to lyse targets whereas one IgM molecule suffices? Diebolder et al. (Science 2014) showed antigen-bound IgG1/IgG3 must diffuse laterally into non-covalent Fc hexamers to match the six globular heads of C1q — inspiring HexaBody therapeutics."},
 {p:3,title:'Complement potency across human classes',draw:scC9,text:"Compare classical C1q recruitment across human isotypes: single staple-bent IgM pentamers and long-hinged IgG3 lead, hexamerised IgG1 follows, IgG2 requires dense polysaccharide arrays, and IgG4, IgA and IgE do not fix C1q."},
 {p:4,title:'FcRn pH-dependent endosomal rescue',draw:scC10,text:"Endothelial cells constantly pinocytose blood proteins. At endosomal pH 6.0, protonated Fc histidines (His310/His435) bind FcRn, sorting IgG away from lysosomal destruction and releasing it back into blood at pH 7.4 (~21-day half-life; ~7 days for Arg435 IgG3). YTE/LS Fc mutations extend mAb half-life to ~3–6 months (nirsevimab), whereas FcRn blockers (efgartigimod) clear pathogenic autoantibodies."},
 {p:4,title:'Cytosolic TRIM21 and dengue ADE',draw:scC11,text:"Antibodies still act after a non-enveloped virus enters the cytosol: the cytosolic Fc receptor and E3 ligase TRIM21 binds Fc, sends the virion to VCP/proteasome destruction and triggers NF-κB/IRF3 alarms. Conversely, sub-neutralising afucosylated anti-dengue IgG enhances myeloid infection via FcγRIIA/IIIA (ADE)."},
 {p:4,title:'Human vs mouse IgG subclasses and FcRs',draw:scC12,text:"Mouse and human IgG subclasses and myeloid Fc receptors do not map 1:1 (mice lack FcγRIIA, GPI-linked FcγRIIIB, FcαRI and IgG4 arm exchange), making humanised FcγR/FcRn mice essential for preclinical antibody engineering."},
 {p:4,title:'Primary milestones',draw:scC13,text:"From Porter and Edelman’s domain map and Honjo’s switch deletion to FcRn (1989), IgG4 arm exchange (2007), TRIM21 (2010), hexameric IgG (2014) and cohesin CSR / IgM cryo-EM (2019–20), constant-region biology underpins modern therapeutic antibodies."}];
const CHIPS={cyt:{list:CYT.map(c=>c.k),get:()=>cytSel,set:k=>cytSel=k}};
