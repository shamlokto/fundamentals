/*META
{"title":"Viruses","eyebrow":"Virology · an animated primer","h1":"Viral architecture, Baltimore routes, replication factories and evolution","parts":["Particles","Classes","Replication","Evolution"],"foot":"Research-grade primer (Pass 2: primary literature and current debates). Mutation rates and genome sizes are typical values; bacteriophages are covered in the Bacteriophages primer.","description":"Viral architecture, giant viruses (Mimivirus, Pandoravirus, Tupanvirus) and virophages, Baltimore classes I–VII with ambisense and RT nuances, RNA capping and membrane/LLPS replication factories, RdRp proofreading and quasispecies, antigenic shift and drift, and zoonotic emergence."}
META*/
const BALT=[
 {k:'I · dsDNA',g:'double-stranded DNA',m:'host RNA polymerase II transcribes DNA in the nucleus; poxviruses and giant viruses (Nucleocytoviricota) carry their own RNA polymerase and capping enzymes in cytoplasmic factories',ex:'herpesviruses, adenoviruses, papillomaviruses, poxviruses, giant viruses (Mimivirus, Pandoravirus, Tupanvirus)',enz:'host Pol II (poxviruses & giant viruses: own)',note:'Spans from 5 kb polyomaviruses to 2.47 Mb Pandoravirus. Tupanvirus encodes all 20 aminoacyl-tRNA synthetases and ≈70 tRNAs, yet still lacks ribosomes.'},
 {k:'II · ssDNA',g:'single-stranded DNA',m:'host S-phase DNA polymerases convert the single strand into a dsDNA replicative form (RF), which host Pol II transcribes; rolling-circle or hairpin-primed synthesis yields new ssDNA genomes',ex:'parvoviruses (B19, adeno-associated virus), circoviruses, plant geminiviruses',enz:'host DNA & RNA polymerases (viral Rep nicks origin)',note:'Compact genomes (≈2–6 kb) with high evolutionary rates despite using host DNA polymerases; AAV needs a helper virus (adenovirus or herpesvirus) to replicate.'},
 {k:'III · dsRNA',g:'double-stranded RNA, usually segmented',m:'packaged viral RdRp transcribes mRNA from the (−) strand inside an intact inner capsid core, shielding dsRNA intermediates from cytosolic RIG-I and MDA5 sensors',ex:'reoviruses (10 segments), rotavirus (11 segments, childhood diarrhoea)',enz:'viral RdRp + capping enzymes (carried in virion)',note:'Host cells cannot transcribe dsRNA, so both polymerase and capping machinery enter inside the sub-viral particle and assemble in liquid-like viroplasms.'},
 {k:'IV · (+)ssRNA',g:'positive-sense single-stranded RNA',m:'the incoming genome acts directly as mRNA: ribosomes translate viral replicase, which builds (−)RNA intermediates inside ER/Golgi membrane factories to copy new (+) genomes',ex:'picornaviruses (polio, rhinovirus), coronaviruses (SARS-CoV-2), flaviviruses (dengue, Zika)',enz:'viral RdRp (translated on entry); CoV adds nsp14 ExoN',note:'Naked (+)ssRNA is infectious alone. Coronaviruses uniquely encode a 3′→5′ proofreading exonuclease (nsp14 ExoN), allowing ≈30 kb genomes.'},
 {k:'V · (−)ssRNA',g:'negative-sense single-stranded RNA',m:'a packaged viral RdRp transcribes nucleoprotein-coated (−)RNA into capped mRNAs; influenza replicates in the nucleus via cap-snatching (PB2/PA), whereas rhabdoviruses form cytoplasmic Negri bodies',ex:'rhabdoviruses (rabies), paramyxoviruses (measles), filoviruses (Ebola), influenza (8 segments), arenaviruses (ambisense)',enz:'viral RdRp (carried in virion as RNP)',note:'Ambisense nuance: arenaviruses (Lassa) and some bunyaviruses encode genes in both (−) and (+) orientations on the same RNA segment.'},
 {k:'VI · ssRNA-RT',g:'diploid (+)ssRNA, replicated through integrated dsDNA',gn:'diploid (+)RNA via integrated dsDNA',m:'packaged reverse transcriptase (with RNase H) copies RNA to dsDNA; integrase inserts the provirus into host chromatin, where host Pol II transcribes viral mRNA and genomes',ex:'retroviruses: HIV-1, HTLV-1, endogenous retroviruses (HERVs)',enz:'reverse transcriptase + integrase (carried in virion)',note:'Integration makes infection lifelong. Ancient germline integrations (HERVs) make up ≈8% of the human genome; HERV-W syncytin-1 was co-opted for placental fusion.'},
 {k:'VII · dsDNA-RT',g:'gapped dsDNA genome, replicated through an RNA pregenome',gn:'gapped dsDNA via RNA pregenome',m:'partially double-stranded circular DNA (rcDNA) is repaired in the nucleus to a cccDNA minichromosome; host Pol II transcribes pregenomic RNA, which viral RT copies back into rcDNA inside capsids',ex:'hepadnaviruses (hepatitis B virus), plant caulimoviruses',enz:'host Pol II + viral reverse transcriptase (P protein)',note:'Class VII was added after Summers and Mason (1982) showed HBV replicates via reverse transcription; nucleoside analogues (tenofovir, entecavir) therefore inhibit both HIV and HBV.'}];
let baltSel=3;
function icosa(cx,cy,r){let p='';for(let i=0;i<6;i++){const a=(-90+i*60)*Math.PI/180;p+=(i?'L':'M')+FX(cx+r*Math.cos(a))+' '+FX(cy+r*Math.sin(a));}p+='Z';
  const inner=`M${FX(cx)} ${FX(cy-r)} L${FX(cx+r*.5)} ${FX(cy+r*.29)} L${FX(cx-r*.5)} ${FX(cy+r*.29)} Z M${FX(cx)} ${FX(cy+r*.58)} L${FX(cx-r*.87)} ${FX(cy-r*.5)} M${FX(cx)} ${FX(cy+r*.58)} L${FX(cx+r*.87)} ${FX(cy-r*.5)}`;
  return `<path d="${p}" fill="${PAL.blue}" stroke="${INK}" stroke-width="1.4" class="tint"/><path d="${inner}" stroke="${INK}" stroke-width=".7" fill="none" opacity=".5"/>`;}
function helical(cx,cy,R){let s=`<rect x="${cx-R}" y="${cy-9}" width="${2*R}" height="18" rx="9" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.2" class="tint"/>`;
  for(let x=cx-R+5;x<cx+R;x+=6)s+=ln(FX(x),cy-9,FX(x),cy+9,INK,.6,'');
  s+=`<path d="M${cx-R} ${cy} H${cx+R}" stroke="${RNAC}" stroke-width="1.6" fill="none" opacity=".8"/>`;return s;}
function complexPhage(cx,cy){return `<path d="M${cx} ${cy-26} l16 9 v18 l-16 9 l-16 -9 v-18 Z" fill="${PAL.lilac}" stroke="${INK}" stroke-width="1.2" class="tint"/>`
  +`<rect x="${cx-3}" y="${cy+10}" width="6" height="18" fill="${PAL.lilac}" stroke="${INK}" stroke-width="1" class="tint"/>`
  +[-7,0,7].map(d=>ln(cx+d,cy+28,cx+d*1.6,cy+36,INK,1)).join('');}
function enveloped(cx,cy,r){let s=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${PAL.rose}" stroke="${INK}" stroke-width="1.3" class="tint"/>`;
  for(let i=0;i<12;i++){const a=i*30*Math.PI/180,x=cx+r*Math.cos(a),y=cy+r*Math.sin(a);s+=ln(FX(x),FX(y),FX(cx+(r+7)*Math.cos(a)),FX(cy+(r+7)*Math.sin(a)),INK,1)+`<circle cx="${FX(cx+(r+8)*Math.cos(a))}" cy="${FX(cy+(r+8)*Math.sin(a))}" r="2.3" fill="${PAL.teal}" stroke="${INK}" stroke-width=".6"/>`;}
  s+=`<circle cx="${cx}" cy="${cy}" r="${r*.5}" fill="${PAL.gold}" stroke="${INK}" stroke-width=".8" opacity=".8"/>`;return s;}
function scV1(n){return introPlate(n,{q:'Where does viral parasitism end, and how does genome logic dictate viral replication?',
  belief:'Viruses span from 2 kb ssDNA circles to 2.5 Mb giant viruses encoding aminoacyl-tRNA synthetases, yet every virus lacks ribosomes and ATP synthesis. Inside a host cell, its route to capped messenger RNA, its replication factory and its polymerase fidelity govern its entire biology.',
  items:['Capsid symmetry, envelopes and giant viruses','Baltimore classes I–VII and ambisense/RT nuances','Entry, capping and the replication cycle','Membrane DMVs, LLPS factories and polymerases','Error rates, proofreading and quasispecies','Antigenic shift, drift and zoonotic emergence'],
  art:(cx,cy)=>enveloped(cx,cy,26)+T(cx,cy+48,'an enveloped virion','note mid f12'),artH:150});}
function scV2(n){
  const cy=n?64:70;
  const xs=n?[64,152,240,312]:[110,250,400,540];
  let s=G('a-fade',0,icosa(xs[0],cy,26)+T(xs[0],cy+44,'icosahedral','note mid f12')
    +helical(xs[1],cy,n?36:46)+T(xs[1],cy+44,'helical','note mid f12')
    +complexPhage(xs[2],cy)+T(xs[2],cy+52,'complex','note mid f12')
    +enveloped(xs[3],cy,n?18:22)+T(xs[3],cy+48,'enveloped','note mid f12'));
  const b=bullets(n?24:30,n?150:150,[
    ['Capsid symmetry and quasi-equivalence','Repeating protein subunits economise genome space via Caspar–Klug icosahedral geometry (triangulation numbers T = 1, 3, 7…) or helical rods/coils (tobacco mosaic virus, rabies). Poxviruses and tailed phages adopt “complex” multi-layered architectures.'],
    ['Giant viruses and virophages','Nucleocytoviricota shattered the viral size barrier: Acanthamoeba polyphaga mimivirus (2003, 1.18 Mb, ≈400 nm), Pandoravirus salinus (2013, 2.47 Mb, ≈1 µm) and Tupanvirus (2018, all 20 aminoacyl-tRNA synthetases and ≈70 tRNAs, yet still no ribosomes). Virophages such as Sputnik (2008) even parasitise mimivirus factories.'],
    ['Envelopes, fusion spikes and stability','Many animal viruses bud through host membranes studded with fusion glycoproteins (influenza HA, HIV Env, coronavirus Spike). Enveloped virions enter by membrane fusion but are detergent-sensitive; naked capsids (norovirus, poliovirus) survive drying, stomach acid and surfaces.']],
    n?44:82,{d0:.4,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scV3(n){
  const c=BALT[baltSel];
  const ex=explorer(n,{h:'Baltimore class '+c.k,sub:(n&&c.gn)||c.g,
    rows:[['mRNA & replication',c.m],['Examples',c.ex],['Key enzyme',c.enz]],note:c.note},{y:n?34:40});
  return ex;
}
function scV4(n){
  const N=n?{at:{x:180,y:34,w:210,t:'attachment|(receptor binding)'},en:{x:180,y:104,w:210,t:'entry, fusion|& uncoating',f:PAL.blue},
     ge:{x:180,y:176,w:210,t:'factory: mRNA|& replication',f:PAL.gold},as:{x:180,y:250,w:210,t:'assembly &|packaging',f:PAL.green},
     ma:{x:90,y:322,w:146,t:'proteolytic|maturation',f:PAL.lilac},re:{x:270,y:322,w:150,t:'release:|lysis or budding',f:PAL.rose}}
   :{at:{x:110,y:70,w:160,t:'attachment|(receptor binding)'},en:{x:305,y:70,w:155,t:'entry, fusion|& uncoating',f:PAL.blue},
     ge:{x:505,y:70,w:160,t:'factory: mRNA|& replication',f:PAL.gold},as:{x:505,y:200,w:160,t:'assembly &|packaging',f:PAL.green},
     ma:{x:305,y:200,w:155,t:'proteolytic|maturation',f:PAL.lilac},re:{x:110,y:200,w:160,t:'release:|lysis or budding',f:PAL.rose}};
  const E=[['at','en',''],['en','ge',''],['ge','as',''],['as','ma',''],['ma','re','',{side:1}]];
  let s=G('a-fade',0,flow(N,E));
  const b=bullets(n?24:30,n?400:300,[
    ['Tropism and fusion triggers','Receptor binding sets host and tissue range (HIV uses CD4 + CCR5/CXCR4; SARS-CoV-2 uses ACE2). Entry often requires a second trigger: endosomal acidification (influenza HA) or host protease cleavage (TMPRSS2/cathepsins for coronavirus Spike).'],
    ['mRNA and 5′-end capping are the pivot','Host ribosomes demand a 5′ m7G cap (or an internal ribosome entry site, IRES). Viruses achieve this via nuclear host Pol II, self-encoded capping enzymes, cap-snatching or protein-primed IRES translation.'],
    ['Maturation and ESCRT release','Many virions bud as non-infectious immature shells and require proteolytic cleavage (HIV protease cleaving Gag) to become infectious. Enveloped viruses often hijack host ESCRT machinery to pinch off membranes without immediate cell lysis.']],
    n?44:82,{d0:.6,gap:22});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,330)),s:s+b.s};
}
function scV5(n){
  const items=[
   ['Membrane replication factories','(+)ssRNA viruses remodel ER or Golgi membranes into double-membrane vesicles (DMVs) or invaginated spherules to concentrate replicases and shield dsRNA from RIG-I and MDA5. Coronavirus DMVs carry a hexameric nsp3–nsp4 molecular pore (Wolff et al., 2020) that exports nascent RNA to the cytosol.'],
   ['Phase-separated factories (LLPS)','Many (−)ssRNA and dsRNA viruses assemble membraneless biomolecular condensates by liquid–liquid phase separation — rabies Negri bodies (N–P condensates), measles inclusions and reovirus viroplasms — while giant viruses construct massive cytoplasmic viroplasms.'],
   ['RNA capping and 5′-end disguise','Uncapped 5′-triphosphate RNA triggers RIG-I and IFIT1 restriction. Influenza snatches 10–13 nt host caps in the nucleus (PB2 binds the cap; PA endonuclease cleaves); coronaviruses encode nsp14 (N7-MTase) and nsp16 (2′-O-MTase) for cap-1; picornaviruses bypass capping with a 5′ VPg protein and IRES.'],
   ['RdRp, proofreading and RT','Most viral RdRps lack proofreading (a prime target for remdesivir and molnupiravir); coronaviruses uniquely encode a 3′→5′ exonuclease (nsp14 ExoN) enabling ≈30 kb genomes. Reverse transcriptase (Temin and Baltimore, 1970) drives classes VI and VII.']];
  const c=cards(n,items,{y:20});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scV6(n){
  const A=n?axes(58,36,268,150,{xr:[2,10],yr:[-9,-3],logx:0,xt:[[3,'DNA pol'],[6,'RT'],[9,'RNA pol']],yt:[[-4,'high'],[-8,'low']],xlab:'polymerase (more error-prone →)',ylab:'mutation rate (log)'})
    :axes(72,40,300,160,{xr:[2,10],yr:[-9,-3],xt:[[3,'DNA pol'],[6,'reverse transcr.'],[9,'RNA pol']],yt:[[-4,'high'],[-8,'low']],xlab:'polymerase (more error-prone →)',ylab:'mutation rate (per nt, log)'});
  const pts=[[3,-8.2,'herpes'],[6,-5.2,'HIV'],[7.4,-5.9,'CoV (ExoN)'],[9,-4.1,'influenza']];
  let s=A.s;
  s+=G('a-fade',.3,pts.map(p=>`<circle cx="${FX(A.px(p[0]))}" cy="${FX(A.py(p[1]))}" r="4.5" fill="${PAL.rose}" stroke="${INK}" stroke-width="1"/>`).join('')
    +curve(A,x=>-9+(x-2)*(6/8),{col:'#2F5276',dash:'5 4'}));
  {const dx=[10,-9,9,-9],dy=[-8,-7,14,-8],an=['start','end','start','end'];
   s+=G('a-fade',.5,pts.map((p,i)=>T(FX(A.px(p[0])+dx[i]),FX(A.py(p[1])+dy[i]),p[2],'note '+an[i]+' f12 halo')).join(''));}
  const b=bullets(n?24:400,n?A.y+A.h+54:52,[
    ['Quasispecies and error threshold','Error-prone RNA viruses replicate as a mutant cloud (quasispecies) around a consensus. Selection acts immediately on the swarm, driving rapid single-drug resistance, but caps genome length near Eigen’s error threshold.'],
    ['Proofreading and lethal mutagenesis','Coronaviruses break the RNA length ceiling (≈30 kb) with their nsp14 ExoN proofreading domain. Pushing RNA polymerases past the error threshold with mutagenic nucleosides (molnupiravir, favipiravir) causes lethal mutagenesis.'],
    ['Recombination and template switching','Copy-choice template switching stitches two co-infecting genomes together, generating mosaic lineages (such as SARS-CoV-2 XBB and circulating recombinant HIV forms) and complicating vaccines.']],
    n?44:34,{d0:.6,gap:20});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,A.y+A.h+50)),s:s+b.s};
}
function scV7(n){
  // eight influenza A segments, longest first (nt): PB2 2341, PB1 2341, PA 2233, HA 1778, NP 1565, NA 1413, M 1027, NS 890
  const SEG=[['PB2',2341],['PB1',2341],['PA',2233],['HA',1778],['NP',1565],['NA',1413],['M',1027],['NS',890]];
  const k=n?.03:.034, dy=n?15:17;
  const genome=(x,y0,cols)=>SEG.map((g,i)=>`<rect x="${x}" y="${FX(y0+i*dy-5)}" width="${FX(g[1]*k)}" height="9" rx="3" fill="${cols[i]}" stroke="${INK}" stroke-width=".8" class="tint"/>`).join('');
  const HU=SEG.map(()=>PAL.blue), AV=SEG.map(()=>PAL.green), RE=SEG.map((g,i)=>(i===1||i===3)?PAL.green:PAL.blue);
  let s='';
  if(!n){
    const y0=74;
    s+=G('a-fade',0,SEG.map((g,i)=>T(60,y0+i*dy+4,g[0],'mono end f12')).join('')
      +T(106,y0-20,'human H2N2','lab mid f13')+genome(66,y0,HU)
      +T(212,y0-20,'avian virus (H3)','lab mid f13')+genome(172,y0,AV));
    s+=G('a-fade',.3,arw(258,y0+60,292,y0+60)+blob(346,y0+60,50,62,PAL.sand)
      +T(346,y0+52,'co-infected','lab mid f12')+T(346,y0+68,'cell','lab mid f12')+arw(400,y0+60,432,y0+60));
    s+=G('a-fade',.6,T(480,y0-20,'1968 pandemic H3N2','lab mid f13')+genome(440,y0,RE)
      +SEG.map((g,i)=>(i===1||i===3)?Tc(528,y0+i*dy+4,g[0]+' from bird',GREEN,12,'mono start','600'):T(528,y0+i*dy+4,g[0],'mono start f12')).join(''));
    const yd=228;
    s+=G('a-fade',.9,T(30,yd,'Drift, by contrast: point mutations build up in HA year after year','note start f13')
      +[0,1,2].map(c=>{const x=60+c*180;return T(x-6,yd+28,['year 1','year 4','year 8'][c],'note end f12')
        +`<rect x="${x}" y="${yd+18}" width="${FX(1778*k)}" height="9" rx="3" fill="${PAL.blue}" stroke="${INK}" stroke-width=".8" class="tint"/>`
        +[12,30,44,22,50].slice(0,c*2).map(m=>`<rect x="${x+m}" y="${yd+17}" width="2.4" height="11" fill="${INK}"/>`).join('')
        +T(x+64,yd+27,'HA','mono start f12');}).join(''));
  } else {
    const y0=66;
    s+=G('a-fade',0,SEG.map((g,i)=>T(40,y0+i*dy+4,g[0],'mono end f12')).join('')
      +T(81,y0-20,'human H2N2','lab mid f12')+genome(46,y0,HU)
      +T(240,y0-20,'avian virus (H3)','lab mid f12')+genome(205,y0,AV));
    const yc=y0+8*dy+34;
    s+=G('a-fade',.3,arw(81,y0+8*dy,150,yc-8)+arw(240,y0+8*dy,210,yc-8)+blob(180,yc+10,74,22,PAL.sand)+T(180,yc+15,'co-infected cell','lab mid f12')
      +arw(180,yc+33,180,yc+58));
    const yr=yc+90;
    s+=G('a-fade',.6,T(180,yr-20,'1968 pandemic H3N2','lab mid f12')+SEG.map((g,i)=>T(116,yr+i*dy+4,g[0],'mono end f12')).join('')+genome(122,yr,RE)
      +[1,3].map(i=>Tc(196,yr+i*dy+4,'from bird',GREEN,12,'mono start','600')).join(''));
    var ydN=yr+8*dy+26;
    s+=G('a-fade',.9,T(16,ydN,'Drift: point mutations build up in HA','note start f13')
      +[0,1,2].map(c=>{const y=ydN+20+c*18,x=96;return T(86,y+4,['year 1','year 4','year 8'][c],'note end f12')
        +`<rect x="${x}" y="${y-5}" width="${FX(1778*k)}" height="9" rx="3" fill="${PAL.blue}" stroke="${INK}" stroke-width=".8" class="tint"/>`
        +[10,26,38,18,46].slice(0,c*2).map(m=>`<rect x="${x+m}" y="${y-6}" width="2.4" height="11" fill="${INK}"/>`).join('');}).join(''));
  }
  const b=bullets(n?24:30,n?ydN+92:290,[
    ['Antigenic drift and immune imprinting','Point mutations in the globular head of haemagglutinin (HA) and neuraminidase (NA) erode neutralising antibody fit year by year, requiring biannual WHO vaccine strain updates alongside childhood immune imprinting effects.'],
    ['Antigenic shift by reassortment','Co-infection of one cell with two segmented influenza strains shuffles intact gene segments, producing an antigenically novel HA/NA overnight: the 1957 H2N2, 1968 H3N2 (human H2N2 + avian H3 and PB1) and 2009 triple-reassortant H1N1 pandemics all arose this way.'],
    ['Receptor and polymerase host barriers','Wild waterfowl are the primary reservoir (avian HA prefers α2,3-linked sialic acid; human upper airway bears α2,6-linked sialic acid). Pigs express both receptors as a mixing vessel, while mammalian adaptation also selects polymerase mutations such as PB2 E627K.']],
    n?44:82,{d0:.6,gap:22});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,250)),s:s+b.s};
}
function scV8(n){
  const rows=[
   ['HIV-1','chimpanzee SIVcpz','bushmeat contact, c. 1920s','global human adaptation'],
   ['SARS-CoV-1','bats via civets','wildlife markets, 2002','contained, ≈8,000 cases'],
   ['SARS-CoV-2','sarbecovirus (bats)','late 2019','pandemic, now endemic'],
   ['MERS-CoV','bats via dromedaries','2012 onward','repeated camel spillover'],
   ['Nipah','fruit bats via pigs/sap','1998 onward','high fatality, small chains'],
   ['Influenza A','wild waterfowl','recurring (poultry, pigs, cattle)','epidemic & pandemic shifts'],
   ['Rabies','mammals (dogs, bats)','ancient','near-100% fatal once clinical']];
  const t=wtable(n,['Virus','Reservoir','Spillover','Outcome'],rows,
    n?[[10,10],[96,12],[200,12],[290,10]]:[[24,14],[180,18],[330,20],[500,18]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Zoonotic emergence requires reservoir carriage, cross-species contact and onward human transmission — clearing receptor, innate-interferon and polymerase barriers. Bats harbour diverse RNA viruses with little pathology thanks to dampened NLRP3/STING inflammation alongside constitutive interferon defences. Genomic and wastewater surveillance at animal–human interfaces catches spillovers early.',n?50:92,'note start f13',17,.6);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
const S=[
 {p:1,title:'What a virus is',draw:scV1,text:"Viruses span from tiny 2 kb DNA circles to 2.5 Mb giant viruses encoding aminoacyl-tRNA synthetases, yet every virus lacks ribosomes and ATP synthesis. Once inside a host cell, its route to capped messenger RNA, its replication factory and its polymerase fidelity govern its entire life cycle."},
 {p:1,title:'Capsids, envelopes and giants',draw:scV2,text:"Capsids economise genome space through Caspar–Klug icosahedral or helical symmetry, while many animal viruses add a host-derived lipid envelope studded with fusion spikes. Giant viruses of amoebae — Mimivirus, Pandoravirus and Tupanvirus — shattered the size barrier and are even parasitised in their own factories by virophages such as Sputnik."},
 {p:2,title:'Baltimore classes and nuances',chips:'balt',draw:scV3,text:"David Baltimore sorted viruses in 1971 by how their genomes reach messenger RNA, with class VII (hepadnaviruses) added after 1982. Pick a class to inspect its mRNA route, key enzymes and modern nuances, from ambisense arenaviruses and proofreading coronaviruses to endogenous retroviruses."},
 {p:3,title:'The replication cycle',draw:scV4,text:"Every viral infection runs through receptor-specific attachment, fusion and uncoating, mRNA synthesis and replication inside a factory, assembly, proteolytic maturation and release. Receptor usage and proteolytic triggers set tropism, while 5′-end capping or IRES translation is the pivot for host ribosomes."},
 {p:3,title:'Factories, capping and polymerases',draw:scV5,text:"Viruses hide replication intermediates inside ER-derived double-membrane vesicles — coronavirus DMVs export RNA through hexameric nsp3–nsp4 pores — or liquid–liquid phase-separated condensates such as rabies Negri bodies. They also disguise mRNA 5′ ends via cap-snatching, viral methyltransferases or VPg priming to evade RIG-I and IFIT1."},
 {p:4,title:'Error rates and quasispecies',draw:scV6,text:"Error-prone RNA polymerases generate mutant swarms called quasispecies that adapt rapidly but cap genome size near Eigen’s error threshold. Coronaviruses break that ceiling with their nsp14 ExoN proofreading exonuclease, while mutagenic drugs such as molnupiravir push RNA viruses into lethal mutagenesis."},
 {p:4,title:'Antigenic shift and drift',draw:scV7,text:"Influenza escapes immunity by two distinct routes. Drift accumulates point mutations in haemagglutinin and neuraminidase year after year, whereas shift reassorts whole genome segments during co-infection — as in 1968, when human H2N2 acquired avian H3 and PB1 to launch pandemic H3N2."},
 {p:4,title:'Zoonotic emergence',draw:scV8,text:"Most emerging human viruses jump from animal reservoirs such as bats or waterfowl, crossing receptor, interferon and polymerase host barriers. Bats tolerate high viral loads through dampened NLRP3 and STING inflammation, making genomic surveillance at animal–human interfaces essential."}];
const CHIPS={balt:{list:BALT.map(b=>b.k),get:()=>baltSel,set:k=>baltSel=k}};
