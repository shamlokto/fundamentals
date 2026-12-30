/*META
{"title":"Clinical Diagnostics","eyebrow":"Methods and tools · an animated primer","h1":"From bedside specimen to actionable answer: distinguishing carriage, contamination and cause","parts":["Specimen and carriage","Bayes and assay funnel","Breakpoints and resistance","Workflows and water"],"foot":"Curriculum-aligned primer on clinical and public-health microbiology (EUCAST/CLSI principles and standard water-quality methods). Breakpoints, prevalence curves and turnaround times are representative values; patient syndrome and local antibiograms always guide therapy.","description":"Pre-analytical specimen quality and Gram rejection criteria, mucosal colonisation versus sterile-site infection, sensitivity, specificity and Bayes’ predictive-value trap, the diagnostic funnel from Gram stain and MALDI-TOF MS to cell-free mNGS, PK/PD clinical breakpoints, D-test inducible resistance and inoculum effects, and MPN Durham-tube versus membrane-filtration water microbiology."}
META*/
const ITAL_CD=s=>s.replace(/(S\.\u00a0pneumoniae|Streptococcus\u00a0pneumoniae|S\.\u00a0mitis|S\.\u00a0aureus|Staphylococcus\u00a0aureus|C\.\u00a0difficile|E\.\u00a0coli|Escherichia\u00a0coli|Shigella|Salmonella|Vibrio|Legionella|\berm\b|\bmecA\b)/g,'<tspan font-style="italic">$1</tspan>');
const NBSP='\u00a0';
const SPN='S.'+NBSP+'pneumoniae', SAU='S.'+NBSP+'aureus', CDI='C.'+NBSP+'difficile', ECO='E.'+NBSP+'coli';

/* Plate 1: Intro — why a brilliant assay on the wrong specimen gives a dangerous answer */
function scD1(n){
  return introPlate(n,{
    q:'Why does a brilliant test on a poor specimen give a dangerous answer?',
    belief:'Every diagnostic assay can report only what entered the container. Saliva sent as sputum, skin flora drawn into a single blood-culture bottle, or harmless mucosal carriage amplified by PCR can trigger broad-spectrum antibiotics while the real cause goes untreated.',
    items:[
      'Pre-analytical quality and Gram triage',
      'Mucosal carriage versus true invasion',
      'Sensitivity, specificity and Bayes’ trap',
      'Speed versus breadth: stain to MALDI-TOF',
      'PK/PD breakpoints, D-test and inoculum',
      'Case workflows and faecal water testing'
    ],
    art:(cx,cy)=>{
      let s=tube(cx-56,cy-18,{w:22,h:58,full:.6,fill:PAL.gold})+T(cx-56,cy-2,'specimen','note mid f11');
      s+=arw(cx-36,cy-46,cx-6,cy-46,{w:1.5});
      s+=`<circle cx="${cx+28}" cy="${cy-42}" r="24" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.3"/>`
        +pneumo(cx+24,cy-46,.62,true,PAL.teal)+pneumo(cx+34,cy-35,.58,true,PAL.teal)
        +T(cx+28,cy-72,'Gram & gate','note mid f11');
      s+=arw(cx+16,cy-14,cx-30,cy+30,{blue:1,w:1.6})+arw(cx+40,cy-14,cx+62,cy+30,{red:1,w:1.5});
      s+=box(cx-92,cy+34,98,28,PAL.green,4)+Tc(cx-43,cy+52,'treat cause',INK,11,'mono mid','600');
      s+=box(cx+12,cy+34,108,28,PAL.rose,4)+Tc(cx+66,cy+52,'reject / wait',RED,11,'mono mid','600');
      return s;
    },artH:186});
}

/* Plate 2: Pre-analytical specimen quality — Sputum LPF microscopy + paired blood cultures */
function scD2(n){
  let s='';
  const y=n?92:98, r=n?56:64, xL=n?92:136, xR=n?268:336;
  const sec=(x,yy)=>`<polygon points="${x-15},${yy-8} ${x+4},${yy-15} ${x+17},${yy-2} ${x+10},${yy+13} ${x-12},${yy+11}" fill="${PAL.rose}" fill-opacity=".65" stroke="${INK}" stroke-width=".9"/><circle cx="${x}" cy="${yy}" r="3.2" fill="${INK}"/>`;
  const pmn=(x,yy)=>`<circle cx="${x}" cy="${yy}" r="8.5" fill="${PAL.blue}" fill-opacity=".75" stroke="${INK}" stroke-width=".9"/><circle cx="${x-2.6}" cy="${yy-1.5}" r="2.2" fill="${BLUE}"/><circle cx="${x+2.8}" cy="${yy-1}" r="2.2" fill="${BLUE}"/><circle cx="${x}" cy="${yy+2.8}" r="2.2" fill="${BLUE}"/>`;
  /* Left field: saliva (>25 squamous epithelial cells/LPF -> reject) */
  s+=G('a-fade',0,`<circle cx="${xL}" cy="${y}" r="${r}" fill="${PAL.cream}" stroke="${RED}" stroke-width="1.8"/>`
    +sec(xL-22,y-18)+sec(xL+16,y-20)+sec(xL-14,y+18)+sec(xL+20,y+14)+sec(xL+2,y-1)
    +microbes(xL,y,r*.68,r*.68,16,5,INK)
    +Tc(xL,y-r-10,'saliva: reject!',RED,12,'mono mid','600')
    +T(xL,y+r+16,'>25 epithelial / LPF','note mid f11'));
  /* Right field: deep purulent sputum (>25 PMN, <10 epithelial -> culture) */
  s+=G('a-fade',.3,`<circle cx="${xR}" cy="${y}" r="${r}" fill="${PAL.cream}" stroke="${GREEN}" stroke-width="1.8"/>`
    +pmn(xR-24,y-18)+pmn(xR+18,y-22)+pmn(xR-20,y+16)+pmn(xR+22,y+16)+pmn(xR,y-4)+pmn(xR-2,y+24)+pmn(xR+2,y-28)
    +pneumo(xR-10,y-2,.58,true,PAL.teal)+pneumo(xR+15,y+1,.58,true,PAL.teal)
    +Tc(xR,y-r-10,'deep sputum: accept',GREEN,12,'mono mid','600')
    +T(xR,y+r+16,'>25 neutrophils, <10 SEC','note mid f11'));
  /* Paired blood culture sets panel */
  const bx=n?18:436, by=n?202:38, bw=n?324:186, bh=n?116:152;
  s+=G('a-fade',.6,box(bx,by,bw,bh,PAL.sand,5)
    +T(bx+bw/2,by+18,'Blood-culture sets','lab mid f13')
    +tube(bx+(n?56:42),by+78,{w:16,h:42,full:.55,fill:PAL.gold})+tube(bx+(n?82:66),by+78,{w:16,h:42,full:.55,fill:PAL.gold})
    +T(bx+(n?69:54),by+94,'site 1','note mid f10')
    +tube(bx+(n?158:120),by+78,{w:16,h:42,full:.55,fill:PAL.gold})+tube(bx+(n?184:144),by+78,{w:16,h:42,full:.55,fill:PAL.gold})
    +T(bx+(n?171:132),by+94,'site 2','note mid f10')
    +(n?Tc(bx+264,by+52,'1/4 CoNS:',RED,11,'mono mid','600')+T(bx+264,by+67,'skin flora','note mid f11')+Tc(bx+264,by+88,'≥2 sets +:',GREEN,11,'mono mid','600')+T(bx+264,by+103,'true cause','note mid f11')
       :Tc(bx+bw/2,by+118,'1/4 CoNS = skin flora',RED,10,'mono mid','600')+Tc(bx+bw/2,by+136,'≥2 sets before drugs',GREEN,10,'mono mid','600')));
  const yb=n?338:216;
  const b=bullets(n?22:28,yb,[
    ['Bartlett sputum gate','Reject expectorated sputum with >25 squamous epithelial cells per low-power field (100×): culturing oral flora misleads therapy.'],
    ['Two separate venepunctures','Draw ≥2 aerobic/anaerobic blood-culture sets (40 mL total) from separate sites before antibiotics; skin CoNS in 1 of 4 bottles is contamination.'],
    ['Urine transport clock','Clean-catch midstream urine must be plated within 2 h or chilled/borated, otherwise '+ECO+' doubles every 20 min in the pot.']
  ],n?43:86,{d0:.8,gap:18});
  return {vb:n?slim(b.y-2):wide(b.y-2),s:s+b.s};
}

/* Plate 3: Colonisation versus true infection */
function scD3(n){
  let s='';
  const w=n?154:276, x1=n?16:26, x2=n?190:338, y0=26, h=112;
  s+=G('a-fade',0,box(x1,y0,w,h,PAL.sand,5)
    +T(x1+w/2,y0+20,'Non-sterile mucosa','lab mid f13')
    +T(x1+w/2,y0+38,n?'NP, gut, skin':'nasopharynx, gut, skin','note mid f11')
    +pneumo(x1+w*.3,y0+66,.62,true,PAL.teal)+rod(x1+w*.55,y0+66,18,6,15,PAL.gold)+coccus(x1+w*.76,y0+66,7,{fill:PAL.lilac})
    +T(x1+w/2,y0+98,n?'isolate ≠ cause':'isolation alone ≠ aetiology','note mid f11'));
  s+=G('a-fade',.3,box(x2,y0,w,h,PAL.cream,5)
    +T(x2+w/2,y0+20,'Sterile compartments','lab mid f13')
    +T(x2+w/2,y0+38,n?'blood, CSF, joint':'blood, CSF, pleura, joint','note mid f11')
    +pneumo(x2+w*.42,y0+66,.68,true,PAL.teal)
    +`<circle cx="${x2+w*.64}" cy="${y0+66}" r="8" fill="${PAL.blue}" stroke="${INK}" stroke-width=".9"/>`
    +Tc(x2+w/2,y0+98,n?'invader + PMN = cause':'invasion + host PMN = cause',BLUE,10,'mono mid','600'));
  s+=G('a-fade',.5,T(n?16:26,162,'Typical asymptomatic carriage in healthy hosts (%)','note start f12'));
  const items=[
    [SPN+' (child NP)',50,PAL.teal,'≈50%'],
    [SAU+' (anterior nares)',30,PAL.gold,'≈30%'],
    ['Bacteriuria (elderly care)',15,PAL.blue,'≈15%'],
    ['Toxigenic '+CDI+' (adult)',5,PAL.lilac,'≈5%'],
    ['Sterile blood or CSF',0.2,PAL.green,'0%']
  ];
  const hb=hbars(n,n?12:26,174,n?336:580,items,{max:55,lw:n?158:208,vw:48,bh:15,gap:9});
  const b=bullets(n?22:28,hb.y+18,[
    ['Carriage is normal','Half of healthy young children carry '+SPN+' silently in the nasopharynx; finding it on a throat swab does not prove it caused pneumonia.'],
    ['Toxin versus gene','PCR for '+CDI+' tcdB detects silent carriers; pair high-sensitivity GDH/NAAT screening with free-toxin EIA in unformed stools only.']
  ],n?43:86,{d0:.8,gap:18});
  return {vb:n?slim(b.y-2):wide(b.y-2),s:s+hb.s+b.s};
}

/* Plate 4: Sensitivity, specificity & Bayes' predictive-value trap */
function scD4(n){
  const sens=0.95, spec=0.98;
  const ppv=x=>{const p=x/100;return (sens*p)/(sens*p+(1-spec)*(1-p))*100;};
  const npv=x=>{const p=x/100;return (spec*(1-p))/(spec*(1-p)+(1-sens)*p)*100;};
  const A=n?axes(54,32,276,164,{xr:[0,50],yr:[0,100],xt:[0,10,20,30,40,50],yt:[0,20,50,80,100],xlab:'disease prevalence (%)',ylab:'predictive value (%)'})
           :axes(68,34,310,190,{xr:[0,50],yr:[0,100],xt:[0,10,20,30,40,50],yt:[0,20,50,80,100],xlab:'disease prevalence (%)',ylab:'predictive value (%)'});
  let s=A.s;
  s+=G('a-fade',.2,curve(A,npv,{col:'#6A5B47',dash:'5 4',w:1.8,from:0.3,to:50,n:180})
    +T(FX(A.px(44)),FX(A.py(npv(44))-8),'NPV','note mid f12 halo'));
  s+=G('a-fade',.4,curve(A,ppv,{col:BLUE,w:2.5,from:0.3,to:50,n:240})
    +Tc(FX(A.px(8)),FX(A.py(54)),'PPV (95% sens, 98% spec)',BLUE,10,'mono start','600'));
  const pLow=0.5, pHi=25;
  s+=G('a-pop',.7,`<circle cx="${FX(A.px(pLow))}" cy="${FX(A.py(ppv(pLow)))}" r="4.5" fill="${RED}" stroke="${INK}" stroke-width=".9"/>`
    +Tc(FX(A.px(pLow)+8),FX(A.py(ppv(pLow))+4),'0.5% prev → PPV 19%!',RED,11,'mono start','600')
    +`<circle cx="${FX(A.px(pHi))}" cy="${FX(A.py(ppv(pHi)))}" r="4.5" fill="${GREEN}" stroke="${INK}" stroke-width=".9"/>`
    +T(FX(A.px(pHi)+6),FX(A.py(ppv(pHi))+15),'25% → PPV 94%','note start f11 halo'));
  const it=[
    ['Intrinsic vs predictive','Sensitivity and specificity measure the assay; PPV and NPV measure how believable a patient’s result is at the current prevalence.'],
    ['Off-season false alarms','At 0.5% prevalence, a 98%-specific rapid test yields 20 false positives per 1,000 people against ~5 true cases (PPV ≈ 19%).'],
    ['Pre-test probability','Testing only patients with compatible clinical syndromes raises pre-test prevalence and rescues positive predictive value.']
  ];
  const b=n?bullets(22,A.y+A.h+52,it,43,{d0:.9,gap:18}):bullets(402,42,it,30,{d0:.9,gap:18});
  return {vb:n?slim(b.y-2):wide(Math.max(b.y-2,A.y+A.h+48)),s:s+b.s};
}

/* Plate 5: The diagnostic speed-versus-breadth funnel */
function scD5(n){
  const N=n?{
    s1:{x:180,y:42,w:312,t:'15 min · Gram / acid-fast stain',f:CAT[0]},
    s2:{x:180,y:108,w:312,t:'1 h · Lateral-flow Ag & NAAT PCR',f:CAT[1]},
    s3:{x:180,y:174,w:312,t:'18 h + 5 min · Culture + MALDI-TOF',f:CAT[2]},
    s4:{x:180,y:240,w:312,t:'24–48 h · AST & WGS / mNGS',f:CAT[3]}
  }:{
    s1:{x:88,y:76,w:136,t:'15 min|Gram / ZN stain',f:CAT[0]},
    s2:{x:242,y:76,w:144,t:'1 h|Ag & multiplex PCR',f:CAT[1]},
    s3:{x:402,y:76,w:148,t:'18 h (+5 min)|Culture + MALDI',f:CAT[2]},
    s4:{x:558,y:76,w:140,t:'24–48 h|AST & WGS/mNGS',f:CAT[3]}
  };
  const E=[['s1','s2',''],['s2','s3',''],['s3','s4','']];
  let s=G('a-fade',0,flow(N,E));
  const yBar=n?288:140;
  s+=G('a-fade',.4,arw(n?30:30,yBar,n?330:610,yBar,{blue:1,w:1.6})
    +T(n?180:320,yBar-8,n?'increasing breadth & resolution →':'increasing taxonomic resolution, resistance detail & cost →','note mid f11'));
  const b=bullets(n?22:28,yBar+28,[
    ['Stains guide hour one','CSF or sputum Gram stain and Ziehl–Neelsen acid-fast microscopy take 15 min, though sensitivity demands ≈10⁴–10⁵ cells/mL.'],
    ['Syndromic NAAT panels','Multiplex PCR spots fastidious or viral targets within 1 h, but sees only primers on the cartridge and cannot prove viability.'],
    ['Unbiased cell-free mNGS','Shotgun sequencing of plasma or CSF catches unexpected pathogens, yet demands negative blanks to subtract reagent “kitome” DNA.']
  ],n?43:86,{d0:.6,gap:18});
  return {vb:n?slim(b.y-2):wide(b.y-2),s:s+b.s};
}

/* Plate 6: How MALDI-TOF MS fingerprints a colony in 5 minutes */
function scD6(n){
  let s='';
  const y=n?74:82, x0=n?22:30, xT=n?110:150, wT=n?150:250, xD=xT+wT;
  /* Sample target plate + UV laser pulse */
  s+=G('a-fade',0,`<rect x="${x0}" y="${y-24}" width="26" height="48" rx="3" fill="${PAL.grey}" stroke="${INK}"/>`
    +`<ellipse cx="${x0+26}" cy="${y}" rx="6" ry="13" fill="${PAL.gold}" stroke="${INK}"/>`
    +photon(x0-4,y-46,x0+22,y-8,BLUE)+T(x0+18,y-50,'UV laser','note mid f11')
    +T(x0+18,y+40,'colony +','note mid f10')+T(x0+18,y+53,'matrix','note mid f10'));
  /* Field-free flight tube: small ions fast, large ions slow */
  s+=G('a-fade',.3,`<rect x="${xT}" y="${y-26}" width="${wT}" height="52" rx="4" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.3"/>`
    +arw(x0+36,y,xT-4,y,{w:1.4})
    +`<circle cx="${xT+wT*.78}" cy="${y-6}" r="4.5" fill="${PAL.teal}" stroke="${INK}"/>`+T(xT+wT*.78,y-13,'5 kDa','mono mid f10')
    +`<circle cx="${xT+wT*.34}" cy="${y+11}" r="7.5" fill="${PAL.lilac}" stroke="${INK}"/>`+T(xT+wT*.34,y-1,'15 kDa','mono mid f10')
    +arw(xT+wT*.44,y+11,xT+wT*.62,y+11,{w:1.2})+arw(xT+wT*.84,y-6,xD-6,y-6,{blue:1,w:1.5})
    +T(xT+wT/2,y+42,'vacuum flight tube: t ∝ √(m/z)','note mid f11'));
  /* Detector + ribosomal mass fingerprint stick plot */
  const sx=n?274:434, sw=n?68:172;
  s+=G('a-fade',.6,`<rect x="${xD}" y="${y-30}" width="10" height="60" rx="2" fill="${PAL.blue}" stroke="${INK}"/>`
    +ln(sx,y+24,sx+sw,y+24,'#6A5B47',1.2)
    +[[.12,26],[.26,44],[.41,18],[.55,50],[.71,32],[.86,22]].map(p=>ln(FX(sx+sw*p[0]),y+24,FX(sx+sw*p[0]),y+24-p[1],BLUE,1.8)).join('')
    +T(sx+sw/2,y+40,n?'m/z peaks':'ribosomal m/z peaks','note mid f11')
    +Tc(sx+sw/2,y-34,'ID in 5 min',GREEN,11,'mono mid','600'));
  const b=bullets(n?22:28,n?162:168,[
    ['Soft ribosomal fingerprint','Matrix absorbs UV energy to lift intact 2–20 kDa ribosomal proteins as singly charged [M+H]⁺ ions, matched against species libraries.'],
    ['Look-alike blind spots','MALDI-TOF struggles to split '+ECO+' from Shigella, or '+SPN+' from S. mitis; confirm pneumococci by optochin sensitivity and bile solubility.'],
    ['ID is not susceptibility','Ribosomal peaks identify the species in minutes, but phenotypic AST or resistance-gene assays are still required to guide de-escalation.']
  ],n?43:86,{d0:.8,gap:18});
  return {vb:n?slim(b.y-2):wide(b.y-2),s:s+b.s};
}

/* Plate 7: Phenotypic AST and clinical PK/PD breakpoints */
function scD7(n){
  let s='';
  const x0=n?18:28, y0=46, dx=n?52:54;
  const concs=['0.25','0.5','1','2','4','8'];
  s+=G('a-fade',0,T(x0,24,'Broth microdilution (mg/L) → MIC = 1 mg/L','lab start f13'));
  concs.forEach((c,i)=>{
    const cx=x0+20+i*dx, turb=i<2;
    s+=G('a-fade',(.1*i).toFixed(1),`<circle cx="${cx}" cy="${y0+18}" r="16" fill="${turb?TURB:PAL.cream}" stroke="${i===2?BLUE:INK}" stroke-width="${i===2?2.2:1.1}"/>`
      +(turb?microbes(cx,y0+18,10,10,8,i+2):'')
      +T(cx,y0+48,c,'mono mid f11')
      +(i===2?Tc(cx,y0-4,'MIC',BLUE,11,'mono mid','600'):''));
  });
  /* S / I / R bar below or beside */
  const sy=y0+66;
  s+=G('a-fade',.5,box(x0,sy,n?96:104,24,PAL.green,3)+Tc(x0+(n?48:52),sy+16,'S: standard',INK,10,'mono mid','600')
    +box(x0+(n?104:112),sy,n?116:124,24,PAL.gold,3)+Tc(x0+(n?162:174),sy+16,'I: high exposure',INK,10,'mono mid','600')
    +box(x0+(n?228:244),sy,n?96:96,24,PAL.rose,3)+Tc(x0+(n?276:292),sy+16,'R: fails',RED,10,'mono mid','600'));
  /* Compartment PK/PD boxes */
  const kx=n?18:384, ky=n?162:26, kw=n?324:232;
  s+=G('a-fade',.7,box(kx,ky,kw,42,PAL.cream,4)
    +T(kx+10,ky+17,'Lung alveolus','lab start f12')
    +Tc(kx+10,ky+34,'surfactant ⊣ daptomycin',RED,11,'note start')
    +box(kx,ky+50,kw,42,PAL.cream,4)
    +T(kx+10,ky+67,'Urine vs blood','lab start f12')
    +T(kx+10,ky+83,'nitrofurantoin: urine only','note start f11')
    +box(kx,ky+100,kw,42,PAL.cream,4)
    +T(kx+10,ky+117,'CSF (meningitis)','lab start f12')
    +T(kx+10,ky+133,'stricter BBB breakpoints','note start f11'));
  const b=bullets(n?22:28,n?322:186,[
    ['EUCAST “I” means increased exposure','“I” is not uncertain: the organism responds when higher doses are given or when the drug concentrates physiologically at the site (such as β-lactams in urine).'],
    ['Site PK/PD overrides raw MIC','Pulmonary surfactant sequesters daptomycin (never use for pneumonia), nitrofurantoin never reaches bloodstream levels, and meningitis demands tighter CSF breakpoints.']
  ],n?43:86,{d0:.9,gap:18});
  return {vb:n?slim(b.y-2):wide(b.y-2),s:s+b.s};
}

/* Plate 8: Hidden resistance — D-test inducible MLS_B and beta-lactamase inoculum effect */
function scD8(n){
  let s='';
  const y=n?98:104, x1=n?94:152, x2=n?268:456, R=n?64:74;
  /* Left agar plate: D-test */
  const ex=x1-22, dx2=x1+20, zr=27;
  s+=G('a-fade',0,dish(x1,y,R,[])
    +`<circle cx="${x1}" cy="${y}" r="${R-5}" fill="${COLC}" fill-opacity=".28"/>`
    /* D-shaped zone around clindamycin (DA): flattened on left side facing erythromycin (E) */
    +`<path d="M${dx2-11} ${y-24} A${zr} ${zr} 0 1 1 ${dx2-11} ${y+24} Z" fill="${AGAR}" stroke="${RED}" stroke-width="1.4" stroke-dasharray="3 2"/>`
    +`<circle cx="${ex}" cy="${y}" r="9" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.1"/>`+Tc(ex,y+4,'E',INK,10,'mono mid','600')
    +`<circle cx="${dx2}" cy="${y}" r="9" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.1"/>`+Tc(dx2,y+4,'DA',INK,9,'mono mid','600')
    +T(x1,y-R-12,'D-test: inducible erm','lab mid f13')
    +Tc(x1,y+R+17,'flat D → clindamycin R',RED,10,'mono mid','600'));
  /* Right vignette: Inoculum effect tubes */
  s+=G('a-fade',.4,T(x2,y-R-12,'Inoculum effect','lab mid f13')
    +tube(x2-32,y+34,{w:22,h:72,full:.65,fill:PAL.cream})
    +T(x2-32,y+52,'5×10⁵ / mL','mono mid f10')+T(x2-32,y+66,'clear','note mid f11')
    +tube(x2+32,y+34,{w:22,h:72,full:.65,turbid:true,seed:9})
    +T(x2+32,y+52,'5×10⁷ / mL','mono mid f10')+Tc(x2+32,y+66,'regrows!',RED,11,'mono mid','600'));
  const b=bullets(n?22:28,y+R+44,[
    ['Inducible MLS_B (D-test)','Diffusing erythromycin (E) induces erm 23S rRNA methylase, flattening the adjacent clindamycin (DA) zone into a “D”; clindamycin monotherapy risks constitutive R selection.'],
    ['Inoculum & heteroresistance','Dense abscesses or endocarditis vegetations (≥10⁷ CFU/mL) pack enough β-lactamase to hydrolyse drugs that clear standard 5×10⁵ CFU/mL wells.']
  ],n?43:86,{d0:.7,gap:18});
  return {vb:n?slim(b.y-2):wide(b.y-2),s:s+b.s};
}

/* Plate 9: Interactive clinical & public-health workflow explorer */
const CASES=[
  {k:'Bacteraemia',h:'Suspected bloodstream infection',sub:'sterile blood · sepsis priority',
   steps:['≥2 blood sets|before drugs','CO₂ alert &|Gram (<1 h)','MALDI-TOF +|mecA/KPC PCR','de-escalate|by AST'],
   rows:[
     ['Specimen','≥2 venepuncture sets (40 mL total) from separate sites prior to empirical therapy'],
     ['Rapid screen','automated CO₂ bottle flag; urgent Gram stain telephoned immediately to the ward'],
     ['Definitive','colony or pellet MALDI-TOF MS plus rapid resistance PCR and broth microdilution'],
     ['Clinical trap','1/4 bottles of skin CoNS is usually contaminant, but S. aureus in 1 bottle is always significant']
   ],
   note:'Adult blood holds <1–10 CFU/mL, so total volume drawn sets sensitivity.'},
  {k:'Pneumonia',h:'Community-acquired pneumonia',sub:'lower airway · saliva gate needed',
   steps:['purulent sputum|+ blood + urine','Bartlett LPF|Gram gate','culture +|urinary Ag','β-lactam ±|macrolide'],
   rows:[
     ['Specimen','deep expectorated sputum (or BAL) plus paired blood cultures and urine for antigen'],
     ['Rapid screen','Gram stain (>25 neutrophils, <10 epithelial cells/LPF) and urinary pneumococcal/Legionella Ag'],
     ['Definitive','blood/sputum culture; confirm S. pneumoniae by optochin susceptibility and bile solubility'],
     ['Clinical trap','never treat pneumonia with daptomycin: pulmonary surfactant sequesters and inactivates it']
   ],
   note:'Child nasopharyngeal carriage is ≈50%, so throat swabs cannot prove cause.'},
  {k:'Meningitis',h:'Acute bacterial meningitis',sub:'CNS emergency · BBB breakpoints',
   steps:['blood sets +|urgent LP','CSF cell count|& Gram (15m)','multiplex CSF|NAAT + culture','strict CNS|breakpoints'],
   rows:[
     ['Specimen','lumbar puncture CSF plus blood cultures; never delay antibiotics if imaging delays LP'],
     ['Rapid screen','raised CSF neutrophils, low CSF:serum glucose, Gram stain (15 min) and syndromic PCR'],
     ['Definitive','CSF/blood culture with strict meningeal PK/PD breakpoints across the blood–brain barrier'],
     ['Clinical trap','S. pneumoniae with penicillin MIC 0.12 mg/L is susceptible in pneumonia yet resistant in meningitis']
   ],
   note:'Tight BBB junctions limit β-lactam entry, forcing high-dose CNS regimens.'},
  {k:'UTI',h:'Urinary tract infection',sub:'midstream urine · CFU threshold',
   steps:['midstream urine|<2 h or 4 °C','dipstick nitrite|& pyuria','calibrated loop|CFU/mL count','targeted oral|stewardship'],
   rows:[
     ['Specimen','midstream clean-catch or catheter urine plated within 2 h (or refrigerated / boric acid)'],
     ['Rapid screen','leukocyte esterase (pyuria) and bacterial nitrate-to-nitrite reduction on dipstick'],
     ['Definitive','calibrated 1 µL loop quantitative culture (≥10⁵ CFU/mL classic cystitis; lower if catheterised)'],
     ['Clinical trap','avoid treating asymptomatic bacteriuria (except pregnancy or mucosal urological surgery)']
   ],
   note:'Nitrofurantoin clears bladder cystitis yet fails in renal or blood sepsis.'},
  {k:'Drinking water',h:'Potable water microbiological audit',sub:'potable water · faecal indicator',
   steps:['100 mL sample|+ thiosulfate','LST 37 °C or|0.45 µm filter','EC 44.5 °C gas|or MUG agar','WHO limit:|0 E. coli'],
   rows:[
     ['Specimen','≥100 mL sterile bottle dosed with sodium thiosulfate to quench residual free chlorine'],
     ['Rapid screen','screen abundant faecal indicators (E. coli) rather than sparse, intermittent Salmonella/Vibrio'],
     ['Definitive','0.45 µm membrane filtration on chromogenic β-glucuronidase agar, or two-stage Durham MPN'],
     ['Clinical trap','environmental coliforms ferment lactose at 37 °C; confirm faecal origin at 44.5 °C or via MUG/indole']
   ],
   note:'WHO rules demand zero E. coli in each 100 mL drinking-water sample.'}
];
let caseSel=0;
function caseArt(cx,cy,n){
  const c=CASES[caseSel], fills=[CAT[0],CAT[2],CAT[1],CAT[4]];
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
function scD9(n){
  const c=CASES[caseSel];
  return explorer(n,{h:c.h,sub:c.sub,rows:c.rows,note:c.note,art:caseArt,artH:n?114:76},{y:24});
}

/* Plate 10: Water-quality microbiology — MPN inverted Durham tubes vs 0.45 µm membrane filtration */
function scD10(n){
  let s='';
  const durham=(cx,by,gas,lbl,temp)=>{
    let g=tube(cx,by,{w:26,h:78,full:.68,fill:gas?TURB:BROTH});
    /* inverted inner Durham tube */
    const iy=by-44;
    g+=`<path d="M${cx-6} ${by-6} V${iy+6} a6 6 0 0 1 12 0 V${by-6}" fill="none" stroke="${INK}" stroke-width="1.1"/>`;
    if(gas)g+=`<ellipse cx="${cx}" cy="${iy+7}" rx="5" ry="4.5" fill="#FAF7EE" stroke="${BLUE}" stroke-width="1.1"/>`
      +ln(cx+7,iy+6,cx+22,iy-2,BLUE,.9)+Tc(cx+24,iy+1,'gas +',BLUE,10,'mono start','600');
    g+=T(cx,by+16,lbl,'mono mid f11')+T(cx,by+30,temp,'note mid f10');
    return g;
  };
  const yB=106;
  if(!n){
    s+=G('a-fade',0,T(160,24,'Two-stage MPN (turbid water)','lab mid f13')
      +durham(74,yB,true,'LST broth','37 °C · presumptive')
      +arw(118,yB-36,166,yB-36,{blue:1,w:1.5})
      +durham(204,yB,true,'EC / A1','44.5 °C · faecal')
      +T(28,yB+48,'Durham tube traps gas → MPN / 100 mL','note start f11'));
    /* Right: 0.45 µm membrane filtration */
    const fx=476;
    s+=G('a-fade',.4,T(fx,24,'0.45 µm membrane filtration (clear water)','lab mid f13')
      +`<path d="M${fx-96} ${yB-62} l16 34 h24 l16 -34 Z" fill="${GLASSF}" stroke="${GLASSE}" stroke-width="1.4"/>`
      +`<rect x="${fx-82}" y="${yB-28}" width="28" height="5" fill="${PAL.blue}" stroke="${INK}"/>`
      +T(fx-68,yB-68,'100 mL','mono mid f10')+T(fx-68,yB-10,'0.45 µm','mono mid f10')
      +arw(fx-34,yB-26,fx+6,yB-26,{blue:1,w:1.5})
      +dish(fx+56,yB-24,38,[[-12,-8,3,BLUE],[8,-14,3.2,BLUE],[4,10,3,BLUE],[-14,12,2.8,BLUE],[16,4,3,BLUE]])
      +[ -18,-6,6,18 ].map(d=>ln(fx+56+d,yB-54,fx+56+d,yB+6,'#7E8F92',.5)+ln(fx+26,yB-24+d,fx+86,yB-24+d,'#7E8F92',.5)).join('')
      +T(fx+56,yB+30,'direct CFU / 100 mL','note mid f11'));
  } else {
    s+=G('a-fade',0,T(180,22,'MPN inverted Durham tubes','lab mid f13')
      +durham(96,yB,true,'LST broth','37 °C presumptive')
      +arw(136,yB-36,192,yB-36,{blue:1,w:1.5})
      +durham(236,yB,true,'EC / A1','44.5 °C faecal'));
    const y2=228;
    s+=G('a-fade',.4,T(180,162,'0.45 µm membrane filtration','lab mid f13')
      +`<path d="M74 ${y2-46} l14 30 h22 l14 -30 Z" fill="${GLASSF}" stroke="${GLASSE}" stroke-width="1.4"/>`
      +`<rect x="86" y="${y2-16}" width="26" height="5" fill="${PAL.blue}" stroke="${INK}"/>`
      +T(99,y2+2,'100 mL → 0.45 µm','mono mid f10')
      +arw(134,y2-16,180,y2-16,{blue:1,w:1.5})
      +dish(236,y2-16,34,[[-10,-7,2.8,BLUE],[7,-11,3,BLUE],[4,9,2.8,BLUE],[-12,10,2.7,BLUE]])
      +T(236,y2+32,'CFU / 100 mL','note mid f11'));
  }
  const b=bullets(n?22:28,n?284:182,[
    ['Why faecal indicators','Pathogens such as Salmonella, Vibrio and norovirus enter water intermittently in low numbers; abundant faecal E. coli flags contamination reliably.'],
    ['LST → EC at 44.5 °C','Lauryl sulfate in LST suppresses Gram-positives while lactose gas collects in inverted Durham tubes; EC or A1 broth at 44.5 °C confirms faecal coliforms.'],
    ['MPN versus filtration','Serial-dilution MPN handles turbid waters and sediments; 0.45 µm membrane filtration counts colonies directly from 100 mL of clear drinking water in 24 h.']
  ],n?43:86,{d0:.7,gap:18});
  return {vb:n?slim(b.y-2):wide(b.y-2),s:s+b.s};
}

const S=[
 {p:1,title:'The wrong specimen lies',draw:scD1,text:"A diagnostic assay is only as honest as the specimen that enters the tube. Culturing saliva instead of purulent lower-respiratory sputum, drawing a single skin-contaminated blood bottle, or running sensitive PCR on a heavily colonised mucosa produces confident numbers that point at harmless bystanders rather than the pathogen causing disease."},
 {p:1,title:'Pre-analytical specimen quality',draw:scD2,text:"Good diagnostics begin before any machine runs. Expectorated sputum flooded with more than 25 squamous epithelial cells per low-power field is oral saliva and must be rejected, whereas abundant neutrophils signal lower-airway pus. Blood cultures require at least two separate venepunctures before antimicrobials start, and midstream urine must be cooled or plated promptly before organisms multiply in transit."},
 {p:1,title:'Colonisation versus true infection',draw:scD3,text:"Human skin, gut and upper airways teem with commensals and potential pathogens living quietly without disease: roughly half of healthy young children carry Streptococcus pneumoniae in the nasopharynx, and up to five per cent of adults harbour Clostridioides difficile. Isolating an organism from a non-sterile mucosal site therefore never proves aetiology on its own; sterile-site invasion, host neutrophil inflammation or free toxin in symptomatic disease closes the case."},
 {p:2,title:'Bayes’ predictive-value trap',draw:scD4,text:"Sensitivity and specificity describe how an assay behaves on known controls, whereas positive and negative predictive values answer the clinician’s question: given a positive test, how likely is true disease? When off-season prevalence drops to half a per cent, even an assay with 95 per cent sensitivity and 98 per cent specificity produces four false positives for every real case, which is why testing belongs in patients with a matching clinical syndrome."},
 {p:2,title:'Speed versus breadth',draw:scD5,text:"Clinical microbiology balances turnaround time against taxonomic breadth. A 15-minute Gram or acid-fast stain and a one-hour lateral-flow antigen or syndromic PCR guide urgent empirical therapy, pure culture yields living isolates for MALDI-TOF identification and phenotypic susceptibility, and clinical cell-free metagenomic sequencing casts an unbiased net when paired with strict reagent-blank controls."},
 {p:2,title:'MALDI-TOF colony fingerprinting',draw:scD6,text:"Matrix-assisted laser desorption/ionisation time-of-flight mass spectrometry transformed routine identification. A pulsed ultraviolet laser lifts abundant ribosomal proteins gently into a vacuum flight tube, where lighter ions outrun heavier ones to generate a species fingerprint within five minutes, though closely related pairs such as Streptococcus pneumoniae and Streptococcus mitis still need optochin and bile-solubility confirmation."},
 {p:3,title:'Breakpoints and site PK/PD',draw:scD7,text:"A raw minimum inhibitory concentration in Mueller–Hinton broth is not a clinical answer until interpreted through tissue pharmacokinetics and pharmacodynamics. EUCAST defines ‘I’ as susceptible at increased exposure rather than uncertain, while anatomical barriers override low in vitro MICs: pulmonary surfactant inactivates daptomycin in the lung, nitrofurantoin works only in urine, and meningitis demands stricter cerebrospinal-fluid breakpoints."},
 {p:3,title:'D-test and inoculum effects',draw:scD8,text:"Resistance mechanisms regulated by induction or cell density can hide behind an apparently susceptible single-well readout. Placing an erythromycin disc beside clindamycin reveals inducible erm methylase resistance as a flattened ‘D’ zone, while high bacterial densities inside deep abscesses can produce enough β-lactamase to overwhelm drugs that clear standard low-inoculum trays."},
 {p:4,title:'Clinical and water workflows',chips:'case',draw:scD9,text:"Select a clinical syndrome or public-health audit to trace how specimen gating, rapid screening, definitive identification and stewardship pitfalls fit together from bacteraemia, pneumonia, meningitis and urinary tract infection to potable water testing."},
 {p:4,title:'Water-quality indicator microbiology',draw:scD10,text:"Routine water safety tests track abundant faecal indicator Escherichia coli rather than hunting sparse, intermittent pathogens directly. Turbid waters use serial dilutions in lauryl tryptose broth at 37 degrees followed by EC or A1 broth at 44.5 degrees, scoring fermentation gas trapped inside inverted Durham tubes for Most Probable Number tables, whereas clear drinking water passes through a 0.45-micrometre membrane filter for direct colony counts."}
];
S.forEach(sc=>{const d=sc.draw;sc.draw=n=>{const o=d(n);return {vb:o.vb,s:ITAL_CD(o.s)};};});
const CHIPS={case:{list:CASES.map(c=>c.k),get:()=>caseSel,set:k=>caseSel=k}};
