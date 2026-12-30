/*META
{"title":"Microscopy and Structure","eyebrow":"Methods · an animated primer","h1":"How we see cells, molecules and atoms, from the diffraction limit to co-folding","parts":["Resolution","Light","Electrons","Structures"],"foot":"Research-grade primer (Pass 2). Resolution figures are typical or best published values and depend on optics, labelling and sample. Archive counts are from RCSB PDB, 1 October 2026. Check current method papers before quoting a number.","description":"The diffraction limit, light microscopy methods compared, localisation precision, super-resolution (STED, SIM, PALM, STORM, MINFLUX, RESI and expansion microscopy), electron microscopy, cryo-EM and in-cell cryo-ET, a size scale, experimental structure methods, AlphaFold confidence scores, co-folding with AlphaFold 3 and Boltz-2, and hydrated glycan docking with explicit-water molecular dynamics."}
META*/
/* italic run for species names inside upright labels */
const IT=t=>`<tspan font-style="italic">${t}</tspan>`;
const MSC=[
 {k:'Bright-field',res:'≈200 nm with an oil objective',shows:'objects that absorb light; in practice stained cells: shape, arrangement, Gram reaction, spores, capsules',live:'barely: unstained bacteria are nearly invisible, and most stains need fixed cells',lim:'Little contrast without stains; fixation and heat can distort cells.',note:'The Gram stain (Christian Gram, 1884) still starts most clinical identifications: crystal violet, iodine, alcohol, then safranin. The thick wall of Gram-positives holds the dye–iodine complex.',bg:'#F3EEE2',cell:'#7D4A98'},
 {k:'Phase contrast',res:'≈200 nm',shows:'unstained cells, by turning small phase shifts from refractive-index differences into brightness',live:'yes: the standard way to watch bacteria grow and divide',lim:'Bright halos at edges; poor for thick samples such as mature biofilms.',note:'Frits Zernike invented phase contrast in the 1930s and won the 1953 Nobel Prize in Physics for it. Segmentation software finds cell outlines in these images, so growth can be measured cell by cell.',bg:'#9A9384',cell:'#3A2E22'},
 {k:'Dark-field',res:'≈200 nm, but detects thinner objects',shows:'only scattered light reaches the objective, so cells glow on black; thin objects below the resolution limit, such as spirochaetes (Treponema pallidum) and some flagella, become visible',live:'yes',lim:'Dust and debris shine as brightly as cells; sizes look inflated; no internal detail.',note:'Dark-field is the classic way to see the syphilis spirochaete, which is too thin to see in bright-field.',bg:'#1E1A16',cell:'#F3EEE2'},
 {k:'DIC',res:'≈200 nm',shows:'gradients in optical path length, rendered as relief-like shading; gives thin optical sections',live:'yes',lim:'The 3D look is shading, not true height; plastic dishes spoil the polarised light.',note:'Differential interference contrast, developed by Georges Nomarski in the 1950s, uses prisms to split and recombine polarised light.',bg:'#B8B0A0',cell:'#B8B0A0'},
 {k:'Widefield fluorescence',res:'≈200–250 nm',shows:'specific molecules: fluorescent protein fusions, DNA dyes such as DAPI, membrane dyes such as FM 4-64, FISH probes',live:'yes, with fluorescent proteins',lim:'Out-of-focus light blurs the image; dyes bleach; strong light is phototoxic; a fusion protein can misplace or cluster its target, so test that it still works.',note:'The fluorophore absorbs one colour and emits a longer one; filters pass only the emission, so labelled molecules shine on a dark field. In TIRF, a variant, only the ≈100–200 nm next to the coverslip is excited, which suits proteins that move along the membrane.',bg:'#14181A',cell:'#7FD08A'},
 {k:'Confocal',res:'≈200 nm laterally, ≈500–700 nm in depth',shows:'optical sections and 3D stacks, for example of biofilms and infected tissue',live:'yes, but slower and with more light per point',lim:'Point scanning is slow; the pinhole discards light; spinning-disk versions are faster but less flexible.',note:'A pinhole in front of the detector rejects light from outside the focal plane, a principle Marvin Minsky filed for patent in 1957. Reading the spot with a detector array (image scanning, as in Airyscan) recovers light and sharpens the image to about 120–140 nm.',bg:'#14181A',cell:'#7FD08A'},
 {k:'Light-sheet',res:'≈300 nm laterally; depth set by the sheet and the objective',shows:'large, living samples imaged fast: biofilms, embryos, colonised host tissue',live:'yes: the gentlest option for long movies',lim:'Awkward sample mounting and very large data sets.',note:'A thin sheet of light enters from the side and the camera looks at right angles, so only the plane being imaged is illuminated. SPIM (Huisken, Stelzer and colleagues, 2004) popularised it; lattice light-sheets (2014) made the sheet thinner still.',bg:'#14181A',cell:'#7FD08A'}];
let mscSel=1;
function mscArt(m,cx,cy,w){
  const h=96, x=cx-w/2, y=cy-h/2;
  let s=`<rect x="${FX(x)}" y="${FX(y)}" width="${w}" height="${h}" rx="6" fill="${m.bg}" stroke="${INK}" stroke-width="1"/>`;
  const P=[[-.32,-.15,0],[-.05,.18,25],[.22,-.2,-15],[.34,.14,60]];
  const k=mscSel;
  if(k===6)s+=`<rect x="${FX(x+2)}" y="${FX(cy-14)}" width="${w-4}" height="28" fill="#7FD08A" opacity=".18"/>`;
  P.forEach(([dx,dy,a],i)=>{const px=cx+dx*w, py=(k===6&&i%2===0)?cy:cy+dy*h*1.4, L=44, r=8, tr=`transform="rotate(${a} ${FX(px)} ${FX(py)})"`;
    const rr=(o)=>`<rect x="${FX(px-L/2)}" y="${FX(py-r)}" width="${L}" height="${2*r}" rx="${r}" ${o} ${tr}/>`;
    if(k===0)s+=rr(`fill="${m.cell}" opacity=".8" stroke="#3A2E22" stroke-width=".8"`);
    else if(k===1)s+=rr(`fill="none" stroke="#F3EEE2" stroke-width="5" opacity=".7"`)+rr(`fill="#3A2E22" opacity=".85"`);
    else if(k===2)s+=rr(`fill="none" stroke="#F3EEE2" stroke-width="2"`);
    else if(k===3)s+=`<g ${tr}><rect x="${FX(px-L/2-1)}" y="${FX(py-r-1)}" width="${L}" height="${2*r}" rx="${r}" fill="none" stroke="#F6F1E6" stroke-width="2"/><rect x="${FX(px-L/2+1)}" y="${FX(py-r+1)}" width="${L}" height="${2*r}" rx="${r}" fill="none" stroke="#4A4036" stroke-width="2"/></g>`;
    else if(k===4)s+=rr(`fill="${m.cell}" opacity=".25" stroke="${m.cell}" stroke-width="7" stroke-opacity=".25"`)+rr(`fill="${m.cell}" opacity=".7"`);
    else if(k===5)s+=rr(`fill="none" stroke="${m.cell}" stroke-width="2.4"`);
    else s+=rr(Math.abs(py-cy)<16?`fill="${m.cell}" opacity=".85"`:`fill="${m.cell}" opacity=".12"`);
  });
  if(k===6)s+=arw(x+4,cy,x+26,cy,{w:1.6,col:'#7FD08A'})+Tc(x+8,y+h-8,'side view: sheet from the left, camera above','#E8E2D2',12,'note start');
  return s;}
function scM1(n){return introPlate(n,{q:'How small a thing can we see, and\u00a0how\u00a0do\u00a0we see it?',
  belief:'A bacterium is about a micrometre across, its ribosomes twenty nanometres and its atoms a tenth of a nanometre. Each step down needs a different trick: contrast, then control of single fluorophores, then electrons and crystals. Neural networks now predict what experiments must still test.',
  items:['Resolution and the diffraction limit','Light microscopy methods','Localisation, STED, MINFLUX and expansion','Cryo-EM, and tomography inside cells','Crystallography, NMR and what a map shows','AlphaFold, co-folding and their limits'],
  art:(cx,cy)=>{let s=rodCell2(cx,cy-18,120,24,{fill:'#E4E8D4'});
    [[-36,-22],[-10,-12],[18,-26],[40,-14],[-24,-6]].forEach(([dx,dy])=>{s+=`<circle cx="${cx+dx}" cy="${cy+dy}" r="3.2" fill="#BBA27A" stroke="${INK}" stroke-width=".5"/>`;});
    s+=ln(cx-50,cy+30,cx+50,cy+30,INK,2.4)+T(cx,cy+48,'1 µm','mono mid f11');
    return s+T(cx,cy+66,'a rod cell; dots stand for ribosomes (enlarged)','note mid f11');},artH:150});}
function scM2(n){
  const g=(x,m)=>Math.exp(-((x-m)**2)/(2*.3*.3));
  const mk=(x,y,w,h,sep,tt)=>{const A=axes(x,y,w,h,{xr:[-2,2],yr:[0,1.8],xt:[],yt:[],xlab:'position',ylab:'intensity'});
    let s=A.s+curve(A,v=>g(v,-sep/2),{col:'#9A9384',w:1.4,dash:'4 3'})+curve(A,v=>g(v,sep/2),{col:'#9A9384',w:1.4,dash:'4 3'})+curve(A,v=>g(v,-sep/2)+g(v,sep/2),{col:'#2F5276'});
    s+=T(x+w/2,y-8,tt,'lab mid f13');return s;};
  let s=n?G('a-fade',0,mk(56,40,290,90,1.6,'two points, resolved: a dip between'))+G('a-fade',.4,mk(56,190,290,90,.5,'closer than d: one blur'))
    :G('a-fade',0,mk(56,40,250,110,1.6,'two points, resolved: a dip between'))+G('a-fade',.4,mk(366,40,250,110,.5,'closer than d: one blur'));
  const y0=n?340:220;
  const b=bullets(n?24:30,y0,[['d ≈ λ / 2NA','Ernst Abbe (1873): a lens images a point as a blur, and two points closer than about half the wavelength divided by the numerical aperture merge. With green light (≈500 nm) and an oil objective (NA ≈ 1.4), d is about 180 nm. Rayleigh’s criterion, 0.61λ/NA, gives about 220 nm.'],['Depth is worse','Along the optical axis the limit is two to three times larger, about 500–700 nm.'],['Magnification is not resolution','Beyond about 1,000× a light microscope only enlarges the blur. A 1 µm bacterium is just five resolvable spots across, so two proteins that overlap in the image may be 200 nm apart.']],n?44:88,{d0:.8,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scM3(n){
  const m=MSC[mscSel];
  const ex=explorer(n,{h:m.k,rows:[['Resolution',m.res],['What it shows',m.shows],['Live cells?',m.live],['Limitations',m.lim]],note:m.note,art:(cx,cy)=>mscArt(m,cx,cy,n?300:320),artH:114},{y:20});
  return ex;
}
/* ---- localisation precision: seeded single-molecule fits for two emitters 15 nm apart ---- */
const LOC=[{k:'100 photons',N:100},{k:'1,000 photons',N:1000},{k:'10,000 photons',N:10000}];
let locSel=1;
const PSF_SD=100; // nm, standard deviation of the blur
function scMl(n){
  const N=LOC[locSel].N, sd=PSF_SD/Math.sqrt(N);
  let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;}, gau=()=>Math.sqrt(-2*Math.log(rnd()||1e-9))*Math.cos(2*Math.PI*rnd());
  const bx=n?40:30, by=n?40:44, bw=n?280:240, bh=n?170:180, k=bw/80; // 80 nm across
  let s=`<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="#14181A" stroke="${INK}" stroke-width="1"/><clipPath id="locclip"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}"/></clipPath>`;
  let d='';[-7.5,7.5].forEach((x0,j)=>{for(let i=0;i<70;i++)d+=`<circle cx="${FX(bx+bw/2+(x0+gau()*sd)*k)}" cy="${FX(by+bh/2+gau()*sd*k)}" r="1.9" fill="${j?'#7FD08A':'#8FB1CF'}" opacity=".85"/>`;
    d+=`<path d="M${FX(bx+bw/2+x0*k-5)} ${by+bh/2} h10 M${FX(bx+bw/2+x0*k)} ${by+bh/2-5} v10" stroke="#F3EEE2" stroke-width="1.6"/>`;});
  s=G('a-fade',0,s+`<g clip-path="url(#locclip)">${d}</g>`+ln(bx+10,by+bh-12,bx+10+10*k,by+bh-12,'#F3EEE2',2.2)+Tc(bx+14+10*k,by+bh-8,'10 nm','#F3EEE2',12,'note start')
    +T(bx+bw/2,by-10,'two molecules, 15 nm apart','lab mid f13')+T(bx+bw/2,by+bh+18,`σ ≈ ${sd<3?sd.toFixed(1):sd<9?sd.toFixed(1):sd.toFixed(0)} nm; effective resolution ≈ ${(2.355*sd).toFixed(sd<3?1:0)} nm`,'note mid f13'));
  const A=n?axes(70,286,250,130,{xr:[50,20000],yr:[.5,20],logx:true,logy:true,xt:[[100,'100'],[1000,'1,000'],[10000,'10,000']],yt:[[1,'1'],[3,'3'],[10,'10']],xlab:'photons detected, N (log)',ylab:'precision, nm (log)'})
    :axes(356,44,250,164,{xr:[50,20000],yr:[.5,20],logx:true,logy:true,xt:[[100,'100'],[1000,'1,000'],[10000,'10,000']],yt:[[1,'1'],[3,'3'],[10,'10']],xlab:'photons detected, N (log)',ylab:'precision, nm (log)'});
  s+=G('a-fade',.3,A.s+curve(A,v=>PSF_SD/Math.sqrt(v),{col:'#2F5276'})+`<circle cx="${FX(A.px(N))}" cy="${FX(A.py(sd))}" r="5.5" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.2"/>`+T(FX(A.px(1500)),FX(A.py(9)),'σ ≈ s / √N','mono start f13 halo'));
  const y0=n?A.y+A.h+58:282;
  const b=bullets(n?24:30,y0,[
    ['A centre is sharper than its blur','One molecule makes a blur of width s (here 100 nm), but its centre can be found to about s divided by √N (Thompson et al., 2002). This idealised curve leaves out pixel size and background, which make things worse.'],
    ['Photons are the budget','A hundred times more photons give ten times better precision. Fluorescent proteins give hundreds before they bleach and good dyes give thousands per blink.'],
    ['The label has a size','A primary and a secondary antibody can place the dye more than 10 nm from its target, whatever the precision. Nanobodies, self-labelling tags and click chemistry shorten that arm.'],
    ['Density matters too','To draw a structure at 20 nm, molecules must be labelled at least every 10 nm along it (the Nyquist criterion).']],n?44:88,{d0:.7,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scM4(n){
  /* red marks loss of fluorescence: the STED doughnut switches fluorophores off */
  const xs=n?[62,180,298,110,250]:[72,196,320,444,568], ys=n?[62,62,62,206,206]:[70,70,70,70,70];
  const cap=(i,h,t)=>T(xs[i],ys[i]+52,h,'lab mid f13')+t.split('|').map((l,q)=>T(xs[i],ys[i]+68+q*15,l,'note mid f12')).join('');
  let s='';{const cx=xs[0],cy=ys[0];
  s+=G('a-fade',0,`<circle cx="${cx}" cy="${cy}" r="30" fill="#7FD08A" opacity=".35"/><circle cx="${cx}" cy="${cy}" r="24" fill="none" stroke="#A4473A" stroke-width="14" opacity=".55"/><circle cx="${cx}" cy="${cy}" r="7" fill="#4F7A3F"/>`+cap(0,'STED','ring switches|dyes off'));}
  let st='';for(let i=-4;i<=4;i++)st+=`<rect x="${FX(xs[1]-4+i*8)}" y="${ys[1]-34}" width="4" height="68" fill="#2F5276" opacity=".35"/>`;
  s+=G('a-fade',.2,`<rect x="${xs[1]-36}" y="${ys[1]-34}" width="72" height="68" fill="#EFE6D2" stroke="${INK}" stroke-width="1"/>`+st+cap(1,'SIM','striped light,|≈2× gain'));
  {const cx=xs[2],cy=ys[2];let pa=`<rect x="${cx-36}" y="${cy-34}" width="72" height="68" fill="#14181A" stroke="${INK}" stroke-width="1"/>`;
  [[-18,-12],[8,-20],[20,10],[-6,14],[-24,18],[14,-2]].forEach(([dx,dy],i)=>{pa+=i<2?`<circle cx="${cx+dx}" cy="${cy+dy}" r="7" fill="#7FD08A" opacity=".45"/>`:'';pa+=`<circle cx="${cx+dx}" cy="${cy+dy}" r="1.8" fill="#F3EEE2"/>`;});
  s+=G('a-fade',.4,pa+cap(2,'PALM / STORM','find each|blinking centre'));}
  {const cx=xs[3],cy=ys[3];let m=`<rect x="${cx-36}" y="${cy-34}" width="72" height="68" fill="#14181A" stroke="${INK}" stroke-width="1"/><circle cx="${cx}" cy="${cy}" r="18" fill="none" stroke="#7FD08A" stroke-width="13" opacity=".4"/>`;
  [[0,0],[-9,5],[9,5],[0,-10]].forEach(([dx,dy],i)=>{m+=`<path d="M${cx+dx-3} ${cy+dy} h6 M${cx+dx} ${cy+dy-3} v6" stroke="#8FB1CF" stroke-width="1.2"/>`;});
  s+=G('a-fade',.6,m+`<circle cx="${cx+3}" cy="${cy+2}" r="2.6" fill="#F3EEE2"/>`+cap(3,'MINFLUX','dark centre probes|one molecule'));}
  {const cx=xs[4],cy=ys[4];let e=`<rect x="${cx-46}" y="${cy-12}" width="24" height="24" fill="#DCE6E8" stroke="${GLASSE}"/>`+arw(cx-19,cy,cx-5,cy,{w:1.4})+`<rect x="${cx-2}" y="${cy-27}" width="54" height="54" fill="#DCE6E8" stroke="${GLASSE}"/>`;
  [[-6,-6],[4,-3],[-2,6],[7,5]].forEach(([dx,dy])=>{e+=`<circle cx="${cx-34+dx}" cy="${cy+dy}" r="1.8" fill="#4F7A3F"/><circle cx="${cx+25+dx*2.3}" cy="${cy+dy*2.3}" r="1.8" fill="#4F7A3F"/>`;});
  s+=G('a-fade',.8,e+cap(4,'Expansion','swell the sample,|not the light'));}
  const rows=[['STED','depletion light with a dark centre switches fluorescence off around the spot (Hell and Wichmann, 1994)','≈30–80 nm','yes, scanned'],
    ['SIM','stripes make moiré fringes that carry finer detail; computation recovers it (Gustafsson, 2000)','≈100–120 nm','yes, fast'],
    ['PALM / STORM','few molecules glow at a time; each is localised over thousands of frames (both 2006)','≈20–30 nm','mostly fixed'],
    ['MINFLUX','the molecule is found by where a doughnut beam does not excite it, so few photons suffice (2017)','≈1–3 nm','yes, small fields; tracks kinesin steps'],
    ['Expansion (ExM)','molecules are anchored in a gel that swells ≈4× (2015); ONE adds a ≈10× step and fluctuation analysis (2025)','≈70 nm; for ONE, ≈1 nm','no, fixed'],
    ['RESI','DNA barcodes image neighbours in separate rounds, then average each one (2023)','under 1 nm between labels','no, fixed']];
  const t=wtable(n,['Method','Principle','Resolution','Live?'],rows,n?[[10,10],[88,19],[214,11],[304,7]]:[[24,14],[144,44],[424,15],[532,14]],{y0:n?326:188,d0:.9,R:n?354:620});
  const p=para(n?16:24,t.y+12,'Eric Betzig, Stefan Hell and William Moerner shared the 2014 Nobel Prize in Chemistry. In bacteria, SIM showed the FtsZ ring to be patchy (B. subtilis, S. aureus, then E. coli), and TIRF movies showed it treadmilling in B. subtilis and E. coli (2017). In B. subtilis that motion guides wall synthesis; in S. pneumoniae the synthases PBP2x and FtsW move with synthesis itself, not with FtsZ (Perez et al., 2019). Bacteria expand evenly only once the cell wall is digested.',n?50:92,'note start f13',17,1.2);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:s+t.s+p.s};
}
function scM5(n){
  const C1='#EFE6D2', N=n?{
     fix:{x:90,y:40,w:172,t:'fix, embed|in resin, section'},t1:{x:270,y:40,w:160,t:'TEM: inside|cells',f:PAL.blue},
     neg:{x:90,y:110,w:160,t:'negative stain|(uranyl acetate)'},t2:{x:270,y:110,w:160,t:'TEM: particle|shapes, ≈2 nm',f:PAL.blue},
     coat:{x:90,y:180,w:160,t:'dry, coat|with metal'},sem:{x:270,y:180,w:160,t:'SEM: surfaces',f:PAL.gold},
     vit:{x:90,y:290,w:160,t:'plunge-freeze|in vitreous ice',f:PAL.green},spa:{x:270,y:255,w:160,t:'single-particle|cryo-EM',f:PAL.lilac},et:{x:270,y:325,w:160,t:'FIB milling,|cryo-ET',f:PAL.lilac}}
   :{sp:{x:60,y:165,w:96,t:'specimen'},
     fix:{x:296,y:40,w:186,t:'fix, embed in resin,|cut thin sections'},t1:{x:523,y:40,w:214,t:'TEM: ultrastructure|inside cells',f:PAL.blue},
     neg:{x:296,y:115,w:186,t:'negative stain|(uranyl acetate)'},t2:{x:523,y:115,w:214,t:'TEM: particle shapes,|≈2 nm',f:PAL.blue},
     coat:{x:296,y:190,w:186,t:'dry, coat with metal'},sem:{x:523,y:190,w:214,t:'SEM: surfaces in 3D|perspective',f:PAL.gold},
     vit:{x:296,y:290,w:186,t:'plunge-freeze|in vitreous ice',f:PAL.green},spa:{x:523,y:260,w:214,t:'single-particle cryo-EM|(purified complexes)',f:PAL.lilac},et:{x:523,y:325,w:214,t:'FIB milling, then|cryo-ET (cells)',f:PAL.lilac}};
  const E=[['fix','t1',''],['neg','t2',''],['coat','sem',''],['vit','spa',''],['vit','et','']];
  if(!n)E.push(['sp','fix',''],['sp','neg',''],['sp','coat',''],['sp','vit','']);
  let s=G('a-fade',0,flow(N,E));
  const by=n?380:370;
  const b=bullets(n?24:30,by,[['Short wavelength, other limits','Electrons accelerated through 300 kV have a wavelength of about 2 picometres. Lens aberrations, specimen thickness and above all radiation damage, not wavelength, set the real limit.'],['A vacuum inside','Samples must be dry, embedded or frozen. Ernst Ruska and Max Knoll built the first electron microscope in 1931; Ruska shared the 1986 Nobel Prize in Physics.'],['Contrast from heavy metals','Biological atoms scatter electrons weakly, so classical EM stains with uranium, lead or osmium; cryo-EM instead images unstained frozen samples with a total dose of a few tens of electrons per Å², and makes contrast by defocusing slightly.']],n?44:88,{d0:1,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scM6(n){
  const ice=(cx,cy,W)=>{let s=`<rect x="${FX(cx-50)}" y="${cy-20}" width="100" height="40" fill="#DCE6E8" stroke="${GLASSE}" stroke-width="1"/>`;
    [[-34,-6,20],[-12,8,80],[10,-8,140],[32,6,40],[-26,10,110],[22,-10,0]].forEach(([dx,dy,a])=>{s+=`<rect x="${FX(cx+dx-6)}" y="${FX(cy+dy-3)}" width="12" height="6" rx="3" fill="#7D4A98" transform="rotate(${a} ${FX(cx+dx)} ${FX(cy+dy)})"/>`;});return s;};
  const spa=(cx,cy)=>{let s='';for(let i=0;i<4;i++)s+=`<rect x="${cx-62+i*14}" y="${cy-14}" width="12" height="12" fill="#9A9384" opacity="${.4+i*.12}"/>`;
    return s+arw(cx-2,cy-8,cx+20,cy-8)+blob(cx+44,cy-8,18,13,'#C9A9D6');};
  const tilt=(cx,cy)=>{let s='';[-50,-25,0,25,50].forEach(a=>{s+=`<line x1="${cx}" y1="${cy+16}" x2="${FX(cx+30*Math.sin(a*Math.PI/180))}" y2="${FX(cy+16-30*Math.cos(a*Math.PI/180))}" stroke="#2F5276" stroke-width="1.2" opacity=".7"/>`;});
    return s+`<rect x="${cx-24}" y="${cy+12}" width="48" height="8" fill="#DCE6E8" stroke="${GLASSE}"/>`;};
  const fib=(cx,cy)=>`<rect x="${cx-40}" y="${cy-14}" width="80" height="28" rx="12" fill="#E4E8D4" stroke="${INK}" stroke-width="1"/><rect x="${cx-42}" y="${cy-16}" width="84" height="12" fill="#A4473A" opacity=".35"/><rect x="${cx-42}" y="${cy+4}" width="84" height="12" fill="#A4473A" opacity=".35"/>`+ln(cx-60,cy-4,cx+60,cy-4,'#2F5276',1,'2 2')+ln(cx-60,cy+4,cx+60,cy+4,'#2F5276',1,'2 2');
  const items=[['Vitrification','Plunging a thin film into liquid ethane at about −180 °C freezes water so fast it forms glass, not crystals. Jacques Dubochet’s group developed it in the 1980s. Proteins that stick to the air–water interface can unfold or all face the same way.',ice],
    ['Single-particle analysis','Hundreds of thousands of noisy images of identical complexes in random orientations are sorted and averaged into a 3D map, often at 2–4 Å since direct detectors arrived around 2013. Two half-datasets are refined apart; resolution is where their agreement (FSC) falls to 0.143.',spa],
    ['Cryo-electron tomography','Tilting through about ±60° reconstructs one unique object, such as a thin cell; the unseen angles leave a missing wedge. Averaging ribosomes inside Mycoplasma pneumoniae reached 3.5 Å and showed a bound antibiotic (Tegunov et al., 2021).',tilt],
    ['FIB milling','Most cells are too thick for electrons. A focused ion beam (red) removes material above and below, leaving a lamella about 100–200 nm thick. In lamellae of human cells, ribosomes were caught in successive states of elongation, some holding a cancer drug (Xing et al., 2023).',fib]];
  const c=cards(n,items,{y:20,artH:54});
  const p=para(n?16:24,c.y+10,'Dubochet, Joachim Frank and Richard Henderson shared the 2017 Nobel Prize in Chemistry. Apoferritin, a very rigid test particle, reached atomic resolution in 2020 (1.22 and 1.25 Å) and has since been reported at 1.09 Å (2024). Most complexes flex, and stop at 2.5–4 Å.',n?50:92,'note start f13',17,1.2);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:c.s+p.s};
}
function scM7(n){
  const x0=n?120:170, x1=n?346:610, lo=Math.log10(.05), hi=Math.log10(1e5);
  const px=v=>x0+(Math.log10(v)-lo)/(hi-lo)*(x1-x0);
  const top=para(n?16:24,24,'Sizes on a log scale: each tick is ten times the last. A method can resolve an object’s shape only when its resolution is well below the object’s size.',n?50:92,'lab start f13',17,0);
  const y0=top.y+(n?40:36);
  const items=[['carbon atom',.15,PAL.grey,'≈0.15 nm'],['a protein (50 kDa)',5,PAL.green,'≈5 nm'],['70S ribosome',20,PAL.gold,'≈20 nm'],['a virus',100,PAL.rose,'≈30–300 nm'],[IT('E. coli')+' cell',2000,PAL.blue,'≈2 µm'],['human cell',20000,PAL.lilac,'≈20 µm']];
  const bh=16,gap=n?14:12, H=items.length*(bh+gap);
  let s='';
  const R=[[.2,n?'EM':'≈0.2 nm: cryo-EM, X-ray',0],[20,n?'super-res':'≈20 nm: super-resolution',1],[200,n?'light':'≈200 nm: light',0],[1e5,n?'eye':'0.1 mm: eye',1]];
  R.forEach(([v,l,row],i)=>{const X=FX(px(v));s+=G('a-fade',(.8+i*.15).toFixed(2),ln(X,y0-8,X,y0+H,'#6A5B47',1.2,'4 3')+T(X,y0-14-row*14,l,`note ${i===3?'end':'mid'} f11 halo`));});
  items.forEach((it,i)=>{const y=y0+i*(bh+gap), w=Math.max(2,px(it[1])-x0);
    s+=G('a-fade',(i*.12).toFixed(2),T(x0-8,y+bh-4,it[0],'lab end '+(n?'f11':'f12'))+box(x0,y,FX(w),bh,it[2],2)+((n&&i>=4)||i===5?T(FX(x0+w-6),y+bh-4,it[3],'mono end f10'):T(FX(x0+w+6),y+bh-4,it[3],'mono start f10 halo')));});
  const ay=y0+H+4;
  s+=ln(x0,ay,x1,ay,'#6A5B47',1.2);
  [[.1,'0.1 nm'],[1,'1 nm'],[10,'10'],[100,'100'],[1000,'1 µm'],[1e4,'10'],[1e5,'100 µm']].forEach(([v,l],i)=>{const X=FX(px(v));s+=ln(X,ay,X,ay+4,'#6A5B47',1)+T(X,ay+16,n&&i%2?'':l,`note ${i===6?'end':'mid'} f10`);});
  const p=para(n?16:24,ay+40,'Light microscopes resolve cells but not their molecules; routine super-resolution reaches large complexes, and the best localisation methods now reach a few nanometres or less between labels. Only electrons, X-rays and NMR show the atoms themselves. An ångström (Å) is 0.1 nm, about the radius of an atom.',n?50:92,'note start f13',17,1.4);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:top.s+s+p.s};
}
function scM8(n){
  const rows=[['X-ray crystallography','ordered crystals of the molecule','≈1–3 Å','80% of the archive; bound ligands, drug design; free-electron lasers add time-resolved snapshots'],['NMR','concentrated, isotope-labelled protein in solution, usually under ≈40 kDa','ensemble of models','6% of the archive; dynamics, weak binding, disordered regions'],['Cryo-EM (single particle)','purified complexes in ice, easiest above ≈100 kDa','≈2–4 Å','14% of the archive, but over half of new depositions in early 2026; membrane proteins, several states'],['Cryo-ET with averaging','cells or lamellae','≈10–30 Å; at best ≈3–4 Å','complexes in their native setting; ribosomes average best']];
  const t=n?wtable(n,['Method','Typical','Sample; best for'],rows.map(r=>[r[0],r[2],r[1]+'; '+r[3]]),[[10,12],[104,9],[176,26]],{y0:30,R:354})
    :wtable(n,['Method','Sample','Typical','Best for'],rows,[[24,16],[146,27],[324,15],[424,31]],{y0:30,R:620});
  const ax=n?30:60, aw=n?300:520, ay=t.y+72, px=v=>ax+aw*Math.log10(v)/Math.log10(20);
  const L=[[1.2,'atoms separate',0],[3,'side chains',1],[4.5,'β-strands part',0],[8,'helices as rods',1],[20,'overall shape',0]];
  let s=G('a-fade',.8,ln(ax,ay,ax+aw,ay,'#6A5B47',1.3)+[[1,'1 Å'],[2,'2'],[5,'5'],[10,'10'],[20,'20 Å']].map(([v,l])=>ln(FX(px(v)),ay,FX(px(v)),ay+5,'#6A5B47',1.3)+T(FX(px(v)),ay+19,l,'note mid f10')).join('')
    +T(ax+aw/2,ay+36,'resolution (Å, log scale)','note mid f12')
    +L.map(([v,l,r])=>{const X=FX(px(v));return `<circle cx="${X}" cy="${ay}" r="4" fill="#2F5276"/>`+T(X,ay-12-r*15,l,`note ${v>15?'end':v<1.5?'start':'mid'} f11`);}).join(''));
  s+=T(n?16:24,t.y+22,n?'What a map shows by resolution':'What a map shows at each resolution (smaller is better)','lab start f13');
  const p=para(n?16:24,ay+54,'Resolution is quoted in ångströms: 1 Å is 0.1 nm, and a carbon–carbon bond is about 1.5 Å. The Protein Data Bank, founded in 1971, held 260,724 structures on 1 October 2026. A global figure hides local variation: check the density around the residue you care about, and R-free or the FSC.',n?50:92,'note start f13',17,1.2);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+s+p.s};
}
function scM9(n){
  const A=n?axes(54,40,280,130,{xr:[1,300],yr:[20,100],xt:[[1,'1'],[150,'150'],[300,'300']],yt:[[50,'50'],[70,'70'],[90,'90']],xlab:'residue',ylab:'pLDDT'})
    :axes(70,40,300,150,{xr:[1,300],yr:[20,100],xt:[[1,'1'],[100,'100'],[200,'200'],[300,'300']],yt:[[50,'50'],[70,'70'],[90,'90']],xlab:'residue',ylab:'pLDDT'});
  const band=(a,b,c)=>`<rect x="${A.x}" y="${FX(A.py(b))}" width="${A.w}" height="${FX(A.py(a)-A.py(b))}" fill="${c}" opacity=".35"/>`;
  let s=band(90,100,'#2F5276')+band(70,90,'#8FB1CF')+band(50,70,'#E0C88A')+band(20,50,'#D8D2C2')+A.s;
  const f=x=>{const dom=(m,w)=>Math.exp(-(((x-m)/w)**6));return 30+62*Math.max(dom(85,62),dom(225,55))+3*Math.sin(x/7);};
  s+=G('a-fade',.4,curve(A,f,{col:'#3A2E22',n:200})+T(FX(A.px(85)),FX(A.py(97)),'domain 1','note mid f10 halo')+T(FX(A.px(225)),FX(A.py(97)),'domain 2','note mid f10 halo')+T(FX(A.px(148)),FX(A.py(22)),'linker','note end f10 halo'));
  const items=[['AlphaFold2 (2020–21)','DeepMind’s network came close to experimental accuracy at the CASP14 assessment in 2020 (Jumper et al., 2021). It reads co-evolution from an alignment of related sequences. The EMBL-EBI database holds over 200 million predictions.'],['pLDDT, per residue','0–100. Above 90 very high, 70–90 confident, below 50 often disordered. It is a predicted score, not a measurement.'],['PAE, per pair','Predicted aligned error, in Å: whether the relative position of two domains can be trusted, even when each domain can.'],['What confidence does not cover','Even very confident models can differ from the crystal map in side chains and domain orientation (Terwilliger et al., 2024). The model has no ligands or cofactors, shows one state, and is not a test of what a point mutation does. Treat it as a hypothesis.']];
  let b;
  if(n)b=bullets(24,A.y+A.h+60,items,44,{d0:.8,gap:18});
  else{const r=bullets(410,52,items.slice(1,3),28,{d0:.8,gap:28,nonum:1});const lo=bullets(30,Math.max(r.y,A.y+A.h+62),[items[0],items[3]],88,{d0:1.4,gap:28,nonum:1});b={s:r.s+lo.s,y:lo.y};}
  const p=para(n?16:24,b.y+4,'Demis Hassabis and John Jumper shared the 2024 Nobel Prize in Chemistry with David Baker, who was honoured for computational protein design and whose laboratory also built RoseTTAFold.',n?50:92,'note start f13',17,2);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:s+b.s+p.s};
}
/* ---- co-folding: AlphaFold 3 and Boltz-2 ---- */
const COF=[
 {k:'AlphaFold2',f:0,h:'AlphaFold2: one protein, or several chains',rows:[['Input','protein sequence and an alignment of relatives; the Multimer version takes several chains'],['Atoms from','a structure module that places each residue as a rigid frame: the same input gives nearly the same answer'],['Confidence','pLDDT per residue; PAE per pair; ipTM for interfaces'],['Weak spots','no ligands, nucleic acids or ions; one state; shallow alignments'],['Access','open code and weights; over 200 million models in the EMBL-EBI database']]},
 {k:'AlphaFold 3',f:1,h:'AlphaFold 3: complexes of almost anything',rows:[['Input','proteins, DNA, RNA, small molecules, ions and modified residues, folded together (Abramson et al., 2024)'],['Atoms from','diffusion: it starts from random atom positions and removes noise, so each seed gives a new sample'],['Confidence','pLDDT, PAE and ipTM. Above 0.8 an interface is likely right, 0.6–0.8 is uncertain, below 0.6 it has probably failed'],['Weak spots','can invent helices in disordered regions; wrong chirality in 4.4% of a ligand benchmark; mostly one static state, sometimes the wrong one'],['Access','open code; weights under Google’s own terms; a free server for non-commercial use']]},
 {k:'Boltz-2',f:2,h:'Boltz-2: structure plus binding strength',rows:[['Input','the same range of molecules; optional templates, contact and pocket constraints'],['Atoms from','diffusion, as in AlphaFold 3, with an added module that predicts small-molecule affinity'],['Confidence','structure scores, plus two affinity outputs: the chance that a ligand binds, and an estimated log IC50 to rank related ligands'],['Weak spots','affinity needs the right pose and ignores ions, water and cofactors; accuracy varies widely between targets'],['Access','code and weights under the MIT licence; reported in a 2025 preprint']]}];
let cofSel=1;
function scMc(n){
  const c=COF[cofSel], on=c.f, dim=PAL.grey;
  const N=n?{q:{x:96,y:44,w:160,t:on?'sequences, ligands,|DNA, RNA, ions':'protein|sequences',f:PAL.gold},m:{x:270,y:44,w:140,t:'alignment|of relatives',f:PAL.gold},
      t:{x:180,y:118,w:220,t:'trunk: pair features',f:PAL.blue},d:{x:180,y:182,w:220,t:on?'diffusion: noise to atoms':'structure module: frames',f:PAL.lilac},
      o:{x:96,y:256,w:160,t:on?'several samples,|scored':'one model,|scored',f:PAL.green},a:{x:270,y:256,w:140,t:on===2?'affinity|module':'no affinity|output',f:on===2?PAL.teal:dim}}
    :{q:{x:98,y:52,w:164,t:on?'sequences, ligands,|DNA, RNA, ions':'protein|sequences',f:PAL.gold},m:{x:98,y:126,w:164,t:'alignment|of relatives',f:PAL.gold},
      t:{x:268,y:88,w:116,t:'trunk:|pair features',f:PAL.blue},d:{x:412,y:88,w:124,t:on?'diffusion:|noise to atoms':'structure|module: frames',f:PAL.lilac},
      o:{x:560,y:52,w:116,t:on?'scored|samples':'one model,|scored',f:PAL.green},a:{x:560,y:126,w:116,t:on===2?'affinity|module':'no affinity|output',f:on===2?PAL.teal:dim}};
  const E=[['q','t',''],['m','t',''],['t','d',''],['d','o','']];if(on===2)E.push(['d','a','']);
  const fl=G('a-fade',0,flow(N,E));
  const e=explorer(n,{h:c.h,rows:c.rows},{y:n?316:186});
  const y0=+e.vb.split(' ')[3]-4;
  const b=bullets(n?24:30,y0+12,[
    ['Affinity: promising, not settled','On four benchmark targets Boltz-2 reached a correlation of 0.66 with experiment, approaching physics-based free-energy calculations at over 1,000 times the speed. On eight blinded industrial assays it did well on three and poorly on five (Passaro et al., 2025).'],
    ['Have they learned physics?','When binding-site residues or ligands were altered so that binding should fail, the four models tested, AlphaFold 3 and Boltz-1 among them, often still placed the ligand there (Masters et al., 2025). A good pose can reflect memory of similar complexes.'],
    ['Good practice','Run several seeds; read ipTM and the PAE between chains; check chirality and clashes; include a mutant or decoy that should not bind; then test the interface by mutation.']],n?44:88,{d0:1,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:fl+e.s+b.s};
}
function scMwet(n){
  const pocket=(x0,w,y0,wet)=>{
    const cx=x0+w/2, cy=y0+66;
    let g=box(x0,y0,w,128,PAL.cream,6)+T(cx,y0+18,wet?'2. Hydrated + bilayer':'1. Dry co-folding','lab mid f12');
    if(wet)g+=membraneBand(x0+8,x0+w-8,cy-12,24);
    g+=`<path d="M${cx-44} ${y0+34} Q${cx-48} ${cy+32} ${cx} ${cy+34} Q${cx+48} ${cy+32} ${cx+44} ${y0+34}" fill="${PAL.sand}" stroke="${INK}" stroke-width="1.2"/>`;
    const gy=wet?cy-4:cy+12;
    g+=`<circle cx="${cx-14}" cy="${gy}" r="8" fill="${PAL.blue}" stroke="${INK}"/><circle cx="${cx+10}" cy="${gy-2}" r="8" fill="${PAL.green}" stroke="${INK}"/>`
      +ln(cx-6,gy,cx+2,gy-2,INK,1.4);
    if(wet){
      [[-28,14],[0,18],[26,12]].forEach(([dx,dy])=>{
        g+=`<circle cx="${cx+dx}" cy="${cy+dy}" r="4.5" fill="${NEWL}" stroke="${BLUE}" stroke-width=".9"/>`
          +ln(cx+dx,cy+dy-4.5,cx+(dx<0?-14:10),gy+6,BLUE,.9,'2 2');
      });
      g+=Tc(cx,y0+116,'Vina-Carb + GCMC H₂O',BLUE,10,'note mid');
    }else{
      g+=Tc(cx,y0+116,'vacuum: no H₂O or lipids',RED,10,'note mid');
    }
    return g;
  };
  let s='', ay;
  if(!n){
    s+=G('a-fade',0,pocket(16,192,16,false))+G('a-fade',.3,pocket(220,192,16,true));
    const A=axes(456,28,162,102,{xr:[0,200],yr:[0,8],xt:[[0,'0'],[100,'100'],[200,'200']],yt:[[0,'0'],[4,'4'],[8,'8']],xlab:'MD time (ns)',ylab:'glycan RMSD (Å)',ydx:26});
    s+=G('a-fade',.6,T(537,18,'3. Explicit-water MD','lab mid f12')+A.s
      +curve(A,t=>1.2+.35*Math.sin(t/14),{col:BLUE,w:2.2})
      +curve(A,t=>1.3+5.8*(1-Math.exp(-t/55))+.3*Math.cos(t/11),{col:RED,w:2,dash:'4 3'})
      +Tc(FX(A.px(196)),FX(A.py(6.1)),'dry artefact',RED,10,'note end halo')
      +Tc(FX(A.px(196)),FX(A.py(2.2)),'water-bridged',BLUE,10,'note end halo'));
    ay=182;
  }else{
    s+=G('a-fade',0,pocket(16,328,12,false))+G('a-fade',.3,pocket(16,328,152,true));
    const A=axes(58,314,272,108,{xr:[0,200],yr:[0,8],xt:[[0,'0'],[100,'100'],[200,'200']],yt:[[0,'0'],[4,'4'],[8,'8']],xlab:'explicit-water MD time (ns)',ylab:'glycan RMSD (Å)',ydx:28});
    s+=G('a-fade',.6,T(180,302,'3. Explicit-water MD (OpenMM / GROMACS)','lab mid f12')+A.s
      +curve(A,t=>1.2+.35*Math.sin(t/14),{col:BLUE,w:2.2})
      +curve(A,t=>1.3+5.8*(1-Math.exp(-t/55))+.3*Math.cos(t/11),{col:RED,w:2,dash:'4 3'})
      +Tc(FX(A.px(196)),FX(A.py(6.1)),'dry artefact drifts',RED,10,'note end halo')
      +Tc(FX(A.px(196)),FX(A.py(2.3)),'water-bridged stable',BLUE,10,'note end halo'));
    ay=478;
  }
  const b=bullets(n?24:30,ay,[
    ['Dry co-folding omits solvent','Implicit-solvent networks place protein backbones and catalytic ions well, yet omit discrete water molecules and native phospholipid bilayers. In polyhydroxylated carbohydrate pockets — such as glycosyltransferases and hydrophilic Wzx flippase lumens — missing structural waters force sugars into direct, unphysical side-chain contacts.'],
    ['Vina-Carb and GCMC hydration','Carbohydrate-tuned docking (Vina-Carb glycosidic χ-torsion energy penalties) combined with grand-canonical Monte Carlo (GCMC) or 3D-RISM water placement restores ordered bridging waters and membrane lipid packing around transmembrane helices.'],
    ['Explicit-water MD validation','All-atom molecular dynamics (OpenMM or GROMACS with GLYCAM and CHARMM36m force fields in explicit TIP3P/OPC water) tests kinetic stability over hundreds of nanoseconds: genuine water-bridged complexes hold low RMSD, whereas dry-docking artefacts rearrange or unbind.']],n?39:80,{d0:.9,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
const S=[
 {p:1,title:'Seeing small',draw:scM1,text:"Microscopy and structural biology answer one question at different scales: what does it look like? The answer depends on resolution, the smallest separation at which two points stay distinct, on contrast, which decides whether anything is visible, and on whether the sample survives being looked at."},
 {p:1,title:'The diffraction limit',draw:scM2,text:"A lens images a point as a blur, because it collects only part of the light that the point scatters. Ernst Abbe showed that two points closer than about half the wavelength divided by the numerical aperture cannot be separated. For visible light that is about 200 nanometres, a fifth of the width of a typical bacterium."},
 {p:2,title:'Light microscopy methods',chips:'msc',draw:scM3,text:"Most bacteria are colourless and nearly transparent, so light microscopes differ mainly in how they create contrast. Pick a method to compare its resolution, what it shows, whether cells can stay alive, and its limitations."},
 {p:2,title:'Finding a centre',chips:'loc',draw:scMl,text:"A blur 200 nanometres wide still has a well-defined centre. The more photons a molecule sends, the better that centre is known. Change the photon count: two molecules 15 nanometres apart merge at a hundred photons and separate cleanly at ten thousand. This is the idea behind localisation microscopy."},
 {p:2,title:'Super-resolution',draw:scM4,text:"Super-resolution gets round the diffraction limit by controlling which molecules shine, or by enlarging the sample. STED silences the edge of the spot, SIM decodes striped light, PALM and STORM find molecules one by one, and MINFLUX finds them with a beam that is dark in the middle. The sharpest methods now approach the size of a single protein."},
 {p:3,title:'Electron microscopy',draw:scM5,text:"Fast electrons have a wavelength more than a hundred thousand times shorter than visible light, so electron microscopes can approach atomic detail. Transmission EM looks through thin sections or stained particles, scanning EM looks at surfaces, and cryo-EM images frozen, unstained samples. Radiation damage, not the lens, is what limits most biological work."},
 {p:3,title:'Cryo-EM and tomography',draw:scM6,text:"Freezing fast enough turns water to glass and keeps molecules in a near-native state. Averaging many copies of a purified complex gives a near-atomic map. Tilting one thinned cell gives a tomogram, and averaging the ribosomes inside it can now reveal a drug bound in place."},
 {p:3,title:'From atoms to cells',draw:scM7,text:"Biological objects span about five orders of magnitude, from atoms to cells. The dashed lines show roughly what each class of method can resolve: the eye stops at a tenth of a millimetre, light at a fifth of a micrometre, and electrons and X-rays reach atoms."},
 {p:4,title:'Atomic structures',draw:scM8,text:"Crystallography still accounts for four in five structures in the archive, but early in 2026 more new entries came from electron microscopy than from X-rays. NMR remains the method for motion in small proteins. The resolution tells you which features in a map you can trust, and it varies from place to place."},
 {p:4,title:'Structure prediction',draw:scM9,text:"AlphaFold2 showed in 2020 that a network trained on known structures can predict many proteins from sequence and its evolutionary record. Its confidence scores matter as much as the model: one for each residue, and one for the error between parts. High confidence is a reason to test a model, not to skip the test."},
 {p:4,title:'Co-folding and affinity',chips:'cof',draw:scMc,text:"The newest models fold proteins together with nucleic acids, ligands and ions, building atoms out of noise. Pick a model to follow its route from input to answer. They are fast and often right, but they can invent order, miss a second state, or place a ligand where chemistry says it cannot bind."},
 {p:4,title:'Beyond dry co-folding: water, glycans and bilayers',draw:scMwet,text:"Dry co-folding networks omit explicit solvent and membrane lipids, a critical gap for polyhydroxylated glycans and membrane flippases whose binding relies on bridging water networks. Hydrated glycan docking followed by explicit-water molecular dynamics distinguishes stable water-mediated complexes from dry-docking artefacts."}];
const CHIPS={msc:{list:MSC.map(m=>m.k),get:()=>mscSel,set:k=>mscSel=k},loc:{list:LOC.map(m=>m.k),get:()=>locSel,set:k=>locSel=k},cof:{list:COF.map(m=>m.k),get:()=>cofSel,set:k=>cofSel=k}};
