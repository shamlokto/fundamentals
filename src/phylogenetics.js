/*META
{"title":"Phylogenetics and Taxonomy","eyebrow":"Evolution and systematics · an animated primer","h1":"Reading, building, dating and naming the tree of life","parts":["Reading trees","Building trees","Genomes and populations","Naming microbes","Deep time"],"foot":"Research-grade primer (Pass 2: primary literature and current debates). Support cut-offs and species thresholds are conventions, not laws; database counts are those of GTDB release 11-RS232 (April 2026); dates for LUCA and eukaryogenesis carry wide uncertainties. The history of 16S rRNA and the three domains is told in the Woese primer.","description":"Rooted and unrooted trees, alignments and substitution models, site-heterogeneous mixtures, distance, parsimony, maximum likelihood and Bayesian inference, bootstrap, posterior and concordance support, long-branch attraction, the coalescent and gene-tree discordance, recombination-aware and dated bacterial trees, ANI species thresholds, GTDB and the naming codes, molecular clocks, LUCA and eukaryogenesis."}
META*/
/* rectangular tree: node {n:'leaf'} or {c:[..]}, branch length l, support s, colour col (inherited) */
function rtree(root,o){
  let i=0;const x0=o.x, y0=o.y, dy=o.dy, kx=o.kx; let s='',lab='';
  function rec(nd,px,col){const x=px+(nd.l||0)*kx, c=nd.col||col;
    if(!nd.c){const y=y0+i*dy;i++;nd._x=x;nd._y=y;}
    else{nd.c.forEach(ch=>rec(ch,x,c));const ys=nd.c.map(ch=>ch._y);nd._x=x;nd._y=(Math.min(...ys)+Math.max(...ys))/2;
      s+=ln(FX(x),FX(Math.min(...ys)),FX(x),FX(Math.max(...ys)),c,o.w||2);
      if(nd.s!=null)lab+=T(FX(x-4),FX(nd._y-5),nd.s,'mono end '+(o.sfs||'f10')+' halo');}
    s+=ln(FX(px),FX(nd._y),FX(x),FX(nd._y),c,o.w||2);
    if(!nd.c&&nd.n)lab+=T(FX(x+6),FX(nd._y+4),nd.n,(o.lc||'lab start ')+(o.fs||'f12'));
  }
  rec(root,x0-(root.l||0)*kx,o.col||'#5A4632');
  return s+lab;}
const tl=(n,l,o={})=>Object.assign({n,l},o), tn=(c,l,o={})=>Object.assign({c,l},o);
const TREEM=[
 {k:'Distance',h:'Distance methods',sub:'UPGMA, neighbour-joining, BIONJ, minimum evolution (FastME)',subN:'UPGMA, neighbour-joining, FastME',rows:[['Input','a matrix of pairwise distances, corrected with a substitution model, or genome distances such as ANI and Mash'],['Optimises','builds one tree by clustering; minimum evolution then looks for the shortest total length'],['Typical use','a quick first look; guide trees for alignment; trees of many thousands of genomes']],pros:['Very fast, even for tens of thousands of sequences','Neighbour-joining copes with unequal rates and is consistent when the distances are right'],cons:['Reduces each pair of sequences to one number and discards site-by-site information','UPGMA assumes a strict clock and is badly misled when rates differ'],note:'Neighbour-joining (Saitou and Nei, 1987) repeatedly joins the pair of taxa that minimises total tree length, then treats the pair as one taxon. Distances saturate, so deep branches are the first to go wrong.'},
 {k:'Parsimony',h:'Maximum parsimony',sub:'the tree needing the fewest changes',rows:[['Input','the aligned characters themselves'],['Optimises','the minimum number of substitutions summed over the tree'],['Typical use','morphology; rare genomic changes such as indels and gene order; starting trees for likelihood searches; counting homoplasies']],pros:['No explicit model, easy to explain and fast','Reasonable when changes are rare, as within a recent outbreak'],cons:['Statistically inconsistent in the Felsenstein zone: more data make it more confidently wrong','Ignores multiple hits, so long branches are under-counted'],note:'Only parsimony-informative sites matter: those where at least two states each occur in at least two taxa. RAxML-NG and IQ-TREE both include parsimony trees among the starting points of their likelihood searches.'},
 {k:'Maximum likelihood',h:'Maximum likelihood',sub:'Felsenstein, 1981; RAxML-NG, IQ-TREE 2, PhyML, FastTree 2',subN:'Felsenstein, 1981; RAxML-NG, IQ-TREE 2',rows:[['Input','an alignment plus an explicit substitution model'],['Optimises','the topology, branch lengths and model parameters that make the observed alignment most probable'],['Search','hill-climbing by NNI and SPR rearrangements from many starting trees; tree space is far too large to search exhaustively'],['Typical use','the default for gene trees, core-genome trees and phylogenomics']],pros:['Uses every site and an explicit model of how sites change','Models can be compared statistically (AIC, BIC), and fit can be tested'],cons:['Heuristic searches can stop on a local optimum, so repeat them from different starts','Consistent only if the model is adequate: a poor model still gives a confident wrong tree'],note:'The likelihood is computed site by site with Felsenstein’s pruning algorithm, summing over all possible ancestral states. FastTree 2 (2010) gives approximately-maximum-likelihood trees for very large alignments at some cost in accuracy.'},
 {k:'Bayesian',h:'Bayesian inference',sub:'MrBayes, BEAST 2, PhyloBayes, RevBayes',rows:[['Input','an alignment, a model, and prior distributions on trees, rates and dates'],['Samples','trees and parameters in proportion to their posterior probability, by Markov chain Monte Carlo'],['Diagnostics','several independent chains; effective sample sizes above about 200; split frequencies that agree between runs'],['Typical use','dated trees with relaxed clocks; coalescent and birth–death tree priors; CAT mixture models']],pros:['Returns a distribution of trees, so uncertainty carries through to dates and rates','A natural way to combine sequences with sampling dates, fossils and population models'],cons:['Slow; convergence must be demonstrated, not assumed','Priors matter, and posteriors can be overconfident when the model is wrong'],note:'A clade’s posterior probability is the fraction of sampled trees, after burn-in, that contain it. Metropolis coupling runs heated chains alongside the cold one so that the sampler can cross valleys in tree space.'}];
let mSel=0;
function scP1(n){return introPlate(n,{q:'How do we work out who is related to whom when all we have is today’s DNA?',
  belief:'Phylogenetics turns aligned sequences into trees of descent using explicit models of change. Microbes leave almost no fossils and exchange genes, so genome trees are the main evidence for their history, and the basis on which species are now delimited, named and dated.',
  items:['Reading trees','Alignments and substitution models','Distance, parsimony, likelihood, Bayes','Support values and long-branch attraction','The coalescent and gene-tree discordance','Recombination-aware, dated bacterial trees','ANI, GTDB and the naming codes','Clocks, LUCA and eukaryogenesis'],
  art:(cx,cy)=>rtree(tn([tn([tn([tl('A',1.2),tl('B',1.6)],1.4),tl('C',2.6)],1),tn([tl('D',1.8),tl('E',1.1)],2.2)],.8),{x:cx-90,y:cy-48,dy:24,kx:36,w:2.2,fs:'f12'}),artH:140});}
function scP2(n){
  const tr=tn([tn([tn([tn([tl('Escherichia coli',.8),tl('Salmonella enterica',.9)],1.2,{col:BLUE}),tl('Vibrio cholerae',2)],.9),tl('Pseudomonas aeruginosa',3)],1.4),tl('Bacillus subtilis',4.2)],.6);
  const x=n?30:40, y=n?44:50, kx=n?30:36, dy=n?30:32;
  let s=G('a-fade',0,rtree(tr,{x,y,dy,kx,lc:'note start ',fs:'f12'}));
  const e=tr.c[0].c[0].c[0];
  s+=G('a-fade',.4,`<rect x="${FX(e._x-6)}" y="${FX(e.c[0]._y-14)}" width="${n?160:178}" height="${FX(e.c[1]._y-e.c[0]._y+26)}" rx="6" fill="none" stroke="${BLUE}" stroke-dasharray="4 3"/>`);
  s+=G('a-fade',.6,`<circle cx="${FX(tr._x)}" cy="${FX(tr._y)}" r="4" fill="${INK}"/>`+T(FX(tr._x+6),FX(tr._y+16),'root','note start f11 halo')
    +`<circle cx="${FX(e._x)}" cy="${FX(e._y)}" r="4" fill="${BLUE}"/>`+T(FX(e._x-12),FX(y-14),n?'last common ancestor':'node: last common ancestor','note end f11 halo')+ln(FX(e._x-9),FX(y-11),FX(e._x-3),FX(e._y-4),'#6A5B47',.8)
    +ln(x,y+5*dy,x+kx,y+5*dy,INK,1.6)+T(x+kx/2,y+5*dy+14,'0.1 substitutions per site','note start f10'));
  // unrooted quartet
  const ux=n?180:480, uy=n?y+5*dy+90:120;
  const U=[[-60,-40,'A'],[-60,40,'B'],[60,-40,'C'],[60,40,'D']];
  let u=ln(ux-24,uy,ux+24,uy,'#5A4632',2);
  U.forEach(([dx,dy2,t])=>{const sx=ux+(dx<0?-24:24);u+=ln(sx,uy,ux+dx,uy+dy2,'#5A4632',2)+T(ux+dx+(dx<0?-6:6),uy+dy2+4,t,'lab '+(dx<0?'end':'start')+' f13');});
  s+=G('a-fade',.8,u+T(ux,uy+66,'unrooted: relationships only,','note mid f11')+T(ux,uy+80,'no direction of time','note mid f11'));
  const b=bullets(n?24:30,uy+(n?112:150),[['Read the nodes, not the tips','Rotating branches around a node changes nothing. E. coli is no closer to Vibrio than Salmonella is, whatever the order on the page; relatedness is set by how recently two tips share an ancestor.'],
   ['Clades','A clade is an ancestor and all its descendants (monophyletic), like the dashed pair. A group that leaves some descendants out is paraphyletic, like “prokaryotes”, which omits the eukaryotes that descend from within the archaea.'],
   ['What the branch lengths mean','In a phylogram they are expected substitutions per site, so fast lineages look long. A timetree is ultrametric, with tips aligned on sampling dates; a cladogram shows branching order only.'],
   ['Rooting','A root needs extra information: an outgroup known to lie outside the group, a molecular clock, the midpoint of the longest path, or a non-reversible model. A badly chosen, distant outgroup attracts long branches and can misplace the root.']],n?44:88,{d0:1,gap:24});
  return {vb:n?slim(b.y-6):wide(b.y-6),s:s+b.s};
}
function scP3(n){
  const seq=['ATGGCTAAGCTT-ACGTTGAACG','ATGGCCAAGCTT-ACGTTGAGCG','ATGGCTAAACTCGACGTCGAACG','ATGGCGAAACTCGACGTCGAGCG'];
  const names=['taxon 1','taxon 2','taxon 3','taxon 4'], cw=n?11:13, x0=n?78:110, y0=36;
  let a='';seq.forEach((q,r)=>{a+=T(x0-10,y0+r*18,names[r],'note end f11');[...q].forEach((ch,j)=>{a+=Tc(FX(x0+j*cw+cw/2),y0+r*18,ch,NB[ch]||'#9A9384',n?11:12,'mono mid','600');});});
  const vc=[5,8,11,12,17,20];
  let hl=vc.map(j=>`<rect x="${FX(x0+j*cw)}" y="${y0-13}" width="${cw}" height="${4*18}" fill="${PAL.gold}" opacity=".45"/>`).join('');
  let s=G('a-fade',0,hl+a)+G('a-fade',.3,T(x0,y0+4*18+6,'shaded: variable sites; – : a gap (insertion or deletion)','note start f11'));
  const py=y0+4*18+40;
  const A=n?axes(54,py,140,120,{xr:[0,2],yr:[0,1],xt:[[0,'0'],[1,'1'],[2,'2']],yt:[[0,'0'],[.75,'.75']],xlab:'true distance',ylab:'observed p'})
    :axes(70,py,200,150,{xr:[0,2],yr:[0,1],xt:[[0,'0'],[1,'1'],[2,'2']],yt:[[0,'0'],[.75,'.75']],xlab:'true distance (substitutions per site)',ylab:'observed p'});
  s+=A.s+G('a-fade',.5,curve(A,d=>d,{col:'#9A9384',dash:'4 3',to:1})+curve(A,d=>.75*(1-Math.exp(-4*d/3)),{col:'#2F5276'})+ln(A.x,FX(A.py(.75)),A.x+A.w,FX(A.py(.75)),'#6A5B47',1,'3 3')+T(FX(A.px(1.95)),FX(A.py(.75)-6),'saturation','note end f11 halo'));
  const lad=[['JC69','one rate for every change'],['K80','transitions ≠ transversions'],['HKY85','+ unequal base frequencies'],['GTR','six exchange rates, fully general']];
  const lx=n?24:340, ly=n?A.y+A.h+62:py+6;
  s+=G('a-fade',.7,T(lx,ly,'Nucleotide models, simplest first','cname start f13')+lad.map((r,i)=>T(lx,ly+26+i*24,r[0],'mono acc start f12')+T(lx+58,ly+26+i*24,r[1],'note start f12')).join(''));
  const items=[['Hidden changes','Counting differences (p) underestimates change, because a site can be hit more than once and can revert. A model converts p into expected substitutions per site; once p nears its ceiling (0.75 under JC69) the correction fails and the signal is saturated.'],
   ['Rates vary across sites','+Γ draws site rates from a gamma distribution with shape α (Yang, 1994): small α means a few fast sites and many slow ones. +I adds invariant sites, and free-rate models (+R) drop the gamma shape altogether.'],
   ['Proteins, and sites that differ in kind','Empirical matrices such as LG (2008) give one exchange pattern for all sites. Site-heterogeneous mixtures (CAT, 2004; C10 to C60; the PMSF approximation, 2018) let each site prefer its own few amino acids, which is what resists long-branch attraction in deep phylogenies.'],
   ['Choosing, and aligning','ModelFinder (2017) and similar tools rank models by BIC or AIC; the best-fitting model can still fit poorly, so check adequacy on hard problems. No model rescues a wrong alignment: align proteins or codons, and trim columns of doubtful homology.']];
  const by=n?ly+26+4*24+18:Math.max(A.y+A.h+58,ly+26+4*24+10);
  const b=bullets(n?24:30,by,items,n?44:88,{d0:.9,gap:22});
  return {vb:n?slim(b.y-6):wide(b.y-6),s:s+b.s};
}
function scP4(n){
  const m=TREEM[mSel];
  return explorer(n,{h:m.h,sub:n?(m.subN||m.sub):m.sub,rows:m.rows,pros:m.pros,cons:m.cons,note:m.note},{y:32});
}
function scP5(n){
  const tr=tn([tn([tn([tn([tl('A',1),tl('B',1.1)],1.4,{s:'100 / 1.00'}),tl('C',2.2)],.6,{s:'54 / 0.97'}),tn([tl('D',1.5),tl('E',1.3)],1.2,{s:'88 / 1.00'})],.9,{s:'72 / 0.99'}),tl('outgroup',3.6)],.5);
  const x=n?24:40;
  let s=G('a-fade',0,rtree(tr,{x,y:44,dy:30,kx:n?58:50,sfs:'f11',fs:'f13'}));
  s+=G('a-fade',.5,T(n?16:24,226,'node labels: bootstrap % / posterior probability','note start f12'));
  const key=[['bootstrap','≥ 70% fair, ≥ 95% strong'],['UFBoot + SH-aLRT','≥ 95% and ≥ 80% together'],['posterior probability','≥ 0.95, often overconfident'],['gCF / sCF','share of genes / sites agreeing']];
  const kx=n?24:380, ky=n?258:56;
  s+=G('a-fade',.7,T(kx,ky,'Reading the numbers','cname start f13')+key.map((r,i)=>T(kx,ky+26+i*38,r[0],'mono acc start f12')+T(kx,ky+42+i*38,r[1],'note start f12')).join(''));
  const items=[['Bootstrap (Felsenstein, 1985)','Resample alignment columns with replacement, rebuild the tree each time, and count how often each clade returns. It measures how evenly the signal is spread across sites, not the probability that the clade is true.'],
   ['Fast approximations','UFBoot2 (2018) and SH-aLRT are quick enough for genomes but are read on different scales: trust a branch when UFBoot is at least 95% and SH-aLRT at least 80%. On trees of thousands of tips, the transfer bootstrap (2018) scores near-misses instead of demanding an exact match.'],
   ['Posterior probability','The probability of the clade given the data, model and priors. It is usually higher than the bootstrap for the same node, as at the 54 / 0.97 branch here, and it is inflated by model misspecification.'],
   ['Concordance factors','With thousands of genes every branch reaches 100%, so support stops discriminating. Gene and site concordance factors (2020) report what fraction of genes or sites actually agree with a branch: a branch with 100% bootstrap but, say, 35% gene concordance hides real conflict under a confident number.']];
  const b=bullets(n?24:30,n?ky+26+4*38+12:262,items,n?44:88,{d0:.9,gap:22});
  return {vb:n?slim(b.y-6):wide(b.y-6),s:s+b.s};
}
function quartet(cx,cy,pairs,lens,title,ok){
  // pairs: [[a,b],[c,d]] joined on left/right; lens: map name->length; long (fast) branches are drawn thick and blue
  let s=ln(cx-20,cy,cx+20,cy,'#5A4632',2);
  const dirs=[[-1,-1],[-1,1],[1,-1],[1,1]];
  [pairs[0][0],pairs[0][1],pairs[1][0],pairs[1][1]].forEach((t,i)=>{const [sx,sy]=dirs[i], L2=lens[t], ex=cx+sx*20+sx*L2*.8, ey=cy+sy*L2*.6, lng=L2>40;
    s+=ln(cx+sx*20,cy,FX(ex),FX(ey),lng?BLUE:'#5A4632',lng?3.2:2)+T(FX(ex+sx*6),FX(ey+(sy>0?12:-2)),t,'lab '+(sx<0?'end':'start')+' f13');});
  return s+T(cx+10,cy+86,title,'cname mid f14')+mark(cx-(title.length>10?56:42),cy+81,ok,8);}
function scP6(n){
  const LL=n?52:90, SS=n?16:22, lens={A:LL,B:SS,C:LL,D:SS};
  const c1=n?82:170, c2=n?278:470, cy=n?90:100;
  let s=G('a-fade',0,quartet(c1,cy,[['A','B'],['C','D']],lens,'true tree',true));
  s+=G('a-fade',.6,arw(n?165:280,cy,n?195:360,cy,{w:1.6})+quartet(c2,cy,[['A','C'],['B','D']],{A:LL,C:LL,B:SS,D:SS},'inferred tree',false));
  s+=G('a-fade',.9,T(n?180:320,cy+112,'thick blue branches: fast-evolving lineages A and C','note mid f12'));
  const b=bullets(n?24:30,cy+142,[['Long branches attract','A and C have evolved fast. By chance they share identical states at saturated sites, and parsimony reads those coincidences as shared ancestry. Felsenstein showed in 1978 that in this zone parsimony converges on the wrong tree as data are added.'],
   ['Likelihood is not immune','Maximum likelihood and Bayesian methods are consistent only under an adequate model. A site-homogeneous model underestimates repeated change at constrained sites and reproduces the same artefact, with high support.'],
   ['Real cases','Fast-evolving microsporidia once sat at the base of the eukaryotes; with better models they belong with the fungi. Endosymbionts with small, AT-rich genomes cluster together for the same reason, and the choice between three and two domains of life turned on it.'],
   ['Remedies','Add taxa that break up the long branches, use site-heterogeneous mixtures (CAT, C60, PMSF), remove the fastest-evolving sites or genes, recode amino acids into a few classes, and check that the result survives a change of outgroup.']],n?44:88,{d0:1,gap:24});
  return {vb:n?slim(b.y-6):wide(b.y-6),s:s+b.s};
}
function scP7(n){
  const ox=n?40:36, yb=206, y1=105, y0=61, yt=20;
  const P=(x,y)=>`${ox+x} ${y}`;
  const tube=(d,w,c)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const sp=`M${P(30,yb)} L${P(130,y0)} L${P(130,yt)} M${P(170,yb)} L${P(100,y1)} M${P(230,yb)} L${P(130,y0)}`;
  let s=G('a-fade',0,tube(sp,27,'#B9A889')+tube(sp,24,PAL.sand)
    +T(ox+30,yb+22,'A','lab mid f13')+T(ox+170,yb+22,'B','lab mid f13')+T(ox+230,yb+22,'C','lab mid f13'));
  const g=(d,c)=>`<path d="${d}" stroke="${c}" stroke-width="1.9" fill="none" stroke-linejoin="round"/>`;
  s+=G('a-fade',.6,g(`M${P(30,yb)} L${P(97,109)} L${P(126,66)} L${P(126,32)} L${P(130,32)}`,'#2F5276')
    +g(`M${P(170,yb)} L${P(104,110)} L${P(133,68)} L${P(133,46)} L${P(135,46)}`,'#5A4632')
    +g(`M${P(230,yb)} L${P(139,74)} L${P(137,66)} L${P(137,46)} L${P(135,46)} L${P(135,32)} L${P(130,32)} L${P(130,yt)}`,'#5A4632')
    +`<circle cx="${ox+135}" cy="46" r="2.8" fill="${INK}"/><circle cx="${ox+130}" cy="32" r="2.8" fill="${INK}"/>`);
  s+=G('a-fade',1,ln(ox+70,y0,ox+70,y1,'#6A5B47',1)+ln(ox+66,y0,ox+74,y0,'#6A5B47',1)+ln(ox+66,y1,ox+74,y1,'#6A5B47',1)+T(ox+58,FX((y0+y1)/2+4),'T','mono mid f12')
    +T(ox+152,30,'deep coalescence:','note start f11')+T(ox+152,44,'B joins C first','note start f11')+T(ox+152,58,'(older events higher up)','note start f11')+T(ox+246,yb+4,'present','note start f11')
    +T(ox+130,yb+42,'species ((A,B),C) · this gene (A,(B,C))','note mid f12'));
  const A=n?axes(64,yb+76,250,120,{xr:[0,4],yr:[0,.7],xt:[[0,'0'],[1,'1'],[2,'2'],[3,'3'],[4,'4']],yt:[[0,'0'],[.333,'0.33'],[.667,'0.67']],xlab:'branch length T (coalescent units)',ylab:'P(discordant gene tree)'})
    :axes(430,40,170,140,{xr:[0,4],yr:[0,.7],xt:[[0,'0'],[1,'1'],[2,'2'],[3,'3'],[4,'4']],yt:[[0,'0'],[.333,'0.33'],[.667,'0.67']],xlab:'branch length T (coalescent units)',ylab:'P(discordant gene tree)'});
  s+=A.s+G('a-fade',1.3,curve(A,t=>2/3*Math.exp(-t),{col:'#2F5276'})+`<circle cx="${FX(A.px(1))}" cy="${FX(A.py(2/3*Math.exp(-1)))}" r="3.4" fill="#2F5276"/>`
    +T(FX(A.px(1)+8),FX(A.py(2/3*Math.exp(-1))-6),'T = 1: about 25%','note start f11 halo'));
  const b=bullets(n?24:30,n?A.y+A.h+62:yb+78,[['Lineages coalesce backwards in time','Kingman’s coalescent (1982) follows sampled gene copies back to their common ancestors. In a haploid population of effective size Ne, two copies meet on average Ne generations ago, so ancestral polymorphism can persist through a short branch of the species tree.'],
   ['Incomplete lineage sorting','For three species, a gene tree disagrees with the species tree with probability two-thirds times e to the power −T, where T is the internal branch in units of Ne generations (the curve). With five or more species there are anomaly zones in which the most likely gene tree is not the species tree (Degnan and Rosenberg, 2006).'],
   ['Concatenate or summarise','Concatenation assumes one tree for all genes and can be statistically inconsistent under the coalescent (Kubatko and Degnan, 2007). Summary methods such as ASTRAL (2014) estimate the species tree from many gene trees, and full multispecies-coalescent models co-estimate both.'],
   ['In bacteria the discordance is mostly transfer','Horizontal gene transfer and homologous recombination, more than lineage sorting, make prokaryotic gene trees disagree; reconciliation methods model duplication, transfer and loss explicitly. Within a species the coalescent is the tree prior behind dated outbreak trees and skyline plots of Ne through time.']],n?44:88,{d0:1.5,gap:24});
  return {vb:n?slim(b.y-6):wide(b.y-6),s:s+b.s};
}
let rSel=0;
function scP8(n){
  const masked=rSel===1, tx=n?14:24, kx=n?15:24, y0=62, dy=30;
  const imp=masked?{}:{col:BLUE};
  const tr=tn([tn([tl('1',1),tl('2',1.2)],.8),tn([tl('3',masked?1.3:4.4,imp),tn([tl('4',1),tl('5',masked?1.1:2.6,imp)],.5)],.6)],.3);
  let s=G('a-fade',0,T(tx,30,masked?'After masking: vertical substitutions only':'Before masking: a tree from every SNP','cname start f13')+rtree(tr,{x:tx,y:y0,dy,kx,fs:'f12',lc:'mono start '}));
  const ax=n?132:236, aw=n?212:376;
  const vert=[[.08,.46,.83,.3],[.08,.46,.83,.62,.92],[.15,.55,.74,.9],[.15,.55,.74,.36,.22],[.15,.55,.74,.36,.68]];
  const blocks=[[],[],[[.04,.11],[.40,.52]],[],[[.78,.88]]];
  let r='';
  for(let i=0;i<5;i++){const y=y0+i*dy;
    r+=`<line x1="${ax}" y1="${y}" x2="${ax+aw}" y2="${y}" stroke="#D6CDB8" stroke-width="9" stroke-linecap="round"/>`;
    vert[i].forEach(f=>{r+=ln(FX(ax+f*aw),y-7,FX(ax+f*aw),y+7,INK,1.4);});
    blocks[i].forEach(([f0,f1])=>{const bx=ax+f0*aw, bw=(f1-f0)*aw;
      if(masked)r+=`<rect x="${FX(bx)}" y="${y-8}" width="${FX(bw)}" height="16" fill="${PAL.grey}" stroke="${INK}" stroke-width=".8" stroke-dasharray="3 2"/>`;
      else{r+=`<rect x="${FX(bx)}" y="${y-8}" width="${FX(bw)}" height="16" fill="${PAL.blue}" stroke="${BLUE}" stroke-width=".8"/>`;
        for(let q=bx+3;q<bx+bw-1;q+=3.4)r+=ln(FX(q),y-6,FX(q),y+6,BLUE,1.1);}});}
  s+=G('a-fade',.4,r+T(ax+aw/2,y0+5*dy-4,'position along the chromosome','note mid f11'));
  const yl=y0+5*dy+22, lx=n?20:30;
  s+=G('a-fade',.7,ln(lx,yl-10,lx,yl+2,INK,1.4)+T(lx+12,yl,'substitution inherited down the tree','note start f12')
    +`<rect x="${lx-5}" y="${yl+10}" width="12" height="12" fill="${masked?PAL.grey:PAL.blue}" stroke="${masked?INK:BLUE}" stroke-width=".8"${masked?' stroke-dasharray="3 2"':''}/>`
    +T(lx+12,yl+21,masked?'imported segment, masked before tree building':'imported segment: many SNPs in one event','note start f12'));
  const p=para(n?16:24,yl+48,masked?'With imports masked, branches 3 and 5 shorten, most homoplasies vanish and branch length tracks sampling date again.':'Isolates 3 and 5 carry imported segments. Their branches are stretched, so they look older and more divergent than they are.',n?50:92,'lab start f13',17,.9);
  const b=bullets(n?24:30,yl+48+(n?3:2)*17+20,[['One event, many SNPs','In 240 genomes of the pneumococcal PMEN1 lineage, 57,736 SNPs were reconstructed and 88% of them arrived in 702 recombination events (Croucher and colleagues, 2011): r/m of 7.2. A tree built on all sites counts each import as dozens of independent mutations.'],
   ['Detect, then mask or model','Gubbins (2015) scans each branch for windows of elevated SNP density and iterates between tree and mask. ClonalFrameML (2015) fits imports by maximum likelihood on a starting tree, and fastGEAR (2017) finds recent and ancestral exchange between lineages.'],
   ['Then date it','After masking, root-to-tip distance regressed on sampling date tests for a temporal signal, and BEAST, BactDating or TreeTime return a dated tree. PMEN1 gains about 1.6 substitutions per million sites per year, roughly one every 15 weeks; across bacteria rates span about three orders of magnitude.'],
   ['Know what the tree is a tree of','SNP-only alignments need an ascertainment correction or branch lengths are inflated, and mapping to one reference sees only what is shared with it. Where recombination is rampant no single tree exists: use networks, lineage clustering (PopPUNK) or ancestral recombination graphs.']],n?44:88,{d0:1.2,gap:24});
  return {vb:n?slim(b.y-6):wide(b.y-6),s:s+p.s+b.s};
}
function scP9(n){
  const A=n?axes(50,40,280,130,{xr:[76,100],yr:[0,1],xt:[[80,'80'],[85,'85'],[90,'90'],[95,'95'],[100,'100%']],yt:[],xlab:'ANI between genome pairs',ylab:'pairs'})
    :axes(70,40,300,150,{xr:[76,100],yr:[0,1],xt:[[80,'80'],[85,'85'],[90,'90'],[95,'95'],[100,'100%']],yt:[],xlab:'ANI between genome pairs',ylab:'pairs'});
  const g=(x,m,sd,h)=>h*Math.exp(-((x-m)**2)/(2*sd*sd));
  let s=A.s+G('a-fade',.3,curve(A,x=>g(x,79,2.2,.55)+g(x,98.6,1,.9)+.02,{col:'#2F5276',n:200}))+G('a-fade',.5,`<rect x="${FX(A.px(95))}" y="${A.y}" width="${FX(A.px(96)-A.px(95))}" height="${A.h}" fill="${PAL.gold}" opacity=".6"/>`+T(FX(A.px(89.5)),FX(A.y+14),'few pairs','note mid f11 halo')+T(FX(A.px(95.5)),A.y-6,'95–96%','mono mid f11'));
  const rows=[['ANI','≥ 95–96%','average nucleotide identity of the shared genome (FastANI, skani); the working standard since 2007–2009'],
   ['dDDH','≥ 70%','digital DNA–DNA hybridisation, computed from genome distances to match the old wet-lab test'],
   ['16S rRNA','≥ 98.7%','below this, almost always different species; above it, no proof of the same one'],
   ['Wet-lab DDH','≥ 70%','the historical standard (Wayne and colleagues, 1987), now replaced'],
   ['Within a species','ANI ≈ 99.5%','a second gap at 99.2–99.8% separates genomovars; strains are proposed above 99.99% (2024)']];
  const side=[['A real gap','Of 8 billion pairs among about 90,000 genomes, 99.8% were above 95% or below 83% ANI (Jain and colleagues, 2018).'],['Not one concept','Uneven sampling sharpens the gap, and gene flow, recombination and ecology all bear on what a microbial species is.']];
  let ty=A.y+A.h+70;
  if(!n){const sb=bullets(408,52,side,33,{gap:24});s+=G('a-fade',.7,sb.s);ty=Math.max(ty,sb.y+4);}
  const t=wtable(n,[n?'Measure':'Measure',n?'Same if':'Same species if','Notes'],rows,n?[[10,10],[86,10],[170,28]]:[[24,16],[160,14],[300,48]],{y0:ty,d0:.6,R:n?354:620});
  if(n){const sb=bullets(24,t.y+24,side,44,{d0:1,gap:24});return {vb:slim(sb.y-6),s:s+t.s+sb.s};}
  return {vb:wide(t.y+8),s:s+t.s};
}
function scP10(n){
  const items=[['GTDB','The Genome Taxonomy Database (Parks and colleagues, 2018) derives ranks from trees of 120 bacterial or 53 archaeal marker proteins, normalised by relative evolutionary divergence. Release 11-RS232 (April 2026) holds 901,341 genomes in 199,923 species clusters, about 90% of them with placeholder names.'],
   ['The Prokaryotic Code (ICNP)','Governs names of cultured prokaryotes. A name is valid once published in, or validated by, the International Journal of Systematic and Evolutionary Microbiology; priority runs from the Approved Lists of 1 January 1980.'],
   ['Type strains','Each new species needs a living type strain deposited in two public culture collections in different countries, so that anyone can check what the name refers to.'],
   ['Candidatus','A provisional status for well-characterised organisms that are not in pure culture, such as Candidatus Carsonella ruddii. These names have no standing in the Code’s rules of priority.'],
   ['SeqCode (2022)','A parallel code in which a genome sequence serves as the nomenclatural type, so organisms known only from metagenome-assembled or single-cell genomes can receive valid names through the SeqCode Registry.'],
   ['Higher ranks','In 2021 forty-two phylum names were validly published with the ending -ota: Proteobacteria became Pseudomonadota and Firmicutes Bacillota. In 2024 names of domains and kingdoms were validly published too, among them the kingdoms Bacillati and Pseudomonadati.']];
  const c=cards(n,items,{y:20,cw:6.5});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scP11(n){
  const x0=n?20:40, x1=n?340:600, ty=64, gx=v=>x0+(4.6-v)/4.6*(x1-x0);
  let s=G('a-fade',0,ln(x0,ty,x1,ty,'#6A5B47',1.6)+[4,3,2,1,0].map(v=>ln(FX(gx(v)),ty,FX(gx(v)),ty+5,'#6A5B47',1)+T(FX(gx(v)),ty+18,v+(v===0?' Ga':''),'mono '+(v===0?'end':'mid')+' f10')).join('')+T(x0,ty-44,'billions of years ago','note start f12'));
  const ev=n?[[4.5,'Earth',0],[4.2,'LUCA?',1],[3.5,'first fossils',0],[2.4,'oxygen rises',1],[1.8,'eukaryotes',0],[.6,'animals',1]]:[[4.5,'Earth forms',0],[4.2,'LUCA (estimate ≈4.2)',1],[3.5,'stromatolites',0],[2.4,'Great Oxidation Event',1],[1.8,'eukaryotes (LECA ≈1.8–1.2)',0],[.6,'animals',1]];
  s+=G('a-fade',.3,ev.map(([v,t,k])=>`<circle cx="${FX(gx(v))}" cy="${ty}" r="4.5" fill="${BLUE}" stroke="${INK}" stroke-width=".8"/>`+ln(FX(gx(v)),ty+(k?24:-6),FX(gx(v)),ty+(k?40:-14),'#6A5B47',.8)+T(FX(gx(v)),ty+(k?52:-18),t,'note '+(v>4.4?'start':v<1?'end':'mid')+' f11')).join(''));
  const yT=ty+100;
  const t3=tn([tl('Bacteria',2.6),tn([tl('Archaea',1.6),tl('Eukarya',1.6)],1)],.4);
  const t2=tn([tl('Bacteria',3.2),tn([tl('other archaea',2.4),tn([tl('other Asgard archaea',1.6),tn([tl('Hodarchaeales',.9),tl('Eukarya',.9,{col:BLUE})],.7)],.8)],.8)],.4);
  const k=n?28:38;
  s+=G('a-fade',.6,T(n?20:40,yT,'three domains (Woese, 1990)','cname start f14')+rtree(t3,{x:n?28:50,y:yT+24,dy:26,kx:k,fs:'f12'}));
  const x2=n?28:340, y2=n?yT+112:yT;
  s+=G('a-fade',.9,T(n?20:330,y2,'two domains: eukaryotes within Asgard','cname start f14')+rtree(t2,{x:x2+(n?0:10),y:y2+24,dy:26,kx:k,fs:'f12'}));
  const by=y2+24+4*26+38;
  const b=bullets(n?24:30,by,[['Molecular clocks','Branch lengths become time when calibrated with fossils, geochemical events or sampling dates. Relaxed clocks let rates vary between lineages, and genes duplicated before LUCA allow one calibration to constrain both copies (cross-bracing).'],
   ['LUCA','A 2024 analysis dates the last universal common ancestor to about 4.2 billion years ago (4.09–4.33) and infers a genome of at least 2.5 Mb encoding around 2,600 proteins: a prokaryote-grade anaerobic acetogen with an early immune system. An earlier, stricter reconstruction (2016) recovered only 355 protein families.'],
   ['Eukaryogenesis','Lokiarchaeota (2015) and the wider Asgard archaea (2017) carry eukaryote-like genes. The first isolate, cultured in 2020 and named Promethearchaeum syntrophicum in 2024, grows only in syntrophy. Phylogenomics in 2023 placed eukaryotes inside the Asgard archaea, sister to the Hodarchaeales; the host later took in an alphaproteobacterium, the future mitochondrion.']],n?44:88,{d0:1.2,gap:24});
  return {vb:n?slim(b.y-6):wide(b.y-6),s:s+b.s};
}
const S=[
 {p:1,title:'Trees of descent',draw:scP1,text:"A phylogeny is a hypothesis about ancestry. Every branching point is an ancestor whose descendants went separate ways, and the tree is inferred from differences among sequences sampled today. For microbes, molecular trees are almost the only record of history we have, and they now underpin classification, outbreak dating and the reconstruction of deep time."},
 {p:1,title:'How to read a tree',draw:scP2,text:"Trees are read by their branching points, not by the order of names at the tips. Branch lengths in a phylogram are expected substitutions per site, so they record change, not time. A root, placed with an outgroup, a clock or a non-reversible model, gives the tree a direction; without one it shows only which groups are closest."},
 {p:2,title:'Alignments and substitution models',draw:scP3,text:"Trees start from an alignment in which each column is assumed to descend from one ancestral position. Counting differences underestimates change, because sites can mutate more than once. Substitution models correct for these hidden changes, from the one-parameter Jukes–Cantor model to GTR with rate variation, and for proteins to mixtures in which each site has its own preferred amino acids."},
 {p:2,title:'Four ways to build a tree',chips:'meth',draw:scP4,text:"Distance methods cluster a matrix of corrected distances; parsimony seeks the tree with fewest changes; maximum likelihood finds the tree that makes the data most probable under a model; Bayesian inference samples trees in proportion to their posterior probability. Pick one to compare what each takes in, what it optimises and where it fails."},
 {p:2,title:'How sure are we?',draw:scP5,text:"A single best tree says nothing about confidence. The bootstrap asks how often a clade returns when sites are resampled; posterior probabilities report how much of the posterior falls on trees with that clade; concordance factors ask how many genes or sites agree. They measure different things, are read against different cut-offs, and none protects against a wrong model."},
 {p:2,title:'Long-branch attraction',draw:scP6,text:"When two unrelated lineages both evolve quickly, they accumulate chance similarities that are mistaken for kinship, pulling the long branches together. Felsenstein showed in 1978 that parsimony converges on this wrong answer as data accumulate, and likelihood does the same under an inadequate model. Denser sampling and site-heterogeneous models are the cures."},
 {p:3,title:'Gene trees inside species trees',draw:scP7,text:"Genes have their own genealogies, traced backwards by the coalescent. When the branch between two speciation events is short relative to the population size, lineages fail to sort and a gene tree can contradict the species tree, here with B joining C first. The shorter the branch, the more often this happens, and in bacteria gene transfer adds far more discordance still."},
 {p:3,title:'Recombination-aware bacterial trees',chips:'rec',draw:scP8,text:"Homologous recombination imports stretches of DNA carrying many differences at once, which stretches branches and blurs the clock. Switch between the tree built from every SNP and the tree built after the imported segments are masked. Only the second measures descent, and only it can be dated."},
 {p:4,title:'What is a microbial species?',draw:scP9,text:"Microbes have no single agreed species concept, so in practice species are delimited by genome similarity. Average nucleotide identity of about 95–96 percent, matching 70 percent DNA–DNA hybridisation, is the usual boundary, and few genome pairs fall just below it. The 16S rRNA gene is too conserved to separate close species, and a second, finer gap near 99.5 percent now helps define units within a species."},
 {p:4,title:'Taxonomy and the naming codes',draw:scP10,text:"Classification and naming are separate. GTDB proposes a genome-based classification that reorganises many groups and now spans about nine hundred thousand genomes, while the Prokaryotic Code and the newer SeqCode govern which names are valid. The 16S rRNA revolution that preceded all this is told in the Woese primer."},
 {p:5,title:'Clocks, LUCA and eukaryogenesis',draw:scP11,text:"Calibrated molecular clocks place the last universal common ancestor early in Earth’s history, about 4.2 billion years ago on the most recent estimate, and the last eukaryotic common ancestor between roughly 1.2 and 1.8 billion. Genomes of Asgard archaea support a two-domain tree in which eukaryotes arose from within the archaea, as sister to the Hodarchaeales."}];
const CHIPS={meth:{list:TREEM.map(m=>m.k),get:()=>mSel,set:k=>mSel=k},rec:{list:['All SNPs','Recombination masked'],get:()=>rSel,set:k=>rSel=k}};
