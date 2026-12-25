/*META
{"title":"Statistics for Microbiologists","eyebrow":"Quantitative literacy · an animated primer","h1":"Designing experiments, estimating effects and reading the numbers honestly","parts":["Design","Testing","Models","Sequencing data"],"foot":"Research-grade primer (Pass 2). Sample sizes are exact noncentral-t values (as in G*Power or R’s power.t.test); the plotted power curves use a normal approximation; power and exaggeration at n = 3 come from two million simulated t-tests per effect size; optional-stopping rates are for a z-test with equally spaced looks (Armitage, McPherson and Rowe, 1969). The Bayesian example uses a beta prior and binomial data. Check the assumptions of each method and consult a statistician before the experiment, not after.","description":"Controls, randomisation, blocking and blinding; experimental units and pseudoreplication; power, Cohen’s d and Type M and Type S errors; tests, p-values, effect sizes and confidence intervals; Bonferroni, Holm and Benjamini–Hochberg false discovery rate; p-hacking, optional stopping and forking paths; regression and mixed models; Bayesian updating; compositional sequencing data and log-ratios."}
META*/
const stPhi=z=>{const t=1/(1+.2316419*Math.abs(z)), d=.3989423*Math.exp(-z*z/2), p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p;};
const stTcrit=df=>{const z=1.959964;return z+(z**3+z)/(4*df)+(5*z**5+16*z**3+3*z)/(96*df*df);};
const stPower=(d,nn)=>{const df=2*nn-2, tc=stTcrit(df), del=d*Math.sqrt(nn/2);return stPhi((del-tc)/Math.sqrt(1+tc*tc/(2*df)));};
const stNeed=d=>{for(let k=2;k<500;k++)if(stPower(d,k)>=.8)return k;return 500;};
/* n: exact noncentral-t sample size for 80% power. p3, m3: power (%) and exaggeration ratio (Type M: mean |estimate| among
   significant results, divided by the true effect) at n = 3 per group, from 2,000,000 simulated two-sided t-tests each. */
const POW=[{k:'d = 0.5',d:.5,n:64,p3:'7.7',m3:'3.4',t:'Half a standard deviation: a subtle phenotype, such as a 5% change in growth rate when cultures vary by 10%. Triplicates detect it about one time in thirteen.'},
 {k:'d = 0.8',d:.8,n:26,p3:'11.9',m3:'2.3',t:'Cohen’s conventional “large” effect, yet it needs more cultures than most labs run. Triplicates find it about one time in eight, and then overstate it more than two-fold.'},
 {k:'d = 1.2',d:1.2,n:12,p3:'20.7',m3:'1.7',t:'A clear shift, for example a mutant that grows visibly more slowly. Triplicates still miss it four times in five.'},
 {k:'d = 2',d:2,n:6,p3:'46.2',m3:'1.3',t:'A big, clean effect, such as a knockout that abolishes a function. Only for effects of this size do three to six replicates begin to suffice.'}];
let powSel=1;
const PRI=[{k:'Flat prior',a:1,b:1,t:'Beta(1, 1): every prevalence equally plausible beforehand. The posterior takes the shape of the likelihood, so the two curves coincide.'},
 {k:'Sceptical prior',a:1,b:9,t:'Beta(1, 9): we expected the gene to be rare, around 10%. Twenty isolates pull the estimate most of the way to the data, but not all the way.'},
 {k:'Earlier survey',a:30,b:70,t:'Beta(30, 70): an earlier survey of 100 isolates found about 30%. The prior outweighs the 20 new isolates five to one.'}];
let priSel=0;
/* optional stopping: fp = chance (%) that an experiment with no true effect reaches p < 0.05 at one of the looks
   (z-test, equally spaced looks; Armitage, McPherson and Rowe 1969, reproduced here by 1,000,000 simulated experiments) */
const HACK=[{k:'1 look',looks:1,fp:'5.0',t:'One planned test at the planned n of 60 per group. Five experiments in a hundred with no real effect come out significant, as advertised.'},
 {k:'2 looks',looks:2,fp:'8.3',t:'One interim peek at n = 30, stopping if p < 0.05. The false-positive rate is already two-thirds above the advertised 5%.'},
 {k:'5 looks',looks:5,fp:'14.2',t:'A test after every 12 cultures per group, stopping at the first p < 0.05. Nearly three times the nominal rate.'},
 {k:'10 looks',looks:10,fp:'19.3',t:'A test after every 6 cultures per group. About one experiment in five with no real effect now “works”.'},
 {k:'20 looks',looks:20,fp:'24.8',t:'A test after every 3, as when triplicates are added until the result is significant. One in four.'}];
let hackSel=2;
const stRng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
/* eight simulated experiments with no true effect: p-value after each block of 3 cultures per group (20 blocks, n = 3 … 60) */
const HPATH=(()=>{const r=stRng(20), nrm=()=>{const u=1-r(), v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);};
  return [...Array(8)].map(()=>{let sum=0;return [...Array(20)].map((_,b)=>{sum+=nrm();return Math.max(.0012,2*(1-stPhi(Math.abs(sum)/Math.sqrt(b+1))));});});})();
function stBell(cx,cy,w,h,cut){const sd=w/6, f=x=>cy-h*Math.exp(-((x-cx)**2)/(2*sd*sd));let d='',tail=`M${FX(cut)} ${cy}`;
  for(let x=cx-w/2;x<=cx+w/2+.1;x+=2){d+=(d?' L':'M')+FX(x)+' '+FX(f(x));if(x>=cut)tail+=` L${FX(x)} ${FX(f(x))}`;}
  return `<path d="${tail} L${FX(cx+w/2)} ${cy} Z" fill="${PAL.gold}" opacity=".8"/><path d="${d}" stroke="#2F5276" stroke-width="2" fill="none"/>`+ln(cx-w/2,cy,cx+w/2,cy,'#6A5B47',1.2);}
function scS1(n){return introPlate(n,{q:'How do we tell a real effect from the noise of biology?',
  belief:'Cultures, animals and sequencing runs all vary. Statistics does not remove that variation; it measures it, so that a claim about a mutant, a drug or a community carries an honest estimate of its size and uncertainty. Most of the work is done before any data exist, in the design, and most of the damage is done afterwards, by flexible analysis.',
  items:['Controls, randomisation, blocking, blinding','Experimental units and pseudoreplication','Power, effect size and Type M error','Tests, p-values and confidence intervals','Multiple testing: FWER and FDR','p-hacking and forking paths','Regression and mixed models','Bayesian updating','Compositional sequencing data'],
  art:(cx,cy)=>stBell(cx,cy+30,200,100,cx+36)+T(cx+84,cy-2,'p','mono start f13')+arw(cx+82,cy+2,cx+58,cy+22,{w:1})+T(cx,cy+50,'the null distribution','note mid f11'),artH:150});}
function scS2(n){
  const art=(cx,cy)=>{let s='';const pat=[[1,0,0,1],[0,1,1,0],[1,0,1,0]];
    pat.forEach((r,b)=>{const y=cy-120+b*76;s+=`<rect x="${cx-125}" y="${y}" width="250" height="68" rx="8" fill="none" stroke="#6A5B47" stroke-dasharray="4 3"/>`+T(cx-112,y+40,'day '+(b+1),'note start f12');
      r.forEach((t,i)=>{s+=tube(cx-40+i*44,y+60,{w:16,h:44,full:.7,fill:t?PAL.gold:PAL.blue});});});
    const ly=cy+122;s+=box(cx-100,ly-10,12,12,PAL.gold,2)+T(cx-82,ly,'treated','note start f12')+box(cx+10,ly-10,12,12,PAL.blue,2)+T(cx+28,ly,'control','note start f12');
    return s;};
  return artBullets(n,art,260,262,[['Controls','A negative control (untreated, or vehicle only) and a positive control that proves the assay can detect an effect. For a mutant: the wild type, a complemented strain and, ideally, a second, independently built mutant.'],
   ['Randomisation','Assign treatments to flasks, wells or animals with a random-number generator, so that incubator position, plate edges or the order of handling cannot line up with treatment.'],
   ['Blocking','Run every treatment within each day, batch of medium or plate; the analysis then removes block-to-block differences. If every mutant is grown on Monday and every wild type on Tuesday, strain and day are confounded and no test can separate them.'],
   ['Blinding','Score without knowing the group whenever judgement enters: histology, colony morphology, image gating. The ARRIVE 2.0 guidelines (2020) ask animal studies to report randomisation, blinding and how the sample size was chosen.']],{gap:18,wn:42,ay:20,by:40});
}
function scS3(n){
  const gx=n?[70,180,290]:[140,320,500], off=n?36:52, ww=n?30:40, y1=n?70:72, y2=n?150:156;
  const N={}, E=[];
  gx.forEach((x,i)=>{N['c'+i]={x,y:y1,w:n?96:120,t:'culture '+(i+1),f:PAL.blue};
    [-1,0,1].forEach((o,j)=>{const k='w'+i+j;N[k]={x:x+o*off,y:y2,w:ww,t:'ABC'[i]+(j+1),f:PAL.gold};E.push(['c'+i,k,'']);});});
  let s=G('a-fade',0,T(n?180:320,28,n?'biological replicates: n = 3':'three independent cultures: biological replicates, n = 3','note mid f12'))+G('a-fade',.2,flow(N,E));
  s+=G('a-fade',.6,T(n?180:320,y2+38,n?'technical replicates: average them':'three wells from each culture: technical replicates, averaged first','note mid f12'));
  const b=bullets(n?24:30,y2+80,[['The experimental unit','The smallest thing that could independently have received a different treatment: a culture grown from its own colony on its own day, a mouse, a cage. The sample size n counts these units and nothing else (Lazic and colleagues, 2018).'],
   ['Technical replicates','Repeated measurements of one unit. They show how precise the assay is, and are averaged, or modelled as nested within the unit, never counted as n.'],
   ['Pseudoreplication','Hurlbert’s term (1984) for treating non-independent measurements as independent. Nine wells from three cultures are n = 3, not n = 9; counting nine shrinks the p-value without adding evidence. Co-housed mice share a microbiota, so for microbiome outcomes the cage is the unit.'],
   ['Show both layers','A SuperPlot (Lord and colleagues, 2020) colours every measurement by its biological replicate and overlays the replicate means, on which the statistics are done.']],n?44:88,{d0:.9,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scS4(n){
  const c=POW[powSel], need=c.n||stNeed(c.d); /* exact noncentral-t n (as G*Power, power.t.test); the curve uses an approximation */
  const ax={xr:[2,70],yr:[0,1],xt:[[2,'2'],[10,'10'],[30,'30'],[50,'50'],[70,'70']],yt:[[0,'0'],[.5,'0.5'],[.8,'0.8'],[1,'1']],xlab:'cultures per group (n)',ylab:'power'};
  const A=n?axes(54,30,280,160,ax):axes(70,36,300,190,ax);
  let s=A.s+ln(A.x,FX(A.py(.8)),A.x+A.w,FX(A.py(.8)),'#6A5B47',1,'4 3');
  s+=G('a-fade',.2,POW.map((p,i)=>i===powSel?'':curve(A,x=>stPower(p.d,x),{col:'#9A8F7C',w:1.2,dash:'3 3'})).join(''));
  s+=G('a-fade',.4,curve(A,x=>stPower(c.d,x),{col:'#2F5276',w:2.6})+`<circle cx="${FX(A.px(need))}" cy="${FX(A.py(.8))}" r="4.5" fill="${GREEN}" stroke="${INK}" stroke-width=".7"/>`
    +T(FX(A.px(need)+(need>50?-8:8)),FX(A.py(.8)+(need>50?-10:18)),'n ≈ '+need,'mono f12 halo '+(need>50?'end':'start')));
  const bx=n?16:410, by=n?A.y+A.h+60:52;
  const t=G('a-fade',.6,T(bx,by,c.k+': '+need+' per group','cname start f15')+T(bx,by+22,'with n = 3: power '+c.p3+'%','mono start f12')+T(bx,by+40,'Type M at n = 3: '+c.m3+'×','mono start f12'));
  const p=para(bx,by+64,c.t,n?50:30,'lab start f13',17,.7);
  const cd=cards(n,[['Power','The chance of detecting an effect of a given size if it is real (1 − β). It rises with the effect relative to the noise, with n and with α. Aim for 80% or more, and fix the smallest effect worth detecting before the experiment.'],
   ['Effect size d','Cohen’s d is the difference in means divided by the pooled SD, taken from pilot data or earlier work. Pilot estimates are noisy themselves, so plan for a smaller d than the pilot suggests.'],
   ['Type M and Type S errors','An underpowered study that reaches p < 0.05 has overestimated the effect (magnitude) and sometimes has its sign wrong (Gelman and Carlin, 2014). Hence first small studies shrink on replication (Button and colleagues, 2013).'],
   ['Cheaper power','Block by day and pair samples to strip out nuisance variation, measure more precisely, and add biological replicates rather than wells.']],{cw:5.6,y:n?p.y+10:Math.max(p.y+10,A.y+A.h+50)});
  const foot=para(n?16:24,cd.y+12,'Two-sided two-sample t-test, α = 0.05. Grey dashed lines: the other effect sizes. Type M: how many times too large the significant estimates are, on average.',n?50:92,'note start f12',16,1.2);
  return {vb:n?slim(foot.y+6):wide(foot.y+8),s:s+t+p.s+cd.s+foot.s};
}
function scS5(n){
  const rows=[['t-test (Welch)','means of two groups','independent units; roughly normal residuals or decent n; Welch’s version allows unequal variances'],
   ['Paired t-test','mean of paired differences','pairs are matched (same donor, same day); differences roughly normal'],
   ['Mann–Whitney U','whether one group tends to have larger values (ranks)','independent units; no normality needed, but with n = 3 per group a two-sided test cannot reach p < 0.05'],
   ['One-way ANOVA','means of three or more groups','normal residuals, similar variances; follow with a post-hoc test such as Tukey’s'],
   ['Chi-square / Fisher’s exact','counts in categories','independent observations; Fisher’s when expected counts are below about 5'],
   ['Log-rank test','survival curves of two or more groups','independent animals; censoring unrelated to outcome; most sensitive when hazards are proportional']];
  const t=wtable(n,['Test','Compares','Assumes'],rows,n?[[10,12],[110,14],[210,20]]:[[24,18],[180,24],[370,38]],{y0:30,R:n?354:620});
  const c=cards(n,[['A p-value is','The probability, if the null hypothesis and every assumption of the model were true, of data at least as extreme as those observed.'],
   ['A p-value is not','The probability that the null is true, the size or importance of the effect, or the chance that the result will replicate. p = 0.049 and p = 0.051 are the same evidence.'],
   ['Estimate, then test','Give the effect itself (difference in means, fold change, Cohen’s d, or Hedges’ g when n is small) with its 95% confidence interval. The interval shows which effect sizes the data allow; stars do not.'],
   ['Work on the log scale','CFU counts, MICs and expression ratios are multiplicative. Analyse log₁₀ CFU or log₂ fold change. MICs come in two-fold steps, and one step either way is ordinary assay variation.']],{cw:5.6,y:t.y+14});
  const p=para(n?16:24,c.y+10,'The American Statistical Association’s statement on p-values (Wasserstein and Lazar, 2016) and its 2019 sequel, “Moving to a world beyond p < 0.05”, make these points at length.',n?50:92,'note start f13',17,1);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+c.s+p.s};
}
const STP=[.0003,.0008,.0015,.004,.006,.009,.012,.03,.045,.08,.15,.22,.31,.4,.52,.6,.71,.8,.88,.95];
function scS6(n){
  const yt=[[.0001,'0.0001'],[.001,'0.001'],[.01,'0.01'],[.1,'0.1'],[1,'1']];
  const A=n?axes(64,30,272,180,{xr:[0,21],yr:[.0001,1],logy:1,xt:[[1,'1'],[5,'5'],[10,'10'],[15,'15'],[20,'20']],yt,ydx:44,xlab:'rank (smallest p first)',ylab:'p-value (log scale)'})
    :axes(80,36,290,200,{xr:[0,21],yr:[.0001,1],logy:1,xt:[[1,'1'],[5,'5'],[10,'10'],[15,'15'],[20,'20']],yt,ydx:44,xlab:'rank (smallest p first)',ylab:'p-value (log scale)'});
  const m=STP.length, bon=.05/m;let kBH=0;STP.forEach((p,i)=>{if(p<=(i+1)*.05/m)kBH=i+1;});
  const adj=i=>Math.min(...STP.slice(i).map((p,j)=>p*m/(i+j+1))); /* BH-adjusted p of the test at index i */
  let s=A.s+G('a-fade',.2,ln(A.x,FX(A.py(.05)),A.x+A.w,FX(A.py(.05)),'#9A8F7C',1,'4 3')+ln(A.x,FX(A.py(bon)),A.x+A.w,FX(A.py(bon)),'#6A5B47',1.4)
    +curve(A,i=>i*.05/m,{col:'#2F5276',w:1.6,from:1,to:20})
    +T(A.x+A.w-2,FX(A.py(.05)-6),'0.05, unadjusted','note end f11 halo')+T(A.x+A.w-2,FX(A.py(bon)+14),'Bonferroni 0.05/20','note end f11 halo')+T(FX(A.px(9)),FX(A.py(.0225)+16),'BH: rank × 0.05/20','note start f11 halo'));
  const col=(p,i)=>p<=bon?'#4F7A3F':i<kBH?'#2F5276':p<.05?'#C17A2C':'#9A8F7C';
  s+=G('a-fade',.5,STP.map((p,i)=>`<circle cx="${FX(A.px(i+1))}" cy="${FX(A.py(p))}" r="4" fill="${col(p,i)}" stroke="${INK}" stroke-width=".6"/>`).join(''));
  const lg=[['#4F7A3F','pass Bonferroni (3)'],['#2F5276','pass BH only (4 more)'],['#C17A2C','p < 0.05 only (2)'],['#9A8F7C','not significant']];
  const ly=A.y+A.h+52;
  s+=G('a-fade',.7,lg.map((L,i)=>{const x=n?(i%2?190:24):A.x-40+(i%2)*170, y=ly+Math.floor(i/2)*18;return `<circle cx="${x}" cy="${y-4}" r="4" fill="${L[0]}" stroke="${INK}" stroke-width=".6"/>`+T(x+10,y,L[1],'note start f11');}).join(''));
  const top=[['Why correct','Test 4,000 genes with no real differences at α = 0.05 and about 200 come out “significant”.'],
   ['Twenty sorted p-values','Three pass Bonferroni. BH accepts seven: every rank up to the last point lying under its rising line.']];
  const b=n?bullets(24,ly+56,top,44,{d0:1,gap:18}):bullets(410,52,top,28,{d0:1,gap:22});
  const cd=cards(n,[['Bonferroni and Holm','Compare each p with α/m; Holm (1979) relaxes the divisor step by step and is never less powerful. Both control the family-wise error rate, the chance of even one false positive: right for a few planned comparisons, too strict for a genome.'],
   ['Benjamini–Hochberg (1995)','Find the largest rank i whose p is at most i × α/m and accept every test up to it. This controls the false discovery rate, the expected share of false positives among the hits: the default for RNA-seq, Tn-seq and screens.'],
   ['Adjusted p and q-values','The BH-adjusted p of the seventh gene here is '+adj(kBH-1).toFixed(3)+'. A cut-off of 0.05 means at most about 5% of the list is expected to be false: a property of the list, not of one gene. Storey and Tibshirani’s q-value (2003) also estimates the share of true nulls.'],
   ['Assumptions and filtering','BH holds for independent or positively correlated tests; Benjamini and Yekutieli (2001) cover any dependence at a cost in power. Dropping genes with too few reads before testing, by a rule blind to the comparison, shrinks m and buys power.']],{cw:5.6,y:n?b.y-6:Math.max(b.y-6,ly+38)});
  return {vb:n?slim(cd.y+2):wide(cd.y+4),s:s+b.s+cd.s};
}
function scS7(n){
  const c=HACK[hackSel], step=20/c.looks;
  const ax={xr:[0,60],yr:[.001,1],logy:1,xt:[[0,'0'],[20,'20'],[40,'40'],[60,'60']],yt:[[.001,'0.001'],[.01,'0.01'],[.1,'0.1'],[1,'1']],ydx:44,xlab:'cultures per group so far',ylab:'p-value (log scale)'};
  const A=n?axes(64,30,250,180,ax):axes(80,36,280,200,ax);
  const X=b=>FX(A.px(3*(b+1))), Y=p=>FX(A.py(p));
  let guides='';for(let b=step-1;b<20;b+=step)guides+=ln(X(b),A.y,X(b),A.y+A.h,'#CDBFA3',.9);
  let s=A.s+G('a-fade',.1,guides+ln(A.x,Y(.05),A.x+A.w,Y(.05),'#6A5B47',1,'4 3')+T(A.x+A.w+5,FX(A.py(.05)+4),'0.05','note start f11'));
  let stopped=0;
  const paths=HPATH.map(P=>{let st=-1;for(let b=step-1;b<20;b+=step)if(P[b]<.05){st=b;break;}
    const d=q=>q.map((p,b)=>(b?'L':'M')+X(b)+' '+Y(p)).join(' ');
    let o=`<path d="${d(P)}" stroke="#9A8F7C" stroke-width="1.1" fill="none"/>`;
    if(st>=0){stopped++;o+=`<path d="${d(P.slice(0,st+1))}" stroke="#C17A2C" stroke-width="2.2" fill="none"/><circle cx="${X(st)}" cy="${Y(P[st])}" r="4.5" fill="#C17A2C" stroke="${INK}" stroke-width=".7"/>`;}
    return o;}).join('');
  s+=G('a-fade',.4,paths);
  const ly=A.y+A.h+52, lx=n?24:A.x-40;
  s+=G('a-fade',.7,ln(lx,ly-4,lx+18,ly-4,'#9A8F7C',1.4)+T(lx+26,ly,'one experiment with no true effect','note start f11')
    +`<circle cx="${lx+9}" cy="${ly+14}" r="4.5" fill="#C17A2C" stroke="${INK}" stroke-width=".7"/>`+T(lx+26,ly+18,'stopped here and reported as significant','note start f11')
    +ln(lx+9,ly+26,lx+9,ly+40,'#CDBFA3',1.4)+T(lx+26,ly+36,'a look at the data','note start f11'));
  const bx=n?16:410, by=n?ly+72:52;
  const t=G('a-fade',.8,T(bx,by,c.k,'cname start f15')+T(bx,by+22,'false-positive rate '+c.fp+'%','mono start f12')+T(bx,by+40,'nominal rate 5%','mono start f12')+T(bx,by+58,'here: '+stopped+' of 8 stopped','mono start f12'));
  const p=para(bx,by+82,c.t,n?50:30,'lab start f13',17,.9);
  const cd=cards(n,[['Optional stopping','Testing as data accumulate and stopping at the first p < 0.05 inflates false positives (Armitage, McPherson and Rowe, 1969). Fix n in advance, or use a sequential design that spends α across the planned looks.'],
   ['Researcher degrees of freedom','Choices of outcome, covariate, condition and stopping point multiply the chances. Simmons, Nelson and Simonsohn (2011) combined four such choices in simulation and reached a 61% false-positive rate at a nominal 5%.'],
   ['Forking paths and HARKing','No fishing is needed: if the analysis would have differed had the data differed, the p-value is already compromised (Gelman and Loken’s garden of forking paths). Hypothesising after the results are known (Kerr, 1998) hides it.'],
   ['Defences','Write the analysis plan before unblinding (preregistration; Registered Reports, offered by journals since 2013). Keep exploratory and confirmatory experiments apart, report every outcome and exclusion, and repeat the key result independently.']],{cw:5.6,y:n?p.y+10:Math.max(p.y+10,ly+52)});
  return {vb:n?slim(cd.y+2):wide(cd.y+4),s:s+t+p.s+cd.s};
}
function scS8(n){
  const ax={xr:[0,4],yr:[0,1.2],xt:[[0,'0'],[1,'1'],[2,'2'],[3,'3'],[4,'4']],yt:[[0,'0'],[.4,'0.4'],[.8,'0.8'],[1.2,'1.2']],xlab:'drug (µg/mL)',ylab:'growth rate (per h)'};
  const A=n?axes(50,30,268,170,ax):axes(70,36,300,200,ax);
  const reps=[[1.02,'#7D4A98'],[.92,'#2E7D78'],[.64,'#8C6D46']], sl=-.16, jit=[.03,-.02,.04,-.03,.01,-.04,.02,.0,-.01];
  let s=A.s;
  reps.forEach((r,k)=>{s+=G('a-fade',(.2+k*.2).toFixed(1),curve(A,x=>r[0]+sl*x,{col:r[1],w:1.4})+[0,1,2,3,4].map((x,i)=>`<circle cx="${FX(A.px(x))}" cy="${FX(A.py(r[0]+sl*x+jit[(i+k*3)%9]))}" r="3.6" fill="${r[1]}" stroke="${INK}" stroke-width=".5"/>`).join('')
    +T(FX(A.px(4)+6),FX(A.py(r[0]+sl*4)+4),'rep '+(k+1),'note start f11'));});
  s+=G('a-fade',.9,curve(A,x=>.86+sl*x,{col:INK,w:2.6,dash:'6 4'})+T(FX(A.px(.15)),FX(A.py(1.17)),'dashed: fixed effect of drug','note start f11 halo'));
  const items=[['Regression','Fits y = a + b·x + error. It assumes a straight-line relation, independent errors and constant spread: plot the residuals to check.'],
   ['Fixed effects','Factors you set and want to estimate: dose, genotype, medium. Here, the common slope.'],
   ['Random effects','Units sampled from a larger population: culture, day, mouse, cage. Each replicate gets its own intercept, drawn from a normal distribution whose variance is estimated.']];
  /* the two model formulas, in R (lme4) syntax, set in mono under the plot */
  const fx=n?16:30, fy=A.y+A.h+58;
  s+=G('a-fade',1,T(fx,fy,'in R (lme4), random intercept:','note start f11')+T(fx,fy+18,'rate ~ dose + (1 | replicate)','mono start f12')
    +T(fx,fy+42,'with a random slope as well:','note start f11')+T(fx,fy+60,'rate ~ dose + (1 + dose | replicate)','mono start f12'));
  const b=n?bullets(24,fy+92,items,44,{d0:1.1,gap:18}):bullets(418,52,items,27,{d0:1.1,gap:22});
  const cd=cards(n,[['A mixed model','The first formula under the plot, in R’s lme4 (Bates and colleagues, 2015), asks for a fixed effect of dose and a random intercept for each replicate. All 15 measurements are used, yet the slope is judged against three cultures’ worth of evidence, not 15 independent points.'],
   ['Intraclass correlation','The share of the total variance that lies between replicates. When it is high, more wells per culture add almost nothing; add cultures or animals instead.'],
   ['Random slopes','If the drug effect itself differs between replicates, use the second formula, which lets each replicate have its own slope. Leaving out a real random slope makes the fixed effect look more certain than it is.'],
   ['Counts and proportions','Generalised linear (mixed) models swap the normal error for a negative binomial (read counts, as in DESeq2) or a binomial (survival, positive wells), on a log or logit scale.']],{cw:5.6,y:n?b.y-6:Math.max(b.y-6,fy+80)});
  return {vb:n?slim(cd.y+2):wide(cd.y+4),s:s+b.s+cd.s};
}
function scS9(n){
  const c=PRI[priSel], k=7, N=20, a2=c.a+k, b2=c.b+N-k, G0=400;
  const grid=[...Array(G0+1).keys()].map(i=>Math.min(.9995,Math.max(.0005,i/G0)));
  const un=(a,b)=>grid.map(p=>Math.exp((a-1)*Math.log(p)+(b-1)*Math.log(1-p)));
  const norm=v=>{const z=v.reduce((x,y)=>x+y,0)/G0;return v.map(x=>x/z);};
  const pr=norm(un(c.a,c.b)), lk=norm(un(k+1,N-k+1)), po=norm(un(a2,b2));
  let cum=0, lo=0, hi=1;po.forEach((v,i)=>{const prev=cum;cum+=v/G0;if(prev<.025&&cum>=.025)lo=grid[i];if(prev<.975&&cum>=.975)hi=grid[i];});
  const mean=a2/(a2+b2), ymax=Math.ceil(Math.max(...pr,...lk,...po)*1.15);
  /* Wilson 95% confidence interval for k of N, for comparison with the credible interval */
  const z=1.959964, ph=k/N, wc=(ph+z*z/(2*N))/(1+z*z/N), wh=z*Math.sqrt(ph*(1-ph)/N+z*z/(4*N*N))/(1+z*z/N);
  const ax={xr:[0,1],yr:[0,ymax],xt:[[0,'0'],[.25,'0.25'],[.5,'0.5'],[.75,'0.75'],[1,'1']],yt:[],xlab:'prevalence of the gene',ylab:'probability density'};
  const A=n?axes(46,30,290,170,ax):axes(60,36,320,200,ax);
  const path=(v,col,w,dash)=>`<path d="${v.map((y,i)=>(i?'L':'M')+FX(A.px(grid[i]))+' '+FX(A.py(Math.min(y,ymax)))).join(' ')}" stroke="${col}" stroke-width="${w}" fill="none"${dash?` stroke-dasharray="${dash}"`:''}/>`;
  const band=`<rect x="${FX(A.px(lo))}" y="${A.y}" width="${FX(A.px(hi)-A.px(lo))}" height="${A.h}" fill="${PAL.gold}" opacity=".35"/>`;
  let s=A.s+G('a-fade',.1,band)+G('a-fade',.2,path(pr,'#C17A2C',1.8,'5 4'))+G('a-fade',.4,path(lk,'#9A8F7C',1.6,'2 3'))+G('a-fade',.6,path(po,'#2F5276',2.6));
  const lg=[['#C17A2C','prior','5 4'],['#9A8F7C','likelihood (7 of 20)','2 3'],['#2F5276','posterior','']], ly=A.y+A.h+50;
  s+=G('a-fade',.8,lg.map((L,i)=>{const xx=n?[16,90,250][i]:A.x-20+[0,80,240][i];return ln(xx,ly-4,xx+20,ly-4,L[0],2.4,L[2])+T(xx+26,ly,L[1],'note start f11');}).join('')
    +box(n?16:A.x-20,ly+10,20,10,PAL.gold,1,'opacity=".6"')+T(n?42:A.x+6,ly+20,'95% credible interval of the posterior','note start f11'));
  const bx=n?16:410, by=n?ly+56:52;
  const t=G('a-fade',.9,T(bx,by,c.k,'cname start f15')+T(bx,by+22,'posterior Beta('+a2+', '+b2+')','mono start f12')+T(bx,by+40,'posterior mean '+mean.toFixed(2),'mono start f12')+T(bx,by+58,'95% credible '+lo.toFixed(2)+'–'+hi.toFixed(2),'mono start f12'));
  const p=para(bx,by+82,c.t,n?50:30,'lab start f13',17,1);
  const cd=cards(n,[['Bayes’ rule','Posterior ∝ likelihood × prior. A Beta(a, b) prior and k carriers among N isolates give a Beta(a + k, b + N − k) posterior, so the prior counts like a + b earlier isolates.'],
   ['Credible or confidence','A 95% credible interval holds the parameter with 95% probability, given model and prior. A 95% confidence interval is a claim about the procedure over repeated experiments. The Wilson confidence interval here is '+(wc-wh).toFixed(2)+'–'+(wc+wh).toFixed(2)+'.'],
   ['When priors earn their keep','Hierarchical models borrow strength across genes or strains: estimates resting on little data shrink towards the group. DESeq2 moderates dispersions and fold changes in this way.'],
   ['Report the prior','State it, justify it, and show how the conclusion moves under a different one, as the three choices on this plate do. With more data the prior matters less.']],{cw:5.6,y:n?p.y+10:Math.max(p.y+10,ly+40)});
  return {vb:n?slim(cd.y+2):wide(cd.y+4),s:s+t+p.s+cd.s};
}
function scS10(n){
  const sam=[[100,100,100],[100,100,400]], cols=[PAL.blue,PAL.green,PAL.gold], nm=['A','B','C'];
  const base=n?240:250, k=.33, bw=n?44:50;
  const xs=n?[40,110,210,280]:[50,120,230,300];
  let s=G('a-fade',0,T((xs[0]+xs[1]+bw)/2,28,'cells in sample','note mid f12')+T((xs[2]+xs[3]+bw)/2,28,'reads (%)','note mid f12'));
  const bar=(x,vals,scale,lab,rel,d)=>{let y=base,o='';const tot=vals.reduce((a,b)=>a+b,0);
    vals.forEach((v,i)=>{const h=rel?v/tot*190:v*scale;y-=h;o+=box(x,FX(y),bw,FX(h),cols[i],1)+Tc(x+bw/2,FX(y+h/2+4),rel?nm[i]+' '+Math.round(v/tot*100):nm[i]+' '+v,'#3A2E22',10,'mono mid','600');});
    return G('a-fade',d,o+T(x+bw/2,base+16,lab,'note mid f11'));};
  s+=bar(xs[0],sam[0],k,'sample 1',0,.2)+bar(xs[1],sam[1],k,'sample 2',0,.4)+bar(xs[2],sam[0],k,'sample 1',1,.7)+bar(xs[3],sam[1],k,'sample 2',1,.9);
  s+=G('a-fade',1.1,arw(xs[1]+bw+10,140,xs[2]-10,140,{w:1.4})+T((xs[1]+bw+xs[2])/2,130,'sequence','note mid f11 halo'));
  const items=[['Closure','Reads add up to the sequencing depth, so only proportions are seen. C bloomed; A and B did not change, yet their share halved. Shares are forced to correlate negatively, the “spurious correlation” Pearson described in 1897.'],
   ['Log-ratios survive','The ratio A/B is 1 in both samples, in cells and in reads. Aitchison (1982) built compositional statistics on such ratios.']];
  const b=n?bullets(24,base+50,items,44,{d0:1.3,gap:18}):bullets(400,52,items,30,{d0:1.3,gap:22});
  const cd=cards(n,[['CLR and zeros','The centred log-ratio is the log of each count over the geometric mean of its sample; Euclidean distance between CLR profiles is the Aitchison distance. Zeros need a pseudocount or a model, and the choice matters most for rare taxa.'],
   ['Absolute load','Spike-in standards, qPCR or flow cytometry turn shares into cells per gram. Counting cells in parallel with sequencing, Vandeputte and colleagues (2017) found up to tenfold differences in faecal microbial load between healthy people.'],
   ['Differential abundance','ALDEx2 (2014) and ANCOM-BC (2020) are built for compositions. Nearing and colleagues (2022) ran 14 methods on 38 datasets and got drastically different sets of taxa; they recommend reporting a consensus of several methods.'],
   ['Sequencing depth','Library size is set by the sequencer, not by the sample. McMurdie and Holmes (2014) argued that rarefying to a common depth throws data away; model-based normalisation and log-ratios are the alternatives.']],{cw:5.6,y:n?b.y-6:Math.max(b.y-6,base+34)});
  return {vb:n?slim(cd.y+2):wide(cd.y+4),s:s+b.s+cd.s};
}
const S=[
 {p:1,title:'Why statistics',draw:scS1,text:"Biological measurements vary, from culture to culture, day to day and animal to animal. Statistics quantifies that variation, so that a claim comes with an estimate of its size and an honest measure of uncertainty. Good design matters more than clever analysis: no test can rescue an experiment that confounded treatment with batch, and no correction can undo an analysis chosen after seeing the data."},
 {p:1,title:'Controls, randomisation and blocking',draw:scS2,text:"Controls show what happens without the treatment and prove that the assay can detect an effect. Randomisation stops hidden factors, such as plate position or handling order, from lining up with treatment. Blocking puts every treatment into each day or batch, so that day-to-day differences can be removed rather than mistaken for an effect. Blinding keeps expectation out of any measurement that needs judgement."},
 {p:1,title:'Biological and technical replicates',draw:scS3,text:"The sample size of an experiment is the number of independent experimental units that received the treatment, not the number of measurements. Technical replicates tell you about the assay; biological replicates tell you about the biology. Counting wells, cells or co-housed mice as if they were independent is pseudoreplication, and it produces small p-values with no evidence behind them."},
 {p:1,title:'Power and sample size',chips:'pow',draw:scS4,text:"Power is the chance that an experiment detects an effect that is really there. It depends on the effect size relative to the noise, the number of replicates and the significance threshold. Pick an effect size to see how many cultures per group give 80% power, and what triplicates would do instead: low power, and significant results that exaggerate the true effect, the Type M error."},
 {p:2,title:'Tests, p-values and estimation',draw:scS5,text:"Each test answers a specific question under specific assumptions, and the most important assumption is usually independence. A p-value measures how surprising the data would be if there were no effect. It is not the probability that the hypothesis is true, and it says nothing about how large the effect is. For that, report the effect size with its confidence interval, on a scale that suits the data: for counts and ratios, the log scale."},
 {p:2,title:'Multiple testing',draw:scS6,text:"Run enough tests and some will be significant by chance. Here are twenty sorted p-values. Bonferroni keeps only the three below 0.05 divided by 20, controlling the chance of any false positive at all. Benjamini–Hochberg compares each p with a rising threshold and accepts seven, controlling the expected proportion of false discoveries instead: the usual choice for genome-wide data."},
 {p:2,title:'p-hacking and forking paths',chips:'hack',draw:scS7,text:"A 5% false-positive rate holds only if the analysis was fixed before the data were seen. Here eight simulated experiments have no real effect, and each grey line is the p-value as cultures accumulate. Choose how often the experimenter looks and stops at the first p below 0.05: with one planned look the rate is 5%, with twenty it is 25%. Flexible outcomes, exclusions and subgroups inflate it in the same way."},
 {p:3,title:'Regression and mixed models',draw:scS8,text:"Regression estimates how a response changes with a predictor. When measurements are grouped, as here with five doses on each of three replicate cultures, a mixed model treats dose as a fixed effect and replicate as a random effect. Differences between cultures are then accounted for rather than ignored, and the uncertainty of the slope reflects three cultures, not fifteen points."},
 {p:3,title:'Bayesian basics',chips:'pri',draw:scS9,text:"Bayesian inference combines a prior belief with the likelihood of the data to give a posterior distribution. Suppose 7 of 20 clinical isolates carry a resistance gene. Pick a prior to see how it shifts the posterior and its 95% credible interval, shaded in gold. With little data, the prior matters; with plenty, it hardly does. A beta prior and binomial data make the update a matter of adding counts."},
 {p:4,title:'Compositional sequencing data',draw:scS10,text:"Amplicon and metagenomic sequencing give relative abundances: each sample is a fixed total of reads. If one taxon blooms, all the others fall as fractions even when their cell numbers are unchanged. Log-ratio methods such as the centred log-ratio, and absolute quantification with spike-ins, qPCR or flow cytometry, avoid this trap. Differential-abundance tools disagree with one another, so check that a finding survives more than one method."}];
const CHIPS={pow:{list:POW.map(p=>p.k),get:()=>powSel,set:k=>powSel=k},pri:{list:PRI.map(p=>p.k),get:()=>priSel,set:k=>priSel=k},hack:{list:HACK.map(p=>p.k),get:()=>hackSel,set:k=>hackSel=k}};
