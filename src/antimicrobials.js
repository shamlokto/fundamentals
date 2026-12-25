/*META
{"title":"Antimicrobials and Resistance","eyebrow":"Antimicrobials · an animated primer","h1":"How antibiotics block bacterial machinery, and how resistance, tolerance and persistence let cells escape","parts":["Targets","Resistance","Measuring activity","Using drugs well"],"foot":"Research-grade primer (Pass 2: primary literature and current frameworks). Spectra, EUCAST/CLSI breakpoints and PK/PD targets vary by organism, guideline and year; verify current tables before clinical use. Ribosome drugs are detailed in the translation primer and wall synthesis in the envelope primer.","description":"Selective toxicity, cell-envelope targets (MurJ, Lipid II, PBPs, moenomycin, teixobactin), 70S ribosome and topoisomerase inhibitors, resistance mechanisms (Ambler β-lactamases, pneumococcal PBP mosaicism, efflux, porins), MIC and breakpoints, checkerboard synergy, tolerance versus persistence (MDK₉₉), PK/PD indices, stewardship and the discovery pipeline."}
META*/
/* a rod-shaped bacterium with its drug targets; hl picks one to highlight in red */
function bact(cx,cy,L,R,hl){
  const W=hl==='wall', M=hl==='mem', r30=hl==='30S', r50=hl==='50S', NU=hl==='nuc', FO=hl==='fol';
  let s=`<rect x="${FX(cx-L/2)}" y="${FX(cy-R)}" width="${L}" height="${2*R}" rx="${R}" fill="#E4E8D4" stroke="${W?RED:INK}" stroke-width="${W?4.5:3}" class="tint"/>`;
  s+=`<rect x="${FX(cx-L/2+7)}" y="${FX(cy-R+7)}" width="${L-14}" height="${2*R-14}" rx="${R-7}" fill="none" stroke="${M?RED:'#B89A5E'}" stroke-width="${M?3:1.6}" ${M?'':'stroke-dasharray="5 3"'}/>`;
  const rib=[[-.3,-.38],[-.08,.42],[.32,.3],[.36,-.4]];
  rib.forEach(([a,b])=>{const x=cx+L*a,y=cy+R*b;
    s+=`<ellipse cx="${FX(x)}" cy="${FX(y-4)}" rx="9" ry="6" fill="${r50?RED:'#BBA27A'}" stroke="${INK}" stroke-width=".8"/><ellipse cx="${FX(x)}" cy="${FX(y+5)}" rx="7" ry="4" fill="${r30?RED:'#D9C89B'}" stroke="${INK}" stroke-width=".8"/>`;});
  s+=`<path d="M${FX(cx-L*.2)} ${FX(cy)} q${FX(L*.05)} ${FX(-R*.45)} ${FX(L*.1)} 0 t${FX(L*.1)} 0 t${FX(L*.1)} 0 t${FX(L*.1)} 0" stroke="${NU?RED:DNAC}" stroke-width="${NU?3:2.2}" fill="none"/>`;
  const hx=cx+L*.12, hy=cy-R*.5;
  const hex=(x,y)=>{let p='';for(let i=0;i<6;i++){const a=Math.PI/3*i;p+=(i?'L':'M')+FX(x+6*Math.cos(a))+' '+FX(y+6*Math.sin(a));}return `<path d="${p}Z" fill="${FO?RED:PAL.gold}" stroke="${INK}" stroke-width=".8"/>`;};
  s+=hex(hx,hy)+hex(hx+12,hy+3);
  return s;}
const TARG=[
 {k:'Cell wall',hl:'wall',lab:'peptidoglycan & Lipid II',cls:'β-lactams (penicillins, cephalosporins, carbapenems, monobactams); glycopeptides (vancomycin); fosfomycin; moenomycin; teixobactin (investigational)',tg:'fosfomycin blocks MurA; MurJ, the Lipid II flippase, has no approved drug; glycopeptides cap D-Ala–D-Ala of Lipid II; teixobactin sequesters Lipid II/III pyrophosphate; moenomycin inhibits PBP glycosyltransferases; β-lactams acylate PBP transpeptidases',fx:'bactericidal, but requires active wall synthesis and autolysin activity',sp:'β-lactams range from narrow to broad; vancomycin, moenomycin and teixobactin cannot cross the Gram-negative outer membrane',note:'Peptidoglycan has no human counterpart, making it the benchmark of selective toxicity. Teixobactin (2015) binds a lipid pyrophosphate motif, not a protein, so no single target mutation blocks it. MurJ is essential in E. coli, but B. subtilis has a second flippase, Amj, induced when MurJ is lost.'},
 {k:'Membrane',hl:'mem',lab:'membranes & LPS transport',cls:'polymyxins (colistin, polymyxin B); lipopeptide daptomycin; tethered macrocyclic peptide zosurabalpin (investigational, phase 3)',tg:'polymyxins displace Mg²⁺/Ca²⁺ on LPS lipid A and disrupt outer and inner membranes; daptomycin forms Ca²⁺-dependent complexes with phosphatidylglycerol and Lipid II in Gram-positives; zosurabalpin traps LPS inside the LptB₂FGC transporter',fx:'bactericidal, rapidly (even against slow-growing cells)',sp:'polymyxins: Gram-negatives; daptomycin: Gram-positives; zosurabalpin: selective for Acinetobacter baumannii (CRAB)',note:'Host membranes limit selectivity: colistin is nephrotoxic and reserved as last-line therapy, while pulmonary surfactant inactivates daptomycin, barring its use in pneumonia.'},
 {k:'Ribosome 30S',hl:'30S',lab:'30S decoding centre',cls:'aminoglycosides (streptomycin, gentamicin, amikacin, plazomicin); tetracyclines (doxycycline) and glycylcyclines (tigecycline, eravacycline)',tg:'aminoglycosides bind helix 44 of 16S rRNA, inducing mRNA misreading and mistranslated membrane proteins; tetracyclines block aminoacyl-tRNA entry at the A site',fx:'aminoglycosides bactericidal; tetracyclines mostly bacteriostatic',sp:'aminoglycosides: aerobic Gram-negatives and staphylococci (proton-motive-force uptake excludes strict anaerobes); tetracyclines: broad, including intracellular pathogens',note:'Structural divergence between bacterial 70S and cytosolic 80S ribosomes confers selectivity. Newer tetracyclines (tigecycline, eravacycline) evade common Tet(M) ribosomal protection and efflux pumps.'},
 {k:'Ribosome 50S',hl:'50S',lab:'50S PTC & nascent exit tunnel',cls:'macrolides (erythromycin, azithromycin); lincosamides (clindamycin); chloramphenicol; oxazolidinones (linezolid, tedizolid); pleuromutilins (lefamulin); streptogramins',tg:'bind 23S rRNA at the peptidyl transferase centre (oxazolidinones, chloramphenicol, pleuromutilins) or the nascent peptide exit tunnel near A2058 (macrolides, causing context-dependent stalling)',fx:'mostly bacteriostatic (concentration-dependent cidal in some streptococci)',sp:'mainly Gram-positives and atypical bacteria; linezolid covers MRSA and vancomycin-resistant enterococci',note:'Evolutionary kinship between bacterial 70S and human mitochondrial ribosomes underlies dose- and duration-dependent myelosuppression with chloramphenicol and prolonged linezolid therapy.'},
 {k:'Nucleic acids',hl:'nuc',lab:'topoisomerases & RNAP',cls:'fluoroquinolones (ciprofloxacin, levofloxacin); gepotidacin and zoliflodacin (both FDA-approved 2025); rifamycins (rifampicin); nitroimidazoles (metronidazole)',tg:'quinolones trap DNA gyrase (GyrA/B) and topoisomerase IV (ParC/E) cleavage complexes, causing double-strand breaks; gepotidacin binds a separate site and hits both enzymes about equally; zoliflodacin targets GyrB; rifampicin binds RpoB and blocks the growing RNA once it is 2–3 nt long; metronidazole forms DNA-damaging nitro radicals',fx:'bactericidal',sp:'quinolones: broad; gepotidacin: uncomplicated UTI and urogenital gonorrhoea; zoliflodacin: gonorrhoea; rifampicin: mycobacteria and staphylococci (always combined); metronidazole: anaerobes and Helicobacter',note:'One rpoB mutation can abolish rifampicin activity, so it is not used alone to treat active infection. Quinolone resistance builds stepwise in gyrA and parC. High-level gepotidacin resistance needs changes in both enzymes, but some quinolone-resistant isolates already carry one of them.'},
 {k:'Folate',hl:'fol',lab:'tetrahydrofolate biosynthesis',cls:'sulfonamides (sulfamethoxazole); diaminopyrimidines (trimethoprim); combined as co-trimoxazole',tg:'sulfonamides mimic p-aminobenzoic acid (PABA) and competitively inhibit dihydropteroate synthase (FolP); trimethoprim inhibits dihydrofolate reductase (FolA)',fx:'each bacteriostatic alone; sequential blockade is often bactericidal',sp:'broad; urinary tract infections, Stenotrophomonas maltophilia, Nocardia and Pneumocystis jirovecii',note:'Humans acquire folate from the diet and lack FolP. Trimethoprim binds bacterial DHFR more than 10,000-fold more tightly than the human enzyme.'},
 {k:'Others',hl:'',lab:'specialised & mycobacterial',cls:'nitrofurantoin; isoniazid; bedaquiline; pretomanid; fidaxomicin',tg:'nitrofurantoin: nitroreductase-activated radicals hit multiple targets; isoniazid: KatG-activated adduct inhibits InhA mycolic acid synthesis; bedaquiline: F₀F₁-ATP synthase c-ring (AtpE); fidaxomicin: RNA polymerase switch region',fx:'varies by drug and physiological state',sp:'deliberately narrow: lower urinary tract (nitrofurantoin), Mycobacterium tuberculosis, or Clostridioides difficile',note:'Narrow-spectrum agents spare commensal microbiota. Fidaxomicin leaves most gut anaerobes intact, reducing C. difficile recurrence relative to oral vancomycin.'}];
let tgSel=0;
function scA1(n){return introPlate(n,{q:'How can a drug kill a bacterium inside a host without harming human cells?',
  belief:'Antibiotics exploit selective toxicity: they disable bacterial-specific pathways such as peptidoglycan assembly (MurJ, Lipid II, PBPs), the 70S ribosome, bacterial topoisomerases and folate synthesis. Bacteria counter with resistance, tolerance and persistence, and clinical microbiology measures and manages the margin between them.',
  items:['Targets by drug class (including MurJ, Lipid II & Lpt)','Five mechanisms of resistance','PBP mosaicism, Ambler β-lactamases & mobile genes','MIC, ECOFF, breakpoints and checkerboard synergy','Tolerance versus persistence (MDK₉₉ & MDK₉₉.₉₉)','Free-drug PK/PD indices','Stewardship and the discovery pipeline'],
  art:(cx,cy)=>bact(cx,cy-8,190,52,'')+T(cx,cy+66,'wall, membrane, ribosomes, DNA, folate','note mid f11'),artH:150});}
function scA2(n){
  const t=TARG[tgSel];
  const ex=explorer(n,{h:t.k,sub:'target: '+t.lab,rows:[['Drug classes',t.cls],['How they act',t.tg],['Effect',t.fx],['Spectrum',t.sp]],note:t.note,
    art:(cx,cy)=>bact(cx,cy,n?220:260,n?44:50,t.hl),artH:n?104:116},{y:20});
  return ex;
}
function resArt(cx,cy,n){
  const L=n?260:236, R=n?62:70;
  let s=rodCell2(cx,cy,L,R,{fill:'#E4E8D4',sw:3});
  s+=`<rect x="${FX(cx-L/2+7)}" y="${FX(cy-R+7)}" width="${L-14}" height="${2*R-14}" rx="${R-7}" fill="none" stroke="#B89A5E" stroke-width="1.6" stroke-dasharray="5 3"/>`;
  const drug=(x,y)=>`<circle cx="${FX(x)}" cy="${FX(y)}" r="4.5" fill="${RED}" stroke="${INK}" stroke-width=".7"/>`;
  // 1 enzyme destroys drug
  const ex=cx-L*.26, ey=cy+R*.22;
  s+=`<path d="M${FX(ex)} ${FX(ey)} l14 -8 a16 16 0 1 0 0 16 z" fill="${PAL.lilac}" stroke="${INK}" stroke-width="1"/>`+`<path d="M${FX(ex+20)} ${FX(ey-4)} l5 -3 m2 9 l5 2" stroke="${RED}" stroke-width="2.2"/>`+badge(ex-8,ey-26,1);
  // 2 altered target
  const tx=cx+L*.02, ty=cy-R*.25;
  s+=`<path d="M${FX(tx-14)} ${FX(ty-10)} h28 v20 h-28 z" fill="${PAL.blue}" stroke="${INK}" stroke-width="1"/><path d="M${FX(tx-5)} ${FX(ty-10)} l5 7 l5 -7" fill="#E4E8D4" stroke="${INK}" stroke-width="1"/>`+drug(tx+16,ty-18)+badge(tx-24,ty-14,2);
  // 3 efflux pump at right pole
  const px=cx+L/2-4;
  s+=`<rect x="${FX(px-9)}" y="${FX(cy-13)}" width="18" height="26" rx="4" fill="${PAL.teal}" stroke="${INK}" stroke-width="1"/>`+arw(px-34,cy,px+30,cy,{w:1.8})+drug(px-40,cy)+drug(px+38,cy)+badge(px+18,cy-26,3);
  // 4 porin loss at top
  const qx=cx-L*.12, qy=cy-R;
  s+=`<rect x="${FX(qx-7)}" y="${FX(qy-6)}" width="14" height="12" fill="${PAL.grey}" stroke="${INK}" stroke-width="1"/>`+drug(qx,qy-26)+`<path d="M${FX(qx-6)} ${FX(qy-17)} l12 0" stroke="${RED}" stroke-width="2.4"/>`+badge(qx-24,qy-20,4);
  // 5 bypass: blocked target plus an extra one that works
  const bx=cx+L*.16, by=cy+R*.36;
  s+=`<rect x="${FX(bx-12)}" y="${FX(by-8)}" width="24" height="16" rx="3" fill="${PAL.blue}" stroke="${INK}" stroke-width="1"/>`+drug(bx,by-12)+`<rect x="${FX(bx+18)}" y="${FX(by-8)}" width="24" height="16" rx="3" fill="${PAL.green}" stroke="${INK}" stroke-width="1"/>`+badge(bx-22,by+12,5);
  return s;}
function scA3(n){
  return artBullets(n,(cx,cy)=>resArt(cx,cy,n),260,200,[
   ['Inactivate or modify the drug','Ambler class A/C/D serine β-lactamases (CTX-M, KPC, AmpC, OXA-48) and class B Zn²⁺ metallo-β-lactamases (NDM, VIM, IMP) hydrolyse the β-lactam ring; AAC, APH and ANT enzymes modify aminoglycosides.'],
   ['Alter or remodel the target','Natural transformation builds mosaic pbp1a, pbp2x and pbp2b alleles in Streptococcus pneumoniae, which slow β-lactam acylation; gyrA/parC QRDR mutations, erm 23S rRNA methylation and vanA D-Ala–D-Lac precursors also lower binding.'],
   ['Pump it out','Tripartite RND efflux pumps such as AcrAB–TolC in E. coli and MexAB–OprM in Pseudomonas aeruginosa use the proton motive force to expel multiple unrelated drug classes.'],
   ['Keep it out','Loss or constriction of outer-membrane porins (OmpK35/OmpK36 in Klebsiella pneumoniae; OprD for imipenem in P. aeruginosa) restricts entry and compounds β-lactamase resistance.'],
   ['Bypass the target','An acquired low-affinity enzyme takes over: PBP2a (mecA) or its homologue (mecC) in MRSA, mobile dfrA/sul1–3 in folate synthesis, or L,D-transpeptidases bypassing D,D-transpeptidases.']],{gap:20,wn:41,ax:8,bx:320,by:34});
}
function scA4(n){
  const rows=[['Point mutations','gyrA, parC (QRDR): quinolones; rpoB: rifampicin; 23S rRNA: macrolides, linezolid','chromosome; arise during therapy and pass vertically'],
   ['PBP mosaicism','chimeric pbp1a, pbp2x and pbp2b slow β-lactam acylation; high-level penicillin resistance also needs a working murM (branched Lipid II)','S. pneumoniae chromosome via natural transformation from viridans streptococci'],
   ['ESBLs (Ambler class A)','CTX-M, TEM, SHV variants: penicillins and 3rd-gen cephalosporins; inhibited by avibactam','plasmids, mainly E. coli and K. pneumoniae'],
   ['Carbapenemases (classes A, B, D)','KPC (A), NDM/VIM/IMP (B, Zn²⁺), OXA-48 (D). Avibactam inhibits KPC and OXA-48, not class B; class B spares aztreonam; OXA-48 largely spares 3rd-gen cephalosporins','plasmids; Enterobacterales, Acinetobacter, Pseudomonas'],
   ['mecA / mecC','PBP2a (or the mecC homologue), a transpeptidase that β-lactams barely acylate: MRSA','SCCmec mobile cassette in S. aureus chromosome'],
   ['vanA','reprogrammes Lipid II to end in D-Ala–D-Lac (≈ 1000-fold lower vancomycin binding)','transposon Tn1546 on plasmids; enterococci, rarely S. aureus'],
   ['mcr-1','phosphoethanolamine transferase on LPS lipid A: colistin','plasmid, first reported in China (2015)']];
  const t=wtable(n,[n?'Gene':'Gene or change','Resists & mechanism','Where it lives'],rows,n?[[10,12],[110,16],[246,15]]:[[24,22],[210,30],[440,24]],{y0:28,R:n?354:620});
  const p=para(n?16:24,t.y+12,'Point mutations alter endogenous genes and spread mainly vertically, whereas mosaic PBP blocks arise by homologous recombination after natural transformation. Acquired genes travel horizontally on plasmids, transposons and integrons that co-locate multiple resistances, allowing one drug to co-select resistance to several.',n?50:92,'note start f13',17,1);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scA5(n){
  const C=[.25,.5,1,2,4,8,16,32], sp=n?38:66, x0=n?30:76, by=n?120:130;
  let s=G('a-fade',0,T(n?16:24,24,'broth microdilution, twofold steps (mg/L)','note start f12'));
  let tb='';C.forEach((c,i)=>{const x=x0+i*sp;tb+=tube(x,by,{w:n?16:20,h:n?62:70,turbid:c<4,full:.6,seed:i+2})+T(x,by+18,String(c),'mono mid f10');});
  s+=G('a-fade',.2,tb);
  const mx=x0+4*sp;
  s+=G('a-fade',.6,arw(mx,by+56,mx,by+26,{w:1.6,blue:1})+T(mx,by+70,'MIC = 4 mg/L','mono mid f12 acc'));
  s+=G('a-fade',.4,T(x0+1.5*sp,by-(n?74:82),'growth (turbid)','note mid f11')+T(x0+5.5*sp,by-(n?74:82),'no growth (clear)','note mid f11'));
  const y2=by+100, bx=n?16:24, bw=n?328:592, kx=v=>bx+bw*(Math.log2(v)+2)/8;
  s+=G('a-fade',.9,T(bx,y2,'illustrative clinical breakpoints','note start f12')+box(bx,y2+10,FX(kx(1)-bx),18,PAL.green,2)+box(FX(kx(1)),y2+10,FX(kx(4)-kx(1)),18,PAL.gold,2)+box(FX(kx(4)),y2+10,FX(bx+bw-kx(4)),18,PAL.rose,2)
    +T(FX((bx+kx(1))/2),y2+23,'S ≤ 1','mono mid f11')+T(FX((kx(1)+kx(4))/2),y2+23,'I','mono mid f11')+T(FX((kx(4)+bx+bw)/2),y2+23,'R > 4','mono mid f11'));
  const b=bullets(n?24:30,y2+64,[['Minimum inhibitory concentration','Lowest concentration preventing visible overnight growth from a standard ISO 20776-1 inoculum (≈ 500,000 CFU/mL). Broth microdilution is the reference; agar dilution, disc diffusion and gradient strips are calibrated against it.'],
   ['ECOFF and clinical breakpoints','Epidemiological cut-offs (ECOFFs) separate wild-type populations from acquired resistance. EUCAST and CLSI integrate ECOFFs, PK/PD targets and outcomes; EUCAST redefined I (2019) as “susceptible, increased exposure” (cf. CLSI SDD).']],n?44:88,{d0:1.1,gap:20});
  return {vb:n?slim(b.y-6):wide(b.y-6),s:s+b.s};
}
function scA6(n){
  const F=[0,.0625,.125,.25,.5,1], lab=['0','1/16','1/8','1/4','1/2','1'], c=n?32:34, gx=n?78:90, gy=44;
  let g='';
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){const fa=F[i], fb=F[5-j], inh=Math.sqrt(fa)+Math.sqrt(fb)>=1-1e-9, hi=(i===3&&5-j===3);
    g+=`<rect x="${gx+i*c}" y="${gy+j*c}" width="${c-3}" height="${c-3}" rx="4" fill="${inh?'#F3EEE2':TURB}" stroke="${hi?BLUE:INK}" stroke-width="${hi?2.4:.8}"/>`;}
  for(let i=0;i<6;i++)g+=T(gx+i*c+(c-3)/2,gy+6*c+12,lab[i],'mono mid f10');
  for(let j=0;j<6;j++)g+=T(gx-6,gy+j*c+(c-3)/2+4,lab[5-j],'mono end f10');
  g+=T(gx+3*c,gy+6*c+30,'drug A (× MIC alone)','note mid f12')+`<text transform="translate(${gx-42} ${gy+3*c}) rotate(-90)" class="note mid f12">drug B (× MIC alone)</text>`;
  let s=G('a-fade',0,g)+G('a-fade',.4,T(gx+6*c+4,gy+12,'turbid = growth','note start f11'));
  const fy=n?gy+6*c+60:gy+20, fx=n?16:330;
  s+=G('a-fade',.6,T(fx,fy+(n?0:30),'FICI = A/MIC(A) + B/MIC(B)','mono start '+(n?'f12':'f13')));
  const items=[['Read the first clear well','Under Loewe additivity, the ringed well inhibits growth at one quarter of each drug’s MIC alone: FICI = 0.25 + 0.25 = 0.5.'],['Interpret','≤ 0.5 synergy; > 0.5 to 4 no interaction (indifference); > 4 antagonism.'],['Clinical examples','Ampicillin damages the Enterococcus faecalis wall to admit gentamicin (or pairs with ceftriaxone to saturate PBPs) in endocarditis; avibactam protects aztreonam from the serine β-lactamases that NDM producers usually also carry.']];
  const b=n?bullets(24,fy+34,items,44,{d0:.8,gap:18}):bullets(346,fy+70,items,36,{d0:.8,gap:18});
  return {vb:n?slim(b.y-6):wide(Math.max(b.y-6,gy+6*c+44)),s:s+b.s};
}
function scA7(n){
  const A=n?axes(54,30,270,170,{xr:[0,24],yr:[2,9],xt:[[0,'0'],[6,'6'],[12,'12'],[18,'18'],[24,'24 h']],yt:[[3,'10³'],[5,'10⁵'],[7,'10⁷'],[9,'10⁹']],xlab:'time in drug',ylab:'CFU per mL'})
    :axes(70,30,320,190,{xr:[0,24],yr:[2,9],xt:[[0,'0'],[6,'6'],[12,'12'],[18,'18'],[24,'24 h']],yt:[[3,'10³'],[5,'10⁵'],[7,'10⁷'],[9,'10⁹']],xlab:'time in drug',ylab:'CFU per mL'});
  const res=t=>Math.min(8.8,7+t*.16), sus=t=>Math.max(2.2,7-t*.9), tol=t=>Math.max(2.2,7-t*.28), per=t=>Math.max(2.2,Math.log10(Math.pow(10,7)*(.999*Math.exp(-t*2.07)+.001*Math.exp(-t*.05))));
  let s=A.s+G('a-fade',.3,curve(A,res,{col:GREEN})+curve(A,tol,{col:'#C17A2C',dash:'6 3',to:17})+curve(A,per,{col:'#7D4A98'})+curve(A,sus,{col:'#2F5276',to:5.6}));
  s+=G('a-fade',.6,T(FX(A.px(14)),FX(A.py(res(14))-8),'resistant','note mid f11 halo')+T(FX(A.px(8.6)),FX(A.py(tol(8.6))-8),'tolerant','note start f11 halo')+T(FX(A.px(23)),FX(A.py(per(23))-8),'persisters','note end f11 halo')+T(FX(A.px(6)),FX(A.py(2.5)),'susceptible','note start f11 halo'));
  const items=[['Resistance','MIC rises, allowing net growth at clinically achievable drug concentrations.'],['Tolerance','MIC is unchanged, but the whole population dies slowly: the minimum duration for killing 99% (MDK₉₉) increases (e.g. growth arrest, or autolysin-defective S. pneumoniae, the R36A-derived mutants that defined tolerance in 1970).'],['Persistence','MIC and MDK₉₉ are unchanged, but a dormant subpopulation (<1%) survives killing, giving a biphasic curve and a long MDK₉₉.₉₉. Regrown, persisters yield a normal susceptible culture.']];
  const b=n?bullets(24,A.y+A.h+58,items,44,{d0:.9,gap:18}):bullets(420,42,items,28,{d0:.9,gap:16});
  const H=n?b.y-6:Math.max(b.y-6,A.y+A.h+46);
  const p=para(n?16:24,H+14,'Formalised by Brauner et al. (2016) and the Balaban et al. (2019) consensus, tolerance and persistence drive clinical relapse and serve as evolutionary stepping stones to resistance (Levin-Reisman et al. 2017), yet routine MIC testing cannot detect them.',n?50:92,'note start f13',17,1.6);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:s+b.s+p.s};
}
function scA8(n){
  const A=n?axes(50,34,280,160,{xr:[0,12],yr:[0,10],xt:[[0,'0'],[4,'4'],[8,'8'],[12,'12 h']],yt:[],xlab:'time after dose',ylab:'free concentration'})
    :axes(64,34,320,180,{xr:[0,12],yr:[0,10],xt:[[0,'0'],[4,'4'],[8,'8'],[12,'12 h']],yt:[],xlab:'time after dose',ylab:'free concentration'});
  const C=t=>11.2*(Math.exp(-.3*t)-Math.exp(-2.2*t)), MIC=2;
  let d='M'+FX(A.px(0))+' '+FX(A.py(0));for(let i=0;i<=60;i++){const t=12*i/60;d+=' L'+FX(A.px(t))+' '+FX(A.py(C(t)));}d+=' L'+FX(A.px(12))+' '+FX(A.py(0))+'Z';
  let s=A.s+G('a-fade',.2,`<path d="${d}" fill="${PAL.blue}" opacity=".45"/>`+curve(A,C,{col:'#2F5276'}));
  const t1=.1, t2=5.74, tm=Math.log(2.2/.3)/1.9, cm=C(tm);
  s+=G('a-fade',.5,ln(A.x,FX(A.py(MIC)),A.x+A.w,FX(A.py(MIC)),RED,1.4,'5 3')+T(A.x+A.w,FX(A.py(MIC)-5),'MIC','mono end f11 halo')
    +ln(FX(A.px(tm)),FX(A.py(cm)),FX(A.px(tm)+46),FX(A.py(cm)),'#6A5B47',1,'2 2')+T(FX(A.px(tm)+50),FX(A.py(cm)+4),'fCmax','mono start f11 halo')
    +T(FX(A.px(2.6)),FX(A.py(3.2)),'fAUC','mono mid f12 halo'));
  s+=G('a-fade',.8,`<path d="M${FX(A.px(t1))} ${FX(A.py(MIC)+8)} V${FX(A.py(MIC)+14)} H${FX(A.px(t2))} V${FX(A.py(MIC)+8)}" stroke="${INK}" stroke-width="1.2" fill="none"/>`+T(FX(A.px((t1+t2)/2)),FX(A.py(MIC)+27),'fT > MIC','note mid f11 halo'));
  const rows=[['fCmax/MIC','aminoglycosides; daptomycin','extended-interval high doses; peak ≈ 8–10 × MIC with post-antibiotic effect'],['fAUC/MIC','fluoroquinolones, vancomycin, azithromycin, tetracyclines, linezolid','total exposure over 24 h; vancomycin is monitored as total drug: AUC₂₄/MIC 400–600 for serious MRSA (2020 consensus, MIC taken as 1 mg/L)'],['fT > MIC','β-lactams (penicillins, cephalosporins, carbapenems)','free drug above MIC for ≈ 40–70% of interval (up to 100% in septic shock via extended infusions)']];
  const t=wtable(n,['Index','Drug classes','Dosing goal'],rows,n?[[10,10],[96,18],[226,16]]:[[24,16],[160,34],[400,32]],{y0:A.y+A.h+60,d0:1,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:s+t.s};
}
function scA9(n){
  const ev=[['sulfonamides',1935],['penicillins',1942],['aminoglycosides',1946],['tetracyclines',1948],['chloramphenicol',1949],['macrolides',1952],['glycopeptides',1958],['quinolones',1967],['oxazolidinones',2000],['lipopeptides',2003],['diarylquinolines (TB)',2012],['gepotidacin, zoliflodacin',2025]];
  const lw=n?132:170, x0=(n?10:24)+lw, x1=n?340:600, y0=34, rh=n?17:18, yr=v=>x0+(v-1930)/(2030-1930)*(x1-x0);
  let s=G('a-fade',0,T(n?10:24,20,'first clinical use of each class (approximate)','note start f12')+box(FX(yr(1967.5)),y0-6,FX(yr(1999.5)-yr(1967.5)),ev.length*rh+4,'#E7DEC9',2)
    +T(FX((yr(1967.5)+yr(1999.5))/2),y0+ev.length*rh+18,'discovery void','note mid f11'));
  ev.forEach((e,i)=>{const y=y0+i*rh+6;s+=G('a-fade',(.1+i*.06).toFixed(2),T(x0-8,y+4,e[0],'lab end '+(n?'f11':'f12'))+ln(x0,y,x1,y,'#C9BFAB',.6)+`<circle cx="${FX(yr(e[1]))}" cy="${y}" r="4" fill="#2F5276"/>`);});
  const ay=y0+ev.length*rh+26;
  s+=G('a-fade',.8,ln(x0,ay,x1,ay,'#6A5B47',1)+[1940,1980,2020].map(v=>T(FX(yr(v)),ay+14,String(v),'mono mid f10')).join(''));
  const items=[['Stewardship','Right drug, dose and duration; de-escalate once cultures return; adopt trial-backed shorter courses; curb agricultural antibiotic overuse.'],['Why the pipeline is thin','Culturable soil actinomycetes were mined by the 1960s, and Gram-negative porin/efflux barriers exclude most leads. Holding new drugs in reserve breaks sales-based revenue: Achaogen filed for bankruptcy in 2019, a year after plazomicin approval.'],['Incentives and new scaffolds','Delinked payments (UK NHS subscription model) and push funders (CARB-X, GARDP) pair with iChip soil screening (teixobactin, 2015), LPS-transport blockade (zosurabalpin, phase 3) and the topoisomerase inhibitors gepotidacin and zoliflodacin (FDA-approved 2025).']];
  const b=bullets(n?24:30,ay+46,items,n?44:88,{d0:1,gap:18});
  const H=b.y-6;
  const p=para(n?16:24,H+10,'Bacterial resistance directly caused ≈ 1.14 million deaths and was associated with ≈ 4.71 million in 2021 (GRAM, Lancet 2024). The earlier GRAM report put 2019 at 1.27 and 4.95 million (Lancet 2022). The 2024 study forecasts 1.91 million attributable deaths a year by 2050.',n?50:92,'note start f13',17,1.6);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:s+b.s+p.s};
}
const S=[
 {p:1,title:'Selective toxicity',draw:scA1,text:"An antibiotic succeeds only if it harms the bacterium far more than the host, a principle Paul Ehrlich called a magic bullet. The cleanest targets are structures absent from human cells, such as peptidoglycan and its Lipid II cycle, or divergent enough to hit selectively, like the 70S ribosome, bacterial topoisomerases and folate synthesis."},
 {p:1,title:'Targets and drug classes',chips:'targ',draw:scA2,text:"Antibiotics are grouped by the cellular machinery they disable. Select a target to inspect its major drug classes, molecular mechanisms (from MurJ, Lipid II, moenomycin and teixobactin to zosurabalpin and gepotidacin), effect and spectrum. The line between bactericidal and bacteriostatic is less sharp in practice than on paper, and depends on dose and organism."},
 {p:2,title:'Five ways to resist',draw:scA3,text:"Bacteria escape antibiotics through five core strategies: enzymatic destruction or modification, target alteration such as mosaic PBPs in Streptococcus pneumoniae, active efflux, porin loss, or metabolic bypass. Clinical multidrug-resistant isolates routinely stack several mechanisms behind the Gram-negative outer membrane."},
 {p:2,title:'Mutations and acquired genes',draw:scA4,text:"Resistance emerges through endogenous chromosomal mutations, homologous recombination of mosaic pbp1a, pbp2x and pbp2b alleles in pneumococci, or horizontal acquisition of mobile genes. Plasmid-borne ESBLs, Ambler class A, B and D carbapenemases, SCCmec-encoded PBP2a, Tn1546 vanA and mcr-1 drive the toughest hospital infections."},
 {p:3,title:'MIC and breakpoints',draw:scA5,text:"The minimum inhibitory concentration is the lowest twofold dilution preventing visible overnight growth in a standardised broth microdilution assay. Epidemiological cut-offs (ECOFFs) separate wild-type isolates from mutants, while EUCAST and CLSI clinical breakpoints translate the MIC into susceptible, susceptible at increased exposure, or resistant."},
 {p:3,title:'Synergy and the checkerboard',draw:scA6,text:"Checkerboard dilution arrays test two drugs simultaneously under Loewe additivity. The fractional inhibitory concentration index sums the fraction of each drug’s MIC required in combination: values of 0.5 or below indicate synergy, whereas values above 4 indicate antagonism, guiding regimens such as enterococcal endocarditis therapy and β-lactamase-inhibitor rescue."},
 {p:3,title:'Tolerance, resistance, persistence',draw:scA7,text:"Treatment failure does not always reflect a raised MIC. Tolerant populations keep the same MIC but die slowly across the whole culture (elevated MDK₉₉), whereas persisters are a small dormant subpopulation yielding a biphasic kill curve and an elevated MDK₉₉.₉₉. Both promote clinical relapse and accelerate the evolution of resistance."},
 {p:4,title:'PK/PD: dosing to the bug',draw:scA8,text:"Pharmacokinetics tracks unbound drug concentration in the patient over time, and pharmacodynamics links that exposure to bacterial killing. Aminoglycosides depend on peak concentration (fCmax/MIC), β-lactams on free time above MIC (fT > MIC, favouring extended infusions), and vancomycin or fluoroquinolones on total exposure (fAUC/MIC)."},
 {p:4,title:'Stewardship and the pipeline',draw:scA9,text:"Most antibiotic classes entered clinical use between 1935 and 1967, followed by a decades-long discovery void. Stewardship, delinked pull incentives such as the UK NHS subscription model, and novel scaffolds (including teixobactin, the LptB₂FGC inhibitor zosurabalpin, and the topoisomerase inhibitors gepotidacin and zoliflodacin, approved in 2025) aim to outpace a rising global burden."}];
/* species and gene names in upright text are set in italics; note text is italic already */
const ITW=/\b(?:[A-Z]\.\s(?=[a-z]{4})|(?:Streptococcus|Helicobacter|Mycobacterium|Klebsiella|Pseudomonas|Acinetobacter|Stenotrophomonas|Nocardia|Clostridioides|Staphylococcus|Enterococcus|Neisseria|pneumoniae|baumannii|aeruginosa|aureus|difficile|coli|subtilis|faecalis|tuberculosis|maltophilia|gyrA|parC|rpoB|erm|mecA|mecC|vanA|mcr-1|murM|lytA|pbp1a|pbp2x|pbp2b|amj)(?![\w-]))/g;
const ital=s=>s.replace(/<text ([^>]*)>([^<]*)<\/text>/g,(m,a,t)=>/class="[^"]*\bnote\b/.test(a)?m:`<text ${a}>${t.replace(ITW,'<tspan font-style="italic">$&</tspan>')}</text>`);
S.forEach(sc=>{const d=sc.draw;sc.draw=n=>{const r=d(n);return {...r,s:ital(r.s)};};});
const CHIPS={targ:{list:TARG.map(t=>t.k),get:()=>tgSel,set:k=>tgSel=k}};
