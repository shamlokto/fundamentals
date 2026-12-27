/*META
{"title":"Antigen Presentation","eyebrow":"Immunology · an animated primer","h1":"Peptide editing, phagosomal rupture and non-peptide metabolite presentation","parts":["MHC I & II editing","Cross-presentation","CD1 & MR1","Genetics & history"],"foot":"Research-grade primer (Pass 2: primary literature, cryo-EM PLC structures and cross-presentation mechanisms). Pathways are condensed to key molecular checkpoints.","description":"MHC class I peptide-loading complex cryo-EM, TAPBPR editing, DRiPs and proteasome splicing, HLA-DM/DO and autophagy, DNGR-1/NOX2 phagosomal rupture and cross-dressing, MR1 5-OP-RU and MR1T cells, CD1 lipid presentation, and MHC polymorphism."}
META*/
function mhcIcon(cx,cy,k,f,lab,two,sub){
  return `<path d="M${FX(cx-26*k)} ${FX(cy)} q${FX(6*k)} ${FX(-22*k)} ${FX(20*k)} ${FX(-24*k)} l${FX(12*k)} 0 q${FX(14*k)} ${FX(2*k)} ${FX(20*k)} ${FX(24*k)} z" fill="${f}" stroke="${INK}" stroke-width="1.2"/>`
   +`<rect x="${FX(cx-10*k)}" y="${FX(cy-22*k)}" width="${FX(20*k)}" height="${FX(5*k)}" rx="2" fill="${CAT[2]}" stroke="${INK}" stroke-width=".9"/>`
   +(two?`<rect x="${FX(cx-13*k)}" y="${FX(cy)}" width="${FX(10*k)}" height="${FX(22*k)}" fill="${f}" stroke="${INK}" stroke-width="1"/>`
        +`<rect x="${FX(cx+3*k)}" y="${FX(cy)}" width="${FX(10*k)}" height="${FX(22*k)}" fill="${f}" stroke="${INK}" stroke-width="1"/>`
      :`<rect x="${FX(cx-11*k)}" y="${FX(cy)}" width="${FX(10*k)}" height="${FX(22*k)}" fill="${f}" stroke="${INK}" stroke-width="1"/>`
        +`<circle cx="${FX(cx+7*k)}" cy="${FX(cy+7*k)}" r="${FX(7*k)}" fill="${CAT[6]}" stroke="${INK}" stroke-width="1"/>`)
   +(lab?T(cx,FX(cy+38*k),lab,'note mid f12'):'')+(sub?T(cx,FX(cy+38*k+20),sub,'mono mid f11'):'');
}
function scP1(n){return introPlate(n,{q:'How do cells sample their internal proteome, rupture phagosomes to cross-present, and display bacterial metabolites?',
  belief:'Antigen presentation is not a passive conveyor belt. Dedicated molecular editors (tapasin, TAPBPR, human leukocyte antigen [HLA]-DM/DO) sculpt the immunopeptidome, conventional type 1 dendritic cells (cDC1s) actively rupture phagosomes via DNGR-1 and NADPH oxidase 2 (NOX2), and non-classical MR1 and CD1 molecules expose microbial metabolites and lipids.',
  items:['MHC class I and class II architecture','Class I PLC cryo-EM, TAPBPR, DRiPs & splicing','Class II HLA-DM/DO editing & autophagy','Cross-presentation: DNGR-1/NOX2 rupture & cross-dressing','CD1a–d lipids and MR1 (5-OP-RU & cancer MR1T)','HLA polymorphism, restriction and species'],
  art:(cx,cy)=>mhcIcon(cx-60,cy+10,1.4,CAT[0],'class I',0,'α + β₂m')+mhcIcon(cx+60,cy+10,1.4,CAT[1],'class II',1,'α + β'),artH:170});}
function scP2(n){
  const rows=[['Distribution','almost all nucleated cells (downregulated by many viruses/tumours → natural killer [NK] missing-self)','professional antigen-presenting cells (APCs), thymic epithelium, and interferon-γ (IFN-γ)-induced epithelia/endothelia'],
   ['Chains & groove','polymorphic α + invariant β₂-microglobulin (β2m); closed ends (8–10 amino acids; bulged up to 14)','α + β; open ends (13–25+ amino acids; flanking residues affect T-cell receptor [TCR] binding)'],
   ['Peptide editors','tapasin (in peptide-loading complex [PLC]) + TAPBPR (PLC-independent)','HLA-DM (catalyses exchange) modulated by HLA-DO'],
   ['Antigen source','cytosolic proteins, defective ribosomal products (DRiPs) and cross-presented cargo','endocytosed proteins + cytosolic/nuclear proteins via autophagy'],
   ['Coreceptor & output','CD8 (α3 domain) → cytolysis & IFN-γ','CD4 (β2 domain) → T follicular helper (Tfh), macrophage & CD8 licensing']];
  const t=wtable(n,['','MHC class I','MHC class II'],rows,n?[[10,11],[100,17],[236,18]]:[[24,18],[180,30],[410,32]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Both major histocompatibility complex (MHC) pathways rely on active peptide editors that widen the groove and strip weak binders so only kinetically stable peptide–MHC (pMHC) complexes reach the plasma membrane.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scP3(n){
  const N=n?{c:{x:180,y:40,w:230,t:'DRiPs & cytosolic proteins',f:CAT[6]},p:{x:180,y:115,w:230,t:'(immuno)proteasome:|cleavage & splicing',f:CAT[3]},t:{x:180,y:190,w:230,t:'TAP1/2 → ERAP1/2|N-terminal trimming',f:CAT[4]},l:{x:180,y:265,w:230,t:'PLC (tapasin) & TAPBPR|peptide editing',f:CAT[0]},s:{x:180,y:340,w:230,t:'stable pMHC-I on surface:|CD8 & NK surveillance',f:CAT[1]}}
    :{c:{x:90,y:60,w:155,t:'DRiPs & cytosolic|proteins',f:CAT[6]},p:{x:265,y:60,w:155,t:'(immuno)proteasome:|cleavage & splicing',f:CAT[3]},t:{x:445,y:60,w:160,t:'TAP1/2 → ERAP1/2|trimming',f:CAT[4]},l:{x:445,y:170,w:180,t:'PLC (tapasin) & TAPBPR|peptide editing',f:CAT[0]},s:{x:215,y:170,w:200,t:'stable pMHC-I on surface:|CD8 & NK surveillance',f:CAT[1]}};
  const E=[['c','p','',{}],['p','t','',{}],['t','l','',{}],['l','s','',{}]];
  let s=G('a-fade',0,flow(N,E));
  const it=[['DRiPs & proteasome splicing','A major fraction of MHC-I peptides comes within minutes from Defective Ribosomal Products (DRiPs; Yewdell), not old proteins. Proteasomes can also transpeptidate two non-contiguous fragments into spliced epitopes.'],
   ['PLC cryo-EM & TAPBPR','Cryo-electron microscopy (cryo-EM) of the native peptide-loading complex (Blees et al., Nature 2017) showed two symmetrical editing modules (tapasin–ERp57–calreticulin) flanking transporter associated with antigen processing (TAP1/2). A second editor, TAPBPR, performs quality control outside the PLC in the ER and cis-Golgi.'],
   ['ERAP1/2 molecular ruler','Human endoplasmic reticulum aminopeptidase 1 (ERAP1, and heterodimeric ERAP2, absent in mice) trims N-terminally extended precursors down to 8–9 residues; ERAP1 polymorphisms are major risk factors for ankylosing spondylitis.']];
  const b=bullets(n?24:30,n?400:240,it,n?44:88,{d0:.6,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scP4(n){
  const N=n?{e:{x:180,y:40,w:230,t:'MHC-II in ER: groove|plugged by Ii (CD74)',f:CAT[1]},m:{x:180,y:115,w:230,t:'MIIC endosome: cathepsins|cut Ii down to CLIP',f:CAT[3]},d:{x:180,y:190,w:230,t:'HLA-DM (tuned by HLA-DO)|swaps CLIP for high-affinity',f:CAT[4]},u:{x:180,y:265,w:230,t:'endocytosed + autophagic|peptides load',f:CAT[2]},s:{x:180,y:340,w:230,t:'surface (stabilised when|MARCH1 turns off)',f:CAT[0]}}
    :{e:{x:100,y:60,w:175,t:'MHC-II in ER: groove|plugged by Ii (CD74)',f:CAT[1]},m:{x:305,y:60,w:175,t:'MIIC: cathepsins|cut Ii to CLIP',f:CAT[3]},d:{x:505,y:60,w:175,t:'HLA-DM (tuned by DO)|swaps CLIP',f:CAT[4]},u:{x:505,y:170,w:200,t:'endocytosed + autophagic|peptides load',f:CAT[2]},s:{x:245,y:170,w:210,t:'surface (stabilised when|MARCH1 turns off)',f:CAT[0]}};
  const E=[['e','m','',{}],['m','d','',{}],['d','u','',{}],['u','s','',{}]];
  let s=G('a-fade',0,flow(N,E));
  const it=[['HLA-DM & HLA-DO','In the MHC class II compartment (MIIC), cathepsins trim the invariant chain (Ii) down to class II-associated invariant-chain peptide (CLIP). HLA-DM then wedges open the P1 pocket of MHC-II to eject CLIP and weak peptides, selecting kinetically stable binders. B cells and thymic dendritic cells (DCs) also express HLA-DO, a competitive inhibitor of HLA-DM that broadens the displayed self/B-cell receptor (BCR)-captured repertoire.'],
   ['Autophagy feeds MHC-II','Up to ~20–30% of MHC-II peptides derive from cytosolic and nuclear proteins delivered into MIIC endosomes via macroautophagy and chaperone-mediated autophagy — letting CD4 T cells detect intracellular viruses.'],
   ['MARCH1 ubiquitin switch','Immature DCs constantly internalise and degrade surface MHC-II via the E3 ligase MARCH1; pattern-recognition receptor (PRR) maturation switches MARCH1 off, locking pathogen peptides at the surface.']];
  const b=bullets(n?24:30,n?400:240,it,n?44:88,{d0:.6,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scP5(n){
  const items=[['DNGR-1 & phagosomal rupture (2021)','cDC1 express DNGR-1 (CLEC9A), which binds exposed F-actin on necrotic cell corpses and triggers SYK → NADPH oxidase (NOX2) lipid peroxidation, actively rupturing phagosomal membranes to spill cargo into the cytosol (Canton et al., Nature 2021).'],
   ['Cytosolic vs vacuolar routes','In the dominant cytosolic route, exported proteins enter the proteasome and TAP (recruited to phagosomes via ER SNARE SEC22B). In the vacuolar route, cathepsin S and insulin-regulated aminopeptidase (IRAP) trim peptides directly inside endosomes without TAP.'],
   ['Cross-dressing','Dendritic cells can also acquire intact, pre-loaded peptide–MHC-I complexes directly from infected or dead cells via trogocytosis or extracellular vesicles — bypassing intracellular processing altogether.'],
   ['CD40 licensing & tumours','Effective CD8 cross-priming requires cDC1 licensing by CD4 T cells (CD40L–CD40) and type I IFN; tumour evasion often targets cDC1 recruitment (Wnt/β-catenin blocking CCL4).']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
const PRES=[
 {h:'MHC class I',rows:[['Holds','8–10 aa peptides (occasionally bulged 11–14 aa)'],['Editors','tapasin (PLC), TAPBPR, ERAP1/2'],['Read by','CD8 T cells + NK KIR/Ly49 receptors (missing-self)'],['Note','extreme HLA-A/B/C polymorphism']]},
 {h:'MHC class II',rows:[['Holds','13–25+ aa peptides (open groove; flanking residues contact TCR)'],['Editors','HLA-DM modulated by HLA-DO'],['Source','endocytosed cargo + autophagy of cytosolic/nuclear proteins'],['Read by','CD4 T cells']]},
 {h:'CD1 (a, b, c, d)',rows:[['Holds','hydrophobic lipids & glycolipids in deep A′/C′/F′ pockets'],['Human breadth','CD1a (skin Langerhans cells; headless lipids), CD1b (mycobacterial mycolic acids, GMM), CD1c, CD1d (α-GalCer / invariant natural killer T [iNKT])'],['Mouse limit','mice possess only CD1d — human group 1 CD1 (a/b/c) biology is invisible in standard mice'],['Polymorphism','essentially non-polymorphic across humans']]},
 {h:'MR1 (MAIT & MR1T)',rows:[['Canonical ligands','unstable adducts 5-OP-RU and 5-OE-RU formed non-enzymatically from microbial riboflavin precursor 5-A-RU + host/microbial methylglyoxal or glyoxal (Corbett et al., Nature 2014)'],['Read by','mucosal-associated invariant T (MAIT) cells (1–10% of human blood T cells; up to 40% of liver T cells); also respond to tissue repair cues'],['Frontier — MR1T','non-MAIT MR1-restricted T (MR1T) cells recognise altered cancer-cell metabolites (including nucleobase adducts) across diverse tumour types independently of HLA (Crowther et al., Nat Immunol 2020)'],['Polymorphism','monomorphic — attractive for universal off-the-shelf T-cell therapies']]}];
function scP6(n){const c=PRES[presSel];return explorer(n,{h:c.h,sub:'antigen-presenting molecule',rows:c.rows,note:'Classical MHC molecules are hyperpolymorphic; non-classical CD1 and MR1 are virtually monomorphic, enabling donor-unrestricted T-cell responses.'},{y:32});}
function scP7(n){
  const W=n?360:640, cy=n?70:80;
  let s='';
  const genes=n?[['B','C','A'],['DP','DQ','DR']]:[['HLA-B','HLA-C','HLA-A'],['HLA-DP','HLA-DQ','HLA-DR']];
  const x0=n?16:40, gw=n?40:70;
  ['from mother','from father'].forEach((who,r)=>{const y=cy+r*44;
    s+=G('a-fade',(.1+r*.2).toFixed(1),T(x0,y+5,who,'note start f12'));
    [...genes[1],...genes[0]].forEach((g,i)=>{const x=x0+(n?78:110)+i*(gw+(n?2:4));
      s+=G('a-pop',(.3+r*.2+i*.05).toFixed(2),box(x,y-11,gw,22,i<3?CAT[1]:CAT[0],3)+T(x+gw/2,y+5,g,'mono mid f11'));});});
  s+=G('a-fade',1,T(n?x0:x0+110,cy+72,n?'chr 6p21; class III (TNF, C2/C4) omitted':'chromosome 6p21 order (class III region containing TNF, C2, C4 and BF omitted)','note start f12'));
  s+=G('a-fade',.9,T(x0+(n?78:110),cy-24,'class II','note start f12')+T(x0+(n?78:110)+3*(gw+(n?2:4)),cy-24,'class I','note start f12'));
  const it=[['Balancing selection','Over 35,000 HLA alleles are catalogued (IPD-IMGT/HLA), maintained by pathogen-driven balancing selection and heterozygote advantage: wider peptide breadth slows viral escape (e.g., HIV-1).'],
   ['Immunodominance & anchor motifs','Polymorphisms cluster in peptide-binding pockets (A–F), dictating allele-specific anchor residues and causing stark HLA associations with disease (HLA-B*27 in ankylosing spondylitis; HLA-B*57 in HIV elite control; HLA-DQ2/8 in coeliac disease).'],
   ['Non-classical MHC-Ib','HLA-E presents leader peptides of classical HLA-A/B/C to inhibitory NK NKG2A receptors — and can also present pathogen peptides (cytomegalovirus [CMV], M. tuberculosis) to HLA-E-restricted CD8 T cells.']];
  const b=bullets(n?24:30,cy+100,it,n?44:88,{d0:1,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scP8(n){
  const W=n?360:640, cx=n?60:110, y0=n?60:70;
  let s=G('a-fade',0,blob(cx,y0+60,30,28,CAT[0])+T(cx,y0+64,'CD8','lab mid f12')+T(cx,y0+108,'killer T cell','note mid f12')+T(cx,y0+124,'from an H-2ᵏ mouse','note mid f12'));
  const tg=[['infected, H-2ᵏ',true],['infected, H-2ᵇ',false],['uninfected, H-2ᵏ',false]];
  tg.forEach(([lab,ok],i)=>{const x=n?196:420, y=y0+i*(n?56:56);
    s+=G('a-fade',(.4+i*.3).toFixed(1),arw(cx+40,y0+60,x-36,y+4,{w:1.2})+blob(x,y+4,28,20,CAT[2])+T(x+(n?36:40),y+8,lab,'note start f12')+mark(x,y+4,ok,10));});
  s+=G('a-fade',1.4,T(n?196:420,y0+(n?168:168),'✓ target killed   ✗ not killed','note mid f12'));
  const p=para(n?16:24,y0+(n?196:198),'Zinkernagel and Doherty (1974; Nobel 1996) showed lymphocytic choriomeningitis virus (LCMV)-specific killer T cells lyse infected targets only when self MHC matches. Townsend (1985–86) proved T cells see short viral peptides, and Bjorkman and Wiley (1987) solved HLA-A2 showing the peptide nestled in the groove — still occupied by mysterious extra electron density in the first crystal.',n?50:92,'note start f13',17,1.4);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:s+p.s};
}
function scP9(n){
  const items=[['HLA vs H-2 & ERAP2','Human HLA (chr 6: A/B/C, DP/DQ/DR) vs mouse H-2 (chr 17: K/D/L, I-A/I-E; C57BL/6 lacks I-E and L). Mice also lack ERAP2, altering N-terminal peptide trimming.'],
   ['Inbred vs outbred','Inbred mouse strains carry one homozygous haplotype (H-2ᵇ in C57BL/6, H-2ᵈ in BALB/c), masking the HLA heterozygosity and linkage disequilibrium that shape human vaccine and checkpoint responses.'],
   ['CD1 group 1 absence','Humans express CD1a, b, c and d; mice have only CD1d, so human T-cell responses to mycobacterial mycolic acids and skin lipids require humanised CD1 transgenic mice.'],
   ['MAIT abundance','MAIT cells are 1–10% of human blood T cells (up to 40% in liver) but <0.1% in specific-pathogen-free (SPF) lab mice; mouse studies often require CAST/EiJ strains or microbial priming to match human MAIT numbers.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
const S=[
 {p:1,title:'Active immunopeptidome editing',draw:scP1,text:"Antigen presentation is actively curated by molecular editors, phagosomal rupture machinery and non-classical metabolite/lipid presenters — shaping exactly which epitopes T cells ever see."},
 {p:1,title:'Class I and class II',draw:scP2,text:"Class I and II molecules differ in groove ends, peptide length and coreceptors, but both rely on dedicated editors (tapasin/TAPBPR and HLA-DM/DO) to enforce kinetic stability."},
 {p:2,title:'Class I: DRiPs, PLC and TAPBPR',draw:scP3,text:"Rapidly degraded DRiPs and proteasome-spliced peptides enter the ER via TAP, are trimmed by ERAP1/2 and edited first inside the cryo-EM-resolved peptide-loading complex and again by TAPBPR."},
 {p:2,title:'Class II: DM/DO, autophagy and MARCH1',draw:scP4,text:"HLA-DM exchanges CLIP for high-affinity endocytic and autophagic peptides, tuned by HLA-DO in B cells, while PRR maturation turns off MARCH1 to lock MHC-II at the surface."},
 {p:2,title:'Cross-presentation resolved',draw:scP5,text:"cDC1s sense necrotic F-actin via DNGR-1 (CLEC9A), triggering SYK–NOX2 lipid peroxidation to rupture phagosomes into the cytosol, complemented by vacuolar IRAP loading and direct pMHC-I cross-dressing."},
 {p:3,title:'CD1 and MR1 frontiers',chips:'pres',draw:scP6,text:"Monomorphic CD1a–d and MR1 present microbial lipids and riboflavin-pathway adducts (5-OP-RU), while newly discovered cancer-reactive MR1T cells open HLA-independent immunotherapy avenues."},
 {p:4,title:'HLA polymorphism & selection',draw:scP7,text:"Pathogen-driven balancing selection maintains >35,000 HLA alleles; pocket polymorphisms govern anchor motifs, viral escape and autoimmune risk, while HLA-E bridges NK inhibition and unconventional CD8 immunity."},
 {p:4,title:'MHC restriction',draw:scP8,text:"Zinkernagel and Doherty’s 1974 killing assay, Townsend’s viral-peptide proof and Bjorkman and Wiley’s 1987 HLA-A2 crystal structure established the structural basis of MHC restriction."},
 {p:4,title:'Mouse vs human caveats',draw:scP9,text:"Mice lack ERAP2 and group 1 CD1 (a/b/c), have tiny SPF MAIT pools, and are studied as homozygous inbred haplotypes — key caveats when modelling human antigen presentation."}];
let presSel=0;
const CHIPS={pres:{list:['MHC class I','MHC class II','CD1 (a–d)','MR1 (MAIT & MR1T)'],get:()=>presSel,set:k=>presSel=k}};
