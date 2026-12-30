/*META
{"title":"The Molecules of Life","eyebrow":"Chemistry and physics of life · an animated primer","h1":"How weak forces fold proteins, condense droplets, wind DNA and seal membranes","parts":["Forces and proteins","Nucleic acids","Membranes and sugars"],"foot":"Research-grade primer (Pass 2: primary literature). Energies, dimensions and rates are representative values that depend strongly on context; structures are schematic. Chaperone and lipid details are for the named species.","description":"Weak interactions and marginal stability, folding funnels and the E. coli chaperone network, domains and structure prediction, phase separation and bacterial condensates, base stacking and DNA topology, bilayer physics and homeoviscous adaptation, and glycosidic linkages."}
META*/
const CHAP=[
 {k:'Trigger factor',node:'tf',h:'Trigger factor: first contact at the ribosome',rows:[['Where','docked on the 50S subunit at the mouth of the ≈10 nm exit tunnel, which holds about 35 residues'],['Energy','none: ATP-independent and without a co-chaperone'],['Clients','most nascent chains, shielded as they emerge and begin to fold domain by domain'],['Genetics','Δtig cells grow normally; Δtig ΔdnaK is lethal above 30 °C (Deuerling et al., 1999)']]},
 {k:'DnaK–DnaJ–GrpE',node:'k',h:'DnaK (Hsp70) with DnaJ and GrpE',rows:[['Where','cytoplasm, during and after translation'],['Cycle','DnaJ delivers the client and triggers ATP hydrolysis, which closes the lid of DnaK; GrpE exchanges ADP for ATP and the client is released to try again'],['Clients','short hydrophobic stretches of unfolded chains, mostly from proteins larger than ≈30 kDa'],['Control','part of the σ³² heat-shock regulon; free DnaK also holds σ³² in check']]},
 {k:'GroEL–GroES',node:'g',h:'GroEL–GroES: folding cage for one chain',rows:[['Build','two back-to-back rings of seven 57 kDa subunits; GroES is the lid'],['Cycle','ATP binding and hydrolysis time each round of enclosure, in which a single chain folds free of neighbours it could stick to'],['Clients','≈250 proteins use it, up to ≈60 kDa; ≈85 depend on it strictly, 13 of them essential (Kerner et al., 2005)'],['Genetics','the one chaperone system E. coli cannot lose under any growth condition tested']]},
 {k:'ClpB',node:'agg',h:'ClpB: pulling chains back out of aggregates',rows:[['Build','AAA+ hexamer (Hsp100) that threads a chain through its central pore'],['Partner','inactive alone: needs DnaK, DnaJ and GrpE to find and feed it aggregates (Mogk et al., 1999)'],['When','after heat shock, when thermolabile proteins have aggregated'],['Outcome','extracted chains are refolded by the upstream chaperones or degraded']]},
 {k:'Periplasm',node:'p',h:'Folding without ATP: the periplasm',rows:[['Entry','chains cross SecYEG unfolded and fold outside the cytoplasm'],['Disulfides','DsbA oxidises cysteine pairs and DsbB recharges it from quinones; DsbC, kept reduced by DsbD, corrects wrong pairs'],['β-barrels','SurA and Skp escort unfolded outer-membrane proteins to the BAM complex'],['Energy','no ATP out here: binding energy and the respiratory chain do the work']]}];
let chapSel=0;
const PSL=[{k:'Below saturation',c:.6},{k:'Just above',c:1.5},{k:'Well above',c:3.6}];
let psSel=1;
function scM1(n){return introPlate(n,{q:'How do chains held in shape by forces barely stronger than heat fold, pair and assemble with such precision?',
  belief:'Covalent bonds make the chains; weak interactions, each worth little, decide their shapes. A folded domain is only 20–60 kJ/mol more stable than its unfolded chain, yet proteins fold in microseconds to seconds, DNA pairs and supercoils, proteins and RNA condense into droplets, and lipids seal a cell, all because thousands of small attractions add up in water.',
  items:['Weak interactions and marginal stability','Folding funnels, sterics and AlphaFold','The E. coli chaperone network','Domains, disorder and condensates','Base stacking and DNA supercoiling','Bilayers, branched lipids and glycans'],
  art:(cx,cy)=>{let s='';const pts=[[-70,-40],[-30,-60],[10,-30],[-20,0],[20,20],[60,-10],[40,40],[0,60],[-50,30]];
    s+=`<path d="M${pts.map(p=>(cx+p[0])+' '+(cy+p[1])).join(' L')}" stroke="${BLUE}" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
    pts.forEach((p,i)=>s+=`<circle cx="${cx+p[0]}" cy="${cy+p[1]}" r="7" fill="${i%3?PAL.gold:PAL.blue}" stroke="${INK}"/>`);
    return s+T(cx,cy+92,'a chain folds on itself','note mid f11');},artH:190});}
function scM2(n){
  const items=[['covalent C–C bond',350,PAL.lilac,'≈350'],['folded-domain net stability',40,PAL.teal,'20–60'],['salt bridge, buried',20,PAL.gold,'10–30'],['hydrogen bond',15,PAL.blue,'5–30'],['salt bridge in water',5,PAL.gold,'≈5'],['hydrophobic effect, per CH₂',3,PAL.green,'≈3'],['van der Waals contact',2,PAL.green,'0.5–4'],['thermal energy, RT at 25 °C',2.5,'#C9BFAB','2.5']];
  const lw=n?182:214;
  const top=para(n?16:24,30,'Energies in kJ/mol (log scale). Only covalent bonds are far stronger than thermal jostling; everything that shapes a macromolecule lies within about a factor of ten of RT, so shapes are made and unmade continually.',n?44:82,'lab start f13',17,0);
  const h=hbars(n,n?12:30,top.y+14,n?336:560,items.map(i=>[i[0],Math.log10(i[1]*10),i[2],i[3]]),{max:Math.log10(3500),lw});
  const bx=(n?12:30)+lw, bw=(n?336:560)-lw-46, ay=h.y+2, tx=v=>FX(bx+bw*Math.log10(v*10)/Math.log10(3500));
  const ax=G('a-fade',.9,ln(bx,ay,bx+bw,ay,'#6A5B47',1)+[0.1,1,10,100].map(v=>ln(tx(v),ay,tx(v),ay+4,'#6A5B47',1)+T(tx(v),ay+17,String(v),'mono mid f12')).join('')+T(bx+bw/2,ay+33,'kJ/mol, log scale','note mid f12'));
  h.y+=50;
  const p=para(n?16:24,h.y+12,'The hydrophobic effect is not an attraction between oily groups but the cost of ordering water around them. Near room temperature, burying non-polar side chains is paid for by the entropy of the released water, and the large heat-capacity change makes stability peak at one temperature: proteins cold-denature as well as heat-denature. The sum is marginal. A whole folded domain is worth only 20–60 kJ/mol, a few hydrogen bonds, which is why one substitution can make a protein temperature-sensitive.',n?50:92,'note start f13',17,1);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:top.s+h.s+ax+p.s};
}
function scM3(n){
  const cx=n?190:190, top=50, w=n?140:150, h=n?180:200;
  let s='';
  s+=G('a-fade',0,`<path d="M${cx-w} ${top} C ${cx-w*.7} ${top+h*.4}, ${cx-w*.35} ${top+h*.55}, ${cx-30} ${top+h*.8} Q ${cx-10} ${top+h*.86} ${cx} ${top+h} Q ${cx+10} ${top+h*.86} ${cx+30} ${top+h*.8} C ${cx+w*.35} ${top+h*.55}, ${cx+w*.7} ${top+h*.4}, ${cx+w} ${top}" stroke="${INK}" stroke-width="1.6" fill="#EFE6D2"/>`
    +`<path d="M${cx-w*.66} ${top+h*.3} q 8 -6 16 2 q 6 8 14 0" stroke="${INK}" fill="none"/><path d="M${cx+w*.42} ${top+h*.5} q 8 -6 16 2 q 6 8 14 0" stroke="${INK}" fill="none"/>`);
  s+=G('a-fade',.4,T(cx-w+4,top-10,'many unfolded states','note start f11')+T(cx+16,top+h,'native state','lab start f13')+T(cx+w*.42+36,top+h*.5,'trap','note start f11')+`<text transform="translate(${cx-w-12} ${top+h*.6}) rotate(-90)" class="note mid f11">free energy</text>`);
  s+=G('a-fade',.7,arw(cx-w*.8,top+18,cx-24,top+h*.78,{blue:1,q:[cx-w*.3,top+h*.25]}));
  s+=G('a-fade',.9,T(cx,top+h+26,'width: number of conformations still open','note mid f11'));
  const b=n?bullets(24,top+h+64,[['Levinthal’s paradox','A chain cannot find its fold by random search (Levinthal, 1968–69), yet small domains fold in microseconds to seconds.'],['A funnel, not a pathway','Each molecule takes its own route downhill; the routes converge on one native fold (Dill and Chan, 1997).'],['Sequence decides','Anfinsen refolded reduced ribonuclease in 1961: the fold is in the sequence. AlphaFold2 (2021) now predicts most folds from it.'],['Traps and helpers','Partly folded chains stick together in a crowded cell. Chaperones raise the yield; they do not choose the shape.']],44,{d0:1,gap:22})
    :bullets(360,54,[['Levinthal’s paradox','A 100-residue chain could never find its fold by random search (Levinthal, 1968–69), yet small domains fold in microseconds to seconds.'],['A funnel, not a pathway','Each molecule takes its own route downhill and the routes converge on one native fold (Dill and Chan, 1997). The steepest drop is hydrophobic collapse.'],['Sequence decides','Anfinsen and colleagues refolded reduced ribonuclease to full activity in 1961 (Nobel Prize 1972). AlphaFold2 (Jumper et al., 2021; Nobel Prize 2024) now predicts most folds from sequence, though not the route taken.'],['Traps and helpers','Partly folded chains expose oily surface and stick together in a crowded cytoplasm. Chaperones raise the yield of folding; they do not choose the shape.']],34,{d0:1,gap:22});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,top+h+44)),s:s+b.s};
}
function scM3b(n){
  const A=n?axes(64,28,220,176,{xr:[-180,180],yr:[-180,180],xt:[-180,0,180],yt:[-180,0,180],xlab:'backbone φ (deg)',ylab:'backbone ψ (deg)'})
           :axes(68,32,224,184,{xr:[-180,180],yr:[-180,180],xt:[-180,0,180],yt:[-180,0,180],xlab:'backbone φ (deg)',ylab:'backbone ψ (deg)'});
  let s=A.s+ln(FX(A.px(0)),A.y,FX(A.px(0)),A.y+A.h,'#9A8E78',.7,'3 3')+ln(A.x,FX(A.py(0)),A.x+A.w,FX(A.py(0)),'#9A8E78',.7,'3 3');
  /* Sterically allowed Ramachandran islands: beta-sheet, right-handed alpha-helix, left-handed alphaL */
  s+=G('a-fade',.2,`<ellipse cx="${FX(A.px(-115))}" cy="${FX(A.py(130))}" rx="34" ry="24" fill="${PAL.blue}" fill-opacity=".7" stroke="${INK}"/>`
    +T(FX(A.px(-115)),FX(A.py(130)+4),'β-sheet','mono mid f10')
    +`<ellipse cx="${FX(A.px(-65))}" cy="${FX(A.py(-42))}" rx="28" ry="18" fill="${PAL.gold}" fill-opacity=".8" stroke="${INK}"/>`
    +T(FX(A.px(-65)),FX(A.py(-42)+4),'α-helix','mono mid f10')
    +`<ellipse cx="${FX(A.px(58))}" cy="${FX(A.py(45))}" rx="16" ry="13" fill="${PAL.teal}" fill-opacity=".75" stroke="${INK}"/>`
    +T(FX(A.px(58)),FX(A.py(45)+24),'αL / Gly','note mid f10'));
  /* AlphaFold pLDDT bar below plot */
  const py=A.y+A.h+68, px=n?26:40, pw=n?150:136;
  s+=G('a-fade',.5,T(px,py-8,'AlphaFold confidence (pLDDT)','lab start f12')
    +box(px,py,pw,20,PAL.blue,3)+Tc(px+pw/2,py+14,'>90 folded core',INK,10,'mono mid','600')
    +box(px+pw+8,py,pw,20,PAL.gold,3)+Tc(px+pw+8+pw/2,py+14,'<50 disordered',INK,10,'mono mid','600'));
  const it=[
    ['Planar peptide bonds','Partial C–N double-bond character locks each peptide unit flat, leaving only two torsion angles (φ, ψ) whose steric clashes carve out α-helices and β-sheets (Ramachandran, 1963).'],
    ['Glycine & proline','Achiral glycine lacks a β-carbon and explores forbidden quadrants; cyclic proline locks φ near −60° and breaks helices.'],
    ['Reading AlphaFold honestly','High pLDDT (>90) marks rigid cores whereas ribbons (<50) usually reflect true disorder, not rigid loops; disregard predicted complexes with ipTM ≤ 0.4.']
  ];
  const b=n?bullets(22,py+44,it,43,{d0:.7,gap:18}):bullets(332,38,it,36,{d0:.7,gap:18});
  return {vb:n?slim(b.y-2):wide(Math.max(b.y-2,py+32)),s:s+b.s};
}
function chapArt(cx,cy,n){
  const sel=CHAP[chapSel].node, f=k=>k===sel?PAL.gold:'#E7DEC9', y1=cy-32, y2=cy+38;
  const N=n?{tf:{x:50,y:y1,w:80,t:'ribosome|+ TF',f:f('tf')},k:{x:142,y:y1,w:60,t:'DnaK',f:f('k')},g:{x:228,y:y1,w:64,t:'GroEL',f:f('g')},nat:{x:314,y:y1,w:66,t:'native',f:PAL.green},
      p:{x:50,y:y2,w:86,t:'periplasm',f:f('p')},agg:{x:160,y:y2,w:90,t:'aggregate',f:f('agg')}}
    :{r:{x:62,y:y1,w:84,t:'ribosome',f:'#E7DEC9'},tf:{x:182,y:y1,w:84,t:'trigger|factor',f:f('tf')},k:{x:310,y:y1,w:100,t:'DnaK–DnaJ|–GrpE',f:f('k')},g:{x:446,y:y1,w:104,t:'GroEL–|GroES',f:f('g')},nat:{x:578,y:y1,w:76,t:'native|fold',f:PAL.green},
      p:{x:62,y:y2,w:90,t:'periplasm',f:f('p')},agg:{x:310,y:y2,w:90,t:'aggregate',f:f('agg')}};
  const E=n?[['tf','k'],['k','g'],['g','nat'],['tf','p','Sec',{side:-1}],['agg','k','ClpB',{blue:1,side:-1}]]
    :[['r','tf'],['tf','k'],['k','g'],['g','nat'],['r','p','Sec',{side:-1}],['agg','k','ClpB',{blue:1,side:-1}]];
  return flow(N,E);
}
function scM4(n){
  const c=CHAP[chapSel];
  return explorer(n,{h:c.h,sub:c.k+' · <tspan font-style="italic">E. coli</tspan> K-12',rows:c.rows,art:chapArt,artH:124,note:'About two thirds of new cytoplasmic proteins fold with no help beyond trigger factor; the rest pass down this relay. Gram-positive bacteria have no periplasm and fold exported proteins at the membrane surface, helped by lipoproteins such as PrsA.'},{y:32});
}
function scM5(n){
  const items=[['Rossmann fold','A βαβ sandwich whose glycine-rich loop (GxGxxG) grips a dinucleotide; the NAD(P)- and FAD-binding fold of dehydrogenases across all life.'],['TIM barrel','Eight βα units closed into a barrel, with the active site at the C-terminal ends of the strands; about a tenth of enzymes of known structure, doing very different chemistry.'],['β-barrel membrane protein','Antiparallel strands rolled into a pore; the shape of nearly every Gram-negative outer-membrane protein, folded and inserted by BamA.'],['Helix-turn-helix','Two helices, one reading the major groove; the DNA-binding motif of LacI, λ repressor, CRP and many other regulators.'],['P-loop NTPase','The Walker A loop (GxxxxGK[ST]) grips the β- and γ-phosphates of ATP or GTP; in ABC transporters, RecA, MinD, ParA and FtsK.'],['Coiled coil','Two or more helices wound together, hydrophobic residues alternately 3 and 4 positions apart (a heptad repeat), as in SMC arms and chemoreceptors.']];
  const c=cards(n,items,{y:20,cw:6.4});
  const p=para(n?16:24,c.y+10,'A domain folds on its own, typically 50–250 residues. Evolution reuses domains like parts: fewer than two thousand folds account for most known structures, so recognising a fold often predicts function, now at the scale of the 200 million models in the AlphaFold database. Not everything folds: long disordered regions occur in about a third of eukaryotic proteins but only ≈4% of bacterial ones (Ward et al., 2004), and they drive the condensates on the next plate.',n?50:92,'note start f13',17,1.4);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:c.s+p.s};
}
function scM6(n){
  const P=PSL[psSel], cx=n?180:170, cy=64, L=n?300:270, R=32, D=[[cx-L*.2,cy-1],[cx+L*.22,cy+2]];
  let s=G('a-fade',0,rodCell2(cx,cy,L,R));
  const pts=[...Array(40)].map((_,i)=>[cx-L/2+22+((i*61+13)%(L-44)),cy-R+9+((i*37+5)%(2*R-18))]).filter(q=>D.every(d=>Math.hypot(q[0]-d[0],q[1]-d[1])>25));
  const show=P.c<1?pts.filter((_,i)=>i%5<3):pts;
  s+=G('a-fade',.2,show.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="2.2" fill="${BLUE}"/>`).join(''));
  if(P.c>1)s+=G('a-pop',.5,(P.c>2?[[D[0],20],[D[1],15]]:[[D[0],10]]).map(d=>`<circle cx="${FX(d[0][0])}" cy="${FX(d[0][1])}" r="${d[1]}" fill="#8FB1CF" stroke="${INK}" stroke-width="1.2"/>`).join(''));
  s+=G('a-fade',.6,T(cx,cy+R+19,P.c<1?'one phase: molecules dispersed':'two phases: dense droplets in a dilute phase','note mid f12'));
  const CS='c'+SB('sat'), A=n?axes(66,cy+R+48,250,120,{xr:[0,4],yr:[0,4],xt:[0,1,2,3,4],yt:[0,1,2,3,4],xlab:'total concentration (× '+CS+')',ylab:'concentration (× '+CS+')'})
    :axes(70,cy+R+48,220,130,{xr:[0,4],yr:[0,4],xt:[0,1,2,3,4],yt:[0,1,2,3,4],xlab:'total concentration (× '+CS+')',ylab:'concentration (× '+CS+')'});
  s+=G('a-fade',.8,A.s+`<path d="M${FX(A.px(1))} ${FX(A.py(1))} L${FX(A.px(4))} ${FX(A.py(4))} V${FX(A.py(1))} Z" fill="${PAL.blue}" opacity=".4"/>`
    +curve(A,x=>x,{col:'#8C7A52',dash:'5 4',w:1.4})+curve(A,x=>Math.min(x,1),{n:200})
    +T(A.px(2.75),A.py(1.8),'in droplets','note mid f11')+T(A.px(2),A.py(1)+15,'dilute phase','note start f11')+T(A.px(2.55),A.py(3.3),'total','note end f11'));
  s+=G('a-pop',1.1,ln(FX(A.px(P.c)),FX(A.py(0)),FX(A.px(P.c)),FX(A.py(P.c)),'#6A5B47',1,'3 3')
    +`<circle cx="${FX(A.px(P.c))}" cy="${FX(A.py(P.c))}" r="4" fill="#EFE8D8" stroke="${INK}" stroke-width="1.3"/><circle cx="${FX(A.px(P.c))}" cy="${FX(A.py(Math.min(P.c,1)))}" r="4.2" fill="${BLUE}" stroke="${INK}" stroke-width=".8"/>`);
  const yb=A.y+A.h+40;
  const it=n?[['A solubility limit','Above a saturation concentration a multivalent protein or RNA demixes. Extra molecules enlarge the droplets; the dilute phase stays put.'],['Valency sets the limit','More weak binding sites per molecule, disordered regions and RNA lower it (Li et al., 2012).'],['Liquids in cells','P granules in worm embryos fuse, drip and rapidly dissolve and re-form (Brangwynne et al., 2009).'],['Bacteria too','RNase E BR-bodies in Caulobacter crescentus; RNA polymerase with NusA in E. coli; ParB on parS.'],['Proof is hard in a 1 µm cell','A focus is not a liquid: it takes super-resolution imaging and single-molecule tracking (Azaldegui et al., 2021).']]
    :[['A solubility limit','Above a saturation concentration a protein or RNA with many weak binding sites demixes into a dense phase and a dilute one. In the simplest case extra molecules enlarge the droplets and leave the dilute concentration unchanged.'],['Valency sets the limit','More binding modules per molecule (“stickers” on flexible spacers), disordered regions and RNA lower the threshold (Li et al., 2012); salt and temperature shift it.'],['Liquids in cells','P granules in Caenorhabditis elegans embryos fuse, drip, wet surfaces and rapidly dissolve and condense (Brangwynne et al., 2009).'],['Bacteria too','Caulobacter crescentus RNase E forms BR-bodies on RNA (Al-Husini et al., 2018); in E. coli, RNA polymerase clusters with NusA (Ladouceur et al., 2020); ParB condenses round parS while the ATPase ParA keeps the condensates apart (Guilhas et al., 2020).'],['Proof is hard in a 1 µm cell','A fluorescent focus is not proof of a liquid: foci sit near the diffraction limit, so the test is super-resolution imaging and single-molecule tracking (Azaldegui et al., 2021).']];
  const b=n?bullets(24,yb+24,it,44,{d0:1.3,gap:22}):bullets(336,40,it,40,{d0:1.3,gap:20});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,yb+10)),s:s+b.s};
}
function scM7(n){
  let s='';const x0=n?40:70, y=56, dx=n?50:64;
  const pairs=[['A','T',2],['G','C',3],['T','A',2],['C','G',3]], pur={A:1,G:1};
  const tile=(x,yy,b)=>{const hw=pur[b]?13:9;return `<rect x="${x-hw}" y="${yy-13}" width="${2*hw}" height="18" rx="3" fill="${pur[b]?PAL.gold:PAL.blue}" stroke="${INK}" stroke-width=".8"/>`+Tc(x,yy,b,'#3A2E22',14,'mono mid','600');};
  pairs.forEach((p,i)=>{const x=x0+i*dx;s+=G('a-fade',(i*.2).toFixed(1),tile(x,y,p[0])+tile(x,y+70,p[1])
    +[...Array(p[2])].map((_,k)=>ln(x-8+k*(16/(p[2]-1)),y+10,x-8+k*(16/(p[2]-1)),y+52,'#2F5276',1.4,'3 3')).join(''));});
  const xe=x0+(pairs.length-1)*dx;
  s+=G('a-fade',.7,ln(x0-14,y-20,xe+14,y-20,DNAC,2.4)+ln(x0-14,y+80,xe+14,y+80,DNAC,2.4)+T(xe+22,y+4,'3′','mono start f12')+T(xe+22,y+74,'5′','mono start f12'));
  s+=G('a-fade',.9,T(x0-22,y+4,'5′','mono end f12')+T(x0-22,y+74,'3′','mono end f12')+T(x0+(pairs.length-1)*dx/2,y+100,'2 or 3 hydrogen bonds per pair','note mid f11')
    +`<rect x="${x0-14}" y="${y+112}" width="26" height="12" rx="3" fill="${PAL.gold}" stroke="${INK}" stroke-width=".8"/>`+T(x0+18,y+122,'purine','note start f11')
    +`<rect x="${xe-76}" y="${y+112}" width="18" height="12" rx="3" fill="${PAL.blue}" stroke="${INK}" stroke-width=".8"/>`+T(xe-52,y+122,'pyrimidine','note start f11'));
  const hx=n?150:150, hy=y+(n?236:250);
  s+=G('a-fade',1.1,hairpin(hx,hy,64,24)+T(hx-8,hy+4,'5′','mono end f12')+T(hx+32,hy+4,'3′','mono start f12')+T(hx+12,hy-84,'loop','note mid f11')
    +T(hx+12,hy+26,'RNA hairpin: a strand pairs with itself','note mid f11'));
  const b=n?bullets(24,y+316,[['Stacking holds the helix','Stacking of the flat bases supplies the stability; A·T pairing by itself is slightly destabilising (Yakovchuk et al., 2006). Hydrogen bonds give specificity.'],['GC content raises Tm','G–C steps stack more strongly. Melting temperature rises with GC content and with salt, which screens the phosphates.'],['B-DNA','Right-handed, ≈10.5 bp per turn, 0.34 nm per pair, 2 nm wide; stiff over ≈50 nm (150 bp).'],['RNA is different','The 2′-OH forces an A-form helix (≈11 bp per turn); single strands fold back with G·U wobble pairs into hairpins and catalytic cores.']],44,{d0:1,gap:22})
    :bullets(330,52,[['Stacking holds the helix','Stacking of the flat bases is the main stabilising term; A·T pairing by itself is slightly destabilising and G·C pairing adds almost nothing (Yakovchuk et al., 2006). Hydrogen bonds give specificity, not strength.'],['GC content raises Tm','G–C steps stack more strongly, so melting temperature rises with GC content and with salt, which screens the phosphates.'],['B-DNA','Right-handed, ≈10.5 bp per turn, 0.34 nm per pair and 2 nm wide: a purine always faces a pyrimidine. It is stiff over ≈50 nm (150 bp), yet 1.6 mm of it is packed into an E. coli cell.'],['RNA is different','The 2′-OH forces an A-form helix (≈11 bp per turn). Single strands fold back with G·U wobble pairs into hairpins, pseudoknots and catalytic cores such as the ribosome’s.']],38,{d0:1,gap:22});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,y+290)),s:s+b.s};
}
function scM8(n){
  let s='';const y=86, xs=n?[70,180,290]:[110,320,530], r=n?36:44;
  const relaxed=(x)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${DNAC}" stroke-width="3"/>`;
  const sc=(x,tw)=>{let d='';for(let i=0;i<=60;i++){const t=i/60*2*Math.PI;const xx=x+r*1.15*Math.sin(t), yy=y+r*.55*Math.sin(2*t)*(tw);d+=(i?' L':'M')+FX(xx)+' '+FX(yy);}let o='';for(let i=0;i<=12;i++){const t=(i/12-.5)*.5;const xx=x+r*1.15*Math.sin(t), yy=y+r*.55*Math.sin(2*t)*(tw);o+=(i?' L':'M')+FX(xx)+' '+FX(yy);}
    // over/under at the node: the strand through t=0 passes over, giving a −1 (right-handed, negative) crossing
    return `<path d="${d}" stroke="${DNAC}" stroke-width="3" fill="none"/><path d="${o}" stroke="#EFE8D8" stroke-width="9" fill="none"/><path d="${o}" stroke="${DNAC}" stroke-width="3" fill="none" stroke-linecap="round"/>`;};
  const nt=(x,t)=>(n?t.split('|'):[t.replace('|',' ')]).map((l,j)=>T(x,y+r+38+j*14,l,'note mid f11')).join(''), dy=n?46:16;
  const drug=(x,t)=>(n?t.split('|'):[t.replace('|',' ')]).map((l,j)=>Tc(x,y+r+(n?68:54)+j*14,l,RED,11,'note mid')).join('');
  s+=G('a-fade',0,relaxed(xs[0])+T(xs[0],y+r+22,'relaxed','lab mid f13')+nt(xs[0],'nicked, or by|topo I (type IA)'));
  s+=G('a-fade',.4,sc(xs[1],1)+T(xs[1],y+r+22,'negatively supercoiled','lab mid f13')+nt(xs[1],'made by gyrase,|2 ATP per cycle')+T(xs[1],y-r*.55-10,'writhe −1','mono mid f12'));
  s+=G('a-fade',.8,`<circle cx="${xs[2]-12}" cy="${y}" r="${r*.7}" fill="none" stroke="${DNAC}" stroke-width="3"/><circle cx="${xs[2]+12}" cy="${y}" r="${r*.7}" fill="none" stroke="#8C6D46" stroke-width="3"/>`+(()=>{const R=r*.7,hh=Math.sqrt(R*R-144),t0=Math.atan2(-hh,12),pt=t=>FX(xs[2]-12+R*Math.cos(t))+' '+FX(y+R*Math.sin(t)),arc=a=>`M${pt(t0-a)} A${R} ${R} 0 0 1 ${pt(t0+a)}`;return `<path d="${arc(.22)}" fill="none" stroke="#EFE8D8" stroke-width="8"/><path d="${arc(.34)}" fill="none" stroke="${DNAC}" stroke-width="3"/>`;})()+T(xs[2],y+r+22,'catenated','lab mid f13')+nt(xs[2],'unlinked by|topo IV'));
  s+=G('a-fade',1,drug(xs[1],'quinolones ⊣|gyrase')+drug(xs[2],'quinolones ⊣|topo IV'));
  s+=G('a-fade',1.1,box(n?20:150,y+r+56+dy,n?320:340,34,'#E7DEC9',4)+Tc(n?180:320,y+r+78+dy,'Lk = Tw + Wr','#2F5276',15,'mono mid','600'));
  const b=bullets(n?24:30,y+r+122+dy,[['Linking number','In a closed circle the number of times one strand winds round the other cannot change without cutting; it can only be traded between twist and writhe. Type I enzymes cut one strand and change Lk in steps of 1; type II enzymes pass a duplex through a double-strand break and change it in steps of 2.'],
    ['Bacteria keep DNA underwound','E. coli DNA has a superhelical density of about −0.06, part of it held by nucleoid proteins. Gyrase (Gellert et al., 1976), an enzyme human cells lack, pumps in negative supercoils; topo I removes the excess. Underwound DNA opens more easily at origins and promoters.'],
    ['Transcription makes supercoils','A moving RNA polymerase overwinds the DNA ahead and underwinds it behind (twin-domain model; Liu and Wang, 1987), so gyrase works ahead of it and topo I behind.'],
    ['Drugs trap the cutters','Fluoroquinolones freeze gyrase or topo IV on cut DNA; novobiocin blocks the GyrB ATPase. Gyrase is the primary quinolone target in E. coli, but in S. pneumoniae ciprofloxacin resistance appears first in ParC of topo IV (Pan et al., 1996).']],n?44:88,{d0:1.4,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scM9(n){
  let s='';const x1=n?20:30,x2=n?340:300, y=60;
  for(let i=0;i<(n?16:14);i++){const x=x1+10+i*20;s+=`<circle cx="${x}" cy="${y}" r="6" fill="${PAL.blue}" stroke="${INK}" stroke-width=".8"/><path d="M${x-2} ${y+6} q -3 14 0 26 M${x+2} ${y+6} q 3 14 ${i%3===1?6:0} 26" stroke="#8C6D46" stroke-width="1.6" fill="none"/>`
    +`<circle cx="${x}" cy="${y+82}" r="6" fill="${PAL.blue}" stroke="${INK}" stroke-width=".8"/><path d="M${x-2} ${y+76} q -3 -14 0 -26 M${x+2} ${y+76} q 3 -14 0 -26" stroke="#8C6D46" stroke-width="1.6" fill="none"/>`;}
  s=G('a-fade',0,s+T(x1,y-14,'outside','note start f12')+T(x1,y+108,'cytoplasm','note start f12')+T(x2,y-14,'kinked chain: cis double bond','note end f11')+T(x2,y+108,'≈4 nm thick, ≈3 nm oily core','note end f11'));
  const items=[['O₂, CO₂, N₂',9,PAL.green,'fast'],['water, ethanol',6,PAL.blue,'moderate'],['urea, glycerol',4,PAL.teal,'slow'],['glucose',2,PAL.gold,'needs a transporter'],['Na⁺, K⁺, Cl⁻, H⁺',.5,PAL.grey,'essentially never']];
  const hy=n?y+152:y+158;
  s+=G('a-fade',.3,T(n?10:20,hy-12,'passage through a pure lipid bilayer','note start f11'));
  const h=hbars(n,n?10:20,hy,n?340:336,items,{max:9,lw:116,vw:142});
  const b=n?bullets(24,h.y+20,[['Fluid, yet sealed','Lipids diffuse sideways at about 1 µm² per second but cross between leaflets only in hours; ions essentially never cross.'],['Homeoviscous adaptation','Cells retune their lipids to keep the same fluidity at each growth temperature (Sinensky, 1974).'],['Each species its own way','E. coli: FabA and FabB make cis double bonds without oxygen. B. subtilis: the DesK–DesR thermosensor switches on a desaturase. S. pneumoniae: the isomerase FabM replaces FabA.'],['Stationary phase','E. coli Cfa turns double bonds into cyclopropane rings, which protects against acid.']],44,{d0:1.2,gap:20})
    :bullets(378,54,[['Self-assembly','Amphipathic lipids form bilayers spontaneously in water; the hydrophobic effect, not a covalent bond, holds them together. Lipids diffuse sideways at about 1 µm² per second but cross between leaflets unaided only in hours.'],['Homeoviscous adaptation','A bilayer melts from a gel to a fluid phase. Cells retune their lipids to keep the same fluidity at each growth temperature (Sinensky, 1974).'],['Each species its own way','E. coli makes cis double bonds without oxygen using FabA and FabB, and FabF lengthens more of them in the cold. B. subtilis switches on the desaturase Des through the DesK–DesR thermosensor (Aguilar et al., 2001). S. pneumoniae uses the isomerase FabM in place of FabA (Marrakchi et al., 2002).'],['Stationary phase','E. coli Cfa converts double bonds to cyclopropane rings, which protects against acid (Chang and Cronan, 1999); some species add hopanoids.'],['Permeability','Gases cross freely, ions essentially never: the basis of every ion gradient and of the proton-motive force. Water crosses faster through aquaporins.']],36,{d0:1.2,gap:20});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,h.y+10)),s:s+h.s+b.s};
}
function scM9b(n){
  let s='';
  const w=n?324:188, h=122, xs=n?[18,18,18]:[22,226,430], ys=n?[22,154,286]:[26,26,26];
  /* 1. Straight saturated chains (tight packing, high Tm) */
  let c1='';for(let i=0;i<5;i++){const x=xs[0]+34+i*24;c1+=`<circle cx="${x}" cy="${ys[0]+38}" r="5.5" fill="${PAL.blue}" stroke="${INK}" stroke-width=".8"/><path d="M${x-2} ${ys[0]+44} v52 M${x+2} ${ys[0]+44} v52" stroke="#8C6D46" stroke-width="1.8" fill="none"/>`;}
  s+=G('a-fade',0,box(xs[0],ys[0],w,h,PAL.cream,4)+T(xs[0]+12,ys[0]+19,'Saturated (straight)','lab start f13')+c1
    +T(xs[0]+(n?232:128),ys[0]+(n?68:112),'tight gel · high Tm','note mid f10'));
  /* 2. cis-Unsaturated kinked chains (E. coli, S. pneumoniae) */
  let c2='';for(let i=0;i<4;i++){const x=xs[1]+34+i*32;c2+=`<circle cx="${x}" cy="${ys[1]+38}" r="5.5" fill="${PAL.blue}" stroke="${INK}" stroke-width=".8"/><path d="M${x-2} ${ys[1]+44} v50 M${x+2} ${ys[1]+44} v22 l12 26" stroke="#8C6D46" stroke-width="1.8" fill="none"/>`;}
  s+=G('a-fade',.25,box(xs[1],ys[1],w,h,PAL.cream,4)+T(xs[1]+12,ys[1]+19,'cis-Unsaturated (Δ9)','lab start f13')+c2
    +T(xs[1]+(n?236:124),ys[1]+(n?68:112),'30° kink · fluid','note mid f10'));
  /* 3. Methyl-branched iso vs anteiso (B. subtilis, S. aureus) */
  const xI=xs[2]+44, xA=xs[2]+134;
  const br=`<circle cx="${xI}" cy="${ys[2]+38}" r="5.5" fill="${PAL.teal}" stroke="${INK}" stroke-width=".8"/><path d="M${xI} ${ys[2]+44} v38 l-7 10 M${xI} ${ys[2]+82} l7 10" stroke="#8C6D46" stroke-width="1.8" fill="none"/>`
    +T(xI,ys[2]+107,'iso (ω−1)','mono mid f10')
    +`<circle cx="${xA}" cy="${ys[2]+38}" r="5.5" fill="${PAL.gold}" stroke="${INK}" stroke-width=".8"/><path d="M${xA} ${ys[2]+44} v30 l11 8 M${xA} ${ys[2]+74} v18" stroke="${BLUE}" stroke-width="2" fill="none"/>`
    +Tc(xA,ys[2]+107,'anteiso',BLUE,10,'mono mid','600');
  s+=G('a-fade',.5,box(xs[2],ys[2],w,h,PAL.cream,4)+T(xs[2]+12,ys[2]+19,'Branched-chain tails','lab start f13')+br);
  const b=bullets(n?22:28,n?426:172,[
    ['Gram-positive branching','Many Gram-positives (B. subtilis, S. aureus, Listeria) tune fluidity chiefly with methyl-branched iso and anteiso fatty acids built from Leu, Val and Ile precursors.'],
    ['Why anteiso wins in the cold','An asymmetric ω−2 methyl branch (anteiso-C15:0, derived from isoleucine) disrupts acyl packing far more strongly than symmetric iso-C15:0, dropping melting temperature by ≈20 °C.']
  ],n?43:86,{d0:.7,gap:18});
  return {vb:n?slim(b.y-2):wide(b.y-2),s:s+b.s};
}
function scM10(n){
  const rows=[['glycogen, starch','α1→4 with α1→6 branches','chain coils into a helix of about 6 residues per turn; compact, quickly mobilised energy store'],['cellulose','β1→4 glucose','each residue flipped 180°: flat ribbons that hydrogen-bond side by side into fibrils'],['peptidoglycan','β1→4 GlcNAc–MurNAc, cross-linked by peptides','one bag-shaped molecule; in E. coli most strands are only 5–10 disaccharides long (Harz et al., 1990)'],['chitin','β1→4 GlcNAc','fungal walls, arthropod cuticle'],['dextran','α1→6 glucose','made outside the cell from sucrose by Leuconostoc mesenteroides'],['type 3 pneumococcal capsule','GlcA β1→4 Glc β1→3, repeating','cellubiuronic acid, built by a single processive synthase starting on phosphatidylglycerol (Forsee et al., 2009)'],['curdlan; bacterial cellulose','β1→3 glucose; β1→4 glucose','gels and biofilm matrix (Agrobacterium; Komagataeibacter)']];
  const top=para(n?16:24,30,'The same sugar gives opposite materials depending on the linkage. An α bond kinks the chain into a helix; a β bond lets chains lie straight and stack.',n?44:80,'lab start f13',17,0);
  const t=wtable(n,['Polymer','Linkage','Property'],rows,n?[[16,12],[110,16],[230,16]]:[[30,18],[190,30],[400,30]],{y0:top.y+20,d0:.3});
  const p=para(n?16:24,t.y+12,'Unlike proteins and nucleic acids, glycans are not copied from a template: each linkage is set by the specificity of the glycosyltransferase that makes it. The glycans primer follows how such linkages are made, and how the pneumococcal capsule is assembled.',n?50:92,'note start f13',17,1);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:top.s+t.s+p.s};
}
const S=[
 {p:1,title:'Weak forces, precise shapes',draw:scM1,text:"Proteins, nucleic acids, membranes and polysaccharides are all long or numerous molecules shaped by interactions individually not much stronger than thermal motion. The art of a cell’s chemistry is adding up thousands of these weak contacts so that one shape wins, by a margin small enough that the shape can still be undone, remodelled and regulated."},
 {p:1,title:'Weak interactions',draw:scM2,text:"A covalent bond is worth hundreds of kilojoules per mole; hydrogen bonds, salt bridges and van der Waals contacts are worth only a few. In water, the biggest contributor to folding is the hydrophobic effect: the gain in freedom for water molecules when non-polar groups are buried together. Large opposing terms nearly cancel, so a whole folded domain is stabilised by only 20 to 60 kilojoules per mole, about as much as a handful of hydrogen bonds."},
 {p:1,title:'Folding',draw:scM3,text:"An unfolded chain could take an astronomical number of shapes, yet most proteins find their native fold quickly. The energy landscape is shaped like a funnel: many routes lead downhill to one state. Christian Anfinsen showed that the shape is written in the sequence, and since 2021 AlphaFold has been able to read most of it. What prediction does not give is the route, or the chance of being caught in a trap on the way; in a cell that is the business of chaperones."},
 {p:1,title:'Hierarchy, sterics and AlphaFold',draw:scM3b,text:"Because every peptide bond is planar, backbone rotation reduces to two torsion angles, phi and psi. Steric clashes restrict most residues to the Ramachandran islands of alpha-helices and beta-sheets, with achiral glycine and cyclic proline as opposites. Modern structure predictors score local backbone confidence with pLDDT and complex interfaces with ipTM, separating folded cores from disordered regions."},
 {p:1,title:'The chaperone relay',chips:'chap',draw:scM4,text:"Pick a chaperone system to see where it sits in the life of a new Escherichia coli protein. Trigger factor meets the chain at the ribosome; DnaK with DnaJ and GrpE binds and releases exposed hydrophobic stretches; GroEL and GroES enclose single chains in a cage; ClpB, working with DnaK, pulls chains back out of aggregates. Proteins exported to the periplasm fold there with a separate set of helpers and without ATP."},
 {p:1,title:'Domains',draw:scM5,text:"Large proteins are built from domains, compact units that fold independently and recur across life. Recognising a fold, such as a Rossmann fold or a TIM barrel, often tells you what a protein binds or does before any experiment, and structure prediction now makes that possible for almost any sequence. Some regions never fold at all; such disordered regions are common in eukaryotes, rarer in bacteria, and important for the next plate."},
 {p:1,title:'Phase separation',chips:'ps',draw:scM6,text:"Weak, multivalent interactions can also sort molecules without folding them or wrapping them in a membrane. Above a saturation concentration, a protein or RNA with many binding sites separates into dense droplets and a dilute phase. Pick a total concentration: below saturation everything is dispersed; above it, adding more enlarges the droplets while the dilute phase stays at the saturation concentration. Bacteria use such condensates too, although showing that a focus in a cell one micrometre wide is truly a liquid takes single-molecule methods."},
 {p:2,title:'Base pairing and stacking',draw:scM7,text:"A pairs with T and G with C through hydrogen bonds, which give the double helix its specificity. But its stability comes mainly from the bases stacking on one another; measured directly, an A·T pair’s hydrogen bonds do not even pay for themselves. The two strands run in opposite directions, 5′ to 3′. RNA, usually single-stranded, folds back on itself in an A-form helix and adds G·U pairs to its repertoire."},
 {p:2,title:'Supercoiling and topology',draw:scM8,text:"A closed circle of DNA has a fixed linking number. Untwisting it in one place forces it to coil elsewhere. Bacteria keep their chromosome negatively supercoiled with gyrase, relax it with topoisomerase I, and unlink daughter chromosomes with topoisomerase IV. Transcription itself generates supercoils ahead of and behind the polymerase. These enzymes are major antibiotic targets, and which one a fluoroquinolone hits first differs between species."},
 {p:3,title:'The lipid bilayer',draw:scM9,text:"Lipids with a polar head and oily tails assemble into a bilayer about four nanometres thick, fluid enough for proteins to move in it yet nearly impermeable to ions. Bacteria adjust their fatty acids to keep the membrane equally fluid as temperature changes, and each species does it with its own enzymes: Escherichia coli, Bacillus subtilis and Streptococcus pneumoniae all differ."},
 {p:3,title:'Branched versus unsaturated tails',draw:scM9b,text:"Homeoviscous adaptation uses distinct chemical toolkits across bacteria. While Escherichia coli and Streptococcus pneumoniae introduce kinked cis-unsaturated acyl chains via FabA or FabM, Gram-positive species such as Bacillus subtilis, Staphylococcus aureus and Listeria monocytogenes pack their membranes with branched-chain fatty acids, shifting from iso to asymmetric anteiso-C15:0 tails in the cold to prevent gel freezing."},
 {p:3,title:'Glycosidic linkages',draw:scM10,text:"Sugars can be linked through different carbons and in two configurations. Glucose joined α1→4 makes glycogen and starch, coiled and easily digested; joined β1→4 it makes cellulose, straight and tough. Peptidoglycan, the bacterial wall, is a β1→4 polymer cross-linked by peptides, and the type 3 capsule of the pneumococcus is a β-linked chain of glucose and glucuronic acid made by a single enzyme."}];
const CHIPS={chap:{list:CHAP.map(c=>c.k),get:()=>chapSel,set:k=>chapSel=k},
  ps:{list:PSL.map(c=>c.k),get:()=>psSel,set:k=>psSel=k}};
