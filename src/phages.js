/*META
{"title":"Bacteriophages","eyebrow":"Genetics and genome biology · an animated primer","h1":"Viruses of bacteria, from genetic switches to phage nuclei","parts":["Phage lives","Phages at work"],"foot":"Research-grade primer (Pass 2: primary literature and current models). Burst sizes and abundances are order-of-magnitude figures; bacterial anti-phage immunity has its own primer.","description":"Phage life cycles, contractile T4 versus transcription-pulled T7 genome entry, the one-step growth curve, the λ CI–Cro–CII switch and RecA* SOS induction, arbitrium and quorum eavesdropping, lysogenic conversion and prophage morons, jumbo phage Chimallin nuclei, Hershey and Chase’s blender test, molecular tools, coevolution and phage therapy."}
META*/
const ITAL=s=>s.replace(/(Escherichia\u00a0coli|E\.\u00a0coli|Vibrio\u00a0cholerae|V\.\u00a0cholerae|Corynebacterium\u00a0diphtheriae|C\.\u00a0diphtheriae|Pseudomonas\u00a0aeruginosa|P\.\u00a0aeruginosa|Acinetobacter\u00a0baumannii|Mycobacterium\u00a0abscessus|Bacillus|Pseudomonas|Vibrio|\bcI\b|\bcII\b|\bcIII\b|\baimP\b|\baimR\b|\baimX\b|\bpsbA\b|\bctxAB\b|\bstx1\b|\bstx2\b|\battB\b|\battP\b|\battL\b|\battR\b|\bloxP\b|\blacUV5\b)/g,'<tspan font-style="italic">$1</tspan>');
const it=f=>n=>{const o=f(n);return {vb:o.vb,s:ITAL(o.s)};};
const TOOL=[
 {k:'T2: DNA is the gene',rows:[['When','1952 (building on Avery, MacLeod and McCarty, 1944)'],['Who','Alfred Hershey and Martha Chase'],['What','T2 labelled with ³²P in DNA or ³⁵S in capsid protein; after adsorption and Waring-blender shearing, most ³²P entered Escherichia coli whereas ≈80% of ³⁵S stayed in the supernatant'],['Showed','DNA, not protein, enters the host to direct progeny synthesis; a minority of ³⁵S still sedimented with the cells, so the result persuaded because it agreed with Avery’s transformation chemistry']]},
 {k:'T4 rII: inside the gene',rows:[['When','1955–1961'],['Who','Seymour Benzer; Francis Crick, Sydney Brenner, Leslie Barnett and Richard Watts-Tobin'],['What','T4 rII mutants fail to grow on E. coli λ lysogens (blocked by RexAB), allowing recombination frequencies below one in a million to be selected and deletion-mapped'],['Showed','Benzer resolved the gene (cistron) to single base pairs; proflavin frameshift combinations (+1/+1/+1 and −1/−1/−1) proved the genetic code is non-overlapping and read in triplets']]},
 {k:'λ: switches and recombineering',rows:[['Switch','the CI–Cro–CII circuit became the founding model of bistable gene regulation, cooperative operator binding and DNA looping'],['Cloning','λ replacement vectors, cosmids and Gateway cloning (BP/LR clonases derived from λ Int, Xis and host IHF acting at attB/attP)'],['λ Red swap','λ Red (Exo, Beta, Gam; Datsenko and Wanner, 2000) swaps E. coli genes for PCR cassettes carrying short (≈36–50 nt) homology arms; excising the marker with FLP leaves an FRT scar']]},
 {k:'P1: transduction and Cre',rows:[['Transduction','generalised transducer that occasionally initiates headful packaging on host DNA, moving ≈100 kb chromosomal fragments between E. coli strains'],['Cre–loxP','P1’s tyrosine site-specific recombinase resolves dimeric plasmid prophages at 34 bp loxP sites; now the standard conditional knockout and lineage-tracing switch in eukaryotes'],['Prophage','persists as a single-copy circular plasmid stabilised by ParAB partitioning and the Phd–Doc toxin–antitoxin module']]},
 {k:'T7: an expression engine',rows:[['Enzyme','T7 RNA polymerase is a single ≈100 kDa subunit that transcribes strictly from 17 bp T7 promoters roughly five times faster than E. coli RNAP'],['pET system','Studier and Moffatt (1986): a chromosomal λDE3 prophage expresses T7 RNAP under lacUV5 control, driving cloned genes to >30% of total cell protein'],['RNA synthesis','the workhorse for in vitro transcription (IVT) of synthetic RNAs, CRISPR guide RNAs and mRNA vaccines']]},
 {k:'M13: display and PACE',rows:[['Lifestyle','filamentous ssDNA phage (Inoviridae) that extrudes progeny continuously through the envelope without lysing its E. coli host'],['Display','supplied ssDNA templates for Sanger sequencing and Kunkel mutagenesis; phage display (George Smith, 1985) linked genotype to phenotype on coat proteins pIII/pVIII'],['Modern reach','antibody display (Greg Winter; adalimumab; 2018 Nobel Prize in Chemistry) and PACE (Esvelt, Carlson and Liu, 2011), coupling target enzyme activity to M13 gIII expression']]}];
let toolSel=0;
function phage(cx,cy,k=1){return `<polygon points="${cx-12*k},${cy-34*k} ${cx+12*k},${cy-34*k} ${cx+20*k},${cy-20*k} ${cx+12*k},${cy-6*k} ${cx-12*k},${cy-6*k} ${cx-20*k},${cy-20*k}" fill="#C9A9D6" stroke="${INK}" stroke-width="1.2"/><rect x="${cx-3*k}" y="${cy-6*k}" width="${6*k}" height="${22*k}" fill="#B9A0C8" stroke="${INK}" stroke-width=".8"/>`+[-1,1].map(d=>`<path d="M${cx} ${cy+16*k} l ${d*14*k} ${10*k}" stroke="${INK}" stroke-width="1.2"/>`).join('');}
function scP1(n){return introPlate(n,{q:'What are bacteriophages, and how do\u00a0they\u00a0shape bacterial life and molecular biology?',
  belief:'Phages are the most abundant biological entities on Earth (≈10³¹ particles). They lyse a large fraction of marine bacteria daily, drive horizontal gene transfer and supplied the founding tools of molecular genetics. Some read host or phage density before choosing lysis or lysogeny, and some build nucleus-like compartments.',
  items:['Lytic, lysogenic and chronic cycles','Contractile T4 and T7 genome entry','The one-step growth curve','The λ switch, SOS and quorum sensing','Prophage morons and jumbo phage nuclei','Hershey–Chase and molecular tools','Coevolution and phage therapy'],
  art:(cx,cy)=>phage(cx-40,cy-10,1.3)+phage(cx+40,cy+20,1)+T(cx,cy+76,'tailed phages (Caudoviricetes)','note mid f11'),artH:170});}
function scP2(n){
  const N=n?{ad:{x:180,y:40,w:210,t:'adsorption (tail fibres)'},inj:{x:180,y:110,w:210,t:'genome ejection'},ch:{x:180,y:180,w:200,t:'fate decision',f:'#E0C88A'},ly:{x:88,y:272,w:156,t:'lytic: replicate,|assemble, lyse',f:'#E7A99B'},lg:{x:268,y:272,w:168,t:'lysogenic: integrate|at attB',f:'#A9C4DC'},bu:{x:90,y:374,w:156,t:'≈50–200 progeny|per burst'},ind:{x:270,y:374,w:156,t:'SOS (RecA*):|CI cleaved'}}
   :{ad:{x:76,y:60,w:124,t:'adsorption'},inj:{x:246,y:60,w:144,t:'genome ejection'},ch:{x:420,y:60,w:120,t:'fate decision',f:'#E0C88A'},ly:{x:294,y:180,w:176,t:'lytic: replicate,|assemble, lyse',f:'#E7A99B'},lg:{x:522,y:180,w:190,t:'lysogenic: integrate|as prophage (attB)',f:'#A9C4DC'},bu:{x:294,y:292,w:176,t:'≈50–200 progeny|per burst'},ind:{x:522,y:292,w:190,t:'SOS induction|(RecA* → CI cut)'}};
  const E=n?[['ad','inj',''],['inj','ch',''],['ch','ly',''],['ch','lg',''],['ly','bu',''],['lg','ind',''],['ind','ly','',{dash:'4 3'}]]
    :[['ad','inj','receptor'],['inj','ch',''],['ch','ly',''],['ch','lg',''],['ly','bu',''],['lg','ind',''],['ind','ly','Int + Xis: excise',{dash:'4 3',side:1}]];
  let s=G('a-fade',0,flow(N,E));
  const by=n?434:352;
  const b=bullets(n?24:30,by,[['Virulent, temperate and chronic','Virulent phages (T4, T7) are strictly lytic. Temperate phages also persist as prophages, integrated (λ, P22, Mu) or as plasmids (P1, N15), and confer lysogenic conversion (cholera toxin CTXφ, Shiga toxins, superinfection exclusion). Chronic filamentous phages (M13) extrude progeny continuously without lysing the host.'],['Adsorption and genome ejection','Tail fibres bind specific surface receptors (LamB for λ, OmpC/LPS for T4, FhuA for T5). The contractile T4 tail drives its tube through the outer membrane. Short-tailed T7 ejects core proteins that extend the tail into a channel across the envelope. The long, flexible λ tail needs ManYZ in the inner membrane for efficient DNA entry.'],['Three-step Gram-negative lysis','Holins accumulate in the inner membrane until a sharp timing threshold opens micron-scale holes (or pinholins depolarise the membrane to activate SAR-endolysins); endolysins digest peptidoglycan; and spanins fuse inner and outer membranes to burst the cell.']],n?44:88,{d0:1,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scPInj(n){
  const panel=(x0,w,y0,t4)=>{
    const cx=x0+w/2, yOM=y0+66, yPG=y0+96, yIM=y0+112;
    let g=T(cx,y0+14,t4?'T4: contractile sheath':'T7: transcription-pulled','lab mid f13')
      +membraneBand(x0,x0+w,yOM,14)+membraneBand(x0,x0+w,yIM,14)
      +`<path d="M${x0+4} ${yPG} H${x0+w-4}" stroke="#7E8F5A" stroke-width="2" stroke-dasharray="8 4"/>`
      +T(x0+4,yOM-6,'outside','note start f11')+T(x0+4,yPG-4,'PG','note start f10')+T(x0+4,yIM+28,'cytoplasm','note start f11');
    if(t4){
      g+=`<polygon points="${cx-12},${y0+22} ${cx+12},${y0+22} ${cx+17},${y0+33} ${cx+12},${y0+44} ${cx-12},${y0+44} ${cx-17},${y0+33}" fill="${PAL.lilac}" stroke="${INK}" stroke-width="1.1"/>`
        +box(cx-12,y0+44,24,18,PAL.gold,2)+box(cx-3.5,y0+44,7,70,PAL.sand,1)
        +`<path d="M${cx-12} ${y0+62} L${cx-26} ${yOM} M${cx+12} ${y0+62} L${cx+26} ${yOM}" stroke="${INK}" stroke-width="1.2"/>`
        +T(cx+18,y0+56,'contracted','note start f10 halo')
        +arw(cx,yIM+16,cx,yIM+40,{blue:1,w:1.6})+dsDNA(cx-44,cx+44,yIM+48,NEW,6)
        +T(cx,yIM+70,'gp5 tip pierces PG; fast ejection','note mid f11');
    }else{
      g+=`<polygon points="${cx-12},${y0+24} ${cx+12},${y0+24} ${cx+17},${y0+35} ${cx+12},${y0+46} ${cx-12},${y0+46} ${cx-17},${y0+35}" fill="${PAL.lilac}" stroke="${INK}" stroke-width="1.1"/>`
        +box(cx-6,y0+46,12,82,PAL.teal,2)
        +`<path d="M${cx-7} ${y0+48} L${cx-22} ${yOM} M${cx+7} ${y0+48} L${cx+22} ${yOM}" stroke="${INK}" stroke-width="1.2"/>`
        +T(cx+12,yPG-2,'gp14–16 core','mono start f10 halo')
        +arw(cx-24,yIM+16,cx-24,yIM+38,{blue:1,w:1.5})+dsDNA(cx-58,cx+20,yIM+44,NEW,6)
        +blob(cx+38,yIM+47,28,12,POLC)+Tc(cx+38,yIM+51,'RNAP',INK,10,'mono mid','600')
        +Tc(cx,yIM+72,'gp2 ⊣ host RNAP   Ocr ⊣ RM',RED,11,'note mid');
    }
    return g;
  };
  let s=n?G('a-fade',0,panel(16,328,12,true))+G('a-fade',.5,panel(16,328,216,false))
    :G('a-fade',0,panel(20,284,14,true))+G('a-fade',.5,panel(336,284,14,false));
  const by=n?428:228;
  const b=bullets(n?24:30,by,[
    ['Mechanical puncture in T4','Binding of long and short tail fibres triggers baseplate expansion and outer sheath contraction to less than half its length, driving the rigid gp19 tail tube and its gp5 lysozyme needle across the outer membrane and peptidoglycan to dock at the inner membrane.'],
    ['Ejected channel and transcription pull in T7','Short-tailed T7 cannot reach the cytoplasm mechanically. It ejects internal core proteins (gp14, gp15 and gp16) to assemble a trans-envelope channel; only ≈850 bp enter initially, after which host RNAP and then phage T7 RNAP reel the 40 kb genome in by transcription.'],
    ['Immediate host takeover','Early proteins disarm the cell within minutes: T7 Ocr mimics 24 bp of B-form DNA to trap restriction and BREX enzymes, gp0.7 kinase and gp2 shut off host RNAP, and T4 degrades host cytosine DNA while protecting its own glucosylated hydroxymethylcytosine genome.']],n?44:88,{d0:.9,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scPLam(n){
  let s='';
  if(!n){
    s+=G('a-fade',0,T(24,22,'Lysogenic loop: cooperative CI octamer','lab start f13')
      +dsDNA(44,540,72,DNA,6)+dsDNA(150,540,138,DNA,6)
      +`<path d="M540 75 C602 75, 602 141, 540 141" stroke="${DNA}" stroke-width="2.4" fill="none"/>`
      +T(594,111,'2.3 kb','note start f11')
      +box(164,61,58,28,PAL.sand,4)+Tc(193,79,'OR3',INK,11,'mono mid','600')
      +box(248,61,58,28,PAL.blue,4)+Tc(277,79,'OR2',INK,11,'mono mid','600')
      +box(332,61,58,28,PAL.blue,4)+Tc(361,79,'OR1',INK,11,'mono mid','600')
      +box(164,127,58,28,PAL.sand,4)+Tc(193,145,'OL3',INK,11,'mono mid','600')
      +box(248,127,58,28,PAL.blue,4)+Tc(277,145,'OL2',INK,11,'mono mid','600')
      +box(332,127,58,28,PAL.blue,4)+Tc(361,145,'OL1',INK,11,'mono mid','600')
      +blob(277,105,22,12,PAL.lilac)+Tc(277,109,'CI₂',INK,10,'mono mid','600')
      +blob(361,105,22,12,PAL.lilac)+Tc(361,109,'CI₂',INK,10,'mono mid','600')
      +arw(146,56,72,56,{blue:1,w:1.5})+T(108,48,'PRM (cI on)','note mid f11')
      +Tc(456,64,'CI ⊣ PR (cro)',RED,11,'note mid')+Tc(456,152,'CI ⊣ PL (N)',RED,11,'note mid'));
    const N1={c3:{x:96,y:204,w:136,t:'CIII (high MOI)',f:PAL.gold},fh:{x:268,y:204,w:122,t:'host FtsH',f:PAL.sand},c2:{x:444,y:204,w:142,t:'CII → PRE, PI',f:PAL.green}};
    const N2={ss:{x:102,y:260,w:148,t:'DNA damage ssDNA',f:PAL.sand},ra:{x:296,y:260,w:138,t:'RecA* filament',f:PAL.gold},cl:{x:500,y:260,w:176,t:'CI self-cleavage',f:PAL.rose}};
    s+=G('a-fade',.4,Object.values(N1).map(x=>nodeBox(x).s).join('')+inh(168,204,202,204,{w:1.6})+inh(333,204,368,204,{w:1.6})+T(524,208,'cI + Int','note start f12'));
    s+=G('a-fade',.7,Object.values(N2).map(x=>nodeBox(x).s).join('')+arw(180,260,222,260,{w:1.5})+arw(369,260,407,260,{red:1,w:1.6})
      +Tc(320,296,'octamer falls apart → Cro takes OR3 → Int + Xis excise prophage',RED,11,'note mid'));
  }else{
    s+=G('a-fade',0,T(16,22,'Lysogenic CI octamer loop','lab start f13')
      +dsDNA(20,310,66,DNA,6)+dsDNA(84,310,126,DNA,6)
      +`<path d="M310 69 C346 69, 346 129, 310 129" stroke="${DNA}" stroke-width="2.2" fill="none"/>`
      +box(94,56,54,26,PAL.sand,4)+Tc(121,73,'OR3',INK,10,'mono mid','600')
      +box(160,56,54,26,PAL.blue,4)+Tc(187,73,'OR2',INK,10,'mono mid','600')
      +box(226,56,54,26,PAL.blue,4)+Tc(253,73,'OR1',INK,10,'mono mid','600')
      +box(160,116,54,26,PAL.blue,4)+Tc(187,133,'OL2',INK,10,'mono mid','600')
      +box(226,116,54,26,PAL.blue,4)+Tc(253,133,'OL1',INK,10,'mono mid','600')
      +blob(187,99,18,10,PAL.lilac)+blob(253,99,18,10,PAL.lilac)
      +T(52,50,'PRM on','note mid f11')+Tc(180,160,'CI octamer ⊣ PR and PL',RED,11,'note mid'));
    const N1={c3:{x:64,y:198,w:92,t:'CIII',f:PAL.gold},fh:{x:180,y:198,w:90,t:'FtsH',f:PAL.sand},c2:{x:298,y:198,w:96,t:'CII → cI',f:PAL.green}};
    const N2={ra:{x:94,y:252,w:144,t:'ssDNA → RecA*',f:PAL.gold},cl:{x:268,y:252,w:144,t:'CI cleaved',f:PAL.rose}};
    s+=G('a-fade',.4,Object.values(N1).map(x=>nodeBox(x).s).join('')+inh(114,198,130,198,{w:1.5})+inh(229,198,245,198,{w:1.5}));
    s+=G('a-fade',.7,Object.values(N2).map(x=>nodeBox(x).s).join('')+arw(170,252,191,252,{red:1,w:1.6})
      +Tc(180,288,'SOS opens loop → Cro, Int + Xis',RED,11,'note mid'));
  }
  const by=n?316:324;
  const b=bullets(n?24:30,by,[
    ['Cooperative CI loop versus Cro','CI dimers bind OR1 and OR2 cooperatively, recruiting RNAP to PRM while blocking PR, and octamerise with OL1/OL2 across 2.3 kb (occupied OR3 then prevents CI overexpression). Cro binds with opposite affinity (OR3 first), shutting off PRM to lock in lytic growth.'],
    ['CII and FtsH gauge host state','Establishment of lysogeny relies on CII to activate PRE (initial CI burst), PI (integrase) and PaQ (antisense anti-Q). Host protease FtsH degrades CII rapidly in fast-growing cells, whereas phage CIII acts as a competitive FtsH decoy at high multiplicity of infection.'],
    ['SOS induction via RecA*','Stalled replication forks expose ssDNA that activates RecA*. Just as RecA* triggers host LexA self-cleavage, it stimulates CI monomer autocleavage between Ala111 and Gly112, collapsing the operator loop so the prophage excises before the damaged host dies.']],n?42:86,{d0:.9,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scPMoron(n){
  const W=n?360:640, x1=n?16:36, x2=W-x1, y=84;
  let s=G('a-fade',0,T(x1,22,n?'Prophage with an autonomous moron':'Integrated prophage with an autonomous moron cassette','lab start f13')
    +dsDNA(x1,x2,y,DNA,8)
    +box(n?30:72,y-10,n?46:54,28,PAL.sand,4)+Tc(n?53:99,y+8,'attL',INK,11,'mono mid','600')
    +box(n?84:140,y-10,n?108:184,28,PAL.grey,4)+Tc(n?138:232,y+8,n?'structural':'lytic genes (silent)',INK,11,'mono mid','600')
    +Tc(n?138:232,y+34,'CI ⊣ PR, PL',RED,11,'note mid')
    +box(n?200:340,y-10,n?86:144,28,PAL.lilac,4)+Tc(n?243:412,y+8,n?'moron':'moron (toxin)',INK,11,'mono mid','600')
    +bend(n?208:352,y-10,16,14)+wave(n?228:374,n?284:476,y-26,RNAC,2.4,2.5,9)
    +T(n?248:420,y-36,'own promoter','note mid f11')
    +box(n?294:498,y-10,n?46:54,28,PAL.sand,4)+Tc(n?317:525,y+8,'attR',INK,11,'mono mid','600'));
  const rows=[
    ['CTXφ','Vibrio\u00a0cholerae','ctxAB cholera toxin (ADP-ribosylates Gsα → cAMP secretory diarrhoea); filamentous ssDNA phage docks on TCP pilus and integrates at dif via host XerCD'],
    ['Corynephage β','C.\u00a0diphtheriae','tox diphtheria toxin (ADP-ribosylates EF-2); autonomous moron repressed by iron-bound host DtxR and expressed during iron starvation'],
    ['Lambdoid Stx','EHEC O157:H7','stx1 and stx2 Shiga toxins (cleave eukaryotic 28S rRNA) sit inside the phage late Q operon; silent until SOS induction triggers replication and lysis']];
  const t=wtable(n,['Prophage','Host','Toxin locus and control'],rows,n?[[12,11],[100,11],[198,23]]:[[24,14],[144,18],[280,52]],{y0:144,d0:.5,R:n?352:618});
  const b=bullets(n?24:30,t.y+16,[
    ['Morons and lysogenic conversion','Hendrix and colleagues coined “moron” for extra genes spliced into phage genomes flanked by their own promoter and factor-independent terminator. Expressing superinfection-exclusion proteins (Sie, RexAB), O-antigen-modifying enzymes or exotoxins turns harmless commensals into epidemic pathogens while rewarding lysogen survival.'],
    ['Antibiotic trigger in Stx phages','Unlike CTXφ or corynephage β morons, Shiga toxin genes lie downstream of the late lytic antiterminator Q. Giving SOS-inducing fluoroquinolones (ciprofloxacin) or trimethoprim activates RecA*, cleaves CI, amplifies stx copy number and lyses cells en masse, elevating haemolytic uraemic syndrome risk.']],n?42:86,{d0:1,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+t.s+b.s};
}
function scPHC(n){
  const col=(x0,w,y0,s35)=>{
    const cx=x0+w/2, headCol=s35?PAL.gold:PAL.lilac, dnaCol=s35?DNA:NEW;
    let g=T(cx,y0+14,s35?'³⁵S-labelled capsid protein':'³²P-labelled phage DNA','lab mid f13');
    g+=rodCell2(cx-24,y0+68,n?146:136,24,{fill:'#E4E8D4'})
      +dsDNA(cx-62,cx+12,y0+65,dnaCol,6)
      +`<polygon points="${cx+48},${y0+30} ${cx+64},${y0+30} ${cx+70},${y0+40} ${cx+64},${y0+50} ${cx+48},${y0+50} ${cx+42},${y0+40}" fill="${headCol}" stroke="${INK}" stroke-width="1.2"/>`
      +`<rect x="${cx+54}" y="${y0+50}" width="4" height="14" fill="${headCol}" stroke="${INK}" stroke-width=".8"/>`
      +T(cx+56,y0+78,'ghost off','note mid f10')
      +T(cx-24,y0+106,s35?'unlabelled DNA inside':'³²P-DNA inside cell','note mid f11');
    const tx=cx-54, ty=y0+196;
    g+=arw(cx-24,y0+114,tx,y0+128,{w:1.3})
      +tube(tx,ty,{w:24,h:64,fill:s35?PAL.gold:GLASSF,full:.65})
      +`<ellipse cx="${tx}" cy="${ty-7}" rx="9" ry="5" fill="${s35?PAL.sand:NEWL}" stroke="${INK}" stroke-width=".8"/>`
      +T(tx+18,ty-42,s35?'≈80% ³⁵S in':'supernatant','note start f11')
      +T(tx+18,ty-28,s35?'supernatant':'low ³²P','note start f11')
      +T(tx+18,ty-4,s35?'pellet: low ³⁵S':'pellet: ≈70% ³²P','lab start f11')
      +phage(cx+96,ty-26,.55)
      +T(cx+96,ty+6,s35?'<1% ³⁵S':'≈30% ³²P','note mid f10');
    return g;
  };
  let s=n?G('a-fade',0,col(16,328,10,true))+G('a-fade',.5,col(16,328,226,false))
    :G('a-fade',0,col(18,288,12,true))+G('a-fade',.5,col(334,288,12,false));
  const by=n?446:236;
  const b=bullets(n?24:30,by,[
    ['Two selective radioisotopes (1952)','Alfred Hershey and Martha Chase grew phage T2 in medium containing ³⁵S (incorporated into methionine and cysteine of capsid protein, absent from DNA) or ³²P (incorporated into the DNA phosphodiester backbone, scarce in phage coat protein).'],
    ['Shearing ghosts in a Waring blender','After brief adsorption to E.\u00a0coli, high-speed agitation stripped empty phage coats from the cell surface without lysing the bacteria. Low-speed centrifugation left ≈80% of ³⁵S in the supernatant fluid while carrying ≈70% of ³²P down with the infected cells.'],
    ['Why it convinced molecular biologists','Single-step infection transferred roughly 30% of parental ³²P, and under 1% of ³⁵S, into progeny virions. Although ≈20% of ³⁵S still sedimented with cells, the physical separation of coat from genetic instruction reinforced Avery, MacLeod and McCarty’s 1944 chemical proof that DNA is the hereditary material.']],n?44:88,{d0:.9,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scPG(n){
  /* one-step growth: wild-type T4 on E. coli at 37 °C. Eclipse ≈11 min, latent ≈24 min (Doermann, 1952); mean burst ≈130 */
  const B=130, A=axes(n?58:78,n?48:36,n?284:500,n?196:214,{xr:[0,40],yr:[.1,1000],logy:1,xt:[0,10,20,30,40],yt:[[.1,'0.1'],1,10,100,1000],xlab:'time after adsorption (min)',ylab:'plaque-forming units per infected cell',ydx:n?42:46});
  const ext=t=>1+(B-1)/(1+Math.exp(-(t-29)*1.15)), tot=t=>t<11?NaN:Math.min(B,1+(t-11)*9.95);
  const X=A.px, Y=A.py;
  let s=G('a-fade',0,A.s);
  s+=G('a-fade',.3,curve(A,ext,{col:BLUE,w:2.6})+curve(A,tot,{col:GREEN,w:2.2,dash:'6 4',from:11}));
  s+=G('a-fade',.7,ln(FX(X(0)),FX(Y(.28)),FX(X(11)),FX(Y(.28)),INK,1.4)+ln(FX(X(0)),FX(Y(.2)),FX(X(0)),FX(Y(.4)),INK,1.4)+ln(FX(X(11)),FX(Y(.2)),FX(X(11)),FX(Y(.4)),INK,1.4)
    +T(FX(X(5.5)),FX(Y(.28)+17),'eclipse ≈11 min','note mid f12')
    +ln(FX(X(0)),FX(Y(3.2)),FX(X(24)),FX(Y(3.2)),INK,1.4)+ln(FX(X(0)),FX(Y(2.2)),FX(X(0)),FX(Y(4.6)),INK,1.4)+ln(FX(X(24)),FX(Y(2.2)),FX(X(24)),FX(Y(4.6)),INK,1.4)
    +T(FX(X(n?5.6:6)),FX(Y(3.2)-8),'latent ≈24 min','note mid f12'));
  s+=G('a-fade',1,T(FX(X(39.6)),FX(Y(B)-9),'burst ≈130','note end f12')
    +T(FX(X(n?14.2:15)),FX(Y(n?230:150)),n?'chloroform-lysed':'cells opened with chloroform: total phage','note '+(n?'mid':'mid')+' f12')
    +T(FX(X(39.6)),FX(Y(n?.3:.42)),n?'free phage + centres':'untreated: infective centres, then free phage','note end f12'));
  const b=bullets(n?24:30,A.y+A.h+(n?62:64),[
    ['Three numbers describe a lytic cycle','The eclipse ends when the first infectious particle is assembled inside the cell, the latent period ends when lysis begins, and the burst is the mean yield per infected cell. For T4 on E. coli at 37 °C they are ≈11 min, ≈24 min (Doermann, 1952) and ≈130. The curves are drawn from those values, not measured points.'],
    ['Assembly line, not binary fission','Ellis and Delbrück (1939) showed that phage appears in a step. Nothing infectious can be recovered early because parental virions have come apart into genome and empty shell. Progeny are then built from pooled parts.'],
    ['Lysis time is a trade-off','Waiting longer makes more virions per cell but delays the search for new hosts. T4 adjusts it: superinfection triggers lysis inhibition, which delays lysis for up to several hours and lifts the yield towards 10³.'],
    ['Multiplicity of infection follows Poisson','Phages land at random, so a culture at MOI 1 leaves e⁻¹ (37%) of cells uninfected, and MOI 5 still misses 0.7%. A one-step curve therefore uses a low MOI and then dilutes to stop re-adsorption.']],n?44:88,{d0:1.2,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scP3(n){
  const items=[['CI–Cro bistable switch (E. coli λ)','CI dimers bind OR1/OR2 cooperatively and loop to OL as an octamer, repressing lytic promoters PR/PL while activating cI (PRM). Cro binds OR3 first to shut off cI and drive lysis. Unstable CII activates PRE (cI), PI (Int) and PaQ (anti-Q).'],['MOI and host physiology','The host protease FtsH (HflB) degrades CII; phage CIII inhibits FtsH. Co-infection raises both CII and CIII, so lysogeny becomes likelier when hosts are scarce. In single cells every infecting λ must choose lysogeny for the cell to be lysogenised, and smaller cells favour it (Zeng et al., 2010).'],['Arbitrium code (Bacillus phages)','Lytic infections secrete a hexapeptide from AimP (GMPRGA in SPβ; SAIRGA in phi3T; Erez et al., 2017). Imported via Opp, the peptide binds AimR, which then stops activating aimX, a negative regulator of lysogeny. Later infections therefore choose lysogeny.'],['Quorum eavesdropping (Vibrio VP882)','Plasmid prophage VP882 encodes a phage VqmA receptor for the host autoinducer DPO (Silpe and Bassler, 2019). At high host density, DPO-bound phage VqmA induces the antirepressor Qtip, which sequesters VP882 cI and launches lysis when fresh hosts are plentiful.']];
  const c=cards(n,items,{y:20,num:1});
  const p=para(n?16:24,c.y+10,'Mark Ptashne’s dissection of λ CI–Cro and RecA*-stimulated CI autocleavage during SOS made λ the founding model of genetic switches. Arbitrium and VP882 reveal that temperate phages also read viral and host population density before committing.',n?50:92,'note start f13',17,1.2);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:c.s+p.s};
}
function scP4(n){
  const W=n?360:640, cx=W/2, cy=n?118:116;
  const cellL=n?316:510, cellR=n?74:82, nr=n?46:56;
  let s=G('a-fade',0,rodCell2(cx,cy,cellL,cellR,{fill:'#E4E8D4'}));
  /* PhuZ bipolar spindle filaments from cell poles to phage nucleus */
  const pl=cx-cellL/2+14, pr=cx+cellL/2-14;
  s+=G('a-fade',.3,
    `<path d="M${pl} ${cy-18} Q${cx-nr-28} ${cy-14} ${cx-nr+2} ${cy-10} M${pl} ${cy+18} Q${cx-nr-28} ${cy+14} ${cx-nr+2} ${cy+10}" stroke="${BLUE}" stroke-width="2.2" fill="none"/>`
    +`<path d="M${pr} ${cy-18} Q${cx+nr+28} ${cy-14} ${cx+nr-2} ${cy-10} M${pr} ${cy+18} Q${cx+nr+28} ${cy+14} ${cx+nr-2} ${cy+10}" stroke="${BLUE}" stroke-width="2.2" fill="none"/>`
    +T(cx-nr-(n?50:72),cy-(n?28:26),'PhuZ spindle','note mid f12')
    +T(cx+nr+(n?50:72),cy-(n?28:26),'capsid traffic','note mid f12'));
  /* procapsids trafficking along right spindle and docking on shell */
  const hex=(x,y,r,fill)=>`<polygon points="${x-r},${y} ${x-r/2},${y-r*.86} ${x+r/2},${y-r*.86} ${x+r},${y} ${x+r/2},${y+r*.86} ${x-r/2},${y+r*.86}" fill="${fill}" stroke="${INK}" stroke-width="1"/>`;
  s+=G('a-pop',.6,hex(cx+nr+(n?24:46),cy-12,7,PAL.lilac)+hex(cx+nr+(n?44:86),cy+15,7,PAL.lilac)+hex(cx+nr+4,cy,7,PAL.lilac));
  /* Chimallin (ChmA) polygonal nuclear shell */
  const pts=[];for(let i=0;i<8;i++){const a=(i*45+22.5)*Math.PI/180;pts.push(`${FX(cx+nr*Math.cos(a))},${FX(cy+nr*Math.sin(a))}`);}
  s+=G('a-fade',.5,`<polygon points="${pts.join(' ')}" fill="${PAL.sand}" stroke="${INK}" stroke-width="2.2" stroke-dasharray="6 2"/>`
    +dsDNA(cx-(n?24:30),cx+(n?24:30),cy-(n?12:18),DNA,7,{ends:true})+(n?'':dsDNA(cx-28,cx+28,cy+20,NEW,7))
    +T(cx,cy-nr-8,'ChmA shell (<2 nm pores)','mono mid f11 halo')
    +T(cx,cy+(n?28:nr+16),n?'phage DNA':'replicating phage DNA inside','note mid f12'));
  /* exported mRNA translated by cytoplasmic ribosomes */
  s+=G('a-fade',.9,wave(cx-nr-(n?56:112),cx-nr+(n?8:10),cy+36,RNAC,2.2,2.5,8)+(n?[-44,-18]:[-92,-60,-28]).map(d=>ribo(cx-nr+d,cy+35,n?.6:.75)).join('')
    +T(cx-nr-(n?32:74),cy+(n?58:60),n?'ribosomes':'ribosomes on mRNA','note mid f12'));
  /* ChmA shell blocks/excludes host nucleases (RM / CRISPR): ChmA ⊣ RM/Cas */
  const nx=cx+nr+(n?58:86), ny=cy+40, brx=n?28:32;
  s+=G('a-fade',1.1,blob(nx,ny,brx,12,PAL.teal)+T(nx,ny+4,'RM/Cas','mono mid f10')
    +inh(cx+nr+4,cy+22,nx-brx-2,ny-3,{w:1.6}));
  s+=G('a-fade',1.2,T(cx,cy+cellR+20,n?'ChmA shell excludes host RM / Cas':'ChmA shell excludes host RM and DNA-targeting CRISPR–Cas; ribosomes stay outside','note mid f12'));
  const by=cy+cellR+48;
  const b=bullets(n?24:30,by,[['Chimalliviridae (>200 kb genomes)','Jumbo phages such as Pseudomonas ΦKZ, 201φ2-1 and E. coli Goslar enclose their replicating DNA in a single-layer lattice of Chimallin (ChmA; Chaikeeratisak et al., 2017), spatially separating replication and transcription inside from translation in the cytoplasm.'],['A vesicle first, then the nucleus','The injected genome is first held in a membrane-bound early phage infection (EPI) vesicle, where it is already transcribed (Mozumdar et al., 2024). The ChmA shell replaces it as replication starts. The early stage is a weak point that some host defences attack.'],['Physical immune evasion','ChmA pores average ≈1.4 nm in 201φ2-1 (Laughlin et al., 2022): wide enough for nucleotides, too narrow for most folded proteins. Restriction enzymes and DNA-targeting Cas9, Cas12 and Type I CRISPR are kept out (Mendoza et al., 2020). Exported mRNA stays exposed to Cas13 and Type III CRISPR.'],['PhuZ tubulin spindle and speciation','Filaments of the phage tubulin PhuZ centre and rotate the nucleus (as a bipolar spindle in Pseudomonas phages, a vortex in Goslar) and carry capsids from the membrane to the shell, where ChmB is the likely docking site for packaging. Separate nuclei limit gene exchange between co-infecting phages, a possible route to speciation.']],n?44:88,{d0:1.3,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scP5(n){const d=TOOL[toolSel];return explorer(n,{h:d.k,rows:d.rows,note:'Phages remain active discovery engines: from classic genetics and recombineering to continuous directed evolution (PACE) and RNA therapeutics.'});}
function scP6(n){
  const items=[['Arms races vs fluctuating selection','In nutrient-rich settings, bacteria and phages escalate via directional arms-race dynamics (receptor loss, broadened tail-fibre host range). In natural communities, resistance costs drive fluctuating-selection (Red Queen) cycling of alleles.'],['Receptor trade-offs and steering','Altering a receptor that is also an efflux pump (e.g. OprM of MexAB–OprM in P. aeruginosa, targeted by phage OMKO1), capsule or pilus imposes a virulence or antibiotic-sensitivity penalty that therapy can exploit.'],['Kill the winner and viral shunt','Density-dependent lysis suppresses dominant blooms and maintains strain diversity. Marine phages lyse ≈20–40% of surface ocean bacteria daily, shunting organic matter into dissolved pools and carrying auxiliary metabolic genes (e.g. cyanophage psbA).'],['Pan-immunity and anti-defence','A genome carries a mean of ≈5 known defence systems (Tesson et al., 2022), drawn from a much larger species repertoire that moves on mobile defence islands. Phages counter with clustered anti-CRISPRs, DNA mimics (Ocr), nucleotide sponges (Acb2, Tad1) and Chimallin nuclei.']];
  const c=cards(n,items,{y:20,num:1});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scP7(n){
  const rows=[['1917–19','Félix d’Hérelle names bacteriophages in 1917 (Frederick Twort had reported them in 1915) and treats childhood dysentery in Paris in 1919'],['1923–','the Eliava Institute (Tbilisi, founded 1923) and later the Hirszfeld Institute (Wrocław, founded 1952) keep phage therapy going as antibiotics eclipse it elsewhere'],['2016','Tom Patterson recovers from disseminated multidrug-resistant Acinetobacter baumannii after personalised intravenous phage cocktails (Schooley et al., 2017)'],['2019','a three-phage cocktail, including engineered lytic derivatives, treats disseminated Mycobacterium abscessus in a 15-year-old with cystic fibrosis (Dedrick et al., 2019). In the same year the randomised PhagoBurn trial of a Pseudomonas aeruginosa cocktail is published (Jault et al., 2019)'],['2024','100 consecutive personalised cases: clinical improvement in 77%, eradication in 61%. Eradication was less likely without concomitant antibiotics (Pirnay et al., 2024). There was no control group']];
  const t=wtable(n,['When','What'],rows,n?[[16,8],[80,34]]:[[30,10],[140,64]],{y0:30});
  const b=bullets(n?24:30,t.y+20,[['Strengths and evolutionary synergy','High host specificity spares commensal microbiota; phages self-amplify at the infection site, some carry depolymerases that open capsule or biofilm matrix, they can remain active against multidrug-resistant strains, and can steer bacteria towards antibiotic resensitisation or reduced virulence.'],['Bottlenecks and open challenges','Narrow host range requiring rapid phagogram screening; rapid selection of receptor or defence-island resistance; pharmacokinetics, neutralising antibodies and endotoxin clearance; GMP manufacturing and regulation of personalised, evolving biologics.']],n?44:88,{d0:.8,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:t.s+b.s};
}
const S=[
 {p:1,title:'Viruses of bacteria',draw:it(scP1),text:"Bacteriophages outnumber bacteria in most environments, shaping global biogeochemistry and bacterial genome evolution while supplying the founding experiments and tools of molecular biology. How bacteria fight back is covered in the Bacterial Defence Systems primer."},
 {p:1,title:'Lytic, lysogenic and chronic',draw:it(scP2),text:"After adsorbing to a surface receptor and ejecting its genome, a phage either replicates and lyses the cell via holins, endolysins and spanins, integrates as a prophage (which SOS DNA damage can later induce), or, for filamentous phages like M13, extrudes progeny chronically without lysis."},
 {p:1,title:'Genome injection and host takeover',draw:it(scPInj),text:"Tailed phages cross the bacterial envelope in different ways: T4 drives a rigid tube mechanically through the outer membrane and wall with a contractile sheath, whereas short-tailed T7 builds an ejected protein pore and lets RNA polymerases pull its DNA inside while early anti-host proteins shut down host transcription and restriction."},
 {p:1,title:'The one-step growth curve',draw:it(scPG),text:"One round of infection, synchronised and diluted, shows how a phage multiplies. For T4 at 37 °C nothing infectious exists inside the cell for about eleven minutes, lysis starts at about twenty-four, and each cell releases roughly 130 virions. Phage are assembled from parts, so they appear in a step."},
 {p:1,title:'Inside the λ switch and SOS induction',draw:it(scPLam),text:"In phage λ, cooperative CI dimers bridge OR and OL into an octamer loop that keeps lytic promoters shut while maintaining cI transcription. Host FtsH protease gauges cell physiology via CII stability, and when host DNA is damaged, RecA* coprotease triggers CI self-cleavage so the prophage excises and escapes."},
 {p:1,title:'Switches, arbitrium and quorum sensing',draw:it(scP3),text:"Beyond single-cell operator loops, temperate phages read population signals before committing. Bacillus SPβ phages communicate across infections with AimP arbitrium peptides, while Vibrio phage VP882 eavesdrops on host DPO quorum sensing via phage VqmA and Qtip."},
 {p:1,title:'Lysogenic conversion and prophage morons',draw:it(scPMoron),text:"Temperate prophages remodel their hosts by carrying autonomous moron cassettes or late-operon toxins. CTXφ gives Vibrio cholerae cholera toxin, corynephage β gives Corynebacterium diphtheriae iron-regulated diphtheria toxin, and SOS-inducing antibiotics trigger lambdoid Stx prophages to release Shiga toxin."},
 {p:1,title:'Jumbo phages and the phage nucleus',draw:it(scP4),text:"Nucleus-forming jumbo phages, the Chimalliviridae, first shelter their genome in a membrane vesicle and then build a protein shell of Chimallin around the replicating DNA. A PhuZ tubulin spindle centres it. The pores are too narrow for restriction enzymes and DNA-targeting CRISPR nucleases, while ribosomes translate exported mRNA outside."},
 {p:2,title:'Hershey and Chase, 1952: the blender test',draw:it(scPHC),text:"By labelling phage T2 protein with sulfur-35 and phage DNA with phosphorus-32, Alfred Hershey and Martha Chase showed that empty protein coats can be sheared off infected E. coli in a Waring blender while the injected DNA enters the cell and directs progeny phage assembly."},
 {p:2,title:'Phages as molecular tools',chips:'tool',draw:it(scP5),text:"Phages were the simplest genetic systems available and remain workhorses of biotechnology. Pick a phage to trace its legacy, from Hershey–Chase and Benzer’s rII mapping to λ Red recombineering, Cre–loxP, T7 mRNA synthesis, antibody display and PACE."},
 {p:2,title:'Coevolution and arms races',draw:it(scP6),text:"Bacteria and phages co-evolve through escalating arms races and cost-driven fluctuating selection. Receptor mutations often impose antibiotic or virulence trade-offs, marine phages recycle a large share of ocean carbon via the viral shunt, and mobile defence islands pit bacterial pan-immunity against phage anti-defence."},
 {p:2,title:'Phage therapy',draw:it(scP7),text:"Used clinically since d’Hérelle and sustained in Georgia and Poland, phage therapy has revived in response to antimicrobial resistance. Personalised cocktails and engineered mycobacteriophages have rescued refractory patients, though host range, resistance, immune clearance and regulation remain key hurdles."}];
const CHIPS={tool:{list:TOOL.map(d=>d.k),get:()=>toolSel,set:k=>toolSel=k}};
