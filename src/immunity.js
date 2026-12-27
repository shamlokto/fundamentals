/*META
{"title":"Immunity to Microbes","eyebrow":"Host–microbe interaction · an animated primer","h1":"How innate sensors, complement, phagocytes and adaptive memory clear microbes","parts":["Innate","Cells and complement","Adaptive","Memory"],"foot":"Research-grade primer (Pass 2: primary literature and current debates). Complement nomenclature follows standard medical usage (C4b2a); herd-immunity figures assume homogeneous mixing and sterilising immunity.","description":"Physical barriers and PRRs, cGAS–STING and guard inflammasomes (GSDMD, NINJ1), complement C3 thioester, C3b opsonisation, MAC pores and pneumococcal evasion, opsonophagocytosis and NOX2/NETs, MHC I/II and cross-presentation, T-helper/B-cell synergy, antibody effector functions, and immune memory and vaccination."}
META*/
const PRR=[
 {k:'TLR4',r:'Toll-like receptor 4 (compartmentalised)',lig:'lipopolysaccharide (LPS) lipid A of Gram-negatives (via MD-2 and CD14)',loc:'plasma membrane → endosome',out:'MyD88 at the surface drives NF-κB cytokines; CD14-driven endocytosis engages TRIF → IRF3 and type I interferon'},
 {k:'TLR5',r:'Toll-like receptor 5',lig:'conserved D1 domain of monomeric bacterial flagellin',loc:'plasma membrane (basolateral gut epithelium)',out:'MyD88 → NF-κB, IL-6 and CXCL8; detects invasive motile bacteria while sparing luminal commensals'},
 {k:'TLR3/7/9',r:'endosomal nucleic-acid TLRs',lig:'viral dsRNA (TLR3), ssRNA breakdown products (TLR7/8), unmethylated CpG DNA (TLR9)',loc:'endolysosome (chaperoned by UNC93B1)',out:'TRIF (TLR3) or MyD88 (TLR7/8/9) → IRF3/IRF7 type I interferons; endolysosomal cleavage limits self-nucleic-acid autoimmunity'},
 {k:'NOD1/2',r:'cytosolic NOD-like receptors (NLRs)',lig:'peptidoglycan muropeptides: iE-DAP (NOD1, Gram-negatives) and muramyl dipeptide (MDP; NOD2, broad)',loc:'cytosol (recruited to entry membranes)',out:'RIPK2 → NF-κB, antimicrobial peptides and ATG16L1-dependent xenophagy of invasive bacteria'},
 {k:'NLRP3 & Guard',r:'inflammasome and effector-triggered sensors',lig:'K⁺ efflux, trans-Golgi dispersal and pore-forming toxins (NLRP3); type III secretion system (T3SS)/flagellin (NAIP–NLRC4); RhoA inactivation (Pyrin)',loc:'cytosol',out:'apoptosis-associated speck-like protein (ASC) speck → caspase-1 (or caspase-4/5/11 for cytosolic LPS) → IL-1β/IL-18 maturation + Gasdermin D (GSDMD) pores and NINJ1 lysis'},
 {k:'cGAS–STING',r:'cytosolic DNA sensor (cGAS–STING)',lig:'cytosolic dsDNA (viruses, escaped bacteria, mitochondrial DNA); cyclic GMP–AMP synthase (cGAS) is silenced in the nucleus on nucleosome acidic patches',loc:'cytosol → ER/Golgi via 2′3′-cGAMP to stimulator of interferon genes (STING)',out:'TBK1–IRF3 type I interferons and autophagy; evolved from bacterial anti-phage cyclic oligonucleotide-based antiphage signalling systems (CBASS)'}];
let prrSel=0;
function phago(cx,cy,k=1){return `<path d="M${cx-30*k} ${cy} q-6 -26 20 -30 q10 -12 24 -2 q22 -8 26 18 q14 10 2 26 q6 20 -18 22 q-12 14 -26 2 q-22 6 -26 -18 q-12 -10 2 -26Z" transform="translate(0 0)" fill="${PAL.blue}" stroke="${INK}" stroke-width="1.2" class="tint"/>`
  +`<circle cx="${cx}" cy="${cy}" r="${10*k}" fill="${PAL.lilac}" stroke="${INK}" stroke-width=".8"/>`;}
function bactDot(cx,cy,f){return `<ellipse cx="${cx}" cy="${cy}" rx="7" ry="4.2" fill="${f||PAL.green}" stroke="${INK}" stroke-width=".8" class="tint"/>`;}
function abY(cx,cy,k=1,col=PAL.gold){const a=`M${cx} ${cy} V${cy-8*k}`,l=`M${cx} ${cy-8*k} L${cx-12*k} ${cy-20*k}`,r=`M${cx} ${cy-8*k} L${cx+12*k} ${cy-20*k}`;
  return `<path d="${a} ${l} ${r}" stroke="${INK}" stroke-width="${2.4*k}" fill="none" stroke-linecap="round"/>`
    +`<circle cx="${cx-12*k}" cy="${cy-20*k}" r="${3.2*k}" fill="${col}" stroke="${INK}" stroke-width=".7"/><circle cx="${cx+12*k}" cy="${cy-20*k}" r="${3.2*k}" fill="${col}" stroke="${INK}" stroke-width=".7"/>`;}
function scI1(n){return introPlate(n,{q:'How do fast innate defences and adaptive memory cooperate to clear diverse microbes?',
  belief:'Host defence is a coupled two-layer network. Innate sensors, complement cascades and phagocytes contain microbes within minutes and instruct dendritic cells to licence adaptive T and B cells. Antibodies and T-cell cytokines then feed back to supercharge complement and opsonophagocytosis.',
  items:['Barriers, microbiota and innate–adaptive handoff','PRRs, cGAS–STING and guard inflammasomes','Complement C3 thioester, C3b, MAC and evasion','Opsonophagocytosis, NOX2 burst, NETs and GSDMD','MHC I/II and cDC1 cross-presentation','T-helper subsets, antibodies and vaccine memory'],
  art:(cx,cy)=>phago(cx-18,cy,1)+bactDot(cx+26,cy-6,PAL.green)+bactDot(cx+30,cy+8,PAL.rose)+T(cx,cy+58,'a phagocyte meets bacteria','note mid f12'),artH:150});}
function scI2(n){
  const items=[
   ['Barriers and antimicrobial peptides','Keratinised skin, gastric acid, mucociliary clearance, lysozyme, secretory IgA and cationic antimicrobial peptides (defensins, cathelicidin LL-37) exclude or lyse most microbes before tissue invasion begins.'],
   ['Colonisation resistance','Commensal microbiota starve pathogens of nutrients and niches, produce short-chain fatty acids (butyrate, propionate) that strengthen epithelial tight junctions, and secrete bacteriocins and secondary bile acids that inhibit rivals.'],
   ['PRRs and guard immunity','Germline pattern-recognition receptors (PRRs; predicted by Janeway, 1989; Toll/Toll-like receptor 4 [TLR4] Nobel, 2011) detect conserved pathogen-associated molecular patterns (PAMPs), while cytosolic “guard” sensors (NLRP1, Pyrin) detect pathogen biochemical interference such as protease cleavage or RhoA modification.'],
   ['Innate licensing of adaptive immunity','PRR signalling turns on NF-κB and interferon programmes, matures dendritic cells (raising CD80/86, CD40 and CCR7) and secretes polarising cytokines — telling naive T cells both that a microbe is dangerous and which effector class to deploy.']];
  const c=cards(n,items,{y:20});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scI3(n){
  const p=PRR[prrSel];
  const ex=explorer(n,{h:p.r,sub:p.k,
    rows:[['Ligand / trigger',p.lig],['Compartment',p.loc],['Signalling output',p.out]],
    note:'Compartmentalisation prevents autoimmunity: surface TLRs scan extracellular microbes, UNC93B1-sorted endosomal TLRs require proteolytic activation, and nuclear cGAS is tethered to nucleosomes. Many sensors (cGAS, gasdermins, Toll/interleukin-1 receptor [TIR] domains) trace back to bacterial anti-phage defences.'},{y:n?34:40});
  return ex;
}
function scI4(n){
  const N=n?{t:{x:180,y:34,w:240,t:'classical (Ab), lectin|(MBL) or alternative'},
     c3:{x:180,y:112,w:210,t:'C3 convertase|(C4b2a, C3bBb) → C5',f:PAL.gold},
     op:{x:88,y:196,w:152,t:'C3b / iC3b:|opsonisation',f:PAL.blue},
     an:{x:268,y:196,w:152,t:'C3a, C5a:|chemotaxis',f:PAL.rose},
     mac:{x:180,y:278,w:210,t:'MAC (C5b–C9):|≈10 nm pore',f:PAL.lilac}}
   :{t:{x:108,y:60,w:184,t:'classical (Ab),|lectin (MBL),|alternative'},
     c3:{x:344,y:60,w:176,t:'C3 convertase|(C4b2a, C3bBb)|→ C5 convertase',f:PAL.gold},
     op:{x:542,y:40,w:156,t:'C3b / iC3b:|opsonisation',f:PAL.blue},
     an:{x:542,y:112,w:156,t:'C3a, C5a:|chemotaxis',f:PAL.rose},
     mac:{x:542,y:186,w:156,t:'MAC (C5b–C9):|≈10 nm pore',f:PAL.lilac}};
  const E=n?[['t','c3','cascade'],['c3','op',''],['c3','an',''],['c3','mac','']]
    :[['t','c3','cascade'],['c3','op','',{side:-1}],['c3','an',''],['c3','mac','',{side:1}]];
  let s=G('a-fade',0,flow(N,E));
  const b=bullets(n?24:30,n?330:232,[
    ['The C3 thioester hub','All three pathways — classical (antibody), mannose-binding lectin (MBL) and alternative — converge on C3 convertases (C4b2a; alternative C3bBb, stabilised 5–10-fold by properdin). Cleavage exposes a reactive internal thioester in C3b (half-life ≈60 µs) that covalently tags –OH/–NH₂ groups on nearby microbial surfaces; adding a second C3b forms C5 convertase.'],
    ['MAC lysis vs opsonophagocytosis','C5b–C8 recruits up to 18 C9 monomers into a ≈10–11 nm membrane attack complex (MAC) pore, lysing Gram-negative Neisseria (C5–C9 deficiency causes recurrent meningococcal disease). Gram-positive bacteria resist MAC behind thick peptidoglycan, making C3b/iC3b opsonophagocytosis decisive.'],
    ['Host regulators and bacterial evasion','Host cells express CD55 (decay-accelerating factor, DAF), CD46, CD59 (blocks C9 polymerisation) and bind Factor H. Streptococcus pneumoniae evades complement with its polysaccharide capsule and by recruiting human Factor H to the division septum via surface protein PspC (CbpA).']],
    n?44:82,{d0:.6,gap:22});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,250)),s:s+b.s};
}
function scI5(n){
  const items=[
   ['Opsonophagocytosis (FcγR + CR3)','Phagocytes pair IgG binding via Fcγ receptors (FcγR) with C3b/iC3b recognition via complement receptors CR1 and CR3 (CD11b/CD18). Dual engagement drives actin-mediated engulfment and phagosome maturation into an acidic, protease-rich phagolysosome.'],
   ['Neutrophils, NOX2 and NETs','Recruited by C5a and CXCL8, neutrophils fire the NADPH oxidase (NOX2) oxidative burst, generating superoxide and (via myeloperoxidase) hypochlorous acid — lost in chronic granulomatous disease — and cast chromatin neutrophil extracellular traps (NETs; Brinkmann et al., 2004).'],
   ['Macrophages and intracellular evasion','Tissue macrophages phagocytose, present antigen and steer inflammation, yet intracellular pathogens subvert them: Mycobacterium tuberculosis arrests phagolysosome fusion (ESX-1, PtpA), while Salmonella remodels its vacuole using Salmonella pathogenicity island 2 (SPI-2) effectors.'],
   ['Inflammasomes, GSDMD and NINJ1','Canonical (NLRP3/ASC/caspase-1) and non-canonical (caspase-4/5 in humans, caspase-11 in mice sensing cytosolic LPS) pathways cleave Gasdermin D (GSDMD; 2015) to open IL-1β/IL-18 pores, followed by active NINJ1 plasma-membrane rupture (2021).']];
  const c=cards(n,items,{y:20});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scI6(n){
  const xb=n?90:150, xa=n?270:470, w=n?172:210, ys=n?[56,134,212,290]:[62,138,214,290];
  const N={mb:{x:xa,y:ys[0],w,t:'microbe engulfed|into a phagosome'},lp:{x:xa,y:ys[1],w,t:'endolysosomal|proteases cut',f:PAL.sand},
     m2:{x:xa,y:ys[2],w,t:'peptide loaded on|MHC II (HLA-DM)',f:PAL.gold},cd4:{x:xa,y:ys[3],w,t:'CD4 helper T cell|reads MHC II',f:PAL.blue},
     cy:{x:xb,y:ys[0],w,t:'cytosolic protein|(infected cell)'},pr:{x:xb,y:ys[1],w,t:'proteasome cuts;|TAP pumps to ER',f:PAL.sand},
     m1:{x:xb,y:ys[2],w,t:'peptide loaded on|MHC I, to surface',f:PAL.rose},cd8:{x:xb,y:ys[3],w,t:'CD8 killer T cell|reads MHC I',f:PAL.lilac}};
  const E=[['mb','lp',''],['lp','m2',''],['m2','cd4',''],['cy','pr',''],['pr','m1',''],['m1','cd8','']];
  const hd=T(xa,22,'MHC class II route','lab mid f13')+T(xb,22,'MHC class I route','lab mid f13');
  let s=G('a-fade',0,hd+flow(N,E));
  const b=bullets(n?24:30,n?340:345,[
    ['MHC I: cytosolic surveillance','Nucleated cells display cytosolic peptides processed by the immunoproteasome and pumped via transporter associated with antigen processing (TAP) onto major histocompatibility complex class I (MHC I) for CD8 T cells. Viruses that block TAP or downregulate MHC I (herpesviruses) lose the inhibitory “self” ligand and trigger natural killer (NK)-cell “missing-self” killing.'],
    ['MHC II: extracellular sampling','Professional antigen-presenting cells (APCs: dendritic cells, macrophages, B cells) load endolysosomal peptides onto MHC II — exchanging the class II-associated invariant-chain peptide (CLIP) via human leukocyte antigen-DM (HLA-DM) — to activate CD4 helper T cells.'],
    ['Cross-presentation and licensing','Specialised XCR1⁺ conventional dendritic cell 1 (cDC1) subsets divert engulfed microbial antigens into the MHC I pathway to prime naive CD8 T cells against pathogens that do not infect dendritic cells (DCs), licensed by CD4 help via CD40L–CD40.']],
    n?44:82,{d0:.6,gap:22});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,340)),s:s+b.s};
}
function scI7(n){
  const rows=[
   ['CD8 cytotoxic','MHC I; perforin, granzymes','kill virus-infected and tumour cells'],
   ['CD4 Th1','T-bet; interferon-γ (IFN-γ)','activate macrophages (nitric oxide [NO], reactive oxygen species [ROS]) vs intracellular microbes'],
   ['CD4 Th2','GATA3; IL-4, IL-5, IL-13','expel helminths; drive IgE, eosinophils & mucus'],
   ['CD4 Th17','RORγt; IL-17, IL-22','recruit neutrophils & epithelial antimicrobial peptides (AMPs) vs fungi, bacteria'],
   ['CD4 Tfh','Bcl6; IL-21, CD40L','drive germinal-centre B-cell affinity maturation & switching'],
   ['Treg','Foxp3; IL-10, transforming growth factor-β (TGF-β)','enforce tolerance and restrain immunopathology'],
   ['B cells','B-cell receptor (BCR) → plasma cells','secrete neutralising & opsonising antibodies; present antigen']];
  const t=wtable(n,['Cell','Factor / signal','Job against microbes'],rows,
    n?[[10,10],[92,14],[200,16]]:[[24,14],[150,22],[340,32]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'PRR-driven dendritic-cell cytokines (signal 3) steer naive CD4 T cells along a plastic effector spectrum. Matching effector class to pathogen is decisive: a Th1 response contains Mycobacterium leprae in its limited tuberculoid form, whereas a Th2-skewed response permits spreading lepromatous disease.',n?50:92,'note start f13',17,.6);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function igG(cx,hy){
  // two heavy chains (VH CH1 | hinge | CH2 CH3) and two light chains (VL CL); variable domains form the antigen-binding tips
  const dom=(x,y,w,h,f)=>`<rect x="${FX(x)}" y="${FX(y)}" width="${w}" height="${h}" rx="7" fill="${f}" stroke="${INK}" stroke-width="1" class="tint"/>`;
  const arm=(sg)=>{const hx=sg<0?0:-16, lx=sg<0?-18:2; // heavy inner, light outer
    return dom(hx,-58,16,24,PAL.rose)+dom(hx,-32,16,24,PAL.blue)+dom(lx,-58,16,24,PAL.rose)+dom(lx,-32,16,24,PAL.gold);};
  let s=`<g transform="translate(${cx-11} ${hy}) rotate(-38)">${arm(-1)}</g><g transform="translate(${cx+11} ${hy}) rotate(38)">${arm(1)}</g>`;
  s+=`<path d="M${cx-9.6} ${hy-11} L${cx-8} ${hy+13} M${cx+9.6} ${hy-11} L${cx+8} ${hy+13}" stroke="${INK}" stroke-width="2.2" fill="none"/>`
    +ln(cx-8,hy+6,cx+8,hy+6,INK,1.4)+ln(cx-8,hy+10,cx+8,hy+10,INK,1.4)
    +dom(cx-17,hy+13,16,24,PAL.blue)+dom(cx+1,hy+13,16,24,PAL.blue)+dom(cx-17,hy+39,16,24,PAL.blue)+dom(cx+1,hy+39,16,24,PAL.blue);
  // antigen held by the left tip
  const a=-38*Math.PI/180, tx=cx-11+(-1)*Math.cos(a)-(-64)*Math.sin(a), ty=hy+(-1)*Math.sin(a)+(-64)*Math.cos(a);
  s+=`<path d="M${FX(tx)} ${FX(ty-9)} l8 5 l-2 9 h-12 l-2 -9 Z" fill="${PAL.green}" stroke="${INK}" stroke-width="1" class="tint"/>`;
  return {s,tx,ty};}
function scI8(n){
  const cx=n?96:120, hy=n?110:116, g=igG(cx,hy);
  const lab=(x,y,t,an)=>T(x,y,t,'note '+an+' f12 halo');
  let s=G('a-fade',0,g.s
    +(n?lab(g.tx,g.ty-14,'antigen','mid'):lab(g.tx-12,g.ty-4,'antigen','end'))
    +lab(cx+62,hy-50,'Fab arm','start')+lab(cx+62,hy-36,'(binds antigen)','start')
    +lab(cx+30,hy+10,'hinge (S–S)','start')+lab(cx+24,hy+42,'Fc stem','start')+lab(cx+24,hy+56,'(effector end)','start'));
  const ly=hy+86, lx=n?20:24, sw=(x,y,f,t)=>`<rect x="${x}" y="${y-9}" width="14" height="11" rx="3" fill="${f}" stroke="${INK}" stroke-width=".8" class="tint"/>`+T(x+20,y,t,'note start f12');
  s+=G('a-fade',.2,sw(lx,ly,PAL.rose,'variable domains (V)')+sw(lx,ly+17,PAL.blue,'heavy-chain constant')+sw(lx,ly+34,PAL.gold,'light-chain constant')
    +T(lx,ly+54,'IgG: 2 heavy + 2 light chains','note start f12'));
  const rows=[
   ['IgM','pentamer (J-chain), first made','potent C1q complement activation; intravascular'],
   ['IgG','monomer (IgG1–4), abundant','neutralises, opsonises (FcγR), crosses placenta via neonatal Fc receptor (FcRn)'],
   ['IgA','secretory dimer at mucosa','immune exclusion in gut/airways & breast milk'],
   ['IgE','bound to FcεRI on mast cells','helminth defence and immediate hypersensitivity'],
   ['IgD','co-expressed on naive B cells','surface BCR; modulates B-cell responsiveness']];
  const t=wtable(n,['Isotype','Form','Role'],rows,n?[[10,10],[70,12],[150,16]]:[[304,14],[376,16],[484,20]],{y0:n?ly+78:40,R:n?354:620});
  let wb={s:'',y:t.y};
  if(!n)wb=bullets(24,ly+82,[
    ['Fab specificity, Fc effector power','Antigen-binding (Fab) arms neutralise toxins and viral entry; the crystallisable (Fc) stem bridges to innate immunity via FcγR opsonophagocytosis, NK-cell antibody-dependent cellular cytotoxicity (ADCC) and C1q classical complement activation.'],
    ['AID-driven class switching','Guided by Tfh cytokines, activation-induced deaminase (AID) swaps the heavy-chain constant exon (IgM → IgG, IgA, IgE) while preserving the antigen-binding V region.'],
    ['Affinity maturation','In germinal centres, AID drives somatic hypermutation of V genes and follicular dendritic cells plus Tfh cells select higher-affinity clones over weeks.']],28,{d0:.3,gap:22});
  if(!n)s+=G('a-fade',.3,wb.s);
  const foot=n?para(16,t.y+12,'Antigen-binding (Fab) arms neutralise microbes while the crystallisable (Fc) stem recruits FcγR phagocytes, NK-cell antibody-dependent cellular cytotoxicity (ADCC) and C1q complement. In germinal centres, activation-induced deaminase (AID) drives both class switching (swapping Fc) and somatic hypermutation for affinity maturation.',50,'note start f13',17,.5):{s:'',y:t.y};
  return {vb:n?slim(foot.y+6):wide(Math.max(t.y+8,wb.y+8,250)),s:s+t.s+foot.s};
}
function scI9(n){
  const AX=n?axes(58,36,268,150,{xr:[1,13],yr:[0,100],xt:[[2,'2'],[6,'6'],[12,'12']],yt:[[0,'0'],[50,'50'],[100,'100%']],xlab:'R₀',ylab:'% immune'})
    :axes(90,40,280,160,{xr:[1,13],yr:[0,100],xt:[[2,'2'],[6,'6'],[12,'12']],yt:[[0,'0'],[50,'50'],[100,'100%']],ydx:48,xlab:'basic reproduction number R₀',ylab:'% immune needed (1 − 1/R₀)'});
  let s=AX.s+G('a-fade',.3,curve(AX,x=>100*(1-1/x),{col:'#2F5276'}));
  const marks=[[2,'1918 flu'],[3,'SARS-CoV-2 early'],[12,'measles']];
  s+=G('a-fade',.5,marks.map(m=>`<circle cx="${FX(AX.px(m[0]))}" cy="${FX(AX.py(100*(1-1/m[0])))}" r="4" fill="${PAL.rose}" stroke="${INK}" stroke-width="1"/>`
    +(n?'':m[0]===12?T(FX(AX.px(m[0])),FX(AX.py(100*(1-1/m[0]))-10),m[1],'note mid f11 halo'):T(FX(AX.px(m[0])+6),FX(AX.py(100*(1-1/m[0]))+4),m[1],'note start f11 halo'))).join(''));
  const b=bullets(n?24:400,n?AX.y+AX.h+54:52,[
    ['Vaccine platforms and conjugates','Live-attenuated (measles–mumps–rubella [MMR], Bacillus Calmette–Guérin [BCG]), inactivated, toxoid and subunit vaccines are joined by glycoconjugates — linking pneumococcal or Haemophilus influenzae type b (Hib) polysaccharides to carrier protein so CD4 Tfh cells help infants make class-switched memory — and nucleoside-modified mRNA–lipid nanoparticle (LNP) vaccines (Karikó and Weissman, 2023 Nobel).'],
    ['Herd immunity and caveats','Under homogeneous mixing with sterilising immunity, the threshold is 1 − 1/R₀: ≈50% at R₀ = 2, but ≈92–95% for measles (R₀ = 12–18). Waning mucosal immunity and immune-escape variants raise real-world coverage needs.'],
    ['Memory compartments','Long-lived bone-marrow plasma cells maintain serum IgG for years, memory B cells rapidly re-enter germinal centres, and tissue-resident memory T cells (Trm) patrol barrier epithelia for immediate frontline recall.']],
    n?44:34,{d0:.6,gap:20});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,AX.y+AX.h+50)),s:s+b.s};
}
const S=[
 {p:1,title:'Two layers, one network',draw:scI1,text:"Host defence couples a fast innate layer to a specific, self-sharpening adaptive layer. Innate sensors, complement and phagocytes contain microbes within minutes and licence dendritic cells to activate T and B cells, whose antibodies and cytokines then supercharge innate clearance."},
 {p:1,title:'Barriers, microbiota and licensing',draw:scI2,text:"Physical barriers, antimicrobial peptides and commensal colonisation resistance exclude most microbes first. Beyond barriers, germline pattern-recognition receptors and cytosolic guard sensors trigger inflammation and mature dendritic cells to licence adaptive immunity."},
 {p:1,title:'Pattern and guard sensors',chips:'prr',draw:scI3,text:"Innate sensors survey every cellular compartment — surface, endosome and cytosol — while safeguards such as UNC93B1 sorting and nuclear cGAS tethering prevent self-reactivity. Pick a sensor to inspect its ligand, compartment and signalling output."},
 {p:2,title:'Complement: C3, C3b and MAC',draw:scI4,text:"Three complement pathways converge on C3 convertases, exposing a reactive C3b thioester (half-life ≈60 µs) that covalently tags microbes for opsonophagocytosis and drives C5b–C9 MAC pore assembly. Gram-positive bacteria such as Streptococcus pneumoniae resist MAC behind thick peptidoglycan and recruit human Factor H via PspC (CbpA)."},
 {p:2,title:'Opsonophagocytosis and inflammasomes',draw:scI5,text:"Phagocytes integrate IgG Fcγ receptors with complement CR1/CR3 for rapid engulfment, NOX2 oxidative killing and NET release, though intracellular pathogens such as Mycobacterium tuberculosis and Salmonella subvert phagosome maturation. Cytosolic inflammasomes cleave Gasdermin D to open IL-1β pores, followed by NINJ1 membrane rupture."},
 {p:3,title:'Antigen presentation and cross-priming',draw:scI6,text:"MHC class I displays cytosolic peptides to CD8 killer T cells (with NK cells detecting viral MHC I downregulation as missing-self), while MHC class II presents engulfed material to CD4 helper T cells. Specialised XCR1⁺ cDC1 dendritic cells also cross-present exogenous antigens onto MHC I."},
 {p:3,title:'T-cell and B-cell synergy',draw:scI7,text:"Cytokine cues from dendritic cells polarise naive CD4 T cells into T helper 1 (Th1), Th2, Th17, T follicular helper (Tfh) or regulatory T (Treg) lineages controlled by master transcription factors. Matching effector class to the microbe — such as Th1 containment versus Th2 spread in leprosy — determines whether infection is cleared."},
 {p:3,title:'Antibodies and Fc effectors',draw:scI8,text:"An antibody pairs antigen-binding Fab arms with an Fc stem that recruits FcγR phagocytes, NK-cell ADCC and C1q complement. Five isotypes divide mucosal and systemic duties, while AID drives both class switching and somatic hypermutation inside germinal centres."},
 {p:4,title:'Memory, vaccines and herd immunity',draw:scI9,text:"Long-lived plasma cells, memory B cells and tissue-resident memory T cells make secondary responses swift and often silent. From glycoconjugate vaccines to nucleoside-modified mRNA, immunisation installs that memory safely and — when coverage exceeds 1 minus 1 over R₀ — breaks chains of transmission."}];
const CHIPS={prr:{list:PRR.map(p=>p.k),get:()=>prrSel,set:k=>prrSel=k}};
