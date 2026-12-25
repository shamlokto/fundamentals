/*META
{"title":"Microbial Growth","eyebrow":"Growth and physiology · an animated primer","h1":"How bacterial populations grow, and the laws that set their rate, composition and cell size","parts":["Batch growth","Continuous culture","Growth laws"],"foot":"Research-grade primer (Pass 2: primary literature to 2022). Curves, chemostat parameters and the proteome bar are illustrative; the growth-law lines use the E. coli constants of Scott and colleagues (2010). Real growth rates, yields and Monod constants depend on strain, medium and temperature. Persistence and stationary-phase survival are covered in the stress and epigenetics primers.","description":"The batch growth curve and what cells do in each phase, exponential growth maths, measuring growth from optical density to mother machines and peak-to-trough ratios, the chemostat and Monod kinetics, Pirt maintenance and overflow metabolism, the Scott–Hwa growth laws and proteome allocation with ppGpp as the sensor, and the adder model of cell-size homeostasis with its threshold mechanism."}
META*/
/* Species and gene names are set in italics after layout. Abbreviated binomials keep a no-break space (E.\u00a0coli) so wrap() never splits them. */
const ITAL=s=>s.replace(/(E\.\u00a0coli|B\.\u00a0subtilis|\b(?:Salmonella|Caulobacter|crescentus|Vibrio|natriegens|Mycobacterium|tuberculosis|leprae|Prochlorococcus|Halobacterium|salinarum|rpoS)\b)/g,'<tspan font-style="italic">$1</tspan>');
/* ---------- shared pieces ---------- */
const GPH=[
 {k:'Lag',a:0,b:2.5,col:PAL.gold,h:'Lag phase',t:'Cells put into fresh medium do not divide at once. In Salmonella a programme starts within minutes: phosphate uptake, then ribosome, transcription and iron–sulfur genes, while iron, manganese and calcium accumulate (Rolfe and colleagues 2012). Lag lengthens after starvation or a change of carbon source: E.\u00a0coli growing fastest on glucose lags longest when switched to acetate (Basan and colleagues 2020).'},
 {k:'Exponential',a:2.5,b:7.5,col:PAL.green,h:'Exponential (log) phase',t:'Every cell divides at a constant rate, so log cell number rises in a straight line. Growth is balanced: every component of the cell increases by the same factor in the same time, and composition depends only on the growth rate. Physiology is usually measured here, well before nutrients fall, because the cells are as uniform as they ever get.'},
 {k:'Stationary',a:7.5,b:14,col:PAL.blue,h:'Stationary phase',t:'A nutrient runs out or waste builds up, and net growth stops. The alarmone (p)ppGpp and the sigma factor σS (RpoS) reprogramme the cell: ribosomes are stored as inactive 100S pairs, Dps condenses the DNA, and cells shrink and toughen. Some cells still divide while others die, so the count stays roughly flat.'},
 {k:'Death',a:14,b:24,col:PAL.rose,h:'Death (decline) phase',t:'Viable counts fall, often exponentially at first, then level off. A small population survives for months or years on the remains of dead siblings. In E.\u00a0coli, mutants with a growth advantage in stationary phase (GASP), the first of them in rpoS, sweep through in waves (Zambrano and colleagues 1993).'}];
let gphSel=1;
const gsp=(x,k)=>Math.log(1+Math.exp(k*x))/k;
/* lag to 2.5 h, a straight exponential rise of 0.8 log units per hour (doubling about every 22 min), stationary from 7.5 h, exponential death after 14 h */
const gcurve=t=>5+0.8*(gsp(t-2.5,3)-gsp(t-7.5,3))-0.28*gsp(t-14,1.6);
function scG1(n){return introPlate(n,{q:'How fast can a bacterium multiply, and what stops it?',
  belief:'Given food, a bacterium copies itself, and its descendants do the same, so numbers rise exponentially until something runs out. How fast that happens, how much of the proteome is ribosomes and how big each cell is all follow simple quantitative laws, now traced to mechanisms: ppGpp sensing of translation and threshold accumulation of division proteins.',
  items:['The batch growth curve, phase by phase','Exponential growth maths','Measuring growth, flask to metagenome','The chemostat and Monod kinetics','Yield, maintenance and overflow','Growth laws and proteome allocation','The adder and cell-size control'],
  art:(cx,cy)=>{const A=axes(cx-90,cy-56,180,100,{xr:[0,24],yr:[4,10],xlab:'time',ylab:'log cells'});
    return A.s+curve(A,gcurve,{col:'#2F5276'});},artH:160});}
function scG2(n){
  const ph=GPH[gphSel];
  const A=n?axes(58,30,282,160,{xr:[0,24],yr:[4,10],xt:[[0,'0'],[6,'6'],[12,'12'],[18,'18'],[24,'24 h']],yt:[[5,'10⁵'],[7,'10⁷'],[9,'10⁹']],xlab:'time',ylab:'cells per mL (log)',ydx:40})
    :axes(78,34,320,200,{xr:[0,24],yr:[4,10],xt:[[0,'0'],[6,'6'],[12,'12'],[18,'18'],[24,'24 h']],yt:[[5,'10⁵'],[7,'10⁷'],[9,'10⁹']],xlab:'time',ylab:'cells per mL (log)',ydx:40});
  let s=`<rect x="${FX(A.px(ph.a))}" y="${A.y}" width="${FX(A.px(ph.b)-A.px(ph.a))}" height="${A.h}" fill="${ph.col}" opacity=".45"/>`;
  s+=A.s;
  s+=GPH.map(p=>T(FX((A.px(p.a)+A.px(p.b))/2),A.y-6,p.k==='Exponential'?(n?'exp.':'exponential'):p.k.toLowerCase(),'note mid f10')).join('');
  s+=G('a-fade',.2,curve(A,gcurve,{col:'#2F5276'}));
  if(gphSel===3)s+=G('a-fade',.5,curve(A,t=>gcurve(16)-.55*(1-Math.exp(-(t-16)/2.5)),{col:'#4F7A3F',dash:'4 3',w:1.6,from:16,to:24})+T(FX(A.px(23.6)),FX(A.py(gcurve(16)-.5)-18),n?'survivors':'long-term survivors','note end f10 halo'));
  if(gphSel===1)s+=G('a-fade',.5,ln(FX(A.px(4.2)),FX(A.py(gcurve(4.2))),FX(A.px(5.8)),FX(A.py(gcurve(4.2))),'#6A5B47',1.2,'3 3')+ln(FX(A.px(5.8)),FX(A.py(gcurve(4.2))),FX(A.px(5.8)),FX(A.py(gcurve(5.8))),'#6A5B47',1.2,'3 3')+T(FX(A.px(5.8)+6),FX((A.py(gcurve(4.2))+A.py(gcurve(5.8)))/2+4),'slope = μ / 2.3','note start f12 halo'));
  const tx=n?16:428, ty=n?A.y+A.h+60:50;
  s+=G('a-fade',.3,T(tx,ty,ph.h,'cname start f15'));
  const p=para(tx,ty+22,ph.t,n?50:30,'note start f13',17,.5);
  const H=n?p.y+6:Math.max(p.y+8,A.y+A.h+48);
  return {vb:n?slim(H):wide(H),s:s+p.s};
}
function scG3(n){
  const eq=[['dN/dt = μN','each cell adds offspring at a constant rate μ'],['N = N₀ · 2ⁿ','n generations; n = t / g, where g is the doubling time'],['μ = ln 2 / g ≈ 0.69 / g','specific growth rate, per hour'],['ln N = ln N₀ + μt','a straight line on a log plot, slope μ'],['n = 3.3 (log₁₀N − log₁₀N₀)','generations from two counts']];
  let s='', y=34; const x=n?16:24;
  eq.forEach((e,i)=>{s+=G('a-fade',(i*.25).toFixed(2),T(x,y,e[0],'mono start f14')+T(n?x:x+282,n?y+18:y,e[1],'note start f12'));y+=n?42:26;});
  const ex=para(x,y+6,'Worked example: E.\u00a0coli in rich broth at 37 °C doubles about every 20 minutes, so μ ≈ 2.1 per hour. Unchecked, one cell would leave about 5 × 10²¹ descendants in a day, and after two days they would outweigh the Earth. Exponential growth never lasts long.',n?50:92,'lab start f13',17,1);
  s+=ex.s;
  const items=[['Vibrio natriegens',1.0,PAL.blue,'≈10 min'],['E.\u00a0coli, rich broth',1.3,PAL.blue,'≈20 min'],['E.\u00a0coli, glucose minimal',1.78,PAL.blue,'≈60 min'],['baker’s yeast (a eukaryote)',1.95,PAL.grey,'≈90 min'],['Mycobacterium tuberculosis',3.08,PAL.blue,'≈20 h'],['Prochlorococcus, in the sea',3.16,PAL.blue,'≈1 day'],['Mycobacterium leprae',4.27,PAL.blue,'≈13 days']];
  const t=T(x,ex.y+18,'Typical doubling times (log scale)','note start f12');
  const h=hbars(n,n?6:24,ex.y+30,n?344:560,items,{max:4.4,lw:n?168:200,vw:66});
  const bx=(n?6:24)+(n?168:200), bw=(n?344:560)-(n?168:200)-66, ay=h.y+2, tx=v=>FX(bx+bw*v/4.4);
  const ax=G('a-fade',.9,ln(bx,ay,bx+bw,ay,'#6A5B47',1)+[[1,'10 min'],[Math.log10(60),'1 h'],[Math.log10(600),'10 h'],[Math.log10(1440),'1 day'],[Math.log10(14400),'10 days']].map(([v,l])=>ln(tx(v),ay,tx(v),ay+4,'#6A5B47',1)+(l==='10 h'||(n&&(l==='1 h'||l==='1 day'))?'':T(tx(v),ay+17,l,'mono mid f12'))).join(''));
  h.y+=26;
  return {vb:n?slim(h.y+4):wide(h.y+6),s:s+t+h.s+ax};
}
function scG4(n){
  let s='';const y=n?78:80, x0=n?36:60, dx=n?52:70;
  const labs=['culture','1/10','1/100','1/1000'];
  for(let i=0;i<4;i++)s+=G('a-fade',(i*.15).toFixed(2),tube(x0+i*dx,y+28,{h:58,w:18,turbid:i<2,seed:3+i,label:labs[i]}));
  for(let i=0;i<3;i++)s+=arw(x0+i*dx+12,y-36,x0+(i+1)*dx-12,y-36,{q:[x0+i*dx+dx/2,y-54],w:1.2});
  s+=T(x0+1.5*dx,y-58,n?'0.1 mL into 0.9 mL':'1 mL into 9 mL each step','note mid f11 halo');
  const cols=(()=>{const R0=n?30:36,r=rnd(11),a=[];let k=0;while(a.length<42&&k<4000){k++;const ang=r()*Math.PI*2,d=Math.sqrt(r())*R0*.84,x=Math.cos(ang)*d,y=Math.sin(ang)*d,rad=1.8+r()*1.8;if(a.every(c=>Math.hypot(c[0]-x,c[1]-y)>c[2]+rad+1.2))a.push([x,y,rad]);}return a;})();  /* 30–300 countable range */
  const dx1=n?x0+3*dx+50:x0+3*dx+90;
  s+=G('a-fade',.7,arw(x0+3*dx+14,y,dx1-34,y,{w:1.2})+dish(dx1+(n?6:10),y,n?30:36,cols,{label:n?'count':cols.length+' colonies'}));
  if(!n)s+=G('a-fade',.9,T(dx1+60,y-6,'0.1 mL plated from the','note start f11')+T(dx1+60,y+8,'1/1000 tube → '+cols.length+' × 10 × 1000','note start f11')+T(dx1+60,y+22,'= '+(cols.length/10).toFixed(1)+' × 10⁵ CFU per mL','note start f11'));
  const rows=[['Optical density (OD₆₀₀)','light scattered by all cells, live or dead','fast and non-destructive; linear only at low OD, so dilute dense cultures; calibrate per instrument and organism (OD 1 is often taken as about 8 × 10⁸ E.\u00a0coli per mL)'],
   ['Viable count (CFU)','cells that can form a colony','serial dilution and plating; count plates with about 30–300 colonies; chains and clumps count as one; stressed cells can be viable but non-culturable, and from most habitats under about 1% of the cells seen form colonies'],
   ['Direct count','all cells in a counting chamber','Petroff–Hausser chamber or haemocytometer under the microscope; counts the dead too'],
   ['Flow cytometry','cells passing a laser, one at a time','fast counts and sizes; with DNA or live/dead stains; routine for marine plankton'],
   ['Most probable number','growth in replicate dilution tubes','a statistical estimate; used for coliforms in water'],
   ['Dry weight, protein','biomass','what yields are expressed in; says nothing about cell number'],
   ['Time-lapse microfluidics','single cells, division by division','the mother machine holds cells in dead-end channels for hundreds of generations (Wang and colleagues 2010); gives size, growth rate and lineage for every cell'],
   ['Coverage ratio (PTR)','read depth at the origin versus the terminus, in a metagenome','growing cells carry more copies of the origin than of the terminus, so this peak-to-trough ratio reports the growth of a species in place, without culture (Korem and colleagues 2015)']];
  const t=wtable(n,['Method','Measures','Notes'],rows,n?[[10,13],[98,15],[200,25]]:[[24,18],[180,22],[350,40]],{y0:y+80,d0:.6,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:s+t.s};
}
/* ---------- chemostat ---------- */
const CH={mu:1.0,Ks:10,SR:200,Y:0.5};
const CHD=[{k:'D = 0.2 per h',D:.2},{k:'D = 0.5',D:.5},{k:'D = 0.8',D:.8},{k:'D = 0.9',D:.9},{k:'D = 1.0: washout',D:1.0}];
let chSel=1;
const monod=S=>CH.mu*S/(CH.Ks+S);
const chSS=D=>{const Dc=monod(CH.SR);if(D>=Dc)return {S:CH.SR,X:0,P:0,wash:true};const S=CH.Ks*D/(CH.mu-D),X=CH.Y*(CH.SR-S);return {S,X,P:D*X,wash:false};};
function vessel(cx,cy,w,h,dens,seed){
  let s=`<rect x="${cx-w/2}" y="${cy-h/2}" width="${w}" height="${h}" rx="10" fill="${GLASSF}" fill-opacity=".55" stroke="${GLASSE}" stroke-width="1.6"/>`;
  s+=`<rect x="${cx-w/2+3}" y="${cy-h/2+16}" width="${w-6}" height="${h-19}" rx="8" fill="${dens>0?TURB:BROTH}" opacity="${dens>0?FX(.35+.6*dens,2):1}"/>`;
  if(dens>0)s+=microbes(cx,cy+8,w*.38,h*.3,Math.round(4+22*dens),seed);
  return s;}
function scG5(n){
  const c=CHD[chSel], ss=chSS(c.D), dens=ss.X/100;
  let s='';
  const vx=n?180:130, vy=n?96:104;
  const rx=vx-(n?120:100), ox=vx+(n?118:100);
  s+=G('a-fade',0,`<rect x="${rx-22}" y="${vy-40}" width="44" height="70" rx="6" fill="${BROTH}" stroke="${GLASSE}" stroke-width="1.5"/>`+T(rx,vy+46,'fresh','note mid f11')+T(rx,vy+60,'medium','note mid f11')
    +vessel(vx,vy,92,96,dens,5)+T(vx,vy+66,'culture vessel','note mid f11')
    +`<rect x="${ox-20}" y="${vy-6}" width="40" height="46" rx="6" fill="${dens>0?TURB:BROTH}" fill-opacity=".6" stroke="${GLASSE}" stroke-width="1.5"/>`+T(ox,vy+56,'effluent','note mid f11'));
  s+=G('a-fade',.3,`<path d="M${rx} ${vy-40} V${vy-62} H${vx-14} V${vy-46}" stroke="${INK}" stroke-width="1.6" fill="none" marker-end="url(#ahp)"/>`
    +`<circle cx="${(rx+vx)/2}" cy="${vy-62}" r="8" fill="${PAL.gold}" stroke="${INK}"/>`+T((rx+vx)/2,vy-76,'pump, F','note mid f11 halo')
    +`<path d="M${vx+46} ${vy-28} H${ox} V${vy-10}" stroke="${INK}" stroke-width="1.6" fill="none" marker-end="url(#ahp)"/>`+T(vx+46+(ox-vx-46)/2+(n?0:4),vy-34,'overflow','note mid f11 halo'));
  const ax=n?{x:58,y:vy+104,w:270,h:130}:{x:330,y:40,w:270,h:140};
  const A=axes(ax.x,ax.y,ax.w,ax.h,{xr:[0,200],yr:[0,1.1],xt:[[0,'0'],[100,'100'],[200,'200']],yt:[[0,'0'],[.5,'0.5'],[1,'1.0']],xlab:'substrate S (mg/L)',ylab:'μ (per h)'});
  s+=A.s+G('a-fade',.4,curve(A,monod,{col:'#2F5276'})+ln(A.x,FX(A.py(CH.mu)),A.x+A.w,FX(A.py(CH.mu)),'#6A5B47',.8,'2 3')+T(A.x+A.w,FX(A.py(CH.mu)-5),'μmax','note end f10 halo')
    +ln(A.x,FX(A.py(c.D)),FX(A.px(Math.min(ss.S,200))),FX(A.py(c.D)),ss.wash?'#A4473A':'#6A5B47',1.4,'4 3')+(ss.wash?'':`<circle cx="${FX(A.px(ss.S))}" cy="${FX(A.py(c.D))}" r="4.5" fill="#4F7A3F"/>`)
    +T(FX(A.px(ss.wash?60:ss.S)+10),FX(A.py(c.D)+(ss.wash?-8:18)),ss.wash?'D above μ at any S':'μ = D at S*','note start f11 halo'));
  const by=n?A.y+A.h+80:A.y+A.h+60;
  const rows=ss.wash?[['Steady state','none: cells are washed out faster than they can divide'],['Substrate left','S rises to the feed concentration, 200 mg/L'],['Critical D',(n?'':'μmax·S_R/(Ks+S_R) ')+'≈ 0.95 per hour']]
    :[['Growth rate',(n?'μ = D = ':'μ = D = ')+c.D.toFixed(1)+' per h ('+Math.round(60*Math.LN2/c.D)+' min doubling)'],['Substrate left',(n?'S* = ':'S* = Ks·D/(μmax − D) = ')+FX(ss.S,1)+' mg/L'],['Biomass',(n?'X* = ':'X* = Y(S_R − S*) = ')+FX(ss.X,0)+' mg/L'],['Productivity','D·X* = '+FX(ss.P,0)+' mg/L per h']];
  let yy=by;const kx=n?16:24, vx2=n?140:190;
  s+=G('a-fade',.5,T(kx,yy-22,'Steady state at '+c.k.replace(': washout',''),'cname start f15'));
  rows.forEach((r,i)=>{const L=wrap(r[1],n?25:56);s+=G('a-fade',(.6+i*.08).toFixed(2),T(kx,yy,r[0],'lab start f13')+L.map((l,j)=>T(vx2,yy+j*16,l,'mono start f12')).join(''));yy+=L.length*16+8;});
  const p=para(kx,yy+8,'Illustrative values: μmax 1.0 per h, Ks 10 mg/L, feed S_R 200 mg/L, yield 0.5. In a chemostat the dilution rate D = F/V, not the medium, sets the growth rate: if cells grow faster than D they consume substrate until μ falls back to D. The leftover substrate S* depends on D but not on the feed, which sets only the biomass. Real affinities are far higher than drawn: Ks of E.\u00a0coli for glucose is tens of micrograms per litre (Senn and colleagues 1994).',n?50:92,'note start f13',17,.9);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:s+p.s};
}
function scG6(n){
  const A=n?axes(58,36,270,150,{xr:[0,1],yr:[0,2.4],xt:[[0,'0'],[.5,'0.5'],[1,'1.0']],yt:[[0,'0'],[1,'1'],[2,'2']],xlab:'growth rate μ (per h)',ylab:'qS (g/g per h)'})
    :axes(70,40,280,180,{xr:[0,1],yr:[0,2.4],xt:[[0,'0'],[.5,'0.5'],[1,'1.0']],yt:[[0,'0'],[1,'1'],[2,'2']],xlab:'growth rate μ (per h)',ylab:'qS (g/g per h)'});
  const m=.25,Ym=.5;
  let s=A.s+G('a-fade',.3,curve(A,u=>u/Ym+m,{col:'#2F5276'})+curve(A,u=>u/Ym,{col:'#6A5B47',dash:'4 3',w:1.4}));
  s+=G('a-fade',.6,`<circle cx="${A.x}" cy="${FX(A.py(m))}" r="4" fill="#3A2E22"/>`+T(FX(A.px(.14)),FX(A.py(.03)),'← m: maintenance','note start f11 halo')
    +T(FX(A.px(.62)),FX(A.py(.62/Ym+m)-10),'slope 1/Ymax','note end f11 halo')+T(FX(A.px(.78)),FX(A.py(.78/Ym)+18),'no maintenance','note start f11 halo'));
  const items=[['Pirt’s equation (1965)','qS = μ/Ymax + m. Substrate is spent on growth and on maintenance; dividing by μ gives 1/Yobs = 1/Ymax + m/μ, so the observed yield falls at low growth rates.'],['What maintenance pays for','Turnover of proteins and RNA, repair, motility, and keeping ion gradients against leaks. It is read off as the intercept when chemostats are run at several dilution rates, and it dominates the budget of slow-growing cells.'],['Yields and overflow','Aerobic E.\u00a0coli on glucose makes about 0.5 g dry cells per g glucose; per ATP, yields are near 10.5 g per mole (YATP, Bauchop and Elsden 1960). Fast-growing E.\u00a0coli also excretes acetate despite oxygen, because fermentation makes ATP at a lower proteome cost than respiration (Basan and colleagues 2015).']];
  const b=n?bullets(24,A.y+A.h+64,items,44,{d0:.9,gap:20}):bullets(390,50,items,30,{d0:.9,gap:28});
  const H=n?b.y-4:Math.max(b.y-4,A.y+A.h+50);
  return {vb:n?slim(H):wide(H),s:s+b.s};
}
/* ---------- growth laws: E. coli constants of Scott and colleagues (2010); the ribosomal sector tops out near 55% of the proteome ---------- */
const GL=[{k:'Poor medium',l:.5,b:.5,t:'poor medium, slow growth'},{k:'Good medium',l:1.0,b:1.0,t:'good medium'},{k:'Rich medium',l:1.6,b:1.6,t:'rich medium, fast growth'},{k:'+ Chloramphenicol',l:.5,b:1.0,t:'good medium + chloramphenicol'}];
let glSel=1;
const RMAX=.72, glr=l=>.087+l/4.5, glcm=(b,u)=>glr(b)+(b-u)*(RMAX-glr(b))/b;
function glPanel(x,y,w,g,fR){
  const fQ=.45, fP=.55-fR, bh=22, by=y+30, seg=[['Q',fQ,PAL.grey],['R',fR,LSU],['P',fP,PAL.green]];
  let s=T(x,y,'Proteome split (model)','cname start f14')+T(x,y+18,g.t,'note start f12'), xx=x;
  seg.forEach(([k,f,c])=>{const sw=w*f;s+=box(FX(xx),by,FX(sw),bh,c,2)+T(FX(xx+sw/2),by+15,k,'mono mid f10')+T(FX(xx+sw/2),by+bh+15,Math.round(f*100)+'%','mono mid f10');xx+=sw;});
  [['Q',PAL.grey,'core set, the same at every growth rate'],['R',LSU,'ribosomes and their partners'],['P',PAL.green,'metabolic enzymes and transporters']].forEach(([k,c,t],i)=>{const ly=by+bh+40+i*18;
    s+=box(x,ly-10,11,11,c,2)+T(x+17,ly,k+': '+t,'note start f12');});
  return s;
}
function scG7(n){
  const g=GL[glSel], cm=g.l!==g.b, rs=cm?glcm(g.b,g.l):glr(g.l), fR=.76*rs;
  const yt=[[0,'0'],[.2,'0.2'],[.4,'0.4'],[.6,'0.6'],[.8,'0.8']], xt=[[0,'0'],[1,'1'],[2,'2']];
  const A=n?axes(58,36,270,170,{xr:[0,2],yr:[0,.8],xt,yt,xlab:'growth rate λ (per h)',ylab:'RNA / protein',ydx:38})
    :axes(74,40,270,200,{xr:[0,2],yr:[0,.8],xt,yt,xlab:'growth rate λ (per h)',ylab:'RNA / protein',ydx:38});
  let s=A.s+G('a-fade',.3,curve(A,glr,{col:'#2F5276',from:.2,to:1.9}));
  const meds=[.5,1.0,1.6];
  s+=G('a-fade',.4,meds.map(l=>`<circle cx="${FX(A.px(l))}" cy="${FX(A.py(glr(l)))}" r="4" fill="#2F5276"/>`).join(''));
  s+=G('a-fade',.7,meds.map(l=>curve(A,u=>glcm(l,u),{col:'#A4473A',dash:'4 3',w:1.4,from:l*.25,to:l})).join(''));
  s+=G('a-fade',.9,T(FX(A.px(1.62)),FX(A.py(glr(1.6))+24),'richer media','note start f11 halo')+Tc(FX(A.px(.08)),FX(A.py(.75)),'chloramphenicol ⊣ translation','#A4473A',12,'note start halo'));
  s+=G('a-pop',1,(cm?`<circle cx="${FX(A.px(g.l))}" cy="${FX(A.py(rs))}" r="4" fill="#A4473A"/>`:'')+`<circle cx="${FX(A.px(g.l))}" cy="${FX(A.py(rs))}" r="8" fill="none" stroke="#2F5276" stroke-width="2"/>`);
  const py0=n?A.y+A.h+62:58;
  s+=G('a-fade',.6,glPanel(n?24:400,py0,n?312:216,g,fR));
  const items=[['Copenhagen, 1958','Schaechter, Maaløe and Kjeldgaard grew Salmonella in many media and found that cell mass and RNA per cell rose exponentially with growth rate. Growth rate, not the medium itself, set cell composition.'],
   ['First law: nutrients','In E.\u00a0coli the RNA/protein ratio, a proxy for ribosomes, rises linearly with growth rate as media improve (blue line): ribosomes limit growth and each works at a near-constant rate (Scott, Hwa and colleagues 2010).'],
   ['Second law: translation','Slowing ribosomes with chloramphenicol makes cells build more of them as growth falls (red lines). Both laws follow from three proteome sectors: a fixed Q, ribosomal R, at most about 55%, and metabolic P, which shrinks when R grows.'],
   ['How cells sense the rate','ppGpp rises as translation elongation slows and throttles ribosome synthesis, closing the loop (Wu and colleagues 2022). In very slow growth E.\u00a0coli idles some ribosomes and keeps the rest elongating at over half their top speed (Dai and colleagues 2016).']];
  const c=cards(n,items,{y:n?py0+150:A.y+A.h+56,num:1});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:s+c.s};
}
function scG8(n){
  const A=n?axes(58,36,270,150,{xr:[.5,1.5],yr:[0,1.6],xt:[[.5,'small'],[1,'average'],[1.5,'large']],yt:[[0,'0'],[1,'1']],xlab:'size at birth',ylab:'size added'})
    :axes(70,40,270,180,{xr:[.5,1.5],yr:[0,1.6],xt:[[.5,'small'],[1,'average'],[1.5,'large']],yt:[[0,'0'],[1,'1']],xlab:'size at birth',ylab:'size added'});
  let s=A.s+G('a-fade',.3,curve(A,b=>b,{col:'#6A5B47',dash:'4 3',w:1.4})+curve(A,b=>2-b,{col:'#6A5B47',dash:'1.5 3.5',w:1.6})+curve(A,b=>1,{col:'#2F5276',w:2.6}));
  s+=G('a-fade',.6,T(FX(A.px(1.48)),FX(A.py(1.48)+16),'timer','note end f11 halo')+T(FX(A.px(1.48)),FX(A.py(.52)-8),'sizer','note end f11 halo')+T(FX(A.px(.53)),FX(A.py(1)-8),'adder','note start f11 halo'));
  const rng=rnd(4);let dots='';for(let i=0;i<26;i++){const b=.7+rng()*.6,d=1+(rng()-.5)*.28;dots+=`<circle cx="${FX(A.px(b))}" cy="${FX(A.py(d))}" r="2.4" fill="#2F5276" opacity=".55"/>`;}
  s+=G('a-fade',.5,dots);
  /* nutrient sensor: UDP-glucose-bound UgtP (B. subtilis) or OpgH (E. coli) holds back FtsZ assembly */
  const cx=n?180:490, y0=n?A.y+A.h+58:44;
  const N={U:{x:cx,y:y0+34,w:124,t:'UDP-glucose',f:PAL.gold},S:{x:cx,y:y0+106,w:174,t:'UgtP (B.\u00a0subtilis)|OpgH (E.\u00a0coli)',f:PAL.lilac},Z:{x:cx,y:y0+184,w:100,t:'FtsZ ring',f:PAL.teal}};
  s+=G('a-fade',.8,T(cx,y0,'a nutrient sensor moves the set point','note mid f12')+flow(N,[['U','S','binds',{side:1}]])
    +inh(cx,y0+106+25,cx,y0+184-20)+Tc(cx+10,y0+151,'delays assembly','#A4473A',12,'note start')
    +T(cx,y0+220,'rich medium: division comes later,','note mid f12')+T(cx,y0+236,'so cells are larger','note mid f12'));
  const items=[['The adder','E.\u00a0coli and Caulobacter crescentus (Campos and colleagues 2014), and E.\u00a0coli and B.\u00a0subtilis in mother machines (Taheri-Araghi and colleagues 2015), add a constant size between birth and division whatever their birth size. A deviation from average halves each generation. The archaeon Halobacterium salinarum does the same (2018).'],
   ['Where it comes from','Division proteins such as FtsZ are made in step with growth and trigger division at a threshold number. Making FtsZ oscillate broke the adder in E.\u00a0coli; oscillating the replication initiator DnaA did not (Si and colleagues 2019).'],
   ['Size and growth rate','Richer media give larger cells, exponentially so (Schaechter’s law). Replication starts at a fixed cell mass per origin (Donachie 1968); with about 40 min to replicate and 20 min more to divide in E.\u00a0coli B/r, fast cells start new rounds before the last has finished (Cooper and Helmstetter 1968).'],
   ['Why not a sizer or a timer?','A pure timer never corrects a cell born too big or too small. A pure sizer corrects in one generation but needs a precise ruler; fission yeast comes close. The adder needs only a count of molecules made since birth, and still keeps sizes stable.']];
  const c=cards(n,items,{y:n?y0+258:Math.max(A.y+A.h+56,y0+256),num:1});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:s+c.s};
}
const S=[
 {p:1,title:'Growing by doubling',draw:scG1,text:"Bacteria multiply by binary fission: one cell grows and divides into two. Because every new cell can divide again, populations grow exponentially, until a nutrient runs out or waste builds up. Simple quantitative laws connect growth rate, cell composition and cell size, and in the last fifteen years they have been traced to molecular mechanisms."},
 {p:1,title:'The batch growth curve',chips:'phase',draw:scG2,text:"Inoculate a flask of broth and count the cells over a day, and the plot of log cell number against time shows four phases. Pick a phase to see what the cells are doing. The shape changes with the organism and the medium, but the phases are almost universal, and each has its own programme of gene expression."},
 {p:1,title:'Exponential growth in numbers',draw:scG3,text:"In exponential growth the number of cells doubles every generation time. The specific growth rate μ, the natural log of two divided by the doubling time, is the slope of the line on a log plot and is the quantity physiologists usually compare. Doubling times range from ten minutes to about two weeks, more than a thousandfold."},
 {p:1,title:'Measuring growth',draw:scG4,text:"There is no single measure of growth. Turbidity is quick but counts dead cells and debris; plate counts give viable cells but take a day and miss clumps and cells that will not grow on the plate. Microfluidic devices follow single cells for hundreds of generations, and sequencing coverage can report growth without any culture. Choose the method that answers the question, and calibrate one against another."},
 {p:2,title:'The chemostat',chips:'chemo',draw:scG5,text:"Monod, and independently Novick and Szilard, described the chemostat in 1950. Fresh medium is pumped in at a fixed rate and culture overflows at the same rate, so cells must grow as fast as they are diluted. Pick a dilution rate: below the critical value a steady state forms, marked in green; above it the culture washes out."},
 {p:2,title:'Yield and maintenance',draw:scG6,text:"Not all substrate becomes cells. Some is spent just staying alive, and that maintenance cost matters most when growth is slow. Pirt’s simple linear model separates the two and is still how yields from chemostats are analysed. At the other extreme, fast-growing cells waste carbon as acetate because that saves protein."},
 {p:3,title:'Ribosomes and growth rate',chips:'law',draw:scG7,text:"Fast-growing bacteria are packed with ribosomes. Since Schaechter, Maaløe and Kjeldgaard’s work in Copenhagen in 1958, growth rate has been known to set cell composition. Scott and Hwa’s growth laws of 2010 turned this into a quantitative theory of how cells divide their proteome. Pick a condition to see the ribosomal share move along the two lines, at the expense of metabolic enzymes."},
 {p:3,title:'Cell size and the adder',draw:scG8,text:"How does a cell know when to divide? Tracking thousands of single cells in microfluidic channels showed that many bacteria add a fixed amount of size each cycle, whatever size they were born. This adder behaviour corrects cells born too large or too small within a few generations. It arises because division proteins build up to a threshold, and nutrient sensors acting on FtsZ shift the set point."}];
S.forEach(sc=>{const d=sc.draw;sc.draw=n=>{const r=d(n);return {vb:r.vb,s:ITAL(r.s)};};});
const CHIPS={phase:{list:GPH.map(p=>p.k),get:()=>gphSel,set:k=>gphSel=k},chemo:{list:CHD.map(c=>c.k),get:()=>chSel,set:k=>chSel=k},law:{list:GL.map(g=>g.k),get:()=>glSel,set:k=>glSel=k}};
