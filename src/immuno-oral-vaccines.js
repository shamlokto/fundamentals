/*META
{"title":"Oral Vaccines","eyebrow":"Immunology · an animated primer","h1":"Mucosal vaccination by mouth, its biological barriers and modern fixes","parts":["Barriers","Licensed vaccines & EED","Next-gen & plants"],"foot":"Research-grade primer (Pass 2: primary literature, WHO prequalification data and clinical trials). Products and schedules evolve; check current guidance.","description":"Injected IPV vs oral OPV/nOPV2 transmission blocking, the anatomical GI gauntlet and oral tolerance, rotavirus/cholera/typhoid vaccines, environmental enteric dysfunction (EED), dmLT and prime-and-spike regimens, plant-made bioencapsulation, and mucosal correlates."}
META*/
const OV=[
 {k:'Polio (OPV & nOPV2)',rows:[['Type','live attenuated oral poliovirus vaccine (OPV) drops; novel OPV2 (nOPV2) is rationally stabilised against reversion'],['nOPV2 design','stabilised 5′ UTR domain V, high-fidelity RdRp polymerase and relocated cre element block neurovirulent cVDPV2 reversion (>1 billion doses; WHO prequalified Dec 2023)'],['Strengths','induces gut secretory IgA (SIgA) and stops faecal–oral poliovirus shedding, unlike injected IPV alone'],['Status','frontline WHO outbreak tool against circulating vaccine-derived poliovirus type 2']]},
 {k:'Rotavirus',rows:[['Type','live attenuated oral viruses (Rotarix, RotaTeq, Rotavac, Rotasiil) given in early infancy'],['Strengths','85–90% efficacy against severe diarrhoea in high-income countries; dramatic global hospitalisation drop'],['Limits','~45–55% efficacy in low-income settings (EED, maternal SIgA, FUT2 non-secretors); rare intussusception (~1–6 per 100,000)'],['Status','routine infant schedule in >120 countries']]},
 {k:'Cholera',rows:[['Type','killed whole-cell O1/O139 (Shanchol, Euvichol; Dukoral adds rCTB) plus live single-dose CVD 103-HgR (Vaxchora)'],['Strengths','rapid outbreak deployment and strong herd protection by cutting vibrio shedding'],['Limits','2–5 year protection; lower efficacy in children under 5 years'],['Status','WHO global emergency stockpile (often demand-limited)']]},
 {k:'Typhoid (Ty21a)',rows:[['Type','live attenuated Salmonella Typhi galE mutant in acid-resistant enteric capsules'],['Strengths','induces mucosal SIgA and systemic CD4/CD8 T cells; ~50–70% efficacy over 3–7 years'],['Limits','requires 3–4 capsules; unsuitable under age 6 or in immunodeficiency'],['Note','injected Vi-glycoconjugate vaccines (Vi-TCV) now lead infant programmes']]}];
let ovSel=0;

function scO1(n){return introPlate(n,{q:'Most pathogens enter across a mucosa. Why are almost all licensed vaccines still injected into muscle?',
  belief:'Oral vaccines induce luminal secretory IgA (SIgA) and gut-resident memory T cells (TRM) that block onward transmission. Yet surviving gastric acid, proteases, mucus dilution and default oral tolerance is so demanding that every licensed oral vaccine is still a whole microbe.',
  items:['IPV vs OPV: paralysis vs transmission','The four-stage GI anatomical gauntlet','Why soluble proteins fail by mouth','Licensed oral vaccines & nOPV2 design','Environmental enteric dysfunction','dmLT, prime-and-spike & plant capsules'],
  art:(cx,cy)=>`<path d="M${cx-14} ${cy-44} q14 -22 14 -22 q0 0 14 22 a14 14 0 1 1 -28 0" fill="${CAT[0]}" stroke="${INK}"/>`+`<path d="M${cx-46} ${cy+2} h92 l-10 34 h-72 z" fill="${CAT[2]}" stroke="${INK}"/>`,artH:140});}

function scO2a(n){
  const W=n?324:286, H=194, P=n?[[18,22],[18,232]]:[[22,24],[332,24]];
  let s='';
  // Left: Injected IPV (high serum IgG blocks CNS paralysis, weak gut SIgA allows faecal shedding)
  {const [x,y]=P[0], cx=x+W/2;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'1. Injected IPV (intramuscular)','lab start f13');
    const N={m:{x:cx-72,y:y+66,w:112,t:'axillary LN:|no RA homing',f:CAT[0]},b:{x:cx+72,y:y+66,w:118,t:'high serum IgG|blocks CNS ✓',f:CAT[1]}};
    g+=flow(N,[['m','b','',{}]]);
    // Gut lumen strip showing continued poliovirus shedding
    g+=box(x+14,y+112,W-28,44,CAT[5],4)
      +T(x+22,y+130,'gut lumen: weak SIgA','note start f11')
      +Tc(x+22,y+147,'faecal poliovirus shedding ✕',RED,11,'lab start');
    g+=T(cx,y+180,'silent transmission persists','note mid f11');
    s+=G('a-fade',.15,g);
  }
  // Right: Oral OPV / nOPV2 (gut GC + a4b7/CCR9 -> luminal SIgA blocks replication & shedding)
  {const [x,y]=P[1], cx=x+W/2;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'2. Oral OPV / nOPV2 (drops)','lab start f13');
    const N={p:{x:cx-72,y:y+66,w:114,t:'PP GC + RA:|α4β7 / CCR9',f:CAT[2]},l:{x:cx+72,y:y+66,w:116,t:'LP dIgA + pIgR|→ gut SIgA ✓',f:CAT[1]}};
    g+=flow(N,[['p','l','',{blue:1}]]);
    g+=box(x+14,y+112,W-28,44,CAT[1],4)
      +T(x+22,y+130,'gut lumen: dense SIgA shield','note start f11')
      +Tc(x+22,y+147,'stops shedding ✓',GREEN,11,'lab start');
    g+=T(cx,y+180,'halts faecal–oral chains','note mid f11');
    s+=G('a-fade',.5,g);
  }
  return {vb:n?slim(438):wide(230),s};
}

function scO2(n){
  const rows=[['Serum IgG','high, reliable','moderate, more variable'],
   ['Gut SIgA & TRM','minimal without mucosal prime','strong via α4β7 / CCR9 imprinting'],
   ['Transmission block','often partial at mucosae','strong against enteric shedding'],
   ['Dosing & delivery','microgram dose; needle & cold chain','higher dose; needle-free drops/pills'],
   ['Chief failure mode','weak luminal barrier immunity','digestion, EED or oral tolerance']];
  const t=wtable(n,['Feature','Injected','Oral'],rows,n?[[10,13],[108,16],[232,16]]:[[24,22],[210,30],[440,28]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

function scOd(n){
  let s='';
  if(n){
    const N={s1:{x:180,y:44,w:268,t:'1. Stomach: pH 1.5 HCl|+ pepsin proteolysis',f:CAT[5]},
      s2:{x:180,y:122,w:268,t:'2. Duodenum: trypsin, lipase|+ bile-salt detergent',f:CAT[2]},
      s3:{x:180,y:200,w:268,t:'3. Ileum: thick MUC2 mucus|+ peristalsis (<1% M cells)',f:CAT[0]},
      s4:{x:180,y:280,w:268,t:'4. GAPs + Thetis APC default:|Foxp3⁺ pTreg oral tolerance',f:PAL.rose}};
    s+=G('a-fade',.1,flow(N,[['s1','s2','acid loss',{red:1}],['s2','s3','digestion',{red:1}],['s3','s4','soluble Ag',{}]]));
    s+=G('a-fade',.7,pill(34,334,'live bug / dmLT primes SIgA',BLUE,'#F3EDE0',10));
  }else{
    const N={s1:{x:152,y:54,w:236,t:'1. Stomach: pH 1.5 HCl|+ pepsin unfolding',f:CAT[5]},
      s2:{x:476,y:54,w:244,t:'2. Duodenum: pancreatic|proteases + bile salts',f:CAT[2]},
      s3:{x:476,y:152,w:244,t:'3. Ileum: mucus dilution|+ sparse GP2⁺ M cells',f:CAT[0]},
      s4:{x:152,y:152,w:236,t:'4. Default GAP / Thetis:|Foxp3⁺ pTreg tolerance',f:PAL.rose}};
    s+=G('a-fade',.1,flow(N,[['s1','s2','proteolysis',{red:1,side:-1}],['s2','s3','dilution',{red:1}],['s3','s4','no danger',{}]]));
    s+=G('a-fade',.7,inh(152,178,152,204,{})+Tc(152,222,'suppresses effector priming',RED,11,'note mid')+pill(308,218,'live bug / dmLT → PP GC SIgA',BLUE,'#F3EDE0',10));
  }
  return {vb:n?slim(354):wide(238),s};
}

function scO3(n){
  const c=cards(n,[['Digestion & dilution','Gastric HCl (pH 1.5–3), pepsin, trypsin/chymotrypsin and bile salts cleave naked proteins and lipids while litres of chyme dilute antigen concentration.'],
   ['Mucus & M-cell scarcity','Continuous mucin turnover sweeps particles downstream; M cells represent <1% of intestinal epithelial cells, bottlenecking non-replicating particles.'],
   ['Active oral tolerance','Unadjuvanted dietary-like proteins induce Foxp3⁺ RORγt⁺ pTregs that actively suppress subsequent systemic and mucosal antibody responses.'],
   ['Toxin adjuvant toxicity','Wild-type cholera toxin (CT) and E. coli LT work brilliantly in mice, yet cause severe secretory diarrhoea orally and Bell’s palsy intranasally in humans.']],{y:24,num:1});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scO4(n){const c=OV[ovSel];return explorer(n,{h:c.k,sub:'licensed human oral vaccine',rows:c.rows,note:'Every licensed human oral vaccine is a live attenuated or whole killed microbe; no pure subunit oral vaccine is licensed yet.'},{y:32});}

function scO5(n){
  const h=hbars(n,n?10:20,50,n?340:590,[['high income',87,CAT[0],'~85–90%'],['low income',50,CAT[2],'~45–55%']],{max:100,lw:n?96:130,vw:n?90:110,bh:22,gap:14});
  let s=T(n?16:24,30,'Oral rotavirus vaccine efficacy against severe disease','note start '+(n?'f12':'f13'))+h.s;
  const N=n?{a:{x:180,y:160,w:256,t:'EED villous blunting &|small-bowel dysbiosis',f:PAL.rose},
      b:{x:180,y:230,w:256,t:'enterovirus type I IFN +|maternal milk SIgA block',f:CAT[5]},
      c:{x:180,y:300,w:256,t:'host FUT2 non-secretor|glycan polymorphism',f:CAT[3]}}
    :{a:{x:114,y:166,w:184,t:'EED villous blunting|& dysbiosis',f:PAL.rose},
      b:{x:320,y:166,w:188,t:'enterovirus IFN +|milk SIgA block',f:CAT[5]},
      c:{x:526,y:166,w:184,t:'FUT2 non-secretor|entry genetics',f:CAT[3]}};
  s+=G('a-fade',.6,flow(N,[]));
  return {vb:n?slim(336):wide(206),s};
}

function scOn(n){
  const N=n?{p:{x:180,y:44,w:260,t:'1. Intramuscular mRNA/protein|builds circulating B/T memory',f:CAT[0]},
      b:{x:180,y:126,w:260,t:'2. Unadjuvanted mucosal boost|(“spike” or oral capsule)',f:CAT[2]},
      m:{x:180,y:208,w:260,t:'3. Pulls memory into mucosa|→ local SIgA + BRM + TRM',f:CAT[1]}}
    :{p:{x:112,y:64,w:184,t:'1. Systemic prime|builds memory pool',f:CAT[0]},
      b:{x:320,y:64,w:184,t:'2. Unadjuvanted|mucosal boost',f:CAT[2]},
      m:{x:528,y:64,w:184,t:'3. Mucosal SIgA +|resident BRM / TRM',f:CAT[1]}};
  let s=G('a-fade',0,flow(N,[['p','b','',{}],['b','m','recruits',{blue:1}]]));
  const by=n?250:116;
  s+=G('a-fade',.6,box(n?16:28,by,n?328:584,36,CAT[7],4)
    +T(n?180:320,by+23,n?'Mao & Iwasaki (2022): bypasses mucosal toxin adjuvants':'Mao & Iwasaki (Science 2022): establishes mucosal barrier memory without toxic mucosal adjuvants','note mid f12'));
  return {vb:n?slim(by+48):wide(by+50),s};
}

function scOn2(n){
  const c=cards(n,[['dmLT detoxified adjuvant','Double-mutant LT (R192G/L211A) preserves cAMP/Th17/SIgA adjuvanticity without secretory diarrhoea in Phase 1/2 oral ETEC and inactivated polio trials.'],
   ['GP2 & STING nanoparticles','Conjugating antigens to anti-GP2 or Co1 peptides targets M cells directly, while cyclic dinucleotide STING agonists or enteric LNP capsules shield cargo to the ileum.'],
   ['Sublingual & enteric pills','Sublingual films bypass gastric acid and olfactory nerves; pH-triggered enteric capsules release vaccine cargo selectively in the distal small intestine.'],
   ['Mouse vs human caution','Mice lack human EED, tolerate native CT/LT and express different M-cell surface glycans, so controlled human challenge shedding trials remain decisive.']],{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scO6(n){
  const c=cards(n,[['1990s edible-crop trials','Tacket et al. (Nat Med 1998) fed volunteers raw transgenic potato expressing LT-B and raised mucosal/serum antibody, sparking hopes of farm-grown vaccines.'],
   ['Why raw edible food stalled','Variable antigen dose per fruit, heat denaturation during cooking, oral tolerance risk from chronic low eating, and GM food-chain containment blocked licensure.'],
   ['Plants as bioreactors','Molecular farming pivoted to purified injectables: Medicago’s Nicotiana-grown COVID-19 VLP (Covifenz, 71% efficacy) won Canadian approval in 2022 before closing in 2023.'],
   ['Chloroplast capsules','Modern oral plant platforms freeze-dry antigen-rich chloroplast leaves into metered capsules: cellulose walls survive stomach acid until colonic bacteria release the cargo (Daniell lab).']],{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scO7(n){
  const t=wtable(n,n?['Assay','Measures','Caveat']:['Assay','What it measures','Caveat'],[['Stool or saliva SIgA','luminal antibody at entry site','proteolysis & dilution vary; normalise to total IgA'],['Day-7 α4β7⁺ blood ASCs','gut-homing IgA blasts in transit','tight day 5–8 blood-draw window post-dose'],['Serum IgG / neutralisation','standardised systemic correlate','misses pure mucosal SIgA/TRM protection'],['OPV challenge shedding','functional block of gut replication','gold standard for polio; rarely feasible elsewhere'],['Endoscopic biopsy','lamina propria BRM and TRM','invasive; small human research cohorts only']],n?[[10,15],[126,15],[240,15]]:[[24,26],[250,28],[455,26]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

function scO8(n){
  const t=wtable(n,['Year','Milestone','Impact'],[['1961–62','Sabin OPV licensed','oral drops halt community poliovirus transmission'],['1980s','Ty21a enteric capsules','first live attenuated oral bacterial vaccine'],['1998','Tacket et al.','first human clinical proof-of-concept for plant antigen'],['2006','Rotarix & RotaTeq','global rollout slashes infant diarrhoeal deaths'],['2013','WHO OCV stockpile','transforms epidemic cholera response'],['2022','Mao & Iwasaki','prime-and-spike pulls systemic memory to mucosae'],['2023','nOPV2 WHO prequalified','rationally stabilised oral polio vaccine (>1B doses)']],n?[[10,8],[72,15],[184,21]]:[[24,10],[115,30],[350,36]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

const S=[
 {p:1,title:'Vaccination by mouth',draw:scO1,text:"Oral vaccination induces luminal secretory IgA and gut-resident memory T cells without needles. Yet proteolysis, mucus and active oral tolerance remain formidable, so all licensed oral vaccines are still whole microbes."},
 {p:1,title:'IPV vs OPV: paralysis vs transmission',draw:scO2a,text:"Inactivated poliovirus vaccine (IPV) induces high serum IgG that prevents viraemic spread to motor neurons, yet lacks α4β7/CCR9 imprinting so gut replication and faecal shedding continue. Oral OPV and nOPV2 prime Peyer’s patch GCs and luminal SIgA that halt community faecal–oral transmission."},
 {p:1,title:'Injected vs oral profiles',draw:scO2,text:"Parenteral vaccines deliver exact microgram doses for systemic IgG, whereas oral vaccines trade variable uptake for direct mucosal homing and needle-free mass campaign speed."},
 {p:1,title:'The anatomical GI gauntlet',draw:scOd,text:"Naked subunit antigens are destroyed or diluted across pH 1.5 gastric HCl/pepsin, duodenal pancreatic proteases/bile and thick ileal mucus (<1% M cells) — and soluble survivors crossing goblet GAPs default to RORγt⁺ Thetis/DC oral tolerance."},
 {p:1,title:'Why naked proteins fail orally',draw:scO3,text:"Without microbial replication or safe mucosal adjuvants, subunit proteins are either digested or tolerised — and native CT/LT toxin adjuvants are too toxic for humans."},
 {p:2,title:'Licensed oral vaccines & nOPV2',chips:'ov',draw:scO4,text:"Four enteric diseases have licensed oral vaccines. Rational engineering of nOPV2’s 5′ UTR domain V and polymerase now prevents neurovirulent cVDPV2 reversion across >1 billion human doses."},
 {p:2,title:'Environmental enteric dysfunction',draw:scO5,text:"Live oral vaccines lose ~35–40% efficacy in low-income settings due to environmental enteric dysfunction (villous blunting and dysbiosis), co-infecting enterovirus type I IFN blocks, high breast-milk SIgA neutralisation and FUT2 secretor polymorphisms."},
 {p:3,title:'Prime-and-spike mucosal recruitment',draw:scOn,text:"Rather than forcing primary activation across hostile mucus, systemic mRNA or protein priming followed by an unadjuvanted mucosal boost pulls circulating memory B and T cells into epithelia as SIgA, BRM and TRM (Mao & Iwasaki, Science 2022)."},
 {p:3,title:'Next-gen oral adjuvants & targeting',draw:scOn2,text:"Detoxified dmLT adjuvants, STING agonists, anti-GP2 M-cell ligands and pH-responsive enteric capsules aim to make non-living oral subunit vaccines viable in humans."},
 {p:3,title:'Plant-made & bioencapsulated vaccines',draw:scO6,text:"Raw edible vaccine crops gave way to bioreactor-purified VLPs and metered freeze-dried chloroplast capsules whose cellulose walls shield antigen through stomach acid."},
 {p:3,title:'Measuring mucosal protection',draw:scO7,text:"Because stool SIgA varies with proteolysis, trials pair normalised mucosal IgA and day-7 α4β7⁺ blood plasmablasts with controlled human challenge shedding."},
 {p:3,title:'Primary milestones',draw:scO8,text:"From Sabin’s OPV and rotavirus vaccines to WHO-prequalified nOPV2 and prime-and-spike strategies, molecular engineering is steadily unlocking mucosal immunity."}];
const CHIPS={ov:{list:OV.map(v=>v.k),get:()=>ovSel,set:k=>ovSel=k}};
