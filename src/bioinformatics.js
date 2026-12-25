/*META
{"title":"Bioinformatics","eyebrow":"Methods · an animated primer","h1":"From sequencing reads to pangenomes, structures and statistical answers","parts":["Reads","Genomes","Communities","Practice"],"foot":"Research-grade primer (Pass 2: primary literature and current practice). Tools named are widely used examples; thresholds such as MIMAG’s are community conventions. Sequencing chemistries are covered in the sequencing primer.","description":"Read quality control, mapping and variant calling, de Bruijn and pangenome graphs (Panaroo, ggCaller), profile HMMs, Foldseek 3Di structural search, DeepFRI and CLEAN <30% identity failure and abstention, metagenomic MAGs, compositional differential abundance, and reproducible workflows."}
META*/
const PIPE=[
 {k:'QC and trimming',id:'qc',in:'raw reads (FASTQ)',out:'trimmed FASTQ and a QC report',tools:'FastQC, MultiQC, fastp, cutadapt, NanoPlot',chk:'per-base Phred scores, adapter read-through, two-colour poly-G tails, duplication and GC'},
 {k:'Mapping',id:'map',in:'reads and a reference genome (FASTA)',out:'sorted, indexed alignments (SAM/BAM/CRAM)',tools:'BWA-MEM, Bowtie2; minimap2 for long reads; samtools, mosdepth',chk:'mapped fraction, coverage breadth and evenness, MAPQ 0 multi-mapping in repeats'},
 {k:'Variant calling',id:'var',in:'sorted BAM and reference',out:'variants (VCF) and consensus calls',tools:'bcftools, FreeBayes, Snippy; breseq for evolved clones; Clair3 for ONT',chk:'depth, base and mapping quality, strand bias, clonal allele frequency (≈100% in haploids)'},
 {k:'Assembly',id:'asm',in:'short, long or hybrid reads',out:'contigs (FASTA) and assembly graph (GFA)',tools:'SPAdes, Unicycler, Flye, Autocycler; MEGAHIT or metaSPAdes for metagenomes',chk:'contig count, circularity in Bandage, N50, CheckM2 completeness and contamination'},
 {k:'Annotation',id:'ann',in:'contigs, pangenomes or MAGs',out:'genes, orthologues and functions (GFF3, GenBank, FAA)',tools:'Prodigal, Bakta, NCBI PGAP; Panaroo, ggCaller; HMMER, Foldseek, DeepFRI, CLEAN',chk:'≈85–90% coding density, consistent start codons, <30% identity abstention'},
 {k:'Binning',id:'bin',in:'metagenome contigs and multi-sample coverage',out:'metagenome-assembled genomes (MAGs)',tools:'MetaBAT2, SemiBin2, VAMB, DAS Tool; CheckM2, GUNC, GTDB-Tk',chk:'MIMAG completeness, contamination, rRNA/tRNA count and chimerism (GUNC)'},
 {k:'Profiling',id:'prof',in:'metagenomic reads (or 16S amplicons)',out:'taxon abundance table per sample',tools:'Kraken2 with Bracken, Sylph, MetaPhlAn 4, mOTUs; DADA2 and QIIME 2 for amplicons',chk:'database coverage of the sampled habitat; false positives at low abundance'},
 {k:'Differential abundance',id:'da',in:'count matrix and sample metadata',out:'genes or taxa with log₂ fold changes and FDR',tools:'DESeq2, edgeR, limma-voom; for microbiomes, ANCOM-BC2,\u00a0ALDEx2,\u00a0MaAsLin2',chk:'biological replicates, batch effects, compositionality and cross-method agreement'}];
let pipeSel=0;
function pipeArt(cx,cy,n){
  const sel=PIPE[pipeSel].id, f=k=>k===sel?PAL.blue:'#EFE6D2', fs=12;
  const L={qc:'QC and|trimming',map:'mapping',var:'variant|calling',asm:'assembly',ann:'annotation',bin:'binning',prof:'profiling',da:'differential|abundance'};
  const P=n?{qc:[180,-92],map:[58,-20],asm:[180,-20],prof:[302,-20],var:[58,52],bin:[180,52],da:[302,52],ann:[180,120]}
    :{qc:[66,0],map:[208,-56],var:[352,-56],asm:[208,0],bin:[352,0],ann:[496,0],prof:[208,56],da:[352,56]};
  const N={};Object.keys(P).forEach(k=>{N[k]={x:(n?0:-10)+P[k][0]+(n?0:cx-320),y:cy+P[k][1],w:n?108:114,t:L[k],f:f(k),fs};});
  return flow(N,[['qc','map',''],['qc','asm',''],['qc','prof',''],['map','var',''],['asm','bin',''],['bin','ann',''],['prof','da','']]);}
function scI1(n){return introPlate(n,{q:'How do millions of noisy reads become polished pangenomes, functional annotations and statistical answers?',
  belief:'Sequencers output text, not biology. Modern bacterial bioinformatics checks read quality, resolves repeats and pangenome graphs, combines profile HMMs with 3D structural search, knows when ML predictors must abstain, and corrects for compositional traps.',
  items:['Pipeline overview (interactive)','FASTQ and Phred quality control','Mapping, MAPQ and variant calling','De Bruijn and pangenome graphs (Panaroo, ggCaller)','Gene calling and profile HMMs','Foldseek 3Di, DeepFRI/CLEAN and abstention','Metagenomes, MAGs and MIMAG standards','Compositional differential abundance','Command line and reproducible workflows'],
  art:(cx,cy)=>{let s='';const R=[[-90,40],[-60,50],[-20,40],[10,50],[40,44],[-80,30]];
    R.forEach(([x,w],i)=>{s+=`<path d="M${cx+x} ${cy-50+i*9} h${w}" stroke="#8FB1CF" stroke-width="5" stroke-linecap="round"/>`;});
    s+=arw(cx,cy+6,cx,cy+28)+`<path d="M${cx-90} ${cy+44} H${cx+90}" stroke="${DNAC}" stroke-width="6" stroke-linecap="round"/>`;
    return s+T(cx,cy-64,'overlapping reads','note mid f11')+T(cx,cy+66,'contig','note mid f11');},artH:160});}
function scI2(n){
  const p=PIPE[pipeSel];
  return explorer(n,{h:p.k,rows:[['Input',p.in],['Output',p.out],['Tools',p.tools],['Check',p.chk]],note:'Arrows trace the usual order. Mapping feeds variant calling and RNA-seq counts; assembly feeds annotation (via binning for metagenomes, or directly into Panaroo/ggCaller pangenomes); profiling skips assembly.',art:(cx,cy)=>pipeArt(cx,cy,n),artH:n?298:172},{y:20});
}
function scI3(n){
  const x0=n?16:24, y0=40;
  let s=G('a-fade',0,box(x0,y0-22,n?328:290,104,'#EFE6D2',4)+['@read_1 sample=A','GATTTGGGGTTCAAAGCAGT','+','IIIIHHHGG@@@:::555++'].map((l,i)=>T(x0+12,y0+i*20,l,'mono start f13')).join('')
    +T(x0+12,y0+92,'line 4: one ASCII quality per base','note start f11'));
  s+=G('a-fade',.3,T(x0+(n?250:200),y0+20,'bases','note start f11')+T(x0+(n?250:200),y0+60,'qualities','note start f11'));
  const A=n?axes(54,y0+130,280,120,{xr:[1,150],yr:[0,40],xt:[[1,'1'],[75,'75'],[150,'150']],yt:[[20,'20'],[28,'28'],[40,'40']],xlab:'position in read (bp)',ylab:'Phred Q'})
    :axes(380,y0-10,230,140,{xr:[1,150],yr:[0,40],xt:[[1,'1'],[75,'75'],[150,'150']],yt:[[20,'20'],[28,'28'],[40,'40']],xlab:'position in read (bp)',ylab:'Phred Q'});
  const band=(a,b,c)=>`<rect x="${A.x}" y="${FX(A.py(b))}" width="${A.w}" height="${FX(A.py(a)-A.py(b))}" fill="${c}" opacity=".35"/>`;
  s+=G('a-fade',.5,band(28,40,'#A9C49A')+band(20,28,'#E0C88A')+band(0,20,'#E7A99B')+A.s+curve(A,x=>36-8*Math.pow(x/150,3),{col:'#2F5276'})+curve(A,x=>30-14*Math.pow(x/150,2.5),{col:'#2F5276',w:1.2,dash:'4 3'})+T(FX(A.px(70)),FX(A.py(37.5)),'mean','note mid f10 halo')+T(FX(A.px(70)),FX(A.py(23.5)),'worst 10%','note mid f10 halo'));
  const b=bullets(n?24:30,A.y+A.h+60,[['Phred scores','Q = −10 log₁₀ P(error). Q20 is 1 error in 100, Q30 is 1 in 1,000, Q40 is 1 in 10,000. Stored as ASCII Q + 33: “I” is Q40, “5” is Q20.'],['Platform artefacts','Illumina phasing causes 3′ quality decay and two-colour instruments (NovaSeq, NextSeq) call dark cycles as poly-G tails. Long reads (PacBio HiFi, ONT) show flatter quality but homopolymer indel bias.'],['Adapters and over-trimming','Short inserts read into adapters, which fastp and cutadapt remove. MultiQC summarises runs across samples; overly aggressive quality trimming can drop coverage unevenly in AT- or GC-rich loci.']],n?44:88,{d0:1,gap:18});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scI4(n){
  const ref=n?'ACGTTAGCCGATACGGTCATTGCA':'ACGTTAGCCGATACGGTCATTGCAGGCTAACGTTGACCAT', dx=n?13.2:14.2, x0=n?22:34, y0=50, snp=n?12:17, err=n?5:8;
  let s=G('a-fade',0,T(x0,y0-18,'reference (5′ → 3′)','note start f11')+ref.split('').map((b,i)=>Tc(FX(x0+i*dx+dx/2),y0,b,i===snp?'#A4473A':(NB[b]||INK),12,'mono mid','600')).join(''));
  const L=ref.length, reads=n?[[0,11],[3,12],[6,12],[9,13],[11,12],[13,11]]:[[0,15],[4,16],[9,16],[13,17],[15,14],[20,16],[24,16]];
  reads.forEach(([a,l],i)=>{const y=y0+18+i*12, x1=x0+a*dx+2, x2=x0+Math.min(L,a+l)*dx-2;
    let r=`<path d="M${FX(x1)} ${y} H${FX(x2)}" stroke="#8FB1CF" stroke-width="7" stroke-linecap="round"/>`;
    if(snp>=a&&snp<a+l)r+=`<rect x="${FX(x0+snp*dx+1)}" y="${y-4}" width="${FX(dx-2)}" height="8" fill="#A4473A"/>`;
    if(i===1&&err>=a&&err<a+l)r+=`<rect x="${FX(x0+err*dx+1)}" y="${y-4}" width="${FX(dx-2)}" height="8" fill="#2F5276"/>`;
    s+=G('a-fade',(.2+i*.1).toFixed(1),r);});
  const yb=y0+18+reads.length*12+10;
  s+=G('a-fade',1,T(FX(x0+snp*dx+dx/2),yb+6,n?'C→T in every read: a SNP':'reference C, but T in every read: a real SNP','note mid f11')+T(n?FX(x0+err*dx):FX(x0+err*dx+dx/2),yb+22,'once only: a sequencing error',`note ${n?'start':'mid'} f11`));
  const b=bullets(n?24:30,yb+56,[['Aligners and indexing','BWA-MEM and Bowtie2 index the reference with the Burrows–Wheeler transform (FM-index); minimap2 uses minimisers for long reads. Alignments are stored as SAM text or compressed BAM/CRAM.'],['Coverage and MAPQ','Bacterial resequencing typically aims for 30–100× depth. MAPQ = −10 log₁₀ P(misplaced); MAPQ 0 marks multi-mapping reads in repeated rRNA operons or IS elements, which standard SNP callers mask.'],['Clonal vs population calling','A clonal haploid bacterium carries true SNPs at ≈100% allele frequency; intermediate frequencies signal mixed populations, contamination or paralogues. Snippy and bcftools call consensus variants; breseq also resolves structural rearrangements and IS insertions.']],n?44:88,{d0:1.2,gap:18});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scI5(n){
  const w=n?40:52, P=n?{AT:[30,110],TG:[105,110],GG:[180,40],GC:[255,110],CA:[330,110],CG:[255,190],GT:[105,190]}
    :{AT:[60,110],TG:[180,110],GG:[300,44],GC:[420,110],CA:[540,110],CG:[420,190],GT:[180,190]};
  const N={};Object.keys(P).forEach(k=>{N[k]={x:P[k][0],y:P[k][1]+20,w,t:k,f:k==='TG'||k==='GC'?PAL.gold:'#EFE6D2'};});
  const E=[['AT','TG','ATG',{side:-1}],['TG','GG','TGG',{side:-1}],['GG','GC','GGC',{side:-1}],['TG','GC','TGC',{side:1}],['GC','CA','GCA',{side:-1}],['GC','CG','GCG',{side:-1}],['CG','GT','CGT',{side:1}],['GT','TG','GTG',{side:-1}]];
  let s=G('a-fade',0,T(n?16:24,24,'genome ATGGCGTGCA, read as 3-mers; nodes are 2-mers','note start f12'));
  s+=G('a-fade',.3,flow(N,E));
  const yb=250;
  s+=G('a-fade',.8,T(n?16:24,yb,'Two walks use every edge once:','lab start f13')+T(n?16:24,yb+20,'ATGGCGTGCA','mono start f13')+T(n?120:150,yb+20,'and','note start f12')+T(n?156:190,yb+20,'ATGCGTGGCA','mono start f13')+T(n?16:24,yb+38,'The repeated TG and GC (gold) make the graph ambiguous.','note start f12'));
  const b=bullets(n?24:30,yb+72,[['De Bruijn and long-read graphs','Short-read assemblers (SPAdes) break reads into k-mers and break at repeats longer than k (rRNA operons, IS elements). Long-read assemblers (Flye, Autocycler) span repeats to yield circular chromosomes; CheckM2 estimates completeness and contamination.'],['Pangenome graphs: Panaroo','Linear gene-clustering tools (Roary) inflate accessory genomes when assemblies are fragmented or contaminated. Panaroo (Tonkin-Hill et al., 2020) builds a gene-neighbourhood (synteny) graph to prune spurious clusters and refind missed or split genes.'],['Population gene calling: ggCaller','Calling genes on each genome alone causes inconsistent start codons and fragmented orthologues. ggCaller (Horsfield et al., 2023) builds a population-wide coloured de Bruijn graph (Bifrost), calling, annotating and clustering genes jointly with Panaroo’s graph cleaning.']],n?44:88,{d0:1.2,gap:18});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scI6(n){
  const N=n?{c:{x:180,y:28,w:176,t:'contigs / pangenome'},g:{x:180,y:96,w:240,t:'gene calling|(Prodigal, Bakta, ggCaller)',f:PAL.gold},h:{x:90,y:178,w:160,t:'pairwise|BLAST, DIAMOND',f:PAL.blue},m:{x:270,y:178,w:160,t:'profile HMMs|HMMER, Pfam',f:PAL.lilac},a:{x:180,y:258,w:230,t:'annotated genome|(GFF3, GenBank)',f:PAL.green}}
    :{c:{x:66,y:110,w:96,t:'contigs'},g:{x:212,y:68,w:160,t:'gene calling|Prodigal / ggCaller',f:PAL.gold},r:{x:212,y:182,w:170,t:'tRNA, rRNA|tRNAscan, barrnap'},h:{x:402,y:38,w:164,t:'pairwise|BLAST, DIAMOND',f:PAL.blue},m:{x:402,y:110,w:164,t:'profile HMMs|HMMER, Pfam',f:PAL.lilac},a:{x:568,y:110,w:112,t:'annotated|genome',f:PAL.green}};
  const E=n?[['c','g',''],['g','h',''],['g','m',''],['h','a',''],['m','a','']]:[['c','g',''],['c','r',''],['g','h',''],['g','m',''],['h','a',''],['m','a',''],['r','a','']];
  let s=G('a-fade',0,flow(N,E));
  const b=bullets(n?24:30,n?316:236,[['Gene calling and consistency','Prodigal (2010) scores open reading frames, start codons and ribosome-binding sites (bacterial genomes are ≈85–90% coding). Bakta (2021) and NCBI PGAP integrate curated databases; across hundreds of strains, ggCaller and Panaroo prevent split ORFs and shifted starts.'],['Pairwise homology: BLAST and DIAMOND','BLAST (Altschul et al., 1990) and the much faster DIAMOND score sequence pairs with fixed matrices (such as BLOSUM62). The E-value is the expected count of equally strong hits by chance, so it scales with database size.'],['Profile HMMs','HMMER and Pfam build a hidden Markov model per protein family, weighting conserved catalytic positions and indel penalties differently at every site. Profile HMMs (and profile–profile HHblits) recover distant homologues below ≈25–30% identity that pairwise BLAST misses.'],['Annotation drift','Roughly a quarter to a third of genes in a newly sequenced bacterial genome lack confident functions; blindly copying unverified database labels spreads errors across generations of genomes.']],n?44:88,{d0:1,gap:18});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scI6b(n){
  const A=n?axes(58,34,276,160,{xr:[10,90],yr:[0,1],xt:[[10,'10'],[30,'30'],[50,'50'],[70,'70'],[90,'90']],yt:[[0,'0'],[.5,'0.5'],[1,'1.0']],xlab:'max sequence identity to training set (%)',ylab:'accuracy (schematic F₁)'})
    :axes(84,34,490,176,{xr:[10,90],yr:[0,1],xt:[[10,'10'],[20,'20'],[30,'30'],[50,'50'],[70,'70'],[90,'90']],yt:[[0,'0'],[.5,'0.5'],[1,'1.0']],xlab:'max sequence identity to training set (%)',ylab:'accuracy (schematic F₁)'});
  const x30=FX(A.px(30)), twW=FX(A.px(30)-A.x);
  let s=G('a-fade',0,`<rect x="${A.x}" y="${A.y}" width="${twW}" height="${A.h}" fill="${PAL.rose}" opacity=".32"/>`
    +ln(x30,A.y,x30,A.y+A.h,RED,1.4,'4 3')+A.s
    +T(FX((A.x+A.px(30))/2),A.y+16,'<30%','mono mid f11 halo')+T(FX((A.x+A.px(30))/2),A.y+32,'abstain?','note mid f11 halo'));
  const fFold=x=>0.90/(1+Math.exp(-(x-16)/8))+0.04;
  const fML=x=>0.88/(1+Math.exp(-(x-33)/7))+0.03;
  const fBlast=x=>0.86/(1+Math.exp(-(x-42)/7))+0.02;
  s+=G('a-fade',.4,curve(A,fFold,{col:BLUE,w:2.2})+curve(A,fML,{col:GREEN,w:2})+curve(A,fBlast,{col:'#6A5B47',w:1.6,dash:'5 3'}));
  const lx=FX(A.px(n?46:58)), ly=FX(A.py(0.36));
  const leg=[[BLUE,2.2,'','Foldseek (3Di + AA)'],[GREEN,2,'','CLEAN / DeepFRI'],['#6A5B47',1.6,'5 3','BLASTp']];
  s+=G('a-fade',.8,leg.map(([c,w,d,lab],i)=>{const y=Number(ly)+i*18;return ln(Number(lx),y-4,Number(lx)+20,y-4,c,w,d)+T(Number(lx)+26,y,lab,'note start f11');}).join(''));
  const b=bullets(n?24:30,A.y+A.h+58,[
    ['Foldseek and the 3Di alphabet','Tertiary folds stay conserved long after sequence diverges. Foldseek (van Kempen et al., 2024) discretises each residue’s nearest 3D tertiary contact into a 20-state structural alphabet (3Di) and searches with MMseqs2 — four to five orders of magnitude faster than Dali or TM-align at ≈86–88% sensitivity across AlphaFold DB.'],
    ['DeepFRI and CLEAN','DeepFRI (Gligorijević et al., 2021) pairs a protein language model with a residue-contact graph network; CLEAN (Yu et al., 2023) uses contrastive learning on ESM-1b embeddings to assign EC numbers. Both outperform BLAST near known families, yet drop steeply below 30% sequence identity when no close training prototype exists.'],
    ['Abstention prevents false calls','Below 30% identity, forcing a top-1 EC or GO label hallucinates functions and pollutes databases. Calibrated confidence thresholds and conformal prediction (such as CPEC, 2024) control the false discovery rate by abstaining, leaving genuinely novel proteins marked hypothetical until tested.']],n?44:88,{d0:1.1,gap:18});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scI7(n){
  const A=n?axes(60,30,270,150,{xr:[25,75],yr:[1,1000],logy:1,xt:[[30,'30'],[50,'50'],[70,'70']],yt:[[1,'1×'],[10,'10×'],[100,'100×'],[1000,'1000×']],xlab:'contig GC (%)',ylab:'coverage',ydx:40})
    :axes(80,30,270,170,{xr:[25,75],yr:[1,1000],logy:1,xt:[[30,'30'],[50,'50'],[70,'70']],yt:[[1,'1×'],[10,'10×'],[100,'100×'],[1000,'1000×']],xlab:'contig GC (%)',ylab:'coverage',ydx:40});
  const r=rnd(11), C=[[34,250,'#2F5276'],[52,40,'#4F7A3F'],[66,12,'#7D4A98'],[44,3.5,'#C99A2E']];
  let s=A.s;
  C.forEach(([gc,cv,col],i)=>{let p='';for(let j=0;j<16;j++){const g=gc+(r()-.5)*7, c=cv*Math.pow(10,(r()-.5)*.35);p+=`<circle cx="${FX(A.px(g))}" cy="${FX(A.py(c))}" r="${(2+r()*2.5).toFixed(1)}" fill="${col}" opacity=".75"/>`;}
    s+=G('a-fade',(.2+i*.2).toFixed(1),p+`<ellipse cx="${FX(A.px(gc))}" cy="${FX(A.py(cv))}" rx="${FX(A.px(gc+5.5)-A.px(gc))}" ry="${FX(A.py(cv)-A.py(cv*1.8))}" fill="none" stroke="${col}" stroke-dasharray="3 2"/>`+T(FX(A.px(gc+7)),FX(A.py(cv)+4),'MAG '+(i+1),'note start f10 halo'));});
  let g='';for(let j=0;j<10;j++)g+=`<circle cx="${FX(A.px(28+r()*44))}" cy="${FX(A.py(Math.pow(10,r()*2.6)))}" r="1.8" fill="#9A9384"/>`;s+=G('a-fade',1,g);
  const it=[['Profiling','Classify reads directly: Kraken2/Bracken and Sylph match k-mers or sketches; MetaPhlAn 4 uses clade-specific markers. Fast, but blind to lineages absent from the reference database.'],['Assembly and binning','Assemble (metaSPAdes, MEGAHIT), then bin contigs sharing composition (GC, tetranucleotide frequencies) and multi-sample coverage (MetaBAT2, SemiBin2, VAMB; dereplicated with DAS Tool).']];
  const b=n?bullets(24,A.y+A.h+60,it,44,{d0:1,gap:18}):bullets(410,48,it,28,{d0:1,gap:18});
  const rows=[['High quality','> 90%','< 5%','23S, 16S and 5S rRNA genes and at least 18 tRNAs'],['Medium quality','≥ 50%','< 10%','none'],['Low quality','< 50%','< 10%','none']];
  const t=wtable(n,['MIMAG (2017)','Complete','Contam.','Also needs'],rows,n?[[10,14],[112,8],[176,8],[240,16]]:[[24,20],[180,10],[280,10],[380,40]],{y0:Math.max(b.y,A.y+A.h+56)+(n?4:12),d0:1.4,R:n?354:620});
  const p=para(n?16:24,t.y+12,'Hundreds of thousands of MAGs classified with GTDB-Tk have redrawn prokaryotic taxonomy. Check completeness with CheckM2 and chimerism with GUNC: a MAG is a population consensus, not a clonal isolate.',n?50:92,'note start f13',17,1.6);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:s+b.s+t.s+p.s};
}
function scI8(n){
  const bx=n?[40,95,215,270]:[60,120,260,320], base=200, bw=44, k=.3, col=['#2F5276','#4F7A3F','#C99A2E'];
  const abs=[[40,30,30],[400,30,30]], rel=abs.map(a=>{const t=a.reduce((x,y)=>x+y);return a.map(v=>v/t*100);});
  let s='';
  const stack=(x,vals,sc,d)=>{let y=base, r='';vals.forEach((v,i)=>{const h=v*sc;r+=`<rect x="${x}" y="${FX(y-h)}" width="${bw}" height="${FX(h)}" fill="${col[i]}" stroke="${INK}" stroke-width=".6"/>`;y-=h;});return G('a-fade',d,r);};
  s+=stack(bx[0],abs[0],k,0)+stack(bx[1],abs[1],k,.2)+stack(bx[2],rel[0],1.4,.5)+stack(bx[3],rel[1],1.4,.7);
  s+=ln(bx[0]-6,base,bx[1]+bw+6,base,'#6A5B47',1.2)+ln(bx[2]-6,base,bx[3]+bw+6,base,'#6A5B47',1.2);
  s+=[0,1,2,3].map(i=>T(bx[i]+bw/2,base+15,i%2?'after':'before','note mid f11')).join('');
  s+=T((bx[0]+bx[1]+bw)/2,base+34,'absolute cells','lab mid f13')+T((bx[2]+bx[3]+bw)/2,base+34,'what sequencing sees (%)','lab mid f13');
  s+=G('a-fade',1,T(n?16:24,base+58,n?'Only blue grew, yet green and gold appear to fall':'Only the blue taxon grew, yet in proportions green and gold appear to fall fivefold.','note start f12'));
  if(!n)s+=G('a-fade',1.2,bullets(410,40,[['Closed simplex','Sequencing reports proportions. If one taxon blooms, every other share must shrink.'],['Fixes','Log-ratio models (CLR, ANCOM-BC2, ALDEx2), or measure total load by qPCR, flow cytometry or spike-ins.']],26,{gap:20}).s);
  const b=bullets(n?24:30,base+(n?92:96),(n?[['Closed simplex','Sequencing reports proportions: if one taxon blooms, every other share must shrink. Log-ratio models (CLR, ANCOM-BC2, ALDEx2) or measured total load fix this.']]:[]).concat([['DESeq2 for RNA-seq','Love, Huber and Anders (2014): read counts per gene are modelled as negative binomial, size factors correct for library depth, and log₂ fold changes are shrunk when counts are noisy. Use at least three biological replicates per condition.'],['Multiple testing','Testing 4,000 genes at p < 0.05 produces ≈200 false positives by chance; report Benjamini–Hochberg adjusted q-values (false discovery rate) instead.'],['Methods disagree','Nearing and colleagues (2022) ran 14 microbiome differential-abundance tools on 38 data sets and obtained strikingly different hit lists. Cross-check with at least two methods and report both.']]),n?44:88,{d0:1.4,gap:18});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scI9(n){
  const L=[[n?'$ zcat r.fq.gz | awk \'NR%4==2\' | wc -l':'$ zcat reads.fq.gz | awk \'NR%4==2\' | wc -l','# count reads'],['$ grep -c \'&gt;\' assembly.fasta','# count contigs'],['$ samtools view -c -q 30 sample.bam','# reads with MAPQ ≥ 30'],['$ snakemake --cores 8 --sdm conda','# rerun the whole pipeline']];
  const x0=n?10:24, w=n?340:592, lh=n?38:38;
  let t=`<rect x="${x0}" y="20" width="${w}" height="${L.length*lh+24}" rx="6" fill="#2B2620"/>`;
  L.forEach(([c,m],i)=>{const y=42+i*lh;t+=n?Tc(x0+10,y,c,'#EFE8D8',12,'mono start')+Tc(x0+10,y+16,m,'#A9C49A',12,'mono start'):Tc(x0+14,y,c,'#EFE8D8',12,'mono start')+Tc(x0+40,y+16,m,'#A9C49A',12,'mono start');});
  const top=20+L.length*lh+24;
  const items=[['Pipes and text formats','Unix tools each do one job and stream plain text along a pipe (|): grep filters, awk computes columns, sort and uniq tally. FASTQ, SAM, VCF, GFF3 and GFA stay human-inspectable for this reason.'],['Python and R','Python (Biopython, pandas, pysam) parses files and glues pipelines; R (Bioconductor, DESeq2, phyloseq, ggplot2) handles statistical modelling and publication figures.'],['Workflow managers','Snakemake (2012) and Nextflow (2017) declare rules with inputs and outputs, rerun only changed targets, and scale from laptops to clusters and cloud; nf-core provides peer-reviewed pipelines.'],['Reproducibility','Pin tool versions in conda environments or containers (Apptainer, Docker), track scripts in git, log parameters and random seeds, and deposit raw reads in SRA or ENA.']];
  const c=cards(n,items,{y:top+16,num:1});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:G('a-fade',0,t)+c.s};
}
const S=[
 {p:1,title:'Reads to answers',draw:scI1,text:"A sequencing run yields millions of short strings of bases and quality scores. Bioinformatics turns them into genomes, pangenomes, structures and statistical comparisons through a chain of steps whose assumptions matter as much as the tools."},
 {p:1,title:'A pipeline overview',chips:'pipe',draw:scI2,text:"Most analyses chain standard steps, each consuming one file format and writing another. Pick a step to see its inputs, outputs, modern tools and what to check before trusting the result."},
 {p:1,title:'Read quality',draw:scI3,text:"Reads arrive as FASTQ: a header, bases, a separator, and an ASCII Phred quality score for every base. Quality control flags phasing decay, two-colour poly-G tails and adapter read-through before errors propagate downstream."},
 {p:1,title:'Mapping and variants',draw:scI4,text:"With a reference genome, reads are aligned using FM-index or minimiser aligners. Coverage depth and MAPQ separate true clonal variants from single-read sequencing errors and multi-mapping repeats."},
 {p:2,title:'Assembly and pangenome graphs',draw:scI5,text:"Without a reference, short-read assemblers walk a de Bruijn graph that breaks at repeats longer than k, whereas long reads span repeats into circular chromosomes. Across many strains, Panaroo and ggCaller use synteny and population de Bruijn graphs to prevent fragmented, inflated accessory genomes."},
 {p:2,title:'Gene calling and profile HMMs',draw:scI6,text:"Annotation finds coding and RNA genes and infers function. Pairwise BLAST and DIAMOND rely on fixed substitution matrices, whereas profile hidden Markov models in HMMER and Pfam capture position-specific conservation to recover distant homologues."},
 {p:2,title:'Structure search and ML abstention',draw:scI6b,text:"When sequence identity falls into the twilight zone below 30%, 3D structure search with Foldseek’s 3Di alphabet still detects conserved folds. Machine-learning predictors such as DeepFRI and CLEAN lose accuracy sharply below 30% identity, so calibrated abstention is essential to avoid hallucinated annotations."},
 {p:3,title:'Metagenomes and MAGs',draw:scI7,text:"Whole-community sequencing mixes hundreds of lineages. Read profilers classify against databases, whereas assembly and binning reconstruct metagenome-assembled genomes (MAGs) whose completeness, contamination and chimerism must meet MIMAG standards."},
 {p:3,title:'Differential abundance',draw:scI8,text:"Comparing conditions tests thousands of genes or taxa with few replicates and noisy counts. DESeq2 models RNA-seq counts with shrinkage and FDR control, while microbiome data add a compositional trap where one taxon’s bloom makes others appear to fall."},
 {p:4,title:'Command line and reproducibility',draw:scI9,text:"Most bioinformatics runs on the Unix command line, chaining plain-text tools with pipes alongside Python and R scripts. Workflow managers, pinned containers and version control ensure another researcher can rerun the analysis identically."}];
const CHIPS={pipe:{list:PIPE.map(p=>p.k),get:()=>pipeSel,set:k=>pipeSel=k}};
