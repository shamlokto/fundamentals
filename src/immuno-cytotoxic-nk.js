/*META
{"title":"Cytotoxic Immunity","eyebrow":"Immunology · an animated primer","h1":"How CD8 T cells and natural killer cells find and eliminate infected or malignant cells","parts":["Priming & synapse","NK sensing & viral chess","Killer families & species"],"foot":"Research-grade primer (Pass 2: primary literature, structural immunology and species comparisons). Diagrams are schematic.","description":"cDC1 cross-presentation and CD4 licensing, the cytotoxic synapse with perforin, granzyme B and human granulysin, FasL serial killing, NK missing-self and induced-self balance, viral MHC-I evasion vs CMV decoys, killer lymphocyte families, CAR-T, and convergent human KIR vs mouse Ly49."}
META*/
const KIL=[
 {k:'CD8 CTL',rows:[['Target','8–10-mer intracellular peptide in polymorphic self MHC class I groove'],['Master TFs','T-bet and Eomesodermin (Eomes); stem-like renewal relies on TCF1'],['Weapons','perforin + granzymes A/B, granulysin (humans only), FasL, IFN-γ and TNF'],['Memory','lifelong clonal TCM, TEM and epithelial CD69⁺CD103⁺ TRM pools']]},
 {k:'NK cell',rows:[['Target','missing self MHC-I + induced stress ligands (MICA/B → NKG2D) or IgG-coated cells (CD16 ADCC)'],['Receptors','germline inhibitory KIR (human) / Ly49 (mouse) + NKG2A balanced against NKG2D, NKp46 and CD16'],['Weapons','pre-loaded perforin & granzyme granules; rapid IFN-γ without prior priming'],['Memory','adaptive NKG2C⁺ NK expansion during human cytomegalovirus infection (paralleling Ly49H⁺ NK memory in mouse MCMV)']]},
 {k:'ILC1',rows:[['Target','tissue cytokine alarm (IL-12, IL-15, IL-18) rather than peptide–MHC'],['Master TFs','T-bet⁺ Eomes⁻ (distinguishing resident ILC1s from circulating Eomes⁺ NK cells)'],['Weapons','rapid local IFN-γ and TNF; low or absent perforin in most tissues'],['Role','early viral and intracellular bacterial containment in liver and mucosa']]},
 {k:'γδ & MAIT',rows:[['Target','non-classical cues: human Vγ9Vδ2 senses phosphoantigens via BTN3A1/2A1; MAIT reads riboflavin metabolites on MR1'],['Kinetics','innate-like pre-armed effectors bridging hours to days before αβ CTL expansion'],['Weapons','perforin, granzyme B, granulysin, IFN-γ and IL-17 tissue-repair signals'],['Species','Vγ9Vδ2 is abundant in human blood yet absent in mice; MAIT cells are ~10–50× rarer in lab mice']]},
 {k:'CAR-T cell',rows:[['Target','native cell-surface tumour/lineage antigen (CD19, BCMA) via synthetic scFv — completely MHC-independent'],['Design','extracellular scFv + hinge/TM + CD28 or 4-1BB costimulatory domain + CD3ζ ITAM signalling tail'],['Strengths','rescues patients even when tumours delete MHC-I or B2M; living drug persisting for years'],['Limits','cytokine-release syndrome (IL-6), neurotoxicity (ICANS), antigen loss and solid-tumour exhaustion']]}];
let kilSel=0;

function scK1(n){return introPlate(n,{q:'Viruses and tumours hide inside our own cells, beyond the reach of serum antibodies. How does immunity spot and kill compromised host cells cleanly?',
  belief:'Vertebrates pair two complementary killer systems: CD8⁺ cytotoxic T lymphocytes (CTLs) inspect intracellular peptides displayed on MHC class I, while natural killer (NK) cells execute any cell that deletes MHC class I to hide from CTLs.',
  items:['cDC1 cross-presentation & CD4 help','Cytotoxic synapse, perforin & granzyme','Human granulysin & FasL serial killing','NK missing-self vs induced-self balance','Viral MHC-I evasion & CMV decoys','Killer families, CAR-T & KIR vs Ly49'],
  art:(cx,cy)=>`<circle cx="${cx-42}" cy="${cy}" r="34" fill="${CAT[0]}" stroke="${INK}" stroke-width="1.5"/>`
    +Tc(cx-42,cy+4,'CTL','#3A2E22',12,'mono mid','600')
    +`<circle cx="${cx+48}" cy="${cy}" r="36" fill="${PAL.rose}" fill-opacity=".55" stroke="${INK}" stroke-width="1.4" stroke-dasharray="4 3"/>`
    +T(cx+48,cy+4,'target','note mid f12')
    +[-10,0,10].map(dy=>`<circle cx="${cx+2}" cy="${cy+dy}" r="3.2" fill="${BLUE}"/>`).join('')
    +T(cx,cy+54,'focused lytic synapse','note mid f12'),artH:136});}

function scK2(n){
  let s='';
  if(n){
    const N={ap:{x:180,y:40,w:264,t:'1. Dead infected cell bound|by cDC1 CLEC9A (DNGR-1)',f:CAT[5]},
      dc:{x:180,y:122,w:264,t:'2. XCR1⁺ Batf3 cDC1 exports|antigen → proteasome → MHC-I',f:CAT[2]},
      th:{x:180,y:204,w:264,t:'3. CD4⁺ Th licences cDC1|(CD40L → CD40 → CD70 + IL-12)',f:CAT[1]},
      cd:{x:180,y:286,w:264,t:'4. Naive CD8⁺ T primed for|CTL killing & durable memory',f:CAT[0]}};
    s+=G('a-fade',.1,flow(N,[['ap','dc','',{}],['dc','th','MHC-II',{}],['th','cd','CD70→CD27',{blue:1}]]));
  }else{
    const N={ap:{x:114,y:62,w:184,t:'1. Dying infected cell|(F-actin → CLEC9A)',f:CAT[5]},
      dc:{x:324,y:62,w:196,t:'2. XCR1⁺ Batf3 cDC1|cross-presents MHC-I',f:CAT[2]},
      th:{x:324,y:168,w:196,t:'3. CD4⁺ Th licences DC|via CD40L → CD40',f:CAT[1]},
      cd:{x:536,y:62,w:176,t:'4. CD8⁺ CTL +|long-lived memory',f:CAT[0]}};
    s+=G('a-fade',.1,flow(N,[['ap','dc','uptake',{}],['th','dc','CD40L',{blue:1,side:-1}],['dc','cd','CD70',{blue:1,side:-1}]]));
    s+=G('a-fade',.6,T(536,144,'without CD4 licensing:','note mid f11')+Tc(536,162,'“helpless” CD8 memory fails ✕',RED,11,'lab mid'));
  }
  return {vb:n?slim(326):wide(204),s};
}

function scK3(n){
  const x0=n?16:28, W=n?328:584;
  let s=G('a-fade',.05,T(x0,22,n?'Cytotoxic synapse: MTOC & perforin':'The cytotoxic synapse: sealed gasket, MTOC polarisation & apoptosis','cname start '+(n?'f12':'f14')));
  const lx=n?92:178, rx=n?266:438, cy=122, r1=n?68:84, r2=n?68:84;
  // Left cell: CD8 CTL with MTOC + lytic granules polarized to cleft
  s+=G('a-fade',.2,`<circle cx="${lx}" cy="${cy}" r="${r1}" fill="${CAT[0]}" fill-opacity=".42" stroke="${INK}" stroke-width="1.6"/>`
    +T(lx,cy+r1+18,n?'CD8⁺ CTL (PI-9⁺)':'CD8⁺ CTL (spared by serpin PI-9)','lab mid f11')
    +`<circle cx="${lx+20}" cy="${cy}" r="6" fill="${BLUE}"/>`
    +[-16,-6,6,16].map(dy=>ln(lx+20,cy,lx+r1-18,cy+dy,'#6A5B47',0.9)).join('')
    +T(lx-14,cy-32,'MTOC','mono mid f10')
    +[-16,0,16].map(dy=>`<circle cx="${lx+r1-15}" cy="${cy+dy}" r="6" fill="${CAT[2]}" stroke="${INK}"/>`).join(''));
  // Adhesive LFA-1 - ICAM-1 gasket rings at top and bottom of synaptic cleft
  const mx=(lx+r1+rx-r2)/2;
  s+=G('a-fade',.4,box(mx-7,cy-42,14,14,CAT[1],3)+box(mx-7,cy+28,14,14,CAT[1],3)
    +T(mx,cy-48,'LFA-1 gasket','note mid f10 halo')
    +T(mx,cy-14,'perforin','mono mid f10 halo')
    +arw(lx+r1-4,cy,rx-r2+4,cy,{w:1.8,blue:1}));
  // Right cell: Infected target with Perforin pore + Granzyme B -> Caspase-3 + Granulysin
  s+=G('a-fade',.6,`<circle cx="${rx}" cy="${cy}" r="${r2}" fill="${PAL.rose}" fill-opacity=".35" stroke="${INK}" stroke-width="1.5" stroke-dasharray="5 3"/>`
    +T(rx,cy+r2+18,n?'target → apoptosis':'infected target → clean apoptosis','lab mid f11')
    +`<rect x="${rx-r2-4}" y="${cy-12}" width="10" height="24" rx="2" fill="${CAT[2]}" stroke="${INK}"/>`
    +tbox(rx+8,cy-18,n?94:118,'Granzyme B',{fill:CAT[2],fs:10})
    +arw(rx+8,cy-2,rx+8,cy+16,{w:1.4,red:1})
    +tbox(rx+8,cy+30,n?94:118,'Caspase-3',{fill:PAL.rose,fs:10}));
  // FasL -> Fas below
  s+=G('a-fade',.85,`<path d="M${lx+r1-10} ${cy+48} H${rx-r2+10}" stroke="${RED}" stroke-width="2" marker-end="url(#ahr)"/>`
    +T(mx,cy+66,'FasL → Fas (CD95) + human granulysin','note mid f11 halo'));
  return {vb:n?slim(cy+r1+32):wide(cy+r1+34),s};
}

function scK4(n){
  const c=cards(n,[['Perforin & granzyme B','Perforin polymerises MACPF transmembrane/endosomal pores at neutral extracellular pH; granzyme B cleaves procaspase-3 and BID (mitochondrial cytochrome c release) so viruses die inside intact apoptotic bodies.'],
   ['Granulysin (humans only)','Human CTL and NK granules also pack granulysin, a saposin-like pore protein that disrupts cholesterol-poor bacterial and parasite membranes (killing M. tuberculosis and Listeria) — completely absent in mice!'],
   ['FasL–Fas death pathway','Surface FasL (CD178) trimerises target Fas (CD95), recruiting FADD and caspase-8; vital for lymphocyte homeostasis (mutated in human ALPS) and backup target killing.'],
   ['Why killers survive','Acidic granule pH + serglycin keep perforin inactive until exocytosis; surface cathepsin B, dense lipid order and cytosolic serpin PI-9 (SerpinB9) protect the CTL from its own enzymes.']],{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scK5(n){
  const x0=n?16:28, W=n?328:584;
  let s=G('a-fade',.05,T(x0,22,n?'NK balance: missing-self & induced-self':'NK balance: missing-self (Kärre 1986) & induced-self','cname start '+(n?'f12':'f14')));
  const rows=[
    ['1. Healthy','MHC-I → KIR ITIM',false,'spared ✓',CAT[1],true,false],
    ['2. Missing-self','MHC-I lost',true,'lysed ✓',PAL.rose,false,false],
    ['3. Induced-self','NKG2D / CD16 wins',true,'lysed ✓',PAL.rose,true,true]];
  let y=38;
  rows.forEach((r,i)=>{
    const kill=r[2], hasMHC=r[5], strongAct=r[6];
    let g=box(x0,y,W,64,CAT[7],5);
    const nx=x0+(n?38:64), tx=x0+(n?132:208), cy=y+33;
    g+=`<circle cx="${nx}" cy="${cy}" r="20" fill="${CAT[0]}" stroke="${INK}" stroke-width="1.4"/>`+Tc(nx,cy+4,'NK','#3A2E22',10,'mono mid','600');
    g+=`<circle cx="${tx}" cy="${cy}" r="20" fill="${r[4]}" stroke="${INK}" stroke-width="1.4" ${kill?'stroke-dasharray="3 2"':''}/>`+T(tx,cy+4,'cell','note mid f11');
    // Inhibitory receptor bar (top)
    if(hasMHC){
      g+=inh(tx-20,cy-8,nx+21,cy-8,{})+T((nx+tx)/2,cy-14,'MHC-I ⊣ KIR','note mid f10');
    }else{
      g+=Tc((nx+tx)/2,cy-10,'no MHC-I ✕',RED,10,'mono mid','600');
    }
    // Activating receptor arrow (bottom)
    g+=arw(tx-20,cy+10,nx+22,cy+10,{w:strongAct?2.2:1.2,blue:1})+T((nx+tx)/2,cy+24,strongAct?'NKG2D / CD16++':'basal ligands','note mid f10');
    if(n){
      g+=T(x0+164,y+24,r[0],'lab start f11')+Tc(x0+164,y+46,kill?'NK degranulates → lysed':'ITIM wins → spared ✓',kill?BLUE:GREEN,11,'lab start','600');
    }else{
      g+=T(x0+254,y+25,r[0]+': '+r[1],'lab start f12')+Tc(x0+254,y+47,kill?'net activation → perforin lysis':r[3],kill?BLUE:GREEN,12,'lab start','600');
    }
    s+=G('a-fade',(.2+i*.25).toFixed(2),g);
    y+=74;
  });
  return {vb:n?slim(y+4):wide(y+6),s};
}

function scK6(n){
  const W=n?324:286, H=172, P=n?[[18,22],[18,210]]:[[22,24],[332,24]];
  let s='';
  // Panel 1: Viral MHC-I stripping blinds CD8 CTLs
  {const [x,y]=P[0], cx=x+W/2;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'1. Viruses strip MHC-I to blind CTLs','lab start f13');
    const N={v:{x:cx-70,y:y+76,w:112,t:'HSV ICP47 /|CMV US2, US11',f:CAT[3]},m:{x:cx+72,y:y+76,w:114,t:'TAP blocked;|MHC-I degraded',f:PAL.rose}};
    g+=flow(N,[['v','m','blocks',{red:1}]]);
    g+=T(cx,y+128,'CD8⁺ CTL is blind — but triggers','note mid f11')
      +Tc(cx,y+148,'NK missing-self execution!',BLUE,12,'lab mid','600');
    s+=G('a-fade',.15,g);
  }
  // Panel 2: CMV decoy MHC-I vs host activating Ly49H / NKG2C counter-move
  {const [x,y]=P[1], cx=x+W/2;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'2. CMV decoys & NK counter-evolution','lab start f13');
    const N={d:{x:cx-82,y:y+76,w:108,t:'CMV decoy|(UL18 / m157)',f:CAT[2]},k:{x:cx+82,y:y+76,w:112,t:'activating|Ly49H / NKG2C',f:CAT[1]}};
    g+=flow(N,[['d','k','unmasked',{blue:1,side:-1,off:15}]]);
    g+=T(cx,y+128,'viral fake self tries to engage ITIMs;','note mid f11')
      +Tc(cx,y+148,'host evolves activating decoy sensors ✓',GREEN,11,'lab mid','600');
    s+=G('a-fade',.5,g);
  }
  return {vb:n?slim(394):wide(208),s};
}

function scK7(n){const c=KIL[kilSel];return explorer(n,{h:c.k,sub:'cytotoxic lymphocyte lineage',rows:c.rows,note:'All five classes share the core perforin–granzyme / IFN-γ effector module while differing completely in target recognition.'},{y:32});}

function scK8(n){
  const c=cards(n,[['NK education (“licensing”)','NK cells that never bind self MHC-I during development stay hyporesponsive rather than auto-aggressive — an ITIM-calibrated rheostat preventing self-attack.'],
   ['Adaptive CMV NK memory','Human CMV expands long-lived FcRγ⁻ NKG2C⁺ NK cells (paralleling mouse Ly49H⁺ NK memory after MCMV; Sun & Lanier, Nature 2009) with epigenetic IFN-γ poising.'],
   ['TOX⁺ CD8 exhaustion','Chronic viral or tumour TCR stimulation without antigen clearance induces TOX, PD-1, TIM-3 and LAG-3; anti-PD-1 acts on stem-like TCF1⁺ Tpex cells, not terminal effectors.'],
   ['CAR-T & BiTE engagers','CD19/BCMA CAR-T cells and CD3 bispecific T-cell engagers (blinatumomab) bypass MHC restriction, curing refractory B-cell malignancies despite tumour HLA loss.']],{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scK9(n){
  const rows=[['MHC-I NK sensors','C-type lectin Ly49 cluster (Chr 6)','Ig-superfamily KIR cluster (Chr 19)'],
   ['Lytic granulysin','absent (no Gnly gene in mice)','GNLY kills intracellular M. tb & bacteria'],
   ['NKG2D stress ligands','Rae-1, H60, MULT1 (no MICA/B)','polymorphic MICA, MICB and ULBP1–6'],
   ['Blood NK subsets','CD27 / CD11b stages (no CD56)','CD56ᵇʳⁱᵍʰᵗ cytokine vs CD56ᵈⁱᵐCD16⁺ killer']];
  const t=wtable(n,['Feature','Mouse','Human'],rows,n?[[10,13],[108,16],[232,16]]:[[24,22],[210,30],[435,28]],{y0:30,R:n?352:620});
  const p=para(n?16:24,t.y+14,'Human KIRs and mouse Ly49 receptors are unrelated protein folds wired to identical ITIM/DAP12 circuits — one of biology’s cleanest examples of convergent evolution. Because mice lack granulysin, mouse TB models underestimate human CTL bacteriolysis.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

function scK10(n){
  const t=wtable(n,['Year','Who','Milestone'],[['1974','Zinkernagel & Doherty','MHC class I restriction of virus-specific CTL killing'],['1975','Kiessling; Herberman','discovery of natural killer cells lysing tumours without priming'],['1985–86','Podack; Tschopp; Henkart','purification and pore-forming mechanism of perforin'],['1986','Klas Kärre','missing-self hypothesis explains NK rejection of MHC-loss cells'],['1992–95','Yokoyama; Moretta; Lanier','mouse Ly49 and human KIR inhibitory MHC-I receptors'],['1998','Krensky, Modlin et al.','human granulysin kills intracellular Mycobacterium tuberculosis'],['1989–2017','Eshhar; June; Sadelain','chimeric antigen receptor (CAR-T) design to FDA licensure']],n?[[10,10],[90,13],[190,20]]:[[24,11],[115,24],[315,38]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

const S=[
 {p:1,title:'Two complementary killers',draw:scK1,text:"Intracellular pathogens and tumours hide behind host membranes. CD8 T cells eliminate cells displaying foreign peptides on MHC class I, while NK cells eliminate cells that strip MHC class I to escape."},
 {p:1,title:'cDC1 cross-presentation & CD4 licensing',draw:scK2,text:"Batf3-dependent XCR1⁺ CLEC9A⁺ cDC1s engulf dead infected cells, export antigen to cytosolic proteasomes/TAP for MHC-I cross-presentation, and require CD4⁺ CD40L→CD40 licensing to upregulate CD70/IL-12 for durable CD8 memory rather than helpless contraction."},
 {p:1,title:'The cytotoxic immunological synapse',draw:scK3,text:"TCR engagement reorients the MTOC within minutes inside a tight LFA-1–ICAM-1 gasket so bystanders stay safe. Ca²⁺-activated perforin delivers granzyme B to cleave BID and procaspase-3 for clean apoptosis while human granulysin attacks intracellular bacteria, followed by detachment for serial killing."},
 {p:1,title:'Perforin, granulysin and FasL',draw:scK4,text:"Perforin and granzyme B drive rapid serial killing alongside FasL–Fas death signalling, while human granules add granulysin to rupture intracellular bacteria."},
 {p:2,title:'NK missing-self & induced-self balance',draw:scK5,text:"Lacking RAG receptors, each NK cell sums inhibitory ITIM phosphatases (human KIR and CD94/NKG2A sensing self HLA-A/B/C and HLA-E) against activating stress sensors (NKG2D binding MICA/B) and IgG FcγRIIIA (CD16 ADCC)."},
 {p:2,title:'Viral MHC-I stripping & CMV decoys',draw:scK6,text:"Herpesviruses block TAP (HSV ICP47) or degrade MHC-I (CMV US2/US11) to blind CD8 CTLs, exposing themselves to NK missing-self attack; CMV counters with fake MHC-I decoys (UL18, m157), driving hosts to evolve paired activating NK receptors (Ly49H, NKG2C)."},
 {p:3,title:'Cytotoxic lymphocyte classes',chips:'kil',draw:scK7,text:"Compare conventional CD8 CTLs, NK cells, tissue-resident ILC1s, donor-unrestricted γδ/MAIT T cells and synthetic MHC-independent CAR-T cells."},
 {p:3,title:'NK education, exhaustion & CAR-T',draw:scK8,text:"Self-MHC calibrates NK responsiveness during development, CMV expands adaptive NKG2C⁺ NK pools, and CAR-T therapy bypasses tumour HLA loss altogether."},
 {p:3,title:'Mouse vs human caveats',draw:scK9,text:"Humans and mice evolved completely different protein families (Ig-like KIR vs lectin Ly49) for NK MHC-I sensing, and standard mice lack human antibacterial granulysin and CD56."},
 {p:3,title:'Primary milestones',draw:scK10,text:"From MHC restriction, NK discovery and Kärre’s missing-self insight to convergent KIR/Ly49 receptors and living CAR-T drugs, cytotoxic biology powers modern viral and cancer therapy."}];
const CHIPS={kil:{list:KIL.map(v=>v.k),get:()=>kilSel,set:k=>kilSel=k}};
