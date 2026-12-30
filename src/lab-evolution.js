/*META
{"title":"Evolution in the Laboratory","eyebrow":"Genetics and genome biology · an animated primer","h1":"Watching bacteria evolve in a flask: the long-term experiment, fitness landscapes and the roads to resistance","parts":["Watching it happen","Landscapes","Resistance"],"foot":"Research-grade primer (Pass 2: primary literature). Numbers are for the E. coli long-term evolution experiment and the named studies; the drift simulation is a simple Wright–Fisher model and the landscape drawing is schematic. Mutation, selection, drift and the fluctuation test are covered in the Mutation, Selection and Drift primer.","description":"Experimental evolution: the design and 80,000-generation record of the E. coli long-term experiment, power-law fitness gains, bottlenecks and clonal interference, the citrate innovation, fitness landscapes, sign epistasis and diminishing returns, laboratory trajectories to antibiotic resistance, and the cost and compensation of resistance."}
META*/
const I=t=>`<tspan style="font-style:italic">${t}</tspan>`;
const POPS=[{k:'N = 20',N:20},{k:'N = 200',N:200},{k:'N = 2,000',N:2000}];
let popSel=0;
function wf(N,s,p0,gens,seed){const r=rnd(seed);let p=p0;const out=[p];for(let g=0;g<gens;g++){const w=p*(1+s)/(p*(1+s)+(1-p));let k=0;
  const draws=Math.min(N,400);for(let i=0;i<draws;i++)if(r()<w)k++;p=k/draws;if(N>draws){p=w+(p-w)*Math.sqrt(draws/N);}p=Math.max(0,Math.min(1,p));out.push(p);}return out;}
/* Wiser, Ribeck & Lenski 2013: grand-mean fitness w = (0.00515 t + 1)^0.0950, t in generations (here in thousands) */
const WPL=t=>Math.pow(5.15*t+1,0.095);
function scG1(n){return introPlate(n,{q:'What happens when bacteria evolve for decades under our eyes?',
  belief:'A flask holds hundreds of millions of cells and gains several generations a day. Samples can be frozen, revived and competed against their own ancestors, so the forces of evolution become quantities we can measure, replay and sequence.',
  items:['The long-term experiment, 1988 to today','Bottlenecks, drift and clonal interference','A frozen record and a key innovation','Landscapes, sign epistasis, diminishing returns','Laboratory roads to resistance','Cost, compensation and reversal'],
  art:(cx,cy)=>{let s='';const cols=[PAL.blue,PAL.gold,PAL.green];for(let i=0;i<5;i++){const w=[160,130,100,70,40][i];s+=`<rect x="${cx-w/2}" y="${cy-70+i*28}" width="${w}" height="22" rx="4" fill="${cols[i%3]}" stroke="${INK}" stroke-width=".8"/>`;}return s+T(cx,cy+80,'lineages rise and fall','note mid f11');},artH:180});}
/* the daily cycle of the long-term evolution experiment */
function scG2(n){
  const cx=180, cy=n?160:156, R=100;
  let s=G('a-fade',0,cycle(cx,cy,R,[{t:'fresh DM25|5 × 10⁶ cells',w:124,f:PAL.sand},{t:'24 h, 37 °C|100-fold',w:112,f:PAL.green},{t:'stationary|5 × 10⁸ cells',w:124,f:PAL.gold},{t:'transfer 1%|0.1 → 9.9 mL',w:112,f:PAL.blue}]));
  s+=G('a-fade',.5,T(cx,cy-12,'one day','lab mid f13')+T(cx,cy+5,'≈6.6','note mid f12')+T(cx,cy+20,'generations','note mid f12'));
  s+=G('a-fade',.8,T(cx,cy+R+44,'every 500 generations (75 days): freeze a sample','note mid f12'));
  const it=[['Twelve lines, one ancestor','Founded on 24 February 1988 by Richard Lenski from E. coli B: six lines from REL606 (Ara⁻) and six from REL607, an Ara⁺ mutant that serves as a neutral marker.'],
   ['A simple, hungry world','DM25 is a minimal medium with 25 mg/L glucose, so growth stops near 5 × 10⁷ cells per mL. It also holds citrate, which E. coli cannot use in air.'],
   ['A frozen fossil record','Any generation can be revived and competed against its ancestor or re-run from that point: evolution with a replay button.'],
   ['Still running','Past 80,000 generations, and directed since 2022 by Jeffrey Barrick.']];
  const b=n?bullets(24,cy+R+78,it,44,{d0:.8,gap:20}):bullets(366,44,it,33,{d0:.8,gap:20});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,cy+R+62)),s:s+b.s};
}
function scG3(n){
  const P=POPS[popSel], A=n?axes(54,30,280,170,{xr:[0,100],yr:[0,1],xt:[0,25,50,75,100],yt:[0,.5,1],xlab:'generations',ylab:'allele frequency'}):axes(70,30,320,190,{xr:[0,100],yr:[0,1],xt:[0,25,50,75,100],yt:[0,.5,1],xlab:'generations',ylab:'allele frequency'});
  let s=A.s;const cols=['#6A5B47','#8C6D46','#5E7F7A','#7D4A98','#2E7D78','#B8923A'];
  const path=(tr,col,w,op)=>`<path d="M${tr.map((p,g)=>FX(A.px(g))+' '+FX(A.py(p))).join(' L')}" stroke="${col}" stroke-width="${w}" fill="none" opacity="${op}"/>`;
  for(let k=0;k<6;k++)s+=G('a-fade',(k*.1).toFixed(1),path(wf(P.N,0,.5,100,11+k*7),cols[k],1.3,.8));
  s+=G('a-fade',.8,path(wf(P.N,.05,.1,100,97),'#2F5276',2.4,1));
  const ky=A.y+A.h+54, kx=A.x+6;
  s+=G('a-fade',1,ln(kx,ky-4,kx+22,ky-4,'#6A5B47',1.3)+T(kx+28,ky,'neutral, s = 0','note start f12')+ln(kx+150,ky-4,kx+172,ky-4,'#2F5276',2.4)+T(kx+178,ky,'s = 0.05','note start f12'));
  const it=n?[['Neutral alleles wander','Six neutral alleles start at 50%. In small populations they drift to loss or fixation within tens of generations.'],['Selection needs numbers','The blue allele has a 5% advantage and starts at 10%. It rises reliably only when Ne × s is well above 1.'],['The flask is not small','Each transfer of the long-term experiment carries ≈5 million cells (effective size ≈3 × 10⁷). Drift matters mainly while a new mutant is rare: even a beneficial one survives with a chance of only about 2s.']]
    :[['Neutral alleles wander','Six neutral alleles start at 50%. In small populations they drift to loss or fixation within tens of generations; in large ones they barely move.'],['Selection needs numbers','The blue allele has a 5% advantage and starts at 10%. It rises reliably only when Ne × s is well above 1.'],['The flask is not small','Each transfer of the long-term experiment carries ≈5 million cells (effective size ≈3 × 10⁷). Drift matters mainly while a new mutant is rare: even a beneficial one survives with a chance of only about 2s.']];
  const b=n?bullets(24,ky+34,it,44,{d0:.8,gap:20}):bullets(420,46,it,28,{d0:.8,gap:20});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,ky+18)),s:s+b.s};
}
function scG6(n){
  const A=n?axes(54,30,280,160,{xr:[0,80],yr:[1,1.8],xt:[0,20,40,60,80],yt:[1,1.4,1.8],xlab:'thousands of generations',ylab:'fitness relative to ancestor'}):axes(70,30,320,180,{xr:[0,80],yr:[1,1.8],xt:[0,20,40,60,80],yt:[1,1.4,1.8],xlab:'thousands of generations',ylab:'fitness relative to ancestor'});
  let s=A.s+G('a-fade',.2,curve(A,WPL,{col:'#2F5276',from:.01,to:50,n:200})+T(FX(A.px(24)),FX(A.py(WPL(24))-12),'measured','note mid f12 halo'))
    +G('a-fade',.7,curve(A,WPL,{col:'#2F5276',from:50,to:80,n:40,dash:'5 4',w:1.8})+ln(FX(A.px(50)),A.y+4,FX(A.px(50)),A.y+A.h,'#6A5B47',.9,'3 3')+T(FX(A.px(65)),FX(A.py(WPL(65))-12),'forecast','note mid f12 halo'))
    +G('a-fade',.9,T(FX(A.px(79)),A.y+A.h-12,'w = (bt + 1)^a','mono end f11'));
  const it=n?[['Measured by competition','Evolved and ancestral cells, told apart by the Ara marker, share a flask for a day. Fitness is the ratio of their growth rates.'],['A power law, not a plateau','Through 50,000 generations mean fitness reached ≈1.7 and fits a power law far better than a curve with a ceiling (Wiser et al. 2013).'],['Fast, then slow, never zero','Most of the gain came within ≈2,000 generations, yet from 40,000 to 50,000 fitness still rose by 3%.']]
    :[['Measured by competition','Evolved and ancestral cells, told apart by the Ara marker, share a flask for a day. Fitness is the ratio of their growth rates.'],['A power law, not a plateau','Through 50,000 generations mean fitness reached ≈1.7 and fits a power law far better than a curve with a ceiling (Wiser et al. 2013).'],['Fast, then slow, never zero','Most of the gain came within ≈2,000 generations (Lenski & Travisano 1994), yet from 40,000 to 50,000 fitness still rose by 3%.']];
  const b=n?bullets(24,A.y+A.h+60,it,44,{d0:.8,gap:20}):bullets(420,46,it,28,{d0:.8,gap:20});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,A.y+A.h+56)),s:s+b.s};
}
function scG8(n){
  const A=n?axes(58,30,284,170,{xr:[0,100],yr:[0,1],xt:[],yt:[],xlab:'time',ylab:'frequency'}):axes(60,30,360,190,{xr:[0,100],yr:[0,1],xt:[],yt:[],xlab:'time',ylab:'frequency'});
  const L=(k,t0)=>t=>1/(1+Math.exp(-k*(t-t0)));
  const fb=L(.12,45), fc=t=>Math.min(fb(t),L(.22,80)(t)), fa=t=>Math.min(.42*Math.exp(-Math.pow((t-30)/16,2)),1-fb(t));
  const band=(lo,hi,col,t0=0)=>{let up='',dn='';for(let i=t0;i<=100;i++){const t=i;up+=(i>t0?' L':'M')+FX(A.px(t))+' '+FX(A.py(hi(t)));dn=' L'+FX(A.px(t))+' '+FX(A.py(lo(t)))+dn;}return `<path d="${up}${dn}Z" fill="${col}" stroke="${INK}" stroke-width=".6"/>`;};
  let s=A.s+`<rect x="${A.x}" y="${A.y}" width="${A.w}" height="${A.h}" fill="#EFE6D2"/>`
    +G('a-fade',.2,band(t=>0,fa,PAL.rose)+T(FX(A.px(30)),FX(A.py(.12)),'A','mono mid f11'))
    +G('a-fade',.4,band(t=>1-fb(t),t=>1,PAL.blue)+T(FX(A.px(62)),FX(A.py(.9)),'B','mono mid f11'))
    +G('a-fade',.6,band(t=>1-fb(t)+(fb(t)-fc(t))/2,t=>1-(fb(t)-fc(t))/2,'#C6D3A8',52)+T(FX(A.px(92)),FX(A.py(.5)+4),'B+C','mono mid f11'))
    +T(FX(A.px(8)),FX(A.py(.6)),'ancestor','note start f11');
  const it=n?[['Clonal interference','In a large asexual population several beneficial mutations arise at once in different cells. Without recombination they cannot combine, so their lineages compete (Gerrish & Lenski 1998).'],['Winners and losers','A rises but is overtaken by fitter B; C arises within B and sweeps. Most beneficial mutations are lost this way, and neutral passengers ride along with the winners.']]
    :[['Clonal interference','In a large asexual population several beneficial mutations arise at once in different cells. Without recombination they cannot combine, so their lineages compete (Gerrish & Lenski 1998).'],['Winners and losers','A rises but is overtaken by fitter B; C arises within B and sweeps. Most beneficial mutations are lost this way, and neutral passengers ride along with the winners.']];
  const b=n?bullets(24,A.y+A.h+50,it,44,{d0:.8,gap:20}):bullets(450,46,it,24,{d0:.8,gap:20});
  const py=n?b.y+4:Math.max(b.y+6,A.y+A.h+56);
  const p=para(n?16:24,py,'Seen directly: ≈500,000 barcoded yeast lineages tracked at once (Levy et al. 2015), and whole-population sequencing of all twelve long-term lines every 500 generations (Good et al. 2017), where competing variants are present throughout 60,000 generations.',n?50:92,'note start f13',17,1.4);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:s+b.s+p.s};
}
function scG10(n){
  const rows=[['1994','Lenski & Travisano','fitness and cell size rise fast for ≈2,000 generations, then slowly; the twelve lines diverge from one another'],
   ['1997','Sniegowski, Gerrish & Lenski','mutator alleles hitchhike with the beneficial mutations they produce; by 50,000 generations six lines are ≈100-fold hypermutable'],
   ['2000','Rozen & Lenski','in line Ara−2 two types, L and S, coexist from ≈6,000 generations, held by cross-feeding and frequency dependence'],
   ['2008','Blount, Borland & Lenski','line Ara−3 evolves aerobic growth on citrate by 31,500 generations; replays show it depended on earlier mutations'],
   ['2009','Barrick et al.','in one line mutations accumulate at a near-constant rate for 20,000 generations while fitness gains slow sharply'],
   ['2016','Tenaillon et al.','264 genomes: in lines with the ancestral mutation rate most fixed mutations are beneficial, and the same genes are hit repeatedly'],
   ['2017','Good et al.','population sequencing every 500 generations: clades coexist for over 10,000 generations in nine of the twelve lines']];
  const t=wtable(n,['Year','Who','Finding'],rows,n?[[10,5],[52,12],[150,28]]:[[24,8],[86,24],[280,52]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'The design explains the yield: one ancestor, twelve replicates, a constant environment and a frozen record. Changes shared by many lines point to selection; changes unique to one line point to chance and history.',n?50:92,'note start f13',17,.9);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
/* the citrate innovation in three stages */
function scG11(n){
  const st=[['potentiation|by ≈20,000 gen',CAT[5],'earlier mutations make Cit⁺ reachable; before them, replays never yield it'],
    ['actualisation|≈31,500 gen',PAL.gold,'a tandem duplication puts citT behind the rnk promoter: a weak Cit⁺ cell'],
    ['refinement|≈33,000 gen',PAL.green,'more copies of the new module and a dctA mutation: full use of citrate']];
  let s='',y0;
  if(n){const N={},E=[];st.forEach((x,i)=>{N['k'+i]={x:84,y:44+i*96,w:144,t:x[0],f:x[1]};if(i)E.push(['k'+(i-1),'k'+i,'']);});
    s+=G('a-fade',0,flow(N,E));
    st.forEach((x,i)=>{s+=G('a-fade',(.3+i*.3).toFixed(1),wrap(x[2],25).map((l,j)=>T(168,30+i*96+j*15,l,'note start f12')).join(''));});
    y0=44+2*96+50;}
  else{const N={},E=[];st.forEach((x,i)=>{N['k'+i]={x:112+i*208,y:56,w:168,t:x[0],f:x[1]};if(i)E.push(['k'+(i-1),'k'+i,'']);});
    s+=G('a-fade',0,flow(N,E));
    st.forEach((x,i)=>{s+=G('a-fade',(.3+i*.3).toFixed(1),wrap(x[2],27).map((l,j)=>T(112+i*208,100+j*15,l,'note mid f12')).join(''));});
    y0=176;}
  /* Drawn genetic locus: 2.9 kb rnk-citT tandem duplication capturing aerobic P_rnk promoter */
  const gy=y0+8, gx=n?18:40, gw=n?324:560;
  s+=G('a-fade',.9,box(gx,gy,gw,66,PAL.cream,4)
    +T(gx+10,gy+18,'Ancestral (silent in O₂):','note start f11')
    +bend(gx+(n?150:176),gy+18,10,10)+box(gx+(n?164:190),gy+6,42,16,PAL.blue,2)+Tc(gx+(n?185:211),gy+18,'rnk',INK,9,'mono mid','600')
    +ln(gx+(n?208:234),gy+14,gx+(n?232:280),gy+14,INK,1.4)
    +box(gx+(n?234:282),gy+6,46,16,PAL.grey,2)+Tc(gx+(n?257:305),gy+18,'citT',INK,9,'mono mid','600')
    +T(gx+10,gy+48,n?'Duplication (Cit⁺):':'2.9 kb duplication (Cit⁺):','note start f11')
    +bend(gx+(n?184:198),gy+50,10,10)+Tc(gx+(n?180:194),gy+40,'P_rnk',BLUE,9,'mono end','600')
    +box(gx+(n?198:212),gy+38,54,18,PAL.green,2)+Tc(gx+(n?225:239),gy+51,'citT ON',INK,9,'mono mid','600')
    +(!n?T(gx+278,gy+51,'aerobic citrate–succinate antiporter','note start f11'):''));
  y0=gy+84;
  const b=bullets(n?24:30,y0,[['Why only once','Citrate is in every flask, yet for 30,000 generations no line used it. Replays from frozen Ara−3 clones re-evolved Cit⁺ only from generation 20,000 onward (Blount et al. 2008).'],
   ['Promoter capture','A 2.9 kb duplication joined the silent citrate–succinate antiporter gene citT to the promoter of rnk, which is active in air (Blount et al. 2012).'],
   ['Ecology follows','Cit⁺ cells dominated after 33,000 generations, but a Cit⁻ lineage persisted beside them: one flask, two niches.'],
   ['Radiation in days','In unshaken tubes Pseudomonas fluorescens SBW25 splits within a week into smooth, wrinkly-spreader and fuzzy-spreader types; shaking removes the niches and the diversity (Rainey & Travisano 1998).']],n?44:88,{d0:1.2,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
/* sign epistasis drawn on two TEM-1 mutations (Weinreich et al. 2006); height is schematic */
function scG7(n){
  const ox=n?34:20;
  const N={w:{x:ox+128,y:170,w:76,t:'TEM-1',f:PAL.sand},g:{x:ox+62,y:104,w:76,t:'G238S',f:PAL.blue},m:{x:ox+238,y:240,w:76,t:'M182T',f:PAL.grey},d:{x:ox+140,y:40,w:140,t:'G238S + M182T',f:PAL.green}};
  const E=[['w','g','',{blue:1}],['g','d','',{blue:1}],['w','m','',{dash:'4 3'}],['m','d','',{dash:'4 3'}]];
  let s=G('a-fade',0,flow(N,E));
  s+=G('a-fade',.5,T(ox+84,142,'gain','note end f12 halo')+T(ox+88,72,'gain','note end f12 halo')+`<path d="M${ox+179} 201 l8 8 M${ox+187} 201 l-8 8" stroke="${RED}" stroke-width="2.2"/>`+T(ox+166,232,'no gain alone','note end f12 halo')+T(ox+214,128,'uphill, but','note start f12 halo')+T(ox+214,143,'not reached','note start f12 halo'));
  s+=G('a-fade',.8,arw(ox+6,256,ox+6,34,{w:1.2})+`<text transform="translate(${ox-2} 146) rotate(-90)" class="note mid f12">cefotaxime resistance</text>`+T(ox+150,282,'two of five mutations; heights schematic','note mid f12'));
  const it=[['Landscapes','Genotypes are places and fitness is height. Selection only climbs, so the shape of the surface decides which routes exist.'],
   ['Sign epistasis','M182T stabilises TEM-1 β-lactamase but gives no resistance alone. After G238S, which improves cefotaxime hydrolysis at a cost in stability, it is favoured.'],
   ['Few roads','Weinreich et al. (2006) built all 32 combinations of five mutations that together raise resistance ≈100,000-fold. Of 120 possible orders, 102 include a step with no gain; 18 remain.'],
   ['Rarer genome-wide','Among the first five mutations fixed in one long-term line, interactions mostly changed the size of a benefit and rarely its sign (Khan et al. 2011).']];
  const b=n?bullets(24,316,it,44,{d0:1,gap:20}):bullets(340,44,it,37,{d0:1,gap:20});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,300)),s:s+b.s};
}
function scG12(n){
  const steps=[0,10,20,30,40,50], x=n?12:24;
  const items=steps.slice(1).map((t,i)=>{const d=WPL(t)-WPL(steps[i]);return [(steps[i]?steps[i]+',000':'0')+' – '+t+',000',d,PAL.blue,'+'+d.toFixed(2)];});
  let s=G('a-fade',0,T(x,30,n?'Fitness gained per 10,000 generations':'Fitness gained in each 10,000 generations of the long-term experiment','cname start '+(n?'f13':'f14'))+T(x,48,'from the power-law fit to the twelve lines (Wiser et al. 2013)','note start f12'));
  const h=hbars(n,x,64,n?336:592,items,{lw:n?118:150,max:.5});
  const it=[['Same mutation, smaller payoff','A beneficial mutation helps less in a fitter background. Khan et al. (2011) rebuilt every combination of the first five mutations fixed in one line: the larger the expected gain, the more negative the epistasis.'],
   ['Not only '+I('E. coli'),'Chou et al. (2011) found the same pattern among beneficial mutations in Methylobacterium extorquens, and Kryazhimskiy et al. (2014) in yeast, where a founder’s fitness predicted its rate of adaptation.'],
   ['Why the curve bends','Diminishing returns together with clonal interference reproduce the power law (Wiser et al. 2013). The supply of beneficial mutations thins as fitness rises but does not run out (Tenaillon et al. 2016).'],
   ['Predictable in aggregate','Which mutations fix differs from line to line; how fast fitness rises is far more regular.']];
  const b=bullets(n?24:30,h.y+22,it,n?44:88,{d0:.8,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+h.s+b.s};
}
/* small drawings for the resistance explorer: every one fits a band 96 units high centred on cy */
function chain3(cx,cy,n,labs,fills,cap){
  const w=n?100:176, g=n?18:26, N={},E=[];
  labs.forEach((t,i)=>{N['c'+i]={x:cx+(i-1)*(w+g),y:cy-18,w,t,f:fills[i],fs:n?11:12};if(i)E.push(['c'+(i-1),'c'+i,'',{pad1:2,pad2:3}]);});
  return flow(N,E)+T(cx,cy+28,cap,'note mid f12');
}
function megaArt(cx,cy,n){
  const W=n?324:432, bw=W/9, x0=cx-W/2, y0=cy-40, H=50, conc=['0','3','30','300','3000','300','30','3','0'], op=[0,.22,.42,.62,.85,.62,.42,.22,0];
  let s='';
  conc.forEach((c,i)=>{s+=`<rect x="${FX(x0+i*bw)}" y="${y0}" width="${FX(bw)}" height="${H}" fill="${PAL.teal}" fill-opacity="${op[i]}" stroke="${INK}" stroke-width=".5"/>`+T(FX(x0+i*bw+bw/2),y0-6,c,'mono mid f10');});
  /* growth spreading inward from both ends, narrowing where only mutants cross a boundary */
  const fan=(dir)=>{const X=k=>dir>0?x0+k*bw:x0+W-k*bw, m=y0+H/2;
    return `<path d="M${FX(X(0))} ${y0+2} L${FX(X(1))} ${y0+2} L${FX(X(2))} ${m-14} L${FX(X(3))} ${m-8} L${FX(X(4))} ${m-3} L${FX(X(4))} ${m+3} L${FX(X(3))} ${m+8} L${FX(X(2))} ${m+14} L${FX(X(1))} ${y0+H-2} L${FX(X(0))} ${y0+H-2} Z" fill="#F3EEE2" fill-opacity=".9" stroke="${INK}" stroke-width=".7"/>`;};
  s+=fan(1)+fan(-1)+`<rect x="${FX(x0)}" y="${y0}" width="${W}" height="${H}" fill="none" stroke="${INK}" stroke-width="1.2"/>`;
  return s+T(cx,cy+28,n?'trimethoprim, × MIC; growth narrows at each step':'trimethoprim in units of MIC; growth narrows to a few mutants at each step','note mid f12');
}
const ROADS=[
 {k:'TEM landscape',h:'Five mutations, few orders',sub:'Weinreich et al. 2006, Science',
  art:(cx,cy,n)=>box(cx-(n?164:200),cy-35,n?328:400,34,PAL.sand,4)+T(cx,cy-13,'G238S → E104K → A42G → M182T → g4205a','mono mid '+(n?'f10':'f12'))+T(cx,cy+28,'the most probable order of the five mutations','note mid f12'),
  rows:[['System','TEM-1 β-lactamase expressed in E. coli, selected on cefotaxime'],['Design','all 32 combinations of five mutations built and their resistance measured'],['Result','≈100,000-fold more resistance in total, yet only 18 of the 120 orders gain at every step'],['Lesson','sign epistasis leaves few usable paths, so the route to high resistance is partly predictable']]},
 {k:'Morbidostat',h:'Drug pressure that keeps pace',sub:'Toprak et al. 2012, Nature Genetics',
  art:(cx,cy,n)=>chain3(cx,cy,n,n?['measure|growth','growing|well?','add more|drug']:['measure growth','growing well?','add more drug'],[PAL.sand,PAL.gold,PAL.teal],'a feedback loop holds the culture under constant inhibition'),
  rows:[['System','E. coli in continuous culture; the device raises the drug whenever growth recovers'],['Result','in ≈20 days the IC50 rose ≈1,680-fold for trimethoprim, ≈870-fold for chloramphenicol and ≈10-fold for doxycycline'],['Genetics','trimethoprim: stepwise mutations confined to the DHFR gene and its promoter, arising in a similar order in parallel cultures'],['Lesson','one target gives ordered, repeatable steps; the two ribosome inhibitors gave smooth gains by many different routes']]},
 {k:'MEGA-plate',h:'Evolution across a giant plate',sub:'Baym et al. 2016, Science',
  art:megaArt,
  rows:[['System','motile E. coli spreading over a 120 × 60 cm plate with bands of trimethoprim rising tenfold per step'],['Result','mutants appear at each boundary and fan out; the front crosses to the highest band in ≈10 days'],['Finding','the front is not always led by the most resistant mutant: fitter ones can be trapped behind it'],['Lesson','adapting to low concentrations first makes high resistance reachable, and position matters as well as fitness']]},
 {k:'Tolerance first',h:'Survive now, resist later',sub:'Levin-Reisman et al. 2017, Science',
  art:(cx,cy,n)=>chain3(cx,cy,n,n?['sensitive','tolerant|same MIC','resistant|higher MIC']:['sensitive','tolerant|longer lag, same MIC','resistant|higher MIC'],[PAL.sand,PAL.gold,PAL.green],'tolerance mutations came first in every culture'),
  rows:[['System','E. coli given daily, intermittent high doses of ampicillin'],['Result','tolerance (a longer lag before regrowth, with unchanged MIC) always preceded resistance'],['Genetics','resistance then arose by ampC promoter mutations on the tolerant background'],['Lesson','tolerant survivors are the pool from which resistant mutants are drawn']]},
 {k:'Collateral sensitivity',h:'Resistance with a price elsewhere',sub:'Imamovic & Sommer 2013, Sci. Transl. Med.',
  art:(cx,cy,n)=>chain3(cx,cy,n,n?['resists|drug A','weaker to|drug B','switch|to B']:['resists drug A','more sensitive to B','switch to drug B'],[PAL.gold,PAL.blue,PAL.teal],'each switch selects against the previous resistance'),
  rows:[['System','E. coli evolved in the laboratory to resist each of 23 antibiotics'],['Result','resistance to one drug often raised sensitivity to others, forming a network of trade-offs'],['Proposal','cycle drugs so that every step exploits the weakness left by the last'],['Lesson','evolutionary trade-offs can be designed into schedules; clinical benefit is still to be shown']]}];
let roadSel=0;
function scG13(n){const c=ROADS[roadSel];
  return explorer(n,{h:c.h,sub:c.sub,rows:c.rows,art:c.art,artH:96,note:'Laboratory trajectories follow one strain acquiring mutations. In the clinic, genes arriving on plasmids and by recombination often matter more.'},{y:30});}
function scG9(n){
  const N=n?{s:{x:150,y:36,w:190,t:'sensitive|fitness 1',f:PAL.sand},r:{x:150,y:146,w:190,t:'resistant|slower growth',f:PAL.gold},c:{x:150,y:256,w:190,t:'compensated|still resistant',f:PAL.green}}
    :{s:{x:84,y:66,w:128,t:'sensitive|fitness 1',f:PAL.sand},r:{x:312,y:66,w:160,t:'resistant|slower growth',f:PAL.gold},c:{x:548,y:66,w:152,t:'compensated|still resistant',f:PAL.green}};
  const E=n?[['s','r','drug selects|a mutant',{side:1,la:'end'}],['r','c','second-site|mutation',{blue:1,side:1,la:'end'}],['r','s','reversion:|rare',{dash:'4 3',bend:110,side:1,lx:26}]]
    :[['s','r','drug selects|a mutant',{side:-1}],['r','c','second-site|mutation',{blue:1,side:-1}],['r','s','reversion: rare',{dash:'4 3',bend:-44,side:-1,off:18}]];
  let s=G('a-fade',0,flow(N,E));
  const items=[['A cost, often','Resistance mutations alter essential machinery: rpsL (streptomycin), rpoB (rifampicin), gyrA (quinolones). In E. coli two rpsL mutations cost 14% and 18% per generation (Schrag et al. 1997).'],
   ['Compensation, not reversion','Second-site mutations repay the cost and keep the resistance. In that background the sensitive rpsL⁺ allele is itself 4–30% worse, so the way back is closed.'],
   ['In patients too','Rifampicin-resistant Mycobacterium tuberculosis carries compensatory rpoA or rpoC mutations in over 30% of multidrug-resistant isolates from the highest-burden countries (Comas et al. 2012).'],
   ['Cheap resistance','Some alleles cost almost nothing, such as rpsL K42R in E. coli and Salmonella (K43R in M. tuberculosis). With no cost there is nothing for selection to act on when the drug is withdrawn.']];
  const c=cards(n,items,{y:n?300:142,num:1});
  const p=para(n?16:24,c.y+12,'Stewardship outcomes differ. UK sulphonamide prescriptions fell from 3.2 million to 77,000 a year between 1991 and 1999, yet resistance in E. coli stayed at 40–46% (Enne et al. 2001). After Finland cut macrolide use, erythromycin resistance in group A streptococci fell from 16.5% in 1992 to 8.6% in 1996 (Seppälä et al. 1997).',n?50:92,'note start f13',17,1.2);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:s+c.s+p.s};
}
const S=[
 {p:1,title:'Evolution in a flask',draw:scG1,text:"Bacteria let us run evolution as an experiment. A flask holds hundreds of millions of cells that gain several generations a day; samples can be frozen and revived, and an evolved strain can be competed directly against its own ancestor. The basic forces are covered in the Mutation, Selection and Drift primer; this one follows what happens when we watch them act for decades."},
 {p:1,title:'The long-term experiment',draw:scG2,text:"Richard Lenski founded twelve populations of E. coli B on 24 February 1988. Each day one per cent of every culture moves to fresh glucose-limited medium and regrows a hundredfold, about 6.6 generations, and every 500 generations a sample is frozen. The experiment has passed 80,000 generations and has been directed by Jeffrey Barrick since 2022."},
 {p:1,title:'Fitness keeps rising',draw:scG6,text:"Fitness is measured by competing evolved cells against the marked ancestor. Over 50,000 generations the mean of the twelve populations rose to about 1.7 and followed a power law, which slows but has no ceiling, far better than a hyperbola with a plateau. The dashed part of the curve is the forecast of that fit, not a measurement."},
 {p:1,title:'Bottlenecks in the flask',chips:'pop',draw:scG3,text:"Each daily transfer keeps only a sample of the culture, so chance decides in part which lineages carry on. Pick a population size: neutral alleles drift quickly to fixation or loss in small populations and hold steady in large ones, and the allele with a five per cent advantage rises reliably only when the population is large. Transfers of about five million cells keep selection, not chance, in charge."},
 {p:1,title:'Clonal interference',draw:scG8,text:"In large asexual populations, beneficial mutations arise in different lineages at the same time and compete. Only one lineage can take over, so many good mutations are lost and neutral passengers hitchhike with the winners. Barcoded lineages in yeast and population sequencing of the long-term lines show this competition directly, and it continues through 60,000 generations."},
 {p:1,title:'What the frozen record showed',draw:scG10,text:"Three decades of frozen samples turned one experiment into many. Mutator alleles hitchhiked to fixation in half the lines, two cross-feeding types came to coexist in one, and another evolved growth on citrate. Sequencing showed that most mutations fixed in non-mutator lines were beneficial, and that clades coexist for more than 10,000 generations in nine of the twelve populations."},
 {p:1,title:'A key innovation: citrate',draw:scG11,text:"Growth on citrate in air arose once, in population Ara−3, in three stages: potentiating mutations by about 20,000 generations, a duplication that placed the transporter gene citT behind the rnk promoter by 31,500, and refinement to full use by about 33,000. Replaying evolution from frozen clones showed that the innovation depended on that earlier history."},
 {p:2,title:'Landscapes and sign epistasis',draw:scG7,text:"The effect of a mutation depends on the genetic background. In TEM-1 β-lactamase the stabilising mutation M182T gives no resistance alone but is favoured after G238S; such sign epistasis closes routes. Of the 120 orders in which five mutations could accumulate towards a 100,000-fold gain in cefotaxime resistance, only 18 gain at every step."},
 {p:2,title:'Diminishing returns',draw:scG12,text:"The bars give the fitness gained in each successive 10,000 generations, calculated from the power-law fit: the first interval yields more than the next four together. Beneficial mutations help less in fitter backgrounds, a pattern found in E. coli, Methylobacterium and yeast, and with clonal interference it accounts for the shape of the curve."},
 {p:3,title:'Roads to resistance',chips:'road',draw:scG13,text:"Laboratory evolution shows how resistance is reached step by step. Pick a study: a landscape of five β-lactamase mutations, a morbidostat that raises the drug as the culture adapts, a giant plate with bands of rising trimethoprim, tolerance arising before resistance under intermittent ampicillin, and collateral sensitivity mapped across 23 antibiotics."},
 {p:3,title:'Cost, compensation and reversal',draw:scG9,text:"Resistance often costs growth, but when the drug is withdrawn bacteria usually compensate with second-site mutations rather than revert, and some resistance alleles cost almost nothing. Stewardship therefore has mixed results: sulphonamide resistance in the UK persisted through a forty-fold fall in prescribing, while erythromycin resistance in Finnish group A streptococci halved after macrolide use was cut."}];
const CHIPS={pop:{list:POPS.map(p=>p.k),get:()=>popSel,set:k=>popSel=k},road:{list:ROADS.map(p=>p.k),get:()=>roadSel,set:k=>roadSel=k}};
