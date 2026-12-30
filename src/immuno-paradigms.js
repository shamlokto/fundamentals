/*META
{"title":"The Paradigms of Immunology","eyebrow":"Immunology · an animated primer","h1":"From clonal selection to guard immunity, discontinuity and tissue homeostasis","parts":["Classical foundations","Activation & sensing","21st-century paradigms"],"foot":"Research-grade primer (Pass 2: primary literature and theoretical immunology). Contrasts classical 1953–1998 frameworks with modern 2010–2025 paradigms.","description":"Burnet clonal selection, Billingham-Brent-Medawar neonatal skin-graft tolerance, Zinkernagel-Doherty MHC restriction, Jenkins-Schwartz fixed-APC two-signal anergy test, Janeway PRRs vs Matzinger danger vs guard/ETI, discontinuity theory, homeostatic immunity, and trained immunity."}
META*/
const IDEA=[
 {k:'Clonal selection',rows:[['Claim','each lymphocyte bears a pre-existing receptor specificity; antigen selects and expands matching clones'],['Key test','single cells from doubly immunised rats made antibody to only one antigen (Nossal & Lederberg, 1958); V(D)J recombination (Tonegawa, 1976)'],['Nuance','tonic self-pMHC signals keep naive T cells alive, and polyreactive SIgA is adaptive at mucosal surfaces']]},
 {k:'Acquired tolerance',rows:[['Claim','self-tolerance is learned developmentally and actively maintained rather than hard-wired in germline genes'],['Key test','neonatal mice given Strain A cells accepted adult Strain A skin grafts while rejecting Strain C (Billingham, Brent & Medawar, 1953)'],['Nuance','mediated by AIRE/FEZF2, thymic mimetic cells (2022), Foxp3⁺ Tregs (Nobel 2025) and gut RORγt⁺ Thetis cells']]},
 {k:'MHC restriction',rows:[['Claim','conventional αβ T cells recognise foreign peptide only bound inside a self MHC groove'],['Key test','LCMV killer T cells lysed infected targets only when H-2 MHC matched (Zinkernagel & Doherty, 1974); HLA-A2 crystal (Bjorkman, 1987)'],['Nuance','paralleled by donor-unrestricted MR1 (vitamin B metabolites), CD1 (lipids) and butyrophilin-sensing γδ T cells']]},
 {k:'Two signals',rows:[['Claim','antigen (Signal 1) without costimulation (Signal 2) induces clonal anergy rather than activation'],['Key test','chemically fixed APCs delivered Signal 1 alone and paralysed T-cell IL-2 recall (Jenkins & Schwartz, 1987); CTLA-4 & PD-1 (Nobel 2018)'],['Nuance','balanced by coinhibitory checkpoints (CTLA-4, PD-1, LAG-3) and TOX-driven exhaustion of TCF1⁺ Tpex cells']]},
 {k:'PRRs & Guard',rows:[['Claim','innate immunity senses conserved microbial PAMPs (Janeway 1989), host DAMPs (Matzinger 1994) AND virulence interference (guard / ETI)'],['Key test','Tlr4 positional cloning for LPS (Poltorak & Beutler, 1998); Pyrin guarding RhoA GTPase & NLRP1 sensing viral proteases'],['Nuance','guard / ETI explains how barriers tolerate PAMP-rich commensals while firing against toxin-producing pathogens']]},
 {k:'Discontinuity',rows:[['Claim','immunity responds to abrupt molecular discontinuity (Pradeu & Vivier, 2013) while co-opting immune cells for tissue physiology (Medzhitov, 2021)'],['Evidence','gradual tumours and commensals induce adaptation; microglia prune synapses and amphiregulin⁺ Tregs repair muscle'],['Nuance','central trained immunity (Netea) writes epigenetic innate memory into bone-marrow stem cells']]}];
let ideaSel=0;

function scP1(n){return introPlate(n,{q:'Why did “self vs non-self” fail to explain the microbiota, pregnancy, tumours and sterile injury — and what replaced it?',
  belief:'Classical immunology built six pillars through decisive experiments between 1953 and 1998. Over the past 15 years, guard / effector-triggered immunity, discontinuity theory, tissue homeostasis and trained immunity reshaped the field.',
  items:['Burnet clonal selection diagram','Medawar 1953 neonatal skin-graft test','Zinkernagel & Doherty MHC restriction','Jenkins & Schwartz fixed-APC anergy','PRRs, danger & guard / ETI sensing','Discontinuity, tissue & trained memory'],
  art:(cx,cy)=>[-60,-20,20,60].map((d,i)=>`<circle cx="${cx+d}" cy="${cy-34}" r="12" fill="${CAT[i]}" stroke="${INK}"/>`).join('')+arw(cx-20,cy-16,cx-20,cy+8,{blue:1})+[-44,-20,4,-32,-8].map((d,i)=>`<circle cx="${cx+d}" cy="${cy+(i<3?24:46)}" r="11" fill="${CAT[1]}" stroke="${INK}"/>`).join('')+T(cx+26,cy+38,'selected clone','note start f12'),artH:140});}

function scP2(n){const c=IDEA[ideaSel];return explorer(n,{h:c.k,sub:'organising framework of immunology',rows:c.rows,note:'Great paradigms are refined by their anomalies: every exception mapped a new biological circuit.'},{y:32});}

function scP3(n){
  const W=n?328:584, x0=n?16:28, cx=x0+W/2;
  let s=G('a-fade',.1,T(x0,22,n?'Burnet & Nossal: one cell, one specificity':'Burnet (1957) & Nossal–Lederberg (1958): one cell → one specificity','cname start '+(n?'f12':'f14')));
  // Row 1: pre-existing diverse B-cell repertoire (4 clones with distinct BCR colours)
  const xs=n?[62,140,218,296]:[120,252,384,516], cols=[CAT[0],CAT[1],CAT[2],CAT[3]];
  let r1='';
  xs.forEach((x,i)=>{
    const hit=i===1;
    r1+=`<circle cx="${x}" cy="76" r="${hit?21:18}" fill="${cols[i]}" stroke="${INK}" stroke-width="${hit?2:1.1}"/>`
      +Tc(x,80,'B'+(i+1),'#3A2E22',11,'mono mid','600')
      +`<path d="M${x} 55 V46 l-6 -6 M${x} 46 l6 -6" stroke="${hit?BLUE:'#6A5B47'}" stroke-width="2" fill="none"/>`;
  });
  // Antigen X binding specifically to B2
  const b2=xs[1];
  r1+=`<polygon points="${b2},28 ${b2-7},38 ${b2+7},38" fill="${BLUE}" stroke="${INK}"/>`
    +Tc(b2+14,35,'antigen X',BLUE,11,'lab start');
  s+=G('a-fade',.25,r1);
  // Clonal expansion of B2 into identical antibody-secreting plasma cells + memory B
  const fan=n?[82,146,210,274]:[170,260,350,440];
  let r2=arw(b2,100,b2,130,{w:1.8,blue:1})+T(b2+12,120,'clonal expansion','note start f11');
  fan.forEach((x,k)=>{
    const mem=k===3;
    r2+=ln(b2,132,x,148,'#6A5B47',1.1)
      +`<circle cx="${x}" cy="166" r="16" fill="${CAT[1]}" stroke="${INK}" ${mem?'stroke-dasharray="3 2"':''}/>`
      +Tc(x,170,mem?'Bmem':'PC','#3A2E22',10,'mono mid','600');
  });
  r2+=T(cx,202,'all secreted antibodies share B2’s anti-X specificity (SHM refines Kd)','note mid f11');
  s+=G('a-fade',.6,r2);
  return {vb:n?slim(216):wide(218),s};
}

function scP4(n){
  const c=cards(n,[['Owen’s twin cattle (1945)','Dizygotic freemartin cattle twins sharing placental vessels retained lifelong red-cell chimerism without rejecting sibling cells.'],
   ['Burnet & Fenner (1949)','Hypothesised that “self” is imprinted during embryonic/neonatal life rather than hard-coded as simple Mendelian non-reactivity.'],
   ['Thymic AIRE & mimetic cells','Medullary thymic epithelial cells express tissue antigens via AIRE/FEZF2 and differentiate into lineage-specific “mimetic cells” (Michelson/Mathis, Cell 2022) to purge autoreactive T cells.'],
   ['Lifelong active Tregs','Deletion is leaky: Foxp3⁺ Tregs (Sakaguchi; Brunkow & Ramsdell — Nobel 2025) and gut RORγt⁺ Thetis cells enforce peripheral tolerance throughout adult life.']],{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function graftM(cx,cy,k,patch,dead){return mouse(cx,cy,k)+`<ellipse cx="${cx-3*k}" cy="${cy-3*k}" rx="${8*k}" ry="${5*k}" fill="${patch}" stroke="${INK}" stroke-width="1.2" ${dead?'stroke-dasharray="2 2"':''}/>`;}
function scPg(n){
  const D=CAT[0], E=CAT[2], k=n?1.1:1.25;
  const rows=[
    ['1. Newborn CBA + Strain A cells','Strain A skin',D,true,'accepted ✓'],
    ['2. Newborn CBA + Strain A cells','Strain C skin',E,false,'rejected ✕'],
    ['3. Untreated newborn CBA','Strain A skin',D,false,'rejected ✕']];
  let s=G('a-fade',.05,T(n?16:24,22,n?'Medawar (1953): acquired graft tolerance':'Billingham, Brent & Medawar (Nature 1953): actively acquired tolerance','cname start '+(n?'f12':'f14')));
  let y=n?56:56;
  rows.forEach((r,i)=>{const inj=i<2, ok=r[3];let g='';
    if(n){
      g+=T(18,y-16,r[0],'lab start f12')
        +(inj?syringe(20,y+12,20):'')+mouse(78,y+10,.76)
        +arw(110,y+10,148,y+10)+T(129,y+2,'adult','note mid f10')
        +graftM(192,y+10,k,r[2],!ok)+T(192,y+38,r[1],'note mid f11')
        +Tc(296,y+14,r[4],ok?GREEN:RED,12,'lab mid','600');
      y+=84;
    }else{
      g+=T(24,y+4,r[0],'lab start f13')
        +(inj?syringe(234,y+2,20):'')+mouse(288,y,.8)
        +arw(320,y,368,y)+T(344,y-8,'adult','note mid f11')
        +graftM(420,y,k,r[2],!ok)+T(420,y+30,r[1],'note mid f11')
        +Tc(536,y+4,r[4],ok?GREEN:RED,13,'lab mid','600');
      y+=68;
    }
    s+=G('a-fade',(.2+i*.35).toFixed(2),g);
  });
  return {vb:n?slim(y):wide(y),s};
}

function scPm(n){
  const W=n?324:192, P=[0,1,2].map(i=>n?[18,24+i*144]:[18+i*204,26]);
  const D=[['H-2ᵏ + LCMV',CAT[0],CAT[2],true,'lysed ✓'],['H-2ᵈ + LCMV',CAT[3],CAT[2],false,'spared ✕'],['H-2ᵏ uninfected',CAT[0],CAT[6],false,'spared ✕']];
  let s='';
  P.forEach(([x,y],i)=>{const cx=x+W/2, [h,mhc,pep,ok,out]=D[i];
    const tx=cx-46, cx2=cx+46, cy=y+60;
    let g=box(x,y,W,126,CAT[7],6)+badge(x+14,y+16,i+1)+T(x+28,y+20,h,'lab start f12');
    g+=`<circle cx="${tx}" cy="${cy}" r="23" fill="${CAT[1]}" stroke="${INK}"/><circle cx="${cx2}" cy="${cy}" r="23" fill="${CAT[5]}" stroke="${INK}" ${ok?'stroke-dasharray="3 2"':''}/>`
      +Tc(tx,cy+4,'H-2ᵏ CTL','#3A2E22',9.5,'mono mid','600')+T(cx2+2,cy+4,'target','note mid f11')
      +box(cx2-35,cy-7,12,14,mhc,2)+`<circle cx="${cx2-37}" cy="${cy}" r="4" fill="${pep}" stroke="${INK}"/>`
      +`<path d="M${tx+23} ${cy} h7 l5 -6 M${tx+30} ${cy} l5 6" stroke="${INK}" stroke-width="2" fill="none"/>`
      +Tc(cx,y+114,out,ok?GREEN:RED,12,'lab mid','600');
    s+=G('a-fade',(.15+i*.3).toFixed(2),g);
  });
  const py=n?P[2][1]+138:164;
  return {vb:n?slim(py):wide(py),s};
}

function scP6a(n){
  const x0=n?16:28, W=n?328:584;
  let s=G('a-fade',.05,T(x0,22,n?'Jenkins & Schwartz: fixed-APC anergy':'Jenkins & Schwartz (1987): fixed-APC anergy test','cname start '+(n?'f12':'f14')));
  const rows=[
    ['1. Live APC','pMHC + B7',true,'IL-2 & division ✓',CAT[1]],
    ['2. ECDI-fixed APC','no B7',false,'clonal anergy ✕',CAT[5]],
    ['3. Fixed + bystander','trans B7',true,'B7 rescues division ✓',CAT[0]]];
  let y=40;
  rows.forEach((r,i)=>{
    const ok=r[2];
    let g=box(x0,y,W,62,CAT[7],5);
    const ax=x0+(n?44:74), tx=x0+(n?138:216), cy=y+32;
    // APC circle (dashed outline if fixed)
    g+=`<circle cx="${ax}" cy="${cy}" r="20" fill="${r[4]}" stroke="${INK}" stroke-width="1.4" ${i===1?'stroke-dasharray="3 2"':''}/>`
      +Tc(ax,cy+4,i===1?'fixed':'APC','#3A2E22',10,'mono mid','600');
    // Signal 1 (pMHC-TCR)
    g+=box(ax+18,cy-10,12,8,CAT[2],1.5)+`<path d="M${tx-20} ${cy-6} H${ax+31}" stroke="${INK}" stroke-width="1.8"/>`;
    // Signal 2 (B7-CD28) or missing X
    if(ok){
      g+=`<path d="M${ax+19} ${cy+8} H${tx-19}" stroke="${BLUE}" stroke-width="2.2"/>`+Tc((ax+tx)/2,cy+22,'B7→CD28',BLUE,9.5,'mono mid','600');
    }else{
      g+=Tc((ax+tx)/2,cy+15,'no B7 ✕',RED,10,'mono mid','600');
    }
    // T cell
    g+=`<circle cx="${tx}" cy="${cy}" r="20" fill="${ok?CAT[1]:CAT[6]}" stroke="${INK}" stroke-width="1.4"/>`
      +Tc(tx,cy+4,'CD4 T','#3A2E22',10,'mono mid','600');
    if(n){
      g+=T(x0+172,y+24,r[0],'lab start f11')+Tc(x0+172,y+44,ok?(i===0?'IL-2 & division ✓':'trans B7 rescues ✓'):'clonal anergy ✕',ok?GREEN:RED,11,'lab start','600');
    }else{
      g+=T(x0+270,y+24,r[0]+' ('+r[1]+')','lab start f12')+Tc(x0+270,y+45,r[3],ok?GREEN:RED,12,'lab start','600');
    }
    s+=G('a-fade',(.2+i*.25).toFixed(2),g);
    y+=72;
  });
  return {vb:n?slim(y+6):wide(y+8),s};
}

function scP6(n){
  const rows=[['yes','CD28–B7','none','IL-2, clonal expansion & memory'],
   ['yes','absent','none','NFAT-only clonal anergy / deletion'],
   ['yes','CD28–B7','CTLA-4 / PD-1 / TOX','exhaustion (rescued via TCF1⁺ Tpex)']];
  const t=wtable(n,['Sig 1','Sig 2','Checkpoint','T-cell fate'],rows,n?[[10,6],[62,10],[140,12],[232,16]]:[[24,10],[110,16],[240,22],[410,30]],{y0:30,R:n?352:620});
  const b=bullets(n?24:30,t.y+20,[['Checkpoint immunotherapy (Nobel 2018)','Allison (anti-CTLA-4) and Honjo (PD-1) proved coinhibitory receptors restrain primed T cells; anti-PD-1 expands stem-like TCF1⁺ progenitor exhausted (Tpex) CD8 T cells against cancer.'],
   ['Clinical bidirectionality','CTLA4-Ig fusion proteins (abatacept, belatacept) block B7 Signal 2 to calm rheumatoid arthritis and kidney grafts, whereas checkpoint antibodies risk autoimmune colitis, myocarditis and endocrinopathies.']],n?44:88,{d0:.7,gap:18});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:t.s+b.s};
}

function scP7a(n){
  const W=n?324:286, H=158, P=n?[[18,22],[18,196]]:[[22,24],[332,24]];
  let s='';
  // Left: Commensal carries PAMPs but leaves host RhoA intact -> no Guard alarm
  {const [x,y]=P[0], cx=x+W/2;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'1. Harmless commensal (PAMPs)','lab start f13');
    g+=rodCell2(cx,y+52,36,8,{fill:CAT[1]})+T(cx+46,y+56,'LPS / flagellin','note start f10');
    g+=membraneBand(x+16,x+W-16,y+74,12,{});
    g+=tbox(cx-54,y+114,88,'active RhoA',{fill:CAT[1],fs:10})+inh(cx-6,y+114,cx+26,y+114,{})
      +tbox(cx+68,y+114,72,'Pyrin off',{fill:CAT[5],fs:10});
    g+=T(cx,y+148,'host machinery intact → barrier stays calm','note mid f11');
    s+=G('a-fade',.15,g);
  }
  // Right: Virulent pathogen toxin inactivates RhoA -> releases Pyrin inflammasome (Guard / ETI)
  {const [x,y]=P[1], cx=x+W/2;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'2. Pathogen toxin (Guard / ETI)','lab start f13');
    g+=rodCell2(cx-24,y+52,36,8,{fill:CAT[3]})+arw(cx,y+56,cx+22,y+100,{w:1.5,red:1})+Tc(cx+26,y+64,'TcdB toxin',RED,10,'note start');
    g+=membraneBand(x+16,x+W-16,y+74,12,{});
    g+=tbox(cx-54,y+114,88,'RhoA dead ✕',{fill:PAL.rose,fs:10})+arw(cx-6,y+114,cx+24,y+114,{w:1.5,blue:1})
      +tbox(cx+68,y+114,76,'Pyrin ON!',{fill:CAT[2],fs:10});
    g+=Tc(cx,y+148,'inflammasome fires IL-1β & pyroptosis ✓',BLUE,11,'lab mid');
    s+=G('a-fade',.5,g);
  }
  return {vb:n?slim(366):wide(194),s};
}

function scP7(n){
  const rows=[['PRR (1989)','microbial PAMPs (LPS, dsRNA, CpG)','TLR4–LPS (1998), cGAS–DNA; blind to commensal vs pathogen'],
   ['Danger (1994)','necrotic host DAMPs (ATP, HMGB1, uric acid)','explains sterile trauma & alum; misses quiet physiology'],
   ['Guard / ETI','virulence activity (toxins, proteases)','Pyrin guards RhoA; NLRP1 senses viral 3C proteases']];
  const t=wtable(n,['Model','Trigger','Proof & boundary'],rows,n?[[10,11],[104,14],[212,18]]:[[24,18],[165,28],[365,34]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

function scP8(n){
  const c=cards(n,[['Discontinuity (Pradeu 2013)','Immunity detects sudden rate-of-change in molecular motifs: abrupt viral surges trigger attack, whereas slow drift (fetus, commensals, nascent tumours) induces adaptation.'],
   ['Homeostatic immunity (2021)','Medzhitov’s framework: microglia and C1q/C3 prune brain synapses, macrophages recycle iron and brown-fat heat, and amphiregulin⁺ Tregs repair injured muscle and lung.'],
   ['Trained immunity (Netea)','BCG or β-glucan rewires glycolysis/mevalonate pathways and writes H3K4me3/H3K27ac marks into bone-marrow progenitors, boosting innate myeloid defence for months.'],
   ['Mouse vs human synthesis','Inbred SPF mice magnified clean binary paradigms; outbred, lifelong-infected humans integrate PAMPs, DAMPs, guard ETI, discontinuity and tissue repair simultaneously.']],{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scP9(n){
  const t=wtable(n,['Year','Who','Paradigm milestone'],[['1945–53','Owen; Medawar et al.','twin cattle chimerism and neonatal skin-graft tolerance'],['1957–58','Burnet; Nossal & Lederberg','clonal selection theory and single-cell microdroplet proof'],['1974–87','Zinkernagel, Doherty; Bjorkman','MHC restriction of CTL lysis and HLA-A2 peptide groove'],['1975–87','Lafferty; Jenkins & Schwartz','two-signal costimulation and fixed-APC T-cell anergy'],['1989–98','Janeway; Matzinger; Beutler','PRRs, danger model and positional cloning of Tlr4'],['1995–2018','Sakaguchi; Allison & Honjo','Foxp3⁺ Treg tolerance (Nobel 2025) & checkpoints (Nobel 2018)'],['2011–22','Netea; Vance; Medzhitov','trained immunity, Pyrin/NLRP1 guard ETI & mimetic tolerance']],n?[[10,10],[90,13],[190,20]]:[[24,11],[115,25],[315,38]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

const S=[
 {p:1,title:'Six pillars and four modern shifts',draw:scP1,text:"Classical paradigms solved clonal specificity, tolerance and MHC restriction, yet struggled with commensals and sterile tissue physiology. Guard immunity, discontinuity, homeostatic immunity and trained immunity now complete the picture."},
 {p:1,title:'Frameworks compared',chips:'idea',draw:scP2,text:"Pick a paradigm to inspect its core claim, decisive experimental test and 21st-century refinement."},
 {p:1,title:'Burnet’s clonal selection',draw:scP3,text:"Refuting Pauling’s template model, Burnet (1957) proposed antigen selects one pre-existing V(D)J receptor for clonal expansion — proved in single-cell microdroplets by Nossal & Lederberg (1958) and by Tonegawa (1976). Modern work adds tonic self-pMHC survival signals and mucosal polyreactive SIgA."},
 {p:1,title:'Central and Treg tolerance',draw:scP4,text:"Owen’s chimeric cattle twins inspired acquired tolerance, now traced to thymic AIRE/mimetic cells and lifelong peripheral suppression by Foxp3⁺ Tregs."},
 {p:1,title:'Medawar’s 1953 skin-graft proof',draw:scPg,text:"Billingham, Brent & Medawar injected newborn CBA mice with Strain A cells: adults accepted Strain A skin grafts permanently while briskly rejecting third-party Strain C grafts (ruling out global immunosuppression). Ridge, Fuchs & Matzinger (1996) later showed donor DCs or adjuvants prime immunity even in neonates."},
 {p:2,title:'MHC restriction and exceptions',draw:scPm,text:"Zinkernagel & Doherty (1974) proved H-2ᵏ LCMV killer T cells lyse only H-2ᵏ infected targets (solved structurally in HLA-A2 by Bjorkman, 1987). Modern immunology adds donor-unrestricted MAIT/MR1T (MR1), NKT (CD1d) and BTN3A1/2A1-sensing γδ T cells."},
 {p:2,title:'Jenkins & Schwartz two-signal test',draw:scP6a,text:"Building on Lafferty & Cunningham (1975), Jenkins & Schwartz (1987) fixed APCs chemically with ECDI so pMHC Signal 1 persisted without B7 Signal 2: CD4 T cells entered durable clonal anergy unless rescued by trans B7 on bystander live APCs."},
 {p:2,title:'Checkpoints and clinical reversal',draw:scP6,text:"Two-signal theory grew into coinhibitory checkpoint biology: CTLA4-Ig induces graft/arthritis tolerance, whereas anti-CTLA-4 and anti-PD-1 unleash TCF1⁺ Tpex anti-tumour immunity."},
 {p:2,title:'Guard / effector-triggered immunity',draw:scP7a,text:"Why LPS-rich gut commensals do not trigger sepsis: mammalian guard / effector-triggered immunity (Vance, Fontana, Medzhitov) monitors core cellular machinery — firing Pyrin when toxins like Clostridioides difficile TcdB inactivate RhoA, or NLRP1 when viral proteases cleave it."},
 {p:2,title:'PRRs, danger and guard compared',draw:scP7,text:"Microbial pattern sensing, necrotic DAMP alarm and virulence-guard ETI form three interlocking layers of innate threat assessment."},
 {p:3,title:'21st-century paradigms',draw:scP8,text:"Discontinuity theory, tissue-centric homeostatic immunity and stem-cell trained immunity reframe the immune system as an organ of tissue integrity and temporal rate-sensing."},
 {p:3,title:'Primary milestones',draw:scP9,text:"Seventy-five years of decisive experiments — from neonatal grafts and microdroplets to Tlr4, checkpoints, Tregs and guard inflammasomes — show how clean anomalies drive immunology forward."}];
const CHIPS={idea:{list:IDEA.map(v=>v.k),get:()=>ideaSel,set:k=>ideaSel=k}};
