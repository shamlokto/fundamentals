/*META
{"title":"Energy and Redox","eyebrow":"Chemistry of life · an animated primer","h1":"How free energy, redox potential and ion gradients decide what a cell can do","parts":["Free energy","Redox","Membranes and bifurcation","Small margins"],"foot":"Research-grade primer (Pass 2: primary literature and current debates). Potentials are standard biochemical values (pH 7, 25 °C) rounded as usually tabulated; values inside cells shift with concentrations, as the Nernst, proton-motive-force and syntrophy plates show.","description":"ΔG°′ and mass-action ratios, group-transfer potential and ATP, Nernst potentials and an interactive electron tower, flavins, quinones and iron–sulfur clusters, the proton motive force and c-ring gearing, flavin-based electron bifurcation, and syntrophy at the thermodynamic limit."}
META*/
const RT=2.48, F=96.485, sg=v=>(v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(2);
const DONC='#4F7A3F', ACCC='#2F5276';   /* donor green, acceptor blue: red is kept for inhibition and loss */
const COUPLES=[
 {k:'CO2/glucose',ox:'CO₂',red:'glucose',E:-0.43},
 {k:'2H+/H2',ox:'2H⁺',red:'H₂',E:-0.41},
 {k:'Fd',ox:'Fd ox',red:'Fd red',E:-0.41},
 {k:'NAD/NADH',ox:'NAD⁺',red:'NADH',E:-0.32},
 {k:'CO2/acetate',ox:'CO₂',red:'acetate',E:-0.29},
 {k:'S0/H2S',ox:'S⁰',red:'H₂S',E:-0.27},
 {k:'CO2/CH4',ox:'CO₂',red:'CH₄',E:-0.24},
 {k:'SO4/H2S',ox:'SO₄²⁻',red:'H₂S',E:-0.22},
 {k:'fum/succ',ox:'fumarate',red:'succinate',E:0.03},
 {k:'NO3/NO2',ox:'NO₃⁻',red:'NO₂⁻',E:0.42},
 {k:'NO2/NH4',ox:'NO₂⁻',red:'NH₄⁺',E:0.34},
 {k:'NO3/N2',ox:'NO₃⁻',red:'N₂',E:0.74},
 {k:'Fe3/Fe2',ox:'Fe³⁺',red:'Fe²⁺ (pH 2)',E:0.77},
 {k:'O2/H2O',ox:'½O₂',red:'H₂O',E:0.82}];
const CP=Object.fromEntries(COUPLES.map(c=>[c.k,c]));
function tower(n,x,y,h,hiD,hiA){
  const ey=E=>y+(E+0.5)/1.4*h; let s='';
  s+=`<rect x="${x}" y="${y}" width="${n?18:22}" height="${h}" fill="url(#csg)" stroke="${INK}"/>`;
  [-0.4,-0.2,0,0.2,0.4,0.6,0.8].forEach(v=>{s+=ln(x-4,FX(ey(v)),x,FX(ey(v)),'#6A5B47')+T(x-7,FX(ey(v)+3.5),(v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(1),'note end f10');});
  s+=`<text transform="translate(${x-(n?34:38)} ${y+h/2}) rotate(-90)" class="note mid f11">E°′ (volts)</text>`;
  const used=[];
  COUPLES.forEach(c=>{let yy=ey(c.E);while(used.some(u=>Math.abs(u-yy)<13))yy+=13;used.push(yy);
    const hi=c.k===hiD||c.k===hiA, col=c.k===hiD?DONC:c.k===hiA?ACCC:'#3A2E22';
    s+=ln(x+(n?18:22),FX(ey(c.E)),x+(n?30:38),FX(yy),hi?col:'#9A8E78',hi?1.6:.8)
      +T(x+(n?34:42),FX(yy+4),`${c.ox}/${c.red}`,(hi?'lab':'note')+' start '+(n?'f10':'f11')+' halo').replace('class="','style="fill:'+col+'" class="');});
  return {s,ey};
}
/* ---- plates ---- */
function scE1(n){return introPlate(n,{q:'Why can some reactions power a cell, some only with a partner, and others not at all?',
  belief:'Every organism, from a soil chemolithotroph to a human cell, lives by moving electrons from a donor to an acceptor and capturing part of the energy released. Three currencies carry it: the free energy of ATP hydrolysis, the redox potential of carriers such as NADH and ferredoxin, and the ion gradient across a membrane.',
  items:['ΔG°′, Q and distance from equilibrium','Group-transfer potential and ATP','Nernst potentials and the electron tower','Flavins, quinones and iron–sulfur clusters','Proton motive force and c-ring gearing','Flavin-based electron bifurcation','Syntrophy at the thermodynamic limit'],
  art:(cx,cy)=>{const top=cy-80,bot=cy+80;return `<rect x="${cx-12}" y="${top}" width="24" height="${bot-top}" fill="url(#csg)" stroke="${INK}"/>`
    +T(cx+22,top+8,'NADH','lab start f13')+T(cx+22,top+24,'−0.32 V','note start f11')+T(cx+22,bot-14,'O₂','lab start f13')+T(cx+22,bot+2,'+0.82 V','note start f11')
    +arw(cx-30,top+10,cx-30,bot-14,{w:2.6,blue:1})+T(cx-38,cy+4,'e⁻','mono end f13')+T(cx,bot+26,'−220 kJ/mol per 2 e⁻','note mid f11');},artH:200});}

function scE2(n){
  let s='',y=30;
  const eq=[['ΔG = ΔH − TΔS','A reaction can run only if the free-energy change is negative. Heat released and entropy gained both count.'],
    ['ΔG = ΔG°′ + RT ln Q','The actual ΔG depends on Q, the ratio of products to reactants as they are now, not on the standard value alone.'],
    ['ΔG = RT ln (Q / K′)','Since ΔG°′ = −RT ln K′, what drives a reaction is its distance from equilibrium. At Q = K′ it stops.']];
  const c=cards(n,eq.map(e=>[e[0],e[1]]),{y:20,cols:3,cw:6.6});s+=c.s;y=c.y+16;
  const rows=[['10⁵','−28.5','pyruvate kinase, K′ ≈ 3 × 10⁵: one-way in the cell'],['10³','−17.1','hexokinase, K′ ≈ 850'],['1','0','phosphoglucose isomerase, K′ ≈ 0.5: freely reversible'],['10⁻³','+17.1','aldolase, K′ ≈ 10⁻⁴ M: runs forward because Q is kept lower still']];
  const t=wtable(n,['K′','ΔG°′ (kJ/mol)','A glycolytic example'],rows,n?[[16,6],[62,8],[150,28]]:[[40,10],[140,14],[290,46]],{y0:y,d0:.6});
  s+=t.s;
  const p=para(n?16:24,t.y+14,'Each tenfold change in K′, or in Q, is worth 5.7 kJ/mol at 25 °C (2.303 RT). ΔG°′ is defined at pH 7 with every other solute at 1 M, so it locates equilibrium, not the cell. Steps with Q close to K′ are reversible and carry flux either way; steps with Q far below K′ are the committed, regulated ones. Enzymes lower the barrier and set the rate but cannot change ΔG.',n?50:92,'note start f13',17,1.2);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:s+p.s};
}
function scE3(n){
  const nodes={g:{x:n?70:110,y:60,w:n?100:120,t:'glucose + Pi'},g6:{x:n?290:520,y:60,w:n?100:140,t:'glucose-6-P'},
    atp:{x:n?70:110,y:170,w:n?100:120,t:'ATP',f:PAL.gold},adp:{x:n?290:520,y:170,w:n?100:140,t:'ADP + Pi',f:PAL.gold}};
  let s=G('a-fade',0,flow(nodes,[['g','g6','+13.8 kJ/mol|alone: does not go'],['atp','adp','−30.5 kJ/mol',{side:-1}]]));
  s+=G('a-fade',.8,`<rect x="${n?8:24}" y="215" width="${n?344:592}" height="40" rx="4" fill="#E7DEC9" stroke="${INK}"/>`+T(n?180:320,240,n?'coupled by hexokinase: −16.7 kJ/mol':'Coupled on one enzyme (hexokinase): +13.8 − 30.5 = −16.7 kJ/mol, so it goes','lab mid '+(n?'f12':'f14')));
  s+=G('a-fade',1,T(n?16:24,284,n?'ΔG°′ of hydrolysis (kJ/mol)':'Phosphoryl-transfer potential: ΔG°′ of hydrolysis (kJ/mol)','cname start f14'));
  const L=[['phosphoenolpyruvate',61.9,CAT[0],'−61.9'],['1,3-bisphosphoglycerate',49.3,CAT[0],'−49.3'],['acetyl phosphate',43.1,CAT[0],'−43.1'],
    ['ATP → ADP + Pi',30.5,PAL.gold,'−30.5'],['glucose 6-phosphate',13.8,CAT[5],'−13.8'],['glycerol 3-phosphate',9.2,CAT[5],'−9.2']];
  const hb=hbars(n,n?10:30,296,n?340:560,L,{max:65,lw:n?150:200});
  const b=bullets(n?24:30,hb.y+24,[['ATP sits in the middle','Substrate-level phosphorylation uses donors above ATP (phosphoenolpyruvate, 1,3-bisphosphoglycerate, acetyl phosphate); ATP then phosphorylates acceptors below it. The two reactions share an intermediate on one enzyme, so their ΔG values add. The ladder ranks group-transfer potential, not “bond energy”.'],
    ['In a living cell','Glucose-grown E. coli holds ATP near 10 mM and ADP near 0.6 mM. With millimolar phosphate, hydrolysis is worth about −45 to −50 kJ/mol rather than the standard −30.5: the cell keeps the reaction some eight orders of magnitude away from equilibrium, and that distance is the usable energy.']],n?44:88,{d0:1.4,gap:24});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+hb.s+b.s};
}
function scE4(n){
  let s='';const L=n?16:24;
  s+=G('a-fade',0,n?T(L,30,'Each redox couple has a','cname start')+T(L,52,'standard potential, E°′','cname start'):T(L,34,'Each redox couple has a standard potential, E°′','cname start'));
  const hx=n?[180,180]:[170,470], hy=n?[74,134]:[54,54], bw=n?328:240, dy=n?80:0;
  s+=G('a-fade',.3,box(hx[0]-bw/2,hy[0],bw,52,'#EFE6D2',4)+Tc(hx[0],hy[0]+22,'NAD⁺ + 2H⁺ + 2e⁻ → NADH + H⁺','#3A2E22',n?9.5:12,'mono mid','600')+T(hx[0],hy[0]+42,'E°′ = −0.32 V: a good donor','note mid f11')
    +box(hx[1]-bw/2,hy[1],bw,52,'#EFE6D2',4)+Tc(hx[1],hy[1]+22,'½O₂ + 2H⁺ + 2e⁻ → H₂O','#3A2E22',n?9.5:12,'mono mid','600')+T(hx[1],hy[1]+42,'E°′ = +0.82 V: a good acceptor','note mid f11'));
  s+=G('a-fade',.8,`<rect x="${n?8:60}" y="${128+dy}" width="${n?344:520}" height="${n?72:60}" rx="4" fill="#E7DEC9" stroke="${INK}"/>`
    +Tc(n?180:320,152+dy,'ΔG°′ = −nF ΔE°′','#2F5276',n?14:16,'mono mid','600')
    +T(n?180:320,174+dy,n?'= −2 × 96.5 × (0.82 − (−0.32))':'= −2 × 96.5 kJ/(mol·V) × (+0.82 − (−0.32) V) = −220 kJ/mol','note mid f13')+(n?T(180,192+dy,'= −220 kJ/mol','note mid f13'):''));
  const b=bullets(n?24:30,n?312:222,[['Electrons flow downhill','Electrons move spontaneously from the couple with the more negative potential to the one with the more positive potential. A 0.1 V step with two electrons is worth about 19 kJ/mol; Faraday’s constant converts volts into kJ per mole.'],
    ['Nernst: ratios move the potential','E′ = E°′ + (59 mV / n) log([ox]/[red]) at 25 °C. Each tenfold change in the ratio shifts a two-electron couple by about 30 mV and a one-electron couple by 59 mV.'],
    ['One E°′, two pools','NAD⁺ and NADP⁺ share E°′ = −0.32 V, but glucose-grown E. coli keeps NAD about 30:1 oxidised (E′ near −0.28 V, ready to accept electrons from catabolism) and NADP tens to one reduced (near −0.37 V, ready to donate to biosynthesis).'],
    ['Protons count too','A couple that takes up one H⁺ per electron falls by 59 mV per pH unit: 2H⁺/H₂ is 0 V at pH 0 and −0.41 V at pH 7.']],n?44:88,{d0:1.2,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
const PAIRS=[['H₂ + O₂','2H+/H2','O2/H2O','Knallgas bacteria such as Cupriavidus'],['NADH + O₂','NAD/NADH','O2/H2O','aerobic respiration'],['NADH + NO₃⁻','NAD/NADH','NO3/NO2','nitrate respiration in E. coli'],['NADH + fumarate','NAD/NADH','fum/succ','fumarate respiration: a small step'],['H₂ + SO₄²⁻','2H+/H2','SO4/H2S','sulfate reducers such as Desulfovibrio'],['H₂ + CO₂ → CH₄','2H+/H2','CO2/CH4','methanogens: about half an ATP per CH₄'],['H₂ + CO₂ → acetate','2H+/H2','CO2/acetate','acetogens such as Acetobacterium woodii'],['Fd red + NAD⁺','Fd','NAD/NADH','the Rnf complex: a small step that pumps Na⁺ or H⁺'],['CH₄ + SO₄²⁻','CO2/CH4','SO4/H2S','anaerobic methane oxidation: about −17 kJ per CH₄, shared by two partners'],['H₂S + O₂','SO4/H2S','O2/H2O','sulfur oxidisers such as Beggiatoa'],['NH₄⁺ + O₂','NO2/NH4','O2/H2O','ammonia oxidisers such as Nitrosomonas'],['Fe²⁺ + O₂','Fe3/Fe2','O2/H2O','acidophilic iron oxidisers: a tiny gap']];
let pairSel=1;
function scE5(n){
  const p=PAIRS[pairSel], D=CP[p[1]], A=CP[p[2]], dE=A.E-D.E, dG=-2*F*dE;
  const tx=n?60:80, ty=24, th=n?320:350;
  const t=tower(n,tx,ty,th,p[1],p[2]);
  let s=G('a-fade',0,t.s);
  s+=G('a-fade',.4,`<path d="M${tx+(n?9:11)} ${FX(t.ey(D.E)+4)} V${FX(t.ey(A.E)-6)}" stroke="${ACCC}" stroke-width="3" fill="none" marker-end="url(#ahb)" opacity=".85"/>`);
  const bx=n?16:360, by=n?ty+th+34:60;
  const sub=wrap(p[3],n?50:38);
  s+=G('a-fade',.6,T(bx,by,p[0],'cname start f16')+sub.map((l,i)=>T(bx,by+22+i*16,l,'note start f12')).join(''));
  const b2=by+(sub.length-1)*16;
  s+=G('a-fade',.6,T(bx,b2+52,'donor','mono start f11').replace('class="','style="fill:'+DONC+';font-weight:600" class="')+T(bx+70,b2+52,`${D.ox}/${D.red}`,'lab start f13')
    +T(bx,b2+70,'acceptor','mono start f11').replace('class="','style="fill:'+ACCC+';font-weight:600" class="')+T(bx+70,b2+70,`${A.ox}/${A.red}`,'lab start f13')
    +T(bx,b2+100,`ΔE°′ = ${sg(A.E)} − (${sg(D.E)}) = ${dE.toFixed(2)} V`,'mono start f12')
    +T(bx,b2+122,`ΔG°′ ≈ −${Math.abs(dG).toFixed(0)} kJ per 2 e⁻`,'mono start f13').replace('class="mono','style="fill:#2F5276;font-weight:600" class="mono'));
  const nATP=Math.max(0,-dG/50);
  s+=G('a-fade',.8,T(bx,b2+150,dG<0?`room for about ${nATP.toFixed(1)} ATP at ≈50 kJ each, at best`:'no energy available','note start f12'));
  const H=n?b2+170:Math.max(b2+170,ty+th+36);
  const q=para(n?16:24,H+6,'Reading the tower: any donor can feed any acceptor below it, and the further the electrons fall, the more energy is released. These are standard values. Real margins differ because concentrations shift each potential (reduced ferredoxin sits near −0.5 V in cells, not −0.41 V) and because no machine is perfectly efficient.',n?50:92,'note start f13',17,1);
  return {vb:n?slim(q.y+6):wide(q.y+8),s:s+q.s};
}
function fesChart(n,y){
  const lx=n?130:214, x0=lx+8, w=(n?340:596)-x0, V=v=>x0+(v+0.7)/1.2*w;
  const R=[['[2Fe–2S] ferredoxin',-0.45,-0.15,CAT[0]],['[4Fe–4S] ferredoxin',-0.65,-0.25,CAT[0]],['Rieske [2Fe–2S]',-0.15,0.40,CAT[2]],['HiPIP [4Fe–4S]',0.10,0.45,CAT[2]]];
  let s=G('a-fade',.6,T(n?16:24,y,n?'Fe–S clusters span over a volt':'Iron–sulfur clusters: one chemistry, more than a volt of range','cname start f14')); y+=14;
  R.forEach((r,i)=>{const yy=y+i*24; s+=G('a-fade',(.7+i*.12).toFixed(2),T(lx,yy+12,r[0],'lab end f11')+box(FX(V(r[1])),yy,FX(V(r[2])-V(r[1])),15,r[3],3));});
  const ay=y+R.length*24+2;
  s+=ln(x0,ay,x0+w,ay,'#6A5B47',1.3);
  [-0.6,-0.4,-0.2,0,0.2,0.4].forEach(v=>{s+=ln(FX(V(v)),ay,FX(V(v)),ay+4,'#6A5B47')+T(FX(V(v)),ay+16,(v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(1),'note mid f10');});
  s+=T(FX(x0+w/2),ay+32,'E°′ (volts)','note mid f12');
  return {s,y:ay+50};
}
function scE6(n){
  const rows=[['NAD(P)H','−0.32','soluble hydride (2 e⁻) carrier: NADH feeds chains, NADPH feeds biosynthesis'],
    ['Ferredoxin','≈ −0.4','iron–sulfur protein, 1 e⁻ per cluster; reduces N₂, CO₂ and H⁺. Flavodoxin stands in when iron is scarce'],
    ['Flavins (FAD, FMN)','≈ −0.2, tuned by protein','take 2 e⁻ and give them up one at a time: the adaptor between hydride donors and metal centres'],
    ['Menaquinone','−0.07','membrane 2 e⁻ + 2 H⁺ carrier of anaerobic chains and Gram-positives'],
    ['Ubiquinone','+0.11','membrane carrier of aerobic Gram-negatives and mitochondria'],
    ['Cytochrome c','+0.25','haem protein; 1 e⁻ at a time'],
    ['O₂ / H₂O','+0.82','terminal acceptor of aerobic respiration']];
  const t=wtable(n,['Carrier','E°′ (V)','Role'],rows,n?[[16,11],[100,10],[176,24]]:[[30,18],[190,16],[320,42]],{y0:30});
  const f=fesChart(n,t.y+18);
  const p=para(n?16:24,f.y+6,'Chains arrange carriers in order of rising potential, so each hand-off is downhill; quinones carry 2 H⁺ with their 2 e⁻, which is how some steps move protons across the membrane. In iron–sulfur proteins the protein, not the metal, sets the potential: all-cysteine ferredoxins are strong reductants, while two histidine ligands (Rieske) or use of a higher oxidation state (HiPIP) raise the same clusters by more than half a volt. Electrons tunnel between centres placed less than about 14 Å apart.',n?50:92,'note start f13',17,1);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+f.s+p.s};
}
function scE9(n){
  const W=n?360:640, x1=n?12:40, x2=W-x1, my=100, h=18, P=n?[130,215,300]:[290,420,550];
  const names=n?['e⁻ chain','ATP synthase','motor']:['respiratory chain','ATP synthase','motor, symporter'];
  const below=n?['NADH → O₂','ADP → ATP','work']:['NADH → O₂','ADP + Pi → ATP','rotation, uptake'];
  let s=G('a-fade',0,membraneBand(x1,x2,my,h,{sides:n?['outside (+)','cytoplasm (−)']:['outside: positive, acidic','cytoplasm: negative, alkaline'],sideX:x1+4}));
  P.forEach((cx,i)=>{const up=i===0;
    s+=G('a-pop',(.3+i*.3).toFixed(1),box(cx-18,my-12,36,h+24,i===0?PAL.teal:i===1?PAL.gold:PAL.lilac,6)
      +(up?arw(cx,my+h+26,cx,my-28,{w:1.8}):arw(cx,my-30,cx,my+h+24,{w:1.8,blue:1}))
      +T(cx+8,my-20,'H⁺','mono start f12 halo')+T(cx,my-44,names[i],'lab mid f12')+T(cx,my+h+46,below[i],'note mid f12'));});
  const ey=my+h+66;
  s+=G('a-fade',1.3,box(n?8:60,ey,n?344:520,n?70:54,'#E7DEC9',4)+Tc(W/2,ey+22,'Δp = Δψ − (2.303 RT/F) ΔpH','#2F5276',n?13:15,'mono mid','600')
    +(n?T(180,ey+42,'≈ Δψ − 59 mV × ΔpH at 25 °C','note mid f12')+T(180,ey+58,'(the “ΔpH term”); both pull H⁺ inward','note mid f12')
       :T(320,ey+42,'≈ Δψ − 59 mV × ΔpH at 25 °C (the “ΔpH term”); inside negative and alkaline, so both pull H⁺ inward','note mid f12')));
  const rows=[['Neutrophile','E. coli','−135 + (−35) = −170','10 → 3.3 H⁺'],['Alkaliphile','Bacillus pseudofirmus OF4','−180 + (+130) = −50','13 → 4.3 H⁺'],
    ['Chloroplast','spinach thylakoid','−30 + (−150) = −180','14 → 4.7 H⁺'],['Mitochondrion','bovine','−150 + (−60) = −210','8 → 2.7 H⁺'],
    ['Na⁺ anaerobe','Ilyobacter tartaricus','a Na⁺ gradient instead','11 → 3.7 Na⁺']];
  const t=n?wtable(n,['System','Δψ + ΔpH = Δp (mV)','c → ions'],rows.map(r=>[r[0],r[1]+': '+r[2],r[3]]),[[10,13],[104,23],[258,12]],{y0:ey+100,R:354,d0:1.5})
    :wtable(n,['System','Example','Δψ + ΔpH = Δp (mV)','c ring → ions/ATP'],rows,[[30,14],[150,26],[322,24],[478,16]],{y0:ey+84,R:620,d0:1.5});
  const b=bullets(n?24:30,t.y+22,[['One proton is a small coin','At Δp ≈ −170 mV a proton moving inward releases F·Δp ≈ 16 kJ/mol, so ATP at about −48 kJ/mol needs at least three. The c-ring sets the gear ratio: one turn makes 3 ATP and carries one ion per c subunit, hence 10/3 = 3.3 H⁺ per ATP in E. coli.'],
    ['Gearing follows the niche','Large rings make ATP from a weak force at a higher ion cost; the c₈ ring of animal mitochondria is the cheapest known. Even c₁₃ looks too small for the −50 mV bulk force of the alkaliphile, a long-standing puzzle usually explained by protons travelling along the membrane surface.'],
    ['Many producers, many users','Respiration, photosynthesis, Rnf and decarboxylases build the gradient; ATP synthase, flagellar motors, symporters and reverse electron flow spend it. The whole membrane shares one account.']],n?44:88,{d0:1.9,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+t.s+b.s};
}
function scE10(n){
  const N=n?{nadh:{x:66,y:128,w:104,t:'2 NADH',sub:'E°′ −0.32 V'},fad:{x:262,y:128,w:156,t:'bifurcating FAD',sub:'Bcd–EtfAB complex',f:PAL.gold},
      fd:{x:262,y:42,w:156,t:'ferredoxin',sub:'E°′ −0.41 V: uphill',f:CAT[0]},cro:{x:262,y:222,w:156,t:'crotonyl-CoA →|butyryl-CoA',sub:'E°′ −0.01 V: downhill',f:CAT[5]}}
    :{nadh:{x:86,y:128,w:116,t:'2 NADH',sub:'E°′ −0.32 V'},fad:{x:306,y:128,w:160,t:'bifurcating FAD',sub:'Bcd–EtfAB complex',f:PAL.gold},
      fd:{x:530,y:50,w:164,t:'ferredoxin',sub:'E°′ −0.41 V: uphill',f:CAT[0]},cro:{x:530,y:210,w:164,t:'crotonyl-CoA →|butyryl-CoA',sub:'E°′ −0.01 V: downhill',f:CAT[5]}};
  const E=n?[['nadh','fad','2 e⁻ each',{side:-1}],['fad','fd','1 e⁻ per NADH',{blue:1,side:-1}],['fad','cro','1 e⁻ per NADH',{side:1}]]
    :[['nadh','fad','hydride:|2 e⁻ each',{side:-1}],['fad','fd','1 e⁻ per NADH',{blue:1,side:-1}],['fad','cro','1 e⁻ per NADH',{side:1}]];
  let s=G('a-fade',0,flow(N,E));
  const by=n?270:262;
  s+=G('a-fade',.8,box(n?8:24,by,n?344:592,n?56:36,'#E7DEC9',4)
    +(n?T(180,by+22,'uphill +17 kJ, downhill −60 kJ per 2 e⁻','lab mid f12')+T(180,by+42,'net ≈ −42 kJ/mol: the pair runs','lab mid f12')
       :T(320,by+23,'Uphill +17 kJ, downhill −60 kJ per 2 e⁻: net ≈ −42 kJ/mol, so the coupled pair runs','lab mid f13')));
  const b=bullets(n?24:30,by+(n?90:70),[['A flavin splits the pair','A hydride from NADH reduces a flavin, and its two electrons leave separately: one to a high-potential acceptor, one to low-potential ferredoxin. Overall, 2 NADH + ferredoxin + crotonyl-CoA give 2 NAD⁺ + reduced ferredoxin + butyryl-CoA. First shown in 2008 for the butyryl-CoA dehydrogenase–EtfAB complex of Clostridium kluyveri.'],
    ['Why cells want it','Reduced ferredoxin, near −0.5 V in the cell, is the strongest common reductant. The membrane complex Rnf lets it reduce NAD⁺ while pumping Na⁺ or H⁺ (Acetobacterium woodii, 2010), and Ech lets it reduce H⁺ to H₂. Fermenters thereby gain an ion gradient without a respiratory chain.'],
    ['The same trick elsewhere','Mitchell’s Q cycle (1975) bifurcates at a quinol: one electron to the Rieske cluster, one to haem b of the bc₁ complex. Methanogens bifurcate from H₂ with MvhADG–HdrABC (2011), NfnAB makes NADPH, and some hydrogenases run it backwards to release H₂ (confurcation, Thermotoga maritima, 2009).']],n?44:88,{d0:1.2,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scE7(n){
  const A=n?axes(54,40,276,170,{xr:[-6,0],yr:[-50,20],xt:[[-6,'10⁻⁶'],[-4,'10⁻⁴'],[-2,'10⁻²'],[0,'1']],yt:[-40,-20,0,20],xlab:'H₂ partial pressure (atm)',ylab:'ΔG (kJ/mol)'})
    :axes(70,40,300,200,{xr:[-6,0],yr:[-50,20],xt:[[-6,'10⁻⁶'],[-4,'10⁻⁴'],[-2,'10⁻²'],[0,'1']],yt:[-40,-20,0,20],xlab:'H₂ partial pressure (atm)',ylab:'ΔG (kJ/mol)'});
  const f=v=>9.6+2*RT*Math.log(10)*v;
  let s=A.s+ln(A.px(-6),FX(A.py(0)),A.px(0),FX(A.py(0)),'#9A8E78',1,'4 3')+`<rect x="${A.px(-6)}" y="${FX(A.py(-20))}" width="${FX(A.px(0)-A.px(-6))}" height="${FX(A.py(-50)-A.py(-20))}" fill="#A9C49A" opacity=".35"/>`;
  s+=G('a-fade',.4,curve(A,f,{col:'#2F5276',from:-5.2})+T(FX(A.px(-1.6)),FX(A.py(8)),'ethanol → acetate + 2H₂','note end f11 halo'));
  s+=T(FX(A.px(-0.1)),FX(A.py(-46)),n?'ΔG below about −20: livable':'ΔG below about −20: enough to live on','note end f11');
  s+=G('a-fade',.8,`<circle cx="${FX(A.px(-4))}" cy="${FX(A.py(f(-4)))}" r="4" fill="#2F5276"/>`+T(FX(A.px(-4)+8),FX(A.py(f(-4))+4),n?'10⁻⁴ atm: −36':'10⁻⁴ atm H₂: ΔG ≈ −36','note start f11 halo'));
  const items=[['Unfavourable alone','At 1 atm H₂, ethanol + H₂O → acetate + 2H₂ has ΔG°′ ≈ +9.6 kJ/mol.'],
    ['A partner pulls it','A methanogen holds H₂ near 10⁻⁴ atm (10 Pa), so ΔG falls to about −36 kJ/mol. This is syntrophy by interspecies hydrogen transfer.'],
    ['The smallest quantum','Each partner lives on about −20 kJ/mol per reaction: a third of an ATP, or one ion across the membrane.']];
  const b=n?bullets(24,A.y+A.h+60,items,44,{d0:1,gap:22}):bullets(400,52,items,30,{d0:1,gap:22});
  const py=n?b.y:Math.max(b.y,A.y+A.h+56);
  const p=para(n?16:24,py+4,'The classic case was “Methanobacillus omelianskii”, an ethanol-to-methane culture shown in 1967 to be two organisms. Schink’s 1997 accounting set the minimum near −20 kJ/mol, and some field measurements suggest less. Not all partners trade H₂ or formate: Geobacter co-cultures (2010) pass electrons directly through outer-surface cytochromes and conductive protein filaments.',n?50:92,'note start f13',17,1.6);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:s+b.s+p.s};
}
function scE8(n){
  const items=[['Respiration','Electrons from a donor pass down a membrane chain to an external acceptor such as O₂, nitrate, fumarate or sulfate. E. coli moves between 2 and 8 H⁺ per NADH, depending on which dehydrogenase and oxidase it uses; ATP synthase spends them.'],
   ['Fermentation','No external acceptor: an organic intermediate is reduced to regenerate NAD⁺. ATP comes from substrate-level phosphorylation, typically 2 to 4 per glucose, sometimes topped up by ferredoxin-driven ion pumping (Rnf, Ech).'],
   ['Chemolithotrophy','The donor is inorganic: H₂, H₂S, NH₄⁺, NO₂⁻, Fe²⁺. Donors more positive than NAD⁺ (nitrite at +0.42 V, Fe²⁺ at +0.77 V) force cells to spend proton motive force pushing electrons uphill to NAD(P)H: reverse electron flow.'],
   ['Phototrophy','Light lifts an electron in a reaction centre to roughly −1 V, from which it runs downhill like any other. Cyclic flow makes only a proton motive force; non-cyclic flow also makes NAD(P)H or reduced ferredoxin.']];
  const c=cards(n,items,{y:20,num:1});
  const p=para(n?16:24,c.y+10,'Every strategy in the metabolism decks that follow is one of these four ways of finding a donor, an acceptor and a gap between them, and many organisms switch between them as conditions change.',n?50:92,'note start f13',17,1.2);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:c.s+p.s};
}
const S=[
 {p:1,title:'Energy for a living',draw:scE1,text:"A cell cannot create energy; it captures part of what is released as matter moves towards equilibrium. For life that almost always means electrons moving from a donor to an acceptor. Three interconvertible currencies carry the energy: ATP, reduced carriers such as NADH and ferredoxin, and the ion gradient across a membrane."},
 {p:1,title:'Free energy and equilibrium',draw:scE2,text:"A reaction can proceed only if its free-energy change, ΔG, is negative. The standard value, ΔG°′, fixes where equilibrium lies, but the driving force is the distance from it: the ratio of the mass-action ratio Q to the equilibrium constant K′. Glycolysis shows both kinds of step, near-equilibrium ones that run either way and committed ones held far from equilibrium. Thermodynamics says whether; enzymes decide how fast."},
 {p:1,title:'Coupling and ATP',draw:scE3,text:"Cells drive uphill reactions by coupling them to downhill ones on the same enzyme, so that the free-energy changes add. ATP is the common partner because it sits in the middle of the phosphoryl-transfer ladder: donors above it can make ATP, and ATP can phosphorylate acceptors below it. In a growing cell its hydrolysis is held about eight orders of magnitude from equilibrium, so it is worth far more than the standard value."},
 {p:2,title:'Redox potentials',draw:scE4,text:"Every couple of oxidised and reduced forms has a standard reduction potential. Electrons flow spontaneously towards the more positive potential, and the difference converts directly into free energy: ΔG°′ equals minus n times Faraday’s constant times ΔE°′. The Nernst equation corrects for real concentrations, which is how a cell keeps an oxidised NAD pool for catabolism and a reduced NADP pool for biosynthesis at the same standard potential."},
 {p:2,title:'The electron tower',chips:'pair',draw:scE5,text:"Stack the couples by potential and you have the electron tower. A donor near the top can feed an acceptor lower down, and the drop measures the energy available. Pick a pairing to see how far the electrons fall and roughly how much ATP the drop could pay for, from the huge fall of hydrogen to oxygen to the few kilojoules of anaerobic methane oxidation."},
 {p:2,title:'Electron carriers and iron–sulfur clusters',draw:scE6,text:"Inside cells, electrons travel on carriers of graded potential: NADH and ferredoxin at the top, then flavins, quinones, cytochromes and finally the terminal acceptor. Flavins convert two-electron hydride chemistry into the one-electron steps that metal centres need. Iron–sulfur clusters do most of the wiring, and the surrounding protein tunes the same cluster across more than a volt."},
 {p:3,title:'The proton motive force',draw:scE9,text:"Membrane chains store redox energy as a proton motive force with an electrical part and a pH part, and many machines draw on the same gradient. One proton is worth about sixteen kilojoules per mole, a third of an ATP, so ATP synthase must pass several ions per ATP. The number of c subunits in its rotor sets that ratio, from eight in animal mitochondria to thirteen or more where the force is weak."},
 {p:3,title:'Electron bifurcation',draw:scE10,text:"Flavin-based electron bifurcation, discovered in 2008, splits the two electrons of NADH between a high-potential and a low-potential acceptor, so that the downhill half pays for the uphill half. It lets anaerobes make reduced ferredoxin, a reductant stronger than NADH, without spending ATP. Ferredoxin can then drive ion pumps such as Rnf, which is how many fermenters and acetogens conserve energy without a respiratory chain."},
 {p:4,title:'Four ways to make a living',draw:scE8,text:"All energy metabolism falls into a few strategies. Respiration uses an external acceptor; fermentation balances electrons internally; chemolithotrophs take electrons from inorganic donors and often must push them uphill to make NADH; phototrophs use light to lift an electron to a strongly negative potential."},
 {p:4,title:'Concentrations matter: syntrophy',draw:scE7,text:"Because ΔG depends on concentrations, a reaction that is unfavourable under standard conditions becomes favourable if a partner removes a product. Bacteria that oxidise ethanol or fatty acids to acetate and hydrogen can live only when methanogens keep hydrogen scarce. Each partner lives on about twenty kilojoules per mole, a slice of energy too thin for either alone, and some partners trade electrons directly instead of hydrogen."}];
const CHIPS={pair:{list:PAIRS.map(p=>p[0]),get:()=>pairSel,set:k=>pairSel=k}};
