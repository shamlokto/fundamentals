/*META
{"title":"Organelles and Endosymbiosis","eyebrow":"Cell structure · an animated primer","h1":"Eukaryotic compartments, Asgard archaea and endosymbiosis","parts":["Compartments","Trafficking","Eukaryogenesis","Endosymbiosis"],"foot":"Research-grade primer (Pass 2: primary literature and current debates). Organelles are schematic and not to scale; gene counts and phylogenomic placements reflect current comparative and structural studies.","description":"Eukaryotic organelles and membrane contact sites, secretory and endocytic pathways, intracellular pathogen hijacking, Asgard archaea and Heimdallarchaeia, competing trees, cultured relatives, dated timeline and models of eukaryogenesis, mitochondrial and plastid endosymbiosis, genome reduction and secondary plastids."}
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
  belief:'Eukaryotes divide chemistry across membrane-bound organelles linked by vesicle traffic and membrane contact sites. Phylogenomics places the host within Asgard archaea, in or beside Heimdallarchaeia, while mitochondria and plastids descend from bacterial endosymbionts.',
  items:['A tour of the organelles and contact sites','The secretory and endocytic pathways','Intracellular pathogens that hijack traffic','Asgard archaea: trees, cultures, dates and models','Endosymbiosis, gene transfer and protein import','Secondary plastids and reduced mitochondria'],
  art:(cx,cy)=>euCell(cx,cy,1)+T(cx-28,cy+44,'nucleus','note mid f10')+T(cx+48,cy-38,'Golgi','note mid f10')+T(cx+70,cy+94,'mitochondrion','note mid f10')+ln(cx+62,cy+44,cx+68,cy+84,'#9A8E78',.8)+T(cx+4,cy-31,'ER','note mid f10'),artH:180});}
function scK2(n){
  const items=[['Nucleus','Chromosomes sit behind a double nuclear envelope perforated by nuclear pore complexes; separating transcription from translation permits spliceosomal intron removal.'],['Endoplasmic reticulum','Rough ER imports secreted and membrane proteins via Sec61 (homologue of bacterial SecY); smooth ER makes lipids and forms membrane contact sites (MCS) with other organelles.'],['Golgi apparatus','Polarised cisternae trim and rebuild N- and O-glycans, then sort cargo towards the plasma membrane, endosomes or lysosomes.'],['Endosomes & lysosomes','Sort endocytosed cargo and digest macromolecules at pH ≈ 4.5–5 maintained by V-ATPase proton pumps.'],['Mitochondria','Generate ATP by oxidative phosphorylation and assemble iron–sulfur clusters and haem; inner-membrane cristae are shaped by MICOS.'],['Plastids','Sites of oxygenic photosynthesis and isoprenoid/fatty-acid synthesis in plants and algae; descended from a cyanobacterium.'],['Peroxisomes','Catalyse β-oxidation of very-long-chain fatty acids and H₂O₂ detoxification via catalase; import folded proteins via Pex peroxins without a genome.'],['Cytoskeleton','Actin, microtubules and motor proteins (myosin, kinesin, dynein) drive vesicle transport; some Asgard archaea already build Lokiactin filaments.']];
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
const PATHS=[
 {k:'Phagolysosome',mode:'kill',h:'Default phagosome maturation',sub:'Rab5 → Rab7 → acidic phagolysosome',
  rows:[['Secretion','none: non-pathogenic or opsonised bacterium'],['Vacuole fate','matures from early Rab5 to late Rab7 and fuses with lysosomes'],['Host attack','V-ATPase drops pH to ≈4.5; NOX2 superoxide and cathepsins digest cell'],['Outcome','bacterium killed and peptides loaded onto MHC class II']],
  note:'Pathogens survive inside macrophages only by arresting, remodelling or escaping this maturation cascade.'},
 {k:'Legionella',mode:'er',h:'Legionella: rough-ER disguise',sub:'Dot/Icm T4SS · Rab1 ER hijack',
  rows:[['Secretion','Dot/Icm type IV system injects effectors immediately on uptake'],['Vacuole fate','intercepts ER-to-Golgi vesicles and coats vacuole with ribosomes'],['Host target','recruits Rab1 and Sec22b while blocking endosomal lamp-1 fusion'],['Outcome','replicates inside a neutral, ER-like Legionella-containing vacuole']],
  note:'Most Dot/Icm effectors are functionally redundant, tuned through co-evolution with free-living amoebae.'},
 {k:'Salmonella',mode:'scv',h:'Salmonella: tubular SCV network',sub:'SPI-2 T3SS · SifA and SKIP–kinesin',
  rows:[['Secretion','acidification triggers SPI-2 type III effectors across vacuole membrane'],['Vacuole fate','stabilises Salmonella-containing vacuole and pulls long SIF tubules'],['Host target','SifA recruits host SKIP and kinesin-1 along microtubule tracks'],['Outcome','diverts lysosomal hydrolases while siphoning endosomal nutrients']],
  note:'Deleting sifA strips the vacuole membrane off dividing Salmonella and exposes it in the cytosol.'},
 {k:'Mycobacterium',mode:'mtb',h:'M. tuberculosis: arrested maturation',sub:'Rab5 arrest · V-ATPase exclusion · ESX-1',
  rows:[['Secretion','cell-wall lipids (ManLAM, SapM) plus ESX-1 type VII secretion'],['Vacuole fate','stalls at early Rab5 stage at pH ≈6.2 without V-ATPase pumps'],['Host target','depletes phagosomal PI3P and perforates membrane via ESAT-6'],['Outcome','persists inside macrophages and triggers cytosolic cGAS–STING']],
  note:'IFN-γ activation of macrophages can override this block and force phagolysosomal acidification.'},
 {k:'Listeria / Shigella',mode:'act',h:'Cytosolic escape and actin tails',sub:'LLO or IpaB/C pore · ActA/IcsA → Arp2/3',
  rows:[['Secretion','pore-forming listeriolysin O (Listeria) or T3SS IpaB/C (Shigella)'],['Vacuole fate','phagosome membrane ruptured within minutes; bacterium enters cytosol'],['Host target','surface ActA or IcsA activates host Arp2/3 branched-actin nucleation'],['Outcome','actin comet tails propel bacteria directly into neighbouring cells']],
  note:'Spreading cell-to-cell inside double-membrane protrusions lets both pathogens evade extracellular antibodies.'}];
let pathSel=1;
function pathArt(cx,cy,n){
  const m=PATHS[pathSel].mode, W=n?320:460, x0=cx-W/2;
  let s=`<rect x="${x0}" y="${cy-46}" width="${W}" height="92" rx="18" fill="#EEF0E2" stroke="${INK}" stroke-width="1.4"/>`
    +T(x0+12,cy-30,'host cytosol','note start f11');
  /* Lysosome on left */
  s+=`<circle cx="${x0+42}" cy="${cy+12}" r="16" fill="${PAL.rose}" stroke="${INK}"/><text x="${x0+42}" y="${cy+16}" class="mono mid f10">Lys</text>`;
  const vx=cx+16, vy=cy+4;
  if(m==='kill'){
    s+=arw(x0+60,cy+12,vx-32,vy+4,{blue:1,w:1.5})
      +`<circle cx="${vx}" cy="${vy}" r="26" fill="${PAL.rose}" stroke="${INK}" stroke-width="1.4"/>`
      +rod(vx,vy,20,7,15,'#9A8E78')+`<path d="M${vx-7} ${vy-7} l14 14 M${vx+7} ${vy-7} l-14 14" stroke="${RED}" stroke-width="2.2"/>`
      +Tc(vx+34,vy+4,'pH 4.5 kill',RED,11,'mono start','600');
  } else if(m==='er'){
    s+=inh(x0+62,cy+12,vx-34,vy+6)
      +`<circle cx="${vx}" cy="${vy}" r="26" fill="#D9CDE6" stroke="${INK}" stroke-width="1.4"/>`
      +[-24,-12,0,12,24].map(a=>`<circle cx="${FX(vx+29*Math.cos(a*.08))}" cy="${FX(vy+29*Math.sin(a*.08))}" r="2.2" fill="${INK}"/>`).join('')
      +rod(vx,vy,22,7,-10,PAL.teal)+T(vx+36,vy+4,'ER-like LCV','lab start f12');
  } else if(m==='scv'){
    s+=inh(x0+62,cy+12,vx-32,vy+6)
      +`<path d="M${vx-24} ${vy} a24 20 0 1 0 48 0 h58 a6 6 0 0 0 0 -10 h-62" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.3"/>`
      +rod(vx,vy,20,7,0,PAL.teal)+T(vx+30,vy+24,'SIF tubules on MT','note start f11');
  } else if(m==='mtb'){
    s+=inh(x0+62,cy+12,vx-32,vy+6)
      +`<circle cx="${vx}" cy="${vy}" r="25" fill="${PAL.sand}" stroke="${INK}" stroke-width="1.4" stroke-dasharray="5 3"/>`
      +rod(vx,vy,22,6,-18,PAL.gold)+T(vx+34,vy-2,'pH 6.2 arrest','lab start f12')+T(vx+34,vy+14,'+ ESX-1 pores','note start f11');
  } else {
    s+=`<circle cx="${vx-34}" cy="${vy+6}" r="20" fill="none" stroke="${RED}" stroke-width="1.3" stroke-dasharray="3 3"/>`
      +`<path d="M${vx+4} ${vy-6} L${vx+44} ${vy-14} L${vx+44} ${vy+2} Z" fill="${PAL.blue}" fill-opacity=".65" stroke="${BLUE}" stroke-width="1"/>`
      +rod(vx+54,vy-6,22,7,0,PAL.teal)+T(cx+22,vy+32,'Arp2/3 actin tail','lab mid f12');
  }
  return s;
}
function scK4(n){const p=PATHS[pathSel];return explorer(n,{h:p.h,sub:p.sub,rows:p.rows,note:p.note,art:pathArt,artH:104},{y:20});}
/* ---- names in italics: SVG text outside the already-italic .note class, and the caption ---- */
const NAMES=/(Legionella|Salmonella|Mycobacterium|Listeria|Shigella|Reclinomonas americana|Gloeomargarita|Paulinella|Monocercomonoides exilis|Plasmodium|Promethearchaeum syntrophicum|Promethearchaeum|L\.\sossiferum|P\.\ssyntrophicum|Braarudosphaera bigelowii)/g;
const _wrap=wrap;wrap=(t,m)=>_wrap(String(t).replace(/\b(Ca\.|[A-Z]\.) (?=[A-Za-z]{4})/g,'$1\u00a0'),m);
if(typeof render==='function'){const _render=render;render=function(){_render();
  stage.querySelectorAll('text:not(.note)').forEach(t=>{if(!t.children.length&&t.textContent.search(NAMES)>=0)t.innerHTML=t.innerHTML.replace(NAMES,'<tspan font-style="italic">$1</tspan>');});
  $('narr').innerHTML=$('narr').innerHTML.replace(NAMES,'<em>$1</em>');};}

/* the two published placements of eukaryotes; nested arrays are clades, strings are tips */
const TREES=[
 {k:'Inside Heimdallarchaeia',h:'Eukaryotes as sister to Hodarchaeales',sub:'Eme et al., 2023; corrected 2026',
  t:['Other archaea',['Lokiarchaeia',['Other Heimdallarchaeia',['Hodarchaeales','Eukarya']]]],
  rows:[['Placement','eukaryotes branch within Heimdallarchaeia, next to the order Hodarchaeales'],['Robustness','a 2026 author correction cut the marker set from 57 to 54 proteins and upheld the conclusion'],['Implied host','close kin of Hodarchaeales, a group with many eukaryotic signature proteins']],
  note:'If this tree is right, features found in Hodarchaeales are the best guide to the host.'},
 {k:'Beside Heimdallarchaeia',h:'Eukaryotes sister to Heimdallarchaeia',sub:'Zhang et al., 2025',
  t:['Other archaea',['Lokiarchaeia',['Eukarya',['Hodarchaeales','Other Heimdallarchaeia']]]],
  rows:[['Placement','eukaryotes split off before Heimdallarchaeia diversified, still inside Asgard archaea'],['Reason given','Njordarchaeales genomes used earlier appear to be chimaeras of Asgard and TACK sequences; without them the eukaryotic branch moves out'],['Implied host','probably an anaerobic, H₂-dependent acetogen']],
  note:'Both trees back an Asgard host; they disagree on which living relatives are closest.'}];
let eukSel=0;
function treeArt(cx,cy,n){
  const m=TREES[eukSel], tips=[], x0=cx-(n?160:280), xt=cx+(n?0:20), y0=cy-54, gap=27;let s='';
  const depth=t=>typeof t==='string'?0:1+Math.max(...t.map(depth)), D=depth(m.t), X=t=>typeof t==='string'?xt:x0+16+(D-depth(t))*((xt-x0-30)/D);
  const has=t=>typeof t==='string'?t==='Eukarya':t.some(has);
  const go=t=>{if(typeof t==='string'){const y=y0+tips.length*gap;tips.push(t);const e=t==='Eukarya';
      s+=e?Tc(xt+8,y+5,t,BLUE,13,'lab start','600'):T(xt+8,y+5,t,'lab start f13');return y;}
    const Y=t.map(go), x=X(t);t.forEach((c,i)=>{const e=c==='Eukarya';s+=ln(x,Y[i],X(c),Y[i],e?BLUE:INK,e?2.6:1.4);});s+=ln(x,Y[0],x,Y[1],INK,1.4);return (Y[0]+Y[1])/2;};
  const yr=go(m.t);s+=ln(x0,yr,x0+16,yr,INK,1.4);
  // Asgard bracket covers every tip except the outgroup
  const bx=xt+(n?152:180);s+=`<path d="M${bx-5} ${y0+gap-6} H${bx} V${y0+4*gap+6} H${bx-5}" fill="none" stroke="#8C7A52" stroke-width="1.3"/>`;
  if(!n)s+=T(bx+8,y0+2.5*gap+4,'Asgard archaea','note start f12');
  else s+=T(bx,y0+gap-12,'Asgard clade','note end f12');
  return s;}
function scK5(n){const m=TREES[eukSel];return explorer(n,{h:m.h,sub:m.sub,rows:m.rows,note:m.note,art:treeArt,artH:148},{y:22});}

function scKcult(n){
  const rows=n?[['Lineage','Lokiarchaeia','Lokiarchaeia','Hodarchaeales'],['Culture','isolate, with a methanogen','enrichment','co- and tri-culture with methanogens'],['Cell size','≈ 0.55 µm','0.3–1.0 µm','1.3 and 0.9 µm'],['Doubling','14–25 days','7–14 days','7–12 and 14–20 days'],['Oxygen','anaerobe','anaerobe','anaerobes; HC1 has an oxidase'],['Interior','no organelles','no organelles','no lasting inner membranes']]
   :[['Lineage','Lokiarchaeia','Lokiarchaeia','Heimdallarchaeia, order Hodarchaeales'],['Culture','isolate, grown with a methanogen','enrichment culture','pure co-culture (HC1) and tri-culture (SC1) with methanogens'],['Cell size','≈ 0.55 µm','0.3–1.0 µm','mean 1.3 µm (HC1), 0.9 µm (SC1)'],['Doubling time','14–25 days','7–14 days','7–12 days (HC1), 14–20 days (SC1)'],['Energy','amino acids, passing on H₂ or formate','organic substrates, anaerobic','peptides, with H₂-consuming partners'],['Interior','no organelles','no organelles; actin in protrusions','no persistent internal membranes']];
  const t=wtable(n,n?['','MK-D1','L. ossiferum','HC1, SC1']:['','MK-D1 (2020)','L. ossiferum (2023)','HC1 and SC1 (2026)'],rows,n?[[12,9],[80,13],[166,14],[256,15]]:[[24,14],[136,24],[296,24],[452,27]],{y0:30});
  const b=bullets(n?24:30,t.y+14,[['A real cytoskeleton','L. ossiferum has four actin homologues, and Lokiactin filaments run through its cell body and protrusions (Rodrigues-Oliveira et al., 2023). Asgard tubulins can also form small microtubules (Wollweber et al., 2025).'],
    ['Did the host breathe oxygen?','Metagenomes reveal oxidase, haem and detoxification genes in Heimdallarchaeia (Appler et al., 2026). Yet HC1 carries the oxidase and cannot grow in oxygen without aerobic partners, which points to detoxification (Imachi et al., 2026).'],
    ['What the cultures cannot show','These are living cousins, not ancestors. Simple cells today do not prove that the host two billion years ago was equally simple.']],n?44:88,{d0:.9,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:t.s+b.s};
}
function scKtime(n){
  // molecular-clock ranges, Kay et al. 2025; x axis in billions of years, older on the left
  const xa=n?20:226, xb=n?334:560, F=v=>FX(xa+(3.2-v)/(3.2-1.6)*(xb-xa));
  const R=[['first lineage (nFECA)',3.05,2.79,'#7E8F5A'],['TRAPPC3: vesicle tethering',3.00,2.54,'#A9C4DC'],['RNA polymerase copies',2.91,2.34,'#A9C4DC'],['ARP3: branched actin',2.90,2.47,'#A9C4DC'],['α- and β-tubulin split',2.47,1.92,'#A9C4DC'],['mitochondrial stem (mFECA)',2.37,2.13,'#D9A441'],['TIM14: protein import',2.24,1.99,'#D9A441'],['last common ancestor (LECA)',1.80,1.67,'#C9A9D6']];
  const st=n?38:27, y0=n?52:44;let s='',H=R.length*st, yb=y0+H;
  [3.2,2.8,2.4,2.0,1.6].forEach(v=>{s+=ln(F(v),y0-14,F(v),yb,'#CDBF9C',1)+T(F(v),yb+17,v.toFixed(1),'mono mid f11');});
  s+=T((xa+xb)/2,yb+36,'billions of years ago (Ga)','note mid f12');
  s=G('a-fade',0,s);
  R.forEach((r,i)=>{const y=y0+i*st, by=n?y+4:y-8;s+=G('a-fade',(.2+i*.12).toFixed(2),(n?T(xa,y-1,r[0],'lab start f13 halo'):T(xa-10,y+5,r[0],'lab end f13'))
    +`<rect x="${F(r[1])}" y="${by}" width="${FX(F(r[2])-F(r[1]))}" height="14" rx="3" fill="${r[3]}" stroke="${INK}" stroke-width=".9"/>`
    +(n&&+F(r[2])>290?T(+F(r[1])-6,by+12,`${r[1].toFixed(2)}–${r[2].toFixed(2)}`,'note end f12 halo'):T(+F(r[2])+6,by+12,`${r[1].toFixed(2)}–${r[2].toFixed(2)}`,'note start f12 halo')));});
  const b=bullets(n?24:30,yb+64,[['How to read it','Bars are age ranges for gene duplications or lineage splits. Blue marks archaeal-derived host systems, gold the mitochondrial line and purple the last eukaryotic common ancestor.'],
    ['The claim','About 85% of duplications in archaeal-derived genes come before the mitochondrial symbiosis, which was under way by ≈ 2.2 Ga. The authors infer a host already complex when it met its partner (Kay et al., 2025).'],
    ['The counter-claim','An earlier analysis of duplicated genes inferred the opposite order, with mitochondria arriving early (Tria et al., 2021). Clocks depend on calibration, tree shape and assumed rates.']],n?44:88,{d0:1.4,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
const MODELS=[
 {k:'Hydrogen',h:'Hydrogen hypothesis',sub:'Martin and Müller, 1998',cap:['partner|releases H₂','host wraps|its supplier','symbiont|inside'],st:[{s:'out',h2:1},{s:'wrap'},{s:'in'}],
  rows:[['Host','an H₂-dependent archaeon without a nucleus'],['Driver','dependence on H₂ from a facultatively anaerobic bacterium'],['Mitochondrion','first; other compartments follow']],note:'Favoured by the H₂-dependent ancestor inferred by Zhang et al. (2025). Cultured Asgards instead pass H₂ to partners, the reverse direction.'},
 {k:'Inside-out',h:'Inside-out model',sub:'Baum and Baum, 2014',cap:['blebs reach|the partner','blebs grow|around it','blebs meet:|new cytoplasm'],st:[{s:'out',bl:1},{s:'near',bl:2},{s:'in',nuc:1,bl:3}],
  rows:[['Host','an archaeon that extends blebs through its surface layer'],['Driver','closer contact with bacteria living on the surface'],['Nucleus','the original cell body; the gaps between blebs become the ER']],note:'Needs no phagocytosis. Protrusions in cultured Asgards fit the first step only.'},
 {k:'E³',h:'Entangle, engulf, endogenise',sub:'Imachi et al., 2020',cap:['protrusions|entangle','host engulfs|partner','partner becomes|organelle'],st:[{s:'out',pr:1},{s:'near',pr:1},{s:'in',nuc:1}],
  rows:[['Host','an anaerobic, syntrophic, amino-acid-degrading archaeon'],['Driver','a partner that removes oxygen as surface waters became oxygenated'],['Mitochondrion','starts as an oxygen scavenger, later exchanges ATP']],note:'Based on MK-D1. The 2026 Hodarchaeales cultures extend its low-oxygen setting to closer relatives.'},
 {k:'Complex host first',h:'Host complexity before mitochondria',sub:'mitochondria-intermediate or late models',cap:['simple|Asgard cell','inner membranes|and cytoskeleton','partner taken|up last'],st:[{},{nuc:1,er:1,s:'out'},{nuc:1,er:1,s:'in'}],
  rows:[['Host','an archaeon that already had a cytoskeleton, membrane traffic and perhaps a nucleus'],['Driver','engulfment becomes possible once the cell can remodel its membranes'],['Mitochondrion','later, into a complex host']],note:'Supported by dated duplications (Kay et al., 2025). No cultured Asgard yet shows a lasting endomembrane system.'}];
let modSel=0;
function modArt(cx,cy,n){
  const m=MODELS[modSel], dx=n?116:190, R=n?28:32;let s='';
  m.st.forEach((o,i)=>{const x=cx+(i-1)*dx-(n?6:8), y=cy-16;
    const sym=(sx,sy,k=1)=>`<ellipse cx="${sx}" cy="${sy}" rx="${11*k}" ry="${7*k}" fill="#E7A99B" stroke="${INK}" stroke-width="1.3"/>`;
    if(i<2)s+=arw(x+R+(n?28:40),y,x+dx-R-(n?10:16),y);
    if(o.bl)for(let k=0;k<6;k++){const a=k*Math.PI/3+.5, q=o.bl===1?6:o.bl===2?11:14, e=R-(o.bl===3?6:5);s+=`<circle cx="${FX(x+Math.cos(a)*e)}" cy="${FX(y+Math.sin(a)*e)}" r="${q}" fill="#E4E8D4" stroke="${INK}" stroke-width="1.1"/>`;}
    if(o.pr)s+=[-.35,.35,2.4,3.9].map(a=>`<path d="M${FX(x+Math.cos(a)*R)} ${FX(y+Math.sin(a)*R)} q ${FX(Math.cos(a)*8+3)} ${FX(Math.sin(a)*12)} ${FX(Math.cos(a)*18)} ${FX(Math.sin(a)*16)}" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`).join('');
    const rr=o.bl?R-9:R;
    s+=`<circle cx="${x}" cy="${y}" r="${rr}" fill="${o.bl===3?'#D9CDE6':'#C6D3A8'}" stroke="${INK}" stroke-width="1.6"/>`;
    if(o.nuc&&!o.bl)s+=`<circle cx="${x-9}" cy="${y-5}" r="11" fill="#D9CDE6" stroke="${INK}" stroke-width="1.2"/>`;
    if(o.er)s+=`<path d="M${x-18} ${y+13} q 9 6 18 0 M${x-14} ${y+19} q 7 5 14 0" fill="none" stroke="#7D4A98" stroke-width="1.8"/>`;
    if(o.s==='out')s+=sym(x+R+13,y+(o.h2?-20:16));
    if(o.h2)s+=T(x+R+4,y-34,'H₂','note mid f12');
    if(o.s==='near')s+=sym(x+R+2,y+12);
    if(o.s==='wrap')s+=`<circle cx="${x+R-1}" cy="${y+4}" r="14" fill="#F1ECDF" stroke="${INK}" stroke-width="1.2"/>`+sym(x+R+1,y+4,.9);
    if(o.s==='in')s+=o.bl?sym(x+R-5,y+4,.8):sym(x+10,y+11,.9);
    s+=lines(m.cap[i]).map((l,j)=>T(x,y+R+(o.bl||o.pr?30:26)+j*15,l,'note mid f12')).join('');});
  return s;}
function scKmod(n){const m=MODELS[modSel];return explorer(n,{h:m.h,sub:m.sub,rows:m.rows,note:m.note,art:modArt,artH:150},{y:18});}
function scKcomp(n){
  const rows=n?[['Mitochon- drion','bacterium near Alpha- proteobacteria','under way by ≈ 2.2 Ga','≥ 1,100 human proteins, nearly all imported'],['Plastid','relative of Gloeomargarita','> 1.05 Ga; clock ≈ 1.25 Ga','most proteins via TOC–TIC'],['Chromato- phore','α-cyano- bacterium','90–140 Ma','≈ 1 Mb genome; imports host proteins'],['Nitroplast','UCYN-A','lineages split ≈ 91 Ma ago','1.44 Mb genome; imports host proteins']]
   :[['Mitochondrion','almost all eukaryotes','bacterium closely related to Alphaproteobacteria','symbiosis under way by ≈ 2.2 Ga','≥ 1,100 human proteins, nearly all imported'],['Primary plastid','plants, red and green algae','cyanobacterium near Gloeomargarita','> 1.05 Ga by fossil; clock ≈ 1.25 Ga','most proteins enter through TOC and TIC'],['Chromatophore','Paulinella chromatophora','α-cyanobacterium','≈ 90–140 Ma','≈ 1 Mb genome, ≈ 900 genes; imports host proteins'],['Nitroplast','Braarudosphaera bigelowii','N₂-fixing cyanobacterium UCYN-A','UCYN-A lineages split ≈ 91 Ma ago','1.44 Mb genome, no photosystem II; imports host proteins']];
  const t=wtable(n,n?['Organelle','Source','Age','Integration']:['Organelle','Host','Source','Age','Genome and import'],rows,n?[[12,10],[88,12],[182,12],[270,12]]:[[24,15],[128,17],[242,20],[372,18],[486,20]],{y0:30});
  const b=bullets(n?24:30,t.y+14,[['What makes an organelle?','Protein import is the usual line: the symbiont depends on proteins that the host makes and delivers. UCYN-A crossed it when host-encoded proteins were found inside and its division was seen to follow the host cycle (Coale et al., 2024).'],
    ['Four ages of one process','Mitochondria and plastids show the end point, with tiny genomes. The chromatophore and nitroplast still carry large genomes and show earlier stages of reduction.'],
    ['Not a single genetic donor','Eukaryotic genes come from more than the two partners. A 2026 analysis traces most conserved functional systems to Asgard archaea, energy and Fe–S pathways to Alphaproteobacteria, and scattered genes to other bacteria (Tobiasson et al., 2026).']],n?44:88,{d0:.9,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:t.s+b.s};
}
function scK6(n){
  const rows=[['Two membranes','inner membrane like a bacterium’s; outer membrane has β-barrel porins inserted by SAM50, a homologue of bacterial BamA'],['Cristae & MICOS','inner-membrane cristae are shaped by MICOS (Mic60), related to the Mic60 that shapes intracytoplasmic membranes in Alphaproteobacteria'],['Own genome','circular (or linear in some protists) DNA without histones, organised in nucleoids'],['Own ribosomes','of bacterial descent and sensitive to chloramphenicol; plastids keep 70S, while mammalian mitochondria have protein-rich 55S'],['Division','plastids and many protist mitochondria divide with FtsZ; animals and fungi replaced it with dynamin-related Drp1'],['Phylogeny & lipids','cardiolipin in the inner mitochondrial membrane; mitochondrial genes branch beside known Alphaproteobacteria, plastid genes near Gloeomargarita']];
  const top=para(n?16:24,30,'Building on Mereschkowsky (1905) and Wallin (1927), Lynn Margulis (Sagan) argued in 1967 that mitochondria and plastids began as free-living bacteria. Phylogenomics made the case decisive.',n?44:80,'lab start f13',17,0);
  const t=wtable(n,['Evidence','What is seen'],rows,n?[[16,14],[120,30]]:[[30,20],[200,60]],{y0:top.y+18,d0:.3});
  const p=para(n?16:24,t.y+12,'Two analyses that correct for compositional bias place mitochondria beside all known Alphaproteobacteria, not inside them (Martijn et al., 2018; Muñoz-Gómez et al., 2022), so the closest free-living relative is still unsampled. The primary plastid ancestor was closest to the freshwater cyanobacterium Gloeomargarita lithophora (Ponce-Toledo et al., 2017).',n?50:92,'note start f13',17,1);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:top.s+t.s+p.s};
}
function scK7(n){
  let s='';
  /* Left panel: Mitochondrial TOM40 / TIM23 / SAM50 import across 2 membranes */
  const xL1=n?18:24, xL2=n?342:298, yOM=52, yIM=102;
  s+=G('a-fade',0,T((xL1+xL2)/2,22,'Mitochondrion: TOM / TIM23 (2 membranes)','lab mid f13')
    +membraneBand(xL1,xL2,yOM,14)+T(xL1+6,yOM-6,'cytosol','note start f11')
    +membraneBand(xL1,xL2,yIM,14)+T(xL1+6,yIM+28,'matrix (Δψ−)','note start f11')
    +box(xL1+82,yOM-4,56,22,PAL.blue,3)+Tc(xL1+110,yOM+11,'TOM40',INK,10,'mono mid','600')
    +box(xL1+82,yIM-4,56,22,PAL.teal,3)+Tc(xL1+110,yIM+11,'TIM23',INK,10,'mono mid','600')
    +box(xL2-74,yOM-4,56,22,PAL.lilac,3)+Tc(xL2-46,yOM+11,'SAM50',INK,10,'mono mid','600')
    +`<path d="M${xL1+110} ${yOM-18} V${yIM+34}" stroke="${BLUE}" stroke-width="2.2" stroke-dasharray="4 2"/>`
    +Tc(xL1+144,yIM+32,'mtHsp70 + MPP cut',BLUE,10,'mono start','600'));
  /* Right panel: Secondary plastid / Apicoplast bipartite leader across 4 membranes */
  const xR1=n?18:334, xR2=n?342:616, yR=n?178:48;
  const mLabs=['Sec61 (ER)','SELMA','TOC75','TIC'], mCols=[PAL.lilac,PAL.gold,PAL.blue,PAL.teal];
  let rs=T((xR1+xR2)/2,n?158:22,'Apicoplast: bipartite transit (4 membranes)','lab mid f13');
  mLabs.forEach((lb,i)=>{
    const yy=yR+i*24;
    rs+=ln(xR1,yy,xR2,yy,'#8C7A52',1.6)+box(xR1+92,yy-8,94,16,mCols[i],3)+Tc(xR1+139,yy+4,lb,INK,9,'mono mid','600');
  });
  rs+=arw(xR1+64,yR-10,xR1+64,yR+84,{blue:1,w:1.6})+T(xR1+10,yR+94,'signal + transit peptide → stroma','note start f11');
  s+=G('a-fade',.35,rs);
  const b=bullets(n?22:28,n?296:168,[
    ['Endosymbiotic gene transfer','Most symbiont genes moved to the nucleus: human mtDNA retains 13 protein genes (16.6 kb) and Plasmodium just 3, whereas jakobid Reclinomonas americana keeps 97 genes.'],
    ['Returning over 1,000 proteins','MitoCarta3.0 lists 1,136 human mitochondrial proteins imported via TOM40, Δψ-driven TIM23 or β-barrel SAM50; 4-membrane apicoplasts add an ER signal peptide ahead of the transit peptide.'],
    ['Why retain a tiny core?','Organellar genomes keep hydrophobic respiratory/photosynthetic subunits (CoRR redox control and hydrophobicity barriers) translated with drifted genetic codes (human mtDNA UGA = Trp).']
  ],n?43:86,{d0:.6,gap:18});
  return {vb:n?slim(b.y-2):wide(b.y-2),s:s+b.s};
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
 {p:1,title:'A cell of compartments',draw:scK1,text:"Eukaryotic cells divide metabolism among membrane-bound organelles linked by vesicle traffic and membrane contact sites. Phylogenomics places the host within Asgard archaea, in or beside Heimdallarchaeia, while mitochondria and plastids descend from bacterial endosymbionts."},
 {p:1,title:'A tour of the organelles',draw:scK2,text:"The nucleus separates transcription from translation to permit splicing; the ER and Golgi fold, glycosylate and sort proteins; acidic lysosomes (pH ≈ 4.5–5) digest cargo; mitochondria and plastids power metabolism; peroxisomes oxidise very-long-chain fatty acids; and an actin–microtubule cytoskeleton moves it all."},
 {p:2,title:'The secretory and endocytic pathways',draw:scK3,text:"Secreted proteins enter the ER through Sec61, receive dolichol-PP-linked N-glycans for folding quality control, and move in COPII vesicles to the Golgi. COPI retrieves escaped ER residents, mannose-6-phosphate diverts enzymes to lysosomes, and membrane contact sites exchange lipids directly."},
 {p:2,title:'Endocytosis, and the bacteria that hijack it',chips:'path',draw:scK4,text:"Phagocytes engulf bacteria into phagosomes that mature from Rab5 to Rab7 and fuse with acidic lysosomes. Pick a pathogen to compare how secretion effectors subvert this pathway: Legionella disguises its vacuole as rough ER, Salmonella extends SIF tubules, Mycobacterium arrests acidification, and Listeria and Shigella escape to polymerise Arp2/3 actin comet tails."},
 {p:3,title:'Where eukaryotes sit among Asgard archaea',chips:'euk',draw:scK5,text:"Eukaryotes branch inside the Asgard archaea, but the exact twig is disputed. One analysis makes them sister to Hodarchaeales, within Heimdallarchaeia; another places them beside all Heimdallarchaeia. The choice decides which living archaea best model the host."},
 {p:3,title:'Asgard archaea in culture',draw:scKcult,text:"Cultured Asgard archaea are tiny, slow and dependent on partners. They build actin-supported protrusions but no organelles. In 2026 the first Hodarchaeales joined them, and although one carries an oxidase, neither can live by breathing oxygen."},
 {p:3,title:'Dating the steps',draw:scKtime,text:"Molecular clocks turn gene duplications into dates. One study puts host systems for actin, transcription and vesicle tethering before the mitochondrial symbiosis, and the last common ancestor near 1.7 to 1.8 billion years ago. An earlier study read duplicated genes the other way, so the order remains contested."},
 {p:3,title:'Four models of the merger',chips:'mod',draw:scKmod,text:"Pick a model of how an archaeon and a bacterium became one cell. They differ in what drove the partnership and in whether the mitochondrion came before or after inner membranes. No living archaeon yet shows an intermediate stage."},
 {p:4,title:'The evidence for endosymbiosis',draw:scK6,text:"Mitochondria and plastids retain double membranes with bacterial-type β-barrel insertases (SAM50), MICOS-shaped cristae, compact nucleoids, ribosomes of bacterial descent and FtsZ division in many lineages. Building on early proposals, Lynn Margulis championed the theory in 1967, and phylogenomics links plastids to Gloeomargarita and mitochondria to a branch beside known Alphaproteobacteria."},
 {p:4,title:'Genes that moved, proteins that return',draw:scK7,text:"Endosymbiotic gene transfer moved most symbiont genes to the nucleus, shrinking human mtDNA to 13 protein genes while the jakobid Reclinomonas americana still retains 97 genes. Over 1,000 proteins return via TOM/TIM or TOC/TIC translocons, leaving a hydrophobic core translated with variant genetic codes."},
 {p:4,title:'Four symbionts that became organelles',draw:scKcomp,text:"Mitochondria and plastids are the famous cases, but two younger ones show the process part-way: the chromatophore of Paulinella and the nitrogen-fixing nitroplast of the alga Braarudosphaera bigelowii. All four import proteins made by the host."},
 {p:4,title:'Plastids within plastids, and reduced mitochondria',draw:scK8,text:"Secondary endosymbiosis engulfed eukaryotic algae to produce 3- and 4-membrane plastids, including the malaria parasite’s druggable apicoplast, while Paulinella independently acquired a cyanobacterial chromatophore ≈ 90–140 million years ago. In anaerobes, mitochondria shrank into hydrogenosomes, mitosomes, or vanished entirely in Monocercomonoides exilis."}];
const CHIPS={path:{list:PATHS.map(p=>p.k),get:()=>pathSel,set:k=>pathSel=k},euk:{list:TREES.map(m=>m.k),get:()=>eukSel,set:k=>eukSel=k},mod:{list:MODELS.map(m=>m.k),get:()=>modSel,set:k=>modSel=k}};
