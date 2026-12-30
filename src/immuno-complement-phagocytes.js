/*META
{"title":"Complement and Phagocytes","eyebrow":"Immunology · an animated primer","h1":"Soluble cascade opsonins and the professional killers that engulf microbes","parts":["Complement cascade","Self-shield & MAC limits","Phagocytes & species"],"foot":"Research-grade primer (Pass 2: primary literature, structural biochemistry and species comparisons). Diagrams are schematic.","description":"Classical C1q hexamer, lectin MBL/MASP-2 and alternative properdin pathways, the C3 internal Cys–Gln thioester covalent bond and C3d–CR2 bridge, MAC lysis of Neisseria vs Gram-positive peptidoglycan resistance, CD55/CD46/Factor H/CD59 self-protection, NOX2/MPO/NETosis phagolysosome killing, and mouse vs human iNOS and CR1 differences."}
META*/
const PHG=[
 {k:'Neutrophil',rows:[['Lifespan','hours to days; 50–70% of human blood leucocytes (only 10–25% in lab mice)'],['Receptors','activating FcγRIIA and FcγRIIIB (human), complement receptors CR1 and CR3, plus chemotactic C5aR1'],['Killing','intense NOX2 superoxide burst + myeloperoxidase (MPO → HOCl bleach), elastase, α-defensins and PAD4 NETosis'],['Trade-off','unmatched acute bacterial clearance, yet collateral protease/ROS release drives tissue injury']]},
 {k:'Macrophage',rows:[['Origin','embryonic yolk-sac / fetal-liver tissue residents (microglia, Kupffer, alveolar) plus recruited Ly6Cʰⁱ/CD14⁺ monocytes'],['Receptors','FcγRs, CR3/CR4, scavenger receptors, Dectin-1, mannose receptor and MerTK/TIM-4'],['Killing','sustained V-ATPase phagolysosome acidification, IFN-γ-boosted NOX2/autophagy, nutrient starvation (NRAMP1)'],['Extra roles','silent apoptotic-cell efferocytosis, iron recycling, tissue repair and MHC-II presentation']]},
 {k:'Monocyte',rows:[['Subsets','classical CCR2⁺ (human CD14⁺⁺CD16⁻) inflammatory recruits vs non-classical CX3CR1ʰⁱ (CD14⁺CD16⁺⁺) endothelial patrollers'],['Mobilisation','bone-marrow release via CCL2–CCR2 within hours of C5a or TLR alarm'],['Fate','replenishes inflamed tissue macrophages and inflammatory monocyte-derived APCs'],['Memory','carries bone-marrow epigenetic trained-immunity marks (H3K4me3) after BCG or β-glucan']]},
 {k:'Kupffer & MZ Mφ',rows:[['Location','liver sinusoids (Kupffer cells) and splenic marginal sinus facing flowing blood directly'],['Key sensor','complement receptor of the Ig superfamily (CRIg / VSIG4) plus CR3 and SIGN-R1'],['Speed','snatches C3b/iC3b-coated bacteraemic pneumococci and Staph aureus from blood within seconds'],['Vulnerability','cirrhosis or splenectomy removes this intravascular filter, causing fulminant sepsis']]}];
let phgSel=0;

function scB1(n){return introPlate(n,{q:'Bacteria double in 20 minutes. How do serum opsonins and phagocytes tag and destroy invaders immediately?',
  belief:'Over 50 liver- and myeloid-derived complement proteins patrol plasma as spring-loaded zymogens. On microbial surfaces they detonate a covalent C3b opsonin amplification loop, recruit neutrophils via C5a, punch MAC pores into thin Gram-negative membranes and hand thick-walled bacteria to NOX2-armed phagocytes.',
  items:['Three pathways to C3 convertase','C3 Cys–Gln thioester & C3d–CR2 bridge','MAC lyses Neisseria, not Gram-positives','Factor H, CD55, CD46 & CD59 self-shield','NOX2, MPO bleach & NETosis killing','Mouse vs human iNOS & CR1 shuttle'],
  art:(cx,cy)=>coccus(cx-36,cy,22,{fill:CAT[1]})
    +[-22,0,22].map(a=>`<circle cx="${FX(cx-36+27*Math.cos(a*Math.PI/36))}" cy="${FX(cy+27*Math.sin(a*Math.PI/36))}" r="5" fill="${CAT[2]}" stroke="${INK}"/>`).join('')
    +arw(cx-2,cy,cx+22,cy,{w:1.8,blue:1})
    +`<path d="M${cx+30} ${cy-28} A34 34 0 1 1 ${cx+30} ${cy+28} Q${cx+52} ${cy} ${cx+30} ${cy-28} Z" fill="${CAT[0]}" stroke="${INK}" stroke-width="1.5"/>`
    +T(cx,cy+52,'C3b opsonisation → engulfment','note mid f12'),artH:136});}

function scB2(n){
  let s='';
  if(n){
    const N={cl:{x:180,y:34,w:278,t:'Classical: C1q on IgG hexamer|/ IgM → C4b2a',f:CAT[0]},
      le:{x:180,y:98,w:278,t:'Lectin: MBL / ficolins +|MASP-2 → C4b2a',f:CAT[3]},
      al:{x:180,y:162,w:278,t:'Alternative: C3(H₂O) tick-over|+ Factor B, D, properdin → C3bBb',f:CAT[2]},
      c3:{x:180,y:236,w:256,t:'C3 cleavage: C3b opsonin|amplifies loop (>10⁶ tags)',f:CAT[1]},
      ef:{x:180,y:308,w:256,t:'C5a neutrophil alarm +|C5b–9 MAC pore',f:CAT[4]}};
    s+=G('a-fade',.1,flow(N,[['cl','le','',{}],['le','al','',{}],['al','c3','converge',{blue:1}],['c3','ef','C5 convertase',{blue:1}]]));
  }else{
    const N={cl:{x:108,y:46,w:184,t:'Classical: C1q on|IgG hexamer / IgM',f:CAT[0]},
      le:{x:320,y:46,w:184,t:'Lectin: MBL / ficolin|+ MASP-1/2',f:CAT[3]},
      al:{x:532,y:46,w:184,t:'Alternative: C3(H₂O)|+ Factor B/D/properdin',f:CAT[2]},
      c3:{x:320,y:134,w:276,t:'C3 convertases (C4b2a / C3bBbP)|→ covalent C3b amplification',f:CAT[1]},
      op:{x:116,y:218,w:184,t:'C3b / iC3b opsonin|→ CR1, CR3, CRIg',f:CAT[5]},
      c5:{x:320,y:218,w:176,t:'C5a anaphylatoxin|→ neutrophil influx',f:CAT[2]},
      mc:{x:524,y:218,w:184,t:'C5b–9 MAC barrel|→ Gram− lysis',f:CAT[4]}};
    s+=G('a-fade',.1,flow(N,[['cl','c3','C4+C2',{}],['le','c3','C4+C2',{}],['al','c3','loop',{blue:1}],['c3','op','',{}],['c3','c5','',{}],['c3','mc','',{}]]));
  }
  return {vb:n?slim(346):wide(254),s};
}

function scB3(n){
  const x0=n?16:28, W=n?328:584;
  let s=G('a-fade',.05,T(x0,22,n?'C3 Cys–Gln thioester & C3d–CR2 bridge':'The C3 internal thioester (Cys–Gln) & innate-to-adaptive bridge','cname start '+(n?'f12':'f14')));
  // Microbial surface strip along bottom of diagram box
  const sy=156;
  s+=G('a-fade',.15,`<rect x="${x0}" y="${sy}" width="${W}" height="24" rx="3" fill="${CAT[1]}" stroke="${INK}"/>`
    +T(x0+W/2,sy+16,'microbial cell wall (surface –OH and –NH₂ nucleophiles)','lab mid f11'));
  if(n){
    s+=G('a-fade',.3,tbox(66,76,94,'Native C3',{fill:CAT[5],fs:10})+T(66,102,'hidden Cys–Gln','note mid f10')
      +arw(116,76,144,76,{w:1.5,blue:1})
      +tbox(196,76,92,'C3b bond!',{fill:CAT[2],fs:10})+ln(196,90,196,sy,BLUE,2.6)+T(196,126,'ester bond','mono mid f10')
      +arw(244,76,268,76,{w:1.4})+cut(256,70)
      +tbox(306,76,74,'iC3b→C3d',{fill:CAT[0],fs:10})+ln(306,90,306,sy,BLUE,2.4)
      +T(306,126,'CR3 / CR2','mono mid f10'));
  }else{
    // 4 clean stages left to right
    s+=G('a-fade',.3,box(34,50,118,56,CAT[5],5)+Tc(93,72,'Native C3','#3A2E22',11,'mono mid','600')+T(93,92,'buried Cys–Gln','note mid f10')
      +arw(156,78,194,78,{w:1.6,blue:1})+T(175,68,'−C3a','mono mid f10')
      +box(198,50,124,56,CAT[2],5)+Tc(260,72,'Active C3b','#3A2E22',11,'mono mid','600')+T(260,92,'TED slams (<100 μs)','note mid f10')
      +ln(260,106,260,sy,BLUE,2.8)+T(268,134,'covalent ester','mono start f10')
      +arw(326,78,368,78,{w:1.5})+cut(347,70)+T(347,94,'Factor I','note mid f10')
      +box(372,50,110,56,CAT[0],5)+Tc(427,72,'iC3b','#3A2E22',11,'mono mid','600')+T(427,92,'phagocyte CR3','note mid f10')
      +ln(427,106,427,sy,BLUE,2.6)
      +arw(486,78,514,78,{w:1.5})+cut(500,70)
      +box(518,50,92,56,CAT[3],5)+Tc(564,72,'C3d','#3A2E22',11,'mono mid','600')+T(564,92,'B-cell CR2','note mid f10')
      +ln(564,106,564,sy,BLUE,2.6));
  }
  return {vb:n?slim(194):wide(196),s};
}

function scB4(n){
  const W=n?324:286, H=188, P=n?[[18,22],[18,226]]:[[22,24],[332,24]];
  let s='';
  // Left: Thin-walled Gram-negative Neisseria -> C5b-9 MAC punches outer membrane -> osmotic lysis
  {const [x,y]=P[0], cx=x+W/2;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'1. Gram-negative Neisseria','lab start f13');
    g+=membraneBand(x+18,x+W-18,y+72,12,{})+T(x+22,y+64,'exposed outer membrane','note start f10');
    g+=`<rect x="${x+18}" y="${y+92}" width="${W-36}" height="6" fill="${CAT[2]}" opacity=".7"/>`+T(x+22,y+110,'thin PG','note start f10');
    g+=membraneBand(x+18,x+W-18,y+118,12,{});
    // C5b-9 MAC cylinder punching right through outer membrane
    g+=`<rect x="${cx+10}" y="${y+54}" width="28" height="38" rx="3" fill="${CAT[4]}" stroke="${INK}" stroke-width="1.5"/>`
      +`<rect x="${cx+18}" y="${y+54}" width="12" height="38" fill="#EFE8D8"/>`
      +Tc(cx+24,y+48,'C5b–9 MAC',BLUE,10,'mono mid','600')
      +arw(cx+24,y+48,cx+24,y+96,{w:1.6,red:1});
    g+=Tc(cx,y+156,'10 nm MAC pore → direct lysis ✓',GREEN,12,'lab mid','600')
      +T(cx,y+174,'C5–C9 deficiency → Neisseria sepsis','note mid f11');
    s+=G('a-fade',.15,g);
  }
  // Right: Thick PG + capsule Gram-positive -> MAC blocked -> requires opsonophagocytosis!
  {const [x,y]=P[1], cx=x+W/2;
    let g=box(x,y,W,H,CAT[7],6)+T(x+12,y+20,'2. Gram-positive (e.g. pneumococcus)','lab start f13');
    // Thick capsule + thick 20-80 nm PG armor above cytoplasmic membrane
    g+=`<rect x="${x+18}" y="${y+44}" width="${W-36}" height="24" rx="4" fill="${CAT[3]}" opacity=".45" stroke="${INK}" stroke-dasharray="3 2"/>`
      +T(x+24,y+60,'polysaccharide capsule','note start f10');
    g+=`<rect x="${x+18}" y="${y+70}" width="${W-36}" height="34" rx="2" fill="${CAT[2]}" stroke="${INK}"/>`
      +T(x+24,y+91,'thick 20–80 nm peptidoglycan','lab start f11');
    g+=membraneBand(x+18,x+W-18,y+112,12,{});
    // MAC stranded on outer wall, blocked from membrane
    g+=`<rect x="${cx+54}" y="${y+36}" width="22" height="22" rx="2" fill="${CAT[6]}" stroke="${INK}"/>`
      +Tc(cx+65,y+51,'✕',RED,12,'mono mid','600')+Tc(cx+48,y+44,'MAC blocked',RED,10,'note end');
    g+=Tc(cx,y+154,'requires C3b + IgG phagocytosis!',BLUE,12,'lab mid','600')
      +T(cx,y+174,'C3 / splenic loss → pneumococcal sepsis','note mid f11');
    s+=G('a-fade',.5,g);
  }
  return {vb:n?slim(426):wide(224),s};
}

function scB5(n){
  const c=cards(n,[['Factor H sialic-acid check','Soluble Factor H binds host cell-surface sialic acids and glycosaminoglycans (absent on most bacteria) to evict Bb and recruit Factor I to inactivate C3b.'],
   ['CD55 (DAF) & CD46 (MCP)','Membrane CD55 accelerates decay of C4b2a and C3bBb convertases, while CD46 serves as an intrinsic host cofactor for permanent Factor I cleavage of C3b/C4b.'],
   ['CD59 (protectin) & PNH','GPI-anchored CD59 blocks C9 polymerisation into MAC. Somatic PIGA stem-cell mutations strip GPI anchors (CD55⁻CD59⁻), causing paroxysmal nocturnal haemoglobinuria (PNH).'],
   ['C1-INH & hereditary oedema','C1 esterase inhibitor restrains C1r/C1s, MASP-2 and kallikrein; C1-INH deficiency causes bradykinin-driven hereditary angioedema rather than infection.']],{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scB6(n){const c=PHG[phgSel];return explorer(n,{h:c.k,sub:'professional phagocyte lineage',rows:c.rows,note:'Complement opsonins (C3b, iC3b) and IgG work synergistically: coating a microbe with both triggers rapid zipper phagocytosis.'},{y:32});}

function scB7(n){
  const x0=n?16:28, W=n?328:584, cx=x0+W/2;
  let s=G('a-fade',.05,T(x0,22,n?'Phagolysosome: NOX2, MPO & V-ATPase':'Inside the phagolysosome: NOX2 burst, MPO bleach & V-ATPase','cname start '+(n?'f12':'f14')));
  // Outer neutrophil frame + inner phagolysosome circle
  s+=G('a-fade',.2,box(x0,36,W,172,CAT[7],8)+T(x0+12,54,'neutrophil / macrophage cytosol','note start f11'));
  const px=cx, py=124, rx=n?126:184, ry=54;
  s+=G('a-fade',.35,`<ellipse cx="${px}" cy="${py}" rx="${rx}" ry="${ry}" fill="${CAT[5]}" stroke="${INK}" stroke-width="1.6"/>`
    +rodCell2(px,py+26,42,8.5,{fill:CAT[1]})+T(px,py+44,'engulfed microbe','note mid f10'));
  // NOX2 on left top phagosome rim: NADPH -> O2.- -> H2O2 -> MPO -> HOCl
  const nx=px-(n?56:82), vx=px+(n?60:86);
  s+=G('a-fade',.55,tbox(nx,py-ry,88,'NOX2 (CYBB)',{fill:CAT[0],fs:10})
    +arw(nx,py-ry+15,nx,py-18,{w:1.5,blue:1})
    +Tc(nx,py-3,n?'O₂•⁻ → HOCl':'O₂•⁻ → H₂O₂ → HOCl',BLUE,10,'mono mid','600'));
  // V-ATPase proton pump on right rim
  s+=G('a-fade',.75,tbox(vx,py-ry,n?78:86,'V-ATPase',{fill:CAT[2],fs:10})
    +arw(vx,py-ry+15,vx,py-18,{w:1.4})+T(vx,py-3,'H⁺ + proteases','note mid f10'));
  // CGD defect tag
  s+=G('a-fade',.95,Tc(x0+12,198,n?'CYBB loss → chronic granulomatous disease':'CYBB / NOX2 loss → chronic granulomatous disease (CGD)',RED,11,'lab start'));
  return {vb:n?slim(218):wide(220),s};
}

function scB8(n){
  const c=cards(n,[['Silent efferocytosis','Macrophages clear billions of apoptotic cells daily via phosphatidylserine receptors (MerTK, TIM-4), releasing TGF-β and IL-10; C1q deficiency impairs clearance and causes monogenic lupus.'],
   ['Brain synapse pruning','Microglia use classical C1q, C4 and C3→CR3 to prune weak developing synapses (Stevens et al., Cell 2007); human C4A copy-number expansion raises schizophrenia risk (Sekar et al., Nature 2016).'],
   ['Atypical HUS & AMD','Loss-of-function Factor H variants unleash alternative-pathway vascular injury in atypical haemolytic uraemic syndrome (aHUS) and drive age-related macular degeneration (CFH Y402H).'],
   ['Clinical complement drugs','Anti-C5 antibodies (eculizumab, ravulizumab), C3 cyclic peptide pegcetacoplan and oral Factor B inhibitor iptacopan transform PNH and aHUS — requiring meningococcal vaccination first!']],{y:24});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

function scB9(n){
  const rows=[['Macrophage iNOS (NOS2)','huge NO• burst on LPS + IFN-γ','epigenetically silenced in blood MDMφ'],
   ['IC shuttle','platelets (no red-cell CR1)','erythrocyte CR1 ferries C3b to liver'],
   ['Blood neutrophil share','10–25%; lacks α-defensins & FcγRIIA','50–70%; packs HNP1–4 & FcγRIIA/IIIB'],
   ['Intracellular C3/C5','conserved complosome tweaks','CD46-driven human Th1 complosome']];
  const t=wtable(n,['Feature','Mouse','Human'],rows,n?[[10,12],[108,14],[234,15]]:[[24,22],[210,30],[435,28]],{y0:30,R:n?352:620});
  const p=para(n?16:24,t.y+14,'Two classic mouse-to-human traps: routine human blood-derived macrophages produce minimal inducible nitric oxide (iNOS) compared with mouse macrophages (though human TB granulomas express focal NOS2 in vivo), and humans clear circulating immune complexes on red-cell CR1 rather than platelets.',n?48:90,'note start f13',17,.8);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

function scB10(n){
  const t=wtable(n,['Year','Who','Milestone'],[['1882–95','Metchnikoff; Jules Bordet','phagocyte theory and heat-labile serum complement (“alexine”)'],['1903','Wright & Douglas','serum opsonins prepare bacteria for phagocytosis'],['1954','Louis Pillemer','properdin and antibody-independent alternative activation'],['1973','Bernard Babior et al.','phagocyte respiratory burst produces bactericidal superoxide'],['1977–80','Law & Levine; Tack','C3 internal thioester forms covalent ester bonds on targets'],['1996','Dempsey, Fearon et al.','C3d–CR2 co-ligation amplifies B-cell priming 1,000-fold'],['2007–16','Stevens, Barres; Sekar','C1q/C3/C4A microglial synapse pruning & schizophrenia genetics'],['2014','Diebolder, Parren et al.','surface IgG hexamerisation builds the C1q platform']],n?[[10,9],[76,14],[182,21]]:[[24,11],[115,24],[315,38]],{y0:30,R:n?352:620});
  return {vb:n?slim(t.y+8):wide(t.y+10),s:t.s};
}

const S=[
 {p:1,title:'Opsonins and engulfers',draw:scB1,text:"Soluble complement zymogens and roaming phagocytes form an indivisible partnership: complement covalently tags microbes within seconds so neutrophils and macrophages can grip, swallow and destroy them."},
 {p:1,title:'Three pathways, one C3 amplifier',draw:scB2,text:"IgG activates C1q when six Fc tails assemble into a surface hexamer (Diebolder et al., Science 2014), alongside lectin MBL/ficolin–MASP-2 and spontaneous C3(H₂O) tick-over. Regardless of trigger, the alternative Factor B/D/properdin amplification loop deposits >80% of surface C3b within minutes."},
 {p:1,title:'The C3 internal thioester & C3d bridge',draw:scB3,text:"Cleaving C3 exposes a strained Cys–Gln thioester with a <100 μs half-life, restricting covalent ester/amide bonding strictly to adjacent microbial surfaces. Factor I then trims C3b into iC3b (for phagocyte CR3) and C3d, which engages B-cell CR2 (CD21) to boost antibody priming 1,000-fold (Dempsey & Fearon, 1996)."},
 {p:2,title:'Why MAC lyses Neisseria, not pneumococcus',draw:scB4,text:"C5b–9 MAC pores puncture the exposed outer membrane of thin-walled Gram-negative Neisseria (explaining selective Neisseria sepsis in human C5–C9 deficiency), whereas thick Gram-positive peptidoglycan and capsule block MAC completely and require C3b + IgG opsonophagocytosis."},
 {p:2,title:'Host self-protection & PNH',draw:scB5,text:"Host cells stay safe behind sialic-acid-recruited Factor H, CD55, CD46 and CD59; losing GPI-linked CD55/CD59 causes paroxysmal nocturnal haemoglobinuria, dramatically reversed by complement inhibitors."},
 {p:3,title:'Professional phagocytes compared',chips:'phg',draw:scB6,text:"Compare blood-patrolling neutrophils, tissue-resident macrophages, CCR2⁺/CX3CR1⁺ monocytes and intravascular Kupffer/marginal-zone macrophages."},
 {p:3,title:'Inside the phagolysosome',draw:scB7,text:"Phagolysosomes combine V-ATPase proton pumping, NADPH oxidase (NOX2) superoxide generation, myeloperoxidase (MPO) conversion of H₂O₂ + Cl⁻ into bactericidal HOCl bleach, granule proteases and PAD4 chromatin NETosis; loss of CYBB causes chronic granulomatous disease (CGD)."},
 {p:3,title:'Efferocytosis, brain pruning & drugs',draw:scB8,text:"Beyond microbes, C1q and phagocytes clear apoptotic cells quietly and prune brain synapses, while targeted C5, C3 and Factor B inhibitors treat complement-driven diseases."},
 {p:3,title:'Mouse vs human caveats',draw:scB9,text:"Mouse macrophages mount vigorous iNOS nitric-oxide bursts and lack human FcγRIIA/IIIB, α-defensins and the erythrocyte CR1 immune-complex shuttle."},
 {p:3,title:'Primary milestones',draw:scB10,text:"From Metchnikoff and Bordet to the C3 thioester, Fearon’s C3d–CR2 bridge, synapse pruning and hexameric IgG, complement and phagocytes span infection, neurobiology and drug design."}];
const CHIPS={phg:{list:PHG.map(v=>v.k),get:()=>phgSel,set:k=>phgSel=k}};
