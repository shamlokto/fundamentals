/*META
{"title":"Models of Growth and Spread","eyebrow":"Quantitative literacy · an animated primer","h1":"Writing biology as equations, deterministic and stochastic, and knowing when to trust them","parts":["Growth","Interactions","Networks and noise","Epidemics and limits"],"foot":"Research-grade primer (Pass 2). All curves are computed in your browser from the equations shown, with illustrative parameters; the stochastic traces are single Gillespie runs from a fixed random seed, and their statistics come from 20,000 mRNA lifetimes of simulated time. Real systems add lag, space, regulation and evolution. Population genetics is treated more fully in the Mutation, Selection and Drift primer.","description":"Why model; exponential and logistic growth; Monod kinetics and the chemostat; Lotka–Volterra predator–prey dynamics and the phase plane; selection as a growth model; flux balance analysis; stochastic gene expression, the chemical master equation and the Gillespie algorithm; SIR and SEIR epidemic models; identifiability, validation and the limits of models."}
META*/
const SIRS=[{k:'R₀ = 0.8',r:.8},{k:'R₀ = 1.5',r:1.5},{k:'R₀ = 2.5',r:2.5},{k:'R₀ = 4',r:4}];
let sirSel=2;
/* SIR by Euler steps of 0.1 day; infectious period 1/γ = 7 days; lat > 0 adds an exposed class with a latent period of lat days (SEIR) */
function moSIR(R0,lat){const g=1/7, b=R0*g, dt=.1, sg=lat?1/lat:0;let S=.999,E=0,I=.001,Rr=0;const out=[[0,S,I,Rr]];out.pk=[0,I];
  for(let k=1;k<=2000;k++){const inf=b*S*I*dt, rec=g*I*dt, pr=lat?sg*E*dt:inf;S-=inf;E+=inf-pr;I+=pr-rec;Rr+=rec;if(I>out.pk[1])out.pk=[k*dt,I];if(k%5===0)out.push([k*dt,S,I,Rr]);}return out;}
function moLV(){let B=4,P=1;const dt=.01,out=[[0,B,P]];const f=(b,p)=>[b-.5*b*p,.25*b*p-.75*p];
  for(let k=1;k<=3000;k++){const k1=f(B,P),k2=f(B+k1[0]*dt/2,P+k1[1]*dt/2),k3=f(B+k2[0]*dt/2,P+k2[1]*dt/2),k4=f(B+k3[0]*dt,P+k3[1]*dt);
    B+=dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]);P+=dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1]);if(k%10===0)out.push([k*dt,B,P]);}return out;}
const moPath=(A,pts,col,w,dash)=>`<path d="${pts.map((p,i)=>(i?'L':'M')+FX(A.px(p[0]))+' '+FX(A.py(p[1]))).join(' ')}" stroke="${col}" stroke-width="${w||2.2}" fill="none"${dash?` stroke-dasharray="${dash}"`:''}/>`;
/* Stochastic mRNA: time in units of the mRNA lifetime (γ = 1). Constitutive: made at rate kb. Bursty (telegraph model): the promoter
   switches on at rate kon and off at rate koff, and makes mRNA at rate ks while on. */
const STO=[{k:'Mean 2',kb:2,ymax:8,yt:[0,2,4,6,8],seed:11,h:'Constitutive promoter, mean 2',t:'Two mRNAs on average, so the cell is often empty: the Poisson law gives no copies at all for exp(−2) ≈ 14% of the time. The rate equation, which says “2”, describes no actual cell.'},
 {k:'Mean 20',kb:20,ymax:40,yt:[0,10,20,30,40],seed:5,h:'Constitutive promoter, mean 20',t:'Twenty on average: relative fluctuations shrink to 1/√20 ≈ 22%, and the trace hugs the rate-equation curve. Large numbers are why rate equations work for abundant molecules.'},
 {k:'Bursty, mean 20',kon:2,koff:10,ks:120,ymax:80,yt:[0,20,40,60,80],seed:3,h:'Bursty promoter, mean 20',t:'The promoter switches on twice per mRNA lifetime and fires about 12 mRNAs each time. The mean is still 20, but the variance is several-fold larger and the Poisson curve no longer fits.'}];
let stoSel=1;
const moRng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const STOC=[];
/* Gillespie’s direct method: exponential waiting time with the summed propensity, then pick the reaction in proportion to its propensity */
function moGil(i){if(STOC[i])return STOC[i];const c=STO[i], r=moRng(c.seed), TT=20000, burn=20, hist=new Array(c.ymax*3+1).fill(0);
  let t=0,m=0,on=0,w=0,s1=0,s2=0;const traj=[[0,0]];
  while(t<TT){const a1=c.ks?(on?c.ks:0):c.kb, a2=m, a3=c.ks?(on?c.koff:c.kon):0, a0=a1+a2+a3, tn=Math.min(TT,t-Math.log(1-r())/a0);
    if(tn>burn){const d=tn-Math.max(t,burn);hist[Math.min(m,hist.length-1)]+=d;w+=d;s1+=d*m;s2+=d*m*m;}
    t=tn;if(t>=TT)break;
    const u=r()*a0;if(u<a1)m++;else if(u<a1+a2)m--;else{on=1-on;continue;}
    if(t<=40)traj.push([t,m]);}
  const mean=s1/w, vr=s2/w-mean*mean, th=c.ks?1+c.ks*c.koff/((c.kon+c.koff)*(c.kon+c.koff+1)):1;
  return STOC[i]={traj,hist:hist.map(v=>v/w),mean,vr,fano:vr/mean,th};}
function scM1(n){return introPlate(n,{q:'What can a few equations tell us that experiments alone cannot?',
  belief:'A model states assumptions precisely enough to calculate their consequences. It can predict what an experiment should show, estimate what cannot be measured directly, such as a growth rate, a flux or a reproduction number, and expose which assumptions matter. It is only as good as those assumptions and the data used to test it.',
  items:['Exponential and logistic growth','Monod kinetics and the chemostat','Predators and prey: Lotka–Volterra','Selection as a growth model','Flux balance analysis','Noise: master equation and Gillespie','SIR and SEIR epidemics','Identifiability, validation and limits'],
  art:(cx,cy)=>{const x0=cx-90,y0=cy+50,f=t=>y0-100/(1+Math.exp(-(t-90)/18));let d='',d2='';
    for(let t=0;t<=180;t+=3){d+=(d?' L':'M')+(x0+t)+' '+FX(f(t));}for(let t=0;t<=112;t+=3){d2+=(d2?' L':'M')+(x0+t)+' '+FX(y0-5*Math.exp(t/37.5));}
    return ln(x0,y0,x0+180,y0,'#6A5B47',1.2)+ln(x0,y0,x0,y0-110,'#6A5B47',1.2)+`<path d="${d2}" stroke="#6A5B47" stroke-width="2" fill="none" stroke-dasharray="5 3"/><path d="${d}" stroke="#2F5276" stroke-width="2.2" fill="none"/>`+T(cx,y0+18,'population over time','note mid f11');},artH:150});}
function scM2(n){
  const r=.9, N0=.01, te=Math.log(1.2/N0)/r;
  const ax={xr:[0,10],yr:[0,1.2],xt:[[0,'0'],[2,'2'],[4,'4'],[6,'6'],[8,'8'],[10,'10']],yt:[[0,'0'],[.5,'K/2'],[1,'K']],xlab:'time (h)',ylab:'cells (linear scale)'};
  const A=n?axes(50,30,286,170,ax):axes(70,36,300,200,ax);
  let s=A.s+ln(A.x,FX(A.py(1)),A.x+A.w,FX(A.py(1)),'#9A8F7C',1,'4 3');
  s+=G('a-fade',.2,curve(A,t=>N0*Math.exp(r*t),{col:'#6A5B47',dash:'6 3',to:te})+T(FX(A.px(te)-6),FX(A.py(1.2)+12),'exponential','note end f11 halo'));
  s+=G('a-fade',.5,curve(A,t=>1/(1+(1/N0-1)*Math.exp(-r*t)),{col:'#2F5276'})+T(FX(A.px(9.6)),FX(A.py(1)+16),'logistic','note end f11 halo'));
  const items=[['Exponential','dN/dt = rN, so N = N₀·exp(rt) and the doubling time is ln 2 / r. E. coli in rich medium at 37 °C doubles in about 20 minutes: r ≈ 2.1 per hour.'],
   ['Logistic (Verhulst, 1838)','dN/dt = rN(1 − N/K). Growth slows as N nears the carrying capacity K; the population grows fastest at K/2.']];
  const b=n?bullets(24,A.y+A.h+60,items,44,{d0:.8,gap:20}):bullets(410,52,items,28,{d0:.8,gap:22});
  const cd=cards(n,[['Fit on a log scale','Plot ln N against time: exponential phase is a straight line of slope r. Fit only that window, and dilute dense cultures before reading, because optical density tracks biomass only at low readings.'],
   ['Lag and decline','Real batch cultures add a lag while cells adjust and a decline after stationary phase. The Baranyi–Roberts model (1994) gives lag its own physiological-state variable and is a standard of predictive food microbiology.'],
   ['What K hides','In the logistic model the brake is density itself. In a flask the brake is a nutrient running out or a waste product building up, which the Monod model on the next plate makes explicit.'],
   ['Growth laws','Across media, the ribosome content of E. coli rises in a straight line with growth rate (Scott and colleagues, 2010). The growth rate r is therefore not just a fitted constant: it reports how the cell allocates its proteome.']],{cw:5.6,y:n?b.y-6:Math.max(b.y-6,A.y+A.h+50)});
  return {vb:n?slim(cd.y+2):wide(cd.y+4),s:s+b.s+cd.s};
}
function scM3(n){
  const A=n?axes(66,30,270,160,{xr:[0,10],yr:[0,1.1],xt:[[0,'0'],[1,'Ks'],[5,'5 Ks'],[10,'10 Ks']],yt:[[0,'0'],[.5,'½ μmax'],[1,'μmax']],ydx:50,xlab:'substrate concentration S',ylab:'growth rate μ'})
    :axes(84,36,286,190,{xr:[0,10],yr:[0,1.1],xt:[[0,'0'],[1,'Ks'],[5,'5 Ks'],[10,'10 Ks']],yt:[[0,'0'],[.5,'½ μmax'],[1,'μmax']],ydx:52,xlab:'substrate concentration S',ylab:'growth rate μ'});
  let s=A.s+ln(A.x,FX(A.py(1)),A.x+A.w,FX(A.py(1)),'#9A8F7C',1,'4 3');
  s+=G('a-fade',.2,curve(A,x=>x/(1+x),{col:'#2F5276'})+ln(FX(A.px(1)),FX(A.py(.5)),FX(A.px(1)),A.y+A.h,'#6A5B47',1,'3 3')+ln(A.x,FX(A.py(.5)),FX(A.px(1)),FX(A.py(.5)),'#6A5B47',1,'3 3')+`<circle cx="${FX(A.px(1))}" cy="${FX(A.py(.5))}" r="4.5" fill="${GREEN}" stroke="${INK}" stroke-width=".7"/>`);
  s+=G('a-fade',.4,T(FX(A.px(5.6)),FX(A.py(.52)),'μ = μmax · S / (Ks + S)','mono mid f12 halo'));
  const items=[['Monod (1949)','Growth rate saturates with substrate, as an enzyme’s rate does. Ks is the concentration giving half the maximum rate; for sugars taken up by high-affinity transporters it is often micromolar.'],
   ['Yield','Biomass made per unit of substrate consumed, Y. Substrate falls as dS/dt = −μX / Y.']];
  const b=n?bullets(24,A.y+A.h+60,items,44,{d0:.8,gap:20}):bullets(410,52,items,28,{d0:.8,gap:22});
  const cd=cards(n,[['The chemostat (1950)','Novick and Szilard described and named it in 1950. Fresh medium flows in at dilution rate D and culture flows out at the same rate. At steady state μ = D, so the experimenter, not the cell, sets the growth rate.'],
   ['Steady state and washout','The residual substrate is S* = Ks·D / (μmax − D), whatever the feed concentration S₀, and the biomass is X* = Y(S₀ − S*). If D exceeds μmax·S₀ / (Ks + S₀), cells are washed out faster than they divide.'],
   ['Why Ks is slippery','Cells adapt their uptake systems to scarcity. For E. coli on glucose, long-term adaptation lowers Ks from about 5 mg/L to about 30 µg/L (Kovárová-Kovar and Egli, 1998). Treat a fitted Ks as a property of the culture history too.'],
   ['Selection in the chemostat','A low S* favours mutants with better uptake, so long runs evolve. Novick and Szilard (1950) used the constant growth rate of the chemostat to measure spontaneous mutation rates.']],{cw:5.6,y:n?b.y-6:Math.max(b.y-6,A.y+A.h+50)});
  return {vb:n?slim(cd.y+2):wide(cd.y+4),s:s+b.s+cd.s};
}
function scM4(n){
  const D=moLV();
  const ax={xr:[0,30],yr:[0,10],xt:[[0,'0'],[10,'10'],[20,'20'],[30,'30']],yt:[],xlab:'time (arbitrary units)',ylab:'abundance'};
  const A=n?axes(46,30,290,160,ax):axes(60,36,300,190,ax);
  let s=A.s+G('a-fade',.2,moPath(A,D.map(p=>[p[0],p[1]]),'#4F7A3F',2.2))+G('a-fade',.5,moPath(A,D.map(p=>[p[0],p[2]]),'#7D4A98',2.2,'6 3'));
  const ly=A.y+A.h+50, lx=n?40:A.x+10;
  s+=G('a-fade',.7,ln(lx,ly-4,lx+22,ly-4,'#4F7A3F',2.4)+T(lx+28,ly,'bacteria (prey)','note start f11')+ln(lx+150,ly-4,lx+172,ly-4,'#7D4A98',2.4,'6 3')+T(lx+178,ly,'phage (predator)','note start f11'));
  /* phase plane: phage against bacteria; the orbit circles the equilibrium B* = m/ca = 3, P* = r/a = 2 */
  const ax2={xr:[0,7],yr:[0,4.5],xlab:'bacteria',ylab:'phage'};
  const A2=n?axes(110,ly+44,170,140,ax2):axes(456,50,150,150,ax2);
  const q=D[12], q2=D[13];
  s+=A2.s+G('a-fade',.9,T(A2.x+A2.w/2,A2.y-10,'the same run as an orbit','note mid f11')+moPath(A2,D.slice(0,78).map(p=>[p[1],p[2]]),'#2F5276',2.2)
    +arw(FX(A2.px(q[1])),FX(A2.py(q[2])),FX(A2.px(q2[1])),FX(A2.py(q2[2])),{blue:1,w:2.2})
    +`<circle cx="${FX(A2.px(3))}" cy="${FX(A2.py(2))}" r="3.6" fill="${INK}"/>`+T(FX(A2.px(3)),FX(A2.py(2)-9),'B*, P*','note mid f11 halo'));
  const items=[['The equations','dB/dt = rB − aBP for bacteria; dP/dt = caBP − mP for phage. Prey grow alone, predators need prey, and encounters scale with B × P (mass action). For phage, a is the adsorption rate and c the burst size. Lotka (1925) and Volterra (1926) arrived at them independently.'],
   ['Cycles that never settle','Prey rise, predators follow, prey crash, predators starve; predator peaks trail prey peaks. The orbit circles the equilibrium B* = m/ca, P* = r/a for ever, with an amplitude fixed by the starting point: a fragile, neutrally stable feature that any added realism destroys.'],
   ['Phage and bacteria in chemostats','Levin, Stewart and Chao (1977) added a limiting resource and tested the model with E. coli and phage T2. Bohannan and Lenski (1997) enriched the glucose supply of E. coli B and T4: the phage rose far more than the bacteria and both populations became less stable, as prey-dependent theory predicts.'],
   ['Many species','Generalised Lotka–Volterra models give every pair of taxa an interaction coefficient. Stein and colleagues (2013) fitted one to mouse gut time series to ask which taxa protect against Clostridioides difficile after antibiotics. Resistance mutants, refuges and lysogeny damp real cycles.']];
  const b=bullets(n?24:30,n?A2.y+A2.h+50:ly+34,items,n?44:88,{d0:1.1,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scM5(n){
  const art=(cx,cy,nn)=>{const w=nn?280:240,h=150,A=axes(cx-w/2+20,cy-h/2-10,w-20,h,{xr:[0,100],yr:[0,1],xt:[[0,'0'],[50,'50'],[100,'100']],yt:[[0,'0'],[.5,'0.5'],[1,'1']],xlab:'generations',ylab:'mutant frequency'});
    const p=(t,sc)=>.01*Math.exp(sc*t)/(.99+.01*Math.exp(sc*t));
    return A.s+curve(A,t=>p(t,.2),{col:'#2F5276'})+curve(A,t=>p(t,.1),{col:'#C17A2C',dash:'5 3'})+T(FX(A.px(24)),FX(A.py(.9)),'s = 0.2','note end f11 halo')+T(FX(A.px(64)),FX(A.py(.5)),'s = 0.1','note start f11 halo');};
  return artBullets(n,art,270,210,[['Selection is growth','A mutant growing a fraction s faster than its parent rises along a logistic curve in frequency: ln[p / (1 − p)] climbs in a straight line of slope s. A 10% advantage takes it from 1% to 99% in about 90 generations.'],
   ['Measuring s','Competition assays read s from that slope: mix two marked strains, count both at the start and the end, and divide the change in their log ratio by the generations elapsed. Lenski’s long-term E. coli experiment, begun in 1988, scores fitness against the ancestor in this way.'],
   ['Most new winners are lost','A single new beneficial mutant survives with probability of only about 2s (Haldane, 1927), because drift removes most while they are rare.'],
   ['Drift and supply','Drift scales with 1/N; the supply of new mutations with N times the mutation rate. Bacterial populations are huge, so supply rarely limits.'],
   ['See also','The Mutation, Selection and Drift primer develops these ideas with simulations.']],{gap:20,wn:40});
}
function scM6(n){
  const N=n?{o:{x:60,y:50,w:84,t:'glucose|outside'},a:{x:180,y:50,w:60,t:'A',f:PAL.gold},bm:{x:300,y:50,w:84,t:'biomass',f:PAL.green},ac:{x:180,y:140,w:84,t:'acetate',f:PAL.grey}}
    :{o:{x:70,y:70,w:90,t:'glucose|outside'},a:{x:200,y:70,w:60,t:'A',f:PAL.gold},bm:{x:330,y:70,w:90,t:'biomass',f:PAL.green},ac:{x:200,y:170,w:90,t:'acetate',f:PAL.grey}};
  let s=G('a-fade',0,flow(N,[['o','a','v₁',{side:-1}],['a','bm','v₂',{side:-1}],['a','ac','v₃',{side:1}]]));
  const mx=n?40:40, my=n?200:228;
  s+=G('a-fade',.3,T(mx,my,'S · v = 0 for A:','mono start f12')+T(mx,my+20,'v₁ − v₂ − v₃ = 0','mono start f12')+T(mx,my+44,'bounds: v₁ ≤ 10, v₂ ≤ 8','mono start f12')+T(mx,my+64,'objective: maximise v₂','mono start f12'));
  const A=n?axes(70,my+110,250,180,{xr:[0,11],yr:[0,11],xt:[[0,'0'],[4,'4'],[8,'8']],yt:[[0,'0'],[4,'4'],[8,'8']],xlab:'v₂ (to biomass)',ylab:'v₃ (to acetate)',ydx:26})
    :axes(440,36,170,170,{xr:[0,11],yr:[0,11],xt:[[0,'0'],[4,'4'],[8,'8']],yt:[[0,'0'],[4,'4'],[8,'8']],xlab:'v₂ (to biomass)',ylab:'v₃ (to acetate)',ydx:26});
  const poly=[[0,0],[8,0],[8,2],[0,10]].map(p=>FX(A.px(p[0]))+','+FX(A.py(p[1]))).join(' ');
  s+=A.s+G('a-fade',.6,`<polygon points="${poly}" fill="${PAL.blue}" opacity=".7" stroke="#2F5276" stroke-width="1.2"/>`+ln(FX(A.px(8)),FX(A.py(0)),FX(A.px(8)),FX(A.py(2)),GREEN,3.5)
    +T(FX(A.px(2.6)),FX(A.py(3)),'feasible','note mid f11 halo')+T(FX(A.px(8.4)),FX(A.py(2)-8),'optimum','note start f11 halo'));
  const by=n?A.y+A.h+64:336;
  const b=bullets(n?24:30,by,[['Steady state','S is the stoichiometric matrix (metabolites × reactions) and v the vector of fluxes. S·v = 0 says each internal metabolite is made as fast as it is used.'],
   ['Constraints and objective','Bounds come from measured uptake, irreversibility and enzyme capacity. Linear programming then finds the fluxes that maximise an objective, usually biomass (Orth, Thiele and Palsson, 2010). No kinetic constants are needed.'],
   ['Genome scale','iML1515 for E. coli K-12 MG1655 (Monk and colleagues, 2017) holds 1,515 genes, 2,719 reactions and 1,192 metabolites, and predicted gene essentiality across 16 conditions with 93.4% accuracy. Optima are often not unique: here any point on the green edge maximises v₂, which flux variability analysis reports.'],
   ['Where it fails','Plain FBA knows nothing of regulation or the cost of making enzymes, so it does not predict acetate overflow in fast aerobic growth; proteome-allocation models do (Basan and colleagues, 2015). For knockouts, MOMA (Segrè, Vitkup and Church, 2002) assumes minimal rerouting of flux instead of optimal growth.']],n?44:88,{d0:.9,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scM7(n){
  const c=STO[stoSel], g=moGil(stoSel), ym=c.ymax, k0=c.ks?c.ks*c.kon/(c.kon+c.koff):c.kb;
  const ax={xr:[0,40],yr:[0,ym],xt:[[0,'0'],[10,'10'],[20,'20'],[30,'30'],[40,'40']],yt:c.yt.map(v=>[v,String(v)]),xlab:'time (mRNA lifetimes)',ylab:'mRNA molecules in the cell'};
  const A=n?axes(46,30,220,170,ax):axes(56,36,250,190,ax);
  let d=`M${FX(A.px(0))} ${FX(A.py(0))}`;g.traj.forEach(p=>{d+=` H${FX(A.px(p[0]))} V${FX(A.py(Math.min(p[1],ym)))}`;});d+=` H${FX(A.px(40))}`;
  let s=A.s+G('a-fade',.2,`<path d="${d}" stroke="#2F5276" stroke-width="1.3" fill="none"/>`)+G('a-fade',.5,curve(A,t=>k0*(1-Math.exp(-t)),{col:INK,w:2,dash:'6 4'}));
  /* marginal distribution: share of time spent at each copy number (bars), and the Poisson law with the same mean (dashed) */
  const hx=A.x+A.w+10, hw=n?60:64, lf=[0];for(let m=1;m<=ym;m++)lf.push(lf[m-1]+Math.log(m));
  const pois=m=>Math.exp(-k0+m*Math.log(k0)-lf[m]), pm=Math.max(...g.hist.slice(0,ym+1),...[...Array(ym+1).keys()].map(pois)), bh=A.h/ym;
  let hs='',pl='';for(let m=0;m<=ym;m++){const y=A.py(m), y1=Math.max(A.y,y-bh/2), y2=Math.min(A.y+A.h,y+bh/2);
    hs+=`<rect x="${hx}" y="${FX(y1)}" width="${FX(Math.max(.2,hw*g.hist[m]/pm))}" height="${FX(y2-y1)}" fill="${PAL.blue}"/>`;pl+=(pl?' L':'M')+FX(hx+hw*pois(m)/pm)+' '+FX(y);}
  s+=G('a-fade',.7,hs+ln(hx,A.y,hx,A.y+A.h,'#6A5B47',1.3)+`<path d="${pl}" stroke="${INK}" stroke-width="1.4" fill="none" stroke-dasharray="3 3"/>`+T(hx+hw/2,A.y+A.h+32,'distribution','note mid f12'));
  const ly=A.y+A.h+54, lx=n?24:A.x-30;
  s+=G('a-fade',.9,ln(lx,ly-4,lx+18,ly-4,'#2F5276',1.6)+T(lx+26,ly,'one cell: a single Gillespie run','note start f11')
    +ln(lx,ly+14,lx+18,ly+14,INK,2,'6 4')+T(lx+26,ly+18,'rate equation: the average cell','note start f11')
    +box(lx,ly+27,18,9,PAL.blue,1)+T(lx+26,ly+36,'share of time at each copy number','note start f11')
    +ln(lx,ly+50,lx+18,ly+50,INK,1.4,'3 3')+T(lx+26,ly+54,'Poisson law with the same mean','note start f11'));
  const bx=n?16:410, by=n?ly+90:52;
  const t=G('a-fade',1,T(bx,by,c.h,'cname start f15')+T(bx,by+22,'mean '+g.mean.toFixed(1)+', variance '+g.vr.toFixed(1),'mono start f12')+T(bx,by+40,'Fano '+g.fano.toFixed(2)+' (theory '+g.th.toFixed(2)+')','mono start f12')+T(bx,by+58,'noise (CV) '+Math.round(100*Math.sqrt(g.vr)/g.mean)+'%','mono start f12'));
  const p=para(bx,by+82,c.t,n?50:30,'lab start f13',17,1);
  const cd=cards(n,[['Why noise','A bacterium holds one to a few copies of a gene and often only a handful of each mRNA, so reactions fire as discrete random events. Rate equations describe the average cell; single cells scatter around it.'],
   ['The chemical master equation','dP(m)/dt = k·P(m − 1) + γ(m + 1)·P(m + 1) − (k + γm)·P(m): probability flows between neighbouring copy numbers. For birth and death the steady state is Poisson with mean k/γ, so the Fano factor (variance over mean) is 1.'],
   ['Gillespie’s algorithm (1976–77)','Draw the waiting time to the next event from an exponential distribution whose rate is the sum of all propensities, choose which reaction fires in proportion to its propensity, update the counts and repeat. Every run is an exact sample path of the master equation.'],
   ['Bursts in real cells','Golding and colleagues (2005) watched single mRNAs appear in bursts in living E. coli; Elowitz and colleagues (2002) split noise into intrinsic and extrinsic parts with two reporters; Taniguchi and colleagues (2010) found gamma-distributed protein numbers across 1,018 E. coli genes.']],{cw:5.6,y:n?p.y+10:Math.max(p.y+10,ly+70)});
  return {vb:n?slim(cd.y+2):wide(cd.y+4),s:s+t+p.s+cd.s};
}
function scM8(n){
  const c=SIRS[sirSel], D=moSIR(c.r), E=moSIR(c.r,3), peak=[D.pk[0],0,D.pk[1]], fin=D[D.length-1][3], g=1/7;
  const ax={xr:[0,200],yr:[0,1],xt:[[0,'0'],[50,'50'],[100,'100'],[150,'150'],[200,'200']],yt:[[0,'0'],[.5,'0.5'],[1,'1']],xlab:'days',ylab:'fraction of population'};
  const A=n?axes(46,30,290,170,ax):axes(70,36,300,200,ax);
  let s=A.s+G('a-fade',.1,moPath(A,D.map(p=>[p[0],p[1]]),'#2F5276',2.2))+G('a-fade',.3,moPath(A,D.map(p=>[p[0],p[2]]),'#C17A2C',2.6))+G('a-fade',.5,moPath(A,D.map(p=>[p[0],p[3]]),'#4F7A3F',2.2,'6 3'))
    +G('a-fade',.7,moPath(A,E.map(p=>[p[0],p[2]]),'#C17A2C',1.6,'2 3'));
  const ly=A.y+A.h+50, lx=n?30:A.x;
  s+=G('a-fade',.8,[['#2F5276','S susceptible',''],['#C17A2C','I infectious',''],['#4F7A3F','R recovered','6 3']].map((L,i)=>{const x=lx+i*(n?104:110);return ln(x,ly-4,x+18,ly-4,L[0],2.4,L[2])+T(x+23,ly,L[1],'note start f11');}).join('')
    +ln(lx,ly+14,lx+18,ly+14,'#C17A2C',1.8,'2 3')+T(lx+23,ly+18,'I with a 3-day latent period (SEIR)','note start f11'));
  const bx=n?16:396, by=n?ly+54:52;
  const hit=c.r>1?Math.round((1-1/c.r)*100)+'%':'none', pct=v=>v<.01?(v*100).toFixed(1)+'%':Math.round(v*100)+'%';
  const tt=(Math.LN2/(g*Math.abs(c.r-1))).toFixed(1);
  const t=G('a-fade',.9,T(bx,by,c.k,'cname start f15')+T(bx,by+22,c.r>1?'peak infectious '+Math.round(peak[2]*100)+'%, day '+Math.round(peak[0]):'no epidemic: cases only fall','mono start f12')+T(bx,by+40,'ever infected '+pct(fin),'mono start f12')+T(bx,by+58,'herd immunity threshold '+hit,'mono start f12')
    +T(bx,by+76,(c.r>1?'early doubling time ':'halving time ')+tt+' d','mono start f12'));
  const p=para(bx,by+100,'dS/dt = −βSI, dI/dt = βSI − γI, dR/dt = γI (Kermack and McKendrick, 1927), with R₀ = β/γ and an infectious period 1/γ of 7 days.',n?50:32,'note start f12',16,1);
  const q=para(bx,p.y+10,'SEIR adds an exposed, not yet infectious class E. It delays and flattens the peak but leaves R₀ and the final size unchanged.',n?50:32,'note start f12',16,1.2);
  const cd=cards(n,[['Threshold and overshoot','The infectious fraction peaks when S has fallen to 1/R₀, that is, at the herd-immunity threshold 1 − 1/R₀. Infections continue on the way down, so the final size z, the solution of z = 1 − exp(−R₀z), overshoots it.'],
   ['R₀ is not a constant of nature','It combines contact rate, transmission probability and duration, so it changes with behaviour and setting. Measles is often quoted at 12–18, but a 2017 systematic review (Guerra and colleagues) found estimates well outside that range.'],
   ['From growth rate to R₀','Early cases grow as exp[(R₀ − 1)γt] in SIR, but the same growth rate implies a different R₀ under another generation-time distribution (Wallinga and Lipsitch, 2007), which is why SEIR and SIR fits disagree.'],
   ['Beyond SIR','SIS for infections that leave no lasting immunity, such as bacterial carriage; age structure and contact matrices; and stochastic versions, in which an outbreak seeded by one case dies out by chance with probability 1/R₀.']],{cw:5.6,y:n?q.y+10:Math.max(q.y+10,ly+36)});
  return {vb:n?slim(cd.y+2):wide(cd.y+4),s:s+t+p.s+q.s+cd.s};
}
function scM9(n){
  const it=[{t:'observe',w:84,f:PAL.blue},{t:'formulate|assumptions',w:110,f:PAL.gold},{t:'fit|parameters',w:90,f:PAL.lilac},{t:'predict',w:80,f:PAL.teal},{t:'test on|new data',w:90,f:PAL.green}];
  const cx=n?180:150, cy=n?150:170, Rr=n?100:108;
  let s=G('a-fade',0,cycle(cx,cy,Rr,it));
  const items=[['All models are wrong','George Box wrote in 1976 that “all models are wrong”, and later added “but some are useful”. Ask whether the simplification matters for the question, not whether it is true.'],
   ['Validate on new data','A model that fits the data it was tuned on proves little. Hold data back, or test a prediction in a new experiment. When comparing models, penalise extra parameters, for example with Akaike’s information criterion (1974).'],
   ['Know what is identifiable','Different parameter sets can fit equally well: systems-biology models are typically “sloppy” (Gutenkunst and colleagues, 2007). Profile likelihoods show which parameters the data pin down (Raue and colleagues, 2009). Report ranges, not single values.'],
   ['Check the assumptions','Well mixed? Deterministic? Constant parameters? Small populations go extinct by chance; space and evolution change outcomes.'],
   ['Share the model','Publish equations, parameters, code and data, so that others can rerun and break the model.']];
  const b=n?bullets(24,cy+Rr+70,items,44,{d0:.8,gap:20}):bullets(330,52,items,38,{d0:.8,gap:20});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,cy+Rr+50)),s:s+b.s};
}
const S=[
 {p:1,title:'Why model',draw:scM1,text:"A mathematical model turns a verbal idea into something that can be calculated and tested. Models let us estimate quantities we cannot measure directly, predict the outcome of an experiment before running it, and see which assumptions drive a result. This primer moves from deterministic rate equations to stochastic simulation, and ends with how to tell a model that explains from one that merely fits."},
 {p:1,title:'Exponential and logistic growth',draw:scM2,text:"With unlimited resources, a bacterial population grows exponentially: the more cells, the faster it grows. Real resources run out, and the logistic model captures the slowdown towards a carrying capacity. Both are simple enough to fit to a growth curve and estimate a rate, provided the fit is made on the log scale and only over the exponential window."},
 {p:1,title:'Monod growth and the chemostat',draw:scM3,text:"Jacques Monod showed that growth rate depends on substrate concentration in the same saturating way that enzyme rate depends on substrate. The same equation underlies the chemostat, where the dilution rate sets the growth rate at steady state, the residual substrate settles at a value fixed by the dilution rate alone, and too fast a flow washes the culture out."},
 {p:2,title:'Predators and prey',draw:scM4,text:"Lotka and Volterra wrote down, in the 1920s, a pair of equations in which prey grow and are eaten while predators need prey to grow. The populations cycle, with the predator lagging behind; plotted against each other, they trace a closed orbit around an equilibrium. Phage and bacteria in chemostats show such dynamics, though resistance, refuges and resource limits reshape them."},
 {p:2,title:'Selection as a growth model',draw:scM5,text:"Population genetics uses the same mathematics. Two genotypes growing at slightly different rates change in relative frequency along a logistic curve. The selection coefficient s sets how fast, and a competition assay measures it; drift and the supply of new mutations decide whether a beneficial mutation appears and survives."},
 {p:3,title:'Flux balance analysis',draw:scM6,text:"Flux balance analysis predicts metabolic fluxes without knowing enzyme kinetics. It assumes steady state, so the stoichiometric matrix times the flux vector is zero, adds bounds on fluxes, and uses linear programming to find the fluxes that maximise an objective such as growth. Genome-scale models predict gene essentiality well, and fail where regulation and enzyme cost matter."},
 {p:3,title:'Noise and the Gillespie algorithm',chips:'sto',draw:scM7,text:"Inside one cell, molecules are few and reactions are random events. The blue trace is one simulated cell making and degrading an mRNA; the dashed curve is the rate equation, which gives only the average. The bars on the right show how the copy number is distributed. Pick a mean of 2 or 20, or a promoter that fires in bursts, and compare the spread with the Poisson law."},
 {p:4,title:'Epidemic models',chips:'sir',draw:scM8,text:"The SIR model divides a population into susceptible, infectious and recovered people. Each infectious person infects R₀ others in a fully susceptible population. Pick a value of R₀ to see the curves, computed in your browser. Below 1, the outbreak fades; above it, an epidemic burns through until susceptibles run short. The dotted curve adds a latent period, which delays and flattens the peak."},
 {p:4,title:'Limits and validation',draw:scM9,text:"Models are tools for thinking, not oracles. A good model is built from stated assumptions, fitted to data, used to make a prediction, and then tested against new data, which often sends the modeller back to revise the assumptions. Ask which parameters the data can actually determine, and share the model so that others can test it."}];
const CHIPS={sir:{list:SIRS.map(x=>x.k),get:()=>sirSel,set:k=>sirSel=k},sto:{list:STO.map(x=>x.k),get:()=>stoSel,set:k=>stoSel=k}};
