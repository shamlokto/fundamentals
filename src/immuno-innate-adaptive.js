/*META
{"title":"Innate Instructs Adaptive","eyebrow":"Immunology · an animated primer","h1":"How innate sensing, inflammasomes and dendritic-cell niches license adaptive immunity","parts":["The problem","Pattern recognition","Dendritic cells","Three signals"],"foot":"Research-grade primer (Pass 2: primary literature and current debates). Receptor lists and DC taxonomy reflect modern single-cell and structural studies.","description":"Innate licensing of adaptive immunity, PRR families, cGAS-STING nuclear tethering and bacterial CBASS origins, GSDMD and NINJ1 pyroptosis, non-canonical inflammasomes, modern DC subsets (cDC2A/B, DC3, mregDC, Thetis), and spatial lymph-node choreography."}
META*/
const PRRS=[
 {k:'TLRs, surface',h:'Toll-like receptors on the plasma membrane',rows:[['Examples','TLR2 (with TLR1 or TLR6), TLR4 (with MD-2 and CD14), TLR5'],['Ligands','tri-/diacylated bacterial lipoproteins, lipopolysaccharide (LPS) lipid A, flagellin'],['Adaptor','MyD88 (TIRAP/MAL); TLR4 moves to endosomes to engage TRIF (TRAM)'],['Output','NF-κB, MAPK and (from endosomal TLR4–TRIF) IRF3 / type I interferon (IFN)']]},
 {k:'TLRs, endosomal',h:'Nucleic-acid sensing TLRs in endosomes',rows:[['Examples','TLR3, TLR7, TLR8, TLR9 (chaperoned from ER by UNC93B1)'],['Ligands','dsRNA (TLR3); ssRNA breakdown products (TLR7/8); unmethylated CpG DNA (TLR9)'],['Safeguard','proteolytic cleavage in endolysosomes + UNC93B1 sorting prevent self-nucleic-acid autoimmunity'],['Output','IRF7/IRF3 type I interferons and inflammatory cytokines']]},
 {k:'CLRs',h:'C-type lectin receptors',rows:[['Examples','Dectin-1 (CLEC7A), Dectin-2, Mincle (CLEC4E), DNGR-1 (CLEC9A)'],['Ligands','fungal β-glucans and mannans, mycobacterial trehalose dimycolate, necrotic F-actin (DNGR-1)'],['Adaptor','hemITAM / FcRγ → Syk → CARD9–BCL10–MALT1 (or Syk–NOX2 for DNGR-1)'],['Output','IL-1β, IL-6 and IL-23 (Th17 bias); DNGR-1 drives cross-presentation']]},
 {k:'NLRs & Guard',h:'Cytosolic NLRs and guard sensors',rows:[['Examples','NOD-like receptors (NLRs): NOD1/2, NAIP–NLRC4, NLRP3, NLRP1; Pyrin'],['Ligands','muropeptides (NODs); type III secretion system (T3SS)/flagellin (NAIP–NLRC4); K⁺ efflux/dTGN (NLRP3); viral proteases (NLRP1); RhoA inactivation (Pyrin)'],['Adaptor','RIPK2 (NODs); apoptosis-associated speck-like protein (ASC) speck → caspase-1 (canonical) or caspase-4/5/11 (non-canonical LPS)'],['Output','IL-1β/IL-18 maturation + Gasdermin D (GSDMD) pore formation and NINJ1 membrane rupture']]},
 {k:'RLRs',h:'RIG-I-like receptors in the cytosol',rows:[['Examples','RIG-I, MDA5, LGP2'],['Ligands','5′-triphosphate/diphosphate short dsRNA (RIG-I); long dsRNA filaments & modified mRNA (MDA5)'],['Adaptor','CARD–CARD oligomerisation on mitochondrial MAVS filaments'],['Output','TBK1–IRF3 type I and III interferons']]},
 {k:'cGAS–STING',h:'Cytosolic DNA sensing & bacterial origins',rows:[['Sensor','cyclic GMP–AMP synthase (cGAS; tethered to nuclear nucleosome acidic patches to prevent self-DNA activation)'],['Second messenger','2′3′-cGAMP binds ER-resident stimulator of interferon genes (STING), driving Golgi trafficking and TBK1–IRF3 activation'],['Evolution','evolved from bacterial anti-phage cyclic oligonucleotide-based antiphage signalling systems (CBASS; alongside bacterial gasdermins and TIR domains)'],['Output','type I interferons, autophagy and senescence signalling']]}];
let prrSel=0;
function scA1(n){return introPlate(n,{q:'How does a naive T cell know that a peptide comes from a pathogen rather than harmless self or food?',
  belief:'A naive T cell cannot judge danger from peptide sequence alone. Innate sensors — from Toll-like receptors (TLRs) and cGAS–STING to guard inflammasomes — activate specialised dendritic-cell (DC) subsets, which migrate to distinct lymph-node (LN) niches and deliver signals 1, 2 and 3.',
  items:['Signals 1, 2 and 3','PRRs, cGAS–STING and guard sensors','Canonical & non-canonical inflammasomes (GSDMD, NINJ1)','Modern DC taxonomy (cDC1/2A/2B, DC3, mregDC, Thetis)','Migration, XCL1–XCR1 and spatial choreography','Mouse vs human innate differences'],
  art:(cx,cy)=>blob(cx-60,cy,34,26,PAL.lilac)+T(cx-60,cy+4,'DC','lab mid f13')+blob(cx+60,cy,26,26,PAL.blue)+T(cx+60,cy+4,'T','lab mid f13')
    +arw(cx-24,cy-8,cx+32,cy-8,{w:1.4})+arw(cx-24,cy+4,cx+32,cy+4,{w:1.4})+arw(cx-24,cy+16,cx+32,cy+16,{w:1.4})
    +T(cx,cy-38,'signals 1, 2, 3','note mid f12'),artH:120});}
function scA2(n){
  const W=n?360:640, cw=n?122:170, lx=n?12:40, rx=W-(n?12:40)-cw, top=28, h=196, ys=[96,146,196];
  let s=G('a-fade',0,box(lx,top,cw,h,PAL.lilac,14)+box(rx,top,cw,h,PAL.blue,14)
    +T(lx+cw/2,top+26,n?'DC':'dendritic cell','cname mid')+T(rx+cw/2,top+26,n?'naive T':'naive T cell','cname mid'));
  const L=['peptide–MHC','CD80 / CD86',n?'IL-12, IL-6':'IL-12, IL-6, IFN-I'], R=['TCR','CD28',n?'cytokine R':'cytokine receptor'],
    Q=['which antigen','is it licensed?','what effector class'];
  ys.forEach((y,i)=>{const d=(.4+i*.4).toFixed(1), x1=lx+cw, x2=rx;
    s+=G('a-fade',d,T(lx+cw/2,y+4,L[i],'mono mid f12')+T(rx+cw/2,y+4,R[i],'mono mid f12')
      +arw(x1+4,y,x2-4,y,{w:1.6,blue:i==2,dash:i==2?'5 4':0})+badge(n?(x1+x2)/2:x1+22,y-16,String(i+1))
      +(n?'':T(x1+36,y-12,Q[i],'note start f12')));});
  s+=G('a-fade',1.6,T(W/2,top+h+22,n?'dashed: soluble cytokine signal':'1 and 2 require immunological synapse contact; 3 is secreted (dashed)','note mid f12'));
  const it=[['Signal 1: specificity','Peptide–major histocompatibility complex (MHC) engages the T-cell receptor (TCR). Without costimulation (or with coinhibitors PD-L1/CTLA-4), signal 1 drives anergy or peripheral regulatory T-cell (Treg) induction.'],
   ['Signal 2: innate licensing','Pattern-recognition receptor (PRR) activation raises CD80/CD86 (binding CD28) and CD40. CD4 helper T cells further license conventional type 1 dendritic cells (cDC1) via CD40L–CD40 to cross-prime CD8 T cells.'],
   ['Signal 3: effector class','DC cytokines (IL-12, IL-6, IL-23, transforming growth factor-β [TGF-β], type I interferon [IFN]) plus tissue metabolites (retinoic acid) instruct transcription-factor fate and tissue homing.']];
  const b=bullets(n?24:30,top+h+52,it,n?44:88,{d0:.6,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scA3(n){
  const rows=[['1973','Steinman and Cohn','identify dendritic cells in mouse spleen'],
   ['1989','Janeway','predicts germline pattern-recognition receptors (PRRs)'],
   ['1996–98','Lemaitre/Hoffmann; Medzhitov; Poltorak/Beutler','Toll defends flies; human TLR4 activates NF-κB; Tlr4 senses LPS'],
   ['2013','Sun, Wu, Chen et al.','identify cGAS and 2′3′-cGAMP as the cytosolic DNA sensor'],
   ['2015','Shi et al.; Kayagaki et al.','Gasdermin D (GSDMD) cleavage executes pyroptotic pore formation'],
   ['2021','Kayagaki et al.','NINJ1 mediates active plasma-membrane rupture after GSDMD pores']];
  const t=wtable(n,['Year','Who','Finding'],rows,n?[[10,7],[64,14],[174,22]]:[[24,8],[96,24],[300,38]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Steinman, Beutler and Hoffmann shared the 2011 Nobel Prize. Subsequent discoveries showed that cGAS–STING, gasdermins and TIR domains originated in bacterial anti-phage defence systems.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scA4(n){
  const c=PRRS[prrSel];
  return explorer(n,{h:c.h,sub:c.k,rows:c.rows,note:'Innate sensing combines direct pathogen-associated molecular pattern (PAMP) detection (TLRs, CLRs, RLRs, cGAS) with guard / effector-triggered sensing of pathogen virulence (NLRP1, Pyrin).'},{y:32});
}
function scA5(n){
  const W=n?360:640, x1=n?20:40, x2=W-(n?20:40), my=n?70:70;
  let s=G('a-fade',0,membraneBand(x1,x2,my,16,{sides:['outside','cytoplasm']}));
  const surf=n?['TLR2','TLR4','TLR5']:['TLR1–TLR2','TLR2–TLR6','TLR4','TLR5'];
  surf.forEach((t,i)=>{const x=x1+60+i*((x2-x1-120)/(surf.length-1));
    s+=G('a-pop',(.3+i*.15).toFixed(2),box(x-6,my-26,12,52,PAL.teal,3)+T(x,my-34,t,'mono mid f11 halo'));});
  const ex=n?180:320, ey=my+(n?122:124), er=n?58:66;
  s+=G('a-fade',.8,`<circle cx="${ex}" cy="${ey}" r="${er}" fill="#F3EEE2" stroke="${INK}" stroke-width="1.4"/>`+T(ex,ey+er+18,'endosome (UNC93B1-sorted)','note mid f12'));
  ['TLR3','TLR7','TLR8','TLR9'].forEach((t,i)=>{const a=Math.PI*(1.2+i*.2), bx=ex+er*Math.cos(a), by=ey+er*Math.sin(a),
      deg=FX(a*180/Math.PI+90), lx=ex+(i%2?24:-24), ly=ey-(i<2?8:-12);
    s+=G('a-pop',(1+i*.12).toFixed(2),`<rect x="${FX(bx-4)}" y="${FX(by-11)}" width="8" height="22" rx="2" fill="${PAL.teal}" stroke="${INK}" stroke-width=".8" transform="rotate(${deg} ${FX(bx)} ${FX(by)})"/>`
      +T(lx,ly,t,'mono mid f11'));});
  s+=G('a-fade',1.4,T(ex,ey+36,'nucleic acids','note mid f12'));
  const b=bullets(n?24:30,ey+er+44,[['Surface vs endosomal duality','TLR4 signals via MyD88 at the plasma membrane, then is endocytosed via CD14 to signal via TRIF for type I IFN — a classic example of compartmentalised signalling.'],
   ['Self-nucleic-acid safeguards','Endosomal TLRs require UNC93B1 trafficking and endolysosomal protease cleavage; similarly, nuclear cGAS is locked onto nucleosome acidic patches so chromosomal DNA cannot trigger autoimmunity.']],n?44:88,{d0:1.6,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scA6(n){
  const N=n?{a:{x:95,y:40,w:160,t:'priming (TLR/NF-κB):|NLRP3 & pro-IL-1β',f:PAL.teal},b:{x:95,y:130,w:160,t:'K⁺ efflux / dTGN +|NEK7 licensing',f:CAT[5]},
      c:{x:265,y:40,w:160,t:'non-canonical:|casp-4/5/11 binds LPS',f:PAL.teal},d:{x:265,y:220,w:170,t:'ASC speck + casp-1|cleaves GSDMD',f:PAL.lilac},
      e:{x:180,y:310,w:230,t:'GSDMD pores → IL-1β/18|& NINJ1 lysis',f:PAL.gold}}
    :{a:{x:115,y:60,w:175,t:'priming (TLR/NF-κB):|NLRP3 & pro-IL-1β',f:PAL.teal},b:{x:115,y:170,w:175,t:'K⁺ efflux / dTGN +|NEK7 licensing',f:CAT[5]},
      c:{x:330,y:60,w:180,t:'non-canonical:|casp-4/5/11 binds LPS',f:PAL.teal},d:{x:335,y:170,w:195,t:'ASC speck + casp-1|cleaves GSDMD',f:PAL.lilac},
      e:{x:548,y:170,w:145,t:'GSDMD pores →|IL-1β/18 & NINJ1',f:PAL.gold}};
  const E=[['a','b',''],['b','d',''],['c','d',''],['d','e','']];
  let s=G('a-fade',0,flow(N,E));
  const b=bullets(n?24:30,n?370:240,[['GSDMD pores and NINJ1 rupture','Caspase-1 (or cytosolic LPS-sensing caspase-4/5 in humans, caspase-11 in mice) cleaves Gasdermin D (GSDMD). The N-terminal fragment forms ~21 nm membrane pores releasing mature IL-1β/IL-18; NINJ1 then actively ruptures the plasma membrane to release large damage-associated molecular patterns (DAMPs).'],
   ['Hyperactivation without death','Dendritic cells can form sub-lytic GSDMD pores to secrete IL-1β while staying alive to migrate and prime T cells — decoupling cytokine release from pyroptotic death.']],n?44:88,{d0:1,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scA7(n){
  const rows=[['cDC1 (IRF8/BATF3)','CD8α⁺ / CD103⁺; XCR1, CLEC9A','CD141; XCR1, CLEC9A','cross-presentation, IL-12, Th1/CD8'],
   ['cDC2A / cDC2B','T-bet⁺ (2A) vs RORγt⁺ (2B); SIRPα','CD1c⁺ (2A/2B); IRF4','CD4 priming (Th2, Th17, Tfh)'],
   ['DC3 & mregDC','inflammatory CD14⁺ (DC3); LAMP3⁺CCR7⁺','CD14⁺CD163⁺ (DC3); mregDC','inflammatory priming / tumour-tissue regulation'],
   ['pDC & Thetis','Siglec-H⁺ pDC; RORγt⁺ Thetis (gut)','CD123⁺CD303⁺ pDC; RORγt⁺ APCs','type I IFN (pDC); gut pTreg tolerance (Thetis)']];
  const t=n?wtable(n,['Subset','Mouse / human','Main job'],rows.map(r=>[r[0],r[1]+' / '+r[2],r[3]]),[[10,9],[92,20],[234,15]],{y0:30,R:354})
    :wtable(n,['Subset','Mouse','Human','Main job'],rows,[[24,14],[145,22],[320,18],[455,22]],{y0:30,R:620});
  const p=para(n?16:24,t.y+14,'Single-cell RNA-seq overturned the simple 4-subset textbook table: cDC2 splits into T-bet⁺ (2A) and RORγt⁺ (2B) states, DC3 arises from a separate monocyte-DC branch, mature regulatory DCs (mregDCs) represent a conserved CCR7⁺ regulatory state, plasmacytoid DCs (pDCs) make type I IFN, and RORγt⁺ Thetis cells govern gut tolerance.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scA8(n){
  const N=n?{a:{x:180,y:40,w:240,t:'immature DC in tissue',f:PAL.lilac},b:{x:180,y:120,w:240,t:'PRR / guard sensing',f:PAL.teal},
      c:{x:180,y:200,w:240,t:'mature DC (CCR7⁺)',f:PAL.lilac},d:{x:180,y:280,w:240,t:'LN niche: cDC1 deep /|cDC2 outer T zone',f:PAL.blue}}
    :{a:{x:80,y:80,w:130,t:'immature DC|in tissue',f:PAL.lilac},b:{x:220,y:80,w:115,t:'PRR / guard|sensing',f:PAL.teal},
      c:{x:355,y:80,w:115,t:'mature DC|(CCR7⁺)',f:PAL.lilac},d:{x:550,y:80,w:145,t:'LN niche: cDC1 deep|cDC2 outer T zone',f:PAL.blue}};
  const E=n?[['a','b',''],['b','c',''],['c','d','CCR7 → CCL19/21',{side:1}]]:[['a','b',''],['b','c',''],['c','d','CCR7 →|CCL19/21',{side:-1}]];
  let s=G('a-fade',0,flow(N,E));
  return P8B(n,s);
}
function P8B(n,s){
  const rows=[['Antigen uptake & MARCH1','high (MHC-II ubiquitinated)','low (MARCH1 off → stable MHC-II)'],['CD80, CD86, CD40','low','high'],['CCR7 & metabolic shift','absent; oxidative','present; glycolytic burst']];
  const t=wtable(n,['','Immature','Mature'],rows,n?[[16,18],[162,12],[252,13]]:[[30,24],[260,20],[430,24]],{y0:n?330:150,d0:.8,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Spatial choreography in the lymph node: cDC2s position near the T–B border via EBI2 to prime CD4 T cells, while cDC1s occupy the deep paracortex where activated CD8 T cells secrete XCL1 to recruit XCR1⁺ cDC1s and integrate CD40L help.',n?50:92,'note start f13',17,1.2);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:s+t.s+p.s};
}
const POL=[
 {k:'IL-12',h:'Th1',rows:[['Made by','cDC1 (IRF8⁺) after TLR/MyD88 or Toxoplasma/bacterial cues'],['Master factor','T-bet (STAT4, STAT1)'],['Cytokine','IFN-γ'],['Role','macrophage activation and CD8 licensing against intracellular pathogens']]},
 {k:'IL-4 / TSLP',h:'Th2',rows:[['Made by','epithelia (thymic stromal lymphopoietin [TSLP], IL-33, IL-25) licensing cDC2 + early basophil/type 2 innate lymphoid cell (ILC2) IL-4'],['Master factor','GATA3 (STAT6)'],['Cytokines','IL-4, IL-5, IL-13'],['Role','helminth expulsion and barrier repair; drives allergy']]},
 {k:'IL-6 + TGF-β / IL-23',h:'Th17 (homeostatic vs pathogenic)',rows:[['Split','TGF-β1 + IL-6 → barrier IL-10⁺ Th17; IL-1β + IL-6 + IL-23 → pathogenic granulocyte–macrophage colony-stimulating factor (GM-CSF)⁺/IFN-γ⁺ Th17'],['Made by','cDC2 after CLR/CARD9 or microbial adhesion cues'],['Master factor','RORγt (STAT3)'],['Role','neutrophil recruitment and epithelial antimicrobial peptides (AMPs) against fungi and extracellular bacteria']]},
 {k:'TGF-β (αvβ8) + RA',h:'induced peripheral Treg (pTreg)',rows:[['Made by','RORγt⁺ Thetis cells and tolerogenic gut DCs activating latent TGF-β via integrin αvβ8 with retinoic acid (RA)'],['Master factor','Foxp3 (and RORγt in gut commensal pTregs; STAT5)'],['Cytokines','IL-10, TGF-β'],['Role','active oral and microbiota tolerance']]},
 {k:'IL-6 / IL-12 + ICOSL',h:'T follicular helper (Tfh)',rows:[['Species','IL-6 + IL-21 in mice; IL-12 + TGF-β/Activin A also strong in humans'],['Made by','outer-T-zone cDC2s, then sustained by cognate B cells via ICOSL–ICOS'],['Master factor','Bcl6 (STAT3/STAT4)'],['Role','germinal-centre selection and affinity maturation']]}];
let polSel=0;
function scA9(n){const c=POL[polSel];return explorer(n,{h:c.h,sub:'signal 3: '+c.k,rows:c.rows,note:'Real in vivo CD4 responses form a transcriptional continuum shaped by tissue cytokines and metabolites rather than rigid binary bins.'},{y:32});}
function scA10(n){
  const items=[['Divergent TLR & caspase sets','Humans have functional TLR10 and caspase-4/5; mice lack functional TLR10, have TLR11/12/13 (sensing Toxoplasma profilin and bacterial 23S rRNA) and use caspase-11.'],['TLR8 & human B-cell TLR4','Human TLR8 is a primary ssRNA sensor in monocytes/myeloid DCs (weak in mice); conversely, mouse B cells respond briskly to LPS via TLR4, whereas human B cells express minimal TLR4.'],
   ['DC subsets & CD141/CD1c','Surface markers differ across species (plate 7), and human blood contains distinct DC3 populations; conserved transcriptional programmes (IRF8, IRF4, XCR1, CLEC9A) are the reliable cross-species bridge.'],['Laboratory mouse caveat','Specific-pathogen-free (SPF) lab mice have neonate-like naive immune systems lacking mucosal memory; “dirty” / wildling mice reproduce human clinical trial outcomes much more faithfully.']];
  const c=cards(n,items,{y:24});
  const p=para(n?16:24,c.y+12,'Always check both species genetics and microbial housing history (SPF vs wildling) when translating mouse innate-immunity findings to human trials.',n?50:92,'note start f13',17,1);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:c.s+p.s};
}
const S=[
 {p:1,title:'Two systems, one response',draw:scA1,text:"Adaptive lymphocytes cannot tell a pathogen peptide from a harmless one by sequence alone. Innate PRRs and guard sensors activate specialised dendritic cells, which migrate to lymph-node niches to deliver signals 1, 2 and 3."},
 {p:1,title:'Three signals and licensing',draw:scA2,text:"Naive T-cell priming integrates TCR recognition (signal 1), PRR-induced costimulation and CD40 licensing (signal 2), and polarising cytokines plus tissue metabolites (signal 3)."},
 {p:1,title:'From Toll to GSDMD and NINJ1',draw:scA3,text:"After dendritic cells (1973) and TLRs (1996–98), the past decade uncovered cGAS–STING (2013), Gasdermin D pore execution (2015) and NINJ1 membrane rupture (2021) — many tracing back to bacterial anti-phage defences."},
 {p:2,title:'Receptor and guard families',chips:'prr',draw:scA4,text:"Innate immunity pairs direct microbial-pattern sensors with guard sensors (NLRP1, Pyrin) that detect pathogen biochemical interference. Pick a family to see its molecular logic."},
 {p:2,title:'Compartmentalised sensing',draw:scA5,text:"Location prevents autoimmunity: TLR4 switches from MyD88 to TRIF upon endocytosis, endosomal TLRs require UNC93B1 sorting and proteolysis, and nuclear cGAS is silenced on nucleosome acidic patches."},
 {p:2,title:'Inflammasomes, GSDMD and NINJ1',draw:scA6,text:"Canonical (NLRP3/NEK7/ASC/caspase-1) and non-canonical (caspase-4/5/11 sensing cytosolic LPS) pathways cleave Gasdermin D to open IL-1β/IL-18 pores, followed by NINJ1-driven lysis — or sub-lytic hyperactivation in DCs."},
 {p:3,title:'Modern dendritic-cell taxonomy',draw:scA7,text:"Single-cell profiling expanded DC biology beyond cDC1/cDC2/pDC into T-bet⁺ cDC2A vs RORγt⁺ cDC2B, inflammatory DC3, regulatory mregDCs and gut-tolerogenic RORγt⁺ Thetis cells."},
 {p:3,title:'Maturation and LN choreography',draw:scA8,text:"Maturation turns off MARCH1 to lock MHC-II at the surface and drives CCR7 migration into distinct lymph-node zones: outer-zone cDC2s prime CD4 T cells while deep-zone XCR1⁺ cDC1s integrate XCL1 and CD40L help for CD8 priming."},
 {p:4,title:'Signal 3 steers effector fate',chips:'pol',draw:scA9,text:"Cytokine recipes — including the split between homeostatic and pathogenic Th17 and αvβ8-activated TGF-β for pTregs — steer naive CD4 T cells along a plastic effector spectrum."},
 {p:4,title:'Mouse, human and wildling caveats',draw:scA10,text:"Species differences in TLR8/TLR10, human B-cell TLR4, caspase-4/5 vs 11, and the neonate-like immune state of SPF laboratory mice are critical traps when translating innate immunology."}];
const CHIPS={pol:{list:POL.map(p=>p.k),get:()=>polSel,set:k=>polSel=k},prr:{list:PRRS.map(p=>p.k),get:()=>prrSel,set:k=>prrSel=k}};
