/*META
{"title":"Antibodies to Carbohydrates","eyebrow":"Immunology · an animated primer","h1":"How B cells recognise glycans, and how conjugates recruit T-cell help","parts":["Glycan recognition","Who responds","Conjugates and frontiers"],"foot":"Research-grade primer (Pass 2: primary literature, structural glycobiology and vaccine platforms). Diagrams are schematic; check current clinical schedules.","description":"TI-1 vs TI-2 BCR signalling, zwitterionic polysaccharides, cavity vs groove anti-glycan binding, MZ/B-1 and infant <2 yr marginal-zone immaturity, linked recognition in glycoconjugate vaccines vs unconjugated mixtures, Tcarb help, serotype 3 capsule shedding, and PGCT/MAPS platforms."}
META*/
const TI=[
 {k:'TI-1 (LPS / mitogen)',rows:[['Example','lipopolysaccharide (LPS) engaging Toll-like receptor 4 (TLR4)/RP105 (strong in mice; human B cells express little TLR4 and rely more on TLR7/9)'],['Activation','low dose activates LPS-specific B cells; high dose triggers polyclonal B-cell activation'],['Response','rapid IgM burst; minimal somatic hypermutation or germinal-centre memory'],['Infants','capable of responding early in life, unlike to TI-2 capsules']]},
 {k:'TI-2 (repeating capsule)',rows:[['Example','capsular polysaccharides of Streptococcus pneumoniae, Haemophilus influenzae type b (Hib), Neisseria meningitidis'],['Activation','rigid repeating sugar epitopes cross-link 15–20 B-cell receptors (BCRs) + C3d–CR2 (CD21) co-receptor → BTK signalling'],['Response','extrafollicular IgM and human IgG2 (mouse IgG3); no Tfh recruitment, abortive GCs and hyporesponsiveness on repeat dosing'],['Infants','fail below ~2 years of age due to immature splenic marginal zone and low CD21']]},
 {k:'Zwitterionic (ZPS)',rows:[['Example','polysaccharide A (PSA) of Bacteroides fragilis; Sp1 (S. pneumoniae serotype 1)'],['Activation','alternating positive and negative charges; endosomal ROS/NO depolymerise chains to load directly onto MHC class II (Cobb et al., Cell 2004)'],['Response','activates CD4⁺ T cells without any carrier protein — breaking the classic TI-2 rule'],['Role','drives T-cell help, abscess resolution and IL-10⁺ regulatory T cells']]},
 {k:'T-dependent conjugate',rows:[['Example','covalent polysaccharide–protein glycoconjugate vaccines (CRM197, TT, DT carriers)'],['Activation','glycan-specific BCR internalises whole conjugate → MHC-II presents carrier peptides (and glycopeptides) to Tfh / Tcarb cells'],['Response','germinal centres, IgG1 switching, affinity maturation, memory B + LLPCs and reduced mucosal carriage'],['Infants','strong, boostable protection from 2 months of age']]}];
let tiSel=1;

function sug(x,y,k,col,dx=20,r=7.2){let s='';for(let i=0;i<k;i++)s+=(i?ln(FX(x+(i-1)*dx+r-1),y,FX(x+i*dx-r+1),y):'')+`<polygon points="${[0,1,2,3,4,5].map(j=>FX(x+i*dx+r*Math.cos(j*Math.PI/3))+','+FX(y+r*Math.sin(j*Math.PI/3))).join(' ')}" fill="${col}" stroke="${INK}"/>`;return s;}
function bcrY(x,y,col=BLUE){return `<path d="M${x} ${y+16} V${y+4} M${x} ${y+4} l-7 -8 M${x} ${y+4} l7 -8" stroke="${col}" stroke-width="2.3" fill="none" stroke-linecap="round"/>`;}

function scC1(n){return introPlate(n,{q:'Encapsulated bacteria wear thick coats of repeating sugars. How do antibodies bind glycans, and how do vaccines add T-cell help?',
  belief:'Polysaccharides cross-link B-cell receptors directly via BTK but fail to recruit T follicular helper (Tfh) cells, leaving infants unprotected. Linking sugars covalently to carrier proteins unlocks linked recognition and glycopeptide Tcarb help.',
  items:['TI-1 vs TI-2 BCR & CR2 signalling','Cavity vs groove anti-glycan binding','MZ, B-1 & infant <2 yr spleen gap','Linked recognition: conjugate vs mix','Tcarb glycopeptide T-cell help','Serotype 3 shedding, PGCT & MAPS'],
  art:(cx,cy)=>sug(cx-70,cy,8,CAT[2])+T(cx,cy+32,'a repeating capsular polysaccharide','note mid f12'),artH:124});}

function scC2(n){const c=TI[tiSel];return explorer(n,{h:c.k,sub:'carbohydrate antigen class',rows:c.rows,note:'Neutral or anionic capsules act as TI-2 antigens, whereas zwitterionic polysaccharides bind MHC-II directly.'},{y:32});}

function scC2a(n){
  const W=n?324:286, H=196, P=n?[[18,22],[18,234]]:[[22,24],[332,24]];
  let s='';
  // Panel 1: TI-1 (LPS -> BCR + TLR4)
  {const [x,y]=P[0], cx=x+W/2, my=y+102;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'1. TI-1 antigen (bacterial LPS)','lab start f13');
    g+=membraneBand(x+14,x+W-14,my,14,{sides:['outside','B-cell cytosol'],sideX:x+16});
    // LPS molecule engaging BCR and TLR4
    g+=sug(cx-38,y+56,3,CAT[2],16,6)+`<rect x="${cx+6}" y="${y+50}" width="24" height="12" rx="2" fill="${CAT[3]}" stroke="${INK}"/>`
      +T(cx-8,y+43,'LPS (glycan + lipid A)','note mid f11');
    g+=bcrY(cx-24,my-14,BLUE)+T(cx-36,my-2,'BCR','mono end f10');
    g+=box(cx+14,my-12,18,34,CAT[3],4)+T(cx+38,my-2,'TLR4','mono start f10');
    g+=arw(cx-24,my+20,cx-4,my+52,{w:1.4})+arw(cx+23,my+24,cx+4,my+52,{w:1.4,blue:1});
    g+=pill(cx-58,my+66,'MyD88 → fast IgM',CAT[0],'#3A2E22',10);
    s+=G('a-fade',.15,g);
  }
  // Panel 2: TI-2 (Repetitive capsule -> 15-20 BCRs + C3d-CR2 -> BTK -> extrafollicular IgM/IgG2, no Tfh)
  {const [x,y]=P[1], cx=x+W/2, my=y+102;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'2. TI-2 (capsular polysaccharide)','lab start f13');
    g+=membraneBand(x+14,x+W-14,my,14,{sides:['outside',''],sideX:x+16});
    // Long repeating sugar bar + C3d tag
    g+=sug(x+32,y+58,8,CAT[2],24,6.2)+`<circle cx="${x+W-52}" cy="${y+72}" r="8" fill="${CAT[1]}" stroke="${INK}"/>`
      +Tc(x+W-52,y+75,'C3d','#3A2E22',9,'mono mid','600');
    // Clustered BCRs + CR2 (CD21)
    for(let k=0;k<5;k++)g+=bcrY(x+44+k*36,my-14,BLUE);
    g+=box(x+W-60,my-12,18,32,CAT[1],4)+T(x+W-38,my-1,'CR2','mono start f10');
    g+=T(cx-26,y+43,'cross-links 15–20 BCRs','note mid f11');
    g+=arw(cx-20,my+20,cx-20,my+46,{w:1.6,blue:1})+arw(x+W-51,my+22,cx+8,my+46,{w:1.4,blue:1});
    g+=tbox(cx-12,my+58,108,'BTK signal',{fill:CAT[2],fs:10});
    g+=T(cx,y+186,'extrafollicular IgM / IgG2 (no Tfh)','note mid f11');
    s+=G('a-fade',.5,g);
  }
  return {vb:n?slim(442):wide(234),s};
}

function scCs(n){
  const c=cards(n,[['Cavity vs groove sites','Kabat’s structural rule holds: deep cavity paratopes bury terminal non-reducing sugars (α-Gal, rhamnose), whereas groove paratopes cradle internal repeats (S. pneumoniae types 3 and 14).'],
   ['Helical conformations','Many protective antibodies read length-dependent helices spanning 6–8+ repeating units (group B Streptococcus type III), so short synthetic fragments can miss opsonising epitopes.'],
   ['CH–π aromatic stacking','Polar sugars pay a steep desolvation cost; CDR Trp and Tyr side chains stack against hydrophobic pyranose faces alongside water-bridged hydrogen bonds.'],
   ['Micromolar Kd ceiling','Single-Fab anti-glycan affinities rarely beat Kd ~1–10 μM (100–1,000× weaker than anti-protein Fabs), making decavalent IgM or dense IgG avidity essential.']],{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scC3(n){
  const t=wtable(n,['B-cell subset','Location','Anti-glycan role'],[['Marginal-zone (MZ)','splenic marginal sinus (Notch2)','high CD21 (CR2); rapid IgM & IgG2/3 to blood capsules'],['Mouse B-1a & B-1b','pleural / peritoneal cavities','B-1a make natural IgM; B-1b give TI-2 memory (Haas 2005)'],['Human IgM⁺CD27⁺','spleen and blood','pre-diversified; frontline human anti-polysaccharide pool'],['Follicular B cells','lymph-node & spleen follicles','drive T-dependent glycoconjugate germinal centres']],n?[[12,14],[118,16],[236,16]]:[[24,22],[215,28],[420,30]],{y0:30,R:n?352:620});
  const p=para(n?16:24,t.y+14,'C3d tagged onto a bacterial capsule co-ligates CR2 (CD21) with the BCR, lowering the activation threshold 100–1,000-fold. Splenectomy removes the MZ B-cell rim, creating lifelong risk of fulminant pneumococcal, Hib and meningococcal sepsis.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

function scC4(n){
  const c=cards(n,[['Natural IgM & T15','Germline-encoded IgM against phosphocholine (canonical mouse T15 idiotype) and cell-wall glycans gives immediate bloodstream defence against S. pneumoniae.'],
   ['ABO & α-Gal reactivity','Commensal glycans prime anti-A/B blood-group IgM; anti-Gal-α1,3-Gal drives hyperacute pig xenograft rejection and, if switched to IgE by tick bites, red-meat allergy.'],
   ['Human IgG2 subclass bias','Adult human TI-2 capsule responses skew to IgG2 (mouse: IgG3), which binds C1q poorly unless densely clustered on a repeating bacterial surface.'],
   ['FcγRIIA H131R genetics','Only human FcγRIIA-H131 binds IgG2 well; R131/R131 homozygotes show weaker neutrophil opsonophagocytosis and higher invasive pneumococcal risk.']],{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scC5a(n){
  const W=n?324:286, H=176, P=n?[[18,22],[18,214]]:[[22,24],[332,24]];
  let s='';
  // Left: Infant <2 yr spleen marginal zone
  {const [x,y]=P[0], cx=x+W/2;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'Infant spleen (<2 years)','lab start f13');
    g+=`<circle cx="${cx}" cy="${y+94}" r="32" fill="${CAT[5]}" stroke="${INK}"/>`+T(cx,y+98,'follicle','note mid f11');
    g+=`<circle cx="${cx}" cy="${y+94}" r="48" fill="none" stroke="#6A5B47" stroke-width="1.2" stroke-dasharray="3 5"/>`;
    g+=`<circle cx="${cx-44}" cy="${y+74}" r="7" fill="${CAT[6]}" stroke="${INK}"/>`
      +`<circle cx="${cx+45}" cy="${y+110}" r="7" fill="${CAT[6]}" stroke="${INK}"/>`;
    g+=T(cx,y+38,'immature marginal zone; low CD21','note mid f11');
    g+=Tc(cx,y+162,'TI-2 capsule vaccine fails ✕',RED,12,'lab mid');
    s+=G('a-fade',.15,g);
  }
  // Right: Adult >2 yr spleen marginal zone
  {const [x,y]=P[1], cx=x+W/2;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'Mature spleen (>2 years)','lab start f13');
    g+=`<circle cx="${cx}" cy="${y+94}" r="30" fill="${CAT[5]}" stroke="${INK}"/>`+T(cx,y+98,'follicle','note mid f11');
    for(let a=0;a<10;a++){const th=a*Math.PI/5;g+=`<circle cx="${FX(cx+44*Math.cos(th))}" cy="${FX(y+94+44*Math.sin(th))}" r="8" fill="${CAT[1]}" stroke="${INK}"/>`;}
    g+=T(cx,y+38,'dense CD21ʰⁱ MZ B-cell & macrophage rim','note mid f11');
    g+=Tc(cx,y+162,'C3d + capsule → fast IgM / IgG2',GREEN,12,'lab mid');
    s+=G('a-fade',.5,g);
  }
  return {vb:n?slim(402):wide(214),s};
}

function scC5(n){
  const A=axes(n?54:70,38,n?282:500,n?148:168,{xr:[0,6],yr:[0,4],xt:[0,1,2,3,4,5,6],yt:[],xlab:'child age (years)',ylab:'protective IgG'});
  let s=G('a-fade',0,A.s)+G('a-fade',.3,curve(A,x=>3/(1+Math.exp(-(x-2.6)*1.9)),{col:'#6A5B47',dash:'5 3'}))+G('a-fade',.6,curve(A,x=>3.5*(1-Math.exp(-(x+.15)/.45)),{col:BLUE}));
  s+=G('a-fade',.9,Tc(A.px(0.8),A.py(3.6),'glycoconjugate vaccine',BLUE,12,'lab start halo')+T(A.px(3.1),A.py(1.45),'plain polysaccharide','note start f11 halo'));
  const by=n?230:250;
  s+=G('a-fade',1.1,box(n?16:28,by,n?328:584,36,CAT[7],4)
    +T(n?180:320,by+23,n?'Conjugates work at 2 mo; repeat PPSV23 depletes B pool':'Conjugates protect from 2 months; repeat adult plain PPSV23 causes hyporesponsiveness','note mid f12'));
  return {vb:n?slim(by+48):wide(by+50),s};
}

function scC6a(n){
  const x0=n?16:28;
  let s=G('a-fade',.1,T(x0,22,n?'Plate A · Linked recognition (conjugate)':'Plate A · Covalent glycoconjugate unlocks linked recognition','cname start '+(n?'f13':'f15')));
  // Big glycan-specific B cell on left/centre + Tfh cell on right
  const bx=n?104:204, by=136, br=n?68:90, tx=n?290:478, ty=136, tr=n?46:56;
  s+=G('a-fade',.25,`<circle cx="${bx}" cy="${by}" r="${br}" fill="${CAT[0]}" fill-opacity=".38" stroke="${INK}" stroke-width="1.5"/>`
    +T(bx,by+br+18,n?'glycan-specific B cell':'glycan-specific follicular B cell','lab mid f12'));
  // Step 1: surface BCR binds sugar of covalent sugar-protein conjugate
  s+=G('a-fade',.4,badge(x0+8,54,1)+sug(x0+26,54,3,CAT[2],15,5)+ln(x0+62,54,x0+74,54,INK,2.2)
    +blob(x0+90,54,14,8.5,CAT[3])+Tc(x0+90,57,'CRM','#3A2E22',9,'mono mid','600')
    +bcrY(bx-42,by-br+14,BLUE)+T(x0+26,39,'covalent conjugate','note start f11'));
  // Step 2: whole conjugate internalised into endosome
  s+=G('a-fade',.6,arw(bx-32,by-br+30,bx-16,by-14,{w:1.4,blue:1})
    +`<circle cx="${bx-6}" cy="${by+6}" r="24" fill="${CAT[7]}" stroke="${INK}" stroke-dasharray="3 2"/>`
    +sug(bx-18,by+2,2,CAT[2],12,4.2)+blob(bx+4,by+12,9,5.5,CAT[3])
    +badge(bx-36,by+6,2)+T(bx-4,by+44,n?'digests carrier':'endosome digests carrier','note mid f11'));
  // Step 3: MHC-II presents carrier peptide on B-cell right edge
  const mx=bx+br, my=by-8, mid=(mx+tx-tr)/2;
  s+=G('a-fade',.8,arw(bx+18,by+2,mx-14,my,{w:1.4,blue:1})
    +box(mx-7,my-8,16,16,CAT[2],3)+`<circle cx="${mx+11}" cy="${my}" r="4.2" fill="${CAT[3]}" stroke="${INK}"/>`
    +badge(mid,my-32,3)+T(mid,my-15,'MHC-II + peptide','note mid f11 halo'));
  // Step 4: Carrier-peptide-specific Tfh gives CD40L + IL-21 -> anti-glycan IgG + memory
  s+=G('a-fade',1.0,`<circle cx="${tx}" cy="${ty}" r="${tr}" fill="${CAT[1]}" fill-opacity=".65" stroke="${INK}" stroke-width="1.5"/>`
    +Tc(tx,ty-4,'carrier','#3A2E22',11,'mono mid','600')+Tc(tx,ty+11,'Tfh cell','#3A2E22',11,'mono mid','600')
    +`<path d="M${tx-tr} ${my} H${mx+16}" stroke="${INK}" stroke-width="2.2"/>`
    +arw(tx-tr+4,by+20,bx+br-2,by+20,{w:1.6,blue:1})+badge(tx,ty-tr-12,4)
    +T(mid,by+38,'CD40L + IL-21','lab mid f11 halo'));
  s+=G('a-fade',1.2,pill(n?28:160,by+br+48,n?'GC → anti-glycan IgG1 + memory':'GC → anti-glycan IgG1 + memory B + LLPC',GREEN,'#F3EDE0',11));
  return {vb:n?slim(by+br+64):wide(by+br+66),s};
}

function scC6b(n){
  const x0=n?16:28, bx=n?104:200, by=140, br=n?68:86, tx=n?290:478, ty=140, tr=n?46:54;
  let s=G('a-fade',.1,T(x0,22,n?'Plate B · Unconjugated mix fails':'Plate B · Why an unconjugated sugar + protein mixture fails','cname start '+(n?'f13':'f15')));
  s+=G('a-fade',.25,`<circle cx="${bx}" cy="${by}" r="${br}" fill="${CAT[5]}" fill-opacity=".55" stroke="${INK}" stroke-width="1.5"/>`
    +T(bx,by+br+18,'glycan-specific B cell','lab mid f12'));
  // Free sugar bound by BCR; free carrier protein floats away un-internalised
  s+=G('a-fade',.4,sug(x0+20,66,3,CAT[2],15,5)+bcrY(bx-42,by-br+14,BLUE)
    +blob(x0+(n?158:180),62,15,8.5,CAT[3])+Tc(x0+(n?158:180),65,'CRM','#3A2E22',9,'mono mid','600')
    +Tc(x0+(n?168:180),44,'free protein outside ✕',RED,11,'note mid'));
  // Endosome contains ONLY sugar
  s+=G('a-fade',.6,arw(bx-32,by-br+30,bx-14,by-12,{w:1.4})
    +`<circle cx="${bx-4}" cy="${by+8}" r="23" fill="${CAT[7]}" stroke="${INK}" stroke-dasharray="3 2"/>`
    +sug(bx-13,by+8,2,CAT[2],12,4.2)+T(bx-2,by+44,'sugar only','note mid f11'));
  // Empty MHC-II on surface
  const mx=bx+br, my=by-10, mid=(mx+tx-tr)/2;
  s+=G('a-fade',.8,box(mx-7,my-8,16,16,CAT[6],3)+Tc(mx+1,my+4,'✕',RED,11,'mono mid','600')
    +T(mid,my-16,'empty MHC-II','note mid f11 halo'));
  // Tfh cell cannot engage
  s+=G('a-fade',1.0,`<circle cx="${tx}" cy="${ty}" r="${tr}" fill="${CAT[6]}" stroke="${INK}" stroke-width="1.4" stroke-dasharray="4 3"/>`
    +Tc(tx,ty-4,'carrier','#3A2E22',11,'mono mid','600')+Tc(tx,ty+11,'Tfh cell','#3A2E22',11,'mono mid','600')
    +inh(tx-tr-4,by+22,bx+br+12,by+22,{})
    +Tc(mid,by+40,'no cognate help',RED,11,'note mid'));
  const fy=by+br+32;
  s+=G('a-fade',1.1,box(n?16:28,fy,n?328:584,36,CAT[7],4)
    +T(n?180:320,fy+23,n?'Covalent bond also forms MHC-II glycopeptides (Tcarb)':'Covalent conjugates also yield MHC-II glycopeptides for Tcarb CD4⁺ T cells (Avci 2011)','note mid f12'));
  return {vb:n?slim(fy+48):wide(fy+50),s};
}

function scC7(n){
  const t=wtable(n,n?['Feature','Polysaccharide','Conjugate']:['Feature','Plain polysaccharide','Glycoconjugate'],[['T-cell help','none (TI-2)','carrier Tfh + Tcarb'],['Infants (<2 yr)','fails','strong, boostable from 2 mo'],['Repeat dosing','hyporesponsiveness','affinities & memory boost'],['Mucosal carriage','little effect','cuts carriage → herd immunity'],['Key limits','short-lived IgM/IgG2','replacement, CIES & type 3']],n?[[10,12],[112,15],[238,15]]:[[24,24],[220,26],[420,28]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

function scC7b(n){
  const W=n?324:286, H=168, P=n?[[18,22],[18,206]]:[[22,24],[332,24]];
  let s='';
  // Left: Wzy covalently anchored capsule -> opsonophagocytosis
  {const [x,y]=P[0], cx=x+W/2;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'1. Covalent capsule (most types)','lab start f13');
    g+=pneumo(cx,y+86,1.35,true,CAT[1]);
    g+=bcrY(cx-34,y+52,BLUE)+bcrY(cx+34,y+52,BLUE)
      +`<circle cx="${cx}" cy="${y+64}" r="6.5" fill="${CAT[2]}" stroke="${INK}"/>`+Tc(cx,y+67,'C3b','#3A2E22',8,'mono mid','600');
    g+=T(cx,y+126,'Wzx/Wzy + LCP wall linkage','note mid f11');
    g+=Tc(cx,y+152,'IgG + C3b → neutrophil clearance',GREEN,11,'lab mid');
    s+=G('a-fade',.15,g);
  }
  // Right: Serotype 3 synthase capsule shedding -> decoy antibody sink
  {const [x,y]=P[1], cx=x+W/2;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'2. Serotype 3 shedding escape','lab start f13');
    g+=pneumo(cx-38,y+92,1.2,true,CAT[1]);
    // Shed capsule chains mopping up anti-type-3 IgG away from cell
    g+=sug(cx+26,y+58,3,CAT[3],14,5)+bcrY(cx+40,y+34,BLUE)
      +sug(cx+30,y+98,3,CAT[3],14,5)+bcrY(cx+44,y+74,BLUE)
      +arw(cx-6,y+82,cx+20,y+70,{w:1.3,red:1});
    g+=T(cx,y+126,'Cps3S synthase (non-covalent) sheds','note mid f11');
    g+=Tc(cx,y+152,'shed decoys mop up IgG ✕',RED,11,'lab mid');
    s+=G('a-fade',.5,g);
  }
  return {vb:n?slim(386):wide(204),s};
}

function scCf(n){
  const c=cards(n,[['High-valency PCVs','Conjugates expanded from PCV7 → PCV13 → PCV15/20 and adult-focused PCV21 (covering non-paediatric replacement serotypes), testing carrier load limits.'],
   ['Bioconjugation (PGCT)','Bacterial oligosaccharyltransferases (PglB, PglL, PglS) in engineered E. coli transfer intact capsular glycans onto defined carrier sequons in vivo without harsh periodate chemistry.'],
   ['MAPS affinity complexes','Multiple Antigen Presenting System pairs biotinylated polysaccharides with rhizavidin-fused pneumococcal proteins, adding conserved Th1/Th17 mucosal immunity.'],
   ['Synthetic oligosaccharides','Defined chemical synthesis (Cuba’s licensed Quimi-Hib; synthetic Spn 3/5/14 conjugates) optimises glycopeptide linkers and eliminates batch heterogeneity.']],{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scC8(n){
  const t=wtable(n,['Year','Who','Finding'],[['1900','Landsteiner','ABO human blood groups (later proved to be glycans)'],['1923','Heidelberger & Avery','pneumococcal type-specific capsule is pure polysaccharide'],['1929','Avery & Goebel','covalent sugar–protein coupling confers T-dependent immunity'],['1987','Hib conjugates','near-elimination of infant Hib meningitis after licensure'],['2000','PCV7 licensed','cuts infant invasive pneumococcal disease and carriage'],['2004','Cobb & Kasper','zwitterionic polysaccharides load directly onto MHC-II'],['2011–18','Avci, Kasper et al.','glycopeptide-specific Tcarb CD4⁺ cells power conjugates'],['2016','Choi et al.','serotype 3 capsule shedding neutralises vaccine IgG']],n?[[10,8],[68,14],[178,22]]:[[24,10],[105,26],[315,38]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

const S=[
 {p:1,title:'A coat of sugar',draw:scC1,text:"Encapsulated bacteria evade complement and phagocytosis behind repeating polysaccharide coats. Understanding how B cells see sugars — and how conjugates recruit T cells — is central to antibacterial vaccination."},
 {p:1,title:'Four classes of glycan antigen',chips:'ti',draw:scC2,text:"Not all carbohydrates behave alike. Alongside TI-1 lipopolysaccharides and TI-2 capsules, zwitterionic polysaccharides load directly onto MHC class II, while covalent conjugates turn sugars T-dependent."},
 {p:1,title:'TI-1 vs TI-2 B-cell signalling',draw:scC2a,text:"TI-1 antigens like LPS supply an intrinsic TLR4/MyD88 second signal (prominent in mice). Pure TI-2 capsular polysaccharides lack peptides for MHC-II, instead cross-linking 15–20 BCRs plus C3d–CR2 (CD21) to drive BTK-dependent extrafollicular IgM/IgG2 without Tfh help or classic GC memory."},
 {p:1,title:'How antibodies bind sugars',draw:scCs,text:"Anti-glycan antibodies use deep cavities for terminal sugars or open grooves for helical repeats. CH–π stacking leaves single-Fab affinities micromolar, making multivalent avidity decisive."},
 {p:2,title:'MZ, B-1 and CR2 co-ligation',draw:scC3,text:"Splenic marginal-zone B cells and mouse B-1b cells dominate early TI-2 defence, amplified up to 1,000-fold by C3d–CR2 co-ligation. Loss of the spleen removes this barrier against encapsulated sepsis."},
 {p:2,title:'Natural IgM, IgG2 and FcγRIIA',draw:scC4,text:"Natural IgM guards against phosphocholine and drives ABO/α-Gal reactivity. Adult human anti-capsular IgG skews to IgG2, making the FcγRIIA H131R allele critical for neutrophil opsonophagocytosis."},
 {p:2,title:'Why infants <2 years fail TI-2',draw:scC5a,text:"Children under 2 years have an unorganised splenic marginal sinus, few MZ B cells and low surface CD21 (CR2) and TACI — explaining why plain polysaccharide vaccines fail right when maternal IgG wanes between 6 and 18 months."},
 {p:2,title:'Age window and adult depletion',draw:scC5,text:"Glycoconjugate vaccines bypass the immature marginal zone by recruiting follicular B cells and Tfh cells from 2 months of age. Conversely, repeated adult doses of plain 23-valent pneumococcal polysaccharide (PPSV23) terminally deplete MZ/memory B cells without GC renewal."},
 {p:3,title:'Linked recognition: how conjugates work',draw:scC6a,text:"In a covalent glycoconjugate, a glycan-specific follicular B cell binds the sugar moiety via its BCR, internalises the entire conjugate, digests the attached carrier protein (CRM197, TT) and presents carrier peptides on MHC-II to recruit CD40L and IL-21 from a carrier-specific Tfh cell — yielding anti-glycan IgG1, memory B cells and LLPCs."},
 {p:3,title:'Why unconjugated mixtures fail + Tcarb',draw:scC6b,text:"Without a covalent bond, an anti-glycan BCR internalises only free sugar while free carrier protein stays outside, leaving MHC-II empty of carrier peptides and unable to recruit Tfh help. Covalent linkage also produces endosomal glycopeptides presented on MHC-II directly to carbohydrate-specific CD4⁺ T cells (Tcarb; Avci, Li, Tsuji & Kasper, Nat Med 2011; Cell 2018)."},
 {p:3,title:'Polysaccharide vs conjugate outcomes',draw:scC7,text:"By engaging follicular GCs, glycoconjugates protect young infants, build LLPC and memory pools, and reduce nasopharyngeal carriage to shield unvaccinated adults via herd immunity."},
 {p:3,title:'Serotype 3 shedding & CIES',draw:scC7b,text:"Pneumococcal conjugates face non-vaccine serotype replacement, carrier-induced epitopic suppression (CIES) as carrier load rises, and S. pneumoniae serotype 3 escape — where non-covalently attached Cps3S synthase capsule sheds freely as decoys that soak up vaccine IgG before opsonophagocytosis (Choi et al., 2016)."},
 {p:3,title:'Next-generation platforms',draw:scCf,text:"Enzymatic PGCT bioconjugation in E. coli, rhizavidin MAPS complexes and defined synthetic oligosaccharides are expanding valency while bypassing harsh chemistry and carrier suppression."},
 {p:3,title:'Primary milestones',draw:scC8,text:"From Heidelberger and Avery’s 1923 pneumococcal capsule discovery and 1929 synthetic conjugates to Tcarb presentation and serotype 3 shedding, carbohydrate immunology links chemical structure directly to global child survival."}];
const CHIPS={ti:{list:['TI-1','TI-2','Zwitterionic (ZPS)','T-dependent'],get:()=>tiSel,set:k=>tiSel=k}};
