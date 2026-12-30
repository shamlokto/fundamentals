/*META
{"title":"Gut Immunity","eyebrow":"Immunology · an animated primer","h1":"How the gut tolerates food and commensals, and still fights invasion","parts":["The barrier","Tolerance and circuits","When it fails"],"foot":"Research-grade primer (Pass 2: primary literature and current debates). Diagrams are schematic; single-species and Thetis-cell mechanisms were defined first in mice and are being mapped in humans.","description":"Small intestine vs colon mucus and crypt anatomy, tuft cells and GAPs, CD103+ DC and RORγt+ Thetis-cell oral tolerance circuits, microbial bile-acid and SCFA signalling, enteric neuro-immune ILC networks, coeliac HLA-DQ2/TG2/IL-15 breakdown, and IBD genetics."}
META*/
const CELL=[
 {k:'Goblet cell',rows:[['Makes','MUC2 mucin polymers; forms goblet cell-associated antigen passages (GAPs)'],['Role','builds the mucus shield and delivers soluble food/commensal antigens to lamina propria APCs (McDole et al., Nature 2012)'],['Control','GAPs open via acetylcholine and close via MyD88 during invasive infection']]},
 {k:'Paneth cell',rows:[['Makes','α-defensins (HD5/6 in humans; cryptdins in mice), lysozyme, RegIIIγ and WNT/EGF stem-cell signals'],['Role','keeps small-intestinal crypts sterile and nurses Lgr5⁺ intestinal stem cells'],['Disease','Crohn’s risk alleles in ATG16L1 and NOD2 disrupt Paneth autophagy and granule release']]},
 {k:'M cell',rows:[['Markers','RANKL-induced; expresses GP2, lacks microvilli and thick mucus'],['Role','transcytoses particulate microbes and SIgA complexes into Peyer’s patches and ILFs'],['Location','follicle-associated epithelium (mostly ileum)']]},
 {k:'Tuft cell',rows:[['Sensors','chemosensory receptors (Sucnr1 for succinate, bitter receptors) coupled to TRPM5'],['Role','releases IL-25 and cysteinyl leukotrienes to activate ILC2s (IL-13), driving goblet/tuft hyperplasia (“weep and sweep”)'],['Targets','luminal helminths and Tritrichomonas protists (von Moltke; Howitt; Gerbe, 2016)']]},
 {k:'Enterocyte',rows:[['Makes','tight junctions, pIgR for SIgA export, antimicrobial peptides and FUT2 surface fucose'],['Role','absorbs nutrients, senses microbes via polarised TLRs/NLRs and releases alarmins (IL-15, IL-18, IL-33, TSLP)'],['Location','absorptive villi and colonic surface']]},
 {k:'IEL',rows:[['Identity','intraepithelial lymphocyte: tissue-resident CD8αα⁺ TCRαβ and TCRγδ T cells wedged between enterocytes'],['Role','rapid cytolysis of stressed enterocytes, KGF-driven epithelial repair and barrier patrol'],['Control','poised with granzyme and NKG2D; sustained—and pathologically licensed—by epithelial IL-15']]}];
let cellSel=0;

function scU1(n){return introPlate(n,{q:'The gut epithelium is a single cell thick facing trillions of bacteria and kilogrammes of foreign food protein. How does it keep peace?',
  belief:'Physical mucus stratification, chemosensory tuft cells and active tolerogenic instruction by CD103⁺ dendritic cells and RORγt⁺ Thetis cells maintain calm. Microbial metabolites and enteric neurons continuously tune this balance.',
  items:['Goblet GAPs, Paneth and tuft cells','Small intestine vs colon architecture','Drawn oral-tolerance pTreg circuit','Microbial bile acids, SCFAs and SFB','Coeliac TG2 / HLA-DQ2 / IL-15 attack','IBD genetics, species & biologics'],
  art:(cx,cy)=>box(cx-90,cy-40,180,22,CAT[7],2)+box(cx-90,cy-18,180,18,CAT[2],2)+[0,1,2,3,4,5].map(i=>box(cx-90+i*30,cy,28,32,CAT[0],4)).join('')+T(cx,cy-25,'outer mucus','note mid f12')+T(cx,cy-5,'inner MUC2','note mid f12')+T(cx,cy+50,'colonic barrier','note mid f12'),artH:140});}

function scU2(n){const c=CELL[cellSel];return explorer(n,{h:c.k,sub:'specialist cell of the gut lining',rows:c.rows,note:'The gut lining actively samples and computes: goblet cells open GAPs, Paneth cells guard stem cells, and tuft cells taste succinate.'},{y:32});}

function scUd(n){
  const W=n?324:286, H=212, P=n?[[18,20],[18,248]]:[[22,20],[332,20]];
  const bac=(x,y,a,c)=>rod(x,y,11,4.4,a,c);
  let s='';
  // Left panel: Small intestine (tall villus, Paneth crypt secreting alpha-defensins/RegIIIg, single loose mucus, Peyer's patch + M cell)
  {const [x,y]=P[0];
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'Small intestine (10³–10⁴/mL)','lab start f13');
    // Loose single mucus wash
    g+=`<rect x="${x+8}" y="${y+32}" width="${W-16}" height="106" rx="4" fill="${CAT[2]}" opacity=".32"/>`;
    g+=T(x+14,y+46,'single loose mucus + RegIIIγ','note start f11 halo');
    // Tall villus + Paneth crypt + Peyer's patch dome on right
    const vx=x+74, cx2=x+138, px=x+226;
    g+=`<path d="M${x+14} ${y+142} H${vx-22} V${y+66} Q${vx} ${y+48} ${vx+22} ${y+66} V${y+142} H${cx2-18} V${y+174} Q${cx2} ${y+188} ${cx2+18} ${y+174} V${y+142} H${px-34} Q${px} ${y+114} ${px+34} ${y+142} H${x+W-14}" fill="${CAT[0]}" fill-opacity=".45" stroke="${INK}" stroke-width="1.5"/>`;
    // Paneth granules at crypt floor
    g+=`<circle cx="${cx2-7}" cy="${y+176}" r="4.5" fill="${CAT[3]}" stroke="${INK}"/>`
      +`<circle cx="${cx2+7}" cy="${y+176}" r="4.5" fill="${CAT[3]}" stroke="${INK}"/>`
      +arw(cx2,y+168,cx2,y+134,{w:1.3,blue:1});
    // Peyer's patch follicle beneath M-cell dome
    g+=`<ellipse cx="${px}" cy="${y+166}" rx="34" ry="18" fill="${CAT[1]}" fill-opacity=".6" stroke="${INK}"/>`
      +Tc(px,y+170,'PP','#3A2E22',10,'mono mid','600')
      +box(px-14,y+122,28,10,CAT[3],2)+T(px,y+116,'M cell','note mid f10 halo');
    g+=T(vx,y+108,'tall','note mid f11')+T(vx,y+122,'villus','note mid f11')
      +T(cx2,y+202,'Paneth crypt (α-defensins)','note mid f11');
    g+=bac(x+156,y+58,20,CAT[6])+bac(x+238,y+66,-25,CAT[6]);
    s+=G('a-fade',.15,g);
  }
  // Right panel: Colon (flat surface, two-layer MUC2 mucus: sterile inner + microbiota-rich outer, LP IgA)
  {const [x,y]=P[1];
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'Colon (~10¹¹ bacteria/g)','lab start f13');
    // Outer microbiota-rich loose MUC2 layer
    g+=`<rect x="${x+8}" y="${y+32}" width="${W-16}" height="52" rx="3" fill="${CAT[2]}" opacity=".38"/>`;
    for(let i=0;i<16;i++)g+=bac(x+22+(i*37)%(W-44),y+40+(i*13)%36,i*47,i%2?CAT[3]:CAT[6]);
    g+=T(x+14,y+78,'outer MUC2: dense microbiota','note start f11 halo');
    // Sterile inner dense MUC2 layer
    g+=`<rect x="${x+8}" y="${y+86}" width="${W-16}" height="34" fill="${CAT[2]}"/>`;
    g+=T(x+W/2,y+107,'inner MUC2: dense & sterile','lab mid f11 halo');
    // Flat colonic surface with deep goblet-rich crypts (no villi, no Paneth)
    const c1=x+88, c2=x+202;
    g+=`<path d="M${x+14} ${y+124} H${c1-16} V${y+170} Q${c1} ${y+182} ${c1+16} ${y+170} V${y+124} H${c2-16} V${y+170} Q${c2} ${y+182} ${c2+16} ${y+170} V${y+124} H${x+W-14}" fill="${CAT[0]}" fill-opacity=".45" stroke="${INK}" stroke-width="1.5"/>`;
    g+=T(x+W/2,y+142,'flat surface (no villi)','note mid f11 halo')
      +T(x+W/2,y+202,'goblet crypts + LP IgA plasma cells','note mid f11');
    s+=G('a-fade',.5,g);
  }
  return {vb:n?slim(472):wide(244),s};
}

function scU3(n){
  const t=wtable(n,['Site','Key cells','Default role'],[['Peyer’s patches & ILFs','GP2⁺ M cells, SED DCs, CCR6⁺ B, Tfh','sample particulates and switch IgA'],['Proximal vs distal MLNs','RORγt⁺ Thetis APCs, CD103⁺ DCs','proximal MLNs → tolerance; distal → inflammation'],['Lamina propria','IgA blasts, CX3CR1ʰⁱ Mφ, pTreg, ILC3','IL-10-buffered scavenging & IL-22 repair'],['Epithelial layer','CD8αα / γδ IELs, tuft, goblet, Paneth','first-line cytolysis, mucus & antimicrobials']],n?[[12,14],[118,16],[236,16]]:[[24,22],[210,30],[440,28]],{y0:30,R:n?352:620});
  const p=para(n?16:24,t.y+14,'Lymph-node compartmentalisation (Esterházy et al., Nature 2019): duodenal drainage preferentially induces oral tolerance, whereas colonic/ileal nodes favour effector defence.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

function scU4a(n){
  const x0=n?16:28, W=n?328:584;
  let s='';
  // Epithelial band at top with Goblet GAP and M cell
  s+=G('a-fade',.1,T(x0,22,'gut lumen: dietary protein & commensal antigens','note start f12'));
  const nC=n?6:10, cw=W/nC, ey=32;
  let ep='';
  for(let i=0;i<nC;i++){
    const isGap=i===1, isM=i===(n?4:6);
    ep+=box(FX(x0+i*cw),ey,FX(cw-3),30,isGap?CAT[2]:isM?CAT[3]:CAT[5],3);
    if(isGap)ep+=Tc(FX(x0+(i+0.5)*cw),ey+19,'GAP','#3A2E22',10,'mono mid','600');
    if(isM)ep+=Tc(FX(x0+(i+0.5)*cw),ey+19,'M','#3A2E22',10,'mono mid','600');
  }
  const gx=x0+1.5*cw, mx=x0+(n?4.5:6.5)*cw;
  s+=G('a-fade',.25,ep+arw(gx,ey+32,gx,84,{w:1.5,blue:1})+arw(mx,ey+32,mx,84,{w:1.5,blue:1}));
  // Lamina propria APCs -> Mesenteric LN Foxp3+ RORgt+ pTreg
  if(n){
    const N={dc:{x:180,y:112,w:264,t:'LP: CD103⁺ DC + Thetis APC|(retinoic acid + αvβ8 TGF-β)',f:CAT[0]},
      ln:{x:180,y:198,w:264,t:'mesenteric LN primes|Foxp3⁺ RORγt⁺ pTreg',f:CAT[1]},
      br:{x:180,y:276,w:264,t:'gut homing (α4β7/CCR9)|& IL-10 tolerance brake',f:CAT[2]}};
    s+=G('a-fade',.5,flow(N,[['dc','ln','CCR7 lymph',{blue:1}],['ln','br','',{}]]));
  }else{
    const N={dc:{x:172,y:118,w:248,t:'LP: CD103⁺ DC & Thetis APC|make RA + αvβ8 TGF-β',f:CAT[0]},
      ln:{x:476,y:118,w:240,t:'mesenteric LN induces|Foxp3⁺ RORγt⁺ pTreg',f:CAT[1]},
      br:{x:324,y:206,w:310,t:'pTreg returns to LP (IL-10 / CTLA-4):|quells food allergy & colitis',f:CAT[2]}};
    s+=G('a-fade',.5,flow(N,[['dc','ln','CCR7',{blue:1,side:-1}],['ln','br','α4β7',{blue:1}]]));
  }
  return {vb:n?slim(316):wide(244),s};
}

function scU4(n){
  const c=cards(n,[['RORγt⁺ Thetis cells (2022)','Three 2022 Nature papers (Akagbosu/Brown; Kedmi/Littman; Lyu/Sonnenberg) showed RORγt⁺ MHC-II⁺ APCs (Thetis / Janus cells) using integrin αvβ8 are indispensable for microbiota- and food-specific pTregs alongside CD103⁺ DCs.'],
   ['The weaning window','Thetis cells surge around weaning in early life, opening a developmental window that locks in lifelong tolerance to colonising bacteria and solid food.'],
   ['LEAP trial proof (2015)','Introducing dietary peanut early (4–11 months) in high-risk infants reduced peanut allergy by ~80%, whereas skin barrier eczema exposure (TSLP/IL-33) sensitises Th2 IgE.'],
   ['Viral breaks in tolerance','Enteric viral infections (such as reovirus or norovirus) induce type I IFN and IL-12 in draining MLNs, flipping dietary antigen presentation from pTreg to inflammatory Th1.']],{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scU5(n){
  const rows=[['SFB (mouse ileum)','adheres to enterocytes → SAA1/2','induces homeostatic IL-17A / IL-22 Th17 (Ivanov 2009)'],
   ['Clostridia butyrate','HDAC inhibition + GPR43 / GPR109A','expands colonic Foxp3⁺ pTregs (Atarashi; Arpaia)'],
   ['Secondary bile acids','isoalloLCA boosts Foxp3; 3-oxoLCA ⊣ RORγt','tunes Treg vs Th17 balance (Hang 2019; Campbell 2020)'],
   ['Tryptophan indoles','aryl hydrocarbon receptor (AhR) ligands','drives ILC3 IL-22, RegIIIγ & FUT2 fucosylation']];
  const t=wtable(n,['Cue','Mechanism','Outcome'],rows,n?[[10,13],[108,16],[234,16]]:[[24,20],[195,34],[445,28]],{y0:30,R:n?352:620});
  const p=para(n?16:24,t.y+14,'Germ-free mice lack gut Th17 cells and colonic RORγt⁺ pTregs: bacterial metabolites act directly as host histone-deacetylase inhibitors and nuclear-receptor ligands.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

function scUn(n){
  const c=cards(n,[['Tuft–ILC2 “weep and sweep”','Helminth and protist succinate activate tuft cells → IL-25 → ILC2 IL-13 → stem cells generate extra goblet and tuft cells to flush worms out.'],
   ['ILC3–IL-22 barrier repair','Myeloid IL-23 and IL-1β stimulate RORγt⁺ ILC3s to secrete IL-22, driving RegIIIγ, tight-junction repair and epithelial fucosylation.'],
   ['Enteric neuro-immune wiring','Enteric neurons release neuromedin U (NMU; boosting ILC2s), vasoactive intestinal peptide (VIP; syncing ILC3s to meals) and CGRP (restraining ILC2 excess).'],
   ['Macrophage IL-10R brake','Lamina propria CX3CR1ʰⁱ macrophages clear bacteria avidly without secreting TNF because tonic IL-10R–STAT3 signalling silences NF-κB.']],{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scU6a(n){
  const x0=n?16:28, W=n?328:584;
  let s=G('a-fade',.1,T(x0,22,n?'Coeliac: HLA-DQ2 CD4 & IEL CD8 attack':'Coeliac disease: dual CD4⁺ HLA-DQ2 and CD8⁺ IEL attack','cname start '+(n?'f13':'f15')));
  if(n){
    const N={g:{x:180,y:62,w:264,t:'1. gluten gliadin crosses|into lamina propria',f:CAT[5]},
      t:{x:180,y:134,w:264,t:'2. TG2 deamidates Gln → Glu⁻|(negative anchor charge)',f:CAT[2]},
      d:{x:180,y:208,w:264,t:'3. fits HLA-DQ2 / DQ8 →|CD4 Th1 makes IFN-γ + IL-21',f:CAT[0]},
      k:{x:180,y:284,w:264,t:'4. enterocyte IL-15 + MICA →|CD8 IEL NKG2D kills villi',f:PAL.rose}};
    s+=G('a-fade',.35,flow(N,[['g','t','',{}],['t','d','',{}],['d','k','licenses',{red:1}]]));
  }else{
    // Top epithelial bar showing enterocyte IL-15 + MICA -> CD8 IEL NKG2D killing
    const ey=42, nC=8, cw=W/nC;
    let ep='';
    for(let i=0;i<nC;i++){
      const dead=i>=5;
      ep+=box(FX(x0+i*cw),ey,FX(cw-4),34,dead?PAL.rose:CAT[5],3,dead?'stroke-dasharray="3 2"':'');
    }
    ep+=`<circle cx="${FX(x0+4.8*cw)}" cy="${ey+17}" r="14" fill="${CAT[3]}" stroke="${INK}" stroke-width="1.4"/>`
      +Tc(FX(x0+4.8*cw),ey+21,'IEL','#3A2E22',10,'mono mid','600')
      +arw(x0+5.1*cw,ey+17,x0+6.1*cw,ey+17,{w:1.8,red:1})
      +T(x0+6.6*cw,ey-6,'4. IL-15 → NKG2D kills enterocytes','note mid f11');
    s+=G('a-fade',.25,ep);
    const N={g:{x:116,y:134,w:176,t:'1. gluten gliadin|enters LP',f:CAT[5]},
      t:{x:320,y:134,w:184,t:'2. TG2 deamidates|Gln → negative Glu⁻',f:CAT[2]},
      d:{x:524,y:134,w:176,t:'3. binds HLA-DQ2/8|→ CD4⁺ IFN-γ',f:CAT[0]}};
    s+=G('a-fade',.5,flow(N,[['g','t','',{}],['t','d','',{}]])+arw(524,108,x0+4.8*cw,ey+34,{w:1.5,red:1}));
  }
  return {vb:n?slim(324):wide(184),s};
}

function scU6(n){
  const c=cards(n,[['HLA-DQ2/DQ8 necessity','Nearly 100% of coeliac patients carry HLA-DQ2 or DQ8, yet ~30–40% of Europeans carry them without disease — proving microbial or viral IL-15 triggers are also required.'],
   ['IBD genetics (>240 loci)','Crohn’s disease and ulcerative colitis variants cluster in bacterial sensing (NOD2), Paneth autophagy (ATG16L1), barrier mucins and IL-23 signalling (protective IL23R R381Q).'],
   ['Monogenic infant colitis','Loss-of-function mutations in FOXP3 (IPEX) or IL10 / IL10RA/B cause severe infantile enteropathy, proving active immune suppression is vital against normal flora.'],
   ['Precision gut biologics','Targeted drugs block TNF, IL-23p19 (risankizumab), gut-homing integrin α4β7 (vedolizumab, sparing brain surveillance), JAK kinases and fibrotic/inflammatory TL1A.']],{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scU6b(n){
  const t=wtable(n,['Feature','Mouse','Human'],[['Prototypic Th17 bug','segmented filamentous bacteria (SFB)','Bifidobacterium, adherent E. coli, fungi'],['Paneth α-defensins','20+ cryptdins cleaved by MMP7','only HD5 & HD6 cleaved by trypsin'],['RORγt⁺ Thetis APCs','defined by genetic fate-mapping (2022)','transcriptomic counterparts in infant gut'],['Colitis models','acute DSS / T-cell transfer / Il10⁻/⁻','polygenic relapsing Crohn’s & UC']],n?[[12,14],[118,16],[236,16]]:[[24,22],[220,28],[430,28]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

function scU7(n){
  const t=wtable(n,['Year','Who','Finding'],[['1911','Wells & Osborne','dietary protein feeding induces systemic oral tolerance'],['1993','Kühn et al.','IL-10 knockout mice develop microbiota-driven colitis'],['2009','Ivanov, Littman et al.','SFB colonisation induces lamina propria Th17 cells'],['2012','McDole et al.','goblet-cell GAPs deliver luminal antigen to gut APCs'],['2016','von Moltke; Howitt; Gerbe','tuft-cell IL-25 initiates the ILC2 helminth circuit'],['2019','Hang; Esterházy et al.','bile-acid Treg/Th17 ligands & regional MLN division'],['2022','Akagbosu; Kedmi; Lyu','RORγt⁺ Thetis APCs drive gut pTreg oral tolerance']],n?[[10,7],[64,15],[176,22]]:[[24,8],[100,26],[315,38]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

const S=[
 {p:1,title:'Keeping the peace',draw:scU1,text:"The gut balances nutrient absorption against trillions of microbes across a single-cell epithelium. Stratified mucus, chemosensory tuft cells, tolerogenic APCs and enteric neurons enforce calm unless invasion occurs."},
 {p:1,title:'Epithelial specialists',chips:'cell',draw:scU2,text:"The gut lining is a sensory and immunological organ. Pick a cell type to see how goblet GAPs, Paneth α-defensins, M-cell GP2, tuft cells and IELs guard the barrier."},
 {p:1,title:'Small intestine vs colon',draw:scUd,text:"Bacterial load climbs from 10³–10⁴/mL in the duodenum to ~10¹¹/g in the colon. Tall small-intestinal villi pair a single loose mucus layer with Paneth-cell crypt α-defensins/RegIIIγ and Peyer’s patches; the colon lacks villi and Paneth cells, shielding its flat surface behind a sterile inner MUC2 mucus layer beneath a colonised outer layer."},
 {p:1,title:'Compartmentalised lymphoid sites',draw:scU3,text:"Gut lymphoid organs divide labour: Peyer’s patches drive IgA, proximal mesenteric lymph nodes default to oral tolerance, and distal nodes stay poised for defence."},
 {p:2,title:'The oral-tolerance circuit',draw:scU4a,text:"Soluble food proteins cross goblet cell-associated antigen passages (GAPs) while M cells sample commensals. Lamina propria CD103⁺ DCs (producing retinoic acid) and RORγt⁺ Thetis APCs (activating TGF-β via αvβ8) migrate to mesenteric lymph nodes to induce Foxp3⁺ RORγt⁺ pTregs."},
 {p:2,title:'Thetis cells & weaning window',draw:scU4,text:"Three 2022 Nature studies established RORγt⁺ Thetis APCs as essential weaning-window pTreg inducers — matching clinical proof from the LEAP trial that early oral peanut exposure prevents allergy."},
 {p:2,title:'Microbial metabolites as signals',draw:scU5,text:"Commensals talk directly to host chromatin and nuclear receptors: butyrate inhibits HDACs, secondary bile acids tune Foxp3 versus RORγt, and tryptophan indoles drive AhR-dependent IL-22."},
 {p:2,title:'ILCs and neuro-immune circuits',draw:scUn,text:"Tuft–ILC2 circuits expel worms while ILC3–IL-22 repairs enterocytes; enteric neurons release NMU, VIP and CGRP to synchronise mucosal immunity with feeding and stress."},
 {p:3,title:'Breakdown in coeliac disease',draw:scU6a,text:"Coeliac villous atrophy combines adaptive and innate cytolysis: tissue transglutaminase 2 (TG2) deamidates gluten gliadin (Gln → Glu⁻) to fit positively charged HLA-DQ2/DQ8 pockets for CD4⁺ IFN-γ/IL-21 priming, while epithelial IL-15 licenses intraepithelial CD8⁺ IELs to kill stressed MICA⁺ enterocytes via NKG2D."},
 {p:3,title:'IBD genetics & precision biologics',draw:scU6,text:"Human IBD genetics (NOD2, ATG16L1, IL23R, FOXP3, IL10R) mapped the pathways now targeted by gut-selective anti-α4β7, selective anti-IL-23p19 and anti-TL1A therapies."},
 {p:3,title:'Mouse vs human caveats',draw:scU6b,text:"Core principles translate well, yet SFB dominance, Paneth cryptdin processing and acute chemical colitis differ significantly between inbred mice and human patients."},
 {p:3,title:'Primary milestones',draw:scU7,text:"From 1911 oral-tolerance experiments to GAPs, tuft cells, bile-acid nuclear ligands and RORγt⁺ Thetis cells, gut immunology links barrier anatomy directly to clinical therapy."}];
const CHIPS={cell:{list:CELL.map(v=>v.k),get:()=>cellSel,set:k=>cellSel=k}};
