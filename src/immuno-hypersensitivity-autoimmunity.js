/*META
{"title":"When Immunity Misfires","eyebrow":"Immunology · an animated primer","h1":"Allergy, autoimmunity, immunodeficiency and re-awakening immunity against cancer","parts":["Allergy & hypersensitivity","Autoimmunity & IEIs","Cancer & species"],"foot":"Research-grade primer (Pass 2: primary literature, human monogenic genetics and cancer immunotherapy). Diagrams are schematic.","description":"Gell and Coombs Types I–IV hypersensitivity, TSLP/IL-33/Tfh13 IgE mast-cell anaphylaxis and IgG4 desensitisation, monogenic tolerance defects (AIRE, FOXP3, CTLA4, FAS) and molecular mimicry, human inborn errors of immunity (SCID, XLA, CGD, C5–C9), cancer immunoediting, and anti-CTLA-4 vs anti-PD-1 Tpex blockade."}
META*/
const GEL=[
 {k:'Type I (IgE)',rows:[['Mediator','allergen-specific IgE pre-bound to high-affinity FcεRI on mast cells and basophils (Kd ~0.1 nM)'],['Kinetics','immediate (minutes) histamine/tryptase degranulation + 4–12 h leukotriene/eosinophil late phase'],['Diseases','anaphylaxis (peanut, bee venom, β-lactams), allergic rhinitis, atopic asthma, urticaria'],['Therapy','intramuscular adrenaline, anti-IgE (omalizumab), anti-IL-4Rα (dupilumab) and allergen immunotherapy']]},
 {k:'Type II (cell IgG)',rows:[['Mediator','IgG or IgM binding cell-surface or basement-membrane antigens'],['Mechanism','splenic FcγR phagocytosis, complement C3b/MAC injury OR pathogenic receptor blockade/stimulation'],['Diseases','autoimmune haemolytic anaemia, Goodpasture (collagen IV), myasthenia gravis (⊣ AChR), Graves’ (TSHR agonist)'],['Therapy','rituximab (anti-CD20), neonatal FcRn blockers (efgartigimod), plasmapheresis, complement blockade']]},
 {k:'Type III (complex)',rows:[['Mediator','soluble antigen–IgG immune complexes escaping CR1 clearance and depositing in vessel walls/glomeruli'],['Mechanism','C1q → C5a recruits neutrophils whose frustrated FcγR degranulation damages endothelium'],['Diseases','lupus nephritis, serum sickness, post-streptococcal glomerulonephritis, local Arthus reaction'],['Therapy','immunosuppression, B-cell/BAFF targeting (belimumab) and type I IFN receptor blockade (anifrolumab)']]},
 {k:'Type IV (T-cell)',rows:[['Mediator','antigen-specific effector T cells (24–72 h delayed-type hypersensitivity): Th1, CD8 CTL, Th2 or Th17'],['Subtypes','IVa Th1/IFN-γ→Mφ (tuberculin, poison-ivy urushiol); IVb Th2/IL-5 eosinophils; IVc CD8 CTL (T1D, SJS/TEN); IVd Th17'],['HLA drugs','abacavir binds HLA-B*57:01 altering its self-peptide repertoire; carbamazepine + HLA-B*15:02 → SJS/TEN'],['Therapy','HLA pharmacogenetic screening, JAK inhibitors and lineage cytokines (anti-IL-17, anti-IL-23p19, anti-TNF)']]}];
let gelSel=0;

function scW1(n){return introPlate(n,{q:'How can one immune system trigger allergy, attack self cells, fail at birth, or cure cancer?',
  belief:'Immune health walks a razor’s edge: excessive gain causes hypersensitivity and autoimmunity, monogenic loss causes inborn errors of immunity (IEIs), and tumour-co-opted tolerance brakes must be pharmacologically cut by checkpoint blockade.',
  items:['Gell & Coombs Types I–IV explorer','Type I IgE anaphylaxis & IgG4 block','Monogenic tolerance checks (AIRE–FAS)','HLA risk & microbial molecular mimicry','Inborn errors (SCID, XLA, CGD, MAC)','Cancer immunoediting & PD-1 / CTLA-4'],
  art:(cx,cy)=>`<line x1="${cx-78}" y1="${cy+18}" x2="${cx+78}" y2="${cy-18}" stroke="${INK}" stroke-width="2.4"/>`
    +`<polygon points="${cx},${cy+4} ${cx-14},${cy+34} ${cx+14},${cy+34}" fill="${CAT[5]}" stroke="${INK}"/>`
    +`<circle cx="${cx-60}" cy="${cy+2}" r="16" fill="${PAL.rose}" stroke="${INK}"/>`+Tc(cx-60,cy+6,'gain','#3A2E22',10,'mono mid','600')
    +`<circle cx="${cx+60}" cy="${cy-34}" r="16" fill="${CAT[0]}" stroke="${INK}"/>`+Tc(cx+60,cy-30,'brake','#3A2E22',10,'mono mid','600')
    +T(cx,cy+52,'gain vs tolerance balance','note mid f12'),artH:136});}

function scW2(n){const c=GEL[gelSel];return explorer(n,{h:c.k,sub:'Gell & Coombs hypersensitivity class',rows:c.rows,note:'Types I–III are mediated by antibodies (IgE or IgG/IgM), whereas Type IV is driven by effector T cells.'},{y:32});}

function scW3(n){
  const x0=n?16:28;
  let s=G('a-fade',.05,T(x0,22,n?'Type I allergy & IgG4 desensitisation':'Type I allergy: TSLP/IL-33 priming, FcεRI cross-linking & IgG4 block','cname start '+(n?'f12':'f14')));
  if(n){
    const N={al:{x:180,y:58,w:264,t:'1. Barrier TSLP / IL-33 →|Th2 & Tfh13 (IL-4, IL-13)',f:CAT[2]},
      be:{x:180,y:132,w:264,t:'2. B cell switches to IgE →|arms mast-cell FcεRI',f:CAT[0]},
      mc:{x:180,y:210,w:264,t:'3. Allergen cross-links 2 IgE|→ histamine & LTC4 anaphylaxis',f:PAL.rose}};
    s+=G('a-fade',.25,flow(N,[['al','be','',{}],['be','mc','re-exposure',{red:1}]]));
    s+=G('a-fade',.75,inh(180,276,180,240,{})+Tc(180,294,'immunotherapy: Treg IL-10 + blocking IgG4',RED,11,'note mid'));
  }else{
    const N={al:{x:110,y:76,w:184,t:'1. Barrier TSLP/IL-33|→ Tfh13 (IL-4/IL-13)',f:CAT[2]},
      be:{x:318,y:76,w:180,t:'2. High-affinity IgE|pre-loads FcεRI',f:CAT[0]},
      mc:{x:526,y:76,w:188,t:'3. Mast-cell FcεRI →|histamine & LTC4',f:PAL.rose}};
    s+=G('a-fade',.25,flow(N,[['al','be','switch',{}],['be','mc','allergen',{red:1}]]));
    // Bottom bar: Desensitisation / Oral immunotherapy brake
    s+=G('a-fade',.7,tbox(212,162,256,'Desensitisation: Treg IL-10 + IgG4',{fill:CAT[1],fs:11})
      +inh(344,162,516,112,{})+Tc(438,162,'blocks & engages FcγRIIB',RED,11,'note start'));
  }
  return {vb:n?slim(308):wide(190),s};
}

function scW4(n){
  const x0=n?16:28, W=n?328:584;
  let s=G('a-fade',.05,T(x0,22,n?'Monogenic human tolerance checkpoints':'Layered human tolerance checkpoints proved by monogenic defects','cname start '+(n?'f12':'f14')));
  const steps=[
    ['1. Thymic AIRE','purges self-reactive T cells','AIRE → APS-1 (endocrine + Candida)'],
    ['2. Treg FOXP3','dominant Treg suppression','FOXP3 → IPEX (enteropathy + T1D)'],
    ['3. CTLA-4 brake','strips B7 from APCs','CTLA4/+ → organ infiltration'],
    ['4. FAS death','culls restimulated clones','FAS → ALPS (lymphoproliferation)']];
  let y=40;
  steps.forEach((st,i)=>{
    let g=box(x0,y,W,n?56:44,CAT[7],5);
    if(n){
      g+=Tc(x0+10,y+20,st[0],BLUE,11,'mono start','600')
        +T(x0+126,y+20,st[1],'note start f12')
        +Tc(x0+10,y+42,st[2],RED,11,'note start');
      y+=64;
    }else{
      g+=Tc(x0+12,y+26,st[0],BLUE,11,'mono start','600')
        +T(x0+134,y+26,st[1],'note start f12')
        +Tc(x0+316,y+26,st[2],RED,11,'lab start');
      y+=52;
    }
    s+=G('a-fade',(.15+i*.2).toFixed(2),g);
  });
  return {vb:n?slim(y+6):wide(y+8),s};
}

function scW5a(n){
  let s='';
  if(n){
    const N={m:{x:180,y:44,w:268,t:'1. Campylobacter jejuni LOS|(or S. pyogenes / EBV EBNA1)',f:CAT[2]},
      b:{x:180,y:126,w:268,t:'2. Susceptible HLA primes|anti-microbial IgG & T cells',f:CAT[0]},
      t:{x:180,y:210,w:268,t:'3. Cross-reacts with host GM1|nerve (or myosin / GlialCAM)',f:PAL.rose}};
    s+=G('a-fade',.15,flow(N,[['m','b','infection',{}],['b','t','mimicry!',{red:1}]]));
  }else{
    const N={m:{x:112,y:64,w:184,t:'1. C. jejuni enteritis|(GM1-like LOS glycan)',f:CAT[2]},
      b:{x:316,y:64,w:184,t:'2. B & Tfh cells make|anti-LOS IgG1/IgG3',f:CAT[0]},
      t:{x:524,y:64,w:192,t:'3. Binds nerve GM1 →|Guillain–Barré palsy',f:PAL.rose}};
    s+=G('a-fade',.15,flow(N,[['m','b','priming',{}],['b','t','mimicry',{red:1}]]));
    s+=G('a-fade',.6,box(28,118,584,34,CAT[7],4)
      +T(320,140,'Also: S. pyogenes M protein → cardiac myosin (rheumatic fever); EBV EBNA1 → CNS GlialCAM (MS)','note mid f12'));
  }
  return {vb:n?slim(252):wide(166),s};
}

function scW5(n){
  const c=cards(n,[['HLA sets the repertoire','HLA class II/I carries the strongest polygenic risk in human autoimmunity (HLA-DR3/DR4 in Type 1 diabetes, HLA-B*27 in ankylosing spondylitis, HLA-DRB1*15:01 in multiple sclerosis).'],
   ['Confirmed molecular mimicry','C. jejuni LOS mimics axonal GM1 gangliosides in Guillain–Barré syndrome; Streptococcus pyogenes M protein mimics cardiac myosin in rheumatic fever; EBV EBNA1 cross-reacts with CNS GlialCAM in multiple sclerosis (Lanz et al., Nature 2022).'],
   ['Epitope spreading & neo-self','Tissue injury exposes cryptic self-antigens and post-translational modifications (PAD-citrullinated proteins recognised by ACPA in HLA-DR4 rheumatoid arthritis).'],
   ['Female bias (X & hormones)','Nearly 80% of autoimmune patients are women, driven by X-chromosome TLR7/Xist RNP escape from X-inactivation and oestrogen vs androgen tuning of AIRE and B cells.']],{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scW6(n){
  const rows=[['RAG1/2 or IL2RG','SCID (absent T ± B/NK cells)','fatal infant viral, fungal & Pneumocystis sepsis'],
   ['BTK','XLA (absent B cells & serum Ig)','pneumococcal & enteroviral disease >6 mo'],
   ['CYBB (gp91ᵖʰᵒˣ)','chronic granulomatous disease (CGD)','no NOX2 burst; Staph, Burkholderia, Aspergillus'],
   ['C5–C9 / properdin','terminal MAC deficiency','selective recurrent invasive Neisseria infections'],
   ['Anti-IFN-α autoAb','adult IEI phenocopy (Casanova)','life-threatening viral pneumonia / yellow-fever vaccine']];
  const t=wtable(n,n?['Cause','Defect','Infection profile']:['Gene / cause','Human defect','Signature susceptibility'],rows,n?[[10,12],[106,15],[228,16]]:[[24,20],[185,30],[420,30]],{y0:30,R:n?352:620});
  const p=para(n?16:24,t.y+14,'Over 500 human inborn errors of immunity (IUIS classification) act as natural knockouts mapping non-redundant human host-defence pathways — and anti-cytokine autoantibodies (anti-type I IFN, anti-IL-17, anti-IFN-γ) phenocopy genetic mutations in adults.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

function scW7(n){
  const W=n?324:192, H=156, P=[0,1,2].map(i=>n?[18,22+i*170]:[18+i*204,24]);
  const heads=['1. Elimination','2. Equilibrium','3. Escape'];
  let s='';
  P.forEach(([x,y],i)=>{
    const cx=x+W/2;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,heads[i],'lab start f13');
    if(i===0){
      g+=`<circle cx="${cx-36}" cy="${y+78}" r="18" fill="${CAT[0]}" stroke="${INK}"/>`+Tc(cx-36,y+82,'CTL','#3A2E22',10,'mono mid','600')
        +`<circle cx="${cx+36}" cy="${y+78}" r="18" fill="${CAT[2]}" stroke="${INK}" stroke-dasharray="3 2"/>`+T(cx+36,y+82,'tumour','note mid f10')
        +arw(cx-16,y+78,cx+14,y+78,{w:1.6,blue:1})+T(cx,y+52,'cDC1 + IFN-γ','note mid f10')
        +Tc(cx,y+138,'immunogenic clones cleared ✓',GREEN,11,'lab mid','600');
    }else if(i===1){
      g+=`<circle cx="${cx-32}" cy="${y+78}" r="16" fill="${CAT[0]}" stroke="${INK}"/>`+Tc(cx-32,y+82,'CTL','#3A2E22',10,'mono mid','600')
        +`<circle cx="${cx+20}" cy="${y+68}" r="12" fill="${CAT[2]}" stroke="${INK}"/>`
        +`<circle cx="${cx+38}" cy="${y+90}" r="12" fill="${PAL.rose}" stroke="${INK}"/>`
        +T(cx,y+138,'years of Darwinian pruning','note mid f11');
    }else{
      g+=`<circle cx="${cx-44}" cy="${y+78}" r="15" fill="${CAT[6]}" stroke="${INK}"/>`+Tc(cx-44,y+82,'Tpex','#3A2E22',9.5,'mono mid','600')
        +inh(cx+4,y+78,cx-26,y+78,{})
        +[-4,24,48].map((dx,k)=>`<circle cx="${cx+18+dx}" cy="${y+70+(k%2)*18}" r="14" fill="${PAL.rose}" stroke="${INK}"/>`).join('')
        +T(cx+18,y+46,'PD-L1⁺ / B2M⁻','mono mid f10')
        +Tc(cx,y+138,'HLA loss, Tregs & PD-L1 win ✕',RED,11,'lab mid','600');
    }
    s+=G('a-fade',(.15+i*.28).toFixed(2),g);
  });
  const py=n?P[2][1]+H+12:24+H+14;
  return {vb:n?slim(py):wide(py),s};
}

function scW8(n){
  const W=n?324:286, H=188, P=n?[[18,22],[18,226]]:[[22,24],[332,24]];
  let s='';
  // Left: Draining lymph node — anti-CTLA-4 broadens priming
  {const [x,y]=P[0], cx=x+W/2;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'1. Lymph node: anti-CTLA-4','lab start f13');
    const N={dc:{x:cx-72,y:y+70,w:122,t:'cDC1: B7 +|neoantigen',f:CAT[2]},t:{x:cx+72,y:y+70,w:122,t:'CD28 wins:|broad T pool',f:CAT[0]}};
    g+=flow(N,[['dc','t','',{blue:1}]]);
    g+=inh(cx,y+128,cx,y+96,{})+Tc(cx,y+146,'anti-CTLA-4 ⊣ CTLA-4 brake',RED,11,'note mid')
      +T(cx,y+172,'expands repertoire diversity (+ Treg ADCC)','note mid f11');
    s+=G('a-fade',.15,g);
  }
  // Right: Tumour microenvironment — anti-PD-1 / PD-L1 expands TCF1+ Tpex
  {const [x,y]=P[1], cx=x+W/2;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'2. Tumour bed: anti-PD-1 / PD-L1','lab start f13');
    const N={tp:{x:cx-72,y:y+70,w:122,t:'TCF1⁺ Tpex|stem CD8',f:CAT[0]},ef:{x:cx+72,y:y+70,w:122,t:'granzyme⁺|CTL burst ✓',f:CAT[1]}};
    g+=flow(N,[['tp','ef','',{blue:1}]]);
    g+=inh(cx,y+128,cx,y+96,{})+Tc(cx,y+146,'anti-PD-1 ⊣ PD-1 / SHP-2',RED,11,'note mid')
      +T(cx,y+172,'rescues TCF1⁺ progenitors (not dead Tex)','note mid f11');
    s+=G('a-fade',.5,g);
  }
  return {vb:n?slim(426):wide(226),s};
}

function scW9(n){
  const rows=[['CTLA4/+ heterozygote','healthy in standard SPF mice','severe multi-organ human autoimmunity'],
   ['T1D & MS models','acute NOD & CD4 MOG EAE','decade-long human course; CD8 & B cells key'],
   ['FcεRI expression','strictly tetrameric on mast/basophils','also trimeric on human APCs & eosinophils'],
   ['Checkpoint irAEs','mild/rare in young tumour-graft mice','colitis, thyroiditis & fatal myocarditis']];
  const t=wtable(n,['Feature','Mouse','Human'],rows,n?[[10,12],[106,14],[228,16]]:[[24,22],[210,30],[435,28]],{y0:30,R:n?352:620});
  const p=para(n?16:24,t.y+14,'Why EAE and NOD cured mice hundreds of times before human trials succeeded: anti-CD20 B-cell depletion (ocrelizumab) transformed human MS despite modest CD4-EAE predictions, and human checkpoint toxicity (irAEs) directly mirrors monogenic CTLA4/PD-1 tolerance biology.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

function scW10(n){
  const t=wtable(n,['Year','Who','Milestone'],[['1902–21','Richet & Portier; Prausnitz','anaphylaxis coined and passive serum allergy transfer'],['1952','Ogden Bruton','first human primary immunodeficiency (XLA agammaglobulinaemia)'],['1963','Gell & Coombs','Types I–IV mechanistic classification of hypersensitivity'],['1966–67','K. & T. Ishizaka; Johansson','identification of IgE as the reaginic allergy antibody'],['1995–2001','Sakaguchi; Brunkow & Ramsdell','CD25⁺ Foxp3⁺ Tregs prevent fatal autoimmunity (Nobel 2025)'],['1997–2002','Aaltonen/Mathis; Schreiber','AIRE thymic promiscuous expression & cancer immunoediting'],['1996–2018','James Allison & Tasuku Honjo','CTLA-4 and PD-1 checkpoint cancer immunotherapy (Nobel 2018)']],n?[[10,10],[90,13],[190,20]]:[[24,11],[115,24],[315,38]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

const S=[
 {p:1,title:'Calibration on a knife-edge',draw:scW1,text:"Too much reactivity produces allergy and autoimmunity; too little leaves newborns open to fatal infection or lets evolving tumours escape. Human pathology and immunotherapy are two faces of tolerance control."},
 {p:1,title:'Gell & Coombs Types I–IV',chips:'gel',draw:scW2,text:"Pick one of the four classical hypersensitivity mechanisms — immediate IgE mast-cell release, cell-bound IgG, immune-complex vasculitis or delayed T-cell injury — to compare mediators and therapies."},
 {p:1,title:'Type I allergy & IgG4 desensitisation',draw:scW3,text:"Barrier alarmins (TSLP, IL-33) and IL-4⁺IL-13⁺ Tfh13 cells (Gowthaman et al., Science 2019) drive high-affinity IgE that sits permanently on mast-cell FcεRI waiting for allergen cross-linking to release histamine and leukotrienes. Allergen immunotherapy expands IL-10⁺ Tregs and blocking IgG4 that engages FcγRIIB."},
 {p:2,title:'Monogenic proof of tolerance layers',draw:scW4,text:"Healthy humans carry low-affinity self-reactive lymphocytes in blood because central deletion is leaky. Single-gene human defects in AIRE (APS-1), FOXP3 (IPEX), CTLA4 haploinsufficiency and FAS (ALPS) prove every sequential peripheral brake is non-redundant."},
 {p:2,title:'Molecular mimicry after infection',draw:scW5a,text:"Microbial epitopes can structurally mimic host self-molecules: Campylobacter jejuni lipooligosaccharide elicits anti-GM1 ganglioside IgG in Guillain–Barré paralysis, Streptococcus pyogenes M protein mimics cardiac myosin in acute rheumatic fever, and EBV EBNA1 cross-binds CNS GlialCAM in multiple sclerosis (Lanz et al., Nature 2022)."},
 {p:2,title:'Polygenic HLA risk & female bias',draw:scW5,text:"Common human autoimmune diseases integrate permissive HLA grooves, infectious mimicry, post-translational neo-epitopes (such as PAD-citrullinated proteins in rheumatoid arthritis) and X-chromosome TLR7/Xist dosage."},
 {p:2,title:'Human inborn errors of immunity',draw:scW6,text:"Human knockouts map immune logic cleanly: RAG/IL2RG SCID cripples adaptive immunity, BTK XLA exposes encapsulated bacteria, CYBB CGD halts NOX2 superoxide, and C5–C9 loss unmasks Neisseria."},
 {p:3,title:'Cancer immunoediting: the Three Es',draw:scW7,text:"Schreiber’s Three Es: cDC1s, CTLs and NK cells eliminate strongly neoantigenic tumour clones early, hold dormant micro-lesions in Darwinian equilibrium, and select escape variants that delete B2M/MHC-I or JAK1/2, recruit Tregs and upregulate PD-L1."},
 {p:3,title:'Checkpoint blockade: CTLA-4 vs PD-1',draw:scW8,text:"Allison and Honjo (Nobel 2018) turned peripheral tolerance brakes into cancer cures: anti-CTLA-4 lowers priming thresholds in draining lymph nodes, while anti-PD-1/PD-L1 (+ anti-LAG-3) unleashes stem-like TCF1⁺ progenitor exhausted (Tpex) CD8 T cells inside tumours."},
 {p:3,title:'Mouse vs human caveats',draw:scW9,text:"Outbred humans suffer severe disease from CTLA4 haploinsufficiency, rely heavily on B cells and CD8 T cells in MS/T1D, and develop checkpoint immune-related adverse events missed in young SPF mice."},
 {p:3,title:'Primary milestones',draw:scW10,text:"From anaphylaxis, Bruton’s XLA and Ishizaka’s IgE to Foxp3⁺ Tregs and CTLA-4/PD-1 checkpoint blockade, clinical misfires revealed the master switches of human immunity."}];
const CHIPS={gel:{list:GEL.map(v=>v.k),get:()=>gelSel,set:k=>gelSel=k}};
