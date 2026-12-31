/*META
{"title":"How IgA Is Made","eyebrow":"Immunology · an animated primer","h1":"Making an antibody for the body's wet surfaces, and carrying it there","parts":["Where it starts","Homing and transport","Forms and species"],"foot":"Research-grade primer (Pass 2: primary literature and current debates). Diagrams are schematic; quantitative estimates vary across human and mouse studies.","description":"Peyer's patch anatomy and subepithelial dome choreography, T-dependent vs T-independent IgA debates, retinoic acid homing, pIgR transcytosis and secretory component cleavage, bacterial IgA1 proteases, and mouse vs human biology."}
META*/
const ROUTE=[
 {k:'T-dependent (PP GCs)',rows:[['Where','chronic germinal centres (GCs) of Peyer’s patches (PPs) and mesenteric lymph nodes (MLNs)'],['Signals','CD40L and IL-21 from T follicular helper (Tfh) cells (many converted from Foxp3⁺ Tregs), plus TGF-β1 activated by dendritic-cell (DC) integrin αvβ8'],['Antibody','heavily mutated, affinity-matured and clonally expanded'],['Debate','drives high-affinity IgA against mucus-dwelling and invasive bacteria, toxins and oral vaccines']]},
 {k:'T-independent (ILF / LP)',rows:[['Where','isolated lymphoid follicles (ILFs); whether in situ switching occurs in lamina propria (LP) remains contested'],['Signals','BAFF and APRIL from DCs, stromal and epithelial cells (via TACI/BCMA), plus TGF-β1 and TLR / iNOS cues'],['Antibody','low somatic hypermutation; often polyreactive across diverse commensals'],['Debate','repertoire sequencing (Bunker et al., 2017) suggests most homeostatic commensal-binding IgA is polyreactive and T-independent']]}];
let routeSel=0;

function scA1(n){return introPlate(n,{q:'The gut, airways and glands are the body’s largest exposed surfaces. How does antibody get to the outside of them?',
  belief:'Humans synthesise roughly 3–5 grams of IgA per day — more than all other antibody classes combined. B cells primed in gut-associated lymphoid tissue imprint mucosal homing receptors, settle in the lamina propria as long-lived dimeric IgA plasma cells, and export IgA across epithelia via the polymeric immunoglobulin receptor (pIgR).',
  items:['Peyer’s patch cross-section & M cells','Subepithelial dome & TGF-β1 switching','T-dependent vs T-independent routes','Retinoic acid & mucosal homing codes','pIgR transcytosis & secretory component','IgA1 vs IgA2, proteases & species'],
  art:(cx,cy)=>[-1,1].map(d=>`<path d="M${cx+d*16} ${cy} H${cx+d*50} M${cx+d*50} ${cy} l${d*26} -24 M${cx+d*50} ${cy} l${d*26} 24" stroke="${BLUE}" stroke-width="7" stroke-linecap="round" fill="none"/>`).join('')+`<circle cx="${cx}" cy="${cy}" r="11" fill="${CAT[2]}" stroke="${INK}"/>`+T(cx,cy+30,'J chain','note mid f12'),artH:130});}

function scA2a(n){
  const x0=n?16:40, W=n?328:560, cx=x0+W/2;
  let s='';
  // Lumen and sparse mucus
  s+=G('a-fade',.1,T(x0,22,'gut lumen: sparse mucus over follicle','note start f12')
    +`<rect x="${x0}" y="30" width="${FX(W*0.28)}" height="16" fill="${CAT[2]}" opacity=".55"/>`
    +`<rect x="${FX(x0+W*0.72)}" y="30" width="${FX(W*0.28)}" height="16" fill="${CAT[2]}" opacity=".55"/>`
    +rod(cx-16,28,14,5,15,CAT[1])+rod(cx+18,24,14,5,-20,CAT[1]));
  // Follicle-associated epithelium (FAE) with central flat M cell pocket
  const ey=48, eh=34, mw=n?74:96, sideW=(W-mw)/2;
  const nSide=n?3:5, cw=sideW/nSide;
  let ep='';
  for(let i=0;i<nSide;i++){
    ep+=box(FX(x0+i*cw),ey,FX(cw-2),eh,i===1?CAT[2]:CAT[0],3);
    ep+=box(FX(cx+mw/2+2+i*cw),ey,FX(cw-2),eh,i===nSide-2?CAT[2]:CAT[0],3);
  }
  // M-cell arch/pocket
  ep+=`<path d="M${FX(cx-mw/2)} ${ey+4} H${FX(cx+mw/2)} V${ey+eh} H${FX(cx+mw/2-14)} V${ey+18} H${FX(cx-mw/2+14)} V${ey+eh} H${FX(cx-mw/2)} Z" fill="${CAT[3]}" stroke="${INK}" stroke-width="1.2"/>`;
  ep+=Tc(cx+mw/2+8,ey-21,'GP2⁺ M cell','#3A2E22',10,'mono start','600');
  ep+=arw(cx,32,cx,ey+32,{w:1.5,blue:1});
  s+=G('a-fade',.3,ep+T(x0+4,ey+eh+14,'FAE','note start f11'));
  // Subepithelial dome (SED)
  const sy=ey+eh+8;
  s+=G('a-fade',.5,`<path d="M${FX(x0+18)} ${sy+58} Q${cx} ${sy-12} ${FX(x0+W-18)} ${sy+58} Z" fill="${CAT[5]}" stroke="#6A5B47" stroke-dasharray="4 3"/>`
    +blob(cx-58,sy+34,30,14,CAT[1])+Tc(cx-58,sy+38,'αvβ8 DC','#3A2E22',10,'mono mid','600')
    +`<circle cx="${cx+58}" cy="${sy+34}" r="22" fill="${CAT[0]}" stroke="${INK}"/>`+Tc(cx+58,sy+38,'CCR6⁺ B','#3A2E22',10,'mono mid','600')
    +arw(cx-24,sy+34,cx+32,sy+34,{w:1.4})+T(cx+4,sy+24,'TGF-β1','note mid f11 halo')
    +T(x0+W-8,sy+16,'SED','note end f11'));
  // Germinal centre (GC)
  const gy=sy+66;
  s+=G('a-fade',.8,`<ellipse cx="${cx}" cy="${gy+42}" rx="${n?128:180}" ry="38" fill="${CAT[7]}" stroke="${INK}" stroke-width="1.2"/>`
    +`<circle cx="${cx-48}" cy="${gy+42}" r="15" fill="${CAT[2]}" stroke="${INK}"/>`+Tc(cx-48,gy+46,'Tfh','#3A2E22',11,'mono mid','600')
    +`<circle cx="${cx+52}" cy="${gy+42}" r="20" fill="${CAT[0]}" stroke="${INK}"/>`+Tc(cx+52,gy+46,'IgA⁺ B','#3A2E22',10,'mono mid','600')
    +arw(cx-30,gy+42,cx+28,gy+42,{w:1.5,blue:1})+T(cx-1,gy+33,'IL-21 + TGF-β1','note mid f11 halo')
    +T(cx,gy+68,'Peyer’s patch GC (AID → Cα)','note mid f11'));
  return {vb:n?slim(gy+92):wide(gy+94),s};
}

function scA2(n){
  const N=n?{m:{x:180,y:38,w:254,t:'1. RANKL → GP2⁺ M cell|captures FimH⁺ bacteria',f:CAT[3]},d:{x:180,y:116,w:254,t:'2. CCL20 draws CCR6⁺ B to|SED αvβ8 DC → TGF-β1',f:CAT[1]},b:{x:180,y:194,w:254,t:'3. Pre-GC IgA switch +|Treg-derived Tfh (IL-21)',f:CAT[0]},l:{x:180,y:272,w:254,t:'4. Affinity-matured IgA|blasts exit via lymph',f:CAT[2]}}
    :{m:{x:155,y:50,w:244,t:'1. RANKL → GP2⁺ M cell|captures FimH⁺ microbes',f:CAT[3]},d:{x:475,y:50,w:248,t:'2. CCL20 draws CCR6⁺ B to|SED αvβ8 DC → TGF-β1',f:CAT[1]},b:{x:475,y:142,w:248,t:'3. Pre-GC Cα switch +|ex-Foxp3 Tfh (IL-21)',f:CAT[0]},l:{x:155,y:142,w:244,t:'4. IgA plasmablasts exit|via efferent lymph',f:CAT[2]}};
  let s=G('a-fade',0,flow(N,[['m','d','',{}],['d','b','',{}],['b','l','',{}]]));
  return {vb:n?slim(312):wide(184),s};
}

function scA3(n){const c=ROUTE[routeSel];return explorer(n,{h:c.k,sub:'route to IgA switching',rows:c.rows,note:'Both routes require AID and α-switch transcription driven by TGF-β1. Chronic PP GCs select both high-affinity and polyreactive clones (Nowosad et al., 2020).'},{y:32});}

function scA4(n){
  const N=n?{a:{x:180,y:40,w:256,t:'PP / MLN RALDH2⁺ DC:|vitamin A → retinoic acid',f:CAT[0]},
      b:{x:180,y:120,w:256,t:'imprints α4β7 + CCR9;|exits via lymph → blood',f:CAT[6]},
      c:{x:92,y:212,w:152,t:'small gut LP:|MAdCAM + CCL25',f:CAT[1]},
      d:{x:268,y:212,w:152,t:'colon / breast:|CCR10 → CCL28',f:CAT[2]}}
    :{a:{x:114,y:62,w:192,t:'RALDH2⁺ gut DC:|vitamin A → RA',f:CAT[0]},
      b:{x:324,y:62,w:196,t:'lymph → blood with|α4β7 + CCR9 / CCR10',f:CAT[6]},
      c:{x:532,y:38,w:184,t:'small gut LP:|MAdCAM-1 + CCL25',f:CAT[1]},
      d:{x:532,y:112,w:184,t:'colon & lactating|breast: CCL28',f:CAT[2]}};
  let s=G('a-fade',0,flow(N,[['a','b','',{}],['b','c','',{blue:1}],['b','d','',{blue:1}]]));
  return {vb:n?slim(252):wide(154),s};
}

function scA5(n){
  const x0=n?16:28, x1=n?344:612, y0=74, y1=196, W=x1-x0;
  const cols=4, cw=W/cols, X=i=>x0+(i+0.5)*cw;
  let s=G('a-fade',0,T(x0,24,'mucus & lumen (protease-rich)','note start f12')
    +[0,1,2,3].map(i=>box(FX(x0+i*cw),y0,FX(cw-4),y1-y0,CAT[5],6)).join('')
    +T(x0,y1+82,'lamina propria','note start f12'));
  const dim=(x,y,sc)=>[-1,1].map(d=>`<path d="M${FX(x+d*3)} ${y} h${d*9} l${d*7} -6 M${FX(x+d*12)} ${y} l${d*7} 6" stroke="${BLUE}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join('')
    +`<circle cx="${FX(x)}" cy="${y}" r="3.4" fill="${CAT[2]}" stroke="${INK}"/>`
    +(sc?`<path d="M${FX(x-12)} ${y-7} Q${FX(x)} ${y+9} ${FX(x+12)} ${y-7}" stroke="${GREEN}" stroke-width="2.2" fill="none"/>`:'');
  // Step 1: LP plasma cell makes J-chain dIgA
  s+=G('a-fade',.25,badge(X(0)-26,y1+34,1)+dim(X(0)+4,y1+34,false)+T(X(0),y1+58,'J-chain dIgA','note mid f11'));
  // Step 2: basolateral pIgR binds J-chain-Fc
  s+=G('a-fade',.5,badge(X(1)-26,y1+16,2)+`<path d="M${FX(X(1))} ${y1} v16" stroke="${GREEN}" stroke-width="3"/>`+dim(X(1),y1+18,true)+T(X(1),y1+46,'pIgR capture','note mid f11'));
  // Step 3: vesicular transcytosis across enterocyte
  const vy=(y0+y1)/2;
  s+=G('a-fade',.8,arw(X(1)+18,y1-4,X(2)-16,vy+16,{w:1.3})+`<circle cx="${FX(X(2))}" cy="${vy}" r="24" fill="${CAT[7]}" stroke="${INK}"/>`
    +dim(X(2),vy,true)+badge(X(2),y0+16,3)+T(X(2),y1-10,'vesicle','note mid f11'));
  // Step 4: apical cleavage leaving SC covalently shielding Fc
  s+=G('a-fade',1.1,arw(X(3),vy-10,X(3),y0-16,{w:1.4,blue:1})+cut(X(3)+14,y0+4)+badge(X(3)-28,y0-28,4)+dim(X(3)+4,y0-28,true)
    +T(X(3),y0-44,'SIgA + SC shield','lab mid f11'));
  return {vb:n?slim(y1+94):wide(y1+96),s};
}

function scA5b(n){
  const items=[['Asymmetric boomerang dimer','Cryo-EM structures (Kumar et al.; Wang et al., 2020) show two IgA Fc tails bent ~110–120° around the J chain β-hairpin clasp, with four Fab arms angled towards one face; human secretions also contain tetramers.'],
   ['One-way sacrificial receptor','Unlike FcRn (which recycles IgG), each pIgR molecule makes a single trip: its cleaved ectodomain stays permanently disulfide-bonded to IgA as SC. Pentameric IgM uses pIgR non-covalently.'],
   ['Intracellular neutralisation','While crossing enterocytes in pIgR endosomes, dimeric IgA can intercept and neutralise viral intermediates such as rotavirus VP6 before reaching the lumen.'],
   ['Mucin tethering','Heavily sialylated and fucosylated N-glycans on SC anchor SIgA inside the outer mucus mesh and act as innate decoy receptors for bacterial adhesins.']];
  const c=cards(n,items,{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scA6a(n){
  const W=n?324:284, P=n?[[18,24],[18,200]]:[[24,26],[332,26]];
  const drawIg=(x,y,iga1)=>{
    const cx=x+W/2, fy=y+104;
    let g=box(x,y,W,164,CAT[7],6)+T(x+14,y+22,iga1?'Human IgA1 (long hinge)':'Human IgA2 (short hinge)','lab start f13');
    // Fc block
    g+=box(cx-16,fy,32,36,CAT[0],4)+Tc(cx,fy+22,'Fc','#3A2E22',11,'mono mid','600');
    if(iga1){
      g+=`<path d="M${cx-8} ${fy} C${cx-12} ${fy-24} ${cx-28} ${fy-26} ${cx-46} ${fy-42}" stroke="${BLUE}" stroke-width="3.2" fill="none"/>`
        +`<path d="M${cx+8} ${fy} C${cx+12} ${fy-24} ${cx+28} ${fy-26} ${cx+46} ${fy-42}" stroke="${BLUE}" stroke-width="3.2" fill="none"/>`
        +box(cx-74,fy-60,36,20,CAT[0],4)+Tc(cx-56,fy-46,'Fab','#3A2E22',10,'mono mid','600')
        +box(cx+38,fy-60,36,20,CAT[0],4)+Tc(cx+56,fy-46,'Fab','#3A2E22',10,'mono mid','600')
        +cut(cx-19,fy-16)+cut(cx+19,fy-16)
        +Tc(cx,y+40,'ZmpA / IgA1P cut',RED,11,'note mid')
        +T(cx,y+154,'19-aa O-glycan hinge: cleaved','note mid f11');
    }else{
      g+=`<path d="M${cx-8} ${fy} L${cx-32} ${fy-18} M${cx+8} ${fy} L${cx+32} ${fy-18}" stroke="${BLUE}" stroke-width="3.6" fill="none"/>`
        +box(cx-64,fy-36,36,20,CAT[1],4)+Tc(cx-46,fy-22,'Fab','#3A2E22',10,'mono mid','600')
        +box(cx+28,fy-36,36,20,CAT[1],4)+Tc(cx+46,fy-22,'Fab','#3A2E22',10,'mono mid','600')
        +mark(cx,fy-26,true,9)
        +T(cx,y+154,'6-aa hinge: protease-resistant','note mid f11');
    }
    return g;
  };
  let s=G('a-fade',.15,drawIg(P[0][0],P[0][1],true))+G('a-fade',.5,drawIg(P[1][0],P[1][1],false));
  return {vb:n?slim(380):wide(204),s};
}

function scA6(n){
  const t=wtable(n,['Feature','IgA1','IgA2'],[['Hinge','19-aa Pro-rich with O-glycans','6-aa short hinge, no O-glycans'],['IgA1 proteases','cleaved by ZmpA / IgA1P','resistant to cleavage'],['Serum pool','~85–90% (mostly monomer)','~10–15% of serum IgA'],['Mucosal sites','airways, tears, upper gut','up to ~50–60% in colon (APRIL-driven)']],n?[[12,13],[116,16],[236,16]]:[[24,22],[210,28],[430,28]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

function scA7(n){
  const c=cards(n,[['Microbial & SCFA drive','Germ-free mice have tiny Peyer’s patches and minimal IgA; colonisation and dietary fibre fermentation (butyrate, acetate) rapidly restore B-cell switching and IgA output.'],
   ['Stromal APRIL niches','Intestinal IgA plasma cells rely on APRIL, BAFF and IL-6 from stromal and myeloid neighbours plus Blimp-1 and XBP1, allowing human gut clones to survive >10 years.'],
   ['ER & autophagy stress','Secreting thousands of IgA dimers per second requires massive ER expansion and Atg5 autophagy; protein-energy malnutrition or fasting rapidly shrinks PP B-cell pools.'],
   ['Clonal pool sharing','Bone-marrow plasma cells make monomeric serum IgA1 while gut cells make J-chain dimers, yet BCR sequencing reveals substantial clonal overlap between blood and gut.']],{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scA8(n){
  const t=wtable(n,['Feature','Mouse','Human'],[['IgA heavy genes','single gene (Igha)','two: IGHA1 and IGHA2'],['Serum IgA form','mostly dimeric / polymeric','mostly monomeric IgA1'],['Hepatobiliary pump','major: hepatocytes express pIgR','minor: cholangiocytes only'],['Myeloid FcαRI (CD89)','absent (no Fcar gene)','present on neutrophils & monocytes']],n?[[12,14],[120,16],[238,16]]:[[24,24],[225,28],[430,28]],{y0:30,R:n?352:620});
  const p=para(n?16:24,t.y+14,'Because mice lack both IgA1/IgA2 subclasses and FcαRI (CD89), mouse models miss bacterial IgA1 protease evasion and FcαRI-driven neutrophil pathology unless humanised.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

function scA9(n){
  const t=wtable(n,['Year','Who','Finding'],[['1959','Heremans et al.','IgA purified from human serum'],['1965','Tomasi et al.','secretory IgA is dimeric and carries secretory component'],['1971','Craig & Cebra','Peyer’s patches enrich for IgA plasma-cell precursors'],['1984','Mostov & Blobel','pIgR cloning proves SC is its cleaved ectodomain'],['2016','Reboldi et al.','CCR6⁺ B cells get DC αvβ8-activated TGF-β1 in PP SED'],['2017','Bunker et al.','polyreactive IgA coats most commensals T-independently'],['2020','Kumar; Wang et al.','cryo-EM structures of dimeric SIgA, J chain and SC']],n?[[10,7],[64,15],[176,22]]:[[24,8],[100,26],[315,38]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

const S=[
 {p:1,title:'Antibody for wet surfaces',draw:scA1,text:"Humans make roughly 3–5 grams of IgA every day, more than all other antibody classes combined. It is assembled beneath mucosal epithelia as J-chain-linked polymers and actively pumped across into the mucus."},
 {p:1,title:'Inside a Peyer’s patch',draw:scA2a,text:"Peyer’s patches lack afferent lymphatics: flat GP2⁺ M cells in the mucus-sparse follicle-associated epithelium (FAE) deliver luminal microbes directly into the subepithelial dome (SED) above TGF-β1/IL-21 germinal centres."},
 {p:1,title:'Subepithelial dome choreography',draw:scA2,text:"Stromal RANKL differentiates GP2⁺ M cells that capture FimH⁺ bacteria. Activated B cells upregulate CCR6 to migrate towards CCL20 into the SED, where DC integrin αvβ8 activates latent TGF-β1 before GC entry (Reboldi et al., 2016), while Foxp3⁺ Tregs convert into Bcl6⁺ Tfh cells (Tsuji et al., 2009)."},
 {p:1,title:'Two routes and an active debate',chips:'route',draw:scA3,text:"IgA switching occurs both in chronic Peyer’s patch germinal centres and through T-independent BAFF/APRIL pathways. Modern repertoire sequencing shows that both affinity-matured and polyreactive IgA coexist."},
 {p:2,title:'Retinoic acid and mucosal homing',draw:scA4,text:"RALDH2⁺ gut DCs convert dietary vitamin A into retinoic acid, imprinting α4β7 (for MAdCAM-1) and CCR9 (for small-gut CCL25), while CCR10–CCL28 guides cells to the colon and lactating breast (entero-mammary axis). Human gut IgA plasma cells persist for decades (Landsverk et al., 2017)."},
 {p:2,title:'pIgR transcytosis and SC shield',draw:scA5,text:"Step 1: lamina propria plasma cells secrete J-chain dimeric IgA. Step 2: basolateral pIgR (D1–D5) binds the J-chain–Fc interface. Step 3: vesicles ferry the complex apically. Step 4: apical protease cleavage leaves glycosylated secretory component (SC) covalently shielding Fc from luminal proteases."},
 {p:2,title:'Boomerang structure and mucin anchor',draw:scA5b,text:"Cryo-EM solved secretory IgA as an asymmetric ~110–120° boomerang dimer bridged by the J chain; sacrificial pIgR transport also allows intracellular virus neutralisation and mucin tethering."},
 {p:3,title:'IgA1 hinge cleavage vs IgA2',draw:scA6a,text:"Streptococcus pneumoniae (ZmpA), Neisseria meningitidis and Haemophilus influenzae secrete specific proteases that cleave the 19-residue O-glycosylated IgA1 hinge, leaving monovalent Fab stubs that mask epitopes from intact IgA2 and IgG."},
 {p:3,title:'Human IgA1 and IgA2 compared',draw:scA6,text:"IgA1 dominates blood and upper airways, whereas APRIL-induced, protease-resistant IgA2 rises to roughly half of secretory IgA in the bacteria-dense colon."},
 {p:3,title:'Microbial and niche control',draw:scA7,text:"Gut IgA output tracks microbiota colonisation, short-chain fatty acids, vitamin A and stromal APRIL/IL-6 niches, where human IgA plasma-cell clones can persist for over a decade."},
 {p:3,title:'Mouse vs human caveats',draw:scA8,text:"Mice carry one IgA gene, pump polymeric serum IgA into bile via hepatocytes, and lack FcαRI (CD89). Humans have two subclasses, monomeric blood IgA1 and myeloid FcαRI."},
 {p:3,title:'Primary milestones',draw:scA9,text:"From Heremans, Tomasi and Mostov’s pIgR cloning to 2016–2020 SED choreography and cryo-EM structures, IgA biology reveals a dedicated mucosal transport and ecological system."}];
const CHIPS={route:{list:ROUTE.map(v=>v.k),get:()=>routeSel,set:k=>routeSel=k}};
