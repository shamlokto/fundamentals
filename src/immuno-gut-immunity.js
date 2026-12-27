/*META
{"title":"Gut Immunity","eyebrow":"Immunology · an animated primer","h1":"How the gut tolerates food and commensals, and still fights invasion","parts":["The barrier","Tolerance and circuits","When it fails"],"foot":"Research-grade primer (Pass 2: primary literature and current debates). Diagrams are schematic; single-species and Thetis-cell mechanisms were defined first in mice and are being mapped in humans.","description":"Mucus layers, tuft cells and GAPs, RORγt+ APCs (Thetis cells) in oral tolerance, microbiota bile-acid and SCFA signalling, enteric neuro-immune circuits, ILC2/ILC3 networks, and IBD genetics and precision biologics."}
META*/
const CELL=[
 {k:'Goblet cell',rows:[['Makes','MUC2 mucin; forms goblet cell-associated antigen passages (GAPs)'],['Role','builds the mucus shield and delivers soluble luminal food/commensal antigens to lamina propria antigen-presenting cells (APCs; McDole et al., 2012)'],['Control','GAPs open via acetylcholine and shut down via MyD88 during infection']]},
 {k:'Paneth cell',rows:[['Makes','α-defensins, lysozyme, RegIIIγ/β and WNT/EGF stem-cell niche signals'],['Role','keeps small-intestinal crypts sterile and sustains Lgr5⁺ stem cells'],['Disease link','Crohn’s risk variants in ATG16L1 and NOD2 impair Paneth autophagy and granule secretion']]},
 {k:'M cell',rows:[['Markers','RANKL-induced; expresses GP2, lacks thick glycocalyx'],['Role','transcytoses particulate microbes and secretory IgA (SIgA) complexes into Peyer’s patches and isolated lymphoid follicles (ILFs)'],['Where','follicle-associated epithelium']]},
 {k:'Tuft cell',rows:[['Sensors','chemosensory receptors (Sucnr1 for succinate, TAS2R bitter receptors) and TRPM5'],['Role','secretes IL-25 and leukotrienes to activate type 2 innate lymphoid cells (ILC2s; IL-13), driving goblet/tuft hyperplasia (“weep and sweep”)'],['Targets','helminths and Tritrichomonas protists (von Moltke, Howitt, Gerbe, 2016)']]},
 {k:'Enterocyte',rows:[['Makes','tight junctions, polymeric immunoglobulin receptor (pIgR) for SIgA export, antimicrobial lectins and FUT2 fucosylation'],['Role','absorbs nutrients, relays barrier stress (IL-18, IL-33, thymic stromal lymphopoietin [TSLP]) and senses microbes via Toll-like receptors (TLRs)/NOD-like receptors (NLRs)'],['Where','majority of the villous and colonic epithelium']]},
 {k:'IEL',rows:[['What it is','intraepithelial lymphocyte (IEL): tissue-resident CD8αα⁺ TCRαβ and TCRγδ T cells nestled between enterocytes'],['Role','rapid cytotoxicity against stressed epithelium, epithelial repair (keratinocyte growth factor [KGF]) and barrier surveillance'],['Note','poised with granzyme and natural killer (NK) receptors; maintained by epithelial IL-15']]}];
let cellSel=0;
function scU1(n){return introPlate(n,{q:'The gut epithelium is a single cell thick facing trillions of bacteria and kilogrammes of foreign food protein. How does it keep peace?',
  belief:'Physical mucus stratification, specialised epithelial chemosensors (tuft cells) and active tolerogenic instruction by RORγt⁺ antigen-presenting cells maintain homeostasis. Microbial metabolites and enteric neurons continuously tune this balance.',
  items:['Epithelial specialists: GAPs, Paneth and tuft cells','Small intestine vs colon barrier architecture','RORγt⁺ APCs (Thetis cells) and oral tolerance','Microbial bile acids, SCFAs and SFB','ILC2/ILC3 and enteric neuro-immune circuits','Coeliac disease, IBD genetics and precision biologics'],
  art:(cx,cy)=>box(cx-90,cy-40,180,22,CAT[7],2)+box(cx-90,cy-18,180,18,CAT[2],2)+[0,1,2,3,4,5].map(i=>box(cx-90+i*30,cy,28,32,CAT[0],4)).join('')+T(cx,cy-25,'outer mucus','note mid f12')+T(cx,cy-5,'inner mucus','note mid f12')+T(cx,cy+50,'epithelium of the colon','note mid f12'),artH:140});}
function scU2(n){const c=CELL[cellSel];return explorer(n,{h:c.k,sub:'specialist cell of the gut lining',rows:c.rows,note:'The epithelium is not a passive wall: goblet cells open antigen passages, Paneth cells guard stem cells, and tuft cells taste luminal metabolites.'},{y:32});}
function scUd(n){
  const W=n?320:290,P=n?[[20,20],[20,290]]:[[22,20],[328,20]];
  const bac=(x,y,k,a)=>rod(x,y,11,4.6,a,CAT[k%2?3:6]);
  const cell=(x,y,f)=>box(FX(x),y,17,22,f,3);
  const panel=([x,y],colon)=>{let g=T(x,y+6,colon?'Colon':'Small intestine','lab start f14');
    g+=`<rect x="${x}" y="${y+16}" width="${W}" height="190" fill="#F4EFE2" stroke="${INK}"/>`;
    const N=Math.floor(W/20),x0=x+(W-N*20)/2+1;
    if(colon){g+=`<rect x="${x}" y="${y+66}" width="${W}" height="40" fill="${CAT[2]}" opacity=".45"/><rect x="${x}" y="${y+106}" width="${W}" height="38" fill="${CAT[2]}"/>`;
      for(let i=0;i<N;i++)g+=cell(x0+i*20,y+144,i%3===1?CAT[2]:CAT[0]);
      for(let i=0;i<22;i++)g+=bac(x+14+(i*47)%(W-28),y+26+(i*13)%34,i,i*50);
      for(let i=0;i<5;i++)g+=bac(x+W*.55+i*W*.09,y+80+(i%2)*12,i,i*70);
      g+=T(x+8,y+90,'outer mucus: colonised','note start f12 halo')+T(x+8,y+129,'inner MUC2: sterile','note start f12 halo');
    }else{g+=`<rect x="${x}" y="${y+100}" width="${W}" height="44" fill="${CAT[2]}" opacity=".45"/>`;
      for(let i=0;i<N;i++)g+=cell(x0+i*20,y+144,i%6===2?CAT[2]:i===N-3?CAT[1]:CAT[0]);
      for(let i=0;i<8;i++)g+=bac(x+18+(i*61)%(W-36),y+30+(i*17)%52,i,i*50);
      g+=T(x+8,y+127,'single loose mucus + RegIIIγ','note start f12 halo')+blob(FX(x0+(N-3)*20+8.5),y+184,34,14,CAT[3])+T(FX(x0+(N-3)*20-34),y+189,'M cell over a follicle','note end f12');}
    if(colon)g+=T(x+8,y+189,'lamina propria: IgA plasma cells','note start f12');
    return g;};
  let s=G('a-fade',.1,panel(P[0],false))+G('a-fade',.6,panel(P[1],true));
  const ky=P[1][1]+226,kx=n?20:22;
  const keys=[[CAT[0],'enterocyte'],[CAT[2],'goblet cell'],[CAT[1],'M cell']];
  s+=G('a-fade',1,keys.map(([f,t],i)=>box(kx+i*(n?110:130),ky,12,12,f,2)+T(kx+18+i*(n?110:130),ky+11,t,'note start f12')).join(''));
  const p=para(n?16:24,ky+38,'Bacterial density rises from ~10³–10⁴/mL in the duodenum to ~10¹¹/g in the colon. The small intestine relies on Paneth antimicrobials (RegIIIγ) and fast transit; the colon relies on a dense, sterile inner MUC2 mucus sheet. Not to scale.',n?50:92,'note start f13',17,1.2);
  return {vb:n?slim(p.y+4):wide(p.y+6),s:s+p.s};
}
function scU3(n){
  const t=wtable(n,['Site','Key cells','Functional role'],[['Peyer’s patches & ILFs','M cells, CCR6⁺ B cells, T follicular helper (Tfh), subepithelial dome (SED) dendritic cells (DCs)','induce mucosal IgA and sample particulate microbes'],['Mesenteric lymph nodes (MLNs)','RORγt⁺ APCs (Thetis), CD103⁺ DCs, naive T cells','anatomically segregated drainage: proximal MLNs favour oral tolerance, distal MLNs favour inflammation'],['Lamina propria','IgA plasma cells, CX3CR1ʰⁱ macrophages, peripheral regulatory T cells (pTregs), Th17, innate lymphoid cells (ILCs)','effector defence and IL-10-buffered quiet scavenging'],['Epithelium','IELs, tuft, goblet and Paneth cells','first-line cytolysis, chemosensing and barrier repair']],n?[[12,14],[122,16],[242,15]]:[[24,22],[210,32],[445,28]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Regional lymph-node compartmentalisation (Esterházy et al., Nature 2019): distinct gut segments drain to separate mesenteric lymph nodes with opposite tolerogenic versus inflammatory defaults.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scU4(n){
  const N=n?{a:{x:180,y:40,w:250,t:'food or commensal antigen|crosses via GAPs / M cells',f:CAT[7]},b:{x:180,y:122,w:250,t:'RORγt⁺ APC (Thetis cell)|carries it to MLN',f:CAT[0]},c:{x:180,y:204,w:250,t:'integrin αvβ8 activates TGF-β|→ RORγt⁺ Foxp3⁺ pTreg',f:CAT[1]},d:{x:180,y:286,w:250,t:'active tolerance suppresses|allergy and colitis',f:CAT[2]}}
    :{a:{x:130,y:50,w:215,t:'food or commensal antigen|crosses via GAPs / M cells',f:CAT[7]},b:{x:455,y:50,w:260,t:'RORγt⁺ APC (Thetis cell)|carries it to MLN',f:CAT[0]},c:{x:455,y:142,w:260,t:'integrin αvβ8 activates TGF-β|→ RORγt⁺ Foxp3⁺ pTreg',f:CAT[1]},d:{x:130,y:142,w:215,t:'active tolerance suppresses|allergy and colitis',f:CAT[2]}};
  let s=G('a-fade',0,flow(N,[['a','b','',{}],['b','c','',{}],['c','d','',{}]]));
  const b=bullets(n?24:30,n?344:208,[['2022 paradigm shift — RORγt⁺ APCs','Textbooks credited CD103⁺ classical DCs with inducing gut pTregs. Three 2022 Nature papers (Akagbosu/Brown; Kedmi/Littman; Lyu/Sonnenberg) showed that RORγt⁺ MHC-II⁺ APCs (Thetis cells / Janus cells) using integrin αvβ8 are the essential inducers of microbiota- and food-specific RORγt⁺ pTregs.'],
   ['Early-life window','Thetis cells peak during weaning, creating a critical developmental window for establishing lifelong tolerance to commensals and diet.'],
   ['Clinical proof','Early peanut introduction in high-risk infants cut peanut allergy by ~80% (LEAP trial, 2015), while viral infection (e.g., reovirus) can break oral tolerance and trigger coeliac-like Th1 responses.']],n?44:88,{d0:.8,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scU5(n){
  const t=wtable(n,['Microbial / dietary cue','Mechanism','Immune outcome'],[['Segmented filamentous bacteria (SFB; mouse)','triggers epithelial serum amyloid A (SAA) and endocytosis','homeostatic IL-17A/IL-22⁺ Th17 cells (Ivanov et al., 2009)'],['Clostridia / butyrate (SCFA)','histone deacetylase (HDAC) inhibition + GPR43/GPR109A signalling','expands colonic Foxp3⁺ pTregs (Atarashi et al., 2011; Arpaia et al., 2013)'],['Secondary bile acids','isoalloLCA (mitoROS/NR4A1) boosts Foxp3; 3-oxoLCA directly inhibits RORγt','tunes the Treg / Th17 balance (Hang et al., 2019; Campbell et al., 2020)'],['Tryptophan indoles','activate aryl hydrocarbon receptor (AhR)','sustains ILC3 IL-22, RegIIIγ and epithelial FUT2 fucosylation']],n?[[12,15],[124,16],[242,15]]:[[24,24],[215,34],[455,26]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Germ-free mice have underdeveloped Peyer’s patches, minimal IgA and almost no gut Th17 cells. Bacterial metabolites act as direct epigenetic and nuclear-receptor ligands for host immune cells.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scUn(n){
  const c=cards(n,[['Tuft–ILC2 “weep and sweep”','Helminths and protist succinate activate tuft cells → IL-25 → ILC2 IL-13 → stem cells differentiate into more goblet and tuft cells, expelling worms through mucus and peristalsis.'],
   ['ILC3–IL-22 barrier axis','Myeloid IL-23 and IL-1β drive RORγt⁺ ILC3s to make IL-22, inducing epithelial RegIIIγ, tight-junction repair and FUT2 fucosylation (which feeds beneficial commensals during infection).'],
   ['Enteric neuro-immune control','Cholinergic and peptidergic enteric neurons release neuromedin U (NMU; rapidly amplifying ILC2s), vasoactive intestinal peptide (VIP; tuning ILC3 IL-22 to feeding rhythms) and calcitonin gene-related peptide (CGRP; restraining excessive ILC2 inflammation).'],
   ['Macrophage IL-10 brake','Lamina propria CX3CR1ʰⁱ macrophages ingest microbes avidly yet stay non-inflammatory because continuous IL-10R signalling silences NF-κB; loss of IL-10R causes severe infantile colitis.']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scU6(n){
  const c=cards(n,[['Coeliac disease','CD4⁺ Th1 response to gluten peptides deamidated by tissue transglutaminase (tTG), which creates negatively charged anchors for human leukocyte antigen (HLA)-DQ2 or HLA-DQ8; IL-15 licences IELs to kill enterocytes.'],
   ['IBD genetics','Over 240 risk loci in inflammatory bowel disease (IBD: Crohn’s and ulcerative colitis) converge on microbial sensing (NOD2), Paneth-cell autophagy (ATG16L1), barrier integrity and IL-23 signalling (protective IL23R R381Q).'],
   ['Monogenic gut failure','Loss of FOXP3 (immune dysregulation, polyendocrinopathy, enteropathy, X-linked [IPEX]) or IL10/IL10R causes very-early-onset IBD in infancy, proving that active suppression is indispensable even against normal commensals.'],
   ['Precision biologics','Therapy now targets specific mucosal circuits: anti-tumour necrosis factor (TNF), selective anti-IL-23p19 (risankizumab), gut-selective anti-α4β7 (vedolizumab), sphingosine-1-phosphate (S1P) modulators and emerging anti-TL1A antibodies.']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scU7(n){
  const t=wtable(n,['Year','Who','Finding'],[['1911','Wells and Osborne','oral feeding induces antigen-specific systemic tolerance'],['1993','Kühn et al.','IL-10-deficient mice develop microbiota-dependent colitis'],['2009','Ivanov et al.','segmented filamentous bacteria induce gut Th17 cells'],['2012','McDole et al.','goblet cell-associated antigen passages (GAPs) deliver luminal antigen'],['2016','von Moltke; Howitt; Gerbe','tuft-cell IL-25 drives the ILC2 helminth circuit'],['2019','Hang et al.','bacterial bile-acid metabolites directly control RORγt and Foxp3'],['2022','Akagbosu; Kedmi; Lyu','RORγt⁺ APCs (Thetis cells) are essential for gut pTreg tolerance']],n?[[10,7],[62,15],[176,22]]:[[24,8],[100,26],[310,40]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
const S=[
 {p:1,title:'Keeping the peace',draw:scU1,text:"The gut balances nutrient absorption against trillions of microbes across a single-cell epithelium. Stratified mucus, chemosensory tuft cells, RORγt⁺ antigen-presenting cells and enteric neurons enforce tolerance unless invasion occurs."},
 {p:1,title:'Epithelial specialists',chips:'cell',draw:scU2,text:"The gut lining is a sensory and immunological organ. Pick a cell type to see how goblet GAPs, Paneth autophagy, M-cell GP2 and chemosensory tuft cells guard the barrier."},
 {p:1,title:'Small intestine vs colon',draw:scUd,text:"Bacterial load climbs seven orders of magnitude from duodenum to colon. The small intestine relies on Paneth antimicrobials and looser mucus; the colon builds a dense, sterile inner MUC2 barrier."},
 {p:1,title:'Compartmentalised lymphoid sites',draw:scU3,text:"Gut lymphoid sites are anatomically wired for distinct defaults: proximal mesenteric lymph nodes draining the upper small intestine favour oral tolerance, whereas distal nodes favour inflammatory clearance."},
 {p:2,title:'Oral tolerance and Thetis cells',draw:scU4,text:"Three landmark 2022 Nature studies overturned the textbook CD103⁺ DC-only view: RORγt⁺ MHC-II⁺ antigen-presenting cells (Thetis cells) using integrin αvβ8 are the essential inducers of food- and microbiota-specific RORγt⁺ pTregs."},
 {p:2,title:'Microbial metabolites as signals',draw:scU5,text:"Commensals speak directly to host transcription factors: butyrate inhibits HDACs, secondary bile acids (isoalloLCA and 3-oxoLCA) tune Foxp3 versus RORγt, and tryptophan indoles sustain AhR-driven ILC3 IL-22."},
 {p:2,title:'ILCs and neuro-immune circuits',draw:scUn,text:"Type 2 tuft–ILC2 circuits expel helminths while Type 3 ILC3–IL-22 circuits repair epithelia. Enteric neurons release NMU, VIP and CGRP to coordinate innate lymphocytes with feeding and infection."},
 {p:3,title:'When balance fails',draw:scU6,text:"Coeliac disease arises from tTG-deamidated gluten on HLA-DQ2/DQ8, while IBD genetics point to NOD2, Paneth ATG16L1 autophagy and IL-23 — directly guiding modern α4β7, IL-23p19 and TL1A biologics."},
 {p:3,title:'Primary milestones',draw:scU7,text:"From early oral-tolerance experiments to GAPs, tuft cells, bile-acid nuclear signalling and RORγt⁺ Thetis cells, gut immunology has become one of the fastest-moving frontiers in the field."}];
const CHIPS={cell:{list:CELL.map(v=>v.k),get:()=>cellSel,set:k=>cellSel=k}};
