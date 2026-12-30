/*META
{"title":"Proteomics and Mass Spectrometry","eyebrow":"Methods and tools · an animated primer","h1":"Weighing ions to measure proteins, complexes, modifications and metabolites","parts":["Peptide MS/MS","Quantification","Interactions and PTMs","Metabolites and flux"],"foot":"Research-grade primer on biological mass spectrometry. Mass spectra, volcano plots and isotopomer profiles are schematic; follow Metabolomics Standards Initiative (MSI) levels when reporting small-molecule identifications.","description":"Bottom-up LC-MS/MS, tryptic digestion, electrospray ionisation, MS1 isotope envelopes, HCD b/y peptide fragmentation and target–decoy FDR; LFQ, SILAC, TMT ratio compression and DDA versus DIA; IP-MS compartment-matched controls and missing-value imputation; BioID/TurboID/APEX2 proximity labelling and XL-MS restraints for AlphaFold/Boltz-2; phosphoproteomics, glycoproteomics and native MS; and LC-MS metabolomics MSI levels 1–4 plus 13C fluxomics."}
META*/

/* Plate 1: Intro — why transcriptomics cannot see proteins, modifications, complexes or flux */
function scP1(n){
  return introPlate(n,{
    q:'Why cannot RNA levels tell us what proteins do, who they touch, or how carbon flows?',
    belief:'Transcript counts miss protein half-life, proteolytic processing, covalent modifications, physical assembly into complexes and metabolic flux. Mass spectrometry weighs gas-phase ions directly, turning mass-to-charge ratios and fragment ladders into sequences, quantities and structures.',
    items:[
      'Trypsin, nano-LC, ESI and MS1 isotopes',
      'HCD b- and y-ion ladders and 1% FDR',
      'LFQ, SILAC, TMT and DDA versus DIA',
      'IP-MS pulldowns and control traps',
      'TurboID proximity halos and XL-MS',
      'PTMs, native MS and 13C fluxomics'
    ],
    art:(cx,cy)=>{
      let s=ln(cx-94,cy+44,cx+94,cy+44,'#6A5B47',1.4)+ln(cx-94,cy+44,cx-94,cy-54,'#6A5B47',1.4);
      const pks=[[-72,26,PAL.teal,'b₂'],[-44,48,BLUE,'y₂'],[-14,34,PAL.teal,'b₃'],[18,76,BLUE,'y₃'],[52,60,BLUE,'y₄'],[76,22,'#6A5B47','']];
      pks.forEach(p=>{s+=ln(cx+p[0],cy+44,cx+p[0],cy+44-p[1],p[2],2.2)+(p[3]?Tc(cx+p[0],cy+38-p[1],p[3],p[2],10,'mono mid','600'):'');});
      s+=T(cx,cy+64,'mass-to-charge ratio (m/z)','note mid f11');
      return s;
    },artH:176});
}

/* Plate 2: From protein mixture to gas-phase precursor ions (Trypsin -> C18 LC -> ESI -> MS1 isotope envelope) */
function scP2(n){
  const N=n?{
    p:{x:94,y:40,w:146,t:'Trypsin|cleaves K / R',f:CAT[0]},
    lc:{x:266,y:40,w:146,t:'C18 nano-LC|gradient',f:CAT[1]},
    esi:{x:266,y:104,w:146,t:'ESI soft|droplets',f:CAT[2]},
    ms1:{x:94,y:104,w:146,t:'MS1 Orbitrap|or TOF m/z',f:CAT[3]}
  }:{
    p:{x:86,y:54,w:134,t:'Trypsin|cuts after K/R',f:CAT[0]},
    lc:{x:242,y:54,w:136,t:'C18 nano-LC|separation',f:CAT[1]},
    esi:{x:400,y:54,w:136,t:'ESI charged|droplets',f:CAT[2]},
    ms1:{x:556,y:54,w:136,t:'MS1 exact|precursor m/z',f:CAT[3]}
  };
  let s=G('a-fade',0,flow(N,[['p','lc',''],['lc','esi',''],['esi','ms1','']]));
  /* ESI Taylor cone + MS1 isotope spacing z = 2+ inset */
  const yI=n?184:146;
  if(!n){
    /* Left: ESI spray cone */
    s+=G('a-fade',.3,`<path d="M36 ${yI-12} h56 l22 10 l-22 10 h-56 Z" fill="${GLASSF}" stroke="${GLASSE}" stroke-width="1.3"/>`
      +T(64,yI+2,'+2 kV','mono mid f10')
      +[[132,-8,6],[154,6,5],[176,-12,4],[198,3,3],[222,-4,2.2]].map(d=>`<circle cx="${d[0]}" cy="${yI+d[1]}" r="${d[2]}" fill="${PAL.blue}" stroke="${INK}" stroke-width=".7"/>`).join('')
      +Tc(256,yI+2,'[M+2H]²⁺',BLUE,12,'mono start','600')
      +T(148,yI+34,'soft desolvation: covalent backbone stays intact','note mid f11'));
    /* Right: MS1 13C isotope multiplet */
    const ax=386, aw=210, ay=yI+24;
    s+=G('a-fade',.6,ln(ax,ay,ax+aw,ay,'#6A5B47',1.3)
      +[[36,64,'¹²C'],[86,44,'+1'],[136,19,'+2'],[182,7,'+3']].map(k=>ln(ax+k[0],ay,ax+k[0],ay-k[1],BLUE,2.4)+T(ax+k[0],ay+15,k[2],'mono mid f10')).join('')
      +arw(ax+38,ay-52,ax+84,ay-52,{both:1,w:1.1})+Tc(ax+61,ay-58,'Δ0.50 → z=2+',BLUE,10,'mono mid','600')
      +T(ax+aw/2,ay+32,'MS1 ¹³C envelope spacing = 1.003 / z','note mid f11'));
  } else {
    const ax=54, aw=252, ay=yI+36;
    s+=G('a-fade',.4,ln(ax,ay,ax+aw,ay,'#6A5B47',1.3)
      +[[40,56,'¹²C'],[104,38,'+0.50'],[168,17,'+1.00'],[224,7,'+1.50']].map(k=>ln(ax+k[0],ay,ax+k[0],ay-k[1],BLUE,2.4)+T(ax+k[0],ay+15,k[2],'mono mid f10')).join('')
      +Tc(ax+126,ay-62,'MS1 ¹³C spacing 1/z → z = 2+',BLUE,11,'mono mid','600'));
  }
  const b=bullets(n?22:28,n?266:208,[
    ['Why trypsin + ESI work','Trypsin cuts after Lys or Arg, leaving a basic side chain at every C-terminus so peptides carry ≥2 protons under soft electrospray ionisation.'],
    ['Charge from ¹³C spacing','High-resolution Orbitrap or TOF analysers resolve natural ¹³C peaks spaced by 1.003/z Th, giving both charge z and exact neutral peptide mass.']
  ],n?43:86,{d0:.8,gap:18});
  return {vb:n?slim(b.y-2):wide(b.y-2),s:s+b.s};
}

/* Plate 3: Tandem MS/MS — HCD b/y ion ladders and target–decoy 1% FDR */
function scP3(n){
  let s='';
  /* Top: peptide amide backbone with b (N-term) and y (C-term) cleavage ladder */
  const res=['Ala','Glu','Phe','Gly','Lys'], y0=54, dx=n?58:84, x0=n?34:110;
  res.forEach((r,i)=>{
    const cx=x0+i*dx;
    s+=G('a-fade',(.08*i).toFixed(2),box(cx-21,y0-13,42,26,i===4?PAL.gold:PAL.sand,4)+Tc(cx,y0+4,r,INK,11,'mono mid','600'));
    if(i<4){
      const mx=cx+dx/2;
      s+=ln(cx+21,y0,mx-3,y0,INK,1.6)+ln(mx+3,y0,cx+dx-21,y0,INK,1.6)
        +ln(mx,y0-24,mx,y0+24,RED,1.3,'3 2')
        +Tc(mx-10,y0-27,'b'+(i+1),BLUE,10,'mono mid','600')
        +Tc(mx+10,y0+36,'y'+(4-i),'#8C5A1E',10,'mono mid','600');
    }
  });
  if(!n)s+=T(x0-32,y0+4,'N-term','note end f11')+T(x0+4*dx+32,y0+4,'C-term (+H⁺)','note start f11');
  /* Bottom left: MS2 y-ion mass-difference ladder */
  const A=n?axes(54,118,274,116,{xr:[100,600],yr:[0,100],xt:[150,300,450,600],yt:[0,50,100],xlab:'fragment m/z (MS2)',ylab:'intensity (%)'})
           :axes(64,124,256,124,{xr:[100,600],yr:[0,100],xt:[150,300,450,600],yt:[0,50,100],xlab:'fragment m/z (MS2)',ylab:'intensity (%)'});
  s+=A.s;
  const yPks=[[147,52,'y₁'],[204,68,'y₂'],[351,92,'y₃'],[480,76,'y₄']], bPks=[[201,34,'b₂'],[348,40,'b₃']];
  s+=G('a-fade',.4,yPks.map(p=>ln(FX(A.px(p[0])),A.y+A.h,FX(A.px(p[0])),FX(A.py(p[1])),BLUE,2.3)+Tc(FX(A.px(p[0])),FX(A.py(p[1])-6),p[2],BLUE,10,'mono mid','600')).join('')
    +bPks.map(p=>ln(FX(A.px(p[0])),A.y+A.h,FX(A.px(p[0])),FX(A.py(p[1])),'#6F9A8E',1.8)+T(FX(A.px(p[0])),FX(A.py(p[1])-5),p[2],'mono mid f10')).join('')
    +arw(FX(A.px(208)),FX(A.py(84)),FX(A.px(347)),FX(A.py(84)),{both:1,w:1.1})
    +T(FX(A.px(277)),FX(A.py(84)-6),'Δ147 = Phe','mono mid f10 halo'));
  const it=[
    ['HCD amide cleavage','Colliding isolated precursors with N₂ gas breaks peptide bonds into N-terminal b-ions and C-terminal y-ions; peak spacings spell residue masses.'],
    ['Target–decoy 1% FDR','Spectra are scored against real plus reversed decoy proteins; cutting at decoy/target ≤ 0.01 bounds false discovery across thousands of peptides.']
  ];
  const b=n?bullets(22,A.y+A.h+50,it,43,{d0:.7,gap:18}):bullets(354,128,it,36,{d0:.7,gap:20});
  return {vb:n?slim(b.y-2):wide(Math.max(b.y-2,A.y+A.h+44)),s:s+b.s};
}

/* Plate 4: Quantitative proteomics — LFQ, SILAC, TMT & DDA vs DIA */
function scP4(n){
  let s='';
  const cw=n?324:188, ch=98, y0=24;
  const xs=n?[18,18,18]:[22,226,430], ys=n?[24,132,240]:[y0,y0,y0];
  /* Panel 1: LFQ XIC curve */
  s+=G('a-fade',0,box(xs[0],ys[0],cw,ch,PAL.cream,4)
    +T(xs[0]+12,ys[0]+18,'LFQ · MS1 peak area','lab start f13')
    +`<path d="M${xs[0]+22} ${ys[0]+78} Q${xs[0]+64} ${ys[0]+76} ${xs[0]+84} ${ys[0]+34} Q${xs[0]+104} ${ys[0]+76} ${xs[0]+150} ${ys[0]+78} Z" fill="${PAL.blue}" fill-opacity=".6" stroke="${BLUE}" stroke-width="1.6"/>`
    +T(xs[0]+(n?230:104),ys[0]+(n?56:92),n?'unlimited runs':'retention-time area','note mid f11'));
  /* Panel 2: SILAC heavy/light MS1 doublet */
  s+=G('a-fade',.25,box(xs[1],ys[1],cw,ch,PAL.cream,4)
    +T(xs[1]+12,ys[1]+18,'SILAC · MS1 doublet','lab start f13')
    +ln(xs[1]+26,ys[1]+78,xs[1]+160,ys[1]+78,'#6A5B47',1.2)
    +ln(xs[1]+56,ys[1]+78,xs[1]+56,ys[1]+50,'#6A5B47',2.6)+T(xs[1]+56,ys[1]+45,'light','note mid f10')
    +ln(xs[1]+114,ys[1]+78,xs[1]+114,ys[1]+40,BLUE,2.6)+Tc(xs[1]+114,ys[1]+35,'¹³C/¹⁵N',BLUE,10,'mono mid','600')
    +T(xs[1]+(n?244:94),ys[1]+(n?56:92),n?'mixed at lysis':'+8/+10 Da pair','note mid f11'));
  /* Panel 3: TMT 16/18-plex MS2/MS3 reporters */
  s+=G('a-fade',.5,box(xs[2],ys[2],cw,ch,PAL.cream,4)
    +T(xs[2]+12,ys[2]+18,'TMT · MS2/MS3 tags','lab start f13')
    +ln(xs[2]+20,ys[2]+78,xs[2]+166,ys[2]+78,'#6A5B47',1.2)
    +[0,1,2,3,4,5,6,7].map((k,i)=>ln(xs[2]+28+i*17,ys[2]+78,xs[2]+28+i*17,ys[2]+78-[24,38,18,48,44,22,36,50][i],CAT[i%5],2.6)).join('')
    +T(xs[2]+(n?244:94),ys[2]+(n?56:92),n?'up to 18-plex':'126–135 Th tags','note mid f11'));
  /* Bottom strip: DDA vs DIA */
  const yd=n?354:140;
  s+=G('a-fade',.7,box(n?18:22,yd,n?324:288,46,PAL.sand,4)
    +T(n?30:34,yd+19,'DDA: picks top-N peaks','lab start f12')
    +T(n?30:34,yd+36,'stochastic dropouts across runs','note start f11')
    +box(n?18:328,n?yd+54:yd,n?324:290,46,PAL.green,4)
    +T(n?30:340,n?yd+73:yd+19,'DIA: steps across all m/z windows','lab start f12')
    +T(n?30:340,n?yd+90:yd+36,'complete matrices (e.g. DIA-NN)','note start f11'));
  const b=bullets(n?22:28,n?yd+118:206,[
    ['TMT ratio compression','Co-isolated background ions shrink apparent TMT fold changes towards 1:1 in MS2; synchronous precursor selection (SPS-MS3) restores accuracy.'],
    ['Why DIA replaced DDA','Data-independent acquisition fragments every precursor in tiled m/z windows on every cycle, slashing missing values across large cohorts.']
  ],n?43:86,{d0:.9,gap:18});
  return {vb:n?slim(b.y-2):wide(b.y-2),s:s+b.s};
}

/* Plate 5: Interaction proteomics (IP-MS) — soluble sfGFP control trap & volcano plot */
function scP5(n){
  let s='';
  /* Left panel: Membrane bait vs soluble sfGFP trap vs matched membrane control */
  const mx1=n?22:26, mx2=n?338:288, my=64;
  s+=G('a-fade',0,T(mx1,24,'Membrane IP-MS control choice','lab start f13')
    +membraneBand(mx1,mx2,my,18,{sides:['outside','cytoplasm']})
    +`<rect x="${mx1+74}" y="${my-8}" width="34" height="34" rx="5" fill="${PAL.teal}" stroke="${INK}" stroke-width="1.2"/>`
    +Tc(mx1+91,my+12,'Bait',INK,10,'mono mid','600')
    +`<circle cx="${mx1+91}" cy="${my+36}" r="9" fill="${PAL.green}" stroke="${INK}"/>`+T(mx1+91,my+39,'GFP','mono mid f10')
    +`<rect x="${mx1+112}" y="${my-6}" width="32" height="30" rx="5" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.2"/>`
    +Tc(mx1+128,my+12,'Hit',INK,10,'mono mid','600')
    /* Bystander membrane proteins */
    +`<rect x="${mx1+164}" y="${my-5}" width="24" height="28" rx="4" fill="${PAL.grey}" stroke="${INK}"/>`
    +`<rect x="${mx1+196}" y="${my-5}" width="24" height="28" rx="4" fill="${PAL.grey}" stroke="${INK}"/>`
    +T(mx1+192,my-12,'bystanders','note mid f10')
    /* Cytoplasmic soluble sfGFP warning */
    +`<circle cx="${mx2-18}" cy="${my+48}" r="10" fill="${PAL.rose}" stroke="${RED}" stroke-width="1.3"/>`
    +Tc(mx2-34,my+52,'soluble sfGFP ✕',RED,10,'mono end','600'));
  s+=G('a-fade',.3,box(mx1,my+70,mx2-mx1,36,PAL.sand,4)
    +T((mx1+mx2)/2,my+85,'Fix: compartment-matched','lab mid f12')
    +T((mx1+mx2)/2,my+100,'membrane-GFP control','note mid f11'));
  /* Right panel: Volcano plot */
  const A=n?axes(56,214,270,136,{xr:[-4,6],yr:[0,6],xt:[-4,-2,0,2,4,6],yt:[0,2,4,6],xlab:'log2 fold change (bait / ctrl)',ylab:'−log10 adj. p'})
           :axes(358,34,248,144,{xr:[-4,6],yr:[0,6],xt:[-4,-2,0,2,4,6],yt:[0,2,4,6],xlab:'log2 fold change (bait / ctrl)',ylab:'−log10 adj. p'});
  s+=A.s+ln(FX(A.px(2)),A.y,FX(A.px(2)),A.y+A.h,'#6A5B47',1,'4 3')+ln(A.x,FX(A.py(1.3)),A.x+A.w,FX(A.py(1.3)),'#6A5B47',1,'4 3');
  const bg=[[-2.1,.5],[-1.3,.9],[-.7,.4],[-.3,1.1],[.2,.6],[.6,.9],[1.1,.8],[1.5,1.1],[-.9,.2],[.4,.3],[-1.6,.4],[.9,1.2]];
  s+=G('a-fade',.5,bg.map(p=>`<circle cx="${FX(A.px(p[0]))}" cy="${FX(A.py(p[1]))}" r="3" fill="${PAL.grey}" stroke="${INK}" stroke-width=".6"/>`).join('')
    +`<circle cx="${FX(A.px(5.1))}" cy="${FX(A.py(5.3))}" r="5" fill="${PAL.teal}" stroke="${INK}"/>`+T(FX(A.px(4.9)),FX(A.py(5.3)+4),'Bait','mono end f10')
    +`<circle cx="${FX(A.px(3.6))}" cy="${FX(A.py(4.2))}" r="5" fill="${PAL.gold}" stroke="${INK}"/>`+Tc(FX(A.px(3.6)),FX(A.py(4.2)+16),'true partner',BLUE,10,'mono mid','600'));
  const b=bullets(n?22:28,n?A.y+A.h+50:220,[
    ['Soluble control artefact','Pulling down a membrane protein-GFP against cytosolic sfGFP artificially enriches hydrophobic membrane bystanders caught in detergent micelles.'],
    ['Imputation caution','Proteins absent from controls are left-censored below detection; pair low-value imputation with strict abundance, peptide-count and matched-compartment filters.']
  ],n?43:86,{d0:.8,gap:18});
  return {vb:n?slim(b.y-2):wide(b.y-2),s:s+b.s};
}

/* Plate 6: Capturing weak and transient neighbours — TurboID/APEX2 proximity halo & XL-MS -> AlphaFold/Boltz-2 */
function scP6(n){
  let s='';
  const y=n?78:88, x1=n?180:164, x2=n?180:478, y2=n?222:88;
  /* Left: Proximity biotinylation ~10 nm halo */
  s+=G('a-fade',0,T(x1,y-58,'TurboID / APEX2 proximity halo','lab mid f13')
    +`<circle cx="${x1}" cy="${y}" r="48" fill="${PAL.gold}" fill-opacity=".28" stroke="#B8892E" stroke-width="1.3" stroke-dasharray="4 3"/>`
    +prot(x1-12,y,24,16,PAL.teal,'Bait')
    +prot(x1+14,y-8,15,11,PAL.lilac,'T')
    +prot(x1+24,y+22,18,12,PAL.blue,'X')
    +`<circle cx="${x1+16}" cy="${y+12}" r="3.5" fill="${GREEN}" stroke="${INK}"/>`
    +prot(x1+76,y+6,18,12,PAL.grey,'far')
    +T(x1,y+62,'≈10 nm live-cell halo → harsh SDS wash','note mid f11'));
  /* Right: XL-MS covalent staple feeding AlphaFold / Boltz-2 */
  s+=G('a-fade',.4,T(x2,y2-58,'XL-MS distance restraints','lab mid f13')
    +prot(x2-54,y2-6,26,18,PAL.teal,'Sub A')
    +prot(x2+6,y2-6,26,18,PAL.blue,'Sub B')
    +`<path d="M${x2-38} ${y2-18} C${x2-30} ${y2-38}, ${x2-16} ${y2-38}, ${x2-8} ${y2-18}" stroke="${RED}" stroke-width="2.2" fill="none"/>`
    +Tc(x2-23,y2-38,'DSS ≤30 Å',RED,10,'mono mid','600')
    +arw(x2+38,y2-6,x2+68,y2-6,{blue:1,w:1.5})
    +box(x2+72,y2-24,78,36,PAL.green,4)+Tc(x2+111,y2-10,'AlphaFold',INK,10,'mono mid','600')+Tc(x2+111,y2+4,'/ Boltz-2',INK,10,'mono mid','600')
    +T(x2,y2+62,'crosslinked Lys–Lys pairs bound inter-subunit geometry','note mid f11'));
  const b=bullets(n?22:28,n?306:178,[
    ['Proximity is not direct touch','TurboID (~10 min biotin-AMP) and APEX2 (<1 min radical) tag fleeting neighbours within ≈10 nm that dissociate during IP lysis, requiring compartment controls.'],
    ['Integrative structural MS','MS-cleavable crosslinkers (DSBSO, DSSO) supply experimental distance restraints; exclude unvalidated complex models with low confidence (ipTM ≤ 0.4).']
  ],n?43:86,{d0:.7,gap:18});
  return {vb:n?slim(b.y-2):wide(b.y-2),s:s+b.s};
}

/* Plate 7: PTMs (TiO2 phosphoproteomics, intact glycoproteomics) and Native MS */
function scP7(n){
  let s='';
  const w=n?324:188, h=110, xs=n?[18,18,18]:[22,226,430], ys=n?[22,142,262]:[26,26,26];
  /* 1. Phosphoproteomics */
  s+=G('a-fade',0,box(xs[0],ys[0],w,h,PAL.cream,4)
    +T(xs[0]+12,ys[0]+19,'Phosphoproteomics','lab start f13')
    +`<circle cx="${xs[0]+42}" cy="${ys[0]+62}" r="18" fill="${PAL.grey}" stroke="${INK}"/>`+Tc(xs[0]+42,ys[0]+66,'TiO₂',INK,10,'mono mid','600')
    +ln(xs[0]+60,ys[0]+62,xs[0]+128,ys[0]+62,INK,2)+`<circle cx="${xs[0]+82}" cy="${ys[0]+62}" r="7" fill="${PAL.gold}" stroke="${INK}"/>`+Tc(xs[0]+82,ys[0]+65,'P',INK,9,'mono mid','600')
    +T(xs[0]+(n?226:118),ys[0]+(n?66:96),'+79.97 Da site','mono mid f10'));
  /* 2. Intact glycoproteomics */
  s+=G('a-fade',.25,box(xs[1],ys[1],w,h,PAL.cream,4)
    +T(xs[1]+12,ys[1]+19,'Intact glycoproteomics','lab start f13')
    +ln(xs[1]+26,ys[1]+78,xs[1]+140,ys[1]+78,INK,2.2)+T(xs[1]+84,ys[1]+96,'Asn / Ser site','note mid f10')
    +`<rect x="${xs[1]+76}" y="${ys[1]+58}" width="11" height="11" fill="${PAL.blue}" stroke="${INK}"/>`
    +`<rect x="${xs[1]+76}" y="${ys[1]+43}" width="11" height="11" fill="${PAL.blue}" stroke="${INK}"/>`
    +`<circle cx="${xs[1]+68}" cy="${ys[1]+31}" r="5.5" fill="${PAL.green}" stroke="${INK}"/>`
    +`<circle cx="${xs[1]+94}" cy="${ys[1]+31}" r="5.5" fill="${PAL.gold}" stroke="${INK}"/>`
    +T(xs[1]+(n?232:142),ys[1]+58,n?'glycan + site':'glycan intact','note mid f10'));
  /* 3. Native MS */
  s+=G('a-fade',.5,box(xs[2],ys[2],w,h,PAL.cream,4)
    +T(xs[2]+12,ys[2]+19,'Native structural MS','lab start f13')
    +[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3;return `<circle cx="${FX(xs[2]+68+18*Math.cos(a))}" cy="${FX(ys[2]+62+18*Math.sin(a))}" r="9" fill="${CAT[i%4]}" stroke="${INK}"/>`;}).join('')
    +T(xs[2]+(n?226:142),ys[2]+(n?62:66),n?'intact MDa':'MDa complex','note mid f11')
    +T(xs[2]+(n?226:142),ys[2]+(n?78:82),'stoichiometry','note mid f10'));
  const b=bullets(n?22:28,n?392:160,[
    ['Enrichment is essential','Signalling phosphopeptides are sub-stoichiometric and drown under unmodified peptides unless captured first on TiO₂ or Fe³⁺-IMAC beads.'],
    ['Keep glycans and complexes whole','Stepped-energy HCD/EThcD reads both glycan composition and attachment residue, while gentle native ESI weighs intact non-covalent assemblies and bound lipids.']
  ],n?43:86,{d0:.7,gap:18});
  return {vb:n?slim(b.y-2):wide(b.y-2),s:s+b.s};
}

/* Plate 8: LC-MS metabolomics — ESI adducts/neutral losses & MSI confidence levels 1–4 */
function scP8(n){
  let s='';
  /* Top diagram: one metabolite M -> multiple m/z features at the same RT */
  const cx=n?74:110, y=54;
  const N=n?{
    m:{x:66,y:62,w:104,t:'Analyte M|180.063 Da',f:PAL.gold},
    h:{x:246,y:26,w:180,t:'[M+H]⁺ 181.071',f:CAT[0]},
    na:{x:246,y:62,w:180,t:'[M+Na]⁺ 203.053',f:CAT[1]},
    w:{x:246,y:98,w:180,t:'[M+H−H₂O]⁺ 163.060',f:CAT[4]}
  }:{
    m:{x:108,y:62,w:158,t:'One analyte M|mass 180.063 Da',f:PAL.gold},
    h:{x:388,y:26,w:226,t:'[M+H]⁺  m/z 181.071',f:CAT[0]},
    na:{x:388,y:62,w:226,t:'[M+Na]⁺  m/z 203.053',f:CAT[1]},
    w:{x:388,y:98,w:226,t:'[M+H−H₂O]⁺  m/z 163.060',f:CAT[4]}
  };
  s+=G('a-fade',0,flow(N,[['m','h',''],['m','na',''],['m','w','']]));
  if(!n)s+=G('a-fade',.2,T(562,64,'all co-elute','note mid f11')+T(562,79,'at one RT!','note mid f11'));
  /* MSI Levels 1–4 table */
  const rows=[
    ['Level 1','Authentic chemical standard','matches m/z + MS2 + retention time on same LC method'],
    ['Level 2','Putative library match','matches GNPS/MoNA MS2 spectrum without in-house RT'],
    ['Level 3','Putative compound class','characteristic neutral losses / SIRIUS class'],
    ['Level 4','Unknown feature','reproducible m/z @ RT or molecular formula only']
  ];
  const t=wtable(n,['MSI','Confidence','Evidence required'],rows,
    n?[[14,8],[76,14],[182,22]]:[[26,10],[114,24],[312,44]],{y0:136,d0:.4,hi:0,R:n?348:616});
  const p=para(n?18:26,t.y+12,'Isomers such as glucose, fructose and galactose share identical exact mass (180.0634 Da); only chromatographic retention time against an authentic standard promotes a Level 2 hit to Level 1.',n?45:84,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:s+t.s+p.s};
}

/* Plate 9: 13C isotope tracing — pathway flux versus static pool size */
function scP9(n){
  let s='';
  const dots=(x,y,tot,heavy)=>{let g='';for(let i=0;i<tot;i++)g+=`<circle cx="${x+i*12}" cy="${y}" r="4.6" fill="${i<heavy?BLUE:PAL.sand}" stroke="${INK}" stroke-width=".8"/>`;return g;};
  if(!n){
    s+=G('a-fade',0,box(26,28,154,54,PAL.cream,4)+T(103,46,'[U-¹³C₆]glucose','mono mid f11')+dots(67,66,6,6)
      +arw(184,55,226,55,{blue:1,w:1.5})
      +box(230,28,124,54,PAL.cream,4)+T(292,46,'pyruvate [M+3]','mono mid f11')+dots(274,66,3,3));
    /* Upper branch: PDH -> M+2 citrate */
    s+=G('a-fade',.3,arw(358,44,418,34,{blue:1,w:1.5})+T(388,24,'PDH (−¹³CO₂)','note mid f10')
      +box(422,14,190,46,PAL.cream,4)+T(517,31,'citrate [M+2] via PDH','lab mid f12')+dots(481,46,6,2));
    /* Lower branch: Pyruvate carboxylase -> M+3 citrate */
    s+=G('a-fade',.5,arw(358,66,418,86,{w:1.5})+T(388,96,'PC (+¹²CO₂)','note mid f10')
      +box(422,68,190,46,PAL.cream,4)+T(517,85,'citrate [M+3] via PC','lab mid f12')+dots(481,100,6,3));
  } else {
    s+=G('a-fade',0,box(18,24,146,50,PAL.cream,4)+T(91,41,'[U-¹³C₆]Glc','mono mid f11')+dots(55,59,6,6)
      +arw(168,49,198,49,{blue:1,w:1.4})
      +box(202,24,140,50,PAL.cream,4)+T(272,41,'Pyr [M+3]','mono mid f11')+dots(254,59,3,3));
    s+=G('a-fade',.3,box(18,90,154,48,PAL.cream,4)+T(95,107,'PDH → Cit [M+2]','mono mid f10')+dots(59,124,6,2)
      +box(188,90,154,48,PAL.cream,4)+T(265,107,'PC → Cit [M+3]','mono mid f10')+dots(229,124,6,3));
  }
  /* Isotopomer distribution bars */
  const yB=n?162:142;
  s+=G('a-fade',.6,T(n?18:28,yB,'Citrate mass isotopomers (natural ¹³C corrected)','note start f12'));
  const hb=hbars(n,n?16:28,yB+12,n?326:560,[
    ['M+0 (unlabelled)',22,PAL.sand,'22%'],
    ['M+2 (PDH oxidation)',54,BLUE,'54%'],
    ['M+3 (PC anaplerosis)',18,PAL.teal,'18%'],
    ['M+4 (second turn)',6,PAL.lilac,'6%']
  ],{max:60,lw:n?146:182,vw:46,bh:14,gap:8});
  const b=bullets(n?22:28,hb.y+16,[
    ['Pool size is not flux','A rising metabolite peak can mean either faster synthesis or a downstream block; time-course ¹³C incorporation measures true turnover rate.'],
    ['Isotopomers split pathways','Pyruvate dehydrogenase drops one ¹³C to yield [M+2] citrate, whereas anaplerotic pyruvate carboxylase retains all three ¹³C atoms as [M+3].']
  ],n?43:86,{d0:.8,gap:18});
  return {vb:n?slim(b.y-2):wide(b.y-2),s:s+hb.s+b.s};
}

/* Plate 10: Interactive MS experimental-design explorer */
const MSDES=[
  {k:'Global proteome',h:'Whole-proteome expression profiling',sub:'tryptic digest · library-free DIA',
   steps:['≥3 biological|replicates','trypsin + C18|clean-up','nano-LC|DIA-MS/MS','1% FDR +|BH q-values'],
   rows:[
     ['Control','matched wild-type or vehicle biological replicates processed in randomised blocks'],
     ['Prep','denature, reduce/alkylate cysteines, digest with trypsin without bias enrichment'],
     ['MS mode','data-independent acquisition (DIA) or SPS-MS3 multiplexed TMT for complete matrices'],
     ['Main trap','batch effects across days and testing technical injections instead of independent cultures']
   ],
   note:'Library-free DIA measures 4,000–9,000 proteins with few missing values.'},
  {k:'Membrane IP-MS',h:'Membrane-protein complex pulldown',sub:'affinity pulldown · matched control',
   steps:['mild detergent|solubilisation','bait-GFP vs|memb-GFP ctrl','DIA or LFQ|quantification','FC + abundance|& FDR gate'],
   rows:[
     ['Control','unrelated membrane protein-GFP in the same membrane (never soluble cytosolic sfGFP!)'],
     ['Prep','gentle non-ionic detergent (e.g. DDM/digitonin) preserving native non-covalent partners'],
     ['MS mode','LFQ or DIA across ≥3 biological replicates per bait and matched control'],
     ['Main trap','soluble controls inflate hydrophobic bystanders; naive missing-value imputation creates false hits']
   ],
   note:'True partners show high fold-change over a compartment-matched control.'},
  {k:'Transient halo',h:'Living-cell proximity biotinylation',sub:'TurboID / APEX2 · ≈10 nm tagging',
   steps:['bait–TurboID|+ biotin pulse','denaturing|SDS/urea lysis','streptavidin|harsh wash','on-bead digest|vs spatial ctrl'],
   rows:[
     ['Control','compartment-targeted free TurboID expressed at matching levels plus no-biotin baseline'],
     ['Prep','brief biotin pulse in living cells followed by harsh SDS/urea wash to strip non-covalent background'],
     ['MS mode','TMT or DIA comparing bait–TurboID against compartment-matched TurboID'],
     ['Main trap','biotinylation proves ≈10 nm spatial neighbourhood during the pulse, not direct physical contact']
   ],
   note:'Proximity tagging captures fleeting partners lost during cell lysis.'},
  {k:'PTM site map',h:'Site-resolved modification proteomics',sub:'TiO₂ or HILIC · PTM enrichment',
   steps:['protease/phosph.|inhibitors','TiO₂/IMAC or|HILIC enrich','HCD / stepped|EThcD MS2','site-loc prob.|norm to total'],
   rows:[
     ['Control','parallel unenriched global proteome aliquot so PTM shifts are normalised to total protein change'],
     ['Prep','TiO₂/Fe-IMAC capture for phosphopeptides, or HILIC enrichment keeping intact glycans attached'],
     ['MS mode','high-resolution HCD (phospho) or stepped-HCD/EThcD preserving both peptide and glycan fragments'],
     ['Main trap','calling a kinase shift when total protein abundance changed, or ignoring site-localisation ambiguity']
   ],
   note:'Normalise every PTM site shift against total abundance of that protein.'},
  {k:'Metabolite flux',h:'Small-molecule ID and 13C fluxomics',sub:'LC-MS standards · ¹³C isotopomers',
   steps:['cold methanol|instant quench','¹³C tracer +|blank controls','polarity-switch|HR-MS1/MS2','MSI Level 1 +|¹³C correction'],
   rows:[
     ['Control','extraction blanks, pooled QC injections every ~10 runs, and authentic standards for key hits'],
     ['Prep','sub-second cold organic quench to freeze fast ATP/central-carbon turnover without leakage'],
     ['MS mode','high-resolution positive/negative ESI with MS2 + time-course ¹³C isotopomer tracking'],
     ['Main trap','assigning isomer names from exact mass alone (Level 3/4) or mistaking pool accumulation for high flux']
   ],
   note:'MSI Level 1 requires an authentic standard matching m/z, MS2 and RT.'}
];
let msSel=0;
function msArt(cx,cy,n){
  const c=MSDES[msSel], fills=[CAT[0],CAT[2],CAT[1],CAT[4]];
  if(n){
    const N={
      a:{x:94,y:cy-28,w:146,t:c.steps[0],f:fills[0]},
      b:{x:266,y:cy-28,w:146,t:c.steps[1],f:fills[1]},
      c:{x:266,y:cy+32,w:146,t:c.steps[2],f:fills[2]},
      d:{x:94,y:cy+32,w:146,t:c.steps[3],f:fills[3]}
    };
    return flow(N,[['a','b',''],['b','c',''],['c','d','']]);
  }
  const xs=[82,240,400,558], N={}, E=[];
  c.steps.forEach((st,i)=>{N['s'+i]={x:xs[i],y:cy,w:136,t:st,f:fills[i]};if(i)E.push(['s'+(i-1),'s'+i,'']);});
  return flow(N,E);
}
function scP10(n){
  const c=MSDES[msSel];
  return explorer(n,{h:c.h,sub:c.sub,rows:c.rows,note:c.note,art:msArt,artH:n?114:76},{y:24});
}

const S=[
 {p:1,title:'Beyond the transcript',draw:scP1,text:"Messenger RNA abundance predicts protein levels imperfectly and reveals nothing about post-translational cleavage, phosphorylation, glycosylation, physical assembly into complexes or small-molecule turnover. Mass spectrometry weighs gas-phase ions with parts-per-million accuracy, turning mass-to-charge spectra into molecular sequences, stoichiometry and metabolic flux."},
 {p:1,title:'Peptides into the gas phase',draw:scP2,text:"In bottom-up proteomics, trypsin cleaves after lysine and arginine so every peptide carries a basic C-terminus, reversed-phase nano-LC separates tens of thousands of peptides over time, and soft electrospray ionisation transfers them intact into vacuum. High-resolution MS1 scans resolve the natural carbon-13 isotope spacing (1.003 divided by z), revealing each precursor’s charge and exact monoisotopic mass."},
 {p:1,title:'b/y ladders and 1% FDR',draw:scP3,text:"Inside the collision cell, isolated peptide precursors collide with inert gas and fracture along backbone amide bonds into N-terminal b-ions and C-terminal y-ions whose mass spacings spell out the amino-acid sequence. Search engines score experimental spectra against real plus reversed decoy databases so peptide and protein false discovery rates stay strictly below one per cent."},
 {p:2,title:'LFQ, SILAC, TMT and DIA',draw:scP4,text:"Proteomes can be quantified from label-free MS1 peak areas across unlimited runs, metabolic heavy-isotope SILAC pairs mixed at cell lysis, or multiplexed isobaric TMT reporter tags measured in MS2 or SPS-MS3. Data-independent acquisition (DIA) systematically fragments tiled m/z windows on every cycle, eliminating the stochastic missing values of classic top-N data-dependent picking."},
 {p:2,title:'IP-MS and its control traps',draw:scP5,text:"Immunoprecipitation coupled to mass spectrometry maps physical complexes, but control design decides whether the hit list is real. Comparing a detergent-solubilised membrane protein-GFP against cytosolic soluble sfGFP artificially enriches dozens of innocent membrane bystanders; a compartment-matched membrane control, paired with cautious handling of left-censored missing-value imputation, isolates true partners."},
 {p:3,title:'TurboID halos and XL-MS',draw:scP6,text:"Weak or transient neighbours that fall off during lysis can be tagged inside living cells by proximity biotinylation enzymes such as TurboID or APEX2 within a roughly ten-nanometre radius and captured after harsh denaturing washes. Chemical crosslinking mass spectrometry complements pulldowns by stapling nearby lysines within 30 ångströms, feeding experimental distance restraints into AlphaFold or Boltz-2 complex models."},
 {p:3,title:'PTMs and native assemblies',draw:scP7,text:"Sub-stoichiometric signalling modifications require selective enrichment such as titanium-dioxide capture of phosphopeptides, while stepped-energy glycoproteomics preserves intact glycans on their attachment residues to resolve microheterogeneity. Under gentle native electrospray conditions, whole megadalton assemblies fly intact through vacuum to reveal subunit stoichiometry and bound lipid cofactors."},
 {p:4,title:'Metabolomics and MSI levels',draw:scP8,text:"A single small molecule generates protonated, sodiated and dehydrated ions at the same retention time, while structural isomers share identical exact mass. The Metabolomics Standards Initiative separates Level 4 unknowns, Level 3 chemical classes and Level 2 spectral-library annotations from Level 1 confident identifications verified against an authentic standard’s mass, MS2 spectrum and retention time."},
 {p:4,title:'13C tracing and pathway flux',draw:scP9,text:"Static metabolite abundance cannot distinguish rapid pathway throughput from a downstream bottleneck. Feeding uniformly carbon-13-labelled glucose and tracking mass isotopomers over time directly resolves metabolic routing — such as two-carbon entry into citrate via pyruvate dehydrogenase ([M+2]) versus three-carbon anaplerosis via pyruvate carboxylase ([M+3])."},
 {p:4,title:'Choosing an MS design',chips:'ms',draw:scP10,text:"Pick an experimental goal to compare the essential controls, sample preparation, acquisition mode and commonest analytical trap across global expression proteomics, membrane IP-MS, proximity labelling, site-specific PTM mapping and isotope-resolved metabolomics."}
];
const CHIPS={ms:{list:MSDES.map(m=>m.k),get:()=>msSel,set:k=>msSel=k}};
