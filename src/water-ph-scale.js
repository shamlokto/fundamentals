/*META
{"title":"Water, pH and Scale","eyebrow":"Chemistry and physics of life · an animated primer","h1":"How pH, water, crowding and diffusion shape a cell one micrometre long","parts":["Acids and buffers","Water and pressure","Crowding and diffusion","Physics of the small"],"foot":"Research-grade primer (Pass 2: primary literature and current debates). Values are typical figures rounded for teaching; turgor, water-activity limits and diffusion coefficients inside cells vary between species, growth conditions and methods of measurement.","description":"pH, pKa, buffer capacity and temperature coefficients; pH homeostasis and the proton motive force; water-activity limits; turgor, mechanosensitive channels and compatible solutes; macromolecular crowding and the glass-like cytoplasm; diffusion times, search and the diffusion limit; Reynolds number; surface-to-volume and giant bacteria."}
META*/
/* italic species name inside roman text; no ASCII spaces, so wrap() keeps it whole */
const IT=s=>'<tspan\tfont-style="italic">'+s.replace(/ /g,'\u00A0')+'</tspan>';
const BUF=[['acetate',4.76,'≈ 0','acid media; the uncharged acid crosses membranes and acidifies the cytoplasm'],
 ['MES',6.1,'−0.011','Good’s buffer (1966) for slightly acid work; binds few metals'],
 ['phosphate (pKa₂)',7.2,'−0.003','physiological and cheap, but precipitates Ca²⁺ and Mg²⁺ and is itself a nutrient'],
 ['MOPS',7.2,'≈ −0.013','base of Neidhardt’s 1974 defined medium for enterobacteria'],
 ['HEPES',7.5,'−0.014','cell culture; makes H₂O₂ in light with riboflavin'],
 ['Tris',8.1,'−0.028','molecular biology; a reactive primary amine, and pH 8.0 set at 25 °C is about 8.6 at 4 °C']];
let bufSel=3;
function scW1(n){return introPlate(n,{q:'What do water, pH, crowding and sheer size do to how a microbe works?',
  belief:'A bacterium is about a femtolitre of crowded water held under pressure. pH and free water set its chemistry; crowding slows large things far more than small ones; and at this size diffusion is fast, inertia is irrelevant and surface is plentiful.',
  items:['pH, pKa and buffer capacity','pH homeostasis','Water activity and its limits','Osmotic pressure and turgor','Crowding and the glass-like cytoplasm','Diffusion, search and the diffusion limit','Reynolds number','Surface and volume'],
  art:(cx,cy)=>rodCell2(cx,cy,150,40)+T(cx,cy+4,'≈1 fL of crowded water','note mid f12')+T(cx,cy-56,'pH ≈7.6 inside','note mid f11')+T(cx,cy+66,'turgor: 0.3 to 20 atm','note mid f11')
    +[[-1,0],[1,0]].map(([d])=>arw(cx+d*79,cy,cx+d*108,cy,{w:1.2})).join(''),artH:180});}
function scW2(n){
  const b=BUF[bufSel], pK=b[1];
  const A=n?axes(54,30,280,170,{xr:[2,11],yr:[0,1],xt:[2,4,6,8,10],yt:[[0,'0'],[.5,'½'],[1,'1']],xlab:'pH',ylab:'fraction deprotonated'})
    :axes(70,30,320,200,{xr:[2,11],yr:[0,1],xt:[2,4,6,8,10],yt:[[0,'0'],[.5,'½'],[1,'1']],xlab:'pH',ylab:'fraction deprotonated'});
  const f=p=>1/(1+Math.pow(10,pK-p)), cap=p=>4*f(p)*(1-f(p)), right=pK<=7;
  let s=A.s+`<rect x="${FX(A.px(pK-1))}" y="${A.y}" width="${FX(A.px(pK+1)-A.px(pK-1))}" height="${A.h}" fill="#A9C49A" opacity=".35"/>`;
  s+=G('a-fade',.3,curve(A,cap,{col:'#6A5B47',w:1.3,dash:'5 4'})+curve(A,f,{col:'#2F5276'})+ln(FX(A.px(pK)),A.y,FX(A.px(pK)),A.y+A.h,'#6A5B47',1.2,'4 3')
    +T(FX(A.px(pK)-5),A.y+12,`pKa ${pK}`,'mono end f11 halo')
    +T(FX(A.px(right?pK+1.3:pK-1.3)),FX(A.py(right?0.42:0.3)),n?'capacity':'capacity (dashed)','note '+(right?'start':'end')+' f10 halo'));
  const bx=n?16:410, by=n?A.y+A.h+64:50;
  const note=wrap(b[3],n?50:34);
  s+=G('a-fade',.5,T(bx,by,b[0],'cname start f16')+note.map((l,i)=>T(bx,by+20+i*16,l,'note start f12')).join(''));
  const y2=by+20+note.length*16+8;
  s+=G('a-fade',.6,T(bx,y2,`pKa ${pK} at 25 °C`,'mono start f11')+T(bx,y2+17,`ΔpKa per °C: ${b[2]}`,'mono start f11')
    +box(bx,y2+30,n?328:210,46,'#E7DEC9',4)+Tc(bx+(n?164:105),y2+50,'pH = pKa + log([A⁻]/[HA])','#2F5276',n?12:11,'mono mid','600')+T(bx+(n?164:105),y2+68,'Henderson–Hasselbalch','note mid f11'));
  const qy=n?y2+110:Math.max(y2+104,A.y+A.h+66);
  const q=bullets(n?24:30,qy,[['Within one unit of pKa','A buffer resists pH change best where it is half protonated. Capacity peaks there at 0.58 of the buffer concentration per pH unit and falls to a third of that one unit away; outside pKa ± 1 it does little.'],
    ['Pick by pKa, then by chemistry','Check the temperature coefficient, metal binding, UV absorbance, membrane permeability, reactivity, and whether the organism can eat the buffer.']],n?44:88,{d0:.8,gap:22});
  return {vb:n?slim(q.y-4):wide(q.y-4),s:s+q.s};
}
function scW3(n){
  const o={xr:[0,12],yr:[4,10],xt:[2,4,6,8,10],yt:[5,6,7,8,9],xlab:'external pH',ylab:'cytoplasmic pH'};
  const A=n?axes(54,30,280,180,o):axes(70,30,300,210,o);
  const seg=(x1,y1,x2,y2,dash)=>`<path d="M${FX(A.px(x1))} ${FX(A.py(y1))} L${FX(A.px(x2))} ${FX(A.py(y2))}" stroke="#2F5276" stroke-width="2.6" fill="none" stroke-linecap="round"${dash?` stroke-dasharray="${dash}"`:''}/>`
    +[[x1,y1],[x2,y2]].map(([a,c])=>`<circle cx="${FX(A.px(a))}" cy="${FX(A.py(c))}" r="3" fill="#2F5276"/>`).join('');
  let s=A.s+ln(FX(A.px(4)),FX(A.py(4)),FX(A.px(10)),FX(A.py(10)),'#9A8E78',1,'4 3')+T(FX(A.px(5.1)),FX(A.py(4.4)),'inside = outside','note start f10');
  s+=G('a-fade',.3,seg(1,6.4,4,6.6)+T(FX(A.px(1)),FX(A.py(6.95)),'acidophile','note start f11 halo'));
  s+=G('a-fade',.6,seg(5,7.4,9,7.8)+T(FX(A.px(4.6)),FX(A.py(8.15)),'neutrophile','note start f11 halo'));
  s+=G('a-fade',.9,seg(7.5,7.5,10.5,8.3,'6 4')+T(FX(A.px(9.3)),FX(A.py(7.3)),'alkaliphile','note start f11 halo'));
  const items=[['Neutrophiles','E. coli holds its cytoplasm at pH 7.4–7.8 while the outside ranges from 5 to 9, using K⁺ uptake, cation/proton antiporters such as NhaA and amino-acid decarboxylases. Its glutamate (Gad) system lets it survive pH 2 for hours.'],
   ['Acidophiles','Acidithiobacillus grows at pH 2 with a cytoplasm near 6.5. An inside-positive membrane potential, built with K⁺, and a proton-tight membrane hold back a gradient of more than 10,000-fold.'],
   ['Alkaliphiles','Bacillus pseudofirmus OF4 at pH 10.5 keeps its cytoplasm near 8.3. Na⁺/H⁺ antiporters (Mrp) bring protons in, Na⁺ drives solute uptake and motility, yet its ATP synthase still runs on H⁺.']];
  const b=n?bullets(24,A.y+A.h+60,items,44,{d0:1,gap:22}):bullets(400,48,items,31,{d0:1,gap:20});
  const py=n?b.y:Math.max(b.y,A.y+A.h+56);
  const p=para(n?16:24,py+4,'Why it matters to energy: ΔpH is one term of the proton motive force. In a neutrophile most of the force is electrical; in an acidophile nearly all of it is ΔpH; in an alkaliphile ΔpH is reversed and the membrane potential must carry the whole load. Lines show typical values.',n?50:92,'note start f13',17,1.6);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:s+b.s+p.s};
}
function scW4(n){
  const env=PAL.blue, food=PAL.sand, lim=PAL.gold;
  const items=[[n?'pure water':'pure water',1.0,env,'1.00'],[n?'fresh meat, milk':'fresh meat, milk',0.99,food,'≈0.99'],['sea water',0.98,env,'≈0.98'],
    ['most bacteria stop',0.91,lim,'≈0.91'],[IT(n?'S. aureus':'Staphylococcus aureus')+' stops',0.86,lim,'≈0.86'],['jam',0.80,food,'≈0.80'],
    [n?'saturated brine':'saturated brine: extreme halophiles',0.75,lim,'≈0.75'],['honey, dried fruit',0.6,food,'≈0.6'],
    [IT(n?'A. penicillioides':'Aspergillus penicillioides')+(n?'':' germinates'),0.585,lim,'0.585'],['dried milk',0.25,food,'≈0.2–0.3']];
  const top=para(n?16:24,30,'Water activity, aw, is the vapour pressure of a sample divided by that of pure water: the fraction of water free to take part in reactions and to move into cells.',n?50:92,'lab start f13',17,0);
  const h=hbars(n,n?10:30,top.y+14,n?340:580,items,{max:1,lw:n?140:250,vw:n?58:60});
  const p=para(n?16:24,h.y+12,'Blue bars are waters, sand bars foods, gold bars the limits of growth. Lowering aw by drying, salting or sugaring is among the oldest ways to preserve food; Gram-negative bacteria generally need more free water than Gram-positive ones. Most tolerant organisms accumulate compatible solutes such as glycine betaine, proline, ectoine and trehalose. Extreme halophiles such as Halobacterium and Salinibacter instead fill the cytoplasm with molar KCl and have acidic, salt-dependent proteins. The record, a xerophilic mould germinating at aw 0.585 (2017), took 57 days to show.',n?50:92,'note start f13',17,1.2);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:top.s+h.s+p.s};
}
function scW5(n){
  const cw=n?150:180, y=n?60:70;
  const panel=(x,lab,arrowIn,note)=>{let s=(arrowIn?rodCell2(x,y+40,cw-30,32,{fill:'#DDE7F0'}):rodCell2(x,y+40,cw-30,32,{fill:'none',tint:false,sw:1.2}).replace('/>',' stroke-dasharray="4 3"/>')+rodCell2(x,y+40,cw-62,20,{fill:'#EFE6D2'}))+T(x,y-2,lab,'cname mid f14');
    for(let i=0;i<4;i++){const ax=x-cw/2+30+i*(cw-60)/3;s+=arrowIn?arw(ax,y+98,ax,y+78,{w:1.3,blue:1}):arw(ax,y+76,ax,y+98,{w:1.3});}
    if(!arrowIn)s+=(n?'':T(x+cw/2-6,y+12,'wall','note start f12'))+T(x,y+44,'cytoplasm','note mid f12');
    return s+T(x,y+116,note,'note mid f12');};
  let s=G('a-fade',0,panel(n?92:150,'hypo-osmotic shock',true,n?'water rushes in':'water rushes in; MscS and MscL open'));
  s+=G('a-fade',.4,panel(n?268:470,'hyper-osmotic shock',false,n?'shrinks from wall (dashed)':'water leaves; cytoplasm shrinks and crowds'));
  const b=bullets(n?24:30,y+150,[['Turgor','The cytoplasm is more concentrated than most environments, so water pushes outwards and the wall holds the pressure. Estimates for E. coli run from 0.3 atm (atomic force microscopy, 2011) to about 3 atm; thick-walled Bacillus subtilis holds 10 to 20 atm.'],
   ['Safety valves','On sudden dilution, rising membrane tension opens the mechanosensitive channels MscS and then MscL, the latter only near the point of lysis, and solutes escape within milliseconds. Cells lacking both channels burst.'],
   ['Rebuilding','After a salt upshift E. coli first takes up K⁺ (Trk, Kdp) with glutamate as counter-ion, then replaces them with compatible solutes that do not disturb proteins: imported glycine betaine and proline (ProP, ProU) or trehalose made in the cell.'],
   ['π = cRT','Osmotic pressure rises with total solute concentration: 1 osmol/L is about 24 atmospheres at 25 °C.']],n?44:88,{d0:.8,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function crowdArt(x,y,w,h){
  const r=rnd(11), pts=[]; let s=box(x,y,w,h,'#E4E8D4',6);
  const bx=x+w*0.72, by=y+h*0.36; pts.push([bx,by,21]);
  const place=(rad,nmax,fill,sw)=>{let k=0,c=0;while(c<nmax&&k<6000){k++;const px=x+rad+3+r()*(w-2*rad-6), py=y+rad+3+r()*(h-2*rad-6);
    if(pts.every(q=>Math.hypot(q[0]-px,q[1]-py)>q[2]+rad+1.2)){pts.push([px,py,rad]);c++;s+=`<circle cx="${FX(px)}" cy="${FX(py)}" r="${rad}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;}}};
  place(9,24,LSU,.8); const big=pts.slice();
  /* a small protein's random walk between the large particles */
  let px=x+w*0.2, py=y+h*0.62, d=`M${FX(px)} ${FX(py)}`, k=0, st=0;
  while(st<70&&k<6000){k++;const a=r()*Math.PI*2, qx=px+10*Math.cos(a), qy=py+10*Math.sin(a);
    if(qx>x+6&&qx<x+w-6&&qy>y+6&&qy<y+h-6&&big.every(q=>Math.hypot(q[0]-qx,q[1]-qy)>q[2]+3)){px=qx;py=qy;d+=` L${FX(px)} ${FX(py)}`;st++;}}
  place(2.2,190,'#A9C4DC',.5);
  s+=`<path d="${d}" stroke="#2F5276" stroke-width="1.5" fill="none" stroke-linejoin="round"/><circle cx="${FX(px)}" cy="${FX(py)}" r="3.4" fill="#2F5276"/>`;
  s+=`<circle cx="${FX(bx)}" cy="${FX(by)}" r="15" fill="${PAL.lilac}" stroke="${INK}" stroke-width="1"/><circle cx="${FX(bx)}" cy="${FX(by)}" r="20" fill="none" stroke="#6A5B47" stroke-width="1" stroke-dasharray="3 3"/>`;
  return s;
}
function scW6(n){
  const ax=n?30:24, ay=30, aw=n?300:260, ah=n?160:176;
  let s=G('a-fade',0,crowdArt(ax,ay,aw,ah));
  const ly=ay+ah+18, key=[[LSU,9,'ribosome, ≈20 nm'],['#A9C4DC',2.6,'protein, ≈5 nm: path in blue'],[PAL.lilac,7,'particle above ≈30 nm: caged']];
  key.forEach((e,i)=>{s+=G('a-fade',(.4+i*.2).toFixed(1),`<circle cx="${ax+10}" cy="${ly+i*20-4}" r="${Math.min(e[1],7)}" fill="${e[0]}" stroke="${INK}" stroke-width=".8"/>`+T(ax+24,ly+i*20,e[2],'note start f12'));});
  s+=G('a-fade',1,ln(ax+aw-45,ly+44,ax+aw,ly+44,INK,1.6)+T(ax+aw-22,ly+60,'50 nm','note mid f10'));
  const items=[['300–400 mg/mL','Protein and RNA fill roughly a fifth to a third of the cytoplasm of E. coli (Zimmerman and Trach, 1991): a few million protein molecules and tens of thousands of ribosomes in one femtolitre.'],
    ['Size decides','GFP diffuses at 6–8 µm²/s in the cytoplasm, about a tenth of its speed in water. Objects above about 30 nm, such as plasmids, storage granules and polysomes, behave as if in a glass and are freed mainly by metabolic activity (Parry, 2014).'],
    ['Crowding helps and hurts','Excluded volume favours compact and assembled states and raises effective binding constants, yet it slows encounters. Hyperosmotic shock removes water and can slow GFP more than a hundredfold (Konopka, 2006).']];
  const b=n?bullets(24,ly+92,items,44,{d0:1,gap:22}):bullets(310,46,items,45,{d0:1,gap:20});
  const py=n?b.y:Math.max(b.y,ly+76);
  const p=para(n?16:24,py+4,'Consequences: the nucleoid excludes polysomes, so in E. coli most translation happens at the poles and periphery; starved or energy-depleted cells have a stiffer cytoplasm; and a bacterium that loses water loses mobility before it loses anything else. The drawing is roughly to scale.',n?50:92,'note start f13',17,1.6);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:s+b.s+p.s};
}
const DIF=[['small molecule, water',1000,'a sugar or amino acid in dilute solution'],['GFP, water',87,'a 27 kDa protein in buffer'],['GFP, cytoplasm',7,'the same protein inside E. coli: about a tenth of its speed in water'],['membrane protein',0.1,'a typical protein in the inner membrane; measured values span about 0.02 to 0.2'],['ribosome, cytoplasm',0.04,'translating ribosomes on mRNA in E. coli']];
let difSel=2;
const r2=v=>v>=100?String(Math.round(v/10)*10):String(+v.toPrecision(2));
const fmtT=t=>t<1e-3?r2(t*1e6)+' µs':t<1?r2(t*1e3)+' ms':t<120?r2(t)+' s':t<7200?r2(t/60)+' min':t<1.728e5?r2(t/3600)+' h':t<6.3e7?r2(t/86400)+' days':r2(t/3.156e7)+' years';
function scW7(n){
  const d=DIF[difSel], D=d[1];
  const o={xr:[0.1,1000],yr:[1e-6,1e9],logx:1,logy:1,xt:[[0.1,'0.1'],[1,'1'],[10,'10'],[100,'100'],[1000,'1000']],yt:[[1e-6,'1 µs'],[1e-3,'1 ms'],[1,'1 s'],[3600,'1 h'],[3.156e7,'1 yr']],xlab:'distance (µm, log scale)',ylab:'time (log scale)',ydx:46};
  const A=n?axes(64,30,270,190,o):axes(76,30,300,210,o);
  let s=A.s;
  [[1,'bacterium'],[20,'animal cell']].forEach(g=>{s+=ln(FX(A.px(g[0])),A.y,FX(A.px(g[0])),A.y+A.h,'#9A8E78',1,'4 3')+T(FX(A.px(g[0])+4),A.y+11,g[1],'note start f10 halo');});
  DIF.forEach((e,i)=>{if(i!==difSel)s+=curve(A,x=>x*x/(2*e[1]),{col:'#9A8E78',w:1,dash:'4 3'});});
  s+=G('a-fade',.3,curve(A,x=>x*x/(2*D))+`<circle cx="${FX(A.px(1))}" cy="${FX(A.py(1/(2*D)))}" r="4" fill="#2F5276"/>`);
  s+=T(FX(A.px(1000)-4),FX(A.py(8e-6)),'×10 in distance, ×100 in time','note end f10 halo');
  const bx=n?16:410, by=n?A.y+A.h+64:50, note=wrap(d[2],n?50:34);
  s+=G('a-fade',.5,T(bx,by,d[0],'cname start f16')+note.map((l,i)=>T(bx,by+20+i*16,l,'note start f12')).join(''));
  const y2=by+20+note.length*16+10;
  s+=G('a-fade',.6,T(bx,y2,`D ≈ ${D} µm²/s`,'mono start f12').replace('class="mono','style="fill:#2F5276;font-weight:600" class="mono')
    +[[1,'1 µm'],[10,'10 µm'],[1000,'1 mm']].map((g,i)=>T(bx,y2+22+i*18,`${g[1]}: ≈ ${fmtT(g[0]*g[0]/(2*D))}`,'mono start f12')).join('')
    +T(bx,y2+84,'t ≈ x² / 2D','note start f12'));
  const qy=n?y2+118:Math.max(y2+112,A.y+A.h+66);
  const q=bullets(n?24:30,qy,[['No motors needed','A protein samples a whole bacterium in a fraction of a second, so a cell this small needs no transport machinery inside its cytoplasm. Across a millimetre the same protein would need the best part of a day, which is why large eukaryotic cells use motors and vesicles.'],
    ['Search is slower than travel','At 1 nM there is about one molecule per E. coli cell. A single Lac repressor, spending about 90% of its time sliding on non-specific DNA, needs a few minutes to find its operator (Elf, 2007; Hammar, 2012); cells buy speed with copy number.'],
    ['The diffusion limit','No enzyme can react faster than it meets its substrate: kcat/KM tops out near 10⁸ to 10⁹ per molar per second, as in catalase and triose-phosphate isomerase. The median enzyme manages about 10⁵ (Bar-Even, 2011).']],n?44:88,{d0:.8,gap:22});
  return {vb:n?slim(q.y-4):wide(q.y-4),s:s+q.s};
}
function scW8(n){
  let s='';const cx=n?180:170, y=n?60:70;
  s+=G('a-fade',0,box(cx-(n?150:140),y-30,n?300:280,58,'#E7DEC9',4)+Tc(cx,y-6,'Re = ρ v L / η','#2F5276',n?15:17,'mono mid','600')+T(cx,y+16,'inertial forces ÷ viscous forces','note mid f12'));
  const rows=[['a human swimmer','≈10⁶'],['a goldfish','≈10²'],['a bacterium','≈10⁻⁵']];
  rows.forEach((r,i)=>{s+=G('a-fade',(.4+i*.2).toFixed(1),T(cx-(n?120:110),y+60+i*24,r[0],'lab start f13')+T(cx+(n?120:110),y+60+i*24,r[1],'mono end f13'));});
  const items=[['No coasting','Stop the flagella and a bacterium swimming at 30 µm/s coasts about 0.1 Å, a fraction of an atom, in under a microsecond, as Edward Purcell calculated in 1977.'],
    ['The scallop theorem','With inertia gone, a reciprocal stroke, like opening and closing a hinge, retraces itself and gets nowhere. Swimmers need a non-reciprocal motion, such as a rotating helix or a travelling wave.'],
    ['Outswimming diffusion','Stirring cannot beat diffusion nearby: for a small molecule vL/D is only about 0.03 at 1 µm. To sample a new neighbourhood a cell must travel farther than D/v, about 30 µm, which is roughly one run of a second.']];
  const b=n?bullets(24,y+150,items,44,{d0:1,gap:22}):bullets(350,52,items,36,{d0:1,gap:22});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,y+150)),s:s+b.s};
}
const CELLS=[['Mycoplasma',0.15,1],['Pelagibacter',0.1,1],['E. coli',0.5,1],['yeast',2.5,0],['Epulopiscium',40,1],['Thiomargarita namibiensis',150,1]];
function scW9(n){
  const items=CELLS.map(c=>[(c[2]?IT(n&&c[0].length>14?'T. namibiensis':c[0]):c[0])+` (r ${c[1]} µm)`,Math.min(3/c[1],10),PAL.blue,+(3/c[1]).toPrecision(2)+' µm⁻¹']);
  const top=para(n?16:24,30,'For a sphere, surface area divided by volume is 3/r. Halve the radius and each unit of cytoplasm has twice the membrane through which to feed.',n?50:92,'lab start f13',17,0);
  const h=hbars(n,n?10:30,top.y+14,n?340:580,items,{max:10,lw:n?158:230,vw:n?62:64});
  const p=para(n?16:24,h.y+10,'Values are 3/r for a sphere of the radius shown; bars are capped at 10 µm⁻¹. Diffusion brings nutrients to a sphere in proportion to r while demand grows with r³, so supply per unit of cytoplasm falls as 1/r². Giant bacteria cheat the rule. Thiomargarita namibiensis keeps its cytoplasm as a thin shell around a vacuole; Epulopiscium carries tens of thousands of genome copies near its surface; and the centimetre-long Thiomargarita magnifica (2022) holds more than half a million genome copies, with ribosomes, in membrane-bound compartments called pepins.',n?50:92,'note start f13',17,1);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:top.s+h.s+p.s};
}
const S=[
 {p:1,title:'Small, wet and crowded',draw:scW1,text:"Before metabolism or genetics, a microbe is a physical object: a tiny bag of crowded water under pressure. Acid–base chemistry sets the charge on every protein and metabolite, water availability sets whether anything can grow, crowding sets how fast large things move, and size sets which physical forces matter."},
 {p:1,title:'pH, pKa and buffers',chips:'buf',draw:scW2,text:"A weak acid is half dissociated when the pH equals its pKa, and its buffer capacity, the dashed curve, peaks at that point and fades within about one pH unit. Pick a buffer to see its useful range, how far its pKa drifts with temperature, and the practical reasons one is chosen over another for a growth medium or an enzyme assay."},
 {p:1,title:'Holding the inside steady',draw:scW3,text:"Bacteria keep their cytoplasmic pH within a narrow band whatever the outside does, which is why each line on the plot is so much flatter than the diagonal. Neutrophiles, acidophiles and alkaliphiles each set a different internal pH and use different ion transporters to defend it, and the pH difference across the membrane adds to, or subtracts from, the proton motive force."},
 {p:2,title:'Water activity',draw:scW4,text:"What matters for growth is not how much water there is but how much is free. Water activity falls as salt or sugar binds water, and every organism has a limit below which it cannot grow. Food preservation exploits those limits; halophiles and xerophilic moulds push them furthest, down to a water activity of about 0.585."},
 {p:2,title:'Osmotic pressure and turgor',draw:scW5,text:"Water moves towards higher solute concentration. Because the cytoplasm is concentrated, bacteria are inflated against their walls by turgor pressure, although how large that pressure is remains surprisingly uncertain. Sudden changes in the outside concentration are dangerous, and cells answer with mechanosensitive channels, potassium uptake and compatible solutes."},
 {p:3,title:'A crowded cytoplasm',draw:scW6,text:"The cytoplasm is not a dilute solution. Protein and RNA at three to four hundred milligrams per millilitre leave small molecules and single proteins free to diffuse, but particles larger than about thirty nanometres are caged by their neighbours, as in a glass, and move mostly when metabolism stirs the cell. Crowding also shifts binding equilibria, so numbers measured in dilute buffer do not carry over unchanged."},
 {p:3,title:'Diffusion and time',chips:'dif',draw:scW7,text:"Molecules wander by diffusion, and the time to cover a distance grows with its square, which is the slope of two on this log–log plot. Pick what is moving to see how long one micrometre, ten micrometres and a millimetre take. Inside a bacterium diffusion is fast enough to mix the whole cell in a fraction of a second, but finding one specific site, or one substrate molecule, still sets hard limits."},
 {p:4,title:'Life at low Reynolds number',draw:scW8,text:"The Reynolds number compares inertia with viscosity. For a swimming bacterium it is about one hundred-thousandth, so there is no gliding: motion stops the instant the motor does. Edward Purcell’s 1977 paper showed why that forces bacteria to swim with rotating helices rather than strokes, and why they swim at all: not to stir their food, but to outrun diffusion and reach somewhere new."},
 {p:4,title:'Surface and volume',draw:scW9,text:"Everything a cell eats and excretes crosses its surface, while what it needs scales with its volume. Small cells have the most surface per unit volume, one reason most bacteria are tiny. The rare giant bacteria survive by keeping their active cytoplasm in a thin layer near the surface and by carrying thousands of genome copies."}];

const CHIPS={buf:{list:BUF.map(b=>b[0]),get:()=>bufSel,set:k=>bufSel=k},dif:{list:DIF.map(d=>d[0]),get:()=>difSel,set:k=>difSel=k}};
