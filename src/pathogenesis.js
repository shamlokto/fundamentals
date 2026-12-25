/*META
{"title":"Pathogenesis and Epidemiology","eyebrow":"Host–microbe interaction · an animated primer","h1":"How microbes grip, reprogramme and evade a host, and how disease spreads","parts":["Infection","Weapons","Evasion and ecology","Epidemiology"],"foot":"Research-grade primer (Pass 2). Mechanisms are simplified and examples are representative; each finding is given for the organism in which it was shown. The epidemic curves are illustrative. Koch’s original postulates are covered in full in the Koch primer.","description":"The damage-response framework, adhesion (FimH catch bonds, Tir–intimin, CbpA–pIgR, InlA–E-cadherin), virulence factors, Falkow’s molecular Koch’s postulates, toxins, secretion systems I–IX, evasion of pyroptosis by type III effectors, antigenic and phase variation, colonisation resistance, epidemic curves, R0 and superspreading."}
META*/
/* italic run for species and gene names inside upright labels */
const IT=t=>`<tspan font-style="italic">${t}</tspan>`;
const TOX=[
 {k:'Cholera (AB₅)',t:'AB₅ enterotoxin',mech:'five B subunits bind ganglioside GM1; the A1 fragment ADP-ribosylates Gsα and locks adenylate cyclase on; cAMP rises, the CFTR channel opens, and chloride and water pour into the gut',ex:'Vibrio cholerae (carried by phage CTXφ)',eff:'massive watery “rice-water” diarrhoea and dehydration'},
 {k:'Diphtheria (AB)',t:'AB toxin',mech:'binds the HB-EGF precursor, enters from acidified endosomes and ADP-ribosylates the diphthamide residue of elongation factor 2, halting protein synthesis and killing the cell',ex:'Corynebacterium diphtheriae (phage-encoded; repressed by DtxR when iron is plentiful)',eff:'pseudomembrane in the throat, heart and nerve damage'},
 {k:'Botulinum / tetanus (AB)',t:'AB neurotoxins (zinc proteases)',mech:'the light chain cleaves SNARE proteins and stops transmitter release: botulinum A cuts SNAP-25 at the neuromuscular junction (flaccid); tetanus cuts synaptobrevin in inhibitory interneurons (rigid)',ex:'Clostridium botulinum, C. tetani',eff:'flaccid paralysis (botulism) or spastic paralysis (tetanus)'},
 {k:'Shiga (AB₅)',t:'AB₅ toxin',mech:'the B pentamer binds the glycolipid Gb3; the A subunit, an N-glycosidase, removes a single adenine from 28S rRNA and stops protein synthesis. Gb3 on kidney endothelium explains the renal damage',ex:'Shigella dysenteriae type 1; Shiga-toxin E. coli (O157:H7)',eff:'bloody diarrhoea and haemolytic-uraemic syndrome'},
 {k:'Clostridial TcdB',t:'large clostridial glucosyltransferase',mech:'uses UDP-glucose to glucosylate RhoA at Thr37 (and Rac and Cdc42 at the matching residue), which inactivates them; actin collapses and tight junctions open. The host protein pyrin senses the loss of Rho activity',ex:'Clostridioides difficile (TcdA acts in the same way)',eff:'colitis with inflammation and pseudomembranes'},
 {k:'Pore-forming',t:'pore-forming toxins',mech:'secreted as soluble subunits that oligomerise on the host membrane: α-toxin forms heptamers, cholesterol-dependent cytolysins form rings of about 30–50 subunits. Ion gradients collapse and K⁺ efflux triggers the NLRP3 inflammasome',ex:'S. aureus α-toxin; S. pneumoniae pneumolysin; streptolysin O; listeriolysin O',eff:'cell lysis; listeriolysin O lets Listeria escape the phagosome'},
 {k:'Superantigens',t:'superantigens',mech:'bridge MHC class II and the Vβ region of the T-cell receptor outside the peptide groove, activating up to about 20% of T cells, against well under 1 in 10,000 for an ordinary peptide',ex:'S. aureus TSST-1 and enterotoxins; S. pyogenes SPEs',eff:'cytokine storm: toxic shock syndrome'},
 {k:'Endotoxin (LPS)',t:'endotoxin, not a secreted protein',mech:'lipid A is sensed twice: outside the cell by TLR4–MD-2 (cytokines), and in the cytosol by caspase-4 and -5 in humans or caspase-11 in mice (gasdermin D pores and pyroptosis)',ex:'most Gram-negatives (E. coli, Salmonella; Neisseria makes the shorter LOS)',eff:'fever, hypotension, and septic shock when overwhelming'}];
let toxSel=0;
/* ---- adhesion: four receptor strategies ---- */
const ADH=[
 {k:'FimH catch bond',h:'FimH on type 1 fimbriae',org:'uropathogenic E. coli',bac:'FimH, a lectin at the fimbrial tip',host:'mannose on surface glycoproteins of the bladder',how:'A catch bond: pulling on FimH separates its two domains and tightens the grip. In a flow chamber, a ten-fold rise in shear stress switched binding from loose to firm (Thomas et al., 2002).',why:'Urine flow strengthens the hold instead of breaking it, and free sugar-bearing decoys, which exert no pull, compete poorly.'},
 {k:'Tir–intimin',h:'Tir and intimin',org:'enteropathogenic and enterohaemorrhagic E. coli',bac:'intimin, an outer-membrane protein',host:'Tir, a receptor the bacterium itself injects by type III secretion',how:'Tir inserts in the host membrane and binds intimin outside; inside, it recruits actin polymerisation and raises a pedestal under the bacterium (Kenny et al., 1997).',why:'The pathogen brings its own receptor, so it does not depend on finding one, and it stays extracellular while remodelling the cell.'},
 {k:'CbpA–pIgR',h:'CbpA and the polymeric Ig receptor',org:'Streptococcus pneumoniae',bac:'CbpA (PspC), a choline-binding surface protein',host:'human pIgR on nasopharyngeal epithelium',how:'pIgR normally carries IgA outwards across the epithelium. Pneumococci bind it and ride the pathway in reverse; human pIgR greatly raised adherence and invasion (Zhang et al., 2000).',why:'The same protein also binds factor H, a brake on complement, so one adhesin serves both colonisation and evasion.'},
 {k:'InlA–E-cadherin',h:'Internalin A and E-cadherin',org:'Listeria monocytogenes',bac:'InlA, anchored to the cell wall by sortase A',host:'E-cadherin at epithelial junctions',how:'InlA needs a proline at position 16 of E-cadherin. Humans have it; mice have glutamate, and changing Pro16 to Glu in the human protein abolishes binding (Lecuit et al., 1999).',why:'One residue sets host tropism, and explains why an ordinary mouse is a poor model of intestinal listeriosis.'}];
let adhSel=0;
function adhArt(cx,cy,n){
  const k=adhSel, w=n?300:440, x1=cx-w/2, x2=cx+w/2, my=cy+22;
  let s=`<rect x="${x1}" y="${my+10}" width="${w}" height="42" fill="${PAL.rose}" opacity=".18"/>`+membraneBand(x1,x2,my,10)
    +T(x1+4,my-7,'outside','note start f12')+T(x1+4,my+30,'host cytoplasm','note start f12');
  const bx=cx+(n?22:0), lab=(x,y,t,a='start')=>T(x,y,t,`note ${a} f12 halo`);
  const rec=(x,f)=>`<rect x="${x-4}" y="${my-9}" width="8" height="26" rx="3" fill="${f}" stroke="${INK}" stroke-width=".9"/>`;
  if(k===0){
    s+=rodCell2(bx,cy-38,66,14);
    [-20,0,20].forEach(d=>{s+=`<path d="M${bx+d} ${cy-24} q-7 14 -12 32" stroke="${INK}" stroke-width="1.2" fill="none"/><circle cx="${bx+d-13}" cy="${cy+10}" r="3.4" fill="${PAL.gold}" stroke="${INK}" stroke-width=".8"/>`+rec(bx+d-13,PAL.teal);});
    s+=arw(bx+46,cy-38,bx+86,cy-38,{w:1.6})+lab(bx+46,cy-46,'flow')+lab(bx+26,cy+2,'FimH')+lab(bx+26,my+30,'mannosylated receptor');
  }else if(k===1){
    s+=`<path d="M${bx-26} ${my+2} q2 -20 26 -20 q24 0 26 20 z" fill="#F0DAD2" stroke="#B89A5E" stroke-width="2.2"/>`;
    [-14,-5,5,14].forEach(d=>{s+=ln(bx+d,my-10,bx+d*1.5,my+30,'#6A5B47',1.1);});
    s+=rodCell2(bx,my-38,56,13);
    [-10,8].forEach(d=>{s+=`<rect x="${bx+d-3}" y="${my-25}" width="6" height="8" rx="2" fill="${PAL.gold}" stroke="${INK}" stroke-width=".8"/><rect x="${bx+d-3}" y="${my-18}" width="6" height="15" rx="2" fill="${PAL.teal}" stroke="${INK}" stroke-width=".8"/>`;});
    s+=lab(bx+36,my-34,'intimin')+lab(bx+32,my-10,'Tir')+lab(bx+30,my+30,'actin pedestal');
  }else if(k===2){
    s+=coccus(bx-13,my-32,15)+coccus(bx+13,my-32,15);
    [-16,14].forEach(d=>{s+=ln(bx+d,my-18,bx+d,my-9,INK,1.4)+`<circle cx="${bx+d}" cy="${my-11}" r="3.4" fill="${PAL.gold}" stroke="${INK}" stroke-width=".8"/>`+rec(bx+d,PAL.teal);});
    s+=arw(bx,my+16,bx,my+42,{w:1.6})+lab(bx+34,my-28,'CbpA')+lab(bx+26,my-6,'pIgR')+lab(bx+12,my+36,'reverse transcytosis');
  }else{
    s+=rodCell2(bx,my-34,52,13);
    [-14,0,14].forEach(d=>{s+=ln(bx+d,my-21,bx+d,my-9,INK,1.4)+rec(bx+d,PAL.teal)+`<circle cx="${bx+d}" cy="${my-13}" r="3.4" fill="${PAL.gold}" stroke="${INK}" stroke-width=".8"/>`;});
    s+=arw(bx,my+18,bx,my+42,{w:1.6})+lab(bx+34,my-30,'InlA')+lab(bx+26,my-6,'E-cadherin')+lab(bx+12,my+36,'uptake');
  }
  return s;}
function adhesin(cx,cy){return rodCell2(cx,cy,46,14)+[-14,-4,6,16].map(d=>ln(cx+d,cy+14,cx+d,cy+26,INK,1)+`<circle cx="${cx+d}" cy="${cy+28}" r="2.4" fill="${PAL.gold}" stroke="${INK}" stroke-width=".6"/>`).join('');}
function scP1(n){return introPlate(n,{q:'Why do only some microbes make us ill, and what decides how far an outbreak spreads?',
  belief:'Virulence is not a fixed property of a microbe. In the damage-response framework (Casadevall and Pirofski, 1999) disease is host damage, and it can come from too weak a response or from too strong a one. Pathogenesis asks how a microbe attaches, injects, evades and harms; epidemiology asks who is infected next.',
  items:['Steps of infection and adhesion','Virulence factors, and how to prove one','Toxins and secretion systems','Evading pyroptosis, antibody and complement','Colonisation resistance and dysbiosis','Epidemic curves, R0 and superspreading'],
  art:(cx,cy)=>adhesin(cx,cy-6)+T(cx,cy+42,'adhesins grip the host','note mid f11'),artH:150});}
function scP2(n){
  const items=[
   ['Exposure and entry','A microbe reaches a portal: broken skin, the airway, gut or urogenital tract, or a vector bite. The infectious dose spans orders of magnitude, from as few as 10–100 Shigella, which survive stomach acid, to many millions of V. cholerae, which do not.'],
   ['Adhesion','It must grip or be swept away. Pili, fimbriae and surface proteins bind particular host receptors, and that match sets the tissue, and often the host species, it can colonise.'],
   ['Invasion or colonisation','Some stay on the surface and secrete toxins. Others cross or enter cells: Yersinia invasin and Listeria InlA act as a zipper on host receptors, while Salmonella injects effectors that trigger ruffling.'],
   ['Multiplication and damage','Growth needs iron, zinc and manganese, which the host withholds (nutritional immunity). Damage is done by toxins, by the microbe’s growth, or by the host’s own inflammation.'],
   ['Transmission','It must leave and reach a new host. Damage can serve this step: inflammation in the gut makes tetrathionate, which Salmonella Typhimurium respires to outgrow the microbiota (Winter et al., 2010).'],
   ['Outcome','Clearance, carriage, latency or disease. The same strain may do all four: S. pneumoniae usually lives harmlessly in the nasopharynx, and invasive disease is a dead end for its spread.']];
  const c=cards(n,items,{y:20,num:1});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scPad(n){
  const c=ADH[adhSel];
  return explorer(n,{h:c.h,sub:c.k,art:(cx,cy)=>adhArt(cx,cy,n),artH:150,
    rows:[['Organism',c.org],['Bacterial side',c.bac],['Host side',c.host],['How it holds',c.how],['Consequence',c.why]],
    note:'Gold: bacterial ligand. Teal: receptor. Not to scale.'},{y:24});
}
function scP3(n){
  const rows=[
   ['Adhesins','type 1 fimbriae, intimin, CbpA, InlA','grip host cells; set tissue and host tropism'],
   ['Capsules','polysaccharide coat; more than 100 serotypes in S. pneumoniae','hide the surface from complement and phagocytes; in E. coli K1 and group B meningococci, polysialic acid mimics the host'],
   ['Metal uptake','siderophores, haem uptake, transferrin receptors','win iron from the host; salmochelin escapes lipocalin-2, which traps enterobactin'],
   ['Invasins','Yersinia invasin; Salmonella SopE and SopB','force entry into non-phagocytic cells'],
   ['Enzymes','hyaluronidase, IgA1 protease, coagulase','spread through tissue; cut human IgA1 at the hinge'],
   ['Biofilm','matrix of polysaccharide, protein and DNA','tolerance to antibiotics and phagocytes on devices and tissue'],
   ['Regulators','PhoPQ, ToxR, Agr, PrfA','switch weapons on only in the host, or only at high density']];
  const t=wtable(n,['Factor','Examples',n?'What it buys':'What it buys the microbe'],rows,
    n?[[10,10],[96,15],[214,18]]:[[24,14],[140,28],[340,42]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Many of these genes sit on pathogenicity islands, a term from uropathogenic E. coli 536, whose islands excise from tRNA genes and take haemolysin and fimbrial genes with them (Blum et al., 1994). Phages and plasmids move others, so a harmless lineage can become dangerous in one step.',n?50:92,'note start f13',17,.6);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
/* ---- molecular Koch’s postulates, worked through with the Salmonella inv locus ---- */
const FAL=[
 {k:'Wild type',h:'Wild type: the phenotype to explain',g:'intact',inn:3,rows:[['Attaches','yes'],['Enters cells','yes'],['Mice, by mouth','virulent'],['Mice, injected','virulent (into the peritoneum)'],['Postulate 1','The trait should be found in pathogenic strains and be missing or silent in harmless ones.']]},
 {k:'Gene inactivated',h:IT('inv')+' mutant: inactivate the gene',g:'cut',inn:0,rows:[['Attaches','yes, unchanged'],['Enters cells','defective'],['Mice, by mouth','LD50 raised; fewer bacteria in Peyer’s patches and spleen'],['Mice, injected','LD50 unchanged (into the peritoneum)'],['Postulate 2','Inactivating the gene lowers virulence measurably. The route matters: inv is needed to cross the gut wall, not to grow beyond it.']]},
 {k:'Gene restored',h:'Complemented mutant: put the gene back',g:'plasmid',inn:3,rows:[['Attaches','yes'],['Enters cells','gained: the cloned inv locus let a non-invasive Salmonella strain invade'],['Mice','virulence should return; this is the step most often left untested'],['Postulate 3','Restoring the gene, at its own locus if possible, restores virulence. A multicopy plasmid can overshoot or be lost in the animal.']]},
 {k:'Polar mutant',h:'Control: silencing the next gene',g:'polar',inn:0,rows:[['Looks like','a loss of the first gene'],['May really be','loss of the gene downstream in the same operon'],['Test','complement with the first gene alone; if the defect stays, blame the neighbour'],['Remedy','clean in-frame deletions, and a second independent mutant']]}];
let falSel=1;
function falArt(cx,cy,n){
  const c=FAL[falSel], w=n?316:520, x1=cx-w/2, y=cy-30;
  const gene=(x,l,W,f,dead)=>`<path d="M${x} ${y-11} h${W-10} l10 11 l-10 11 h${-(W-10)} z" fill="${f}" stroke="${INK}" stroke-width="1" ${dead?'opacity=".45"':''}/>`+T(x+(W-8)/2,y+4,l,'mono mid f12');
  const gw=n?66:84;
  let s=ln(x1,y,x1+(n?160:220),y,DNAC,2.2)+gene(x1+8,IT('inv'),gw,PAL.blue,c.g==='cut'||c.g==='plasmid')+gene(x1+gw+(n?14:22),'next',gw,PAL.grey,c.g==='polar');
  const X=(x,yy,r=9)=>`<path d="M${x-r} ${yy-r} L${x+r} ${yy+r} M${x+r} ${yy-r} L${x-r} ${yy+r}" stroke="${RED}" stroke-width="2.4"/>`;
  if(c.g==='cut'||c.g==='plasmid')s+=X(x1+8+gw/2-4,y);
  if(c.g==='polar')s+=X(x1+8+gw/2-4,y)+X(x1+gw+(n?14:22)+gw/2-4,y);
  if(c.g==='plasmid')s+=`<ellipse cx="${x1+60}" cy="${y+46}" rx="30" ry="15" fill="none" stroke="${DNAC}" stroke-width="2"/>`+T(x1+60,y+50,IT('inv'),'mono mid f12');
  s+=T(x1+4,y-20,c.g==='polar'?'operon, both genes off':'operon in the chromosome','note start f12');
  const hx=n?x1+208:x1+330, hw=x1+w-hx;
  s+=`<rect x="${hx}" y="${y-22}" width="${hw}" height="88" rx="14" fill="${PAL.rose}" opacity=".35"/><rect x="${hx}" y="${y-22}" width="${hw}" height="88" rx="14" fill="none" stroke="${INK}" stroke-width="1.4"/>`+T(hx+hw/2,y+84,'epithelial cell','note mid f12');
  const bx=hx-16;
  [0,1,2].forEach(i=>{const by=y-4+i*26, inside=i<c.inn; s+=rodCell2(inside?hx+hw/2:bx,by,24,6,{sw:1.2});if(inside)s+=arw(hx-24,by,hx+hw/2-18,by,{w:1.2});});
  return s;}
function scPf(n){
  const c=FAL[falSel];
  const e=explorer(n,{h:c.h,sub:IT('Salmonella')+' Typhimurium invasion',art:(cx,cy)=>falArt(cx,cy,n),artH:142,rows:c.rows},{y:26});
  const y0=+e.vb.split(' ')[3];
  const k=cards(n,[['Falkow, 1988','Stanley Falkow asked of a gene what Koch asked of a microbe. The worked example is Galán and Curtiss (1989); red crosses mark genes that are lost.'],
    ['At genome scale','Signature-tagged mutagenesis (Salmonella, 1995) and Tn-seq (S. pneumoniae, 2009) test postulate 2 for many mutants at once, by asking which ones the host removes.'],
    ['Where the test fails','Essential genes cannot be deleted; redundant ones hide each other. Dual Tn-seq now tests gene pairs across the S. pneumoniae genome (2025).'],
    ['What counts as virulence','A mutant that grows poorly in broth is sick, not specifically avirulent. Compare growth in vitro, and use competitive infections.']],{y:y0});
  return {vb:n?slim(k.y+2):wide(k.y+4),s:e.s+k.s};
}
function scP4(n){
  const c=TOX[toxSel];
  const ex=explorer(n,{h:c.t,sub:c.k,
    rows:[['Mechanism',c.mech],['Examples',c.ex],['Effect',c.eff]],
    note:'Exotoxins are secreted proteins. Most are enzymes, so a few molecules in the cytosol can be enough, and many are carried by phages or plasmids. Endotoxin is part of the outer membrane itself and harms through the host’s own response.'},{y:n?34:40});
  return ex;
}
function secStack(n,y0){
  // layered envelope, host on top: host cytoplasm | host membrane | outside | OM | periplasm | IM | bacterial cytoplasm
  const x1=n?96:150, x2=n?354:620, L=n?8:24;
  const Y={hc:y0,hm:y0+44,out:y0+54,om:y0+96,pp:y0+108,im:y0+136,bc:y0+148,end:y0+196};
  let s=`<rect x="${x1}" y="${Y.hc}" width="${x2-x1}" height="44" fill="${PAL.rose}" opacity=".18"/>`
    +`<rect x="${x1}" y="${Y.bc}" width="${x2-x1}" height="${Y.end-Y.bc}" fill="${PAL.green}" opacity=".18"/>`
    +membraneBand(x1,x2,Y.hm,10)+membraneBand(x1,x2,Y.om,12)+membraneBand(x1,x2,Y.im,12)
    +ln(x1,Y.pp+14,x2,Y.pp+14,'#8C6D46',2.2,'3 3');
  const lab=(y,a,b)=>b?T(L,y-3,a,'note start f12')+T(L,y+11,b,'note start f12'):T(L,y+4,a,'note start f12');
  s+=n?lab(Y.hc+22,'host','cytoplasm')+lab(Y.hm+5,'host memb.')+lab(Y.out+21,'outside')+lab(Y.om+6,'outer memb.')+lab(Y.pp+14,'periplasm')+lab(Y.im+6,'inner memb.')+lab(Y.bc+24,'bacterial','cytoplasm')
      :lab(Y.hc+22,'host cytoplasm')+lab(Y.hm+5,'host membrane')+lab(Y.out+21,'outside the cell')+lab(Y.om+6,'outer membrane')+lab(Y.pp+14,'periplasm (PG)')+lab(Y.im+6,'inner membrane')+lab(Y.bc+24,'bacterial cytoplasm');
  return {s,Y,x1,x2};}
function eff(x,y){return `<circle cx="${FX(x)}" cy="${FX(y)}" r="4.2" fill="${PAL.gold}" stroke="${INK}" stroke-width=".8"/>`;}
function scP5(n){
  const y0=n?40:46, st=secStack(n,y0), Y=st.Y;
  const a=n?150:250, b=n?282:480; // T3SS and T4SS centres
  // T3SS: basal body with IM and OM rings, needle across the gap, translocon pore in the host membrane
  let t3=`<rect x="${a-9}" y="${Y.om-4}" width="18" height="${Y.im+16-Y.om}" fill="${PAL.blue}" stroke="${INK}" stroke-width="1" class="tint"/>`
    +`<rect x="${a-18}" y="${Y.im-2}" width="36" height="16" rx="4" fill="${PAL.blue}" stroke="${INK}" stroke-width="1" class="tint"/>`
    +`<rect x="${a-16}" y="${Y.om-3}" width="32" height="18" rx="4" fill="${PAL.blue}" stroke="${INK}" stroke-width="1" class="tint"/>`
    +`<rect x="${a-3}" y="${Y.hm+8}" width="6" height="${Y.om-3-Y.hm-8}" fill="${PAL.blue}" stroke="${INK}" stroke-width=".9"/>`
    +`<rect x="${a-11}" y="${Y.hm-3}" width="7" height="16" rx="3" fill="${PAL.rose}" stroke="${INK}" stroke-width=".9"/><rect x="${a+4}" y="${Y.hm-3}" width="7" height="16" rx="3" fill="${PAL.rose}" stroke="${INK}" stroke-width=".9"/>`
    +eff(a+8,Y.bc+34)+eff(a-10,Y.bc+40)+eff(a,Y.pp+8)+eff(a,Y.out+20)+eff(a+22,Y.hc+12)+eff(a+36,Y.hc+26);
  t3+=arw(a+3,Y.hm-4,a+17,Y.hc+16,{blue:1,w:1.3});
  const tl=(x,y,t,an)=>T(x,y,t,'note '+(an||'start')+' f12 halo');
  t3+=n?tl(a-18,Y.out+20,'needle','end')+tl(a,y0-8,'T3SS','mid')
       :tl(a+48,Y.hc+22,'effectors','start')+tl(a-20,Y.out+16,'needle','end')+tl(a-16,Y.hm-6,'translocon pore','end')+tl(a-24,Y.im+30,'basal body','end')+tl(a,y0-10,'type III (injectisome)','mid');
  // T4SS: core complex spanning both membranes, short pilus to the host membrane
  let t4=`<rect x="${b-14}" y="${Y.om-4}" width="28" height="${Y.im+16-Y.om}" rx="5" fill="${PAL.lilac}" stroke="${INK}" stroke-width="1" class="tint"/>`
    +`<rect x="${b-4}" y="${Y.hm+10}" width="8" height="${Y.om-4-Y.hm-10}" fill="${PAL.lilac}" stroke="${INK}" stroke-width=".9"/>`
    +`<rect x="${b-12}" y="${Y.im+14}" width="24" height="12" rx="3" fill="${PAL.lilac}" stroke="${INK}" stroke-width=".9"/>`
    +eff(b-6,Y.bc+38)+eff(b+10,Y.bc+44)+eff(b,Y.pp+8)+eff(b,Y.out+22)+eff(b-20,Y.hc+12)+eff(b-36,Y.hc+26);
  t4+=arw(b-3,Y.hm-2,b-15,Y.hc+16,{blue:1,w:1.3});
  t4+=n?tl(b,y0-8,'T4SS','mid')
       :tl(b+22,Y.out+20,'pilus','start')+tl(b+24,Y.pp+3,'core complex','start halo')+tl(b,y0-10,'type IV (Dot/Icm, Cag)','mid');
  let s=G('a-fade',0,st.s)+G('a-fade',.3,t3)+G('a-fade',.6,t4);
  const yn=Y.end+18;
  const pn=para(n?16:24,yn,'Effectors (gold) cross both bacterial membranes and a host membrane in one step. For Legionella that host membrane is the vacuole it lives in. Cryo-electron tomography has shown both machines in place in the bacterial envelope.',n?52:96,'note start f13',17,.8);
  s+=pn.s;
  const rows=[['T1SS','one step, cytoplasm to outside','E. coli haemolysin HlyA'],
   ['T2SS','two steps: Sec or Tat, then out from the periplasm','V. cholerae cholera toxin'],
   ['T3SS','one step into the host cell; export apparatus homologous to the flagellum’s','Salmonella SopE; Yersinia Yops; Shigella IpaH ligases'],
   ['T4SS','related to conjugation; moves protein or DNA into another cell','H. pylori CagA; about 300 L. pneumophila effectors; Agrobacterium T-DNA'],
   ['T5SS','two steps; the protein brings its own outer-membrane barrel','Neisseria IgA1 protease'],
   ['T6SS','a contractile sheath, like a phage tail, fires a spike into a neighbour','V. cholerae, against rival bacteria and amoebae'],
   ['T7SS','crosses the inner membrane of mycobacteria; relatives in some Gram-positives','M. tuberculosis ESX-1 (EsxA)'],
   ['T9SS','two steps, in Bacteroidota','P. gingivalis gingipains']];
  const t=wtable(n,['System','Route','Example'],rows,n?[[10,6],[62,23],[218,19]]:[[24,8],[90,42],[370,38]],{y0:pn.y+16,d0:1,R:n?354:620});
  const q=para(n?16:24,t.y+12,'Effectors borrow host chemistry. L. pneumophila SidE enzymes attach ubiquitin to host Rab proteins using NAD⁺, with no E1, E2 or ATP (Qiu et al., 2016).',n?52:96,'note start f13',17,1.4);
  return {vb:n?slim(q.y+4):wide(q.y+4),s:s+t.s+q.s};
}
function scP6(n){
  /* human cells: cytosolic LPS -> GBP coat -> caspase-4 -> gasdermin D -> pyroptosis, with the Shigella effector that blocks each step */
  const N=n?{l:{x:104,y:44,w:150,t:'LPS on bacteria|in the cytosol',f:PAL.gold},g:{x:104,y:114,w:150,t:'GBP1–4 coat',f:PAL.blue},
     c:{x:104,y:178,w:150,t:'caspase-4 active',f:PAL.blue},d:{x:104,y:242,w:150,t:'gasdermin D cut',f:PAL.blue},p:{x:104,y:310,w:150,t:'pyroptosis,|IL-18 released',f:PAL.lilac}}
   :{l:{x:78,y:54,w:104,t:'LPS in the|cytosol',f:PAL.gold},g:{x:205,y:54,w:98,t:'GBP1–4|coat',f:PAL.blue},c:{x:330,y:54,w:98,t:'caspase-4|active',f:PAL.blue},
     d:{x:458,y:54,w:104,t:'gasdermin D|cut',f:PAL.blue},p:{x:578,y:54,w:92,t:'pyroptosis,|IL-18 out',f:PAL.lilac}};
  let s=G('a-fade',0,flow(N,[['l','g',''],['g','c',''],['c','d',''],['d','p','']]));
  s+=G('a-fade',.6,n?inh(262,114,184,114,{drug:'IpaH9.8'})+inh(262,178,184,178,{drug:'OspC3'})+inh(262,242,184,242,{drug:'IpaH7.8'})
     +T(266,44,'red: S. flexneri','note mid f12')+T(266,60,'effectors','note mid f12')
    :inh(205,122,205,82,{drug:'IpaH9.8'})+inh(330,122,330,82,{drug:'OspC3'})+inh(458,122,458,82,{drug:'IpaH7.8'})
     +T(205,154,'degrades GBPs','note mid f12')+T(330,154,'ADP-riboxanates Arg314','note mid f12')+T(480,154,'degrades human, not mouse','note mid f12')
     +T(24,22,IT('Shigella flexneri')+' disarms each step of the caspase-4 alarm in human cells','lab start f13'));
  const items=[
   ['Hide or cloak','Capsules bury surface antigens. N. meningitidis fHbp binds host factor H by imitating its sugar ligands, so complement is held off (Schneider et al., 2009); S. pneumoniae PspC recruits factor H too.'],
   ['Attack the response','IgA1 proteases of Neisseria, Haemophilus and S. pneumoniae cut human IgA1 at the hinge. IpaH7.8 also degrades gasdermin B, which NK-cell granzyme A is reported to activate against Shigella (Hansen et al., 2021).'],
   ['Antigenic variation','N. gonorrhoeae copies silent pilS segments into pilE by gene conversion. T. brucei draws on about 2,000 VSG genes and pseudogenes, building mosaics as infection goes on. Borrelia recombines vlsE.'],
   ['Phase variation','Reversible on/off switching, by slipped-strand repeats or invertible DNA. In S. pneumoniae the SpnD39III methyltransferase shuffles among six specificities, changing gene expression and virulence (Manso et al., 2014).']];
  const c=cards(n,items,{y:n?350:172});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:s+c.s};
}
function scP7(n){
  const N=n?{ab:{x:92,y:40,w:150,t:'broad-spectrum|antibiotics',f:PAL.sand},he:{x:92,y:140,w:150,t:'healthy|microbiota',f:PAL.green},
     dy:{x:272,y:140,w:136,t:'dysbiosis:|niches open',f:PAL.gold},cd:{x:272,y:250,w:136,t:IT('C. difficile')+'|grows, toxins',f:PAL.lilac},ft:{x:92,y:250,w:150,t:'donor stool or|spore capsules',f:PAL.blue}}
   :{ab:{x:100,y:60,w:140,t:'broad-spectrum|antibiotics',f:PAL.sand},he:{x:316,y:60,w:160,t:'healthy|microbiota',f:PAL.green},
     dy:{x:546,y:60,w:130,t:'dysbiosis:|niches open',f:PAL.gold},cd:{x:546,y:196,w:150,t:IT('C. difficile')+' grows|and makes toxin',f:PAL.lilac},ft:{x:316,y:196,w:160,t:'donor stool or|spore capsules',f:PAL.blue}};
  const E=n?[['he','dy',''],['dy','cd',''],['ft','he','restores',{side:-1}]]
    :[['he','dy','community lost',{side:-1}],['dy','cd','',{}],['ft','he','restores',{side:-1}]];
  let s=G('a-fade',0,flow(N,E))
    +G('a-fade',.4,n?inh(92,66,92,112)+inh(168,166,206,222):inh(174,60,230,60)+inh(388,86,468,168))
    +G('a-fade',.6,n?T(186,206,'blocks','note end f12 halo'):T(440,112,'bile acids,','note start f12 halo')+T(440,127,'competition','note start f12 halo'));
  const b=bullets(n?24:30,n?302:256,[
    ['How commensals resist','They take the nutrients and niches, and Clostridium scindens converts primary bile acids to secondary ones that hold C. difficile back; giving it to mice restored some resistance (Buffie et al., 2015).'],
    ['Antibiotics break it','With the community gone, spores germinate and grow, and TcdA and TcdB cause colitis. Vancomycin treats the episode but also delays recovery of the microbiota, so relapse is common.'],
    ['Restoring the community','In the first randomised trial, one infusion of donor stool resolved 13 of 16 recurrent cases, against 4 of 13 on vancomycin alone (van Nood et al., 2013). Purified spores cut recurrence to 12%, from 40% on placebo (2022). The US regulator licensed two donor-derived products, in November 2022 and April 2023.']],
    n?44:86,{d0:.8,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scP8(n){
  const A=n?axes(54,36,276,150,{xr:[0,24],yr:[0,30],xt:[[0,'0'],[12,'12'],[24,'24']],yt:[[0,'0'],[30,'30']],xlab:'day of onset',ylab:'new cases'})
    :axes(66,40,300,160,{xr:[0,24],yr:[0,30],xt:[[0,'0'],[6,'6'],[12,'12'],[18,'18'],[24,'24']],yt:[[0,'0'],[15,'15'],[30,'30']],xlab:'day of onset',ylab:'new cases'});
  const point=x=>22*Math.exp(-((x-5)**2)/8);
  const prop=x=>7*Math.exp(-((x-6)**2)/4)+12*Math.exp(-((x-13)**2)/6)+16*Math.exp(-((x-19)**2)/8);
  let s=A.s;
  s+=G('a-fade',.3,curve(A,point,{col:'#2F5276'})+(n?'':T(FX(A.px(5)),FX(A.py(22)-6),'point source','note mid f12 halo')));
  s+=G('a-fade',.5,curve(A,prop,{col:'#6A5B47',dash:'5 4'})+(n?'':T(FX(A.px(19)),FX(A.py(16)-6),'propagated','note mid f12 halo')));
  if(n)s+=G('a-fade',.6,T(196,A.y+6,'— point source','note start f12')+T(196,A.y+22,'- - propagated','note start f12'));
  else s+=G('a-fade',.8,T(216,250,'illustrative curves','note mid f12'));
  const b=bullets(n?24:400,n?A.y+A.h+54:52,[
    ['Reading the shape','One sharp peak, about one incubation period wide, suggests a point source such as a shared meal. Rising waves, one serial interval apart, suggest spread from person to person. The waves soon blur together.'],
    ['Investigation','Confirm the diagnosis and the outbreak; define a case; describe by person, place and time; test a hypothesis with a cohort or case-control study; control the source.'],
    ['Genomes join the curve','Sequencing isolates shows which cases share a recent ancestor. It rules links out more firmly than it rules them in.']],
    n?44:34,{d0:.6,gap:20});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,A.y+A.h+66)),s:s+b.s};
}
function scP9(n){
  const rows=[
   ['R0','mean secondary cases from one case in a fully susceptible population','an epidemic can grow if R0 > 1; depends on setting as well as microbe'],
   ['Re','the same mean once some are immune or controls are in place','control aims to hold Re below 1'],
   ['Herd threshold','share immune at which Re = 1, or 1 − 1/R0 with random mixing','92–94% for the usual measles range, R0 of 12–18'],
   ['Dispersion, k','how unevenly cases transmit; a small k means superspreading','k = 0.16 for SARS in Singapore, 2003: about 6% of cases were highly infectious'],
   ['Incidence','new cases per population per unit time','risk and speed of spread'],
   ['Prevalence','existing cases at one time','≈ incidence × duration at steady state, when rare'],
   ['Attack rate','proportion of an exposed group who fall ill','used in a defined outbreak'],
   ['Case fatality','proportion of diagnosed cases who die','falls when mild infections are counted']];
  const t=wtable(n,['Measure','Definition','Use'],rows,
    n?[[10,12],[104,18],[230,17]]:[[24,14],[136,40],[390,34]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Averages mislead. With R0 = 3, one imported case dies out by chance 6% of the time if everyone transmits alike, but 76% of the time when k = 0.16. Outbreaks are then rarer but more explosive, and measures aimed at superspreading beat measures spread evenly over everyone (Lloyd-Smith et al., 2005).',n?50:92,'note start f13',17,.6);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
const S=[
 {p:1,title:'Disease as a meeting',draw:scP1,text:"Whether a microbe causes disease depends on its weapons, the host’s response, the dose and the route. The damage-response framework puts host damage at the centre: too little immunity lets the microbe do harm, and too much does the harm itself."},
 {p:1,title:'Steps of infection',draw:scP2,text:"Infection is a series of hurdles: reach a portal, adhere, colonise or invade, take metals from a host that withholds them, cause damage, and move on. Damage is not always an accident. An inflamed gut hands one pathogen a respiratory electron acceptor that the resident microbes cannot use."},
 {p:1,title:'Four ways to hold on',chips:'adh',draw:scPad,text:"Adhesion is chemistry with consequences. One bond tightens under flow, one uses a receptor the bacterium injects itself, one hijacks the route that exports antibody, and one depends on a single residue in the host protein. Pick one to see it at the membrane."},
 {p:2,title:'Virulence factors',draw:scP3,text:"Virulence factors are the equipment of a pathogen: adhesins to grip, capsules to hide, systems to steal metals, invasins to force entry, enzymes to spread, biofilms to persist, and regulators that switch the rest on at the right moment. Many ride on mobile DNA, so virulence can jump between strains."},
 {p:2,title:'Proving a virulence gene',chips:'fal',draw:scPf,text:"Stanley Falkow’s molecular version of Koch’s postulates asks three things: the trait goes with pathogenic strains, losing the gene lowers virulence, and restoring it brings virulence back. Step through the strains. The mutant is weaker by mouth but not by injection, which shows where the gene matters."},
 {p:2,title:'Toxins',chips:'tox',draw:scP4,text:"Most exotoxins pair a part that binds with a part that acts. The active part is usually an enzyme with one precise target: a G protein, an elongation factor, a SNARE, a ribosome or a Rho GTPase. Others punch holes or short-circuit T cells. Endotoxin is part of the bacterial envelope, sensed outside and inside the cell. Pick one."},
 {p:2,title:'Secretion systems',draw:scP5,text:"Bacteria have evolved many ways to move proteins out. The type III injectisome and the type IV system cross three membranes in one step and place effectors inside a host cell. Others release toxins to the outside, and the type VI system fires a spike into neighbours, often rival bacteria."},
 {p:3,title:'Immune evasion',draw:scP6,text:"Human cells raise an alarm when lipopolysaccharide appears in the cytosol, and die to expose the invader. The dysentery bacillus blocks this alarm at three successive steps with three injected enzymes. Other microbes borrow host complement regulators, cut antibody, or change their surface faster than immunity can follow."},
 {p:3,title:'Colonisation resistance and dysbiosis',draw:scP7,text:"The resident microbiota is itself a defence. It competes for food and space and makes bile acids that hold back the spore-former behind antibiotic-associated colitis. Broad-spectrum antibiotics remove that brake. Restoring the community, with donor stool or purified spores, prevents most recurrences, which shows that the community was the defence."},
 {p:4,title:'The epidemic curve',draw:scP8,text:"Plotting new cases by date of onset shows an outbreak’s shape. A single sharp peak points to a common source; rising waves one serial interval apart point to spread between people. The curve guides the investigation before the laboratory has an answer, and genome sequences then test who infected whom."},
 {p:4,title:'Epidemiology basics',draw:scP9,text:"R nought and its effective value describe average spread, and incidence and prevalence describe how much disease there is. The average hides the spread around it. When a few cases cause most transmission, most introductions fizzle out and a few explode, so finding those settings is the efficient form of control."}];
const CHIPS={tox:{list:TOX.map(t=>t.k),get:()=>toxSel,set:k=>toxSel=k},adh:{list:ADH.map(a=>a.k),get:()=>adhSel,set:k=>adhSel=k},fal:{list:FAL.map(a=>a.k),get:()=>falSel,set:k=>falSel=k}};
