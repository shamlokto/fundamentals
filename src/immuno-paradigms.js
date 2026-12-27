/*META
{"title":"The Paradigms of Immunology","eyebrow":"Immunology · an animated primer","h1":"From clonal selection to guard immunity, discontinuity and tissue homeostasis","parts":["Classical foundations","Activation & sensing","21st-century paradigms"],"foot":"Research-grade primer (Pass 2: primary literature and theoretical immunology). Contrasts classical 1953–1998 frameworks with modern 2010–2025 paradigms.","description":"Clonal selection, acquired tolerance, MHC restriction, two-signal model, pattern recognition, danger model, guard / effector-triggered immunity, discontinuity theory, tissue-centric homeostatic immunity, and central trained immunity."}
META*/
const IDEA=[
 {k:'Clonal selection',rows:[['Claim','each lymphocyte carries a pre-existing specificity; antigen selects and expands matching clones'],['Decisive test','single cells from doubly immunised rats made antibody to only one antigen (Nossal & Lederberg, 1958); DNA rearrangement (Tonegawa, 1976)'],['Modern nuance','tonic self-reactivity is required for naive T-cell survival, and polyreactive IgA is functionally essential at mucosae']]},
 {k:'Acquired tolerance',rows:[['Claim','self-tolerance is learned developmentally rather than hard-wired in the germline'],['Decisive test','neonatal mice given donor cells accepted adult skin grafts from that donor strain only (Billingham, Brent & Medawar, 1953)'],['Modern nuance','extended by thymic mimetic cells (2022), AIRE/FEZF2, Foxp3⁺ regulatory T cells (Tregs; Nobel 2025) and gut RORγt⁺ Thetis cells']]},
 {k:'MHC restriction',rows:[['Claim','αβ T cells recognise a foreign peptide only in the groove of a self major histocompatibility complex (MHC) molecule'],['Decisive test','lymphocytic choriomeningitis virus (LCMV) killer T cells lysed only MHC-matched infected targets (Zinkernagel & Doherty, 1974); human leukocyte antigen (HLA)-A2 structure (Bjorkman & Wiley, 1987)'],['Modern nuance','complemented by monomorphic MR1 (bacterial metabolites & cancer MR1-restricted T [MR1T] cells), CD1 (lipids) and butyrophilin-sensing γδ T cells']]},
 {k:'Two signals & checkpoints',rows:[['Claim','antigen (signal 1) without costimulation (signal 2) induces anergy rather than activation'],['Decisive test','chemically fixed antigen-presenting cells (APCs) induced T-cell anergy (Jenkins & Schwartz, 1987); CTLA-4 & PD-1 checkpoints (Allison & Honjo, Nobel 2018)'],['Modern nuance','signal 2 is counterbalanced by multiple coinhibitory brakes (CTLA-4, PD-1, LAG-3, TIM-3) and TOX-driven exhaustion']]},
 {k:'PRRs & Guard (ETI)',rows:[['Claim','innate pattern-recognition receptors (PRRs) detect both conserved microbial patterns (Janeway 1989) AND pathogen biochemical interference with host targets (guard / effector-triggered immunity [ETI])'],['Decisive test','Toll-like receptor 4 (Tlr4) senses lipopolysaccharide (LPS; Poltorak/Beutler, 1998); Pyrin senses RhoA toxin inactivation and NLRP1 senses viral proteases'],['Modern nuance','guard immunity explains how hosts distinguish virulent pathogens from harmless commensals carrying identical pathogen-associated molecular patterns (PAMPs)']]},
 {k:'Discontinuity & Tissue',rows:[['Claim','immunity responds to sudden molecular/tissue discontinuity (Pradeu/Vivier 2013), while tissues themselves dictate effector class and co-opt immune cells for physiology (Medzhitov 2021)'],['Evidence','slowly emerging tumours and lifelong commensals are tolerated; microglia/complement prune brain synapses and Tregs repair muscle/fat'],['Modern nuance','reframes immunity from “warfare against foreignness” to maintenance of tissue integrity and homeostasis']]}];
let ideaSel=0;
function scP1(n){return introPlate(n,{q:'Why did “self vs non-self” fail to explain the microbiota, pregnancy, tumours and sterile injury — and what replaced it?',
  belief:'Classical immunology built six enduring pillars from 1953 to 1998. Over the past 15 years, four 21st-century frameworks — guard / effector-triggered immunity, discontinuity theory, tissue-centric homeostatic immunity and central trained immunity — have reshaped how immunologists think.',
  items:['Clonal selection & productive polyreactivity','Acquired tolerance & skin-graft proof','MHC restriction & non-classical exceptions','Two signals & checkpoint immunotherapy','PRRs, danger & guard / effector-triggered immunity','Discontinuity, tissue homeostasis & trained immunity'],
  art:(cx,cy)=>[-60,-20,20,60].map((d,i)=>`<circle cx="${cx+d}" cy="${cy-34}" r="12" fill="${CAT[i]}" stroke="${INK}"/>`).join('')+arw(cx-20,cy-16,cx-20,cy+8)+[-44,-20,4,-32,-8].map((d,i)=>`<circle cx="${cx+d}" cy="${cy+(i<3?24:46)}" r="11" fill="${CAT[1]}" stroke="${INK}"/>`).join('')+T(cx+26,cy+38,'one clone grows','note start f12'),artH:140});}
function scP2(n){const c=IDEA[ideaSel];return explorer(n,{h:c.k,sub:'organising framework of immunology',rows:c.rows,note:'Good paradigms do not get thrown away wholesale; their boundaries are mapped by the anomalies they cannot explain.'},{y:32});}
function scP3(n){
  const N=n?{a:{x:180,y:40,w:250,t:'pre-existing diverse clones|(cohesin + RAG V(D)J)',f:CAT[0]},b:{x:180,y:120,w:250,t:'antigen selects matching|receptors (tonic self needed)',f:CAT[2]},c:{x:180,y:200,w:250,t:'clonal expansion, SHM|and memory',f:CAT[1]}}
    :{a:{x:110,y:55,w:175,t:'pre-existing diverse|clones (V(D)J)',f:CAT[0]},b:{x:320,y:55,w:185,t:'antigen selects|matching receptors',f:CAT[2]},c:{x:532,y:55,w:175,t:'clonal expansion,|SHM and memory',f:CAT[1]}};
  let s=G('a-fade',0,flow(N,[['a','b','',{}],['b','c','',{}]]));
  const b=bullets(n?24:30,n?260:122,[['Overturning instruction','Pauling (1940) proposed antigen moulds antibody shape. Jerne (1955), Talmage and Burnet (1957) inverted this: receptors pre-exist and antigen selects clones.'],
   ['Decisive tests','Nossal and Lederberg (1958) isolated single antibody-forming cells in microdroplets and saw one specificity per cell; Hozumi and Tonegawa (1976) proved somatic DNA rearrangement.'],
   ['Modern nuance — productive self-reactivity','Clonal selection is not absolute “one-clone-one-ligand”: naive T cells require continuous tonic self-peptide–MHC (pMHC) signals to stay alive, and polyreactive mucosal IgA binds broad commensal glycans by design.']],n?44:88,{d0:.6,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scP4(n){
  const c=cards(n,[['Owen, 1945','Dizygotic cattle twins sharing a placental circulation kept each other’s red-cell chimerism for life without rejection.'],
   ['Burnet & Fenner, 1949','Predicted that self is not genetically encoded but learned during an early developmental window.'],
   ['Billingham, Brent & Medawar, 1953','Injecting fetal/neonatal mice with allogeneic donor cells induced lifelong donor-specific skin-graft acceptance (Nobel 1960).'],
   ['Modern resolution','We now know tolerance is both central (AIRE, FEZF2, thymic mimetic cells, B-cell receptor editing) and actively maintained throughout life by Foxp3⁺ Tregs (Nobel 2025) and gut RORγt⁺ Thetis cells.']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function graftM(cx,cy,k,coat,patch,dead){return mouse(cx,cy,k)+(patch?`<ellipse cx="${cx-3*k}" cy="${cy-3*k}" rx="${8*k}" ry="${5*k}" fill="${patch}" stroke="${INK}" ${dead?'stroke-dasharray="2 2"':''}/>`:'');}
function scPg(n){
  const D=CAT[0],E=CAT[2],k=n?1.15:1.3;
  const rows=[['Strain A cells around birth','strain A skin',D,'accepted'],['Strain A cells around birth','strain C skin',E,'rejected'],['No cells given','strain A skin',D,'rejected']];
  let s='',y=n?46:44;
  rows.forEach((r,i)=>{const inj=i<2;let g='';
    if(n){g+=T(20,y-22,r[0],'lab start f13')+mouse(86,y+16,.8)+(inj?syringe(32,y+20,22):'')
        +arw(120,y+16,164,y+16)+T(142,y+6,'adult','note mid f12')+graftM(206,y+16,k,0,r[2],r[3]==='rejected')+T(206,y+48,r[1],'note mid f12')+T(262,y+20,r[3],'lab start f13');y+=100;}
    else{g+=T(24,y+4,r[0],'lab start f14')+mouse(270,y,.8)+(inj?syringe(216,y+4,22):'')+arw(304,y,352,y)+T(328,y-9,'adult','note mid f12')+graftM(405,y,k,0,r[2],r[3]==='rejected')+T(405,y+32,r[1],'note mid f12')+T(480,y+4,r[3],'lab start f14');y+=78;}
    s+=G('a-fade',(.2+i*.5).toFixed(1),g);});
  const b=bullets(n?24:30,y+4,[['Specificity control','Accepting strain A while rejecting third-party strain C proved the mouse was not globally immunosuppressed — tolerance is antigen-specific.'],
   ['Modern reinterpretation','Ridge, Fuchs and Matzinger (1996) later showed neonatal mice are NOT intrinsically untrainable: giving donor cells with mature dendritic cells or strong adjuvants primes rejection even in newborns.'],
   ['Weaning-window echo','A parallel developmental window exists in the gut: RORγt⁺ Thetis cells peak at weaning to imprint lifelong tolerance to commensals and food.']],n?44:88,{d0:1.6,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scPm(n){
  const W=n?320:190,P=[0,1,2].map(i=>n?[20,26+i*150]:[22+i*203,26]);
  const D=[['Same strain, same virus',CAT[0],CAT[2],'killed'],['Other strain, same virus',CAT[3],CAT[2],'not killed'],['Same strain, not infected',CAT[0],CAT[6],'not killed']];
  let s='';
  P.forEach(([x,y],i)=>{const cx=x+W/2,[h,mhc,pep,out]=D[i];
    const tx=cx-46,cx2=cx+46,cy=y+56;
    let g=badge(x+10,y,i+1)+T(x+26,y+5,h,'lab start f13');
    g+=`<circle cx="${tx}" cy="${cy}" r="26" fill="${CAT[1]}" stroke="${INK}"/><circle cx="${cx2}" cy="${cy}" r="26" fill="#EFE6D2" stroke="${INK}"/>`
      +T(tx,cy+4,'T cell','note mid f12')+T(cx2+2,cy+4,'target','note mid f12')
      +box(cx2-39,cy-8,13,16,mhc,2)+`<circle cx="${cx2-41}" cy="${cy}" r="4.5" fill="${pep}" stroke="${INK}"/>`
      +`<path d="M${tx+26} ${cy} h6 l5 -7 M${tx+32} ${cy} l5 7" stroke="${INK}" stroke-width="2.2" fill="none"/>`
      +T(cx,cy+46,out,'lab mid f14');
    s+=G('a-fade',(.2+i*.4).toFixed(1),g);});
  const ky=(n?P[2][1]:26)+124,kx=n?20:24;
  s+=G('a-fade',1.4,[[CAT[0],'own MHC'],[CAT[3],'other MHC'],[CAT[2],'virus peptide'],[CAT[6],'self peptide']].map(([f,t],i)=>{const X=n?kx+(i%2)*150:kx+i*140,Y=n?ky+Math.floor(i/2)*20:ky;return (i<2?box(X,Y,12,12,f,2):`<circle cx="${X+6}" cy="${Y+6}" r="5" fill="${f}" stroke="${INK}"/>`)+T(X+18,Y+11,t,'note start f12');}).join(''));
  const p=bullets(n?24:30,ky+(n?66:46),[['The experiment','Zinkernagel and Doherty (1974; Nobel 1996) showed LCMV-specific killer T cells lyse infected targets only when host MHC matches.'],
   ['Structural proof','Townsend (1985–86) proved T cells see short viral peptides; Bjorkman and Wiley (1987) solved HLA-A2 revealing the peptide-binding groove.'],
   ['Beyond classical MHC','Unconventional T cells break strict HLA polymorphism: mucosal-associated invariant T (MAIT) and cancer-reactive MR1T cells read monomorphic MR1, invariant natural killer T (iNKT)/CD1 T cells read lipids on CD1, and γδ T cells sense butyrophilins and stress ligands directly.']],n?44:88,{d0:1.6,gap:20});
  return {vb:n?slim(p.y-4):wide(p.y-4),s:s+p.s};
}
function scP6(n){
  const t=wtable(n,['Antigen (Sig 1)','Costimulation (Sig 2)','Checkpoint brake','T-cell outcome'],[['yes','CD28–B7','none','full activation & memory'],['yes','none','none','anergy / peripheral tolerance'],['yes','CD28–B7','CTLA-4 / PD-1 / TOX','exhaustion (reversed via Tpex by anti-PD-1)']],n?[[10,10],[96,12],[184,12],[266,14]]:[[24,18],[150,20],[300,22],[455,26]],{y0:30,R:n?354:620});
  const b=bullets(n?24:30,t.y+24,[['Origins','Bretscher and Cohn (1970) proposed two signals for B cells; Lafferty and Cunningham (1975) extended it to T cells; Jenkins and Schwartz (1987) demonstrated T-cell anergy with fixed APCs.'],
   ['Checkpoint revolution (Nobel 2018)','Allison (anti-CTLA-4) and Honjo (PD-1/PD-L1) showed that releasing coinhibitory brakes unleashes durable anti-tumour immunity — mediated by expanding TCF1⁺ progenitor exhausted (Tpex) T cells.'],
   ['Clinical flip side','Blocking costimulation with CTLA4-Ig (abatacept/belatacept) treats rheumatoid arthritis and kidney transplant rejection; checkpoint blockade causes immune-related colitis, thyroiditis and myocarditis.']],n?44:88,{d0:.8,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:t.s+b.s};
}
function scP7(n){
  const t=wtable(n,['','Pattern recognition','Danger model','Guard / ETI'],[['Proponents','Janeway (1989)','Matzinger (1994)','Vance; Fontana; Medzhitov (from plant immunity)'],['Trigger','conserved microbial PAMPs (LPS, dsRNA, CpG)','host damage-associated molecular patterns (DAMPs) from necrosis (ATP, HMGB1, uric acid)','pathogen virulence activities (toxins, proteases, secretion systems)'],['Key proof','TLR4–LPS (1998), cGAS–DNA (2013)','NLRP3/uric acid, DNGR-1 F-actin (2021)','Pyrin senses RhoA inactivation; NLRP1 senses viral protease cleavage'],['Blind spot','commensals carry the same PAMPs!','fails to explain tolerance after physiological injury','requires intracellular pathogen interference']],n?[[10,10],[94,12],[182,12],[268,14]]:[[24,14],[130,22],[295,22],[460,24]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Why the gut does not attack trillions of LPS-bearing commensals: pattern recognition alone cannot tell friend from foe. Guard / effector-triggered immunity (ETI) monitors host biochemical integrity (e.g., RhoA GTPase, translation, membrane integrity), firing only when a microbe actively disrupts host cells.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scP8(n){
  const c=cards(n,[['Discontinuity theory (Pradeu & Vivier, 2013)','The immune system does not measure static “foreignness”; it responds to sudden temporal changes in molecular motifs. Slow, continuous change (commensals, fetus, slow-growing tumours) induces adaptation and tolerance; abrupt change triggers effector attack.'],
   ['Tissue-centric & homeostatic immunity (Medzhitov, 2021)','Tissues instruct immune effector class (gut vs skin vs brain) and co-opt immune modules for non-defensive physiology: complement C1q/C3 and microglia prune brain synapses, macrophages regulate iron/thermogenesis, and amphiregulin⁺ Tregs repair muscle and lung.'],
   ['Central trained immunity (Netea et al.)','Innate memory after Bacillus Calmette–Guérin (BCG) or β-glucan is not fleeting: metabolic rewiring (glycolysis, mevalonate, itaconate) deposits H3K4me3/H3K27ac epigenetic marks in bone-marrow haematopoietic stem/progenitor cells, producing hyper-responsive monocytes for months.'],
   ['Synthesis','Modern immunology replaces “self vs non-self warfare” with layered sensing of molecular patterns, biochemical virulence (guard), temporal discontinuity and tissue homeostasis.']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
const S=[
 {p:1,title:'Six pillars and four modern shifts',draw:scP1,text:"Classical paradigms solved specificity and MHC restriction, but struggled with commensals, pregnancy and sterile injury. Guard immunity, discontinuity theory, tissue homeostasis and trained immunity now complete the map."},
 {p:1,title:'Frameworks compared',chips:'idea',draw:scP2,text:"Pick a paradigm to see its core claim, decisive experiment and how 21st-century discoveries refined its boundaries."},
 {p:1,title:'Clonal selection and self-reactivity',draw:scP3,text:"Nossal, Lederberg and Tonegawa cemented clonal selection. Modern work adds a key twist: tonic self-pMHC signalling keeps naive T cells alive, and polyreactive IgA is functionally essential in the gut."},
 {p:2,title:'Acquired tolerance',draw:scP4,text:"From Owen’s chimeric cattle twins and Medawar’s neonatal skin grafts to thymic mimetic cells (2022) and Foxp3⁺ Tregs (Nobel 2025), self-tolerance is both developmentally learned and actively enforced for life."},
 {p:2,title:'The skin-graft test re-examined',draw:scPg,text:"Medawar’s 1953 experiment proved specificity of acquired tolerance. Later work showed newborns are not intrinsically tolerogenic — context (mature DCs vs tolerogenic APCs, and weaning-window Thetis cells) decides the fate."},
 {p:2,title:'MHC restriction and its exceptions',draw:scPm,text:"Zinkernagel, Doherty, Townsend and Bjorkman established peptide–MHC restriction; monomorphic MR1, CD1 and butyrophilin-sensing γδ T cells now reveal a parallel donor-unrestricted T-cell universe."},
 {p:2,title:'Two signals and checkpoint brakes',draw:scP6,text:"The two-signal model evolved into a balance of costimulators and coinhibitory checkpoints (CTLA-4, PD-1), whose blockade unleashed cancer immunotherapy by expanding TCF1⁺ progenitor exhausted T cells."},
 {p:3,title:'PRRs, danger and guard immunity',draw:scP7,text:"Because harmless commensals carry the same PAMPs as pathogens, mammals also use guard / effector-triggered immunity (Pyrin, NLRP1) — borrowed conceptually from plant immunity — to detect pathogen virulence directly."},
 {p:3,title:'21st-century paradigms',draw:scP8,text:"Discontinuity theory explains tolerance to chronic tumours and commensals; homeostatic immunity reveals complement and Tregs building brains and repairing tissue; central trained immunity writes epigenetic innate memory in bone-marrow stem cells."}];
const CHIPS={idea:{list:IDEA.map(v=>v.k),get:()=>ideaSel,set:k=>ideaSel=k}};
