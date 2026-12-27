/*META
{"title":"Antigen Receptors and Genes","eyebrow":"Immunology · an animated primer","h1":"Chromatin loop extrusion, cryo-EM receptor complexes and repertoire biophysics","parts":["Receptor structures","Loop extrusion & V(D)J","Diversity & repertoires","Rules and history"],"foot":"Research-grade primer (Pass 2: primary literature, cryo-EM structures and chromatin-mechanics studies). Gene-segment counts are human functional averages and vary by haplotype.","description":"Antibody and TCR cryo-EM structures, catch-bond mechanosensing, cohesin-mediated loop extrusion and CTCF-guided RAG scanning, ProtoRAG origins, Artemis hairpins, real vs theoretical repertoire diversity, and allelic exclusion."}
META*/
const HC=CAT[0], LC=CAT[2];
function abY(cx,cy,k,o={}){
  const d=(x,y,f,t)=>`<rect x="${FX(x-9*k)}" y="${FX(y-11*k)}" width="${FX(18*k)}" height="${FX(22*k)}" rx="${FX(6*k)}" fill="${f}" stroke="${INK}" stroke-width="1.1"/>`+(t&&o.lab?T(FX(x),FX(y+4),t,'mono mid f10'):'');
  let s='';
  [-1,1].forEach(sg=>{
    const hx=cx+sg*36*k, lx=cx+sg*56*k;
    s+=ln(FX(hx),FX(cy-9*k),FX(cx+sg*10*k),FX(cy+3*k),INK,1.4);
    s+=d(cx+sg*10*k,cy+14*k,HC,'CH2')+d(cx+sg*10*k,cy+38*k,HC,'CH3');
    s+=d(hx,cy-20*k,HC,'CH1')+d(hx,cy-44*k,HC,'VH');
    s+=d(lx,cy-20*k,LC,'CL')+d(lx,cy-44*k,LC,'VL');
  });
  return s;
}
function scR1(n){return introPlate(n,{q:'How do developing lymphocytes scan megabases of DNA to assemble functional receptors, and how do those receptors transduce force?',
  belief:'V(D)J recombination is not random collision in solution: cohesin extrudes chromatin loops past tethered recombination-activating gene (RAG) complexes until convergent CTCF barriers stall scanning. Once expressed, intact cryo-electron microscopy (cryo-EM) B-cell receptor (BCR) and T-cell receptor (TCR) complexes decode antigen via kinetic proofreading and mechanosensing.',
  items:['Antibody & intact cryo-EM BCR/TCR complexes','Catch-bond mechanosensing & kinetic proofreading','Cohesin loop extrusion & RAG linear scanning','The 12/23 rule, ProtoRAG & Artemis hairpins','Real vs theoretical repertoire & germline VH bias','Allelic exclusion and primary milestones'],
  art:(cx,cy)=>abY(cx,cy+6,1.25),artH:150});}
function scR2(n){
  const cx=n?180:180, cy=n?110:120;
  let s=G('a-fade',0,abY(cx,cy,n?1.5:1.7,{lab:1}));
  const lx=n?20:330;
  if(!n){s+=G('a-fade',.4,T(cx,cy-100,'CDR1–3 loops form the paratope','note mid f12')+T(cx,cy+92,'Fc stem + N297 glycan: effector functions','note mid f12'));}
  const it=[['Paratope architecture','Six hypervariable complementarity-determining region (CDR) loops (3 on heavy-chain variable [VH], 3 on light-chain variable [VL]) form the binding surface. CDR1 and CDR2 are germline-encoded; CDR3 spans the V(D)J junction and carries the greatest diversity.'],
   ['Intact BCR cryo-EM (2022)','Cryo-EM of full IgM and IgG BCRs (Ma; Dong; Su, Science 2022) revealed 1:1 asymmetric docking of the Igα/Igβ heterodimer onto one face of the transmembrane heavy-chain dimer via polar transmembrane contacts.'],
   ['Fc stem & glycan','The CH2–CH3 crystallisable (Fc) stem carries a conserved N297 glycan that tunes FcγR and C1q binding; the hinge controls antigen-binding (Fab) reach and complement hexamerisation.']];
  const b=bullets(lx,n?260:40,it,n?44:40,{d0:.6,gap:20});
  const h=n?b.y:Math.max(b.y,cy+110);
  return {vb:n?slim(h-4):wide(h),s:s+b.s};
}
function scR3(n){
  const rows=[['Stoichiometry','membrane immunoglobulin (mIg) + 1 Igα/Igβ heterodimer (asymmetric; Science 2022)','αβ + CD3δε + CD3γε + ζζ octamer (Nature 2019)'],
   ['Signalling motifs','2 immunoreceptor tyrosine-based activation motifs (ITAMs; Igα/Igβ) → Syk kinase','10 ITAMs (CD3/ζ) → Lck & ZAP-70'],
   ['Biophysics','multivalent cross-linking + mechanical antigen pulling off follicular dendritic cells (FDCs)','kinetic proofreading + catch bonds (~10 pN force prolongs agonist lifetime)'],
   ['Ligand','intact proteins, glycans, lipids, small molecules','αβ: peptide–MHC (pMHC); γδ: butyrophilins (BTN3A1/2A1), CD1, EPCR, stress ligands'],
   ['Post-activation','class-switch recombination (CSR; pre-germinal centre [GC]) and somatic hypermutation (SHM; GC)','fixed sequence; affinity never matures']];
  const t=wtable(n,['','B-cell receptor','T-cell receptor'],rows,n?[[10,12],[110,16],[240,16]]:[[24,18],[195,31],[420,29]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'TCRs distinguish a single foreign peptide among 10⁴ self peptides via kinetic proofreading (requiring a minimum dwell time for sequential ITAM phosphorylation) and mechanical catch bonds, where ~10 pN pulling force stabilises agonist pMHC contacts whereas antagonists slip apart.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scR4(n){
  const rows=[['Variable (V)','38–46 (varies by copy-number haplotype)','34–38','29–33'],['Diversity (D)','23 (3 reading frames)','none','none'],['Joining (J)','6','5','4–5'],['Constant (C)','9 functional (μ,δ,γ3,γ1,α1,γ2,γ4,ε,α2)','1','4–5']];
  const t=wtable(n,['Segment','Heavy chain (IGH)','κ light','λ light'],rows,n?[[10,11],[110,13],[216,8],[284,8]]:[[24,16],[180,26],[405,10],[505,10]],{y0:30,R:n?354:620});
  const W=n?360:640, y=t.y+40, x0=n?20:40, x1=W-(n?20:40);
  let s=t.s+G('a-fade',.6,ln(x0,y,x1,y,INK,1.4));
  const seg=[['V',CAT[0],n?6:10],['D',CAT[1],n?3:4],['J',CAT[2],n?3:4],['C',CAT[3],n?2:3]];
  let x=x0+10;
  seg.forEach(([lab,f,k],j)=>{for(let i=0;i<k;i++){s+=G('a-pop',(.7+j*.15).toFixed(2),box(x,y-9,n?10:12,18,f,2));x+=n?13:15;}
    s+=G('a-fade',(.8+j*.15).toFixed(2),T(x-(n?13:15)*k/2-2,y+26,lab,'mono mid f12'));x+=n?12:22;});
  s+=G('a-fade',1.4,T(x1,y-16,'human IGH locus (~1.2 Mb), not to scale','note end f12'));
  const p=para(n?16:24,y+50,'Long-read sequencing revealed huge human immunoglobulin heavy-chain (IGH) structural polymorphism: individuals differ by dozens of deleted, duplicated or inverted V alleles, directly shaping who can make potent germline-encoded neutralising antibodies (e.g., IGHV1-69*01 for influenza stem).',n?50:92,'note start f13',17,1.6);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:s+bOrEmpty(p)};
}
function bOrEmpty(p){return p.s;}
function locRow(x0,y,items,sw,gs,gb,o={}){
  const C={V:CAT[0],D:CAT[1],J:CAT[2],C:CAT[3]}; let x=x0, bx='';
  items.forEach(it=>{if(it==='|'){x+=gb-gs;return;} if(it==='+'){x-=gs;return;}
    bx+=box(x,y-11,sw,22,C[it[0]],3)+T(x+sw/2,y+4,it,'mono mid f11'); x+=sw+gs;});
  const line=o.rna?`<path d="M${x0-6} ${y} H${FX(x-gs+6)}" stroke="${RNAC}" stroke-width="2.6"/>`
    :`<path d="M${x0-10} ${y} H${FX(x-gs+10)}" stroke="${DNA}" stroke-width="2.2"/>`;
  return {s:line+bx,x:x-gs};}
function scR5(n){
  const sw=n?24:30, gs=n?3:5, gb=n?14:24, x0=n?20:170, dy=n?72:62, y0=n?60:44;
  const rows=[['germline DNA',['V1','V2','V3','|','D1','D2','D3','|','J1','J2','J3','|','C']],
    ['step 1: D–J (loop scan)',['V1','V2','V3','|','D1','D2','+','J2','J3','|','C']],
    ['step 2: V–DJ (loop scan)',['V1','V2','+','D2','+','J2','J3','|','C']],
    ['spliced mRNA',['V2','+','D2','+','J2','+','C'],1]];
  const lost=['','D3–J1 excised','V3–D1 excised','J3 spliced out'];
  let s='';
  rows.forEach((r,i)=>{const y=y0+i*dy, d=(i*.6).toFixed(1), R=locRow(x0,y,r[1],sw,gs,gb,{rna:r[2]});
    const lab=n?T(x0-6,y-20,r[0],'lab start f13'):T(x0-24,y+5,r[0],'lab end f13');
    s+=G('a-fade',d,lab+R.s+(lost[i]?T(R.x+(n?14:20),y+5,lost[i],'note start f12'):''));
    if(i<3)s+=G('a-fade',d,arw(x0+(n?150:180),y+16,x0+(n?150:180),y+dy-(n?36:18),{w:1.2}));});
  const yb=y0+3*dy+(n?40:44);
  const it=[['Cohesin loop extrusion (Alt lab, 2019–20)','RAG1/2 binds a J segment in the recombination centre; cohesin reels upstream chromatin linearly past RAG until convergent CTCF-binding elements (CBEs) stall extrusion, presenting deletional-orientation D and V segments.'],
   ['Hairpins and Artemis','RAG nicks one strand and catalyses transesterification to form sealed coding hairpins. DNA-PKcs + Artemis nick the hairpins off-centre (generating P nucleotides) before Ku70/80–XRCC4–Ligase IV non-homologous end joining (NHEJ) joins them.'],
   ['WAPL downregulation','Pro-B cells downregulate the cohesin-unloader WAPL so cohesin extrudes across the entire megabase VH locus, giving distal VH segments access to the DJ junction.']];
  const b=bullets(n?24:30,yb,it,n?44:88,{d0:2,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scR6(n){
  const W=n?360:640, y=n?70:80, x0=n?20:40;
  let s='';
  const sw=n?30:42, rs=n?{12:22,23:38}:{12:30,23:52};
  let x=x0+(n?4:20);
  const seg=(lab,f)=>{const r=box(x,y-12,sw,24,f,3)+T(x+sw/2,y+5,lab,'mono mid f12');x+=sw;return r;};
  const rss=sp=>{const w=rs[sp];const r=`<rect x="${x}" y="${y-6}" width="${w}" height="12" fill="${sp===12?CAT[4]:CAT[5]}" stroke="${INK}" stroke-width="1"/>`+T(x+w/2,y-14,String(sp),'mono mid f11');x+=w;return r;};
  const gap=d=>{x+=d;return '';};
  s+=G('a-fade',0,ln(x0,y,W-(n?20:40),y,INK,1.2));
  s+=G('a-pop',.2,seg('V',CAT[0])+rss(23)+gap(n?16:40));
  s+=G('a-pop',.4,rss(12)+seg('D',CAT[1])+rss(12)+gap(n?16:40));
  s+=G('a-pop',.6,rss(23)+seg('J',CAT[2]));
  s+=G('a-fade',.8,`<rect x="${x0+(n?4:20)}" y="${y+24}" width="22" height="10" fill="${CAT[4]}" stroke="${INK}"/>`+T(x0+(n?32:48),y+33,'12-bp (~1 helix turn)',"note start f12")
    +`<rect x="${x0+(n?165:210)}" y="${y+24}" width="38" height="10" fill="${CAT[5]}" stroke="${INK}"/>`+T(x0+(n?208:254),y+33,'23-bp (~2 turns)',"note start f12"));
  s+=G('a-fade',.9,T(x0+(n?4:20),y+54,n?'RSS: heptamer (CACAGTG) – spacer – nonamer':'recombination signal sequences (RSS): heptamer (CACAGTG) – spacer – nonamer','note start f12'));
  const it=[['12/23 rule + beyond-12/23','RAG synapsis requires one 12-bp and one 23-bp recombination signal sequence (RSS), preventing direct V–J joining on IGH. On TCRβ, Vβ–Jβ is further blocked by RSS sequence affinity (“beyond-12/23” restriction).'],
   ['ProtoRAG transposon origin','RAG1/2 evolved from a domesticated cut-and-paste DNA transposon ~500 million years ago; a living ancestor (ProtoRAG) survives in amphioxus (Huang et al., 2016).'],
   ['Off-target hazard','Cryptic RSS sites outside Ig/TCR loci cause RAG-mediated translocations and deletions in acute lymphoblastic leukaemia (ALL).']];
  const b=bullets(n?24:30,y+80,it,n?44:88,{d0:.8,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
const DIV=[
 {h:'Combinatorial & germline bias',rows:[['Raw arithmetic','~40 V × 23 D × 6 J ≈ 5,500 heavy × ~320 light ≈ 1.8 million pairs'],['Reality (not uniform)','V-gene usage is strongly biased by RSS strength, CTCF loops and haplotype copy number'],['Germline-encoded recognition','certain V genes carry built-in motifs for conserved pathogen structures (e.g., IGHV1-69 for flu haemagglutinin [HA] stem; IGHV3-53/3-66 for SARS-CoV-2 receptor-binding domain [RBD]; canonical anti-glycan V genes)']]},
 {h:'Junctional diversity (CDR3)',rows:[['Trimming & P-nucleotides','exonuclease nibbling + asymmetric Artemis hairpin opening create short palindromic P-nucleotides'],['N-nucleotides (TdT)','template-independent addition by terminal deoxynucleotidyl transferase; expressed in pro-B (heavy chain) and downregulated in pre-B (light chain), but active for both TCRα and TCRβ'],['Impact','CDR3 sits at the centre of the binding site and contributes >99.9% of theoretical sequence diversity']]},
 {h:'Real vs theoretical repertoire',rows:[['Theoretical space','often quoted at >10¹⁵ possible BCRs or TCRs'],['Actual human repertoire','a human body holds ~10¹¹–10¹² lymphocytes total, with ~10⁸–10¹⁰ unique naive clonotypes at any time'],['Public clonotypes','near-zero-N-addition rearrangements (often fetal or convergent) recur in many unrelated individuals and dominate early responses to common pathogens']]}];
function scR7(n){const c=DIV[divSel];return explorer(n,{h:c.h,sub:'receptor repertoire diversity',rows:c.rows,note:'Deep AIRR-seq (adaptive immune receptor repertoire sequencing) shows that real repertoires are vastly smaller and more structured than textbook combinatorics suggest.'},{y:32});}
function scR8(n){
  const N=n?{h:{x:180,y:40,w:230,t:'IGH: asynchronous V–DJ|on one allele at a time',f:CAT[0]},p:{x:180,y:130,w:230,t:'pre-BCR (μ + VpreB/λ5)|signals via Syk/BLNK',f:CAT[3]},s:{x:180,y:220,w:230,t:'RAG down; other IGH|allele heterochromatinised',f:CAT[1]},l:{x:180,y:310,w:230,t:'IGK then IGL (with|receptor editing if self)',f:CAT[2]}}
    :{h:{x:170,y:60,w:250,t:'IGH: asynchronous V–DJ|on one allele at a time',f:CAT[0]},p:{x:470,y:60,w:250,t:'pre-BCR (μ + VpreB/λ5)|signals via Syk/BLNK',f:CAT[3]},s:{x:470,y:170,w:250,t:'RAG down; other IGH|allele heterochromatinised',f:CAT[1]},l:{x:170,y:170,w:250,t:'IGK then IGL (with|receptor editing if self)',f:CAT[2]}};
  const E=[['h','p','',{}],['p','s','',{}],['s','l','',{}]];
  let s=G('a-fade',0,flow(N,E));
  const p=para(n?16:24,n?370:236,'How is only one allele rearranged at a time? Asynchronous replication and stochastic nuclear lamina tethering restrict V–DJ recombination to one allele first; pre-BCR signalling then degrades RAG2 (via CDK2 phosphorylation at G1/S) and compacts the second allele. By contrast, TCRα rearranges biallelically and sequentially until positive selection succeeds, so ~10–30% of mature T cells express two TCRα chains.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:s+p.s};
}
function scR9(n){
  const rows=[['1965','Dreyer and Bennett','propose separate V and C genes for one antibody chain'],
   ['1976','Hozumi and Tonegawa','V and C segments rearrange somatically in B-cell DNA (Nobel 1987)'],
   ['1989–90','Schatz, Oettinger and Baltimore','clone RAG1 and RAG2'],
   ['2016','Huang et al.','discover ProtoRAG, the living transposon ancestor in amphioxus'],
   ['2019','Dong et al.','cryo-EM structure of the intact human TCR–CD3 octamer'],
   ['2019–20','Zhang, Jain, Alt et al.','cohesin loop extrusion drives linear RAG scanning across IGH'],
   ['2022','Ma; Dong; Su et al.','cryo-EM structures of intact human IgM and IgG BCR complexes']];
  const t=wtable(n,['Year','Who','Finding'],rows,n?[[10,7],[66,14],[176,22]]:[[24,8],[100,24],[310,38]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
const S=[
 {p:1,title:'One cell, one specificity',draw:scR1,text:"Receptor assembly is a feat of 3D genome architecture as well as enzymatic cutting. Cohesin loop extrusion reels megabases of DNA past RAG, and the resulting BCR and TCR complexes decode antigen through kinetic proofreading and force."},
 {p:1,title:'The antibody and intact BCR',draw:scR2,text:"Six CDR loops form each binding site. Cryo-EM structures of intact IgM and IgG BCRs (2022) revealed that the signalling Igα/Igβ heterodimer docks asymmetrically onto one side of the heavy-chain transmembrane dimer."},
 {p:1,title:'BCR and TCR biophysics',draw:scR3,text:"The intact TCR–CD3 octamer (2019) houses ten ITAMs. TCRs discriminate rare foreign peptides from abundant self peptides through kinetic proofreading and mechanical catch bonds that strengthen under ~10 pN pulling force."},
 {p:2,title:'Gene segments and haplotypes',draw:scR4,text:"Long-read sequencing has shown that human IGH loci are highly polymorphic in copy number and allele content, directly influencing individual capacity to generate potent germline-encoded neutralising antibodies."},
 {p:2,title:'Cohesin loop extrusion & RAG',draw:scR5,text:"RAG does not wait for distant V segments to diffuse by chance. In pro-B cells, WAPL downregulation lets cohesin extrude chromatin loops linearly past RAG until convergent CTCF sites stall scanning; Artemis then opens RAG-sealed hairpins."},
 {p:2,title:'12/23 rule and ProtoRAG',draw:scR6,text:"The 12/23 spacer rule enforces segment order (backed by beyond-12/23 rules on TCRβ). RAG1/2 evolved from a domesticated DNA transposon whose living relative, ProtoRAG, still jumps in amphioxus."},
 {p:3,title:'Real vs theoretical diversity',chips:'div',draw:scR7,text:"Deep repertoire sequencing shows that actual human naive repertoires hold ~10⁸–10¹⁰ clonotypes — vastly smaller than textbook combinatorics, shaped by germline V-gene bias and shared public clonotypes."},
 {p:4,title:'Allelic exclusion mechanics',draw:scR8,text:"Asynchronous chromatin accessibility lets one heavy-chain allele rearrange first; pre-BCR signalling then degrades RAG2 and silences the second allele. TCRα breaks this rule, rearranging on both alleles until positive selection succeeds."},
 {p:4,title:'Primary milestones',draw:scR9,text:"From Tonegawa’s 1976 restriction-fragment proof to ProtoRAG (2016), cohesin-driven RAG scanning (2019–20) and intact TCR/BCR cryo-EM (2019–22), antigen-receptor biology has reached atomic and 3D-chromatin resolution."}];
let divSel=0;
const CHIPS={div:{list:['Combinatorial & bias','Junctional (CDR3)','Real vs theoretical'],get:()=>divSel,set:k=>divSel=k}};
