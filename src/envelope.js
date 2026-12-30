/*META
{"title":"Cell Envelopes","eyebrow":"Cell structure · an animated primer","h1":"Cell envelopes, peptidoglycan synthases and Und-P competition","parts":["Three envelopes","Peptidoglycan","Surface polymers","Archaea and the domains"],"foot":"Research-grade primer (Pass 2: primary literature and current debates). Layer thicknesses and compositions are typical; S. pneumoniae D39 serves as the Gram-positive focal model alongside E. coli and B. subtilis.","description":"Gram-positive, Gram-negative and acid-fast envelopes; peptidoglycan chemistry, MurJ/Lipid II and SEDS–bPBP synthases; S. pneumoniae D39 envelope in section, Und-P competition, CpsABCD, WTA and LTA; LPS asymmetry and mycolic acids; archaeal membranes and S-layers."}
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
 {k:'Gram-positive',L:[['caps',14],['ta',6],['pgT',44],['im',16],['cyto',18]],rows:[['Examples','Streptococcus pneumoniae D39, Bacillus subtilis, Staphylococcus aureus'],['Wall','thick peptidoglycan (textbook ≈ 20–80 nm; ≈ 16 nm measured in S. pneumoniae R800) threaded with wall teichoic acid (WTA)'],['Outer layer','no outer membrane; lipoteichoic acid (LTA) fills a narrow periplasmic space; many strains add a capsule (CPS)'],['Gram stain','purple: ethanol dehydrates the thick wall and traps the crystal-violet–iodine complex']],note:'With no outer membrane, lysozyme and β-lactams reach the wall directly, while thick PG resists 15–20 atm turgor.'},
 {k:'Acid-fast',L:[['caps',10],['myc',18],['ag',14],['pg',10],['im',16],['cyto',18]],rows:[['Examples','Mycobacterium tuberculosis, M. smegmatis; Corynebacterium has a simpler mycomembrane'],['Wall','peptidoglycan covalently linked to arabinogalactan (AG), esterified to long mycolic acids'],['Outer layer','waxy mycomembrane of C60–C90 mycolic acids plus free glycolipids (trehalose dimycolate, PDIM)'],['Stain','retains carbol fuchsin after acid-alcohol wash: acid-fast (Ziehl–Neelsen)']],note:'The low-permeability mycomembrane drives slow growth and intrinsic drug resistance; tuberculosis therapy targets InhA (isoniazid) and EmbABC (ethambutol).'},
 {k:'Archaeon',L:[['sl',18],['peri',10],['arch',16],['cyto',18]],rows:[['Examples','Haloferax, Sulfolobus, Methanococcus, Promethearchaeum'],['Wall','typically a paracrystalline glycoprotein S-layer; some methanogens build lysozyme-resistant pseudomurein (β1→3)'],['Membrane','isoprenoid chains ether-linked to glycerol-1-phosphate (G1P); hyperthermophiles form membrane-spanning GDGT tetraether monolayers'],['Gram stain','variable and phylogenetically uninformative']],note:'Archaeal lipids have opposite glycerol stereochemistry to bacterial G3P esters; ether bonds and isoprenoids resist heat, acid and hydrolysis.'},
 {k:'No wall',L:[['im',16],['cyto',18]],rows:[['Examples','Mycoplasma pneumoniae, Ureaplasma'],['Wall','none: genome-reduced relatives of Gram-positive Bacillota that lost the peptidoglycan pathway'],['Membrane','stabilised by host-derived sterols (cholesterol)'],['Consequences','pleomorphic, osmotically fragile, intrinsically resistant to all β-lactams and glycopeptides']],note:'Mycoplasmas live in osmotically sheltered host niches; macrolides or tetracyclines are used instead of wall-active drugs.'}];
let envSel=0;
function scV1(n){return introPlate(n,{q:'What surrounds a microbial cell, and how do competing envelope pathways stay balanced?',
  belief:'The cell envelope withstands turgor pressure, filters antibiotics, presents antigens to host immunity, and channels a shared lipid carrier (Und-P) across peptidoglycan, teichoic acids and capsule. Its architectures underlie the Gram stain and modern antimicrobial design.',
  items:['Three envelopes and the Gram stain','Peptidoglycan, MurJ and SEDS vs aPBPs','Lysozyme evasion: PgdA and OatA / Adr','LPS, D39 section, WTA vs LTA and PCho','Und-P competition and the capsule machine','Archaeal ether lipids and three domains'],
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
  e.rows.forEach(r=>{const V=wrap(r[1],35);s+=T(x,y,r[0],'lab start f13')+V.map((l,j)=>T(x,y+17+j*16,l,'note start f12')).join('');y+=17+V.length*16+8;});
  const P=wrap(e.note,38);s+=P.map((l,j)=>T(x,y+8+j*16,l,'lab start f12')).join('');return {s,y:y+8+P.length*16};}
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
    ['Cross-bridges & 3→3 links','S. pneumoniae MurM/MurN add L-Ala/L-Ser–L-Ala branches to Lipid II (their role in β-lactam resistance is on the next plates); S. aureus FemXAB adds Gly₅. Mycobacteria and stationary-phase E. coli form 3→3 links via L,D-transpeptidases (blocked by carbapenems).']];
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
    const p=para(24,my+mh+108,'Precursor synthesis begins in the cytoplasm, moves onto undecaprenyl phosphate (Und-P) as Lipid I and Lipid II (branched by MurMN in S. pneumoniae), is flipped outside by MurJ (YtgP in S. pneumoniae; Sham et al., 2014), and polymerised by SEDS–bPBP and aPBP synthases. Released Und-PP is dephosphorylated back to Und-P by UppP/PAP2 phosphatases.',84,'note start f13',17,1.4);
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
  const items=[['Autolysins & LytA control','Amidases, endopeptidases and lytic transglycosylases cut PG for growth and division. In S. pneumoniae D39, the amidase LytA is sequestered on membrane LTA during exponential growth; upon penicillin stress or stationary phase, FtsH-dependent loss of TacL shifts synthesis to WTA and LytA attacks the wall (Flores-Kim et al., 2019).'],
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
/* ---- names in italics: SVG text outside the already-italic .note class, chips and the caption ---- */
const NAMES=/(Escherichia coli|E\.\scoli|Pseudomonas aeruginosa|Neisseria|Streptococcus pneumoniae|S\.\spneumoniae|Bacillus subtilis|B\.\ssubtilis|Bacillus anthracis|B\.\santhracis|Listeria monocytogenes|L\.\smonocytogenes|Staphylococcus aureus|S\.\saureus|Mycobacterium tuberculosis|M\.\ssmegmatis|Corynebacterium|Haloferax|Sulfolobus|Methanococcus|Promethearchaeum|Mycoplasma pneumoniae|Yersinia pestis|Bdellovibrio|mcr-1|pbp2x|pbp2b|pbp1a|murM|pgdA|oatA|adr|dltABCD|(?<=Δ)cps[A-Z](?:\/[A-Z])?)/g;
const _wrap=wrap;wrap=(t,m)=>_wrap(String(t).replace(/\b([A-Z]\.) (?=[a-z]{4})/g,'$1\u00a0'),m);  // keep “S. pneumoniae” on one line
if(typeof render==='function'){const _render=render;render=function(){_render();
  stage.querySelectorAll('text:not(.note)').forEach(t=>{if(!t.children.length&&t.textContent.search(NAMES)>=0)t.innerHTML=t.innerHTML.replace(NAMES,'<tspan font-style="italic">$1</tspan>');});
  [$('narr'),...chips.children].forEach(e=>{e.innerHTML=e.innerHTML.replace(NAMES,'<em>$1</em>');});};}

function scVseds(n){
  const panel=(x0,w,y0,seds)=>{
    const cx=x0+w/2, yPG=y0+36, yM=y0+104, mh=22;
    let g=T(cx,y0+14,seds?'SEDS–bPBP: directional strands':'Class A PBP: autonomous repair','lab mid f13')
      +`<rect x="${x0+6}" y="${yPG}" width="${w-12}" height="18" fill="#C6D3A8"/>`
      +`<path d="M${x0+6} ${yPG+5} H${x0+w-6} M${x0+6} ${yPG+13} H${x0+w-6}" stroke="#7E8F5A" stroke-width="1.2" stroke-dasharray="10 3"/>`
      +membraneBand(x0,x0+w,yM,mh)+T(x0+4,yM-8,'outside','note start f11')+T(x0+4,yM+mh+14,'cytoplasm','note start f11');
    if(seds){
      g+=box(cx-58,yM-6,62,mh+12,PAL.teal,6)+Tc(cx-27,yM+mh/2+4,'SEDS',INK,11,'mono mid','600')
        +box(cx+8,yM-46,66,42,PAL.blue,6)+Tc(cx+41,yM-28,'bPBP',INK,11,'mono mid','600')+Tc(cx+41,yM-13,'TP',INK,10,'mono mid')
        +`<rect x="${cx+35}" y="${yM-4}" width="12" height="${mh+8}" rx="3" fill="${PAL.blue}" stroke="${INK}"/>`
        +T(cx-27,yM-16,'GT','mono mid f10 halo')
        +T(cx,yM+mh+34,'RodA–PBP2b / FtsW–PBP2x','mono mid f11')
        +Tc(cx,yM+mh+50,'β-lactams ⊣ bPBP TP',RED,11,'note mid');
    }else{
      g+=box(cx-54,yM-24,62,24,PAL.lilac,5)+Tc(cx-23,yM-8,'GT51',INK,10,'mono mid','600')
        +box(cx-54,yM-50,62,24,PAL.blue,5)+Tc(cx-23,yM-34,'TP',INK,10,'mono mid','600')
        +`<rect x="${cx-29}" y="${yM}" width="12" height="${mh+8}" rx="3" fill="${PAL.lilac}" stroke="${INK}"/>`
        +box(cx+18,yM-6,62,mh+12,PAL.gold,6)+Tc(cx+49,yM+mh/2+4,'MacP',INK,11,'mono mid','600')
        +T(cx+49,yM-16,'or LpoA/B','note mid f10')
        +T(cx,yM+mh+34,'PBP1a / PBP1b (bifunctional)','mono mid f11')
        +Tc(cx,yM+mh+50,'moenomycin ⊣ GT51; β-lactams ⊣ TP',RED,11,'note mid');
    }
    return g;
  };
  let s=n?G('a-fade',0,panel(16,328,10,true))+G('a-fade',.5,panel(16,328,196,false))
    :G('a-fade',0,panel(18,290,12,true))+G('a-fade',.5,panel(332,290,12,false));
  const by=n?394:208;
  const b=bullets(n?24:30,by,[
    ['SEDS–bPBP pairs build strands','Multi-pass SEDS glycosyltransferases (Meeske et al., 2016; Taguchi et al., 2019) polymerise Lipid II while their cognate Class B PBP cross-links stem peptides: RodA–PBP2b in the elongasome and FtsW–PBP2x (activated by DivIB–DivIC–FtsL) in the divisome.'],
    ['Class A PBPs fortify and repair','Class A PBPs (PBP1a, PBP1b, PBP2a) unite a GT51 polymerase (inhibited by moenomycin) and a transpeptidase in one chain. Operating outside the SEDS tracks, they fill gaps, repair damage and mature nascent peptidoglycan.'],
    ['Activators: MacP and LpoA/B','Class A PBPs stay idle until licensed by envelope partners: outer-membrane lipoproteins LpoA and LpoB reach across wall pores in E. coli, whereas S. pneumoniae PBP1a requires the StkP-phosphorylated membrane cofactor MacP (Fenton et al., 2018).']],n?42:86,{d0:.9,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scVlyso(n){
  const W=n?360:640, cx=W/2, xg=cx-(n?80:120), xm=cx+(n?80:120), y=126;
  let s=G('a-fade',0,
    blob(cx,42,n?62:74,18,PAL.sand)+Tc(cx,46,'host lysozyme',INK,11,'mono mid','600')
    +inh(cx,84,cx,63,{w:1.8})+Tc(cx,98,'steric + charge block',RED,11,'note mid halo')
    +ln(xg+50,y,xm-50,y,INK,2.2)+T(cx,y+16,'β1→4','mono mid f11')
    +box(xg-50,y-18,100,36,PAL.blue,6)+Tc(xg,y+5,'GlcNAc → GlcN',INK,10,'mono mid','600')
    +ln(xg,y+18,xg,y+44,INK,1.4)+Tc(xg,y+58,'C2: −NH₃⁺',BLUE,11,'mono mid','600')
    +box(xg-48,y+68,96,26,PAL.teal,5)+Tc(xg,y+85,'PgdA (Zn²⁺)',INK,10,'mono mid','600')
    +T(xg,y+108,'removes C2 acetyl','note mid f11')
    +box(xm-50,y-18,100,36,PAL.lilac,6)+Tc(xm,y+5,'MurNAc',INK,11,'mono mid','600')
    +ln(xm,y-18,xm,y-42,INK,1.4)+Tc(xm,y-48,'C6: −O-Acetyl',BLUE,11,'mono mid','600')
    +ln(xm,y+18,xm,y+42,INK,1.4)+T(xm,y+56,'C3: stem peptide','note mid f11')
    +box(xm-(n?68:90),y+68,n?136:180,26,PAL.gold,5)+Tc(xm,y+85,n?'Adr + SPD_1836':'OatA / Adr + SPD_1836',INK,10,'mono mid','600')
    +T(xm,y+108,'acetylates MurNAc C6-OH','note mid f11'));
  const b=bullets(n?24:30,264,[
    ['Why raw PG is lysozyme-sensitive','Mucosal secretions and neutrophil granules bathe invading bacteria in lysozyme, a muramidase that cleaves the MurNAc β1→4 GlcNAc backbone to trigger osmotic lysis and release NOD2-stimulatory muramyl dipeptides.'],
    ['GlcNAc N-deacetylation by PgdA','The Zn²⁺-dependent metalloenzyme PgdA strips the C2 acetyl group from GlcNAc in S. pneumoniae (Vollmer and Tomasz, 2000), Listeria monocytogenes and Bacillus anthracis, introducing a positive charge and breaking hydrogen-bond recognition in lysozyme’s active cleft.'],
    ['O-acetylation: Adr and SPD_1836','Membrane O-acetyltransferases — OatA in S. aureus and Adr in S. pneumoniae (Crisóstomo et al., 2006), assisted by the auxiliary MORN-repeat clamp partner SPD_1836 — add a bulky ester at MurNAc C6-OH that sterically blocks lysozyme binding. Losing both PgdA and Adr renders pneumococci hypersensitive to host clearance.']],n?42:86,{d0:.7,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scVta(n){
  const panel=(x0,w,y0,spn)=>{
    const cx=x0+w/2, yPG=y0+52, hPG=36, yM=y0+112, mh=20, xW=x0+w*.3, xL=x0+w*.7;
    let g=T(cx,y0+14,spn?'S. pneumoniae D39: identical repeat':'B. subtilis / S. aureus: two polymers','lab mid f12')
      +`<rect x="${x0+4}" y="${yPG}" width="${w-8}" height="${hPG}" fill="#C6D3A8"/>`
      +`<path d="M${x0+4} ${yPG+10} H${x0+w-4} M${x0+4} ${yPG+24} H${x0+w-4}" stroke="#7E8F5A" stroke-width="1" stroke-dasharray="9 3"/>`
      +membraneBand(x0,x0+w,yM,mh)+T(x0+4,yPG-6,'outside','note start f10')+T(x0+4,yM+mh+13,'cytoplasm','note start f10');
    g+=`<path d="M${FX(xW)} ${yPG+16} V${y0+24}" stroke="#8C6D46" stroke-width="2.2"/>`
      +`<circle cx="${FX(xW)}" cy="${yPG+16}" r="4" fill="${PAL.lilac}" stroke="${INK}" stroke-width=".8"/>`
      +T(FX(xW),yPG+hPG+14,'LCP → C6','mono mid f10 halo');
    g+=`<path d="M${FX(xL)} ${yM+2} V${yPG+20}" stroke="#2E7D78" stroke-width="2.2"/>`
      +`<rect x="${FX(xL-6)}" y="${yM}" width="12" height="10" rx="2" fill="${PAL.gold}" stroke="${INK}" stroke-width=".8"/>`
      +T(FX(xL),yM+mh+13,spn?'Glc-DAG':'Glc₂-DAG','mono mid f10');
    if(spn){
      [y0+28,y0+42,yPG+28,yPG+42].forEach((yy,k)=>{const xx=k<2?xW:xL;g+=`<circle cx="${FX(xx+6)}" cy="${yy}" r="3.5" fill="${PAL.gold}" stroke="${INK}" stroke-width=".6"/>`;});
      g+=T(cx,y0+34,'P-Cho → LytA, CbpA, PspA','note mid f10 halo')
        +Tc(cx,yM+mh+30,'TacL (LTA) vs LytR (WTA); Dlt ⊣ CAMPs',RED,10,'note mid');
    }else{
      g+=T(FX(xW),y0+34,'WTA: GroP/RboP','note mid f10 halo')
        +T(FX(xL),yPG+14,'LTA (LtaS)','note mid f10 halo')
        +Tc(cx,yM+mh+30,'DltABCD (+D-Ala) ⊣ cationic AMPs',RED,10,'note mid');
    }
    return g;
  };
  let s=n?G('a-fade',0,panel(16,328,10,false))+G('a-fade',.5,panel(16,328,186,true))
    :G('a-fade',0,panel(18,290,12,false))+G('a-fade',.5,panel(332,290,12,true));
  const by=n?368:198;
  const b=bullets(n?24:30,by,[
    ['Wall WTA versus membrane LTA','In B. subtilis and S. aureus, WTA (poly-glycerol-P or poly-ribitol-P) is built on Und-PP, exported by TagGH, and transferred by LCP phosphotransferases (Cps2A/TagT, LytR/TagU, Psr/TagV) onto MurNAc C6-OH. LTA is polymerised separately outside by LtaS onto a membrane Glc₂-DAG glycolipid.'],
    ['One P-Cho repeat in pneumococci','Uniquely, pneumococci assemble a single complex repeat unit decorated with phosphorylcholine (P-Cho, added by LicD1/LicD2), flip it via TacF, and split it between TacL (onto Glc-DAG as LTA) and LytR (onto peptidoglycan as WTA) to dock choline-binding proteins LytA, LytB, CbpA and PspA.'],
    ['DltABCD D-alanylation vs CAMPs','Across Gram-positives, the DltABCD relay esterifies teichoic polyols with positively charged D-alanine, tempering anionic phosphate charge to repel cationic antimicrobial peptides (CAMPs) and tune autolysin activity.']],n?42:86,{d0:.9,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scVpbp(n){
  // ovoid cell with the two synthesis zones at midcell
  const cx=n?180:150, cy=78, rx=n?104:100, ry=44;let s='';
  s+=G('a-fade',0,`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#E4E8D4" stroke="#7E8F5A" stroke-width="7"/><ellipse cx="${cx}" cy="${cy}" rx="${rx-6}" ry="${ry-6}" fill="none" stroke="#B89A5E" stroke-width="2"/>`);
  s+=G('a-pop',.4,`<path d="M${cx-15} ${cy-44} H${cx+15} M${cx-15} ${cy+44} H${cx+15}" stroke="#D9A441" stroke-width="8"/>`
    +`<path d="M${cx} ${cy-40} V${cy-14} M${cx} ${cy+40} V${cy+14}" stroke="${BLUE}" stroke-width="7" stroke-linecap="round"/>`);
  if(n){s+=T(cx,144,'gold: peripheral, FtsZ-guided elongation','note mid f12')+Tc(cx,161,'blue: septal synthesis, closing inwards',BLUE,12,'note mid');}
  else s+=ln(cx+18,34,292,40,'#9A8E78',.8)+T(298,44,'peripheral synthesis: RodA–PBP2b','lab start f13')+T(298,60,'lengthens the ovoid cell beside midcell','note start f12')
    +ln(cx+6,cy-18,292,84,'#9A8E78',.8)+Tc(298,88,'septal synthesis: FtsW–PBP2x',BLUE,13,'lab start')+T(298,104,'closes the division septum inwards','note start f12');
  const rows=[['FtsW–PBP2x','septal polymerase plus cross-linking transpeptidase','FtsW–PBP3 (FtsI)'],
    ['RodA–PBP2b','peripheral polymerase plus transpeptidase','RodA–PBP2'],
    ['PBP1a, PBP1b, PBP2a','class A: both activities; work apart from the SEDS pairs and mature new wall','PBP1a, PBP1b, PBP1c'],
    ['PBP3 (DacA)','only D,D-carboxypeptidase: trims D-Ala⁵, limiting cross-links','PBP5 and others'],
    ['MurM, MurN','add a dipeptide branch to Lipid II','none']];
  const t=wtable(n,n?['Enzyme','Pneumococcal job','E. coli']:['Enzyme','Job in the pneumococcus','E. coli counterpart'],rows,n?[[14,12],[108,24],[256,14]]:[[24,20],[180,42],[450,24]],{y0:n?192:150,d0:.6});
  const b=bullets(n?24:30,t.y+12,[['Order of work','The CHAP amidase CbpD digests freshly made wall. Class A PBPs convert it to a CbpD-resistant form, so they finish what the SEDS pairs begin (Straume et al., 2020).'],
    ['Resistance is a mosaic','Recombination with other streptococci remodels the β-lactam-binding PBPs. High amoxicillin resistance was rebuilt by transferring pbp2x, pbp2b, pbp1a and murM alleles (Gibson et al., 2022).'],
    ['What does MurM contribute?','Deleting murM lowers resistance, yet neither swapping murM versions nor increasing branching raised it (Gjennestad et al., 2025). Branches look permissive, not the main driver.']],n?44:88,{d0:1.2,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+t.s+b.s};
}
function scVd39(n){
  // section through the D39 envelope; wall and periplasm drawn to one scale (5 units per nm)
  const x=n?12:36, w=n?176:290, X=x+w, y0=40, cap=50, W=80, P=54, M=28, yw=y0+cap, yp=yw+W, ym=yp+P, yc=ym+M;let s='';
  const zig=(px,a,b,c)=>{let d=`M${px} ${a}`;const k=Math.round((b-a)/7);for(let i=1;i<=k;i++)d+=` L${px+(i%2?3:-3)} ${FX(a+(b-a)*i/k)}`;return `<path d="${d}" fill="none" stroke="${c}" stroke-width="1.8"/>`;};
  const cho=(px,py)=>`<circle cx="${px}" cy="${py}" r="3.4" fill="#D9A441" stroke="${INK}" stroke-width=".5"/>`;
  s+=G('a-fade',0,`<rect x="${x}" y="${yw}" width="${w}" height="${W}" fill="#C6D3A8"/>`+[...Array(10)].map((_,i)=>`<path d="M${x} ${yw+6+i*7.6} H${X}" stroke="#7E8F5A" stroke-width="1" stroke-dasharray="12 4" stroke-dashoffset="${i%2*8}"/>`).join('')
    +`<rect x="${x}" y="${yp}" width="${w}" height="${P}" fill="#F1ECDF"/>`+membraneBand(x,X,ym,M)+`<rect x="${x}" y="${yc}" width="${w}" height="26" fill="#E4E8D4"/>`);
  const st=n?44:48;let cps='',wta='',lta='';
  for(let px=x+14;px<X-8;px+=st){cps+=`<path d="M${px} ${yw+10} C ${px-12} ${yw-12}, ${px+16} ${yw-22}, ${px+2} ${y0+4}" fill="none" stroke="#7D4A98" stroke-width="2.4"/>`;
    wta+=zig(px+16,yw-10,yw+58,'#8C6D46')+cho(px+21,yw-6)+cho(px+21,yw+16)+cho(px+21,yw+38);
    if(px+42<X)lta+=zig(px+30,yp+4,ym+4,'#5E7F86')+cho(px+35,yp+12)+cho(px+35,yp+32);}
  s+=G('a-fade',.3,wta+lta)+G('a-fade',.6,cps);
  const lx=X+12, lab=(y,t,sub,d)=>G('a-fade',d,ln(X+2,y,lx-2,y,'#9A8E78',.8)+T(lx+2,y+4,t,'lab start f13')+lines(sub).map((l,i)=>T(lx+2,y+19+i*14,l,'note start f12')).join(''));
  s+=T(x,y0-12,'outside','note start f12')+T(x+4,yc+18,'cytoplasm','note start f12');
  s+=lab(y0+12,'capsule (CPS)',n?'thickness not to scale':'purple; joined to peptidoglycan; not drawn to scale',.8)
    +lab(yw+20,n?'wall, 15.9 ± 2.5 nm':'peptidoglycan wall, 15.9 ± 2.5 nm',n?'WTA (brown)|threads through':'WTA (brown) threads through it',1)
    +lab(yp+16,n?'periplasm, 10.8 nm':'periplasmic space, 10.8 ± 1.4 nm',n?'LTA (blue-green)':'LTA (blue-green) rooted in the membrane',1.2)
    +lab(ym+12,n?'membrane':'cytoplasmic membrane',n?'LTA anchor: Glc-DAG':'LTA anchor: glucosyl-diacylglycerol',1.4);
  s+=G('a-fade',1.5,cho(x+6,yc+42)+T(x+16,yc+46,n?'phosphorylcholine: docks LytA, LytB, CbpA, PspA':'phosphorylcholine (P-Cho): docking site for LytA, LytB, CbpA and PspA','note start f12'));
  const b=bullets(n?24:30,yc+78,[['Where the numbers come from','Cryo-electron microscopy of vitreous sections of the unencapsulated strain R800, not D39 itself. The periplasm thins by 34% without TacL and by 29% without LytR (Nguyen et al., 2025).'],
    ['One chain, two anchors','WTA and LTA share a repeat with P-Cho, made on Und-P and flipped by TacF. TacL moves the chain to Glc-DAG (LTA); LytR moves most of it to the wall, probably at MurNAc C6 (WTA).'],
    ['Which form dominates?','Gels suggest that LTA dominates in growing cells and holds LytA at the membrane (Flores-Kim et al., 2019). Metabolic labelling instead puts ≈ 80% of labelled chains on the wall (Nguyen et al., 2025). Unresolved.'],
    ['How is capsule attached?','Serotype 2 CPS was assigned a direct Glc–GlcNAc C6 glycosidic bond (Larson and Yother, 2017). Release by hydrofluoric acid argues for a phosphate-containing link, and the ligase is unidentified (Zik et al., 2026).']],n?44:88,{d0:1.6,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
/* Und-P competition: lane 0 PG, 1 teichoic acid, 2 capsule; step 1 load, 2 flip, 3 polymerise or transfer */
const UNDP=[
 {k:'Wild type',h:'Wild type: every carrier comes back',sub:'viable',free:12,rows:[['Flow','each pathway loads Und-P, flips the lipid-linked unit, then releases the carrier outside'],['Return','released Und-PP is dephosphorylated by UppP or the PAP2 enzyme Spr0434; DUF368 proteins such as Spr0889 help return Und-P'],['Drug link','bacitracin binds Und-PP; losing UppP lowers the bacitracin MIC 40–200-fold']],note:'The pool is finite, so a pathway that loads carriers must also unload them.'},
 {k:'ΔcpsE',h:'ΔcpsE: capsule never starts',sub:'viable, unencapsulated',lane:2,step:1,free:12,rows:[['Block','no Glc-1-phosphate is placed on Und-P, so no carrier enters the capsule lane'],['Why it lives','peptidoglycan and teichoic acid keep the whole pool'],['Evidence','suppressors of lethal late capsule mutations repeatedly hit cps2E (Xayarath and Yother, 2007)']],note:'Blocking the first step is safe. Blocking a late step, after the carrier is loaded, is not.'},
 {k:'ΔcpsJ',h:'ΔcpsJ: flippase lost',sub:'lethal when capsule is made',lane:2,step:2,free:3,bad:1,rows:[['Block','finished repeat units on Und-PP cannot cross the membrane'],['Trapped','carriers accumulate on the cytoplasmic side'],['Evidence','inducing CpsE kills the mutant (Zik et al., 2026)']],note:'Lipid II synthesis is starved of Und-P although every wall enzyme is intact.'},
 {k:'ΔcpsH',h:'ΔcpsH: polymerase lost',sub:'lethal when capsule is made',lane:2,step:3,free:3,bad:1,rows:[['Block','repeat units reach the outside but are not polymerised'],['Trapped','single units stay on Und-PP on the outer side'],['Evidence','lethal unless capsule synthesis is shut off by a suppressor']],note:'The outside-facing trap starves the wall just as the inside-facing one does.'},
 {k:'ΔcpsC/D',h:'ΔcpsC or ΔcpsD: polymerase underperforms',sub:'lethal when capsule is made',lane:2,step:3,free:5,bad:1,partial:1,rows:[['Block','CpsH still works, but only short, low-molecular-weight chains accumulate'],['Trapped','many short chains hold more Und-P than a few long ones'],['Evidence','killing needs more CpsE induction than in ΔcpsJ or ΔcpsH (Zik et al., 2026)']],note:'A graded trap: how much capsule is started sets how quickly the pool runs out.'},
 {k:'ΔcpsA',h:'ΔcpsA: the ligase puzzle',sub:'viable',free:12,rows:[['Expectation','CpsA is an LCP-family protein, once a favourite for the capsule ligase'],['Result','the mutant lives and attaches a normal amount of capsule'],['Side effect','capsule then competes with WTA for the remaining LCP ligases, a problem in cells lacking walK (Zik et al., 2026)']],note:'Competition continues after the lipid step: polymers also share attachment enzymes.'},
 {k:'YtgP depleted',h:'YtgP depletion: Lipid II flipping fails',sub:'lethal',lane:0,step:2,free:4,bad:1,rows:[['Block','YtgP is the pneumococcal MurJ; without it Lipid II stays inside'],['Trapped','the wall loses both its precursor and the carrier'],['Rescue','variants of the capsule flippase can replace YtgP (Chua et al., 2025)']],note:'Flippases are normally specific, but a few substitutions can relax that specificity.'}];
let undSel=0;
function undArt(cx,cy,n){
  const u=UNDP[undSel], y=cy-150, dx=n?114:180, w=n?106:138, C=[cx-dx,cx,cx+dx], x0=cx-(n?168:290), x1=cx+(n?168:290);let s='';
  const bx=(x,yy,h,t,f,red)=>`<rect x="${x-w/2}" y="${yy}" width="${w}" height="${h}" rx="5" fill="${f}" stroke="${red?RED:INK}" stroke-width="${red?2.4:1.1}"/>`+Tc(x,yy+h/2+4,t,'#2A2118',11,'mono mid','600');
  s+=`<rect x="${x0}" y="${y}" width="${x1-x0}" height="42" rx="6" fill="#F3E3B0" stroke="${INK}" stroke-width="1.2"/>`+T(x0+8,y+16,'shared Und-P pool','lab start f13');
  for(let i=0;i<12;i++)s+=`<circle cx="${x0+14+i*(n?16:20)}" cy="${y+30}" r="5" fill="${i<u.free?'#D9A441':'none'}" stroke="${INK}" stroke-width=".9"${i<u.free?'':' stroke-dasharray="2 2"'}/>`;
  s+=T(x1-8,y+34,u.bad?(n?'dashed: reduced':'filled: free carrier; dashed arrow: reduced flow (schematic)'):(n?'schematic':'filled: free carrier (schematic, not counts)'),'note end f12');
  const L=[['Lipid II','Lipid II','cross-linked wall',PAL.green,n?'MurG':'MraY, MurG','YtgP',n?'SEDS':'SEDS–PBPs'],['PP–TA','PP–TA','WTA and LTA',PAL.teal,n?'TA set':'TA enzymes','TacF',n?'LCP':'LytR, TacL'],['PP–repeat','PP–CPS','capsule',PAL.lilac,'CpsE …','CpsJ',n?'CpsH':'CpsH + CpsC/D']];
  s+=membraneBand(x0,x1,y+128,24)+T(x0,y+122,n?'cytoplasm':'cytoplasm','note start f12')+T(x0,y+167,'outside','note start f12');
  const Y=[[y+44,y+76],[y+104,y+176],[y+204,y+242]];
  C.forEach((x,l)=>{const l0=L[l], hit=u.lane===l, off=j=>hit&&!u.partial&&j>=u.step, ax=x+(n?-2:0);
    const op=(j,g)=>`<g opacity="${off(j)?.32:1}">${g}</g>`;
    s+=op(1,bx(x,y+78,26,l0[0],l0[3],hit&&u.bad&&u.step===2))+op(2,bx(x,y+178,26,l0[1],l0[3],hit&&u.bad&&u.step===3))+op(3,bx(x,y+244,26,n&&l===0?'wall':n&&l===1?'WTA, LTA':l0[2],l0[3]));
    Y.forEach(([a,b],j)=>{const bl=hit&&u.step===j+1, my=j===1?y+140:(a+b)/2;
      if(bl&&!u.partial)s+=`<path d="M${ax} ${a} V${my}" stroke="#6A5B47" stroke-width="1.6"/>`+`<path d="M${ax-9} ${my} H${ax+9}" stroke="${RED}" stroke-width="3.2"/>`;
      else s+=arw(ax,a,ax,b,{dash:bl||(u.bad&&!hit&&j===0)?'4 3':''});
      s+=bl?Tc(ax+(bl?13:7),my+4,l0[4+j],RED,11,'note start halo','600'):T(ax+7,my+4,l0[4+j],'note start f11 halo');});});
  return s;
}
function scVund(n){const u=UNDP[undSel];
  const ex=explorer(n,{h:u.h,sub:u.sub,rows:u.rows,note:u.note,art:undArt,artH:288},{y:16});
  return ex;}
function scVcps(n){
  // serotype 2 repeat unit in SNFG symbols, reducing end at the left on Und-PP
  const x0=n?44:90, d=n?66:104, y=n?98:96, r=n?12:14;let s='';
  const glc=x=>yy=>`<circle cx="${x}" cy="${yy}" r="${r}" fill="#3E7FC1" stroke="${INK}"/>`;
  const rha=x=>`<path d="M${x} ${y-r} L${x+r+1} ${y+r-2} H${x-r-1} Z" fill="#6FA35A" stroke="${INK}"/>`;
  const X=[1,2,3,4].map(i=>x0+i*d);
  const link=(a,b,l,t)=>ln(a,y,b,y,INK,1.4)+T((a+b)/2,y+(n?32:32),l,'mono mid f11');
  s+=G('a-fade',0,ln(x0,y,X[3],y,INK,1.4)+box(x0-(n?30:34),y-13,n?60:68,26,PAL.gold,5)+Tc(x0,y+4,'Und-PP','#2A2118',11,'mono mid','600'));
  s+=G('a-fade',.3,glc(X[0])(y)+rha(X[1])+rha(X[2])+rha(X[3])+ln(X[3],y-r,X[3],y-(n?46:46),INK,1.4)
    +glc(X[3])(y-46)+ln(X[3]-r,y-46,X[3]-d+r,y-46,INK,1.4)
    +`<path d="M${X[2]} ${y-46-r} L${X[2]+r} ${y-46} L${X[2]} ${y-46+r} L${X[2]-r} ${y-46} Z" fill="#fff" stroke="${INK}"/><path d="M${X[2]-r} ${y-46} H${X[2]+r} L${X[2]} ${y-46+r} Z" fill="#3E7FC1" stroke="${INK}" stroke-width=".6"/>`);
  s+=G('a-fade',.6,['CpsE','CpsT','CpsF','CpsF'].map((t,i)=>T(X[i],y+32,t,'mono mid f11')).join('')+['Glc','Rha','Rha','Rha'].map((t,i)=>T(X[i],y+48,t,'note mid f12')).join('')
    +T(X[3]+r+6,y-42,n?'CpsG':'Glc, added by CpsG',n?'mono start f11':'note start f12')+T(X[2]-r-6,y-42,n?'CpsI (predicted)':'GlcA, added by CpsI (predicted)','note end f12'));
  s+=T(n?16:24,y+72,n?'Side chain: Glc–GlcA. Branch position is schematic.':'Repeat unit of serotype 2 (D39). CpsT adds the committed second sugar. Branch position is schematic.','note start f12');
  const rows=[['CpsE','starts the repeat on Und-P','viable; no capsule'],['CpsJ (Wzx)','flips finished repeats','lethal'],['CpsH (Wzy)','polymerises outside','lethal'],
    ['CpsC','membrane co-polymerase; activates CpsH','lethal; short chains'],['CpsD','tyrosine autokinase; phosphorylation shortens chains','lethal; short chains'],
    ['CpsB','phosphatase that resets CpsD','viable'],['CpsA','LCP family; role in attachment unsettled','viable; capsule still attached']];
  const t=wtable(n,['Protein','Job',n?'If lost':'If lost while capsule is made'],rows,n?[[14,11],[104,23],[250,15]]:[[24,16],[150,46],[430,28]],{y0:y+100,d0:.8});
  const b=bullets(n?24:30,t.y+12,[['CpsB, CpsC and CpsD are the switch','Together they tune chain length: too little polymerisation traps Und-P in many short chains (Nakamoto et al., 2021). CpsA is encoded beside them but is not part of the kinase cycle.'],
    ['CpsD acts as a bridge','Joining CpsC to CpsH artificially bypasses the need for CpsD, so its main essential job is to connect them (Zik et al., 2026).'],
    ['Built where the cell divides','The divisome, not the elongasome, recruits the complex: CpsC and CpsD first, CpsA and CpsH next, then the glycosyltransferases and CpsJ (Nakamoto et al., 2023).']],n?44:88,{d0:1.4,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+t.s+b.s};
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
  const rows=[['Membrane lipids','ester-linked fatty acids, G3P','ether-linked isoprenoids, G1P (or GDGT monolayers)','ester-linked fatty acids, G3P'],['Wall','peptidoglycan (most)','S-layer; pseudomurein (β1→3) in some methanogens','none, or cellulose / chitin'],['RNAP','one, 5 core subunits','one, 12+ subunits, eukaryote-like','three or more'],['Translation start','formyl-Met','Met','Met'],['Nucleus, organelles','no','no (Asgards encode eukaryotic signature proteins)','yes'],['Histones','rare (Bdellovibrio); most use HU, H-NS','many encode archaeal histones','yes'],['Introns in genes','rare','rare (tRNA, rRNA)','common']];
  const t=wtable(n,['Feature','Bacteria','Archaea','Eukarya'],rows,n?[[10,8],[84,12],[180,11],[270,10]]:[[24,15],[166,22],[336,21],[498,19]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+12,'The “lipid divide” between bacterial G3P esters and archaeal G1P ethers is deep but not absolute: some FCB-group bacteria carry archaeal-type lipid genes, and engineered E. coli grows with 20–30% archaeal lipids (Caforio et al., 2018). Archaea pair a prokaryotic cell plan with eukaryote-like information processing.',n?50:92,'note start f13',17,1);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
const S=[
 {p:1,title:'The envelope',draw:scV1,text:"Every microbe is wrapped in an envelope that resists turgor pressure, filters antibiotics, and interfaces with host immunity. Bacteria use three main designs and archaea a fourth, while inside the membrane a shared lipid carrier (Und-P) links wall, teichoic acid and capsule synthesis."},
 {p:1,title:'The Gram stain',draw:scV2,text:"Hans Christian Gram’s 1884 stain sorts most bacteria in minutes by envelope architecture. Crystal violet and iodine form a bulky complex inside the cell; ethanol dissolves the Gram-negative outer membrane and washes dye from thin walls, whereas thick Gram-positive walls dehydrate and trap it."},
 {p:1,title:'Five envelopes compared',chips:'env',draw:scV3,text:"Pick an envelope to compare its layers, representative species, and permeability rules. These architectural differences explain why vancomycin fails against Gram-negatives, why mycobacteria require multi-drug regimens, and why mycoplasmas ignore β-lactams."},
 {p:2,title:'Peptidoglycan',draw:scV4,text:"Peptidoglycan is a single covalent mesh of alternating GlcNAc and MurNAc cross-linked through stem peptides containing D-amino acids. SEDS–bPBP pairs (such as FtsW–PBP2x and RodA–PBP2b in S. pneumoniae D39) drive de novo 4→3 synthesis, while class A PBPs mature the wall and MurM and MurN add short branches."},
 {p:2,title:'Building the wall',draw:scV5,text:"Peptidoglycan synthesis begins in the cytoplasm, moves onto undecaprenyl phosphate as Lipid I and Lipid II, crosses the membrane through the flippase MurJ (YtgP in the pneumococcus), and ends outside with SEDS–bPBP and aPBP polymerisation. Each red label marks an antibiotic block, from fosfomycin on MurA to bacitracin on Und-PP recycling."},
 {p:2,title:'Two polymerase machines: SEDS–bPBP vs Class A PBPs',draw:scVseds,text:"Bacteria divide wall assembly between two distinct machines: monofunctional SEDS glycosyltransferases paired with Class B transpeptidases lay down directional strands in the elongasome and divisome, while bifunctional Class A PBPs — licensed by MacP or LpoA and LpoB — fortify and repair the mesh."},
 {p:2,title:'Who builds the pneumococcal wall',draw:scVpbp,text:"The pneumococcus is an ovoid cell with two synthesis zones at midcell: FtsW with PBP2x closes the septum, and RodA with PBP2b lengthens the periphery. Class A PBPs then mature the new wall. Resistance to β-lactams comes from mosaic PBPs, with MurM needed in the background."},
 {p:2,title:'Turnover, recycling and autolysins',draw:scV6,text:"A growing wall must be cut as well as built. In S. pneumoniae D39, the autolysin LytA is held on membrane LTA until TacL is lost and teichoic acid shifts to the wall; meanwhile Gram-negatives recycle nearly half their sidewall per generation and reuse shed muropeptides as AmpR–AmpC β-lactam sensors."},
 {p:2,title:'Evading host lysozyme: PgdA and OatA / Adr',draw:scVlyso,text:"To survive mucosal and phagosomal lysozyme, pathogens remodel peptidoglycan after polymerisation: PgdA strips the C2 acetyl group from GlcNAc, while OatA or pneumococcal Adr (with MORN-clamp partner SPD_1836) acetylates MurNAc C6-OH, sterically blocking lysozyme’s catalytic cleft."},
 {p:3,title:'Lipopolysaccharide and OM asymmetry',draw:scV7,text:"The outer leaflet of the Gram-negative outer membrane is packed with Mg²⁺-bridged lipopolysaccharide delivered by the Lpt bridge while Mla clears mislocalised phospholipids. Hexa-acylated lipid A triggers TLR4–MD-2 septic shock, and colistin resistance works by neutralising its negative phosphates."},
 {p:3,title:'The pneumococcal envelope in section',draw:scVd39,text:"In Streptococcus pneumoniae the wall and the space beneath it are ≈ 16 and ≈ 11 nm deep, and teichoic acids fill them: WTA on peptidoglycan, LTA on a glycolipid in the membrane. Measurements come from the unencapsulated strain R800; how WTA and LTA are balanced, and how capsule is bonded to the wall, are still argued."},
 {p:3,title:'Wall teichoic acid versus lipoteichoic acid',draw:scVta,text:"Gram-positive envelopes thread covalent wall teichoic acid onto MurNAc C6 via LCP ligases while rooting lipoteichoic acid on a membrane glycolipid. Uniquely, Streptococcus pneumoniae uses an identical phosphorylcholine-decorated chain for both, anchoring LytA, CbpA and PspA while DltABCD D-alanylation repels cationic peptides."},
 {p:3,title:'Three pathways, one carrier: Und-P competition',chips:'und',draw:scVund,text:"Peptidoglycan, teichoic acid and capsule all travel on undecaprenyl phosphate, Und-P. Pick a mutant to see where carriers get stuck. Stopping capsule at its first step leaves the cell viable, but blocking a later step traps the carrier and starves the cell wall."},
 {p:3,title:'CpsABCD and the serotype 2 capsule machine',draw:scVcps,text:"Five glycosyltransferases build the serotype 2 repeat on Und-P, CpsJ flips it and CpsH polymerises it. CpsB, CpsC and CpsD form the regulatory switch that keeps chains long and carriers moving, while CpsA, an LCP-family protein, can be deleted without stopping capsule attachment."},
 {p:3,title:'Surface modifications and mycolic acids',draw:scV9,text:"Gram-positive bacteria tune surface charge by D-alanylation (DltABCD) and, in pneumococci, anchor virulence factors via phosphorylcholine on WTA and LTA. Mycobacteria instead build a waxy C60–C90 mycomembrane linked to arabinogalactan, targeted by isoniazid, ethambutol and MmpL3 inhibitors."},
 {p:4,title:'Archaea and the three domains',draw:scV10,text:"Archaeal membranes use isoprenoid chains ether-linked to glycerol-1-phosphate, and most archaea replace peptidoglycan with a glycoprotein S-layer. Paired with eukaryote-like transcription and translation, and eukaryotic signature proteins in Asgard archaea, these traits define the archaeal domain."}];
const CHIPS={und:{list:UNDP.map(u=>u.k),get:()=>undSel,set:k=>undSel=k},env:{list:ENV.map(e=>e.k),get:()=>envSel,set:k=>envSel=k}};
