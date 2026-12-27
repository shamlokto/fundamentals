/*META
{"title":"Oral Vaccines","eyebrow":"Immunology · an animated primer","h1":"Mucosal vaccination by mouth, its biological barriers and modern fixes","parts":["Barriers","Licensed vaccines & EED","Next-gen & plants"],"foot":"Research-grade primer (Pass 2: primary literature, WHO prequalification data and clinical trials). Products and schedules evolve; check current guidance.","description":"Injected vs oral immunity, digestion and tolerance barriers, Sabin OPV and nOPV2, rotavirus, cholera, typhoid, environmental enteric dysfunction (EED), dmLT and prime-and-spike strategies, plant-made vaccines, and mucosal correlates."}
META*/
const OV=[
 {k:'Polio (OPV & nOPV2)',rows:[['Type','live attenuated oral poliovirus vaccine (OPV) drops; novel OPV2 (nOPV2) is rationally engineered for genetic stability'],['nOPV2 breakthrough','stabilised 5′ untranslated region (UTR) domain V, high-fidelity polymerase and relocated cre element block neurovirulent reversion (circulating vaccine-derived poliovirus type 2 [cVDPV2]); >1 billion doses deployed, WHO prequalified Dec 2023'],['Strengths','induces gut secretory IgA (SIgA) and stops faecal–oral transmission, unlike inactivated poliovirus vaccine (IPV) alone'],['Status','nOPV2 is now the frontline tool against circulating vaccine-derived type 2 outbreaks']]},
 {k:'Rotavirus',rows:[['Type','live attenuated oral viruses (Rotarix, RotaTeq, Rotavac, Rotasiil) given in early infancy'],['Strengths','85–90% efficacy against severe diarrhoea in high-income settings; major global drop in child hospitalisations'],['Limits','~50% efficacy in low-income settings (environmental enteric dysfunction [EED], maternal SIgA, FUT2 secretor status); small intussusception risk (~1–6 per 100,000)'],['Status','standard childhood immunisation in >120 countries']]},
 {k:'Cholera',rows:[['Type','killed whole-cell O1/O139 (Shanchol, Euvichol; Dukoral adds recombinant cholera toxin B subunit [rCTB]) plus live single-dose CVD 103-HgR (Vaxchora)'],['Strengths','rapid outbreak control; strong indirect herd protection by cutting shedding'],['Limits','killed vaccines protect ~2–5 years and less well in children <5 yr'],['Status','WHO global emergency stockpile (frequently supply-constrained)']]},
 {k:'Typhoid (Ty21a)',rows:[['Type','live attenuated Salmonella Typhi galE mutant in enteric-coated capsules'],['Strengths','induces both gut IgA and CD8/CD4 T cells; ~50–70% efficacy over 3–7 years'],['Limits','requires 3–4 doses; unsuitable for children <6 yr or immunocompromised people'],['Note','parenteral Vi-conjugate vaccines (typhoid conjugate vaccines [TCV]) are now preferred for paediatric programmes']]}];
let ovSel=0;
function scO1(n){return introPlate(n,{q:'Most pathogens enter across a mucosa. Why are almost all licensed vaccines still injected into muscle?',
  belief:'Oral vaccines can induce secretory IgA (SIgA) and gut-resident memory T cells (TRM) that block infection and transmission at entry. Yet surviving stomach proteolysis, crossing mucus and overcoming RORγt⁺ antigen-presenting cell (APC) oral tolerance remains so hard that every licensed oral vaccine is still a whole live or killed microbe.',
  items:['Injected vs oral immunity','Four barriers along the gut route','Licensed oral vaccines and nOPV2','Environmental enteric dysfunction (EED)','Next-gen adjuvants and prime-and-spike','Plant-made vaccines and mucosal correlates'],
  art:(cx,cy)=>`<path d="M${cx-14} ${cy-44} q14 -22 14 -22 q0 0 14 22 a14 14 0 1 1 -28 0" fill="${CAT[0]}" stroke="${INK}"/>`+`<path d="M${cx-46} ${cy+2} h92 l-10 34 h-72 z" fill="${CAT[2]}" stroke="${INK}"/>`,artH:140});}
function scO2(n){
  const t=wtable(n,['','Injected (parenteral)','Oral (mucosal)'],[['Serum IgG','high and predictable','lower, more variable'],['Gut SIgA & mucosal TRM','minimal unless primed by prior infection','induced directly via α4β7/CCR9 homing'],['Transmission blocking','often partial at mucosal surfaces','strong for enteric pathogens (e.g., OPV)'],['Formulation & dose','small, precise dose; needles/cold chain','higher antigen load; needle-free drops or capsules'],['Main failure mode','weak mucosal protection','digestion, EED or oral tolerance']],n?[[12,14],[122,16],[242,15]]:[[24,24],[215,32],[445,28]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
function scOd(n){
  const N=n?{a:{x:120,y:40,w:200,t:'swallowed',f:CAT[7]},b:{x:120,y:125,w:200,t:'stomach',f:CAT[2]},c:{x:120,y:210,w:200,t:'small intestine:|mucus, epithelium',f:CAT[0]},d:{x:120,y:300,w:200,t:'Peyer’s patch:|T and B cells',f:CAT[1]},e:{x:120,y:390,w:200,t:'IgA plasma cells|& gut TRM',f:CAT[3]}}
    :{a:{x:76,y:60,w:110,t:'swallowed',f:CAT[7]},b:{x:252,y:60,w:110,t:'stomach',f:CAT[2]},c:{x:486,y:60,w:190,t:'small intestine:|mucus, epithelium',f:CAT[0]},d:{x:486,y:165,w:190,t:'Peyer’s patch:|T and B cells',f:CAT[1]},e:{x:190,y:165,w:190,t:'IgA plasma cells|& gut TRM',f:CAT[3]}};
  let s=G('a-fade',0,flow(N,[['a','b','',{}],['b','c','',{}],['c','d','',{}],['d','e','',{}]]));
  const B=n?[[236,125],[236,210],[236,292],[236,312]]:[[216,96],[500,24],[404,206],[494,206]];
  s+=G('a-fade',.8,B.map((b,i)=>badge(b[0],b[1],i+1)).join('')
    +['digestion','uptake','tolerance','adjuvant'].map((t,i)=>T(B[i][0]+14,B[i][1]+4,t,'note start f13')).join(''));
  const p=para(n?16:24,n?446:246,'Live attenuated microbes survive transit and actively target M cells or enterocytes. Purified subunit proteins fail at every numbered bottleneck unless shielded, targeted and paired with a safe mucosal adjuvant.',n?50:92,'note start f13',17,1.2);
  return {vb:n?slim(p.y+6):wide(p.y+6),s:s+p.s};
}
function scO3(n){
  const c=cards(n,[['Digestion & dilution','Gastric acid (pH 1.5–3), pepsin, pancreatic proteases and bile salts degrade unprotected proteins; massive luminal dilution cuts the effective dose reaching epithelia.'],
   ['Mucus & M-cell bottleneck','Thick mucus and tight junctions exclude most macromolecules; M cells make up <1% of small-intestinal epithelium, limiting uptake of non-replicating particles.'],
   ['Oral tolerance default','Soluble proteins crossing via goblet cell-associated antigen passages (GAPs) are captured by RORγt⁺ APCs (Thetis cells) and drive Foxp3⁺ peripheral regulatory T cells (pTregs), actively suppressing rather than priming immunity.'],
   ['Mucosal adjuvant toxicity','Native cholera toxin (CT) and E. coli heat-labile toxin (LT) are potent cAMP-driven mucosal adjuvants in animals but cause diarrhoea orally and Bell’s palsy intranasally (retrograde olfactory transport).']],{y:24,num:1});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scO4(n){const c=OV[ovSel];return explorer(n,{h:c.k,sub:'licensed oral vaccine',rows:c.rows,note:'Notice the pattern: every licensed human oral vaccine is a live attenuated or whole killed microbe. No purified subunit oral vaccine is licensed yet.'},{y:32});}
function scO5(n){
  const h=hbars(n,n?10:20,50,n?340:590,[['high income',87,CAT[0],'~85–90%'],['low income',50,CAT[2],'~45–55%']],{max:100,lw:n?96:130,vw:n?90:110,bh:22,gap:14});
  let s=T(n?16:24,30,'Protection against severe rotavirus disease (clinical trials)','note start '+(n?'f12':'f13'))+h.s;
  const b=bullets(n?24:30,h.y+34,[['Environmental enteric dysfunction (EED)','Chronic subclinical gut inflammation from repeated enteric infections causes villous blunting, altered mucus, small-intestinal bacterial overgrowth and blunted oral vaccine take.'],
   ['Viral & antibody interference','Concurrent non-polio enteroviruses induce local type I interferons that block live vaccine replication; high maternal milk SIgA and transplacental IgG neutralise live doses in young infants.'],
   ['Host genetics & impact','FUT2 non-secretor polymorphisms alter intestinal histo-blood group glycans used by rotavirus for entry. Even at ~50% efficacy, rotavirus vaccines prevent far more deaths where burden is highest.']],n?44:88,{d0:.6,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scOn(n){
  const c=cards(n,[['dmLT (detoxified LT)','Double-mutant E. coli heat-labile toxin (R192G/L211A) retains ADP-ribosyltransferase adjuvanticity (IL-17/IgA induction) without enterotoxicity; safe and immunogenic in Phase 1/2 oral enterotoxigenic E. coli (ETEC) and polio trials.'],
   ['STING & M-cell targeting','Cyclic dinucleotides (c-di-GMP) activate stimulator of interferon genes (STING) to promote mucosal IgA/Th17; conjugating antigens to anti-GP2 or Co1 peptides targets nanoparticles directly to M cells.'],
   ['Prime-and-pull / prime-and-spike','Systemic mRNA or protein priming followed by an unadjuvanted mucosal boost recruits memory B and T cells into respiratory or gut mucosae as resident memory B and T cells (BRM/TRM; Mao/Iwasaki, Science 2022).'],
   ['Sublingual & enteric capsules','Sublingual delivery bypasses stomach acid and olfactory nerves; pH-responsive enteric capsules and lipid/polymer nanoparticles protect oral mRNA or protein cargos until the ileum.']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scO6(n){
  const c=cards(n,[['The 1990s vision','Expressing vaccine antigens in edible crops (potato, banana, maize) promised cold-chain-free local vaccination; Tacket et al. (1998) showed raw transgenic potato raised anti-LT-B antibody in volunteers.'],
   ['Why edible food failed','Unpredictable antigen dose per fruit, heat denaturation on cooking, oral tolerance risk from low un-adjuvanted doses, and strict segregation from the human food chain blocked licensure.'],
   ['Molecular farming today','Plants are now used as bioreactors for purified injectable proteins. Medicago’s Nicotiana-made COVID-19 virus-like particle (VLP) vaccine (Covifenz, 71% Phase 3 efficacy) was approved in Canada (2022), rejected by WHO over Philip Morris tobacco ownership ties, and closed in 2023.'],
   ['Chloroplast bioencapsulation','Current oral plant research uses freeze-dried leaf powder in measured capsules: rigid plant cell walls shield chloroplast-expressed antigen through the stomach until gut bacteria digest cellulose (Daniell lab).']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scO7(n){
  const t=wtable(n,['Measure','What it captures','Key caveat'],[['Stool / saliva SIgA','luminal antibody at the surface','proteolysis and dilution vary; must normalise to total IgA'],['Day-7 α4β7⁺ IgA ASCs in blood','gut-homing antibody-secreting cells (ASCs) in transit','narrow 5–8 day sampling window after dosing'],['Serum IgG / neutralisation','standardised systemic correlate','can miss mucosal-only protection or over-predict gut blocking'],['OPV challenge shedding','direct functional gut immunity','gold standard for polio; not ethical for most pathogens'],['Mucosal biopsy / lavage','tissue-resident TRM and BRM','invasive; limited to small human challenge trials']],n?[[12,17],[134,15],[244,15]]:[[24,32],[280,26],[465,24]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
function scO8(n){
  const t=wtable(n,['Year','Milestone','Significance'],[['1961–62','Sabin OPV licensed','proves oral drops can interrupt faecal–oral transmission'],['1980s','Ty21a licensed','first live oral bacterial vaccine in enteric capsules'],['1998','Tacket et al.','first human clinical trial of an edible plant antigen'],['2006','Rotarix and RotaTeq','dramatic global drop in severe infant diarrhoea'],['2013','WHO OCV stockpile','proves mass oral cholera vaccine (OCV) use in outbreaks'],['2022','Mao, Iwasaki et al.','prime-and-spike recruits mucosal SIgA and TRM after mRNA prime'],['2023','nOPV2 WHO prequalified','rationally stabilised live oral polio vaccine (>1 billion doses)']],n?[[10,8],[70,15],[184,21]]:[[24,10],[110,32],[360,34]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
const S=[
 {p:1,title:'By mouth',draw:scO1,text:"Oral vaccination directly induces secretory IgA and gut-resident memory T cells without needles. Yet proteolysis, mucus and active oral tolerance remain formidable, so all licensed oral vaccines are still whole microbes."},
 {p:1,title:'Injected vs oral immunity',draw:scO2,text:"Parenteral vaccines excel at serum IgG but rarely imprint α4β7/CCR9 gut homing. Oral vaccines block enteric shedding and transmission, at the cost of variable uptake and higher antigen doses."},
 {p:1,title:'The four bottlenecks',draw:scOd,text:"A swallowed antigen must survive gastric acid and proteases, cross mucus via sparse M cells, overcome RORγt⁺ APC tolerance in Peyer’s patches, and receive a safe innate adjuvant signal."},
 {p:1,title:'Why proteins fail orally',draw:scO3,text:"Without a live microbe’s survival and innate triggers, soluble proteins are digested or actively tolerised. Native bacterial toxin adjuvants (CT/LT) work in mice but are too toxic for routine human use."},
 {p:2,title:'Licensed oral vaccines & nOPV2',chips:'ov',draw:scO4,text:"Four pathogens have licensed oral vaccines. The major recent breakthrough is nOPV2 — rationally engineered with a stabilised 5′ UTR domain V and high-fidelity polymerase to prevent neurovirulent reversion."},
 {p:2,title:'Environmental enteric dysfunction',draw:scO5,text:"Oral vaccines consistently underperform in low-income settings due to environmental enteric dysfunction (EED), enterovirus interferon interference, maternal milk SIgA and host FUT2 secretor genetics."},
 {p:3,title:'Next-gen adjuvants & prime-and-spike',draw:scOn,text:"Modern mucosal vaccinology is moving past live microbes using detoxified dmLT adjuvants, STING agonists, M-cell targeting ligands and prime-and-spike regimens that pull systemic memory into the mucosa."},
 {p:3,title:'Plant-made & edible vaccines',draw:scO6,text:"Unprocessed edible food vaccines stalled over dose control and food-chain regulation. Plant molecular farming shifted to purified injectables (Medicago’s Covifenz) and measured, freeze-dried chloroplast-encapsulated capsules."},
 {p:3,title:'Measuring mucosal protection',draw:scO7,text:"Stool SIgA fluctuates with proteolysis and dilution; researchers increasingly combine day-7 α4β7⁺ IgA plasmablast assays, systems serology and controlled human challenge shedding models."},
 {p:3,title:'Primary milestones',draw:scO8,text:"From Sabin’s OPV to the 2023 WHO prequalification of rationally stabilised nOPV2 and prime-and-spike strategies, mucosal vaccination is finally gaining modern molecular tools."}];
const CHIPS={ov:{list:OV.map(v=>v.k),get:()=>ovSel,set:k=>ovSel=k}};
