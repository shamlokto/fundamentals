/*META
{"title":"Respiration and Fermentation","eyebrow":"Metabolism and bioenergetics · an animated primer","h1":"Making ATP with and without an acceptor: coupling, bifurcation and electrons sent outside","parts":["Chemiosmosis","Respiratory chains","Fermentation"],"foot":"Research-grade primer (Pass 2: primary literature). Stoichiometries (protons per electron pair, ions per ATP) are measured or structural values for the named enzyme and organism; ATP yields are arithmetic ceilings worked from them. Redox potentials are standard values at pH 7. Dates are years of publication.","description":"The proton motive force, ATP synthase and c-ring gearing, modular respiratory chains, NDH-1 against NDH-2 and bo₃ against bd in Escherichia coli, alternative acceptors, extracellular electron transfer by flavins, Mtr conduits and cytochrome wires, flavin-based electron bifurcation, fermentation types and ATP yields."}
META*/
/* Species and gene names are set in italics after layout. Names keep a no-break space (E.\u00a0coli) so wrap() never splits them. */
const EC='E.\u00a0coli', SPN='S.\u00a0pneumoniae';
const ITAL=s=>s.replace(/(E\.\u00a0coli|S\.\u00a0pneumoniae|Bacillus\u00a0pseudofirmus|B\.\u00a0pseudofirmus|Listeria\u00a0monocytogenes|Shewanella\u00a0oneidensis|Shewanella\u00a0baltica|Geobacter\u00a0sulfurreducens|Clostridium\u00a0kluyveri|Clostridium\u00a0acetobutylicum|Thermus\u00a0thermophilus|Vibrio\u00a0cholerae|V\.\u00a0cholerae|Lactobacillus\u00a0brevis|Propionibacterium\u00a0freudenreichii|Acidithiobacillus|Nitrobacter|Paracoccus|Listeria|Shewanella|Geobacter|Thermotoga|Ilyobacter|Spirulina|Pseudomonas|Wolinella|Desulfovibrio|Desulfotomaculum|Acetobacterium|Dehalococcoides|Lactococcus|Streptococcus|Lactobacillus|Leuconostoc|Zymomonas|Salmonella|Shigella|Enterobacter|Klebsiella|Serratia|Cutibacterium|\batpC\b)/g,'<tspan font-style="italic">$1</tspan>');
const it=f=>n=>{const o=f(n);return {vb:o.vb,s:ITAL(o.s)};};
const FERM=[
 {k:'Homolactic',p:'2 lactate',org:'Lactococcus, Streptococcus (including '+SPN+' on glucose), many Lactobacillus',atp:2,note:'Lactate dehydrogenase reduces pyruvate and so returns the NADH of glycolysis. In lactococci and many streptococci the enzyme is switched on by fructose-1,6-bisphosphate, so fast glycolysis favours lactate; on slow sugars such as galactose '+SPN+' shifts to formate, acetate and ethanol. Basis of yoghurt and cheese; streptococcal lactate acidifies dental plaque.'},
 {k:'Heterolactic',up:'net 1 ATP',p:'lactate + ethanol + CO₂',org:'Leuconostoc, Lactobacillus\u00a0brevis',atp:1,note:'Phosphoketolase route: glucose is oxidised to pentose-P and CO₂, then split into triose-P (to lactate) and acetyl-P (to ethanol). CO₂ makes holes in some cheeses and aids sauerkraut fermentation.'},
 {k:'Alcoholic',p:'2 ethanol + 2 CO₂',org:'yeast; Zymomonas (via the ED pathway, 1 ATP)',atp:'2 (yeast); 1 (Zymomonas)',note:'Pyruvate decarboxylase, then alcohol dehydrogenase. Bread, beer and wine.'},
 {k:'Mixed acid',p:'acetate, lactate, succinate, ethanol, formate → H₂ + CO₂',org:EC+', Salmonella, Shigella',atp:'2–3',note:'Pyruvate formate lyase replaces PDH; each acetate via Pta and AckA adds 1 ATP. Strongly acidic products: methyl red positive. Formate hydrogen lyase makes H₂ and CO₂ gas; Shigella lacks it.'},
 {k:'Butanediol',p:'2,3-butanediol, ethanol, CO₂, less acid',org:'Enterobacter, Klebsiella, Serratia',atp:2,note:'The intermediate acetoin gives a positive Voges–Proskauer test; less acid, so methyl red negative. Together these tests distinguish '+EC+' from Klebsiella.'},
 {k:'Butyric / solventogenic',p:'butyrate, acetate, H₂; later acetone and butanol',org:'Clostridium\u00a0acetobutylicum',atp:3,note:'Acetone–butanol fermentation, scaled by Chaim Weizmann in 1915 for acetone. Reduction of crotonyl-CoA to butyryl-CoA is where flavin electron bifurcation was found (plate 11).'},
 {k:'Propionic',p:'propionate, acetate, CO₂',org:'Propionibacterium\u00a0freudenreichii',atp:'about 3–4',note:'Gives Swiss-type cheese its holes and flavour. Part of the ATP comes from fumarate reduction, a short anaerobic respiration inside a fermentation. The skin species were moved to Cutibacterium in 2016.'}];
let fermSel=0;
function scB1(n){return introPlate(n,{q:'How do cells turn the energy of electron flow into ATP?',
  belief:'Respiring cells pump ions across a membrane and let them flow back through ATP synthase; Peter Mitchell called this chemiosmosis. How many ions each enzyme moves sets the yield, and bacteria choose between tightly and loosely coupled routes. Fermenters lack an outside acceptor, yet some still build a gradient by splitting electron pairs, and some cells send their electrons out to minerals.',
  items:['Δp = Δψ − 60·ΔpH across pH extremes','ATP synthase and c-ring gearing','Modular chains: NDH-1/2 and bo₃/bd','Anaerobic reductases: Nar, DMSO, DsrAB','Extracellular wires, reverse ET and Na⁺','Electron bifurcation and fermentations'],
  art:(cx,cy)=>membraneBand(cx-100,cx+100,cy-10,20)+[-50,0,50].map((d,i)=>arw(cx+d,cy+30,cx+d,cy-30,{w:1.4,blue:1})).join('')+T(cx,cy-40,'H⁺ H⁺ H⁺','mono mid f12')+T(cx,cy+52,'electron transport','note mid f11'),artH:140});}
function scB2(n){
  let s='';const y=112, x1=n?8:24, x2=n?352:616, w=n?32:50;
  const X=n?{I:46,Q:94,III:140,c:184,IV:226,A:314}:{I:110,Q:188,III:262,c:332,IV:396,A:488};
  s+=G('a-fade',0,membraneBand(x1,x2,y-14,28)+T(x1+2,y-82,n?'periplasm: P side, + charge, acidic':'periplasm (P side): positive charge, more acidic','note start f12')+T(x1+2,y+102,n?'cytoplasm: N side, − charge, alkaline':'cytoplasm (N side): negative charge, more alkaline','note start f12'));
  const cx=k=>X[k], cplx=(k,lab,col,bot)=>`<rect x="${cx(k)-w/2}" y="${y-26}" width="${w}" height="${26+bot}" rx="7" fill="${col}" stroke="${INK}" class="tint"/>`+Tc(cx(k)+(n?3:10),y+5,lab,'#3A2E22',12,'mono mid','600');
  s+=G('a-fade',.3,cplx('I','I','#A9C4DC',44)+cplx('III','III','#C9A9D6',26)+cplx('IV','IV',PAL.teal,26)
    +`<ellipse cx="${cx('Q')}" cy="${y}" rx="${n?13:16}" ry="10" fill="${PAL.gold}" stroke="${INK}"/>`+Tc(cx('Q'),y+4,'Q','#3A2E22',12,'mono mid','600')
    +`<circle cx="${cx('c')}" cy="${y-42}" r="10" fill="${PAL.sand}" stroke="${INK}"/>`+Tc(cx('c'),y-38,'c','#3A2E22',12,'mono mid','600')
    +T(n?6:cx('I'),y+66,'NADH → NAD⁺',(n?'mono start':'mono mid')+' f12')+T(cx('IV')+(n?-4:0),y+50,'½O₂ + 2H⁺ → H₂O','mono mid f12'));
  const e=(x1,y1,x2,y2)=>arw(x1,y1,x2,y2,{w:1.5,dash:'4 3'});
  s+=G('a-fade',.6,e(cx('I')+w/2,y,cx('Q')-(n?14:17),y)+e(cx('Q')+(n?14:17),y,cx('III')-w/2-2,y)+e(cx('III')+w/2,y-20,cx('c')-10,y-40)+e(cx('c')+10,y-40,cx('IV')-w/2-1,y-20));
  const hx=k=>cx(k)-w*.36, h=(k,lab)=>arw(hx(k),k==='I'?y+38:y+30,hx(k),y-44,{blue:1,w:1.4})+T(hx(k),y-52,lab,'mono mid f12');
  s+=G('a-fade',.9,h('I','4H⁺')+h('III','4H⁺')+h('IV','2H⁺'));
  const A=cx('A');
  s+=G('a-fade',1.2,`<rect x="${A-17}" y="${y-18}" width="34" height="36" rx="6" fill="${PAL.gold}" stroke="${INK}" class="tint"/>`+ln(A,y+18,A,y+28,INK,3)+`<circle cx="${A}" cy="${y+46}" r="18" fill="${PAL.gold}" stroke="${INK}"/>`
    +Tc(A-7,y+5,'F₀','#3A2E22',12,'mono mid','600')+Tc(A,y+50,'F₁','#3A2E22',12,'mono mid','600')+arw(A+11,y-46,A+11,y+14,{blue:1,w:1.6})+T(A+11,y-52,n?'H⁺ back':'H⁺ flow back','mono mid f12')
    +(n?T(A,y+80,'ADP + Pᵢ','mono mid f12')+T(A,y+94,'→ ATP','mono mid f12'):T(A+24,y+50,'ADP + Pᵢ → ATP','mono start f12')));
  s+=G('a-fade',1.4,T(x1+2,y+124,'dashed: electrons (2 e⁻ per NADH); blue: protons','note start f12'));
  const cap=para(x1+2,y+146,'A mitochondrion-like chain (as in Paracoccus) moves about 10 H⁺ out per NADH: 4 at complex I, 4 at III (bc₁, through the Q cycle) and 2 at IV, while O₂ is reduced with protons taken from the cytoplasm. '+EC+' has no III or IV: its quinol oxidases take electrons straight from QH₂ (plate 6).',n?48:84,'lab start f13',17,1.5);
  s+=cap.s;
  const b=bullets(n?24:30,cap.y+22,[['Δp = Δψ − (2.3RT/F)·ΔpH','The proton motive force has an electrical part (inside negative) and a chemical part (inside alkaline); 2.3RT/F is about 59 mV per pH unit at 25 °C. In '+EC+' Δp is about −150 to −200 mV, mostly Δψ at neutral pH.'],['It powers more than ATP','Flagellar rotation, many transporters, SecDF and Tat protein export, and the uptake of aminoglycosides all run on it.'],['Uncouplers','CCCP, dinitrophenol and other molecules that carry protons across the membrane collapse Δp and stop ATP synthesis without stopping electron flow.'],['Not only protons','Vibrio\u00a0cholerae pumps Na⁺ with its NADH:quinone reductase (Na⁺-NQR), and some anaerobes, such as Ilyobacter, run ATP synthase on Na⁺.']],n?44:88,{d0:1.2,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scBPMF2(n){
  const C=[
    {h:'Neutrophile ('+EC+')',out:'pH 7.0 out',inn:'pH 7.6 in',psi:'Δψ −140 mV',ph:'−60·ΔpH −36',dp:'Δp −176 mV',fill:PAL.blue,tag:'mostly Δψ',k:0},
    {h:'Acidophile (Acidithiobacillus)',out:'pH 2.0 out',inn:'pH 6.5 in',psi:'Δψ +70 mV (+ in)',ph:'−60·ΔpH −270',dp:'Δp −200 mV',fill:PAL.gold,tag:'K⁺ flips Δψ',k:1},
    {h:'Alkaliphile (B.\u00a0pseudofirmus)',out:'pH 10.5 out',inn:'pH 8.3 in',psi:'Δψ −212 mV',ph:'−60·ΔpH +132',dp:'Δp −80 mV',fill:PAL.teal,tag:'Na⁺/H⁺ Mrp',k:2}];
  let s=G('a-fade',0,T(n?16:24,24,n?'Δp = Δψ − 60·ΔpH (mV at 30 °C)':'Δp = Δψ − 60·ΔpH (mV at 30 °C): two interchangeable halves','lab start f13'));
  C.forEach((c,i)=>{
    const x=n?16:16+i*206, y=n?42+i*142:44, w=n?328:196, cx=x+w/2;
    let g=box(x,y,w,128,PAL.cream,6)
      +T(cx,y+18,c.h,'lab mid f12')
      +T(x+10,y+36,c.out,'mono start f10')+T(x+w-10,y+36,c.tag,'note end f10')
      +rodCell2(cx,y+64,n?200:148,18,{fill:c.fill})
      +Tc(cx,y+68,c.inn,INK,11,'mono mid','600')
      +T(x+10,y+100,c.psi,'mono start f10')
      +(c.k===2?Tc(x+10,y+116,c.ph,RED,10,'mono start'):T(x+10,y+116,c.ph,'mono start f10'))
      +Tc(x+w-10,y+116,c.dp,BLUE,10,'mono end','600');
    s+=G('a-fade',(.2+i*.25).toFixed(2),g);
  });
  const by=n?482:196;
  const b=bullets(n?24:30,by,[
    ['Voltage and pH gradient add together','At 30 °C one pH unit (cytoplasm alkaline relative to outside) equals ≈60 mV of proton-driving force. Neutrophiles keep ΔpH small and store roughly four-fifths of Δp in the membrane potential Δψ (inside negative).'],
    ['Reversed inside-positive Δψ in acidophiles','At pH 2 external [H⁺] is 30,000 times higher than cytoplasmic [H⁺] (pH 6.5). An inside-negative voltage would drive lethal proton flooding, so acidophiles accumulate K⁺ to build an inside-positive Δψ (+50 to +100 mV) that tempers the −270 mV ΔpH into a normal −200 mV Δp.'],
    ['Alkaliphiles fight an inverted ΔpH','Growing at pH 10.5 requires keeping the cytoplasm near pH 8.3 via electrogenic Na⁺/H⁺ antiporters (Mrp), which creates an opposing +132 mV pH penalty. Alkaliphiles compensate with a large Δψ, tight surface proton coupling and high-gearing ATP synthases.']],n?44:88,{d0:.9,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scB3(n){
  const rings=[['bovine mitochondria, c₈',2.7,CAT[0],'2.7'],['mycobacteria, c₉',3.0,CAT[0],'3.0'],[EC+' and yeast, c₁₀',3.3,CAT[0],'3.3'],['Ilyobacter, c₁₁ (Na⁺)',3.7,CAT[0],'3.7'],['spinach chloroplast, c₁₄',4.7,CAT[0],'4.7'],['Spirulina, c₁₅',5.0,CAT[0],'5.0']];
  let s=G('a-fade',0,T(n?16:24,28,'ions per ATP = c subunits in the ring ÷ 3','note start f12'));
  const h=hbars(n,n?4:30,40,n?346:560,rings,{max:5.4,lw:n?176:220});
  const items=[['A rotary motor','Protons flowing through the membrane F₀ part turn a ring of c subunits and the central stalk; the stalk rotates inside the F₁ head, whose three β subunits cycle through binding, making and releasing ATP (Paul Boyer’s binding-change mechanism; Nobel Prize 1997 with John Walker, whose 1994 structure showed the three sites in three states).'],['Proven by watching it spin','Noji, Yoshida, Kinosita and colleagues (1997) fixed F₁ to glass, attached an actin filament to the γ stalk and saw it rotate as ATP was hydrolysed; discrete 120° steps were resolved in 1998.'],['Gearing','One turn makes 3 ATP and costs one ion per c subunit, so the ring sets the price: 2.7 H⁺ per ATP with c₈, 5 with c₁₅. A larger ring can make ATP from a weaker gradient, at a higher cost in protons.'],['Runs both ways; a drug target','Fermenting streptococci run it backwards, spending ATP to expel protons. Optochin, the disc used to identify '+SPN+', inhibits its c subunit: resistance maps to atpC (1994). Bedaquiline (approved 2012) binds the c₉ ring of mycobacteria and stops it turning.']];
  const c=cards(n,items,{y:h.y+8,num:1});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:s+h.s+c.s};
}
function scB4(n){
  const N=n?{d:{x:80,y:60,w:140,t:'NADH, succinate,|formate, H₂'},q:{x:80,y:250,w:120,t:'quinone|pool',f:PAL.gold},o2:{x:268,y:130,w:150,t:'O₂ oxidases|bo₃, bd',f:PAL.blue},n3:{x:268,y:210,w:150,t:'nitrate|reductase',f:PAL.teal},f:{x:268,y:290,w:150,t:'fumarate|reductase',f:PAL.green},t:{x:268,y:370,w:150,t:'TMAO, DMSO|reductases',f:PAL.lilac}}
   :{d:{x:96,y:150,w:176,t:'NADH, succinate,|formate, H₂, lactate'},q:{x:326,y:150,w:130,t:'quinone pool|(UQ, MK)',f:PAL.gold},o2:{x:500,y:40,w:150,t:'O₂: bo₃ or bd|oxidase',f:PAL.blue},n3:{x:500,y:120,w:150,t:'nitrate|reductase',f:PAL.teal},f:{x:500,y:200,w:150,t:'fumarate|reductase',f:PAL.green},t:{x:500,y:280,w:150,t:'TMAO, DMSO|reductases',f:PAL.lilac}};
  const E=[['d','q',n?'':'dehydro-|genases',{side:-1}],['q','o2',''],['q','n3',''],['q','f',''],['q','t','']];
  let s=G('a-fade',0,flow(N,E));
  const by=n?420:340;
  const b=bullets(n?24:30,by,[['Modular, branched chains','Bacteria mix and match many dehydrogenases and terminal reductases around a shared quinone pool, unlike the fixed mitochondrial chain. '+EC+' has no bc₁ complex at all.'],['Three quinones','Ubiquinone (about +110 mV) serves oxygen and nitrate; menaquinone (about −75 mV) and demethylmenaquinone serve the low-potential acceptors such as fumarate.'],['A hierarchy',EC+' prefers O₂, then nitrate, then other acceptors, sensed by FNR (oxygen, through its iron–sulfur cluster), ArcBA (the redox state of the quinone pool) and NarXL (nitrate).'],['Each module sets its own coupling','Some enzymes pump protons, some only move charge, some conserve nothing. The yield of a chain is the sum of its parts (next plate).']],n?44:88,{d0:1,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
/* E. coli aerobic chain: chips choose the NADH dehydrogenase and the quinol oxidase */
const RCH=[{k:'NDH-1 + bo₃',d:1,o:1,h:8},{k:'NDH-1 + bd',d:1,o:0,h:6},{k:'NDH-2 + bo₃',d:0,o:1,h:4},{k:'NDH-2 + bd',d:0,o:0,h:2}];
let chainSel=0;
function scB5(n){
  const c=RCH[chainSel], W=n?360:640, x1=n?8:24, x2=W-x1, my=88, mh=28;
  const X=n?{d:126,q:206,o:288}:{d:190,q:330,o:470};
  let s=G('a-fade',0,membraneBand(x1,x2,my,mh)+T(x1+2,my-10,'periplasm','note start f12')+T(x1+2,my+mh+16,'cytoplasm','note start f12'));
  const dw=n?60:76, ow=n?56:70;
  const dh=c.d?`<path d="M${X.d-dw/2} ${my-6} h${dw} v${mh+52} h-${dw*.42} v-40 h-${dw*.58} Z" fill="${PAL.blue}" stroke="${INK}" stroke-linejoin="round" class="tint"/>`+Tc(X.d+8,my+mh/2+4,'NDH-1','#3A2E22',12,'mono mid','600')
    :`<ellipse cx="${X.d}" cy="${my+mh+12}" rx="${dw/2}" ry="14" fill="${PAL.blue}" stroke="${INK}" class="tint"/>`+Tc(X.d,my+mh+16,'NDH-2','#3A2E22',12,'mono mid','600');
  s+=G('a-fade',.2,dh+`<ellipse cx="${X.q}" cy="${my+mh/2}" rx="17" ry="10" fill="${PAL.gold}" stroke="${INK}"/>`+Tc(X.q,my+mh/2+4,'Q','#3A2E22',12,'mono mid','600')
    +`<rect x="${X.o-ow/2}" y="${my-6}" width="${ow}" height="${mh+12}" rx="7" fill="${PAL.teal}" stroke="${INK}" class="tint"/>`+Tc(X.o,my+mh/2+4,c.o?'bo₃':'bd','#3A2E22',12,'mono mid','600')
    +T(X.d,my+mh+72,'NADH → NAD⁺','mono mid f12')+T(X.o,my+mh+38,'½O₂ + 2H⁺','mono mid f12')+T(X.o,my+mh+54,'→ H₂O','mono mid f12'));
  const e=(a,b,c2,d)=>arw(a,b,c2,d,{w:1.5,dash:'4 3'});
  s+=G('a-fade',.5,(c.d?e(X.d+dw/2+2,my+mh/2,X.q-20,my+mh/2):e(X.d+dw/2-4,my+mh+4,X.q-19,my+mh/2+6))+e(X.q+20,my+mh/2,X.o-ow/2-3,my+mh/2));
  const hp=(x,lab,on)=>(on?arw(x,my+mh+8,x,my-26,{blue:1,w:1.5}):'')+T(x,my-34,lab,'mono mid f12');
  s+=G('a-fade',.8,hp(X.d-dw*.4,c.d?'4 H⁺':'0 H⁺',c.d)+hp(X.o+ow*.28,c.o?'4 H⁺':'2 H⁺',1));
  s+=G('a-fade',1,T(x1+2,my+mh+98,'dashed: electrons (2 e⁻ per NADH); blue: net protons moved out','note start f12'));
  const y0=my+mh+126;
  s+=G('a-fade',1.1,T(n?16:24,y0,'H⁺ moved out per NADH','note start f12'));
  const h=hbars(n,n?4:30,y0+10,n?346:480,RCH.map((r,i)=>[r.k,r.h,i===chainSel?PAL.blue:PAL.grey,String(r.h)]),{max:8,lw:n?110:150});
  const atp=(c.h/(10/3)).toFixed(1);
  const sm=para(n?16:24,h.y+14,'This chain: '+c.h+' H⁺ per NADH, so at most ≈'+atp+' ATP per NADH with the c₁₀ ring of '+EC+' (3.3 H⁺ per ATP).',n?44:82,'lab start f13',17,1.4);
  s+=h.s+sm.s;
  const b=bullets(n?24:30,(n?h.y+14+2*17:sm.y)+22,[['NDH-1 (Nuo, complex I)','An L-shaped proton pump of 13 subunits in '+EC+': 4 H⁺ per NADH. The whole enzyme was first seen in 2013, in Thermus\u00a0thermophilus (16 subunits, 536 kDa).'],
    ['NDH-2 (Ndh)','A single flavoprotein on the cytoplasmic face that hands electrons to quinone and pumps nothing. Small and fast; absent from mammals, so a drug target in pathogens.'],
    ['bo₃ or bd','Cytochrome bo₃ pumps: 2 H⁺ per electron. The bd oxidases do not pump, but quinol protons leave on the outside and the protons for water come from inside, which still moves 1 H⁺ per electron (bd-II measured in 2011). bd binds O₂ tightly and is made when oxygen is scarce.'],
    ['Why keep the wasteful route?','A fourfold range of yield lets the cell trade efficiency for speed and for less protein and membrane: the respiratory side of overflow metabolism.']],n?44:88,{d0:1.2,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scB6(n){
  const rows=[['O₂ (+820 mV)','H₂O','aerobes; highest yield'],['NO₃⁻ (+430 mV)','NO₂⁻, then N₂ (denitrification) or NH₄⁺ (ammonification)',EC+' (to NH₄⁺); Pseudomonas, Paracoccus (to N₂)'],['Fe³⁺, Mn⁴⁺ minerals','Fe²⁺, Mn²⁺','Geobacter, Shewanella: the acceptor is a solid, so electrons are sent outside (next plate)'],['fumarate (+30 mV)','succinate',EC+', Wolinella'],['SO₄²⁻ (−220 mV)','H₂S','Desulfovibrio, Desulfotomaculum'],['CO₂ (−240 mV, to CH₄)','CH₄ (methanogenesis), acetate (acetogenesis)','archaeal methanogens; Acetobacterium'],['chlorinated solvents, As(V), U(VI)','reduced forms','Dehalococcoides; bioremediation']];
  const t=wtable(n,['Acceptor','Product','Who'],rows,n?[[10,12],[108,15],[222,18]]:[[24,20],[180,32],[400,34]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+12,'Anaerobic respiration uses an external acceptor other than oxygen. Yields fall as the acceptor’s potential falls, which is why, in sediments, acceptors are used up in order: oxygen, nitrate, manganese, iron, sulfate, then CO₂. Cable bacteria (2012) bridge the layers: filaments of cells carry electrons over centimetres, from sulfide below to oxygen above.',n?50:92,'note start f13',17,1);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scBAnaer(n){
  let s='';
  if(!n){
    const my=86, mh=26;
    s+=G('a-fade',0,T(24,24,'Four terminal reductase architectures (ordered by E°′)','lab start f13')
      +membraneBand(20,620,my,mh)+T(24,my-10,'periplasm','note start f12')+T(24,my+mh+16,'cytoplasm','note start f12'));
    const M=[
      {x:102,t:'NarGHI',col:PAL.teal,top:'UQH₂ → +2 H⁺',bot:'NO₃⁻ → NO₂⁻',ev:'+430 mV (loop)'},
      {x:250,t:'Dms / Tor',col:PAL.lilac,top:'DMSO / TMAO',bot:'Mo-bisPGD',ev:'+160 / +130 mV'},
      {x:396,t:'FrdABCD',col:PAL.green,top:'MKH₂ pool',bot:'Fum → Succ',ev:'+30 mV'},
      {x:542,t:'Apr + DsrAB',col:PAL.gold,top:'SO₄²⁻ + ATP',bot:'APS → H₂S',ev:'−220 mV (Sat)'}];
    M.forEach((m,i)=>{
      s+=G('a-fade',(.2+i*.2).toFixed(2),box(m.x-50,my-8,100,mh+16,m.col,6)+Tc(m.x,my+mh/2+4,m.t,INK,11,'mono mid','600')
        +T(m.x,my-24,m.top,'mono mid f11')+T(m.x,my+mh+34,m.bot,'mono mid f11')+T(m.x,my+mh+50,m.ev,'note mid f11'));
    });
  }else{
    const row=(my,pair)=>membraneBand(12,348,my,22)+T(16,my-8,'periplasm','note start f11')+T(16,my+36,'cytoplasm','note start f11')
      +pair.map(m=>box(m.x-54,my-6,108,34,m.col,6)+Tc(m.x,my+15,m.t,INK,11,'mono mid','600')
        +T(m.x,my-22,m.top,'mono mid f10')+T(m.x,my+52,m.bot,'mono mid f10')+T(m.x,my+66,m.ev,'note mid f10')).join('');
    s+=G('a-fade',0,T(16,22,'Anaerobic terminal reductases','lab start f13')
      +row(64,[{x:108,t:'NarGHI',col:PAL.teal,top:'UQH₂ → +2 H⁺',bot:'NO₃⁻ → NO₂⁻',ev:'+430 mV'},{x:256,t:'Dms / Tor',col:PAL.lilac,top:'DMSO / TMAO',bot:'Mo-bisPGD',ev:'+160/+130 mV'}])
      +row(192,[{x:108,t:'FrdABCD',col:PAL.green,top:'MKH₂ pool',bot:'Fum → Succ',ev:'+30 mV'},{x:256,t:'Apr + DsrAB',col:PAL.gold,top:'SO₄²⁻ + ATP',bot:'APS → H₂S',ev:'−220 mV'}]));
  }
  const by=n?288:192;
  const b=bullets(n?24:30,by,[
    ['Nitrate: NarGHI versus NapAB','Membrane NarGHI oxidises ubiquinol on the periplasmic side (releasing 2 H⁺ outside) and passes electrons across haem b to cytoplasmic NarG to reduce NO₃⁻ with cytoplasmic protons — a Mitchellian redox loop conserving 2 H⁺/2 e⁻. Periplasmic NapAB scavenges low nitrate without generating Δp directly.'],
    ['Molybdopterin and fumarate','DMSO reductase (DmsABC) and TMAO reductase (TorCA) use a molybdenum bis-pyranopterin guanine dinucleotide (Mo-bisPGD) cofactor exported folded via the Tat translocon. At lower potential (+30 mV), menaquinol-driven fumarate reductase (FrdABCD) runs succinate dehydrogenase in reverse.'],
    ['Sulfate via APS and DsrAB','Free sulfate (SO₄²⁻/SO₃²⁻ ≈ −516 mV) is too negative for cellular donors. Desulfovibrio spends ATP via sulfate adenylyltransferase (Sat, plus PPᵢ hydrolysis) to form APS (−60 mV), which AprAB reduces to sulfite and sirohaem DsrAB reduces via a DsrC trisulfide intermediate to H₂S.']],n?42:86,{d0:.9,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scBRET(n){
  const panelRET=(x0,w,y0)=>{
    const my=y0+66, mh=22, xC=x0+w*.22, xI=x0+w*.54, xO=x0+w*.84;
    return T(x0+w/2,y0+14,'Reverse electron transport','lab mid f13')
      +membraneBand(x0,x0+w,my,mh)+T(x0+4,my-8,'periplasm','note start f11')+T(x0+4,my+mh+14,'cytoplasm','note start f11')
      +`<circle cx="${FX(xC)}" cy="${my-18}" r="11" fill="${PAL.sand}" stroke="${INK}"/>`+Tc(FX(xC),my-14,'c',INK,11,'mono mid','600')
      +T(FX(xC),my-36,'NO₂⁻/Fe²⁺','mono mid f10')
      +box(FX(xI-30),my-6,60,mh+12,PAL.blue,6)+Tc(FX(xI),my+mh/2+4,'NDH-1',INK,11,'mono mid','600')
      +box(FX(xO-24),my-6,48,mh+12,PAL.teal,6)+Tc(FX(xO),my+mh/2+4,'Cox',INK,11,'mono mid','600')
      +arw(FX(xO),my-8,FX(xO),my-25,{w:1.4})+T(FX(xO),my-31,'H⁺ out','mono mid f10')
      +arw(FX(xI),my-25,FX(xI),my-9,{blue:1,w:1.6})+T(FX(xI),my-31,'H⁺ in','mono mid f10')
      +arw(FX(xI),my+mh+8,FX(xI),my+mh+25,{blue:1,w:1.5})
      +Tc(FX(xI+12),my+mh+40,'NAD⁺ → NADH (uphill)',BLUE,10,'mono mid');
  };
  const panelNa=(x0,w,y0)=>{
    const my=y0+66, mh=22, xN=x0+w*.22, xR=x0+w*.53, xF=x0+w*.84;
    return T(x0+w/2,y0+14,'Sodium bioenergetics (ΔpNa)','lab mid f13')
      +membraneBand(x0,x0+w,my,mh)+T(x0+4,my-8,'outside','note start f11')+T(x0+4,my+mh+14,'cytoplasm','note start f11')
      +box(FX(xN-26),my-6,52,mh+12,PAL.teal,6)+Tc(FX(xN),my+mh/2+4,'NQR',INK,11,'mono mid','600')
      +box(FX(xR-26),my-6,52,mh+12,PAL.lilac,6)+Tc(FX(xR),my+mh/2+4,'Rnf',INK,11,'mono mid','600')
      +box(FX(xF-26),my-6,52,mh+12,PAL.gold,6)+Tc(FX(xF),my+mh/2+4,'F₀F₁',INK,11,'mono mid','600')
      +arw(FX(xN),my-8,FX(xN),my-25,{blue:1,w:1.5})+T(FX(xN),my-31,'2 Na⁺','mono mid f10')
      +arw(FX(xR),my-8,FX(xR),my-25,{blue:1,w:1.5})+T(FX(xR),my-31,'Na⁺','mono mid f10')
      +arw(FX(xF),my+mh+8,FX(xF),my+mh+25,{blue:1,w:1.5})+T(FX(xF),my-31,'Na⁺ in','mono mid f10')
      +T(FX(xN),my+mh+40,'NADH','mono mid f10')+T(FX(xR),my+mh+40,'Fd_red','mono mid f10')+T(FX(xF),my+mh+40,'→ ATP','mono mid f10');
  };
  let s=n?G('a-fade',0,panelRET(16,328,12))+G('a-fade',.5,panelNa(16,328,176))
    :G('a-fade',0,panelRET(18,290,14))+G('a-fade',.5,panelNa(332,290,14));
  const by=n?348:188;
  const b=bullets(n?24:30,by,[
    ['Running Complex I backwards','Chemolithoautotrophs oxidising NO₂⁻ (Nitrobacter, +420 mV) or Fe²⁺ (Acidithiobacillus, +770 mV at pH 2) enter the chain far positive of NAD⁺/NADH (−320 mV). They route most electrons downhill to O₂ to build Δp, then let protons flow inward through NDH-1 in reverse to reduce NAD⁺ for CO₂ fixation.'],
    ['Primary Na⁺ pumps: NQR and Rnf','Vibrio\u00a0cholerae replaces Complex I during host infection with the six-subunit flavin pump Na⁺-NQR (2 Na⁺/2 e⁻ from NADH to ubiquinone). Anaerobic acetogens (Acetobacterium) and fermenters use the evolutionary ancestor Rnf to couple reduced ferredoxin (−410 mV) to NAD⁺ (−320 mV) while pumping Na⁺ or H⁺.'],
    ['Why cells build a sodium cycle','Lipid bilayers are orders of magnitude less permeable to Na⁺ than to H⁺, making ΔpNa advantageous in marine, alkaline or hot habitats and directly powering Na⁺-selective c₁₁ F₀F₁ ATP synthases (Ilyobacter) and PomAB flagellar stators.']],n?42:86,{d0:.9,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
/* extracellular electron transfer: part = [label, level, x fraction, shape]; shape b box in membrane, q quinone, o protein outside, t plain text */
const EET=[
 {k:'Listeria: flavins',h:'Listeria\u00a0monocytogenes',sub:'flavin-based, one membrane (2018)',two:0,
  parts:[['NADH','cyt',.08,'t'],['Ndh2','im',.08,'b'],['DMK','im',.36,'q'],['PplA–FMN','out',.56,'o'],['flavins','far',.8,'t'],['Fe³⁺','out',1,'t']],
  rows:[['Route','From NADH through Ndh2 to a demethylmenaquinone (DMK) derivative, then to FMN groups on the lipoprotein PplA, to free flavins and on to Fe³⁺ or an electrode. EetA and EetB may link DMK to PplA.'],['Assembly','An eight-gene locus: DmkA and DmkB make the quinone; FmnB attaches two FMN groups to PplA, using FAD exported by RibU and FmnA.'],['Ndh naming','Listeria Ndh1 and Ndh2 are both type II (non-pumping) enzymes. Ndh2 feeds its own quinone pool, which keeps this route apart from aerobic respiration.'],['Reach','The locus occurs in hundreds of Firmicutes, gut commensals and pathogens included; a mutant competes poorly in the mouse gut.']],
  note:'With one membrane no outer conduit is needed: a wall-reaching flavoprotein and soluble flavins beyond it suffice (Light, Portnoy and colleagues, 2018).'},
 {k:'Shewanella: Mtr conduit',h:'Shewanella\u00a0oneidensis',sub:'porin–cytochrome conduit plus flavins',two:1,
  parts:[['MQ','im',0,'q'],['CymA','im',.27,'b'],['cyt c','peri',.44,'t'],['MtrAB','om',.63,'b'],['MtrC','out',.63,'o'],['flavins','far',.82,'t'],['Fe³⁺','out',1,'t']],
  rows:[['Route','From menaquinol to CymA in the inner membrane, through periplasmic cytochromes to MtrA, held inside the MtrB porin, then to MtrC on the cell surface and the mineral, directly or through flavins.'],['The conduit','MtrA and MtrC carry ten haems each. The 2020 crystal structure (Shewanella\u00a0baltica) shows 20 haems in a wire 185 Å long, insulated from the lipid by the 26-strand barrel of MtrB.'],['Flavins','Shewanella secretes riboflavin and FMN; removing riboflavin cut the current to an electrode by more than 70% (2008).']],
  note:'Crossing two membranes and a periplasm takes twenty haems lined up\u00a0end\u00a0to\u00a0end from the quinone pool to the cell surface.'},
 {k:'Geobacter: cytochrome wires',h:'Geobacter\u00a0sulfurreducens',sub:'cytochrome filaments (2019)',two:1,
  parts:[['MQ','im',0,'q'],['cyt c','im',.27,'b'],['PpcA','peri',.44,'t'],['conduit','om',.63,'b'],['OmcS filament','out',.65,'w'],['Fe³⁺','out',1,'t']],
  rows:[['Route','From menaquinol to inner-membrane cytochromes, through periplasmic cytochromes such as PpcA to porin–cytochrome conduits in the outer membrane, then along OmcS filaments to Fe(III) oxide.'],['The wire','Micrometre-long polymers of the six-haem cytochrome OmcS, with haems stacked 3.5–6 Å apart along the filament (cryo-EM, 2019).'],['A correction','These filaments were long taken to be conductive type IV pili made of PilA; the structure showed that they are cytochrome.']],
  note:'A filament of stacked haems lets a cell reach a mineral, an electrode or a partner cell many cell lengths away without any soluble shuttle.'}];
let eetSel=0;
function eetArt(cx,cy,n,E){
  const W=n?336:560, x1=cx-W/2, x2=cx+W/2, h=18, yIM=E.two?cy+38:cy+6, yOM=cy-44;
  const xa=x1+(n?72:120), xb=x2-(n?22:60), fx=f=>xa+(xb-xa)*f;
  let s=membraneBand(x1,x2,yIM,h)+T(x1+2,yIM+h+16,'cytoplasm','note start f12');
  if(E.two)s+=membraneBand(x1,x2,yOM,h)+T(x1+2,yOM-8,'outside','note start f12')+T(x1+2,(yOM+h+yIM)/2+5,'periplasm','note start f12');
  else s+=T(x1+2,yIM-8,'outside','note start f12');
  const top=E.two?yOM:yIM, LY={cyt:yIM+h+40,im:yIM+h/2,peri:(yOM+h+yIM)/2,om:yOM+h/2,out:top-26,far:top-58};
  const B=E.parts.map(p=>{const [t,lv,f,sh]=p, x=fx(f), y=LY[lv], w=Math.max(34,t.length*8+(sh==='t'?4:14));
    return {t,x,y,w:sh==='q'?38:sh==='w'?(xb-x-(n?30:46)):w,h:sh==='t'?16:sh==='q'?20:sh==='b'?h+12:sh==='w'?14:24,sh};});
  B.forEach(b=>{const fill=b.sh==='q'?PAL.gold:b.sh==='b'?PAL.teal:PAL.lilac;
    if(b.sh==='t')s+=T(FX(b.x),FX(b.y+4),b.t,'mono mid f12');
    else if(b.sh==='q')s+=`<ellipse cx="${FX(b.x)}" cy="${FX(b.y)}" rx="19" ry="10" fill="${fill}" stroke="${INK}"/>`+Tc(FX(b.x),FX(b.y+4),b.t,'#3A2E22',12,'mono mid','600');
    else if(b.sh==='w'){const xe=b.x+b.w;let d='';for(let x=b.x+6;x<xe-2;x+=9)d+=`<circle cx="${FX(x)}" cy="${FX(b.y)}" r="3" fill="${PAL.lilac}" stroke="${INK}" stroke-width=".8"/>`;
      s+=d+T(FX(b.x+b.w/2),FX(b.y-12),b.t,'mono mid f12');b.cx=b.x+b.w/2;}
    else s+=`<rect x="${FX(b.x-b.w/2)}" y="${FX(b.y-b.h/2)}" width="${FX(b.w)}" height="${b.h}" rx="6" fill="${fill}" stroke="${INK}" class="tint"/>`+Tc(FX(b.x),FX(b.y+4),b.t,'#3A2E22',12,'mono mid','600');});
  for(let i=0;i<B.length-1;i++){const a=B[i], b=B[i+1];
    const ac=a.sh==='w'?[a.x+a.w,a.y,4,a.h]:[a.x,a.y,a.w,a.h], bc=b.sh==='w'?[b.x+2,b.y,4,b.h]:[b.x,b.y,b.w,b.h];
    const [p1x,p1y]=rectEdge(ac[0],ac[1],ac[2],ac[3],bc[0],bc[1],3), [p2x,p2y]=rectEdge(bc[0],bc[1],bc[2],bc[3],ac[0],ac[1],5);
    if(Math.hypot(p2x-p1x,p2y-p1y)>9)s+=arw(p1x,p1y,p2x,p2y,{w:1.4,dash:'4 3'});}
  return s;
}
function scB7(n){const c=EET[eetSel];
  return explorer(n,{h:c.h,sub:c.sub,rows:c.rows,note:c.note,art:(cx,cy,nn)=>eetArt(cx,cy+(c.two?10:0),nn,c)+T(cx,cy+(c.two?108:84),'dashed: the path of the electrons','note mid f12'),artH:c.two?238:198},{y:c.two?44:52});}
function scB8(n){
  const W=n?360:640, ax=n?52:76, y0=36, H=n?240:210, py=E=>y0+(E+450)/500*H;
  let s=G('a-fade',0,ln(ax,y0,ax,y0+H,'#6A5B47',1.3)+[-400,-300,-200,-100,0].map(v=>ln(ax-4,FX(py(v)),ax,FX(py(v)),'#6A5B47',1)+T(ax-7,FX(py(v)+4),(v<0?'−':'')+Math.abs(v),'note end f10')).join('')
    +T(n?8:14,y0-14,'E°′ (mV)','note start f12'));
  const N=n?{nadh:{x:112,y:py(-320),w:100,t:'2 NADH|−320 mV'},fd:{x:282,y:py(-410),w:112,t:'ferredoxin|−410 mV',f:PAL.blue},cro:{x:250,y:py(-10),w:190,t:'crotonyl-CoA →|butyryl-CoA, −10 mV',f:PAL.gold}}
    :{nadh:{x:190,y:py(-320),w:116,t:'2 NADH|−320 mV'},fd:{x:500,y:py(-410),w:126,t:'ferredoxin|−410 mV',f:PAL.blue},cro:{x:500,y:py(-10),w:206,t:'crotonyl-CoA →|butyryl-CoA, −10 mV',f:PAL.gold}};
  const E=[['nadh','fd','2 e⁻ uphill',{blue:1,side:-1,off:n?16:10}],['nadh','cro','2 e⁻ downhill',{side:-1,off:10}]];
  s+=G('a-fade',.3,flow(N,E));
  s+=G('a-fade',.6,T(N.nadh.x,N.nadh.y-43,'split at the flavin','note mid f12')+T(N.nadh.x,N.nadh.y-28,'of Bcd–Etf','note mid f12'));
  s+=G('a-fade',.9,T(n?16:14,y0+H+26,n?'negative E°′ at top; blue: electrons pushed uphill':'more negative potentials are at the top; blue: the electrons pushed uphill','note start f12'));
  const b=bullets(n?24:30,y0+H+58,[['Splitting a pair','A flavin takes electron pairs from NADH and sends them two ways. The fall of one electron to a strong acceptor pays for raising the other onto ferredoxin, which NADH alone could not reduce. In Clostridium\u00a0kluyveri: 2 NADH + crotonyl-CoA + oxidised ferredoxin → 2 NAD⁺ + butyryl-CoA + ferredoxin reduced by two electrons (Li, Buckel, Thauer and colleagues, 2008).'],
    ['Cashing in the ferredoxin','Reduced ferredoxin drives the Rnf complex, which pumps Na⁺ or H⁺ while passing the electrons back to NAD⁺, or the Ech hydrogenase, which pumps while making H₂. The ion gradient then makes ATP: a fermenter gains chemiosmotic ATP on top of substrate-level phosphorylation.'],
    ['The same trick elsewhere','Bifurcating hydrogenases (Thermotoga, 2009), the Mvh–Hdr complex that links the first and last steps of methanogenesis (2011) and the transhydrogenase NfnAB all split pairs at a flavin. The Q cycle of the bc₁ complex is the older, quinone-based example (Mitchell, 1975).']],n?44:88,{d0:1.2,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scB9(n){
  const f=FERM[fermSel];
  const N=n?{g:{x:180,y:40,w:120,t:'glucose'},p:{x:180,y:120,w:120,t:'pyruvate',f:PAL.gold},e:{x:180,y:210,w:320,t:f.p.length>34?f.p.replace(/, (?=[^,]*$)/,',|').replace(', formate',',|formate'):f.p,f:PAL.sand}}
    :{g:{x:70,y:60,w:100,t:'glucose'},p:{x:220,y:60,w:100,t:'pyruvate',f:PAL.gold},e:{x:480,y:60,w:250,t:f.p.length>26?f.p.replace(/, /g,',|').split('|').reduce((a,w)=>{const L=a[a.length-1];if((L+' '+w).length>28)a.push(w);else a[a.length-1]=(L?L+' ':'')+w;return a;},['']).join('|'):f.p,f:PAL.sand,fs:11}};
  let s=G('a-fade',0,flow(N,[['g','p',f.up||'2 ATP, 2 NADH',{side:n?-1:1,off:n?12:28}],['p','e','NADH reoxidised',{side:n?-1:1,off:n?12:28}]]));
  const ex=explorer(n,{h:f.k+' fermentation',rows:[['Products',f.p],['Organisms',f.org],['ATP / glucose',String(f.atp)]],note:f.note},{y:n?260:130});
  return {vb:ex.vb,s:s+ex.s};
}
function scB10(n){
  const items=[['aerobic: NDH-1 + bo₃',28,PAL.blue,'≈26–30'],['aerobic: NDH-2 + bd',10.5,PAL.blue,'≈10–11'],['nitrate respiration',16,PAL.blue,'≈10–20'],['fumarate respiration',4,PAL.green,'≈3–5'],['mixed-acid fermentation',2.5,PAL.gold,'≈2–3'],['homolactic fermentation',2,PAL.gold,'2']];
  const top=para(n?16:24,30,'ATP per glucose, approximate; the respiration bars are for '+EC+'. Fermentation trades yield for simplicity, so fermenters must consume far more sugar for the same growth; within respiration, the choice of enzymes matters almost as much.',n?50:92,'lab start f13',17,0);
  const h=hbars(n,n?10:30,top.y+14,n?340:560,items,{max:30,lw:n?156:200,vw:n?60:64});
  const p=para(n?16:24,h.y+12,'The two aerobic bars are arithmetic from plates 3 and 5: complete oxidation gives 10 NAD(P)H and 2 quinols, moving 88 H⁺ through NDH-1 and bo₃ or 24 through NDH-2 and bd; at 3.3 to 4 H⁺ per ATP, plus 4 ATP from substrate-level phosphorylation, that is about 26–30 or 10–11. The old textbook figure of 36–38 assumed whole numbers of protons per ATP; mitochondria, with a c₈ ring, make about 30–32.',n?50:92,'note start f13',17,1);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:top.s+h.s+p.s};
}
const S=[
 {p:1,title:'Two ways to make ATP',draw:it(scB1),text:"Cells make ATP in two ways. Substrate-level phosphorylation transfers a phosphate directly from a high-energy intermediate. Oxidative phosphorylation uses the energy of electrons flowing to an acceptor to pump ions, then lets them flow back through ATP synthase. The line between them is less sharp than it looks: some fermenters build a gradient too."},
 {p:1,title:'The proton motive force',draw:it(scB2),text:"Peter Mitchell proposed in 1961 that respiratory chains pump protons across a membrane, storing energy as a gradient of charge and pH, and that ATP synthase uses that gradient. The idea was resisted for years and won him the 1978 Nobel Prize. The same force drives flagella and transporters, and some bacteria use sodium ions instead."},
 {p:1,title:'Two halves of Δp across pH extremes',draw:it(scBPMF2),text:"Because membrane voltage and the pH difference add together in Δp = Δψ − 60·ΔpH, bacteria living at extreme pH rebalance the two halves. Acidophiles flip Δψ inside-positive to hold back external acid, whereas alkaliphiles import protons via Na⁺/H⁺ antiporters and rely on a strong inside-negative Δψ."},
 {p:1,title:'ATP synthase',draw:it(scB3),text:"ATP synthase is a rotary machine. Ions flowing through its membrane ring turn a central stalk, which forces the three catalytic subunits of the head through a cycle that makes ATP. The number of subunits in the ring sets how many ions each ATP costs, from under three in mitochondria to five in some cyanobacteria."},
 {p:2,title:'Bacterial respiratory chains',draw:it(scB4),text:"Bacterial respiratory chains are modular. Many dehydrogenases feed electrons into a shared pool of quinones, and several terminal enzymes pass them to whichever acceptor is available, from oxygen to nitrate, fumarate or DMSO. Regulators choose the best one present, and each module brings its own degree of coupling."},
 {p:2,title:'NDH-1 or NDH-2, bo₃ or bd',chips:'chain',draw:it(scB5),text:"E. coli has two NADH dehydrogenases and two kinds of quinol oxidase. NDH-1 and cytochrome bo₃ pump protons; NDH-2 pumps none and the bd oxidases only half as many. Pick a combination to see how many protons each NADH moves, from eight down to two."},
 {p:2,title:'Alternative acceptors',draw:it(scB6),text:"Many bacteria and archaea respire without oxygen, using nitrate, metal oxides, sulfate, fumarate, even CO₂. The lower the potential of the acceptor, the less energy is gained. In sediments, acceptors are consumed in order of their energy yield, which layers microbial communities, and cable bacteria wire the layers together."},
 {p:2,title:'Terminal reductases of anaerobic respiration',draw:it(scBAnaer),text:"Anaerobic respiration swaps terminal oxidases for specialised reductases: electrogenic NarGHI or periplasmic NapAB for nitrate, molybdopterin Dms and Tor complexes for DMSO and TMAO, menaquinol-driven FrdABCD for fumarate, and ATP-primed APS plus sirohaem DsrAB for dissimilatory sulfate reduction."},
 {p:2,title:'Electrons sent outside',chips:'eet',draw:it(scB7),text:"A solid mineral cannot enter the cell, so some bacteria carry electrons out to it. Listeria does it across one membrane with a flavin-bearing lipoprotein and soluble flavins; Shewanella threads twenty haems through a porin in its outer membrane; Geobacter grows filaments of stacked haems. Pick an organism."},
 {p:2,title:'Reverse electron transport and Na⁺ pumps',draw:it(scBRET),text:"Chemolithotrophs oxidising nitrite or ferrous iron must spend proton motive force running Complex I backwards to push electrons uphill onto NAD⁺. Other bacteria build a primary sodium motive force directly from redox reactions using Na⁺-NQR or Rnf, driving Na⁺-coupled ATP synthases and flagella."},
 {p:3,title:'Electron bifurcation',draw:it(scB8),text:"Flavin-based electron bifurcation, recognised in 2008, is a third way to conserve energy. An enzyme splits the electron pairs of NADH: some fall to a strong acceptor, and that fall pushes the others up onto ferredoxin. Reduced ferredoxin then drives an ion pump, so even a strict fermenter can make ATP chemiosmotically."},
 {p:3,title:'Fermentation types',chips:'ferm',draw:it(scB9),text:"Without an external acceptor, cells reoxidise NADH by reducing pyruvate or its products, and excrete them. Each group of organisms makes a characteristic set of end products, which is how classical diagnostic tests such as methyl red and Voges–Proskauer distinguish enteric bacteria. Pick a type."},
 {p:3,title:'Yields compared',draw:it(scB10),text:"Aerobic respiration through the tightly coupled enzymes yields more than ten times the ATP of fermentation, and nearly three times that of the loosely coupled aerobic route. Yet the low-yield routes are faster per unit of enzyme, which is why fast-growing cells use them even with oxygen, and why yield and growth rate are different things."}];
const CHIPS={ferm:{list:FERM.map(f=>f.k),get:()=>fermSel,set:k=>fermSel=k},chain:{list:RCH.map(c=>c.k),get:()=>chainSel,set:k=>chainSel=k},eet:{list:EET.map(c=>c.k),get:()=>eetSel,set:k=>eetSel=k}};
