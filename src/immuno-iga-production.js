/*META
{"title":"How IgA Is Made","eyebrow":"Immunology · an animated primer","h1":"Making an antibody for the body's wet surfaces, and carrying it there","parts":["Where it starts","Homing and transport","Forms and species"],"foot":"Research-grade primer (Pass 2: primary literature and current debates). Diagrams are schematic; quantitative estimates vary across human and mouse studies.","description":"Peyer's patch subepithelial dome choreography, T-dependent vs T-independent IgA debates, retinoic acid homing, cryo-EM structure of secretory IgA, pIgR transcytosis, bacterial IgA1 proteases, and mouse vs human biology."}
META*/
const ROUTE=[
 {k:'T-dependent (PP GCs)',rows:[['Where','chronic germinal centres (GCs) of Peyer’s patches (PPs) and mesenteric lymph nodes (MLNs)'],['Signals','CD40L and IL-21 from T follicular helper (Tfh) cells (many converted from Foxp3⁺ regulatory T cells [Tregs]), plus transforming growth factor-β (TGF-β) activated by dendritic-cell (DC) integrin αvβ8'],['Antibody','heavily mutated, affinity-matured; clonally expanded'],['Active debate','drives high-affinity IgA against mucus-dwelling and invasive bacteria, toxins and oral vaccines']]},
 {k:'T-independent (ILF / LP)',rows:[['Where','isolated lymphoid follicles (ILFs); whether in situ switching occurs in the lamina propria (LP) is actively contested'],['Signals','B-cell activating factor (BAFF) and a proliferation-inducing ligand (APRIL) from DCs, stromal and epithelial cells (via TACI/BCMA), plus TGF-β and Toll-like receptor (TLR)/inducible nitric oxide synthase (iNOS) cues'],['Antibody','low somatic hypermutation; often polyreactive across diverse commensals'],['Active debate','repertoire sequencing (Bunker et al., 2017) suggests most homeostatic commensal-binding IgA is polyreactive and T-independent']]}];
let routeSel=0;
function scA1(n){return introPlate(n,{q:'The gut, airways and glands are the body’s largest exposed surfaces. How does antibody get to the outside of them?',
  belief:'Humans synthesise roughly 3–5 grams of IgA per day — more than all other antibody classes combined. B cells primed in gut-associated lymphoid tissue imprint mucosal homing receptors, settle in the lamina propria as long-lived dimeric IgA plasma cells, and export IgA across epithelia via the polymeric immunoglobulin receptor (pIgR).',
  items:['Peyer’s patches and the subepithelial dome','T-dependent vs T-independent IgA debates','Retinoic acid and mucosal homing','Cryo-EM dimer structure and pIgR transcytosis','IgA1, IgA2 and bacterial IgA1 proteases','Microbial control, mouse and human'],
  art:(cx,cy)=>[-1,1].map(d=>`<path d="M${cx+d*16} ${cy} H${cx+d*50} M${cx+d*50} ${cy} l${d*26} -24 M${cx+d*50} ${cy} l${d*26} 24" stroke="${BLUE}" stroke-width="7" stroke-linecap="round" fill="none"/>`).join('')+`<circle cx="${cx}" cy="${cy}" r="11" fill="${CAT[2]}" stroke="${INK}"/>`+T(cx,cy+30,'J chain','note mid f12'),artH:130});}
function scA2(n){
  const N=n?{m:{x:180,y:40,w:240,t:'M cell (GP2⁺) transcytoses|luminal microbes and particles',f:CAT[0]},d:{x:180,y:122,w:240,t:'subepithelial dome (SED):|DC αvβ8 activates TGF-β',f:CAT[1]},b:{x:180,y:204,w:240,t:'CCR6⁺ B cells switch to IgA|before entering PP GCs',f:CAT[2]},l:{x:180,y:286,w:240,t:'plasmablasts exit via|efferent lymph',f:CAT[3]}}
    :{m:{x:110,y:60,w:180,t:'M cell (GP2⁺) samples|luminal microbes',f:CAT[0]},d:{x:330,y:60,w:184,t:'SED: DC integrin αvβ8|activates latent TGF-β',f:CAT[1]},b:{x:535,y:60,w:176,t:'CCR6⁺ B cells switch|to IgA before PP GCs',f:CAT[2]},l:{x:535,y:152,w:176,t:'plasmablasts exit|via lymph',f:CAT[3]}};
  let s=G('a-fade',0,flow(N,[['m','d','',{}],['d','b','',{}],['b','l','',{}]]));
  const b=bullets(n?24:30,n?344:212,[['M cells and GP2','Differentiated under stromal RANKL, M cells lack thick mucus and use glycoprotein 2 (GP2) to capture FimH⁺ bacteria and pass them into the subepithelial dome (SED).'],
   ['SED choreography','Activated B cells upregulate CCR6 and migrate towards epithelial CCL20 into the SED, where CD11b⁺/CD103⁺ DCs activate latent TGF-β via integrin αvβ8 and initiate IgA switching (Reboldi et al., 2016).'],
   ['Treg-to-Tfh plasticity','In Peyer’s patches, Foxp3⁺ T cells can downregulate Foxp3 and become Bcl6⁺ Tfh cells that sustain chronic microbiota-driven germinal centres (Tsuji et al., 2009).']],n?44:88,{d0:.6,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scA3(n){const c=ROUTE[routeSel];return explorer(n,{h:c.k,sub:'route to IgA switching',rows:c.rows,note:'Both routes depend on activation-induced cytidine deaminase (AID) and germline α-switch transcription driven by TGF-β/SMAD3–4. Unlike systemic GCs, PP GCs stay chronically active and select both affinity-matured and polyreactive clones (Nowosad et al., 2020).'},{y:32});}
function scA4(n){
  const N=n?{a:{x:180,y:40,w:240,t:'primed in PP or MLN|with retinoic acid',f:CAT[0]},b:{x:180,y:120,w:240,t:'efferent lymph, thoracic|duct and blood',f:CAT[6]},c:{x:180,y:200,w:240,t:'lamina propria or gland:|long-lived IgA plasma cell',f:CAT[1]}}
    :{a:{x:110,y:60,w:174,t:'primed in PP or MLN|with retinoic acid',f:CAT[0]},b:{x:320,y:60,w:184,t:'efferent lymph, thoracic|duct and blood',f:CAT[6]},c:{x:532,y:60,w:174,t:'lamina propria or gland:|IgA plasma cell',f:CAT[1]}};
  let s=G('a-fade',0,flow(N,[['a','b','',{}],['b','c','',{}]]));
  const b=bullets(n?24:30,n?260:124,[['Retinoic acid imprinting','RALDH2⁺ gut DCs convert dietary vitamin A into all-trans retinoic acid, inducing integrin α4β7 and CCR9 on B and T cells. Vitamin A deficiency collapses small-intestinal IgA.'],
   ['Regional postal codes','α4β7 binds MAdCAM-1 on gut venules. CCR9–CCL25 directs cells to the small intestine; CCR10–CCL28 and GPR15 guide homing to the colon and distant mucosae.'],
   ['Entero-mammary axis and longevity','During lactation, mammary epithelia upregulate CCL28 and MAdCAM-1, recruiting gut-primed IgA plasmablasts. Human gut IgA plasma cells can persist for decades (Landsverk et al., 2017).']],n?44:88,{d0:.6,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scA5(n){
  const x0=n?20:30,x1=n?340:610,y0=70,y1=190,mid=(x0+x1)/2;
  const cellW=(x1-x0)/3;
  let s=G('a-fade',0,[0,1,2].map(i=>box(x0+i*cellW,y0,cellW-3,y1-y0,CAT[0],6)).join('')+T(x0,y0-34,'gut lumen and mucus','note start f13')+T(x0,y1+44,'lamina propria','note start f13'));
  const dim=(x,y)=>[-1,1].map(d=>`<path d="M${x+d*3} ${y} h${d*10} l${d*8} -7 M${x+d*13} ${y} l${d*8} 7" stroke="${BLUE}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`).join('')+`<circle cx="${x}" cy="${y}" r="3.6" fill="${CAT[2]}" stroke="${INK}"/>`;
  s+=G('a-fade',.4,dim(mid,y1+36)+badge(mid+38,y1+36,1));
  s+=G('a-fade',.7,arw(mid,y1+24,mid,y1-26)+badge(mid+20,y1-12,2));
  s+=G('a-fade',1,`<circle cx="${mid}" cy="${(y0+y1)/2}" r="26" fill="#F4EFE2" stroke="${INK}"/>`+dim(mid,(y0+y1)/2)+badge(mid+38,(y0+y1)/2,3));
  s+=G('a-fade',1.3,arw(mid,y0+28,mid,y0-14)+dim(mid,y0-28)+badge(mid+38,y0-28,4));
  const b=bullets(n?24:30,y1+86,[['Asymmetric boomerang dimer','Cryo-electron microscopy (cryo-EM; Kumar et al.; Wang et al., 2020) shows two IgA Fc regions bent ~110–120° around the J chain, with four antigen-binding (Fab) arms splayed to one side; human secretions also contain tetramers.'],
   ['pIgR capture','The polymeric immunoglobulin receptor (pIgR) on the basolateral membrane binds the J-chain–Fc interface; its five Ig-like domains (D1–D5) wrap diagonally across the dimer. Pentameric IgM uses the same receptor.'],
   ['Transcytosis','The complex crosses the enterocyte in vesicles; IgA can even neutralise viruses such as rotavirus inside endosomes en route.'],
   ['Secretory component (SC)','Apical cleavage releases secretory IgA (SIgA) still wrapped in heavily glycosylated SC, which resists luminal proteases and tethers SIgA to mucins.']],n?44:88,{d0:1.5,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scA6(n){
  const t=wtable(n,['','IgA1','IgA2'],[['Hinge','19-residue Pro-rich hinge with O-glycans','short 6-residue hinge, no O-glycans'],['Bacterial IgA1 proteases','cleaved by ZmpA/IgA1P','resistant'],['Serum','~85–90% of serum IgA (mostly monomer)','~10–15%'],['Secretions','dominates airways, tears, upper gut','up to ~50–60% in colon; induced by APRIL and bacterial cues']],n?[[12,13],[122,16],[240,15]]:[[24,24],[220,28],[430,26]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Mucosal pathogens including Streptococcus pneumoniae (ZmpA), Neisseria meningitidis, N. gonorrhoeae and Haemophilus influenzae secrete specific IgA1 proteases. Cleavage leaves monovalent Fab fragments coating the bacterium, sterically blocking intact IgA2 and IgG from binding.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scA7(n){
  const c=cards(n,[['Microbial drive','Germ-free mice have tiny Peyer’s patches and minimal IgA; colonisation rapidly restores production, and dietary fibre fermentation (butyrate, acetate) boosts B-cell metabolism and IgA class switching.'],
   ['Plasma-cell survival niches','Intestinal IgA plasma cells depend on APRIL and IL-6 from stromal and myeloid neighbours, plus Blimp-1 and XBP1; human biopsies show clones surviving >10 years.'],
   ['Metabolic coupling','Active IgA secretion requires heavy ER expansion and autophagy (Atg5) to handle unfolded-protein stress; fasting or malnutrition rapidly shrinks PP B-cell pools.'],
   ['Systemic vs mucosal pools','Bone-marrow plasma cells make monomeric serum IgA1, whereas gut-primed plasma cells make J-chain⁺ polymeric IgA; recent repertoire work shows surprising clonal sharing between the two.']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scA8(n){
  const t=wtable(n,['','Mouse','Human'],[['IgA genes','one (Igha; allele polymorphisms exist)','two: IGHA1 and IGHA2 (downstream of IGHG2/4)'],['IgA in blood','mostly dimers and higher polymers','mostly monomeric IgA1'],['Liver-to-bile route','major: hepatocytes express pIgR','minor: pIgR sits on bile-duct cholangiocytes, not hepatocytes'],['Myeloid receptor FcαRI (CD89)','absent (no Fcar gene in mice)','expressed on neutrophils, monocytes, eosinophils and Kupffer cells']],n?[[12,14],[122,16],[238,16]]:[[24,26],[230,28],[430,28]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Because mice lack both IgA1/IgA2 subclass division and FcαRI (CD89), mouse models cannot capture IgA1 protease evasion or FcαRI-driven neutrophil activation without humanised transgenics.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scA9(n){
  const t=wtable(n,['Year','Who','Finding'],[['1959','Heremans et al.','IgA purified from human serum'],['1965','Tomasi et al.','secretory IgA is dimeric and carries an extra secretory component'],['1971','Craig and Cebra','Peyer’s patches are enriched for IgA plasma-cell precursors'],['1984','Mostov, Friedlander and Blobel','pIgR sequence reveals secretory component as its cleaved ectodomain'],['2016','Reboldi et al.','CCR6⁺ B cells receive DC αvβ8-activated TGF-β in the PP subepithelial dome'],['2017','Bunker et al.','natural polyreactive IgA binds most gut commensals T-independently'],['2020','Kumar et al.; Wang et al.','cryo-EM structures of dimeric and secretory IgA with J chain and SC']],n?[[10,7],[62,15],[176,22]]:[[24,8],[100,28],[320,38]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
const S=[
 {p:1,title:'Antibody for wet surfaces',draw:scA1,text:"Humans make roughly 3–5 grams of IgA every day, more than all other antibody classes combined. It is assembled beneath mucosal epithelia as J-chain-linked polymers and actively pumped across into the mucus."},
 {p:1,title:'Subepithelial dome choreography',draw:scA2,text:"Antigen enters Peyer’s patches through GP2⁺ M cells. Activated B cells upregulate CCR6 to enter the subepithelial dome, where dendritic-cell integrin αvβ8 activates latent TGF-β and starts IgA switching before germinal-centre entry."},
 {p:1,title:'Two routes and an active debate',chips:'route',draw:scA3,text:"IgA switching occurs both in chronic Peyer’s patch germinal centres and through T-independent BAFF/APRIL pathways. Modern repertoire sequencing shows that both affinity-matured and polyreactive IgA coexist and serve distinct ecological roles."},
 {p:2,title:'Retinoic acid and mucosal homing',draw:scA4,text:"Gut dendritic cells convert dietary vitamin A into retinoic acid, imprinting α4β7 and CCR9 on leaving plasmablasts so they return through the blood to the gut wall. During lactation, CCL28 redirects gut-primed cells to the mammary gland."},
 {p:2,title:'Boomerang dimer and transcytosis',draw:scA5,text:"Cryo-EM solved secretory IgA as an asymmetric ~110–120° boomerang dimer bridged by the J chain, with pIgR wrapping diagonally across it. After transcytosis, apical cleavage leaves the heavily glycosylated secretory component attached."},
 {p:3,title:'IgA1, IgA2 and bacterial proteases',draw:scA6,text:"Human IgA1 has a long O-glycosylated hinge cleaved by specific IgA1 proteases from Streptococcus pneumoniae, Neisseria and Haemophilus. The Fab fragments left on the bacterial surface can sterically shield the microbe from intact IgA2 and IgG."},
 {p:3,title:'Microbial and niche control',draw:scA7,text:"Gut IgA output is tightly coupled to the microbiota, short-chain fatty acids, vitamin A and stromal APRIL/IL-6 niches, where individual human IgA plasma-cell clones can survive for more than a decade."},
 {p:3,title:'Mice and people',draw:scA8,text:"Mice have a single IgA gene, polymeric serum IgA, hepatocyte pIgR transport into bile, and no FcαRI (CD89). Humans have two subclasses, monomeric serum IgA1 and myeloid FcαRI, so species caveats matter."},
 {p:3,title:'Primary milestones',draw:scA9,text:"From the biochemical isolation of IgA and pIgR to the 2016–2020 single-cell, repertoire and cryo-EM studies, IgA production has emerged as a finely choreographed mucosal system rather than a simple variant of IgG switching."}];
const CHIPS={route:{list:ROUTE.map(v=>v.k),get:()=>routeSel,set:k=>routeSel=k}};
