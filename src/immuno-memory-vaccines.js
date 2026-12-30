/*META
{"title":"Memory and Vaccines","eyebrow":"Immunology · an animated primer","h1":"Structure-based antigens, LNP adjuvants, immune imprinting and LLPC durability","parts":["Memory & imprinting","Modern platforms & adjuvants","Correlates & durability","Species and history"],"foot":"Research-grade primer (Pass 2: primary literature, systems vaccinology and structure-based vaccine design). Check current national schedules for clinical use.","description":"Primary vs secondary recall kinetics, anatomical LLPC/TRM/TCM survival niches, immune imprinting, prefusion antigens, AS01 and ionisable LNP/MDA5 mechanisms, prime–boost interval mechanics, correlates of protection, and systems vaccinology."}
META*/
const VAC=[
 {k:'mRNA–LNP',rows:[['Design','N1-methylpseudouridine (m1Ψ) mRNA avoids Toll-like receptor 7/8 (TLR7/8) translational shutdown; ionisable lipid nanoparticle (LNP) acts as an IL-6-driving T follicular helper (Tfh) adjuvant (Alameh et al., Immunity 2021)'],['Sensing','melanoma differentiation-associated protein 5 (MDA5, not TLR7) drives type I interferon (IFN) and CD8 T-cell priming (Li et al., Nat Immunol 2022)'],['Strengths','rapid design, >6-month human germinal centres (GCs), strong Tfh and CD8 responses'],['Limit','serum titres wane; poor maturation into bone-marrow CD19⁻ long-lived plasma cells (LLPCs) compared with tetanus or measles (Nguyen et al., Nat Med 2024)']]},
 {k:'Structure-based subunit',rows:[['Breakthrough','locking metastable viral fusion proteins in their prefusion state (respiratory syncytial virus [RSV] preF DS-Cav1; 2P/6P SARS-CoV-2 spike — McLellan & Graham) exposes neutralising epitopes lost on postfusion forms'],['Nanoparticles','60-mer icosahedral self-assembling protein nanoparticles (Baker lab) optimise follicular dendritic cell (FDC) trapping and B-cell receptor (BCR) cross-linking'],['Examples','RSV preF (Arexvy/Abrysvo), Novavax spike, human papillomavirus (HPV) virus-like particles (VLPs), Shingrix (gE + AS01B)'],['Strengths','precise epitope focus and strong durability when paired with modern adjuvants']]},
 {k:'Conjugate & MAPS',rows:[['Design','bacterial capsular polysaccharides covalently linked to carrier proteins (or non-covalent biotin–rhizavidin Multiple Antigen Presenting System [MAPS]; enzymatic protein glycan coupling technology [PGCT] bioconjugates)'],['Examples','Haemophilus influenzae type b (Hib), pneumococcal conjugate vaccines (PCV15/20/21), MenACWY, typhoid conjugate vaccine (Vi-TCV)'],['Strengths','recruits carrier Tfh + carbohydrate-specific CD4⁺ T-cell (Tcarb) help; works in infants; cuts carriage to build herd immunity'],['Limits','serotype replacement, carrier-induced epitopic suppression (CIES) and serotype 3 capsule shedding']]},
 {k:'Live attenuated',rows:[['Design','replicating weakened microbe (or rationally stabilised novel oral poliovirus vaccine type 2 [nOPV2])'],['Examples','measles–mumps–rubella (MMR), yellow fever 17D, rotavirus, nOPV2, varicella'],['Strengths','lifelong LLPC and tissue-resident memory T-cell (TRM) immunity after 1–2 doses (yellow fever 17D is the benchmark of systems vaccinology)'],['Limits','contraindicated in severe immunodeficiency; subject to maternal antibody interference']]},
 {k:'Viral vector',rows:[['Design','replication-deficient adenovirus (ChAdOx1, Ad26) or recombinant vesicular stomatitis virus (rVSV; Ervebo Ebola)'],['Strengths','strong CD8 T-cell and single-dose systemic potential; rVSV-ZEBOV gives rapid ring-vaccination protection'],['Limits','anti-vector immunity on repeat dosing; rare vaccine-induced immune thrombotic thrombocytopenia (VITT) with adenoviral vectors']]}];
let vacSel=0;

function scM1(n){return introPlate(n,{q:'Why do yellow fever and measles vaccines give lifelong serum antibody while mRNA and monomeric protein vaccines wane?',
  belief:'Modern vaccinology has moved beyond empirical attenuation to atomic-level prefusion antigen design, mechanistic adjuvants (AS01, ionisable lipid nanoparticles [LNPs]), systems vaccinology and understanding the bone-marrow long-lived plasma-cell (LLPC) durability bottleneck.',
  items:['Primary vs secondary recall kinetics','Bone-marrow LLPC, TCM and TRM niches','Imprinting & naive-seeded secondary GCs','Prefusion design & mRNA–LNP mechanics','Prime–boost spacing vs exhaustion','Correlates, CHIM & systems vaccinology'],
  art:(cx,cy)=>{const A=axes(cx-80,cy-50,180,90,{xr:[0,10],yr:[0,4],xt:[],yt:[],xlab:'time (weeks)',ylab:'serum titre'});
    return A.s+curve(A,x=>0.9*Math.exp(-((x-2)**2)/1.1),{col:'#6A5B47',dash:'4 3'})+curve(A,x=>3.6*Math.exp(-((x-7)**2)/1.6),{col:BLUE});},artH:136});}

function scM2(n){
  const A=axes(n?52:68,36,n?284:516,n?160:182,{xr:[0,64],yr:[0,4.2],xt:[0,14,28,42,56],yt:[[1,'10²'],[2,'10³'],[3,'10⁴'],[4,'10⁵']],xlab:'time after prime (days)',ylab:'serum titre (log)'});
  let s=G('a-fade',0,A.s);
  const fIgM=x=>(x<28?1.25*Math.pow(Math.max(0,x-3)/6,2)*Math.exp(2-Math.max(0,x-3)/3):0.12+0.85*Math.pow(Math.max(0,x-29)/5,2)*Math.exp(2-Math.max(0,x-29)/2.5));
  const fIgG=x=>{if(x<28){const u=Math.max(0,x-7);return 1.6*(1-Math.exp(-u/6))*Math.exp(-u/28);}
    const base=1.6*(1-Math.exp(-21/6))*Math.exp(-21/28), t=x-28;
    return base+2.3*(1-Math.exp(-t/2.4))*Math.exp(-t/48)+0.95*(1-Math.exp(-t/5));};
  s+=G('a-fade',.3,curve(A,fIgM,{col:'#6A5B47',dash:'5 3',w:1.8,from:0,to:64}));
  s+=G('a-fade',.7,curve(A,fIgG,{col:BLUE,w:2.4,from:0,to:64}));
  s+=G('a-fade',1,ln(A.px(0.5),A.py(0),A.px(0.5),A.py(4.0),'#6A5B47',1,'3 3')+T(A.px(2),A.py(3.85),'prime','note start f11')
    +ln(A.px(28),A.py(0),A.px(28),A.py(4.0),'#6A5B47',1,'3 3')+T(A.px(26.5),A.py(3.85),'boost','note end f11')
    +T(A.px(9),A.py(1.55),'primary IgM','note mid f11 halo')
    +T(A.px(20),A.py(1.32),'primary IgG','note mid f11 halo')
    +Tc(A.px(48),A.py(3.48),'high-affinity recall IgG',BLUE,12,'lab mid halo')
    +T(A.px(37),A.py(0.68),'secondary IgM','note start f11 halo'));
  const h=A.y+A.h+40;
  return {vb:n?slim(h):wide(h),s};
}

function scM2b(n){
  const N=n?{p:{x:180,y:38,w:248,t:'ancestral prime builds|conserved memory B pool',f:CAT[0]},
      m:{x:180,y:116,w:248,t:'boost: serum IgG masks|conserved epitopes',f:CAT[2]},
      r:{x:92,y:208,w:152,t:'memory B → IgG|naive seed GC',f:CAT[1]},
      v:{x:268,y:208,w:152,t:'variant escapes|→ de novo GC',f:CAT[3]}}
    :{p:{x:155,y:52,w:236,t:'ancestral prime builds|conserved memory B pool',f:CAT[0]},
      m:{x:475,y:52,w:244,t:'close boost: serum IgG|masks conserved epitopes',f:CAT[2]},
      r:{x:155,y:148,w:236,t:'memory B → fast IgG burst;|naive B seed >90% of GC',f:CAT[1]},
      v:{x:475,y:148,w:244,t:'distant variant escapes mask|→ de novo variant GC',f:CAT[3]}};
  let s=G('a-fade',0,flow(N,[['p','m','',{}],['m','r','',{}],['m','v','variant',{blue:1,side:1}]]));
  const by=n?246:186;
  s+=G('a-fade',.6,box(n?16:28,by,n?328:584,34,CAT[7],4)
    +T(n?180:320,by+22,n?'Mesin 2020; Schiepers 2023: IgG feedback steers GC':'Mesin 2020 & Schiepers 2023: epitope masking steers naive B cells to variant GCs','note mid f12'));
  return {vb:n?slim(by+46):wide(by+48),s};
}

function scM3a(n){
  const W=n?324:192, H=172, P=[0,1,2].map(i=>n?[18,22+i*190]:[18+i*206,24]);
  const heads=['1. Bone-marrow niche','2. Lymph & blood','3. Mucosal barrier'];
  let s='';
  P.forEach(([x,y],i)=>{
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,heads[i],'lab start f13');
    const cx=x+W/2;
    if(i===0){
      g+=blob(cx-44,y+74,34,18,CAT[5])+T(cx-44,y+78,'stroma','note mid f11')
        +blob(cx+46,y+74,34,18,CAT[2])+T(cx+46,y+78,'eosinophil','note mid f11')
        +`<circle cx="${cx}" cy="${y+122}" r="20" fill="${CAT[0]}" stroke="${INK}" stroke-width="1.4"/>`
        +Tc(cx,y+126,'LLPC','#3A2E22',11,'mono mid','600')
        +arw(cx-34,y+92,cx-14,y+108,{w:1.3})+arw(cx+34,y+92,cx+14,y+108,{w:1.3})
        +T(cx-48,y+108,'CXCL12','mono end f10')+T(cx+46,y+108,'APRIL','mono start f10')
        +T(cx,y+158,'CD19⁻CD138⁺: decades','note mid f11');
    }else if(i===1){
      g+=`<ellipse cx="${cx}" cy="${y+92}" rx="${n?96:72}" ry="42" fill="none" stroke="#6A5B47" stroke-width="1.3" stroke-dasharray="5 3"/>`
        +`<circle cx="${cx-38}" cy="${y+70}" r="14" fill="${CAT[1]}" stroke="${INK}"/>`+Tc(cx-38,y+74,'Bmem','#3A2E22',10,'mono mid','600')
        +`<circle cx="${cx+38}" cy="${y+112}" r="14" fill="${CAT[3]}" stroke="${INK}"/>`+Tc(cx+38,y+116,'TCM','#3A2E22',10,'mono mid','600')
        +T(cx,y+42,'lymph node ↔ spleen','note mid f11')
        +T(cx,y+158,'CCR7⁺ / CD27⁺ patrol','note mid f11');
    }else{
      const ex0=x+16, ew=(W-32)/4;
      for(let k=0;k<4;k++)g+=box(FX(ex0+k*ew),y+54,FX(ew-3),34,CAT[5],3);
      g+=`<circle cx="${cx-26}" cy="${y+72}" r="12" fill="${CAT[1]}" stroke="${INK}"/>`+Tc(cx-26,y+76,'TRM','#3A2E22',10,'mono mid','600')
        +`<circle cx="${cx+28}" cy="${y+116}" r="13" fill="${CAT[0]}" stroke="${INK}"/>`+Tc(cx+28,y+120,'BRM','#3A2E22',10,'mono mid','600')
        +T(cx,y+44,'epithelium','note mid f11')
        +T(cx,y+158,'CD69⁺CD103⁺ sentinel','note mid f11');
    }
    s+=G('a-fade',(.15+i*.3).toFixed(2),g);
  });
  const py=n?P[2][1]+H+14:24+H+16;
  return {vb:n?slim(py):wide(py),s};
}

function scM3(n){
  const rows=[['Memory B (CD27⁺ / CD73⁺)','blood & lymphoid organs; IgM⁺ vs switched','rapid plasmablast recall; IgM memory re-enters GCs'],
   ['Mucosal resident B (BRM)','lung, gut, nasal mucosa (Allie et al., 2019)','immediate local IgA/IgG burst on airway re-entry'],
   ['Bone-marrow LLPCs','CD19⁻ CD38ʰⁱ CD138⁺ niches (CXCL12 / APRIL)','constitutive serum antibody for years to decades'],
   ['Central & effector T','lymph nodes (CCR7⁺ TCM) vs blood (CCR7⁻ TEM)','proliferative reservoir vs rapid peripheral effectors'],
   ['Tissue-resident T (TRM)','skin, lung, gut epithelia (CD69⁺ CD103⁺)','instant local IFN-γ alarm & bystander recruitment']];
  const t=wtable(n,['Cell','Niche & markers','Recall role'],rows,n?[[10,14],[118,16],[238,16]]:[[24,22],[220,30],[440,28]],{y0:30,R:n?352:620});
  const p=para(n?16:24,t.y+14,'Why durability diverges (Nguyen et al., Nat Med 2024): tetanus and influenza vaccines robustly populate bone-marrow CD19⁻ LLPCs, whereas SARS-CoV-2 mRNA vaccines generate abundant short-lived CD19⁺ plasma cells yet few mature CD19⁻ LLPCs.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

function scM4(n){const c=VAC[vacSel];return explorer(n,{h:c.k,sub:'modern vaccine platform',rows:c.rows,note:'Prefusion structural locking (RSV preF, 2P spike) and m1Ψ mRNA–LNP chemistry were two defining vaccine breakthroughs.'},{y:32});}

function scM5(n){
  const items=[['Alum (beyond depots)','Aluminium salts do not act merely by slow antigen release; they trigger uric-acid/DNA release, local chemokine recruitment, lysosome stress and Th2/Tfh bias, yet drive weak CD8 T-cell responses.'],
   ['AS01 (Shingrix & malaria)','Liposomal monophosphoryl lipid A (MPL; TLR4) + QS-21 saponin achieves >90% shingles efficacy even at age 80 by triggering subcapsular macrophages → IL-18 → rapid NK-cell IFN-γ → cDC maturation.'],
   ['Ionisable LNPs & MDA5','Empty ionisable lipid nanoparticles alone induce IL-6 and potent Tfh/GC responses; meanwhile, cytosolic MDA5 sensing of m1Ψ-mRNA drives the type I IFN required for CD8 T-cell priming.'],
   ['CpG 1018 & Matrix-M','CpG 1018 (TLR9 agonist, Heplisav-B) achieves superior seroprotection in two doses; Matrix-M saponin nanoparticles (Novavax, R21 malaria) drive broad Tfh and neutralising antibody.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scM6a(n){
  const W=n?328:592, x0=n?16:24;
  let s='';
  // Top track: adequate spacing (8-12 wk)
  s+=G('a-fade',.1,box(x0,22,W,98,CAT[7],6)+Tc(x0+12,42,'Adequate interval (8–12 wk): antigen clears',GREEN,13,'lab start','600'));
  if(n){
    const N1={a:{x:82,y:80,w:106,t:'prime + GC|SHM matures',f:CAT[0]},b:{x:252,y:80,w:136,t:'late boost →|broad high IgG',f:CAT[1]}};
    s+=G('a-fade',.3,flow(N1,[['a','b','Ag cleared',{blue:1}]]));
  }else{
    const N1={a:{x:110,y:80,w:140,t:'prime seeds|primary GC',f:CAT[0]},b:{x:316,y:80,w:168,t:'antigen clears;|SHM selects high Kd',f:CAT[2]},c:{x:524,y:80,w:152,t:'8–12 wk boost →|broad memory + IgG',f:CAT[1]}};
    s+=G('a-fade',.3,flow(N1,[['a','b','',{}],['b','c','rested',{blue:1}]]));
  }
  // Bottom track: overly rapid boost (1-2 wk)
  const y2=136;
  s+=G('a-fade',.6,box(x0,y2,W,120,CAT[7],6)+Tc(x0+12,y2+20,n?'Rapid boost (1–2 wk): persistent Ag':'Overly rapid boost (1–2 wk): persistent antigen',RED,13,'lab start','600'));
  if(n){
    const N2={a:{x:92,y:y2+62,w:124,t:'early boost:|high Ag + IgG',f:CAT[5]},b:{x:256,y:y2+62,w:152,t:'EF blasts &|TOX⁺ T wear',f:CAT[6]}};
    s+=G('a-fade',.8,flow(N2,[['a','b','',{}]])+Tc(180,y2+108,'⊣ blunts GC affinity maturation',RED,11,'note mid'));
  }else{
    const N2={a:{x:110,y:y2+62,w:140,t:'prime with|persistent Ag',f:CAT[5]},b:{x:316,y:y2+62,w:168,t:'premature boost:|IgG masks epitopes',f:CAT[6]},c:{x:524,y:y2+62,w:152,t:'EF skewing &|TOX⁺ T exhaustion',f:CAT[6]}};
    s+=G('a-fade',.8,flow(N2,[['a','b','',{}],['b','c','',{}]])+Tc(316,y2+108,'⊣ blunts GC somatic hypermutation',RED,11,'note mid'));
  }
  return {vb:n?slim(y2+132):wide(y2+134),s};
}

function scM6(n){
  const items=[['Heterologous prime–boost','Combining platforms (e.g., viral vector + mRNA, or systemic mRNA prime + intranasal protein “prime-and-spike”) broadens CD8 T cells, mucosal secretory IgA (SIgA) and variant neutralisation.'],
   ['Escalating-dose kinetics','Slow-release osmotic pumps or escalating doses over 1–2 weeks mimic acute viral replication, expanding GC B cells 10-fold and unmasking subdominant neutralising epitopes (Cirelli & Crotty, Cell 2019).'],
   ['Systems vaccinology','Day-1–7 blood transcriptomics (early interferon, monocyte and day-7 plasmablast modules; Pulendran lab) predicts peak neutralising titres and durability weeks in advance.'],
   ['Adjuvant sparing & elderly','Pairing prefusion subunit antigens with AS01B or Matrix-M restores Tfh help and broad memory B-cell recruitment even in older adults.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scM7(n){
  const items=[['Mechanistic correlates','A mechanistic correlate (mCoP) directly mediates protection (e.g., anti-tetanus IgG, RSV preF neutralisation); a non-mechanistic correlate (nCoP) tracks protection via a co-induced effector.'],
   ['Fc effector functions','Systems serology (Alter lab) proves non-neutralising Fc functions (ADCC, ADCP and complement deposition) protect against Ebola, HIV and variant SARS-CoV-2 when neutralisation drops.'],
   ['Disease vs transmission','Serum IgG prevents severe lower-tract disease and hospitalisation, whereas upper-airway mucosal SIgA, BRM and TRM are needed to halt infection and onward transmission.'],
   ['TB and malaria lessons','Where T cells and tissue barriers dominate (tuberculosis [TB], liver malaria), simple serum ELISA titres fail; M72/AS01E achieved 50% Phase 2b protection against pulmonary TB.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scM8(n){
  const items=[['SPF mouse blind spots','Specific-pathogen-free (SPF) mice lack lifelong viral imprinting and differ in TLR, FcγR and IgG subclass biology, so candidates that shine in naive mice can falter in imprinted adults.'],
   ['Maternal antibody blunting','Transplacental maternal IgG protects newborns yet blunts infant B-cell priming via FcγRIIB signalling and epitope masking, shaping infant dosing schedules.'],
   ['Ageing & AS01B rescue','Ageing shrinks naive T-cell repertoires and blunts GCs, yet AS01B (Shingrix) overcomes immunosenescence — proving aged human lymph nodes remain responsive to right innate cues.'],
   ['Human challenge (CHIM)','Controlled human infection models (malaria, cholera, influenza, RSV, pneumococcal carriage) pinpoint mucosal correlates and test vaccines rapidly before large Phase 3 trials.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scM9(n){
  const rows=[['1796 / 1885','Jenner; Pasteur','smallpox vaccination and laboratory pathogen attenuation'],
   ['1926','Glenny et al.','aluminium salts establish vaccine adjuvants'],
   ['1986–87','HBsAg; Hib conjugate','first recombinant subunit and glycoconjugate vaccines'],
   ['2008','Querec & Pulendran','systems vaccinology predicts yellow fever 17D immunity from blood transcripts'],
   ['2013','McLellan & Graham','prefusion stabilisation of RSV F (enabling 2023 RSV vaccines)'],
   ['2020–23','Karikó & Weissman','m1Ψ-modified mRNA–LNP vaccines (Nobel Prize 2023)'],
   ['2021–24','Alameh; Schiepers; Nguyen','LNP IL-6 adjuvant; antibody-feedback imprinting; mRNA LLPC durability gap']];
  const t=wtable(n,['Year','Who','Finding'],rows,n?[[10,11],[90,14],[188,21]]:[[24,12],[120,24],[310,38]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

const S=[
 {p:1,title:'Memory and modern vaccinology',draw:scM1,text:"Vaccination has entered an engineering era: atomic prefusion design, mechanistic adjuvants, systems vaccinology and single-cell fate-mapping now explain why some vaccines last a lifetime while others wane."},
 {p:1,title:'Primary vs secondary recall kinetics',draw:scM2,text:"Primary exposure faces a 5–7 day lag producing low-affinity IgM before germinal-centre (GC) IgG appears. On boosting, class-switched memory B cells differentiate within 2–3 days into high-titre IgG plasmablasts with 100-fold higher affinity."},
 {p:1,title:'Imprinting and secondary GCs',draw:scM2b,text:"Fate-mapping proves memory B cells drive the rapid plasmablast recall burst while >90% of secondary GC B cells come from naive precursors (Mesin et al., Cell 2020). Pre-existing serum IgG masks conserved epitopes, so antigenically distant variant boosts steer naive B cells towards de novo variant-specific affinity maturation (Schiepers et al., Nature 2023)."},
 {p:1,title:'Anatomical survival niches',draw:scM3a,text:"Long-term protection splits anatomical labour: bone-marrow stromal CXCL12 and eosinophil APRIL/BAFF→BCMA niches sustain CD19⁻CD138⁺ LLPCs for decades, CCR7⁺ TCM and CD27⁺ memory B cells recirculate through lymph nodes and spleen, and CD69⁺CD103⁺ TRM and mucosal BRM guard epithelial barriers."},
 {p:1,title:'Memory subsets and the LLPC gap',draw:scM3,text:"Bone-marrow CD19⁻ LLPCs sustain decades of serum antibody after tetanus or measles, whereas mRNA vaccines generate far fewer mature CD19⁻ LLPCs despite robust memory B cells (Nguyen et al., 2024)."},
 {p:2,title:'Modern vaccine platforms',chips:'vac',draw:scM4,text:"Pick a platform to compare the molecular mechanisms behind mRNA–LNPs, structure-based prefusion subunits, conjugates/MAPS, live attenuated microbes and viral vectors."},
 {p:2,title:'How modern adjuvants work',draw:scM5,text:"AS01 overcomes ageing by triggering a subcapsular-macrophage → IL-18 → NK IFN-γ cascade; ionisable LNPs act as intrinsic IL-6/Tfh adjuvants while MDA5 senses modified mRNA to drive CD8 priming."},
 {p:2,title:'Prime–boost spacing vs exhaustion',draw:scM6a,text:"Spacing prime and boost by 8–12 weeks lets antigen clear, primary GCs complete somatic hypermutation (SHM) and masking IgG decline. Overly rapid boosting into persistent antigen skews B cells into short-lived extrafollicular blasts and drives TOX⁺ T-cell exhaustion."},
 {p:2,title:'Delivery kinetics & systems vaccinology',draw:scM6,text:"Escalating-dose delivery and heterologous prime-and-spike regimens expand GC breadth and mucosal residency, while day-1–7 blood transcriptomics predicts durable titres weeks ahead."},
 {p:3,title:'Correlates and Fc effector immunity',draw:scM7,text:"Distinguishing mechanistic from non-mechanistic correlates — and measuring Fc effector functions and mucosal SIgA/TRM beyond serum neutralisation — is essential for next-generation vaccines."},
 {p:4,title:'Mouse vs human reality & CHIM',draw:scM8,text:"Imprinted adult humans, maternal-antibody-buffered infants and aged immune systems behave very differently from SPF mice; controlled human infection models (CHIM) directly bridge the gap."},
 {p:4,title:'Primary milestones',draw:scM9,text:"From Jenner and Pasteur to systems vaccinology (2008), prefusion RSV F (2013), m1Ψ mRNA–LNPs (Nobel 2023) and the 2024 LLPC durability studies, vaccinology is now a quantitative structural discipline."}];
const CHIPS={vac:{list:VAC.map(v=>v.k),get:()=>vacSel,set:k=>vacSel=k}};
