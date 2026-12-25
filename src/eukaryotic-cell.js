/*META
{"title":"Organelles and Endosymbiosis","eyebrow":"Cell structure · an animated primer","h1":"Eukaryotic compartments, Asgard archaea and endosymbiosis","parts":["Compartments","Trafficking","Eukaryogenesis"],"foot":"Research-grade primer (Pass 2: primary literature and current debates). Organelles are schematic and not to scale; gene counts and phylogenomic placements reflect current comparative and structural studies.","description":"Eukaryotic organelles and membrane contact sites, secretory and endocytic pathways, intracellular pathogen hijacking, Asgard archaea (Heimdallarchaeia) and eukaryogenesis, mitochondrial and plastid endosymbiosis, genome reduction and secondary plastids."}
META*/
function euCell(cx,cy,k=1){
  let s=`<ellipse cx="${cx}" cy="${cy}" rx="${110*k}" ry="${78*k}" fill="#EEF0E2" stroke="${INK}" stroke-width="1.6" class="tint"/>`;
  s+=`<circle cx="${cx-28*k}" cy="${cy}" r="${28*k}" fill="#D9CDE6" stroke="${INK}" stroke-width="1.4"/><circle cx="${cx-28*k}" cy="${cy}" r="${10*k}" fill="#B9A0C8"/>`;
  for(let i=0;i<3;i++)s+=`<path d="M${cx-28*k+(32+i*7)*k} ${cy-26*k} q ${10*k} ${26*k} 0 ${52*k}" stroke="#7D4A98" stroke-width="${2*k}" fill="none"/>`;
  for(let i=0;i<4;i++)s+=`<path d="M${cx+30*k} ${cy-30*k+i*7*k} h ${34*k-i*4*k}" stroke="#C99A2E" stroke-width="${3*k}" stroke-linecap="round"/>`;
  s+=`<ellipse cx="${cx+55*k}" cy="${cy+32*k}" rx="${22*k}" ry="${11*k}" fill="#E7A99B" stroke="${INK}"/><path d="M${cx+38*k} ${cy+32*k} q 5 -8 10 0 q 5 8 10 0 q 5 -8 10 0 q 5 8 10 0" stroke="${INK}" fill="none" stroke-width=".8"/>`;
  s+=`<circle cx="${cx-70*k}" cy="${cy+40*k}" r="${8*k}" fill="#C6D3A8" stroke="${INK}"/><circle cx="${cx+20*k}" cy="${cy+50*k}" r="${7*k}" fill="#E0C88A" stroke="${INK}"/>`;
  return s;}
function scK1(n){return introPlate(n,{q:'How did a compartmentalised eukaryotic cell arise from an Asgard archaeon and bacterial symbionts?',
  belief:'Eukaryotes divide chemistry across membrane-bound organelles linked by vesicle traffic and membrane contact sites. Phylogenomics and cryo-ET place the host within Asgard archaea (near Heimdallarchaeia), while mitochondria and plastids descend from bacterial endosymbionts.',
  items:['A tour of the organelles and contact sites','The secretory and endocytic pathways','Intracellular pathogens that hijack traffic','Asgard archaea, Heimdallarchaeia & eukaryogenesis','Endosymbiosis, gene transfer and protein import','Secondary plastids and reduced mitochondria'],
  art:(cx,cy)=>euCell(cx,cy,1)+T(cx-28,cy+44,'nucleus','note mid f10')+T(cx+48,cy-38,'Golgi','note mid f10')+T(cx+70,cy+94,'mitochondrion','note mid f10')+ln(cx+62,cy+44,cx+68,cy+84,'#9A8E78',.8)+T(cx+4,cy-31,'ER','note mid f10'),artH:180});}
function scK2(n){
  const items=[['Nucleus','Chromosomes sit behind a double nuclear envelope perforated by nuclear pore complexes; separating transcription from translation permits spliceosomal intron removal.'],['Endoplasmic reticulum','Rough ER imports secreted and membrane proteins via Sec61 (homologue of bacterial SecY); smooth ER makes lipids and forms membrane contact sites (MCS) with other organelles.'],['Golgi apparatus','Polarised cisternae trim and rebuild N- and O-glycans, then sort cargo towards the plasma membrane, endosomes or lysosomes.'],['Endosomes & lysosomes','Sort endocytosed cargo and digest macromolecules at pH ≈ 4.5–5 maintained by V-ATPase proton pumps.'],['Mitochondria','Generate ATP by oxidative phosphorylation and assemble iron–sulfur clusters and haem; inner-membrane cristae are shaped by MICOS.'],['Plastids','Sites of oxygenic photosynthesis and isoprenoid/fatty-acid synthesis in plants and algae; descended from a cyanobacterium.'],['Peroxisomes','Catalyse β-oxidation of very-long-chain fatty acids and H₂O₂ detoxification via catalase; import folded proteins via Pex peroxins without a genome.'],['Cytoskeleton','Actin, microtubules and motor proteins (myosin, kinesin, dynein) drive vesicle transport; Asgard archaea already encode Lokiactin filaments.']];
  const c=cards(n,items,{y:20,cw:6.5});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scK3(n){
  const N=n?{r:{x:80,y:40,w:120,t:'ribosome'},er:{x:80,y:120,w:120,t:'ER',f:'#D9CDE6'},cg:{x:80,y:210,w:120,t:'cis-Golgi',f:'#E0C88A'},tg:{x:270,y:210,w:120,t:'trans-Golgi',f:'#E0C88A'},
      pm:{x:180,y:300,w:140,t:'plasma|membrane'},en:{x:270,y:120,w:120,t:'endosome',f:'#E7A99B'},ly:{x:270,y:40,w:120,t:'lysosome',f:'#E7A99B'}}
    :{r:{x:50,y:60,w:88,t:'ribosome'},er:{x:208,y:60,w:70,t:'ER',f:'#D9CDE6'},cg:{x:356,y:60,w:100,t:'cis-Golgi',f:'#E0C88A'},tg:{x:526,y:60,w:110,t:'trans-Golgi',f:'#E0C88A'},
      pm:{x:526,y:220,w:120,t:'plasma|membrane'},en:{x:330,y:220,w:110,t:'endosome',f:'#E7A99B'},ly:{x:130,y:220,w:110,t:'lysosome',f:'#E7A99B'}};
  const E=n?[['r','er','SRP, Sec61',{side:1}],['er','cg','COPII',{side:-1}],['cg','er','COPI',{bend:-30,dash:'4 3',off:10}],['cg','tg','',{}],['tg','pm','secretion',{side:1}],['tg','en','M6P',{side:-1}],['en','ly','',{}]]
    :[['r','er','SRP, Sec61',{side:-1}],['er','cg','COPII',{side:-1,lx:-6}],['cg','er','COPI (retrieval)',{bend:-40,dash:'4 3',off:10}],['cg','tg','maturation',{side:-1}],['tg','pm','secretory vesicles',{side:-1}],['tg','en','mannose-6-P tag',{side:1}],['en','ly','',{}],['pm','en','endocytosis (clathrin)',{bend:-40,dash:'4 3',side:-1,off:12}]];
  let s=G('a-fade',0,flow(N,E));
  const by=n?360:290;
  const b=bullets(n?24:30,by,[['Coats, Rabs and SNAREs','COPII (Sar1/Sec23–24) buds from ER, COPI (Arf1) retrieves from Golgi, and clathrin buds from TGN and plasma membrane. Rab GTPases recruit tethers while trans-SNARE zipping drives bilayer fusion.'],
    ['Glycan quality control','N-glycans built on dolichol-PP (the eukaryotic counterpart of bacterial Und-P) are transferred onto Asn-X-Ser/Thr in the ER, guiding calnexin/calreticulin folding before Golgi remodelling; misfolded chains exit via ERAD.'],
    ['Sorting signals & contact sites','Signal peptides engage SRP–Sec61, KDEL retrieves escaped ER residents, and mannose-6-phosphate (M6P) diverts hydrolases to lysosomes. Non-vesicular lipid and Ca²⁺ exchange also occurs directly at ER–organelle membrane contact sites.']],n?44:88,{d0:1.2,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scK4(n){
  const items=[['Phagocytosis','Macrophages and amoebae engulf bacteria into phagosomes that mature from Rab5 to Rab7, fuse with lysosomes (acidifying to pH ≈ 4.5–5 via V-ATPase), and deploy NOX2 reactive oxygen and cathepsins.'],
   ['<tspan font-style="italic">Legionella pneumophila</tspan>','Its Dot/Icm type IV secretion system injects over 300 effectors that hijack host Rab1 and ER-derived vesicles, disguising the Legionella-containing vacuole as rough ER to evade lysosomes.'],
   ['<tspan font-style="italic">Salmonella enterica</tspan>','Its SPI-2 type III secretion system delivers effectors (such as SifA) that stabilise the Salmonella-containing vacuole via SKIP–kinesin and extend membrane tubules along microtubules.'],
   ['<tspan font-style="italic">Mycobacterium tuberculosis</tspan>','Arrests phagosome maturation (blocking Rab5→Rab7 conversion and V-ATPase recruitment) and uses its ESX-1 type VII system to permeabilise the vacuole membrane.'],
   ['<tspan font-style="italic">Listeria</tspan> and <tspan font-style="italic">Shigella</tspan>','Escape the phagosome into the cytosol (via listeriolysin O or IpaB/C) and recruit host Arp2/3 (via ActA or IcsA) to polymerise actin tails for cell-to-cell spread.'],
   ['<tspan font-style="italic">Chlamydia trachomatis</tspan>','Replicates inside a non-fusogenic inclusion; T3SS Inc effectors intercept Golgi-derived sphingolipids and establish ER–inclusion membrane contact sites.']];
  const c=cards(n,items,{y:20,cw:6.5});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
const EUK_MODES=[
 {k:'Asgard phylogeny',h:'Eukaryotes nest within Asgard archaea',sub:'Two-domain tree · Heimdallarchaeia',
  rows:[['2015–2017','Spang et al. (2015) discover Lokiarchaeota; Zaremba-Niedzwiedzka et al. (2017) define the Asgard superphylum encoding actin, ESCRT, ubiquitin and Rab-like GTPases'],
   ['2023–2025','Eme et al. (2023, Nature) place eukaryotes inside Heimdallarchaeia as sister to Hodarchaeales; Zhang et al. (2025, Nature) debate a deeper branching outside Heimdallarchaeia within Asgardarchaeota'],
   ['Implication','Supports a two-domain tree of life: eukaryotes arose from an Asgard archaeal host rather than as a separate sister domain to all Archaea']],
  note:'Eukaryotic informational and cytoskeletal systems trace to Asgard archaea, whereas most metabolic enzymes and G3P ester membrane lipids reflect bacterial contributions.'},
 {k:'Cultured Asgards',h:'Protrusions and Lokiactin without organelles',sub:'Promethearchaeum & L. ossiferum',
  rows:[['MK-D1 (2020)','Imachi et al. isolate Promethearchaeum syntrophicum after 12 years of enrichment from deep-sea sediment: an obligately syntrophic amino-acid degrader partnered with Methanogenium'],
   ['L. ossiferum (2023)','Rodrigues-Oliveira et al. enrich Ca. Lokiarchaeum ossiferum (7–14 d doubling); cryo-ET reveals a Lokiactin cytoskeleton inside long, branched surface protrusions'],
   ['Cell interior','Both isolates remain internally simple, lacking a nucleus or endomembranes despite expressing ESCRT-III, actin, profilin and ubiquitin homologues']],
  note:'Asgard archaea show that complex actin-driven protrusions and syntrophic partner contact predated phagocytosis and internal organelles.'},
 {k:'Symbiosis models',h:'Entangle–engulf–endogenise vs mito-late',sub:'Asgard host & protomitochondrion',
  rows:[['Syntrophy / E³','Hydrogen hypothesis (Martin & Müller, 1998) and E³ model (Imachi et al., 2020): an anaerobic Asgard host entangled an H₂/O₂-exchanging alphaproteobacterium with surface protrusions before internalisation'],
   ['Mito-late','Phagocytosing-archaeon models propose that internal membranes and primitive phagocytosis evolved before mitochondrial acquisition; timing remains actively debated'],
   ['Lipid transition','How the host replaced archaeal G1P ether lipids with bacterial-type G3P ester membranes during eukaryogenesis remains an open mechanistic puzzle']],
  note:'Whether mitochondria arrived early (driving endomembrane expansion) or late, LECA already possessed a nucleus, spliceosome, secretory pathway and mitochondria.'}];
let eukSel=0;
function drawEukArt(cx,cy,n){
  const W=n?328:580, x0=cx-W/2, y0=cy-58;
  if(eukSel===0){
    // Rooted 2-domain schematic tree with endosymbiotic arrow from Alphaproteobacteria to Eukarya
    const tx=n?x0+6:x0+60, rx=n?x0+176:x0+W-190;
    const b1=n?22:34, ax=tx+(n?54:78), hx=tx+(n?98:170), h2=n?24:34;
    let s=`<path d="M${tx} ${y0+66} H${tx+b1} M${tx+b1} ${y0+22} V${y0+104}" stroke="${INK}" stroke-width="1.4" fill="none"/>`;
    // Bacteria branch (top)
    s+=`<path d="M${tx+b1} ${y0+22} H${rx}" stroke="${INK}" stroke-width="1.4" fill="none"/>`
      +T(rx+6,y0+26,n?'Bacteria (α-proteo.)':'Bacteria (α-proteobacteria)','lab start f12');
    // Archaea branch (bottom) -> Eury/TACK + Asgard -> Heimdallarchaeia -> Hodarchaeales + Eukarya
    s+=`<path d="M${tx+b1} ${y0+104} H${ax} M${ax} ${y0+58} V${y0+112}" stroke="${INK}" stroke-width="1.4" fill="none"/>`
      +`<path d="M${ax} ${y0+112} H${rx}" stroke="${INK}" stroke-width="1.4" fill="none"/>`+T(rx+6,y0+116,n?'Eury- / TACK':'Euryarchaeota / TACK','note start f11')
      +`<path d="M${ax} ${y0+58} H${hx} M${hx} ${y0+48} V${y0+84}" stroke="${INK}" stroke-width="1.6" fill="none"/>`
      +T((ax+hx)/2,y0+52,'Asgard','note mid f11')
      +`<path d="M${hx} ${y0+84} H${rx}" stroke="${INK}" stroke-width="1.4" fill="none"/>`+T(rx+6,y0+88,n?'Loki- / Thorarchaeia':'Loki- / Thorarchaeia','note start f11')
      +`<path d="M${hx} ${y0+48} H${hx+h2} M${hx+h2} ${y0+42} V${y0+66}" stroke="${BLUE}" stroke-width="1.8" fill="none"/>`
      +`<path d="M${hx+h2} ${y0+66} H${rx}" stroke="${BLUE}" stroke-width="1.6" fill="none"/>`+T(rx+6,y0+70,n?'Hodarchaeales':'Hodarchaeales (Heimdall.)','note start f11')
      +`<path d="M${hx+h2} ${y0+42} H${rx}" stroke="${BLUE}" stroke-width="2.2" fill="none"/>`+Tc(rx+6,y0+46,'Eukarya',BLUE,12,'lab start','600');
    // Endosymbiosis dashed blue arrow from Bacteria to Eukarya stem
    s+=arw(rx-38,y0+25,rx-12,y0+40,{blue:1,dash:'4 3',w:1.5})+T(rx-44,y0+14,'mitochondrion','note end f11');
    return s;
  }
  if(eukSel===1){
    // Cultured Asgard archaeon with actin-supported branching protrusions contacting a syntrophic partner
    const ax=cx-(n?42:76), ay=cy+2, px=cx+(n?66:96), py=cy-6;
    let s='';
    // Protrusions from Asgard cell
    s+=`<path d="M${ax+20} ${ay-8} C ${ax+54} ${ay-24}, ${ax+72} ${ay-26}, ${px-18} ${py-6}" stroke="${INK}" stroke-width="6" stroke-linecap="round" fill="none"/>`
      +`<path d="M${ax+20} ${ay-8} C ${ax+54} ${ay-24}, ${ax+72} ${ay-26}, ${px-18} ${py-6}" stroke="#C6D3A8" stroke-width="3.6" stroke-linecap="round" fill="none"/>`
      +`<path d="M${ax+22} ${ay+8} C ${ax+52} ${ay+22}, ${ax+74} ${ay+18}, ${px-16} ${py+12}" stroke="${INK}" stroke-width="5.5" stroke-linecap="round" fill="none"/>`
      +`<path d="M${ax+22} ${ay+8} C ${ax+52} ${ay+22}, ${ax+74} ${ay+18}, ${px-16} ${py+12}" stroke="#C6D3A8" stroke-width="3.2" stroke-linecap="round" fill="none"/>`
      +`<path d="M${ax-18} ${ay-14} C ${ax-44} ${ay-34}, ${ax-58} ${ay-18}, ${ax-70} ${ay-30}" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"/>`
      +`<path d="M${ax-18} ${ay-14} C ${ax-44} ${ay-34}, ${ax-58} ${ay-18}, ${ax-70} ${ay-30}" stroke="#C6D3A8" stroke-width="2.8" stroke-linecap="round" fill="none"/>`;
    // Lokiactin filament dashed line inside protrusion
    s+=`<path d="M${ax+12} ${ay-6} C ${ax+48} ${ay-22}, ${ax+68} ${ay-24}, ${px-22} ${py-6}" stroke="${BLUE}" stroke-width="1.3" stroke-dasharray="3 2" fill="none"/>`;
    // Asgard cell body
    s+=`<circle cx="${ax}" cy="${ay}" r="24" fill="#C6D3A8" stroke="${INK}" stroke-width="1.4"/>`
      +T(ax,ay+4,'Asgard','mono mid f11')+T(ax,ay+40,'Lokiactin protrusions','note mid f11');
    // Syntrophic partner
    s+=`<ellipse cx="${px}" cy="${py}" rx="20" ry="13" fill="${PAL.blue}" stroke="${INK}" stroke-width="1.3"/>`
      +T(px,py+4,'partner','mono mid f11')+T(px,py+30,'H₂ / metabolite','note mid f11')+T(px,py+44,'syntrophy','note mid f11');
    return s;
  }
  // Symbiosis E3 model: 3-step flow
  const N=n?{a:{x:cx-106,y:cy,w:96,t:'Asgard +|α-proteo.',f:PAL.green},b:{x:cx,y:cy,w:98,t:'entangle &|engulf (E³)',f:PAL.gold},c:{x:cx+108,y:cy,w:96,t:'LECA|organelles',f:PAL.lilac}}
    :{a:{x:cx-185,y:cy,w:146,t:'Asgard host +|α-proteobacterium',f:PAL.green},b:{x:cx,y:cy,w:146,t:'entangle, engulf|& endogenise (E³)',f:PAL.gold},c:{x:cx+185,y:cy,w:146,t:'LECA: nucleus,|ER & mitochondria',f:PAL.lilac}};
  return flow(N,[['a','b','syntrophy',{side:-1}],['b','c','EGT & import',{side:-1}]]);
}
function scK5(n){
  const m=EUK_MODES[eukSel];
  return explorer(n,{h:m.h,sub:m.sub,rows:m.rows,note:m.note,art:drawEukArt,artH:132},{y:22});
}
function scK6(n){
  const rows=[['Two membranes','inner membrane like a bacterium’s; outer membrane has β-barrel porins inserted by SAM50, a homologue of bacterial BamA'],['Cristae & MICOS','inner-membrane cristae are shaped by MICOS (Mic60), homologous to alphaproteobacterial intracytoplasmic membranes'],['Own genome','circular (or linear in some protists) DNA without histones, organised in nucleoids'],['Own ribosomes','70S-like, sensitive to bacterial translation inhibitors (chloramphenicol, tetracyclines)'],['Division','plastids and many protist mitochondria divide with FtsZ; animals and fungi replaced it with dynamin-related Drp1'],['Phylogeny & lipids','cardiolipin in the inner mitochondrial membrane; mitochondrial genes branch near/within Alphaproteobacteria, plastids near Gloeomargarita']];
  const top=para(n?16:24,30,'Building on Mereschkowsky (1905) and Wallin (1927), Lynn Margulis (Sagan) argued in 1967 that mitochondria and plastids began as free-living bacteria. Phylogenomics made the case decisive.',n?50:92,'lab start f13',17,0);
  const t=wtable(n,['Evidence','What is seen'],rows,n?[[16,14],[120,30]]:[[30,20],[200,60]],{y0:top.y+18,d0:.3});
  const p=para(n?16:24,t.y+12,'The exact sister lineage of mitochondria — sister to all sampled Alphaproteobacteria (Martijn et al., 2018) vs nested within marine clades — remains debated; the primary plastid ancestor was closest to the freshwater cyanobacterium Gloeomargarita lithophora (Ponce-Toledo et al., 2017).',n?50:92,'note start f13',17,1);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:top.s+t.s+p.s};
}
function scK7(n){
  const items=[['Endosymbiotic gene transfer','Most symbiont genes were lost or transferred to the nucleus. Human mtDNA is 16.6 kb (13 protein genes) and Plasmodium keeps just 3, whereas the jakobid Reclinomonas americana retains 69 kb with 97 genes (67 protein-coding, including a bacterial RNA polymerase).'],
   ['Protein import complexes','Over 1,000 nuclear-encoded mitochondrial proteins cross the outer membrane via TOM40 and are sorted by TIM23 (matrix, Δψ-driven), TIM22 (inner-membrane carriers) or SAM50 (β-barrels). Plastids use TOC and TIC.'],
   ['Why keep any genes?','Retained organellar genes encode hydrophobic core subunits of respiratory and photosynthetic chains — explained by CoRR (co-location for redox regulation) and the difficulty of importing very hydrophobic transmembrane proteins.'],
   ['Variant codes & editing','Organellar genomes drifted from the standard code: in human mitochondria UGA encodes Trp, AUA encodes Met and AGA/AGG act as stops; land-plant mitochondria rely extensively on C-to-U RNA editing.']];
  const c=cards(n,items,{y:20,num:1});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scK8(n){
  let s='';const y=80;
  const ring=(x,r,dash)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="1.3"${dash?' stroke-dasharray="3 3"':''}/>`;
  const nest=(x,photo,extra,lab)=>{let g=`<circle cx="${x}" cy="${y}" r="26" fill="${photo?'#7FA55A':'#C6D3A8'}"/>`;
    if(photo)g+=[-9,0,9].map(d=>`<path d="M${x-14} ${y+d} h28" stroke="#4E7A33" stroke-width="2.4" stroke-linecap="round"/>`).join('');
    g+=ring(x,27)+ring(x,31);for(let i=0;i<extra;i++)g+=ring(x,38+i*6,1);
    return g+lines(lab).map((l,i)=>T(x,y+70+i*14,l,'note mid f11')).join('');};
  const xs=n?[70,180,290]:[110,280,450];
  s+=G('a-fade',0,nest(xs[0],1,0,n?'primary:|2 membranes|plants, green|and red algae':'primary: 2 membranes|plants, green|and red algae'));
  s+=G('a-fade',.4,nest(xs[1],1,2,'secondary: 3 or 4|diatoms (4),|euglenids (3)'));
  s+=G('a-fade',.8,nest(xs[2],0,2,'apicoplast: 4|Plasmodium;|no photosynthesis'));
  if(!n)s+=G('a-fade',1,['solid: the original','cyanobacterial','envelope; dashed:','extra membranes','from a second','engulfment'].map((l,i)=>T(528,y-36+i*15,l,'note start f11')).join(''));
  const b=bullets(n?24:30,y+(n?146:130),[['Secondary & independent plastids','Eukaryotic red and green algae were engulfed again, giving 3- or 4-membrane plastids in diatoms, brown algae, euglenids and apicomplexans. Independently, the amoeba Paulinella chromatophora acquired a cyanobacterial chromatophore ≈ 90–140 Ma ago.'],
    ['Apicoplast as a drug target','Plasmodium falciparum keeps a 4-membrane non-photosynthetic apicoplast essential for MEP-pathway isoprenoid synthesis; doxycycline (blocking its 70S-like ribosome) and fosmidomycin (inhibiting DXR/IspC) exploit its bacterial ancestry.'],
    ['Reduced & lost mitochondria','Anaerobic eukaryotes reduced mitochondria along a continuum: Trichomonas hydrogenosomes make ATP and H₂ without a genome, Giardia mitosomes keep only iron–sulfur (ISC) assembly, and Monocercomonoides exilis lost mitochondria altogether after acquiring a cytosolic bacterial SUF pathway (Karnkowska et al., 2016).']],n?44:88,{d0:1.2,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
const S=[
 {p:1,title:'A cell of compartments',draw:scK1,text:"Eukaryotic cells divide metabolism among membrane-bound organelles linked by vesicle traffic and membrane contact sites. Phylogenomics and cryo-ET place the eukaryotic host within Asgard archaea (near Heimdallarchaeia), while mitochondria and plastids descend from bacterial endosymbionts."},
 {p:1,title:'A tour of the organelles',draw:scK2,text:"The nucleus separates transcription from translation to permit splicing; the ER and Golgi fold, glycosylate and sort proteins; acidic lysosomes (pH ≈ 4.5–5) digest cargo; mitochondria and plastids power metabolism; peroxisomes oxidise very-long-chain fatty acids; and an actin–microtubule cytoskeleton moves it all."},
 {p:2,title:'The secretory and endocytic pathways',draw:scK3,text:"Secreted proteins enter the ER through Sec61, receive dolichol-PP-linked N-glycans for folding quality control, and move in COPII vesicles to the Golgi. COPI retrieves escaped ER residents, mannose-6-phosphate diverts enzymes to lysosomes, and membrane contact sites exchange lipids directly."},
 {p:2,title:'Endocytosis, and the bacteria that hijack it',draw:scK4,text:"Phagocytes engulf bacteria into phagosomes that mature from Rab5 to Rab7 and fuse with acidic lysosomes. Intracellular pathogens subvert this programme using secretion-system effectors: Legionella disguises its vacuole as ER, Salmonella builds membrane tubules, Mycobacterium arrests maturation, and Listeria and Shigella escape to polymerise host actin."},
 {p:3,title:'Asgard archaea and eukaryogenesis',chips:'euk',draw:scK5,text:"Pick a view to explore how eukaryotes emerged from Asgard archaea. Phylogenomics nests eukaryotes near Heimdallarchaeia (Hodarchaeales), cultured Lokiarchaeia reveal Lokiactin-supported protrusions for syntrophic contact, and models debate whether mitochondrial endosymbiosis drove or followed early membrane complexity."},
 {p:3,title:'The evidence for endosymbiosis',draw:scK6,text:"Mitochondria and plastids retain double membranes with bacterial-type β-barrel insertases (SAM50), MICOS-shaped cristae, circular nucleoids, 70S-like ribosomes and FtsZ division in many lineages. Building on early proposals, Lynn Margulis championed the theory in 1967, and phylogenomics links plastids to Gloeomargarita and mitochondria to deep Alphaproteobacteria."},
 {p:3,title:'Genes that moved, proteins that return',draw:scK7,text:"Endosymbiotic gene transfer moved most symbiont genes to the nucleus, shrinking human mtDNA to 13 protein genes while the jakobid Reclinomonas americana still retains 97 genes. Over 1,000 proteins return via TOM/TIM or TOC/TIC translocons, leaving a hydrophobic core translated with variant genetic codes."},
 {p:3,title:'Plastids within plastids, and reduced mitochondria',draw:scK8,text:"Secondary endosymbiosis engulfed eukaryotic algae to produce 3- and 4-membrane plastids, including the malaria parasite’s druggable apicoplast, while Paulinella independently acquired a cyanobacterial chromatophore ≈ 90–140 million years ago. In anaerobes, mitochondria shrank into hydrogenosomes, mitosomes, or vanished entirely in Monocercomonoides exilis."}];
const CHIPS={euk:{list:EUK_MODES.map(m=>m.k),get:()=>eukSel,set:k=>eukSel=k}};
