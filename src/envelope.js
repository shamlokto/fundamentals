/*META
{"title":"Cell Envelopes","eyebrow":"Cell structure · an animated primer","h1":"Cell envelopes, peptidoglycan synthases and Und-P competition","parts":["Three envelopes","Peptidoglycan","Surface polymers","Archaea and the domains"],"foot":"Research-grade primer (Pass 2: primary literature and current debates). Layer thicknesses and compositions are typical; S. pneumoniae D39 serves as the Gram-positive focal model alongside E. coli and B. subtilis.","description":"Gram-positive, Gram-negative and acid-fast envelopes; peptidoglycan chemistry, MurJ/Lipid II and SEDS–bPBP synthases; S. pneumoniae D39 Und-P competition, CpsABCD, WTA and LTA; LPS asymmetry and mycolic acids; archaeal membranes and S-layers."}
META*/
const LAY={om:['outer membrane, LPS outside','#D9C89B'],lps:['LPS sugar chains','#C9A9D6'],pg:['peptidoglycan','#C6D3A8'],pgT:['thick peptidoglycan','#C6D3A8'],peri:['periplasm','#F1ECDF'],im:['cytoplasmic membrane','#EDE0B8'],ta:['teichoic acids','#E7A99B'],ag:['arabinogalactan','#E0C88A'],myc:['mycomembrane','#B9A0C8'],caps:['capsule','#E8E0CC'],sl:['S-layer','#A9C4DC'],arch:['ether-lipid membrane','#D6C79F'],cyto:['cytoplasm','#E4E8D4']};
function stack(n,x,y,w,layers,o={}){let s='',yy=y,post='';
  layers.forEach(([k,h],idx)=>{const L=LAY[k], prev=idx?layers[idx-1][0]:'', next=layers[idx+1];
    if(k==='im'||k==='om'||k==='arch'||k==='myc'){s+=membraneBand(x,x+w,yy,h,{fill:L[1]});
      // LPS is the outer leaflet of the outer membrane: colour those head groups as LPS
      if(k==='om'&&prev==='lps')s+=`<path d="M${x+3} ${yy+3} H${x+w}" stroke="#7D4A98" stroke-width="4.5" stroke-dasharray="0.1 7" stroke-linecap="round"/>`;}
    else if(k==='lps'){s+=`<rect x="${x}" y="${yy}" width="${w}" height="${h}" fill="#F1ECDF"/>`;for(let i=x+6;i<x+w;i+=12)s+=`<path d="M${i} ${yy+h} v-${h-3}" stroke="#7D4A98" stroke-width="1.6"/><circle cx="${i}" cy="${yy+3}" r="2.4" fill="#7D4A98"/>`;}
    else if(k==='ta'){s+=`<rect x="${x}" y="${yy}" width="${w}" height="${h}" fill="#F1ECDF"/>`;
      // teichoic acids are threaded through the wall, so draw them over the next (peptidoglycan) layer
      const d=next?next[1]*.85:0;for(let i=x+8;i<x+w-4;i+=16)post+=`<path d="M${i} ${yy+1} v${FX(h+d)}" stroke="#8C6D46" stroke-width="1.6"/>`;}
    else if(k==='sl'){s+=`<rect x="${x}" y="${yy}" width="${w}" height="${h}" fill="#F1ECDF"/>`;for(let i=x+2;i<x+w-8;i+=14)s+=`<rect x="${i}" y="${yy+2}" width="11" height="${h-4}" rx="3" fill="${L[1]}" stroke="${INK}" stroke-width=".6"/>`;}
    else if(k==='pg'||k==='pgT'){s+=`<rect x="${x}" y="${yy}" width="${w}" height="${h}" fill="${L[1]}"/>`;for(let j=yy+4;j<yy+h-1;j+=7)s+=`<path d="M${x} ${j} H${x+w}" stroke="#7E8F5A" stroke-width="1" stroke-dasharray="10 3"/>`;}
    else s+=`<rect x="${x}" y="${yy}" width="${w}" height="${h}" fill="${L[1]}"${k==='caps'?' opacity=".8"':''}/>`;
    if(!o.nolab){let ly=yy+h/2+4;if(o._ly!=null&&ly<o._ly+15)ly=o._ly+15;o._ly=ly;s+=ln(x+w,FX(yy+h/2),x+w+10,FX(ly-4),'#9A8E78',.8)+T(x+w+13,FX(ly),L[0],'note start f11');}
    yy+=h;});
  return {s:s+post+`<rect x="${x}" y="${y}" width="${w}" height="${yy-y}" fill="none" stroke="${INK}" stroke-width=".8"/>`,y:yy};}
const ENV=[
 {k:'Gram-negative',L:[['lps',12],['om',16],['peri',16],['pg',8],['peri',14],['im',16],['cyto',18]],rows:[['Examples','Escherichia coli, Pseudomonas aeruginosa, Neisseria'],['Wall','thin peptidoglycan (≈ 2–7 nm) in the periplasm, tethered to the OM by Lpp and OmpA'],['Outer layer','asymmetric outer membrane: phospholipids inside, LPS outside (delivered by Lpt, maintained by Mla); porins pass small solutes'],['Gram stain','pink: alcohol dissolves the OM so the thin wall loses the crystal-violet–iodine complex']],note:'The asymmetric outer membrane is a major permeability barrier that excludes detergents, bile and large drugs such as vancomycin (> 1.4 kDa).'},
 {k:'Gram-positive',L:[['caps',14],['ta',6],['pgT',44],['im',16],['cyto',18]],rows:[['Examples','Streptococcus pneumoniae D39, Bacillus subtilis, Staphylococcus aureus'],['Wall','≈ 20–80 nm of peptidoglycan threaded with wall teichoic acids (WTA) and membrane-anchored lipoteichoic acids (LTA), plus capsule (CPS)'],['Outer layer','no outer membrane; cryo-EM reveals a narrow periplasmic space occupied by LTA; proteins anchor via Sortase A or choline-binding domains'],['Gram stain','purple: ethanol dehydrates the thick wall and traps the crystal-violet–iodine complex']],note:'Without an outer membrane, lysozyme and β-lactams reach the wall directly, while the thick matrix withstands high turgor (≈ 15–20 atm).'},
 {k:'Acid-fast',L:[['caps',10],['myc',18],['ag',14],['pg',10],['im',16],['cyto',18]],rows:[['Examples','Mycobacterium tuberculosis, M. smegmatis; Corynebacterium has a simpler mycomembrane'],['Wall','peptidoglycan covalently linked to arabinogalactan (AG), esterified to long mycolic acids'],['Outer layer','waxy mycomembrane of C60–C90 mycolic acids plus free glycolipids (trehalose dimycolate, PDIM)'],['Stain','retains carbol fuchsin after acid-alcohol wash: acid-fast (Ziehl–Neelsen)']],note:'The low-permeability mycomembrane drives slow growth and intrinsic drug resistance; tuberculosis therapy targets InhA (isoniazid) and EmbABC (ethambutol).'},
 {k:'Archaeon',L:[['sl',18],['peri',10],['arch',16],['cyto',18]],rows:[['Examples','Haloferax, Sulfolobus, Methanococcus, Promethearchaeum'],['Wall','typically a paracrystalline glycoprotein S-layer; some methanogens build lysozyme-resistant pseudomurein (β1→3)'],['Membrane','isoprenoid chains ether-linked to glycerol-1-phosphate (G1P); hyperthermophiles form membrane-spanning GDGT tetraether monolayers'],['Gram stain','variable and phylogenetically uninformative']],note:'Archaeal lipids have opposite glycerol stereochemistry to bacterial G3P esters; ether bonds and isoprenoids resist heat, acid and hydrolysis.'},
 {k:'No wall',L:[['im',16],['cyto',18]],rows:[['Examples','Mycoplasma pneumoniae, Ureaplasma'],['Wall','none: genome-reduced descendants of Gram-positive Firmicutes lacking Mur and PBP genes'],['Membrane','stabilised by host-derived sterols (cholesterol)'],['Consequences','pleomorphic, osmotically fragile, intrinsically resistant to all β-lactams and glycopeptides']],note:'Mycoplasmas survive without a wall only inside osmotically sheltered host niches, relying on macrolides or tetracyclines for clinical control.'}];
let envSel=0;
function scV1(n){return introPlate(n,{q:'What surrounds a microbial cell, and how do competing envelope pathways stay balanced?',
  belief:'The cell envelope withstands turgor pressure, filters antibiotics, presents antigens to host immunity, and channels a shared lipid carrier (Und-P) across peptidoglycan, teichoic acids and capsule. Its architectures underlie the Gram stain and modern antimicrobial design.',
  items:['Three bacterial envelopes and the Gram stain','Peptidoglycan chemistry and SEDS–bPBPs','Lipid II, MurJ flipping and antibiotic blocks','Wall turnover, recycling and LytA control','LPS, S. pneumoniae Und-P & CpsABCD','Archaeal ether lipids and the three domains'],
  art:(cx,cy)=>stack(true,cx-110,cy-70,76,[['lps',12],['om',16],['peri',14],['pg',8],['peri',12],['im',16],['cyto',20]]).s,artH:170});}
function scV2(n){
  const steps=[['Crystal violet','Primary basic dye enters all bacterial cells and stains the cytoplasm purple.'],['Gram’s iodine','Mordant forms a bulky, water-insoluble crystal-violet–iodine complex inside the cell.'],['Decolourise','Ethanol or acetone dissolves the Gram-negative OM and washes dye from thin PG, whereas thick Gram-positive PG dehydrates and traps it.'],['Safranin','Counterstain colours decolourised Gram-negative cells pink while purple cells stay dark.']];
  const c=cards(n,steps.map(s=>[s[0],s[1]]),{y:20,cols:4,num:1,cw:6.2});
  const items=[['Gram-positive','purple','#6E3E8C'],['Gram-negative','pink','#C86A7A']];
  let s=c.s,y=c.y+20;
  items.forEach((it,i)=>{const x=(n?40:170)+i*(n?160:200);s+=G('a-fade',(1.2+i*.3).toFixed(1),coccus(x,y+26,18,{fill:it[2]})+coccus(x+30,y+30,18,{fill:it[2]})+T(x+15,y+70,it[0],'lab mid f13')+T(x+15,y+86,it[1],'note mid f11'));});
  const p=para(n?16:24,y+114,'Hans Christian Gram introduced the stain in 1884. Because it reports wall architecture rather than chemistry, stationary-phase or autolysing Gram-positive cells (such as S. pneumoniae after LytA activation) can appear Gram-variable, and mycobacteria, archaea and mycoplasmas fall outside the binary.',n?50:92,'note start f13',17,1.6);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:s+p.s};
}
function scV3(n){
  const e=ENV[envSel];
  const st=stack(n,n?20:40,30,n?110:150,e.L.map(([k,h])=>[k,Math.round(h*1.5)]),{});
  const ex=explorer(n,{h:e.k,rows:e.rows,note:e.note},{y:n?st.y+40:30});
  if(!n){ // place the explorer to the right of the drawing
    const ex2=explorerAt(374,34,e);return {vb:wide(Math.max(st.y+20,ex2.y+10)),s:st.s+ex2.s};}
  return {vb:ex.vb,s:st.s+ex.s};
}
function explorerAt(x,y,e){let s=T(x,y,e.k,'cname start f16');y+=24;
  e.rows.forEach(r=>{const V=wrap(r[1],36);s+=T(x,y,r[0],'lab start f13')+V.map((l,j)=>T(x,y+17+j*16,l,'note start f12')).join('');y+=17+V.length*16+8;});
  const P=wrap(e.note,44);s+=P.map((l,j)=>T(x,y+8+j*16,l,'lab start f12')).join('');return {s,y:y+8+P.length*16};}
function scV4(n){
  // two glycan strands; stems hang from MurNAc only; offset so each 4→3 link runs diagonally
  // from D-Ala⁴ of a top stem to m-DAP³ of a bottom stem
  let s='';const x0=n?34:48, dx=n?52:50, k=6, y0=58, y1=n?208:214, st=15;
  const RES=[['L-Ala','#EFE6D2'],['D-Glu','#A8CFC9'],['m-DAP','#E0B84A'],['D-Ala','#E7A99B']];
  const unit=(x,y,m)=>`<rect x="${x-11}" y="${y-9}" width="22" height="18" rx="3" fill="${m?'#C9A9D6':'#A9C4DC'}" stroke="${INK}" stroke-width=".8"/>`+Tc(x,y+4,m?'M':'G','#3A2E22',11,'mono mid','600');
  const strand=(y,mOdd)=>`<path d="M${x0-16} ${y} H${x0+(k-1)*dx+16}" stroke="${INK}" stroke-width="1.4"/>`+[...Array(k)].map((_,i)=>unit(x0+i*dx,y,(i%2===1)===mOdd)).join('');
  const stem=(x,y,d)=>{let t=`<path d="M${x} ${y+d*9} V${y+d*(18+3*st)}" stroke="${INK}" stroke-width="1"/>`;
    RES.forEach((r,j)=>{t+=`<circle cx="${x}" cy="${y+d*(18+j*st)}" r="5.5" fill="${r[1]}" stroke="${INK}" stroke-width=".8"/>`;});return t;};
  const top=[1,3,5], bot=[0,2,4], ry=(y,d,j)=>y+d*(18+j*st);
  s+=G('a-fade',0,strand(y0,true)+top.map(i=>stem(x0+i*dx,y0,1)).join(''));
  s+=G('a-fade',.3,strand(y1,false)+bot.map(i=>stem(x0+i*dx,y1,-1)).join(''));
  // cross-links in BLUE (accent): top stem i → bottom stem i+1 (D-Ala⁴ → m-DAP³); RED is reserved for inhibition/loss
  s+=G('a-pop',1.2,[[1,2],[3,4]].map(([a,b])=>{const xa=x0+a*dx, xb=x0+b*dx, ya=ry(y0,1,3), yb=ry(y1,-1,2);
    const L=Math.hypot(xb-xa,yb-ya), ux=(xb-xa)/L, uy=(yb-ya)/L;
    return `<path d="M${FX(xa+ux*6)} ${FX(ya+uy*6)} L${FX(xb-ux*6)} ${FX(yb-uy*6)}" stroke="${BLUE}" stroke-width="2.6" stroke-linecap="round"/>`;}).join(''));
  // label one stem
  const lx=x0+5*dx+12;
  s+=G('a-fade',1.5,RES.map((r,j)=>T(lx,ry(y0,1,j)+4,(j+1)+' '+r[0],'mono start f10')).join(''));
  s+=G('a-fade',1.6,T(x0-16,y0-20,'glycan strands: GlcNAc (G) and MurNAc (M), β1→4','note start f11')
    +Tc(x0-16,y1+34,n?'blue: 4→3 cross-link (D-Ala⁴ to m-DAP³)':'blue: 4→3 cross-link, D-Ala⁴ of one stem to m-DAP³ of another',BLUE,11,'note start'));
  const bx=n?24:372, by=n?y1+66:44;
  const items=[['Stem peptide','Linked to MurNAc: L-Ala¹–D-γ-Glu²–m-DAP³ (E. coli, B. subtilis) or L-Lys³ (S. pneumoniae, S. aureus)–D-Ala⁴–D-Ala⁵. In S. pneumoniae, MurT–GatD amidates D-Glu² to D-iso-Gln.'],
    ['SEDS–bPBP pairs & aPBPs','SEDS glycosyltransferases partner with class B PBPs for de novo synthesis: FtsW–PBP2x (septum) and RodA–PBP2b (periphery) in S. pneumoniae D39, or FtsW–PBP3 and RodA–PBP2 in E. coli. Bifunctional class A PBPs (PBP1a/1b/2a) mature and repair the wall.'],
    ['Cross-bridges & 3→3 links','S. pneumoniae MurM/MurN add L-Ala/L-Ser–L-Ala branches to Lipid II (essential for high-level β-lactam resistance in mosaic PBP strains); S. aureus FemXAB adds Gly₅. Mycobacteria and stationary-phase E. coli form 3→3 links via L,D-transpeptidases (blocked by carbapenems).']];
  const b=bullets(bx,by,items,n?44:34,{d0:1.8,gap:18});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,y1+54)),s:s+b.s};
}
function scV5(n){
  // cytoplasmic steps above the membrane; lipid I and lipid II anchored in it by undecaprenyl pyrophosphate;
  // inhibitors in red, pointing at the enzyme they block
  const R=RED;
  const bx=(cx,cy,w,t,f=PAL.cream,h)=>{const L=t.split('|');h=h||(L.length>1?46:34);
    return `<rect x="${cx-w/2}" y="${cy-h/2}" width="${w}" height="${h}" rx="6" fill="${f}" stroke="${INK}" stroke-width="1.2"/>`
      +L.map((l,i)=>Tc(cx,cy+5+(i-(L.length-1)/2)*17,l,'#2A2118',13,'mono mid','600')).join('');};
  const anch=(x,y1,y2)=>{let d=`M${x} ${y1}`;const st=(y2-y1)/6;for(let i=1;i<=6;i++)d+=` L${x+(i%2?4:-4)} ${FX(y1+i*st)}`;return `<path d="${d}" fill="none" stroke="#6A5B47" stroke-width="1.6"/>`;};
  const lab=(x,y,t,a='start')=>T(x,y,t,`lab ${a} f13 halo`);
  const red=(x,y,t,a='start')=>Tc(x,y,t,R,12,`note ${a} halo`,'600');
  let s='';
  if(!n){
    const my=246, mh=30;
    s+=G('a-fade',0,membraneBand(16,624,my,mh)+T(616,my-8,'cytoplasm','note end f13')+T(616,my+mh+18,'outside','note end f13'));
    s+=G('a-fade',.2,bx(78,50,124,'UDP-GlcNAc')+bx(236,50,124,'UDP-MurNAc')+bx(480,50,180,'UDP-MurNAc-|pentapeptide',PAL.cream,50)
      +arw(141,50,172,50)+lab(156,26,'MurA, B','mid')+red(156,82,'fosfomycin ⊣ MurA','mid')
      +arw(299,50,388,50)+lab(344,40,'MurC, D, E','mid'));
    s+=G('a-fade',.5,bx(78,150,96,'L-Ala')+bx(268,150,140,'D-Ala–D-Ala')+arw(127,150,196,150)+lab(162,140,'Alr, Ddl','mid')+red(162,176,'D-cycloserine ⊣','mid')+red(162,192,'Alr and Ddl','mid')
      +arw(340,140,414,78)+lab(386,122,'MurF','start'));
    s+=G('a-fade',.8,bx(480,my-24,110,'Lipid I',PAL.gold)+anch(480,my-7,my+mh-4)
      +arw(480,76,480,my-43)+lab(490,146,'MraY','start')+T(490,164,'onto Und-P','note start f13')
      +bx(300,my-24,110,'Lipid II',PAL.gold)+anch(300,my-7,my+mh-4)+arw(424,my-24,357,my-24)+lab(390,my-48,'MurG','mid'));
    s+=G('a-fade',1.1,arw(357,my-14,357,my+mh+26,{q:[400,my+mh/2]})+lab(392,my+mh/2+5,'MurJ flips','start')
      +bx(300,my+mh+40,110,'Lipid II',PAL.gold)+anch(300,my+4,my+mh+22)
      +bx(84,my+mh+40,130,'cross-linked|wall','#C6D3A8')+arw(244,my+mh+40,152,my+mh+40)+lab(198,my+mh+76,'SEDS–bPBPs, aPBPs','mid')
      +red(412,my+mh+44,'β-lactams ⊣ PBPs','start')+red(412,my+mh+62,'vancomycin ⊣ D-Ala–D-Ala','start')+red(412,my+mh+80,'bacitracin ⊣ Und-PP recycling','start'));
    const p=para(24,my+mh+108,'Precursor synthesis begins in the cytoplasm, moves onto undecaprenyl phosphate (Und-P) as Lipid I and Lipid II (branched by MurMN in S. pneumoniae), is flipped outside by the alternating-access flippase MurJ (Sham et al., 2014), and polymerised by SEDS–bPBP and aPBP synthases. Released Und-PP is dephosphorylated back to Und-P by UppP/PAP2 phosphatases.',84,'note start f13',17,1.4);
    return {vb:wide(p.y+8),s:s+p.s};
  }
  const my=330, mh=30;
  s+=G('a-fade',0,membraneBand(8,352,my,mh)+T(12,my-8,'cytoplasm','note start f13')+T(12,my+mh+18,'outside','note start f13'));
  const oy=my+mh+56;
  s+=G('a-fade',.2,bx(110,40,190,'UDP-GlcNAc')+arw(110,58,110,96)+lab(120,74,'MurA, B')+red(120,90,'fosfomycin ⊣ MurA')
    +bx(110,116,190,'UDP-MurNAc')+arw(110,134,110,170)+lab(120,156,'MurC, D, E')
    +bx(110,196,190,'UDP-MurNAc-|pentapeptide',PAL.cream,50));
  s+=G('a-fade',.5,bx(290,40,110,'L-Ala')+arw(290,58,290,96)+lab(280,72,'Alr,','end')+lab(280,88,'Ddl','end')
    +bx(290,116,120,'D-Ala–|D-Ala',PAL.cream,46)+red(300,166,'D-cycloserine','mid')+red(300,182,'⊣ Alr and Ddl','mid')
    +arw(260,140,206,180)+lab(226,204,'MurF','start'));
  s+=G('a-fade',.8,arw(110,222,110,my-43)+lab(120,262,'MraY: onto Und-P')
    +bx(130,my-24,104,'Lipid I',PAL.gold)+anch(130,my-7,my+mh-4)
    +bx(276,my-24,104,'Lipid II',PAL.gold)+anch(276,my-7,my+mh-4)+arw(183,my-24,223,my-24)+lab(203,my-48,'MurG','mid'));
  s+=G('a-fade',1.1,arw(330,my-12,330,oy-16,{q:[352,(my+oy)/2]})+lab(322,my+mh+16,'MurJ','end')
    +bx(276,oy,104,'Lipid II',PAL.gold)+anch(276,my+4,oy-17)
    +bx(86,oy,124,'cross-linked|wall','#C6D3A8')+arw(223,oy,150,oy)+lab(186,oy+38,'SEDS–bPBPs','mid')
    +red(16,oy+64,'β-lactams ⊣ PBPs')+red(16,oy+80,'vancomycin ⊣ Lipid II D-Ala–D-Ala')+red(16,oy+96,'bacitracin ⊣ Und-PP recycling'));
  const p=para(16,oy+120,'Precursor synthesis starts in the cytoplasm, moves onto Und-P as Lipid I and Lipid II, is flipped outside by MurJ, and is polymerised by SEDS–bPBPs and aPBPs. Released Und-PP is recycled to Und-P by UppP/PAP2 phosphatases.',44,'note start f13',17,1.4);
  return {vb:slim(p.y+6),s:s+p.s};
}
function scV6(n){
  const items=[['Autolysins & LytA control','Amidases, endopeptidases and lytic transglycosylases cut PG for growth and division. In S. pneumoniae D39, the amidase LytA is sequestered on membrane LTA during exponential growth; upon penicillin stress or stationary phase, FtsH degrades TacL, shifting flux to WTA and unleashing LytA to lyse the wall.'],
   ['Gram-negative recycling','E. coli turns over ≈ 40–50% of its sidewall PG per generation. Lytic transglycosylases release 1,6-anhydro-muropeptides, imported through AmpG and processed by NagZ and AmpD for reuse in precursor synthesis.'],
   ['β-lactam sensing (AmpR–AmpC)','In Enterobacter, Citrobacter and Pseudomonas, β-lactam wall damage floods the cytosol with anhydro-muropeptides that displace UDP-MurNAc-pentapeptide on AmpR, inducing chromosomal AmpC β-lactamase.'],
   ['Host & spore signalling','Shed muropeptides activate cytosolic innate receptors: NOD1 recognises m-DAP-containing Gram-negative fragments and NOD2 recognises muramyl dipeptide (MDP). In B. subtilis, they bind the kinase PrkC to trigger spore germination.']];
  const c=cards(n,items,{y:20,num:1});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scV7(n){
  // a stretch of outer membrane: LPS in the outer leaflet (lipid A acyl chains in the bilayer, core, O-antigen of
  // varying length), phospholipids in the inner leaflet, Mg2+ bridging neighbouring LPS phosphates
  let s='';const x0=n?14:40, x1=n?214:330, top=34, mT=184, mB=264, LX=x1+26;
  const GN='#E7A99B', KDO='#E0C88A', HEP='#D9A441', OAG='#C9A9D6', TAIL='#8C6D46';
  s+=G('a-fade',0,`<rect x="${x0}" y="${mT}" width="${x1-x0}" height="${mB-mT}" fill="#EDE0B8"/>`+`<path d="M${x0} ${(mT+mB)/2} H${x1}" stroke="#C9B98F" stroke-width="1" stroke-dasharray="3 3"/>`
    +T(x0,mT-152,'outside','note start f12')+T(x0,mB+20,'periplasm','note start f12'));
  const step=n?40:52, xs=[];for(let x=x0+step/2;x<x1;x+=step)xs.push(x);
  const oLen=[4,6,0,5,3,6,4];
  let lps='';
  xs.forEach((x,i)=>{
    // lipid A: two glucosamines with phosphates, six acyl chains down into the outer leaflet
    for(let k=0;k<6;k++){const tx=x-12+k*4.8;lps+=`<path d="M${FX(tx)} ${mT+8} V${mT+36}" stroke="${TAIL}" stroke-width="1.6"/>`;}
    lps+=`<rect x="${x-13}" y="${mT-4}" width="12" height="11" rx="2" fill="${GN}" stroke="${INK}" stroke-width=".7"/><rect x="${x+1}" y="${mT-4}" width="12" height="11" rx="2" fill="${GN}" stroke="${INK}" stroke-width=".7"/>`
      +`<circle cx="${x-15}" cy="${mT+2}" r="2.6" fill="#8C6D46"/><circle cx="${x+15}" cy="${mT+2}" r="2.6" fill="#8C6D46"/>`;
    // core: Kdo then heptoses then hexoses
    const cy=[mT-12,mT-22,mT-32,mT-42,mT-52];
    lps+=`<path d="M${x} ${mT-4} V${mT-56}" stroke="${INK}" stroke-width=".8"/>`;
    cy.forEach((yy,j)=>lps+=`<circle cx="${x}" cy="${yy}" r="4.2" fill="${j<1?KDO:(j<3?HEP:'#F1E3B8')}" stroke="${INK}" stroke-width=".6"/>`);
    // O-antigen repeats (one molecule has none: rough LPS)
    const L=oLen[i%oLen.length];
    for(let r=0;r<L;r++){const yy=mT-64-r*14;lps+=`<path d="M${x} ${yy+4} V${yy+10}" stroke="${INK}" stroke-width=".8"/><rect x="${x-4}" y="${yy-5}" width="8" height="9" rx="1.5" fill="${OAG}" stroke="${INK}" stroke-width=".6"/>`;}
  });
  s+=G('a-fade',.3,lps);
  // Mg2+ between neighbouring lipid A phosphates
  let mg='';for(let i=0;i<xs.length-1;i++){const mx=(xs[i]+xs[i+1])/2;mg+=`<circle cx="${mx}" cy="${mT+2}" r="3.6" fill="#3E7FC1"/>`;}
  s+=G('a-pop',.8,mg);
  // inner leaflet: phospholipids
  let pl='';for(let x=x0+6;x<x1-2;x+=11){pl+=`<path d="M${x-1.5} ${mB-8} V${mB-36} M${x+1.5} ${mB-8} V${mB-36}" stroke="${TAIL}" stroke-width="1.2"/><circle cx="${x}" cy="${mB-5}" r="3.6" fill="#B89A5E"/>`;}
  s+=G('a-fade',.5,pl);
  // labels with brackets
  const br=(y1,y2,t,sub,d)=>G('a-fade',d,`<path d="M${x1+14} ${y1} h5 V${y2} h-5" stroke="#6A5B47" stroke-width="1" fill="none"/>`+T(LX,FX((y1+y2)/2+(sub&&!n?-2:4)),t,'lab start f13')+(sub&&!n?T(LX,FX((y1+y2)/2+14),sub,'note start f12'):''));
  s+=br(mT-140,mT-60,'O-antigen',n?'':'repeating sugars (Wzx/Wzy or ABC); sets serotype',1.0);
  s+=br(mT-56,mT-9,n?'core':'core oligosaccharide','Kdo (inner) and heptoses',1.2);
  s+=br(mT-6,(mT+mB)/2,'lipid A','glucosamine disaccharide, six acyl chains',1.4);
  s+=br((mT+mB)/2+2,mB,n?'phospholipid':'inner leaflet','phospholipid (maintained by Mla)',1.6);
  s+=G('a-fade',1.8,`<circle cx="${x0+6}" cy="${mB+38}" r="3.6" fill="#3E7FC1"/>`+T(x0+16,mB+42,'Mg²⁺ bridges between phosphates','note start f12')+(n?'':T(x0,mB+62,'one molecule here is rough LPS, lacking O-antigen','note start f12')));
  const yb=mB+(n?70:96);
  const b=n?bullets(24,yb,[['Endotoxin & evasion','Hexa-acylated lipid A activates TLR4–MD-2 at picomolar levels; Yersinia pestis (37 °C) remodels acyl chains to evade it.'],['Asymmetry (Lpt & Mla)','The Lpt bridge pushes LPS across the periplasm; Mla removes mislocalised phospholipids from the outer leaflet.'],['Polymyxins & mcr','Colistin binds lipid A phosphates; resistance adds positive charges via ArnT (L-Ara4N) or plasmid mcr-1 (pEtN).']],44,{d0:2,gap:20})
    :bullets(24,yb,[['Endotoxin & remodelling','Hexa-acylated, bis-phosphorylated lipid A activates TLR4–MD-2 at picomolar levels, driving septic shock. Pathogens such as Yersinia pestis (tetra-acylated at 37 °C) remodel lipid A to evade detection.'],['Asymmetry: Lpt and Mla','Tight Mg²⁺-bridged LPS excludes bile, detergents and hydrophobic drugs. The LptB₂FGCADE bridge pushes LPS to the outer leaflet, while the Mla system retrieves mislocalised phospholipids.'],['Polymyxins & mcr resistance','Colistin binds anionic lipid A phosphates and disrupts both membranes; resistance neutralises lipid A via ArnT (L-Ara4N) or EptA and plasmid-borne mcr-1 phosphoethanolamine transferases.']],80,{d0:2,gap:18});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scV8(n){
  // S. pneumoniae D39 focal plate: shared Und-P (C55-P) pool feeding PG, shared WTA/LTA, and CpsABCD-regulated CPS
  let s='';
  if(!n){
    const my=136, mh=28;
    s+=G('a-fade',0,membraneBand(16,624,my,mh,{sides:['cytoplasm','outside'],sideX:22}));
    const N={
      u:{x:320,y:66,w:184,t:'shared Und-P pool|(C₅₅-P lipid carrier)',f:PAL.gold},
      pg:{x:106,y:216,w:176,t:'Peptidoglycan|Lipid II → MurJ',f:PAL.green,sub:'FtsW–PBP2x / RodA–PBP2b'},
      ta:{x:320,y:216,w:178,t:'WTA & LTA (shared)|Und-PP-TA → TacF',f:PAL.teal,sub:'LCP → WTA | TacL → LTA'},
      cps:{x:534,y:216,w:174,t:'Capsule (CPS)|Wzx → CpsH (Wzy)',f:PAL.lilac,sub:'CpsABCD at divisome'}
    };
    const E=[
      ['u','pg','MraY, MurG',{side:-1,off:14}],
      ['u','ta','common TA|precursor',{side:1,off:12}],
      ['u','cps','CpsE–G',{side:1,off:14}]
    ];
    s+=G('a-fade',.2,flow(N,E));
    // red loss/sequestration note on CPS/WTA stall
    s+=G('a-fade',.8,Tc(320,278,'stalling late CPS (e.g. ΔcpsC/D) or WTA steps traps Und-P → PG starvation & lysis',RED,12,'note mid','600'));
    const b=bullets(24,308,[
      ['Und-P competition','In S. pneumoniae D39, peptidoglycan, teichoic acids and Wzx/Wzy capsule all draw from one finite Und-P (C₅₅-P) pool. Blocking late polymerisation or transfer sequesters Und-P in dead-end intermediates, starving Lipid II synthesis and killing the cell.'],
      ['Shared WTA and LTA precursor','Unlike B. subtilis or S. aureus, S. pneumoniae builds both WTA and LTA from the identical phosphorylcholine-decorated Und-PP precursor flipped by TacF. TacL transfers it to membrane Glc₂-DAG (LTA), whereas LCP enzymes (LytR, Cps2A, Psr) attach it to PG MurNAc (WTA), which WhyD trims during exponential growth.'],
      ['CpsABCD at the divisome','The conserved CpsABCD phosphoregulatory system (transmembrane co-polymerase CpsC, tyrosine autokinase CpsD, Mn²⁺ phosphatase CpsB, LCP-family CpsA) is recruited by the divisome to activate CpsH (Wzy) and tune capsule chain length without stalling Und-P recycling.']
    ],84,{d0:1.0,gap:18});
    return {vb:wide(b.y-4),s:s+b.s};
  }
  const my=110, mh=24;
  s+=G('a-fade',0,membraneBand(8,352,my,mh,{sides:['cytoplasm','outside'],sideX:12}));
  const N={
    u:{x:180,y:50,w:210,t:'shared Und-P pool (C₅₅-P)',f:PAL.gold},
    pg:{x:180,y:186,w:260,t:'Peptidoglycan|Lipid II → MurJ → SEDS–bPBPs',f:PAL.green},
    ta:{x:180,y:256,w:260,t:'WTA & LTA (shared)|TacF → LCP (WTA) / TacL (LTA)',f:PAL.teal},
    cps:{x:180,y:326,w:260,t:'Capsule (CPS)|Wzx → CpsH (Wzy) + CpsABCD',f:PAL.lilac}
  };
  const E=[['u','pg','MraY/MurG',{side:1,off:12}],['pg','ta','competing',{side:1,dash:'3 3',none:1}],['ta','cps','Und-P flux',{side:1,dash:'3 3',none:1}]];
  s+=G('a-fade',.2,flow(N,E));
  s+=G('a-fade',.8,Tc(180,372,'ΔcpsC/D or stalled TA traps Und-P → lysis',RED,12,'note mid','600'));
  const b=bullets(20,400,[
    ['Und-P competition','PG, WTA, LTA and CPS in S. pneumoniae D39 share one finite Und-P pool; dead-end intermediates starve PG synthesis.'],
    ['Shared WTA & LTA','One Und-PP precursor flipped by TacF feeds both LTA (via TacL) and WTA (via LCP ligases, trimmed by WhyD).'],
    ['CpsABCD regulation','Recruited to the divisome, the CpsBCD tyrosine kinase/phosphatase activates CpsH (Wzy) and governs capsule chain length.']
  ],44,{d0:1.0,gap:18});
  return {vb:slim(b.y-4),s:s+b.s};
}
function scV9(n){
  const items=[['D-alanylation (DltABCD)','Adds D-alanine esters to WTA and LTA in S. pneumoniae, S. aureus and B. subtilis, reducing negative surface charge to repel cationic antimicrobial peptides (CAMPs) and host defensins.'],
   ['Choline-binding proteins','S. pneumoniae is a choline auxotroph that decorates both WTA and LTA with phosphorylcholine (P-Cho), anchoring division and virulence factors including LytA, LytB, CbpA and PspA.'],
   ['Mycolic acids & arabinan','In Mycobacterium tuberculosis, C60–C90 α-alkyl β-hydroxy mycolic acids are esterified to arabinogalactan (linked to PG) or trehalose (TDM) and exported via MmpL3 to build the waxy mycomembrane.'],
   ['Antimycobacterial targets','Isoniazid (activated by KatG) and ethionamide inhibit InhA in FAS-II mycolic acid synthesis; ethambutol blocks EmbABC arabinosyltransferases; SQ109 targets the MmpL3 trehalose monomycolate flippase.']];
  const c=cards(n,items,{y:20,num:1});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scV10(n){
  const rows=[['Membrane lipids','ester-linked fatty acids, G3P','ether-linked isoprenoids, G1P (or GDGT monolayers)','ester-linked fatty acids, G3P'],['Wall','peptidoglycan (most)','S-layer; pseudomurein (β1→3) in some methanogens','none, or cellulose / chitin'],['RNA polymerase','one, 5 core subunits','one, 12+ subunits, eukaryote-like','three or more'],['Translation start','formyl-Met','Met','Met'],['Nucleus, organelles','no','no (Asgards encode ESPs)','yes'],['Histones','no (HU, H-NS)','many encode archaeal histones','yes'],['Introns in genes','rare','rare (tRNA, rRNA)','common']];
  const t=wtable(n,['Feature','Bacteria','Archaea','Eukarya'],rows,n?[[10,9],[78,13],[178,11],[268,10]]:[[24,16],[170,24],[340,26],[500,20]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+12,'The “lipid divide” between bacterial G3P esters and archaeal G1P ethers is one of the deepest splits in biology. Archaea pair a prokaryotic cell plan with eukaryote-like information processing — a mosaic that Asgard archaea (Heimdallarchaeia) bridge towards eukaryotes.',n?50:92,'note start f13',17,1);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
const S=[
 {p:1,title:'The envelope',draw:scV1,text:"Every microbe is wrapped in an envelope that resists turgor pressure, filters antibiotics, and interfaces with host immunity. Bacteria use three main designs and archaea a fourth, while inside the membrane a shared lipid carrier (Und-P) links wall, teichoic acid and capsule synthesis."},
 {p:1,title:'The Gram stain',draw:scV2,text:"Hans Christian Gram’s 1884 stain sorts most bacteria in minutes by envelope architecture. Crystal violet and iodine form a bulky complex inside the cell; ethanol dissolves the Gram-negative outer membrane and washes dye from thin walls, whereas thick Gram-positive walls dehydrate and trap it."},
 {p:1,title:'Five envelopes compared',chips:'env',draw:scV3,text:"Pick an envelope to compare its layers, representative species, and permeability rules. These architectural differences explain why vancomycin fails against Gram-negatives, why mycobacteria require multi-drug regimens, and why mycoplasmas ignore β-lactams."},
 {p:2,title:'Peptidoglycan',draw:scV4,text:"Peptidoglycan is a single covalent mesh of alternating GlcNAc and MurNAc cross-linked through stem peptides containing D-amino acids. SEDS–bPBP pairs (such as FtsW–PBP2x and RodA–PBP2b in S. pneumoniae D39) drive de novo 4→3 synthesis, while class A PBPs mature the wall and MurMN branches support β-lactam resistance."},
 {p:2,title:'Building the wall',draw:scV5,text:"Peptidoglycan synthesis begins in the cytoplasm, moves onto undecaprenyl phosphate as Lipid I and Lipid II, crosses the membrane through the alternating-access flippase MurJ, and ends outside with SEDS–bPBP and aPBP polymerisation. Each red label marks an antibiotic block, from fosfomycin on MurA to bacitracin on Und-PP recycling."},
 {p:2,title:'Turnover, recycling and autolysins',draw:scV6,text:"A growing wall must be cut as well as built. In S. pneumoniae D39, the autolysin LytA is held on membrane LTA until FtsH degrades TacL and shifts teichoic acids to WTA; meanwhile Gram-negatives recycle nearly half their sidewall per generation and reuse shed muropeptides as AmpR–AmpC β-lactam sensors."},
 {p:3,title:'Lipopolysaccharide and OM asymmetry',draw:scV7,text:"The outer leaflet of the Gram-negative outer membrane is packed with Mg²⁺-bridged lipopolysaccharide delivered by the Lpt bridge while Mla clears mislocalised phospholipids. Hexa-acylated lipid A triggers TLR4–MD-2 septic shock, and colistin resistance works by neutralising its negative phosphates."},
 {p:3,title:'Und-P competition and CpsABCD in S. pneumoniae',draw:scV8,text:"In Streptococcus pneumoniae D39, peptidoglycan, teichoic acids and Wzx/Wzy capsule all compete for one finite pool of undecaprenyl phosphate (Und-P). A single Und-PP precursor flipped by TacF feeds both LTA (via TacL) and WTA (via LCP ligases), while the divisome-localised CpsABCD tyrosine kinase system activates CpsH to keep capsule polymerisation moving without trapping Und-P."},
 {p:3,title:'Surface modifications and mycolic acids',draw:scV9,text:"Gram-positive bacteria tune surface charge by D-alanylation (DltABCD) and, in pneumococci, anchor virulence factors via phosphorylcholine on WTA and LTA. Mycobacteria instead build a waxy C60–C90 mycomembrane linked to arabinogalactan, targeted by isoniazid, ethambutol and MmpL3 inhibitors."},
 {p:4,title:'Archaea and the three domains',draw:scV10,text:"Archaeal membranes use isoprenoid chains ether-linked to glycerol-1-phosphate, and most archaea replace peptidoglycan with a glycoprotein S-layer. Paired with eukaryote-like transcription and translation — and eukaryotic signature proteins in Asgard archaea — these traits define the archaeal domain."}];
const CHIPS={env:{list:ENV.map(e=>e.k),get:()=>envSel,set:k=>envSel=k}};
