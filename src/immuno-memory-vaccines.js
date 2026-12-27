/*META
{"title":"Memory and Vaccines","eyebrow":"Immunology · an animated primer","h1":"Structure-based antigens, LNP adjuvants, immune imprinting and LLPC durability","parts":["Memory & imprinting","Modern platforms & adjuvants","Correlates & durability","Species and history"],"foot":"Research-grade primer (Pass 2: primary literature, systems vaccinology and structure-based vaccine design). Check current national schedules for clinical use.","description":"Primary vs secondary recall, immune imprinting and secondary GC re-entry, mucosal BRM and TRM, prefusion structure-based design and nanoparticles, AS01 and ionizable LNP/MDA5 mechanisms, LLPC maturation bottleneck, correlates of protection, and systems vaccinology."}
META*/
const VAC=[
 {k:'mRNA–LNP',rows:[['Design','N1-methylpseudouridine (m1Ψ) mRNA avoids Toll-like receptor 7/8 (TLR7/8) translational shutdown; ionizable lipid nanoparticle (LNP) itself acts as an IL-6-driving T follicular helper (Tfh) adjuvant (Alameh et al., Immunity 2021)'],['Sensing','melanoma differentiation-associated protein 5 (MDA5, not TLR7) drives type I interferon (IFN) and CD8 T-cell priming (Li et al., Nat Immunol 2022)'],['Strengths','rapid design, >6-month human germinal centres (GCs), strong Tfh and CD8 responses'],['Limit','serum titres wane; poor maturation into bone-marrow CD19⁻ long-lived plasma cells (LLPCs) compared with tetanus/measles (Nguyen et al., Nat Med 2024)']]},
 {k:'Structure-based subunit',rows:[['Breakthrough','locking metastable viral fusion proteins in their prefusion state (respiratory syncytial virus [RSV] preF DS-Cav1; 2P/6P SARS-CoV-2 spike — McLellan & Graham) exposes potent neutralising epitopes lost on postfusion forms'],['Nanoparticles','60-mer / icosahedral self-assembling protein nanoparticles (Baker lab) optimise follicular dendritic cell (FDC) trapping and B-cell receptor (BCR) cross-linking'],['Examples','RSV preF (Arexvy/Abrysvo), Novavax spike, human papillomavirus (HPV) virus-like particles (VLPs), Shingrix (gE + AS01B)'],['Strengths','precise epitope focus, strong durability when adjuvanted']]},
 {k:'Conjugate & MAPS',rows:[['Design','bacterial capsular polysaccharides covalently linked to carrier proteins (or non-covalent biotin–rhizavidin Multiple Antigen Presenting System [MAPS]; enzymatic protein glycan coupling technology [PGCT] bioconjugates)'],['Examples','Haemophilus influenzae type b (Hib), pneumococcal conjugate vaccines (PCV15/20/21), MenACWY, typhoid conjugate vaccine (Vi-TCV)'],['Strengths','recruits carrier Tfh + carbohydrate-specific CD4⁺ T-cell (Tcarb) help; works in infants; cuts carriage → herd immunity'],['Limits','serotype replacement, carrier-induced epitopic suppression (CIES) and serotype 3 capsule shedding']]},
 {k:'Live attenuated',rows:[['Design','replicating weakened microbe (or rationally stabilised novel oral poliovirus vaccine type 2 [nOPV2])'],['Examples','measles–mumps–rubella (MMR), yellow fever 17D, rotavirus, nOPV2, varicella'],['Strengths','lifelong LLPC and tissue-resident memory T-cell (TRM) immunity after 1–2 doses (yellow fever 17D is the gold standard of systems vaccinology)'],['Limits','contraindicated in severe immunodeficiency; maternal antibody interference']]},
 {k:'Viral vector',rows:[['Design','replication-deficient adenovirus (ChAdOx1, Ad26) or recombinant vesicular stomatitis virus (rVSV; Ervebo Ebola)'],['Strengths','strong CD8 T-cell and single-dose mucosal/systemic potential; rVSV-ZEBOV gives rapid ring-vaccination protection'],['Limits','anti-vector immunity on repeat dosing; rare vaccine-induced immune thrombotic thrombocytopenia (VITT) with adenoviral vectors']]}];
let vacSel=0;
function scM1(n){return introPlate(n,{q:'Why do yellow fever and measles vaccines give lifelong serum antibody while mRNA and monomeric protein vaccines wane?',
  belief:'Modern vaccinology has moved beyond empirical attenuation to atomic-level prefusion antigen design, mechanistic adjuvants (AS01, ionizable lipid nanoparticles [LNPs]), systems vaccinology and understanding the bone-marrow long-lived plasma-cell (LLPC) durability bottleneck.',
  items:['Recall, immune imprinting & secondary GC re-entry','Memory B, BRM, LLPC and TRM compartments','Prefusion design, nanoparticles & mRNA–LNP mechanics','Adjuvant mechanisms (AS01, alum, LNPs, MDA5)','Correlates of protection & why antibody wanes','Systems vaccinology, human challenges & milestones'],
  art:(cx,cy)=>{const A=axes(cx-80,cy-50,190,90,{xr:[0,10],yr:[0,4],xt:[],yt:[],xlab:'time',ylab:'antibody'});return A.s+curve(A,x=>1.2*Math.exp(-((x-2)**2)/1.2),{col:CAT[6]})+curve(A,x=>3.6*Math.exp(-((x-7)**2)/1.6),{col:BLUE});},artH:130});}
function scM2(n){
  const A=axes(n?60:70,n?40:40,n?276:500,n?150:170,{xr:[0,60],yr:[0,4],xt:[0,14,28,42,56],yt:[],xlab:'days',ylab:'antibody level'});
  let s=G('a-fade',0,A.s);
  s+=G('a-draw',.3,curve(A,x=>0.3*(1-Math.exp(-x/6))+0.9*Math.exp(-((x-12)**2)/40),{col:CAT[6],from:0,to:28}));
  s+=G('a-draw',.8,curve(A,x=>{const t=x-28;return 0.3+0.6*(1-Math.exp(-t/4))+2.8*Math.pow(t/6,2)*Math.exp(2-2*t/6);},{col:BLUE,from:28,to:60}));
  s+=G('a-fade',1.2,T(A.px(12),A.py(1.25),'prime','note mid f12')+`<line x1="${A.px(28)}" y1="${A.py(0)}" x2="${A.px(28)}" y2="${A.py(3.9)}" stroke="${INK}" stroke-dasharray="4 3" stroke-width="1"/>`+T(A.px(28)-6,A.py(3.75),'boost / variant','note end f12'));
  const it=[['Recall vs secondary GCs','On boosting, existing memory B cells differentiate rapidly into high-titre plasmablasts, whereas secondary germinal centres (GCs) are seeded predominantly (>90% in homologous boosts) by naive B cells (Mesin et al., Cell 2020).'],
   ['Immune imprinting (original antigenic sin)','First exposure (e.g., childhood influenza or ancestral SARS-CoV-2) biases subsequent variant responses towards shared epitopes — helpful when conserved sites neutralise, limiting when drifted epitopes dominate.'],
   ['Breaking imprinting','Antibody feedback (epitope masking of conserved sites by circulating IgG) and antigenically distant variant boosts recruit naive B cells and drive de novo variant-specific affinity maturation (Schiepers et al., Nature 2023).']];
  const b=bullets(n?24:30,n?250:270,it,n?44:88,{d0:1.3,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scM3(n){
  const rows=[['Memory B (CD73⁺/80⁺/PD-L2⁺)','blood & lymphoid organs; IgM⁺ vs switched subsets','rapid plasmablast recall; IgM memory re-enters GCs readily'],
   ['Mucosal resident B (BRM)','lung, gut, nasal lamina propria (Allie et al., 2019)','immediate local IgA/IgG plasmablast burst on airway re-entry'],
   ['Bone-marrow LLPCs','CD19⁻CD38ʰⁱCD138⁺ survival niches (CXCL12/APRIL)','constitutive serum antibody for years to decades'],
   ['Central (TCM) & effector (TEM) memory T','lymph nodes (CCR7⁺) vs blood/tissues (CCR7⁻)','proliferative reservoir vs rapid peripheral effectors'],
   ['Tissue-resident T (TRM)','skin, lung, gut, mucosa (CD69⁺CD103⁺)','instant local interferon-γ (IFN-γ) alarm & bystander recruitment']];
  const t=wtable(n,['Cell','Niche & markers','Recall role'],rows,n?[[10,14],[126,15],[242,15]]:[[24,24],[235,29],[445,27]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Why durability diverges (Nguyen et al., Nat Med 2024): tetanus and influenza vaccines robustly populate bone-marrow CD19⁻ LLPCs, whereas SARS-CoV-2 mRNA vaccines generate abundant short-lived CD19⁺ plasma cells yet few mature CD19⁻ LLPCs — explaining rapid serum titre waning despite preserved memory B cells.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scM4(n){const c=VAC[vacSel];return explorer(n,{h:c.k,sub:'modern vaccine platform',rows:c.rows,note:'Prefusion structural stabilisation (RSV preF, 2P spike) and m1Ψ mRNA–LNP chemistry were the two defining vaccine engineering breakthroughs of the past decade.'},{y:32});}
function scM5(n){
  const items=[['Alum (beyond the depot myth)','Aluminium salts do not work merely by slow antigen release; they trigger uric-acid/DNA release, local chemokine recruitment, lysosome damage and Th2/Tfh bias — yet drive weak CD8 T-cell responses.'],
   ['AS01 (Shingrix & malaria R21/RTS,S)','Liposomal monophosphoryl lipid A (MPL; TLR4) + QS-21 saponin achieves >90% shingles efficacy even in 80-year-olds by activating subcapsular sinus macrophages → IL-18 → rapid natural killer (NK)-cell IFN-γ → conventional dendritic cell (cDC) maturation and strong Th1/Tfh priming.'],
   ['Ionizable LNPs & MDA5','Empty ionizable lipid nanoparticles alone induce IL-6 and potent Tfh/GC responses; meanwhile, cytosolic MDA5 sensing of m1Ψ-mRNA drives the type I IFN required for CD8 T-cell priming.'],
   ['CpG 1018 & Matrix-M','CpG 1018 (TLR9 agonist, Heplisav-B) achieves superior seroprotection in two doses; Matrix-M saponin nanoparticles (Novavax, R21 malaria) drive broad Tfh and neutralising antibody with low reactogenicity.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scM6(n){
  const items=[['Spacing beats rushing','Extending the prime–boost interval (e.g., 8–12 weeks vs 3 weeks for mRNA vaccines) lets primary GCs mature, lowers circulating antibody interference, and yields significantly higher affinity and breadth.'],
   ['Heterologous prime–boost','Combining platforms (e.g., adenoviral vector + mRNA, or systemic mRNA prime + mucosal protein “prime-and-spike”) broadens CD8 T cells, mucosal secretory IgA (SIgA) and variant neutralisation.'],
   ['Antigen-delivery kinetics','Escalating-dose or slow-release osmotic/microneedle delivery over 1–2 weeks mimics real infection, increasing GC B-cell numbers 10-fold and focusing responses onto conserved subdominant epitopes (Cirelli/Crotty, Cell 2019).'],
   ['Systems vaccinology','Day-1–7 blood transcriptomics (e.g., early interferon, monocyte and plasmablast gene modules; Pulendran lab) predicts final neutralising titres and durability weeks before antibodies peak.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scM7(n){
  const items=[['Mechanistic vs non-mechanistic correlates','A mechanistic correlate (mCoP) directly mediates protection (e.g., anti-tetanus toxin IgG, RSV preF neutralising titre); a non-mechanistic correlate (nCoP) tracks protection statistically via a co-induced effector (e.g., IgG tracking TRM).'],
   ['Beyond neutralisation — Fc effector functions','Systems serology (Alter lab) shows non-neutralising Fc functions (antibody-dependent cellular cytotoxicity [ADCC], antibody-dependent cellular phagocytosis [ADCP], complement deposition) protect against Ebola, HIV and variant SARS-CoV-2 even when neutralisation drops.'],
   ['Transmission vs severe disease','Serum IgG prevents severe systemic disease (pneumonia, hospitalisation) effectively, while mucosal SIgA and airway TRM/BRM are required to block upper-airway infection and transmission.'],
   ['Tuberculosis & malaria lessons','Where T cells and tissue barriers dominate (tuberculosis [TB], liver-stage malaria), serum enzyme-linked immunosorbent assay (ELISA) titres fail; Bacillus Calmette–Guérin (BCG) gives strong infant protection against disseminated TB yet variable adult pulmonary efficacy (M72/AS01E showed 50% Phase 2b protection).']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scM8(n){
  const items=[['SPF mouse blind spots','Specific-pathogen-free (SPF) mice lack lifelong herpesvirus/respiratory imprinting and differ in TLR/FcγR/IgG biology — so candidate vaccines that shine in naive mice often underperform in imprinted human adults.'],
   ['Maternal antibody blunting','High transplacental maternal IgG can blunt infant B-cell responses to live and some conjugate vaccines (via FcγRIIB inhibition and epitope masking), shaping optimal infant dosing windows (e.g., RSV maternal vs nirsevimab).'],
   ['Immunosenescence & adjuvants','Ageing shrinks naive T-cell pools and impairs Tfh/GC formation, yet potent adjuvants like AS01B (Shingrix) overcome immunosenescence — proving aged immune systems can still be mobilised.'],
   ['Controlled human infection models (CHIM)','Carefully monitored human challenge trials (malaria, cholera, influenza, RSV, pneumococcal carriage) accelerate correlate discovery and mucosal vaccine testing far faster than field trials alone.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scM9(n){
  const rows=[['1796–1885','Jenner; Pasteur','smallpox vaccination and laboratory pathogen attenuation'],
   ['1926','Glenny et al.','aluminium salts establish vaccine adjuvants'],
   ['1986–87','recombinant HBsAg; Hib conjugate','first recombinant subunit and glycoconjugate vaccines'],
   ['2008','Querec, Pulendran et al.','systems vaccinology predicts yellow fever 17D immunity from early blood signatures'],
   ['2013','McLellan, Graham et al.','structure-based prefusion stabilisation of RSV F (leading to 2023 RSV vaccines)'],
   ['2020–23','Karikó & Weissman (Nobel 2023)','m1Ψ-modified mRNA–LNP vaccines transform pandemic response'],
   ['2021–24','Alameh; Li; Schiepers; Nguyen','LNP adjuvant & MDA5 sensing; imprinting dynamics; mRNA LLPC durability gap']];
  const t=wtable(n,['Year','Who','Finding'],rows,n?[[10,7],[66,14],[176,22]]:[[24,8],[100,24],[310,38]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
const S=[
 {p:1,title:'Memory and modern vaccinology',draw:scM1,text:"Vaccination has entered an engineering era: atomic prefusion design, mechanistic adjuvants, systems vaccinology and single-cell fate-mapping now explain why some vaccines last a lifetime while others wane."},
 {p:1,title:'Imprinting and secondary GCs',draw:scM2,text:"Booster shots trigger rapid plasmablast recall from memory B cells while seeding secondary GCs mostly with naive B cells; antibody feedback and distant variant boosts help overcome immune imprinting."},
 {p:1,title:'Memory niches and the LLPC gap',draw:scM3,text:"Bone-marrow CD19⁻ LLPCs sustain decades of serum antibody after tetanus or measles, whereas mRNA vaccines generate far fewer mature CD19⁻ LLPCs despite robust memory B cells (Nguyen et al., 2024)."},
 {p:2,title:'Modern vaccine platforms',chips:'vac',draw:scM4,text:"Pick a platform to compare the molecular mechanisms behind mRNA–LNPs, structure-based prefusion subunits, conjugates/MAPS, live attenuated microbes and viral vectors."},
 {p:2,title:'How modern adjuvants actually work',draw:scM5,text:"AS01 overcomes ageing by triggering a subcapsular-macrophage → IL-18 → NK IFN-γ cascade; ionizable LNPs act as intrinsic IL-6/Tfh adjuvants while MDA5 senses modified mRNA to drive CD8 priming."},
 {p:2,title:'Kinetics, spacing and systems vaccinology',draw:scM6,text:"Wider prime–boost intervals, escalating-dose delivery and heterologous prime-and-spike regimens dramatically improve GC breadth, while day-1–7 blood transcriptomics predicts durable immunity."},
 {p:3,title:'Correlates and Fc effector immunity',draw:scM7,text:"Distinguishing mechanistic from non-mechanistic correlates — and measuring Fc effector functions and mucosal SIgA/TRM beyond serum neutralisation — is essential for next-generation vaccines."},
 {p:4,title:'Human reality and challenge models',draw:scM8,text:"Imprinted adult humans, maternal-antibody-buffered infants and aged immune systems behave very differently from SPF mice; controlled human infection models (CHIM) directly bridge the gap."},
 {p:4,title:'Primary milestones',draw:scM9,text:"From Jenner and Pasteur to systems vaccinology (2008), prefusion RSV F (2013), m1Ψ mRNA–LNPs (Nobel 2023) and the 2024 LLPC durability studies, vaccinology is now a quantitative structural discipline."}];
const CHIPS={vac:{list:VAC.map(v=>v.k),get:()=>vacSel,set:k=>vacSel=k}};
