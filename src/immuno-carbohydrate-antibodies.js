/*META
{"title":"Antibodies to Carbohydrates","eyebrow":"Immunology · an animated primer","h1":"How B cells recognise glycans, and how conjugates recruit T-cell help","parts":["Glycan recognition","Who responds","Conjugates and frontiers"],"foot":"Research-grade primer (Pass 2: primary literature, structural glycobiology and vaccine platforms). Diagrams are schematic; check current clinical schedules.","description":"TI-1, TI-2 and zwitterionic polysaccharides, cavity vs groove anti-glycan antibodies, MZ and B-1 cells, IgG2 and FcγRIIA H131R, infant hyporesponsiveness, Tcarb glycopeptide vs carrier-peptide help, serotype 3 escape, and next-generation bioconjugate and MAPS platforms."}
META*/
const TI=[
 {k:'TI-1',rows:[['Example','lipopolysaccharide (LPS) via TLR4/RP105 (prominent in mice; human B cells express little TLR4 and rely more on TLR7/9)'],['Activation','high dose triggers polyclonal B-cell activation; low dose activates antigen-specific B cells'],['Response','fast IgM; little affinity maturation'],['Infants','respond, unlike to TI-2']]},
 {k:'TI-2',rows:[['Example','capsular polysaccharides of Streptococcus pneumoniae, Hib, Neisseria meningitidis'],['Activation','rigid repeating units cross-link ≥10–20 BCRs plus C3d–CR2 (CD21) co-ligation'],['Response','IgM and IgG2 (human) / IgG3 (mouse); abortive GCs; poor memory and hyporesponsiveness on repeat dosing'],['Infants','respond poorly below ~2 years of age']]},
 {k:'Zwitterionic (ZPS)',rows:[['Example','PSA of Bacteroides fragilis; Sp1 (S. pneumoniae serotype 1)'],['Activation','alternating positive/negative charges; depolymerised by ROS/NO in endosomes and loaded directly onto MHC class II (Cobb et al., 2004)'],['Response','activates CD4⁺ T cells without any carrier protein — a key exception to the T-independent rule'],['Role','drives T-cell memory, abscess control and IL-10⁺ Tregs']]},
 {k:'T-dependent',rows:[['Example','proteins and glycoconjugate vaccines'],['Activation','BCR uptake + MHC-II presentation to Tfh cells (carrier peptides and/or glycopeptides)'],['Response','germinal centres, class switching, somatic hypermutation, memory and mucosal carriage reduction'],['Infants','strong, boostable response from 2 months of age']]}];
let tiSel=1;
function sug(x,y,k,col){let s='';for(let i=0;i<k;i++)s+=(i?ln(x+(i-1)*22+7,y,x+i*22-7,y):'')+`<polygon points="${[0,1,2,3,4,5].map(j=>FX(x+i*22+8*Math.cos(j*Math.PI/3))+','+FX(y+8*Math.sin(j*Math.PI/3))).join(' ')}" fill="${col}" stroke="${INK}"/>`;return s;}
function scC1(n){return introPlate(n,{q:'Encapsulated bacteria wear thick coats of repeating sugars. How do antibodies bind glycans, and how do vaccines add T-cell help?',
  belief:'Polysaccharides cross-link B-cell receptors directly but leave out Tfh help, failing in infants and inducing poor memory. Understanding anti-glycan structural chemistry, zwitterionic exceptions and glycopeptide T-cell help (Tcarb) has reshaped modern glycoconjugate design.',
  items:['TI-1, TI-2 and zwitterionic polysaccharides','Cavity vs groove anti-glycan binding','MZ, B-1 and CR2 (CD21) co-ligation','Natural antibodies, IgG2 and FcγRIIA H131R','Infant gap, hyporesponsiveness and Tcarb help','Serotype 3 escape, bioconjugation and MAPS'],
  art:(cx,cy)=>sug(cx-77,cy,8,CAT[2])+T(cx,cy+34,'a repeating polysaccharide','note mid f12'),artH:120});}
function scC2(n){const c=TI[tiSel];return explorer(n,{h:c.k,sub:'immunological class of carbohydrate antigen',rows:c.rows,note:'Pure neutral or anionic polysaccharides are TI-2, but zwitterionic polysaccharides (ZPS) break the textbook rule by binding MHC class II directly.'},{y:32});}
function scCs(n){
  const c=cards(n,[['Cavity vs groove binding','Kabat’s structural divide holds in crystal structures: cavity-type antibodies bury non-reducing terminal sugars (e.g., α-Gal, terminal rhamnose), whereas groove-type antibodies bind internal repeats along a polymer (e.g., S. pneumoniae type 3 or 14).'],
   ['Conformational helical epitopes','Many protective antibodies recognise length-dependent helical conformations requiring 6–8+ repeating units (e.g., GBS type III, S. pneumoniae type 14), explaining why short synthetic oligosaccharides sometimes fail to elicit opsonising antibody.'],
   ['CH–π stacking and water bridges','Sugars are polar and flexible: CDR loops bind them via aromatic Trp/Tyr CH–π stacking against hydrophobic pyranose faces plus water-bridged hydrogen bonds, paying a high entropic cost.'],
   ['Micromolar affinity ceiling','Single-site anti-glycan affinities typically plateau at Kd ~1–10 μM (100–1,000× weaker than anti-protein Fab). Protective immunity relies heavily on multivalent avidity (IgM decavalence or IgG array binding).']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scC3(n){
  const t=wtable(n,['Cells','Where','Role in anti-glycan immunity'],[['Marginal-zone (MZ) B cells','spleen marginal sinus; Notch2-dependent','high CR2 (CD21) and TLR expression; rapid IgM and IgG2/3 to blood-borne capsules'],['B-1a and B-1b cells (mouse)','peritoneal/pleural cavities; human equivalent debated','division of labour: B-1a supply natural IgM; B-1b generate T-independent memory to S. pneumoniae (Haas et al., 2005)'],['Human IgM⁺CD27⁺ B cells','spleen and recirculating blood','somatically mutated; share MZ-like anti-polysaccharide function'],['Follicular B cells','lymph-node and spleen follicles','drive T-dependent conjugate germinal centres']],n?[[12,14],[122,16],[238,16]]:[[24,24],[220,28],[420,30]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Complement C3d coating a bacterial capsule co-ligates CR2 (CD21) with the BCR, cutting the activation threshold 100–1,000-fold. People without a functional spleen lose the MZ compartment and face life-threatening sepsis from S. pneumoniae, Hib and N. meningitidis.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scC4(n){
  const c=cards(n,[['Natural IgM and T15','Germline-encoded IgM against microbial glycans and phosphocholine (such as the canonical mouse T15 idiotype) provides immediate defence against S. pneumoniae before adaptive responses start.'],
   ['ABO and α-Gal','Anti-A/B IgM is induced by cross-reactive gut-bacterial glycans. Humans also make anti-α-Gal (Gal-α-1,3-Gal) antibodies, driving hyperacute pig xenograft rejection and, when class-switched to IgE after tick bites, red-meat allergy.'],
   ['Human IgG2 bias','Adult human responses to pure bacterial polysaccharides are dominated by IgG2 (mouse: IgG3), which fixes C1q weakly unless densely arrayed on a repeating capsule.'],
   ['FcγRIIA H131R polymorphism','Only the H131 allele of human FcγRIIA binds IgG2 efficiently. Homozygotes for the R131 allele show impaired neutrophil opsonophagocytosis and higher susceptibility to invasive pneumococcal disease.']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scC5(n){
  const A=axes(n?60:70,40,n?276:500,n?150:170,{xr:[0,6],yr:[0,4],xt:[0,1,2,3,4,5,6],yt:[],xlab:'age in years',ylab:'antibody (schematic)'});
  let s=G('a-fade',0,A.s)+G('a-draw',.3,curve(A,x=>3/(1+Math.exp(-(x-2.6)*1.9)),{col:'#6A5B47'}))+G('a-draw',.7,curve(A,x=>3.4*(1-Math.exp(-(x+.15)/.5)),{col:BLUE}));
  s+=G('a-fade',1,T(A.px(.9),A.py(3.55),'conjugate vaccine','note start f12 halo')+T(A.px(3.1),A.py(1.5),'polysaccharide alone','note start f12 halo'));
  const b=bullets(n?24:30,n?250:270,[['The infant gap','Children under ~2 years have immature splenic marginal zones, low B-cell CD21 expression and reduced TACI/BAFF signalling, so TI-2 capsules fail when invasive Hib and pneumococcal risk peaks.'],
   ['PPSV23 hyporesponsiveness','In adults, repeated doses of plain 23-valent polysaccharide drive memory/MZ B cells straight into short-lived plasma cells without GC replenishment, blunting subsequent antibody titres.'],
   ['Conjugates rescue both','Linking the polysaccharide to a protein recruits follicular B cells and Tfh help, working from 2 months of age and priming boostable memory.']],n?44:88,{d0:1.2,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scC6(n){
  const N=n?{a:{x:180,y:40,w:250,t:'BCR binds the|polysaccharide',f:CAT[0]},b:{x:180,y:120,w:250,t:'conjugate internalised;|proteases & ROS process it',f:CAT[6]},c:{x:180,y:200,w:250,t:'MHC-II presents carrier|peptide OR glycopeptide',f:CAT[2]},d:{x:180,y:280,w:250,t:'carrier Tfh OR Tcarb|helps the glycan B cell',f:CAT[1]}}
    :{a:{x:120,y:50,w:200,t:'BCR binds the|polysaccharide',f:CAT[0]},b:{x:440,y:50,w:230,t:'conjugate internalised;|proteases & ROS process it',f:CAT[6]},c:{x:440,y:140,w:230,t:'MHC-II presents carrier|peptide OR glycopeptide',f:CAT[2]},d:{x:120,y:140,w:200,t:'carrier Tfh OR Tcarb|helps the glycan B cell',f:CAT[1]}};
  let s=G('a-fade',0,flow(N,[['a','b','',{}],['b','c','',{}],['c','d','',{}]]));
  const b=bullets(n?24:30,n?340:206,[['Path 1 — classical carrier help','The B cell binds the sugar, digests the linked carrier (CRM197, TT or DT) and displays carrier peptides on MHC-II to carrier-specific Tfh cells (linked recognition).'],
   ['Path 2 — Tcarb glycopeptide help','Avci, Li, Tsuji and Kasper (Nat Med, 2011; Cell, 2018) proved that endosomal ROS and proteases generate glycopeptides: the peptide anchors in the MHC-II groove while the covalently attached oligosaccharide protrudes directly to glycan-specific CD4⁺ T cells (Tcarb).'],
   ['Design consequence','Maximising glycopeptide-yielding linkers and site-specific conjugation markedly boosts protective IgG titres compared with random cross-linking.']],n?44:88,{d0:.8,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scC7(n){
  const t=wtable(n,['','Polysaccharide','Conjugate'],[['T-cell help','none (TI-2)','carrier Tfh + Tcarb'],['Infants (<2 yr)','poor response','strong, boostable'],['Memory & repeat dosing','hyporesponsiveness','memory & boosters work'],['Nasopharyngeal carriage','little effect','reduces carriage → strong herd immunity'],['Limits','short-lived','serotype replacement; CIES; serotype 3 escape']],n?[[12,13],[122,15],[236,16]]:[[24,26],[230,24],[420,30]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Two major biological hurdles: (1) carrier-induced epitopic suppression (CIES), where pre-existing immunity to a reused carrier (e.g., CRM197 across high-valency PCVs) dampens new polysaccharide responses; and (2) S. pneumoniae serotype 3 escape, where its non-covalently attached, synthase-made capsule sheds freely to mop up opsonising antibody (Choi et al., 2016).',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scCf(n){
  const c=cards(n,[['High-valency PCVs','Conjugates have expanded from PCV7 → PCV13 → PCV15/PCV20 and adult-tailored PCV21 (targeting non-paediatric replacement serotypes), stretching chemical conjugation and carrier load limits.'],
   ['Bioconjugation (PGCT)','Protein glycan coupling technology uses bacterial oligosaccharyltransferases (PglB, PglL or PglS) in engineered E. coli to transfer full capsular glycans enzymatically onto defined sites of carrier proteins, avoiding harsh chemistry.'],
   ['MAPS (affinity complexes)','Multiple Antigen Presenting System links biotinylated polysaccharides to rhizavidin-fused pathogen proteins non-covalently, combining B-cell glycan epitopes with pathogen-specific Th1/Th17 immunity.'],
   ['Synthetic oligosaccharides','Defined chemical synthesis (as in Cuba’s Quimi-Hib and experimental S. pneumoniae type 3/5/14 conjugates) yields homogeneous, batch-consistent glycans tuned to the minimal protective epitope.']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scC8(n){
  const t=wtable(n,['Year','Who','Finding'],[['1900','Landsteiner','human ABO blood groups (now known to be glycans)'],['1923','Heidelberger and Avery','pneumococcal type-specific substance is a polysaccharide'],['1929','Avery and Goebel','conjugating a sugar to protein renders it T-dependent'],['1987','first Hib conjugate','virtually eliminates Hib meningitis in vaccinated infants'],['2000','PCV7 licensed','first pneumococcal conjugate; cuts carriage and adult disease'],['2004','Cobb et al.','zwitterionic polysaccharides bind MHC-II and activate CD4 T cells'],['2011','Avci, Li, Tsuji and Kasper','glycopeptide-recognising Tcarb cells drive conjugate immunity'],['2016','Choi et al.','serotype 3 capsule shedding neutralises vaccine antibody']],n?[[10,7],[62,15],[176,22]]:[[24,8],[100,28],[320,38]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
const S=[
 {p:1,title:'A coat of sugar',draw:scC1,text:"Encapsulated bacteria evade complement and phagocytosis behind repeating polysaccharide coats. Understanding how B cells see sugars — and how conjugates recruit T cells — is central to modern antibacterial vaccination."},
 {p:1,title:'Four classes of glycan antigen',chips:'ti',draw:scC2,text:"Not all carbohydrates are T-independent. Alongside classical TI-1 and TI-2 antigens, zwitterionic polysaccharides such as B. fragilis PSA and pneumococcal Sp1 load directly onto MHC class II."},
 {p:1,title:'How antibodies bind sugars',draw:scCs,text:"Anti-glycan antibodies use either deep cavities for terminal sugars or open grooves for internal helical repeats. CH–π aromatic stacking and water bridges leave single-site affinity in the micromolar range, making multivalent avidity essential."},
 {p:2,title:'MZ, B-1 and CR2 co-ligation',draw:scC3,text:"Splenic marginal-zone B cells and mouse B-1b cells dominate early TI-2 responses, boosted 100–1,000-fold when complement C3d co-ligates CR2 (CD21). Loss of the spleen removes this front line against encapsulated bacteria."},
 {p:2,title:'Natural antibodies, IgG2 and FcγRIIA',draw:scC4,text:"Natural IgM guards against common microbial sugars and drives ABO and α-Gal reactivity. In adult humans, anti-capsular IgG is skewed to IgG2, making the FcγRIIA H131R polymorphism a genetic determinant of pneumococcal susceptibility."},
 {p:2,title:'Infant gap and hyporesponsiveness',draw:scC5,text:"Children under two lack mature marginal-zone B cells and CD21 expression, while adults given repeated plain PPSV23 suffer B-cell depletion and hyporesponsiveness. Conjugates solve both by recruiting germinal centres."},
 {p:3,title:'Carrier Tfh and Tcarb help',draw:scC6,text:"Conjugates recruit T-cell help by two parallel pathways: classical carrier-peptide presentation and Tcarb CD4⁺ T cells that recognise glycopeptides directly on MHC class II (Avci et al., 2011; 2018)."},
 {p:3,title:'Conjugate limits and serotype 3',draw:scC7,text:"Conjugates cut nasopharyngeal carriage and generate herd immunity, but face serotype replacement, carrier-induced epitopic suppression (CIES), and serotype 3 escape via shedding of its non-covalently attached capsule."},
 {p:3,title:'Next-generation platforms',draw:scCf,text:"Beyond 20- and 21-valent chemical conjugates, enzymatic bioconjugation (PglB/PglL/PglS in E. coli), non-covalent MAPS complexes and defined synthetic oligosaccharides aim to bypass CIES and simplify manufacturing."},
 {p:3,title:'Primary milestones',draw:scC8,text:"A century of pneumococcal glycobiology — from Heidelberger and Avery’s 1923 capsule paper to Tcarb glycopeptide presentation and serotype 3 shedding — underpins every modern bacterial conjugate vaccine."}];
const CHIPS={ti:{list:TI.map(v=>v.k),get:()=>tiSel,set:k=>tiSel=k}};
