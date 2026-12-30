/*META
{"title":"Pathogenic Fungi","eyebrow":"Viruses, hosts and disease · an animated primer","h1":"Eukaryotic pathogens with chitin walls, ergosterol membranes and scarce drug targets","parts":["The fungal envelope","Morphogenesis & threats","Immunity","Antifungal therapy"],"foot":"Cell-wall architecture, thermal dimorphism thresholds, C-type lectin signalling and antifungal targets follow standard clinical mycology conventions for Candida, Cryptococcus, Aspergillus and systemic dimorphic moulds.","description":"Layered chitin–glucan–mannoprotein fungal envelopes, Cryptococcus GXM capsule and melanin, thermal dimorphism versus Candida polymorphism and candidalysin, major human fungal pathogens, Dectin-1–CARD9–Th17 and CD4 immunity, and the four antifungal drug classes and resistance mechanisms."}
META*/

function yeastHyphaArt(cx,cy){
  let s='';
  // Cryptococcus-like encapsulated yeast on left, septate hypha + conidia on right
  s+=`<circle cx="${cx-44}" cy="${cy-10}" r="34" fill="${PAL.lilac}" fill-opacity=".35" stroke="#7D4A98" stroke-width="1" stroke-dasharray="3 2"/>`;
  s+=`<circle cx="${cx-44}" cy="${cy-10}" r="20" fill="${PAL.sand}" stroke="${INK}" stroke-width="1.5" class="tint"/>`;
  s+=`<circle cx="${cx-26}" cy="${cy-25}" r="10" fill="${PAL.sand}" stroke="${INK}" stroke-width="1.3" class="tint"/>`;
  s+=`<circle cx="${cx-46}" cy="${cy-8}" r="6" fill="${PAL.blue}" stroke="${INK}" stroke-width=".9"/>`;
  // Septate hypha branching right
  s+=`<path d="M${cx-4} ${cy+34} Q${cx+16} ${cy+10} ${cx+38} ${cy-14} L${cx+70} ${cy-42}" stroke="${INK}" stroke-width="11" stroke-linecap="round" fill="none"/>`;
  s+=`<path d="M${cx-4} ${cy+34} Q${cx+16} ${cy+10} ${cx+38} ${cy-14} L${cx+70} ${cy-42}" stroke="${PAL.gold}" stroke-width="8.2" stroke-linecap="round" fill="none"/>`;
  s+=`<path d="M${cx+28} ${cy-4} L${cx+68} ${cy+14}" stroke="${INK}" stroke-width="10" stroke-linecap="round" fill="none"/>`;
  s+=`<path d="M${cx+28} ${cy-4} L${cx+68} ${cy+14}" stroke="${PAL.gold}" stroke-width="7.4" stroke-linecap="round" fill="none"/>`;
  // Septa across hypha
  s+=ln(cx+8,cy+14,cx+16,cy+21,INK,1.3)+ln(cx+45,cy-28,cx+52,cy-20,INK,1.3)+ln(cx+46,cy,cx+43,cy+9,INK,1.3);
  s+=T(cx-44,cy+42,'encapsulated yeast','note mid f11')+T(cx+40,cy+42,'septate hypha','note mid f11');
  return s;
}

/* Plate 1 · Intro */
function scF1(n){
  return introPlate(n,{
    q:'How do you kill an invasive fungus without poisoning the eukaryotic host beside it?',
    belief:'Fungi share 80S ribosomes, nuclei, mitochondria and core secretory pathways with human cells, leaving far fewer selective targets than bacteria offer. Clinical mycology therefore pivots on the few structures unique to fungi: an ergosterol membrane, a chitin–glucan wall and specialised capsules or invasive hyphae.',
    items:[
      'Ergosterol membranes and chitin–glucan',
      'Cryptococcus GXM capsule and melanin',
      'Thermal dimorphism: 25 °C to 37 °C',
      'Candida hyphae and candidalysin toxin',
      'Four major human fungal threats',
      'Dectin-1, CARD9 and Th17/CD4 defence',
      'Four antifungal classes and resistance'
    ],
    art:(cx,cy)=>yeastHyphaArt(cx,cy),artH:156
  });
}

function expPlate(n,spec){
  const ex=explorer(n,spec,{y:24});
  if(!spec._note)return ex;
  const h0=+ex.vb.split(' ')[3];
  const p=para(n?16:24,h0+2,spec._note,n?42:78,'note start f13',17,.6);
  return {vb:n?slim(p.y+10):wide(p.y+12),s:ex.s+p.s};
}

/* Plate 2 · Layered fungal envelope + Cryptococcus capsule & melanin (<55 words on plate) */
function scF2(n){
  let s='';
  if(!n){
    s+=G('a-fade',0,
      T(212,24,'Core fungal cell envelope','cname mid f14')
      +`<rect x="36" y="42" width="352" height="34" rx="3" fill="${PAL.lilac}" fill-opacity=".5"/>`
      +T(212,63,'mannoproteins & β-1,6-glucan outer shield','lab mid f12')
      +`<rect x="36" y="78" width="352" height="38" rx="3" fill="${PAL.green}" fill-opacity=".55"/>`
      +T(50,101,'branched β-1,3-glucan','lab start f12')
      +`<rect x="36" y="118" width="352" height="24" rx="3" fill="${PAL.gold}" fill-opacity=".7"/>`
      +T(50,134,'chitin microfibrils','lab start f12')
      +membraneBand(36,388,154,20,{sides:['','cytoplasm'],sideX:42})
    );
    s+=G('a-pop',.3,
      [118,162,282,312].map(x=>`<polygon points="${x},156 ${x+6},164 ${x},172 ${x-6},164" fill="${PAL.ochre}" stroke="${INK}" stroke-width=".9"/>`).join('')
      +box(214,145,48,36,PAL.teal,5)+Tc(238,167,'Fks1','#3A2E22',11,'mono mid','600')
      +box(332,145,44,36,PAL.blue,5)+Tc(354,167,'Chs','#3A2E22',11,'mono mid','600')
      +arw(238,143,238,110,{blue:1})+arw(354,143,354,132)
      +T(260,196,'ergosterol (not cholesterol)','note mid f11')
    );
    s+=G('a-fade',.5,
      T(520,24,'Cryptococcus extras','cname mid f14')
      +`<circle cx="520" cy="116" r="68" fill="${PAL.lilac}" fill-opacity=".3" stroke="#7D4A98" stroke-width="1.2" stroke-dasharray="4 3"/>`
      +`<circle cx="520" cy="116" r="38" fill="#6A5B47" fill-opacity=".35" stroke="${INK}" stroke-width="2.6"/>`
      +`<circle cx="520" cy="116" r="31" fill="${PAL.sand}" stroke="${INK}" stroke-width="1.1"/>`
      +T(520,62,'GXM capsule','lab mid f12')
      +T(520,119,'melanin','mono mid f11')
      +T(520,134,'wall','note mid f11')
      +T(520,202,'blocks phagocytosis & ROS','note mid f11')
    );
    return {vb:wide(220),s};
  }
  s+=G('a-fade',0,
    T(180,22,'Core fungal cell envelope','cname mid f14')
    +`<rect x="18" y="36" width="324" height="32" rx="3" fill="${PAL.lilac}" fill-opacity=".5"/>`
    +T(180,56,'mannoproteins & β-1,6-glucan shield','lab mid f12')
    +`<rect x="18" y="70" width="324" height="34" rx="3" fill="${PAL.green}" fill-opacity=".55"/>`
    +T(28,91,'branched β-1,3-glucan','lab start f12')
    +`<rect x="18" y="106" width="324" height="24" rx="3" fill="${PAL.gold}" fill-opacity=".7"/>`
    +T(28,122,'chitin microfibrils','lab start f12')
    +membraneBand(18,342,140,20,{sides:['','cytoplasm'],sideX:24})
    +[88,126,164].map(x=>`<polygon points="${x},142 ${x+5},150 ${x},158 ${x-5},150" fill="${PAL.ochre}" stroke="${INK}" stroke-width=".9"/>`).join('')
    +box(222,132,48,34,PAL.teal,5)+Tc(246,153,'Fks1','#3A2E22',11,'mono mid','600')
    +box(288,132,44,34,PAL.blue,5)+Tc(310,153,'Chs','#3A2E22',11,'mono mid','600')
    +arw(246,130,246,98,{blue:1})+arw(310,130,310,120)
    +T(232,182,'ergosterol (not cholesterol)','note mid f11')
  );
  s+=G('a-fade',.4,
    T(180,214,'Cryptococcus neoformans extras','cname mid f14')
    +`<circle cx="104" cy="276" r="50" fill="${PAL.lilac}" fill-opacity=".3" stroke="#7D4A98" stroke-width="1.2" stroke-dasharray="4 3"/>`
    +`<circle cx="104" cy="276" r="28" fill="#6A5B47" fill-opacity=".35" stroke="${INK}" stroke-width="2.4"/>`
    +`<circle cx="104" cy="276" r="22" fill="${PAL.sand}" stroke="${INK}" stroke-width="1"/>`
    +T(104,238,'GXM','mono mid f11')+T(104,280,'yeast','note mid f11')
    +T(172,258,'GXM polysaccharide capsule','lab start f12')
    +T(172,278,'+ cell-wall melanin pigment','lab start f12')
    +T(172,298,'shield against phagocytosis & ROS','note start f11')
  );
  return {vb:slim(340),s};
}

/* Plate 3 · Thermal dimorphism: 25 °C mould -> 37 °C tissue yeast/spherule (<55 words) */
function scF3(n){
  let s='';
  const mouldArt=(cx,cy)=>`<rect x="${cx-116}" y="${cy-54}" width="232" height="114" rx="6" fill="${PAL.blue}" fill-opacity=".28"/>`
    +T(cx,cy-36,'25 °C in soil: saprophytic mould','lab mid f12')
    +`<path d="M${cx-84} ${cy+26} H${cx+80} M${cx-36} ${cy+26} L${cx-10} ${cy-6} M${cx+24} ${cy+26} L${cx+48} ${cy-8}" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"/>`
    +`<path d="M${cx-84} ${cy+26} H${cx+80} M${cx-36} ${cy+26} L${cx-10} ${cy-6} M${cx+24} ${cy+26} L${cx+48} ${cy-8}" stroke="${PAL.sand}" stroke-width="3" stroke-linecap="round" fill="none"/>`
    +[-50,0,50].map(d=>ln(cx+d,cy+22,cx+d,cy+30,INK,1.2)).join('')
    +[[-10,-14],[48,-16],[14,4],[-60,6]].map(p=>`<circle cx="${cx+p[0]}" cy="${cy+p[1]}" r="4.5" fill="${PAL.gold}" stroke="${INK}" stroke-width=".9"/>`).join('')
    +T(cx,cy+48,'septate hyphae & inhaled conidia','note mid f11');

  const yeastArt=(cx,cy)=>`<rect x="${cx-116}" y="${cy-54}" width="232" height="114" rx="6" fill="${PAL.gold}" fill-opacity=".32"/>`
    +T(cx,cy-36,'37 °C in host tissue: yeast / spherule','lab mid f12')
    // Macrophage holding Histoplasma yeasts on left
    +blob(cx-54,cy+6,38,26,PAL.sand)
    +[[-68,2],[-50,-2],[-44,12],[-60,14]].map(p=>`<circle cx="${cx+p[0]}" cy="${cy+p[1]}" r="5.5" fill="${PAL.lilac}" stroke="${INK}" stroke-width=".9"/>`).join('')
    +T(cx-54,cy+48,'Histoplasma in macrophage','note mid f10')
    // Coccidioides spherule on right
    +`<circle cx="${cx+54}" cy="${cy+6}" r="24" fill="${PAL.cream}" stroke="${INK}" stroke-width="1.5"/>`
    +[[46,-2],[58,-4],[62,8],[50,12],[54,4],[44,8]].map(p=>`<circle cx="${cx+p[0]}" cy="${cy+p[1]}" r="3.4" fill="${PAL.teal}" stroke="${INK}" stroke-width=".7"/>`).join('')
    +T(cx+54,cy+48,'Coccidioides spherule','note mid f10');

  if(!n){
    s+=G('a-fade',0,mouldArt(142,92));
    s+=G('a-fade',.3,arw(268,92,372,92,{w:2,blue:1})+T(320,76,'inhalation','lab mid f12')+T(320,112,'Drk1 sensor · 37 °C','note mid f11'));
    s+=G('a-fade',.6,yeastArt(498,92));
    s+=G('a-fade',.8,T(320,178,'True systemic dimorphs: Histoplasma, Blastomyces, Coccidioides, Paracoccidioides, Talaromyces','note mid f12'));
    return {vb:wide(198),s};
  }
  s+=G('a-fade',0,mouldArt(180,76));
  s+=G('a-fade',.3,arw(180,136,180,174,{w:2,blue:1})+T(192,158,'inhalation → 37 °C (Drk1)','note start f11'));
  s+=G('a-fade',.6,yeastArt(180,234));
  s+=G('a-fade',.8,T(180,312,'Histoplasma, Blastomyces, Coccidioides','note mid f11'));
  return {vb:slim(328),s};
}

/* Plate 4 · Candida albicans polymorphism & candidalysin (<55 words) */
function scF4(n){
  let s='';
  if(!n){
    // Epithelial cell row across bottom y=132..182
    s+=G('a-fade',0,[0,1,2,3,4].map(i=>`<rect x="${44+i*110}" y="136" width="106" height="46" rx="6" fill="${i===3?PAL.rose:PAL.sand}" fill-opacity="${i===3?.55:.7}" stroke="${INK}" stroke-width="1"/>`
      +`<ellipse cx="${97+i*110}" cy="164" rx="14" ry="8" fill="${PAL.blue}" fill-opacity=".6" stroke="${INK}" stroke-width=".8"/>`).join('')
      +T(97,198,'mucosal epithelium','note mid f11')
    );
    // 1. Commensal yeast
    s+=G('a-fade',.2,
      `<ellipse cx="96" cy="108" rx="12" ry="15" fill="${PAL.green}" stroke="${INK}" stroke-width="1.3" class="tint"/>`
      +`<circle cx="106" cy="92" r="6.5" fill="${PAL.green}" stroke="${INK}" stroke-width="1.1" class="tint"/>`
      +T(96,44,'1 · commensal yeast','lab mid f12')+T(96,60,'colonises mucosa','note mid f11')
    );
    // 2. Pseudohyphae
    s+=G('a-fade',.4,
      arw(146,104,206,104)
      +`<ellipse cx="250" cy="116" rx="9" ry="16" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.2" class="tint"/>`
      +`<ellipse cx="262" cy="90" rx="8" ry="15" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.2" class="tint" transform="rotate(18 262 90)"/>`
      +`<ellipse cx="276" cy="68" rx="7" ry="13" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.2" class="tint" transform="rotate(26 276 68)"/>`
      +T(264,34,'2 · pseudohyphae','lab mid f12')+T(264,50,'constricted necks','note mid f11')
    );
    // 3. Invasive true hypha secreting candidalysin into cell 3 (x=374..480)
    s+=G('a-fade',.6,
      arw(316,104,376,104,{blue:1})
      +`<path d="M412 68 L428 158" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`
      +`<path d="M412 68 L428 158" stroke="${PAL.gold}" stroke-width="8" stroke-linecap="round"/>`
      +ln(413,94,421,92,INK,1.2)+ln(418,120,426,118,INK,1.2)
      +`<circle cx="430" cy="162" r="10" fill="none" stroke="${RED}" stroke-width="1.8" stroke-dasharray="3 2"/>`
      +Tc(494,116,'candidalysin',RED,12,'lab start','600')
      +Tc(494,132,'(Ece1 peptide pore)',RED,11,'note start')
      +T(440,34,'3 · invasive true hypha','lab mid f12')+T(440,50,'37 °C + serum / neutral pH','note mid f11')
    );
    return {vb:wide(212),s};
  }
  // Narrow 3-column compact stage over 3 epithelial cells
  s+=G('a-fade',0,[0,1,2].map(i=>`<rect x="${18+i*109}" y="152" width="103" height="44" rx="5" fill="${i===2?PAL.rose:PAL.sand}" fill-opacity="${i===2?.55:.7}" stroke="${INK}" stroke-width="1"/>`
    +`<ellipse cx="${70+i*109}" cy="178" rx="12" ry="7" fill="${PAL.blue}" fill-opacity=".6" stroke="${INK}" stroke-width=".8"/>`).join('')
    +T(180,214,'mucosal epithelial barrier','note mid f11')
  );
  s+=G('a-fade',.2,
    T(68,32,'1 · yeast','lab mid f12')+T(68,48,'commensal','note mid f10')
    +`<ellipse cx="68" cy="122" rx="11" ry="14" fill="${PAL.green}" stroke="${INK}" stroke-width="1.3"/>`
    +`<circle cx="77" cy="107" r="6" fill="${PAL.green}" stroke="${INK}" stroke-width="1.1"/>`
  );
  s+=G('a-fade',.4,
    T(180,32,'2 · pseudohypha','lab mid f12')+T(180,48,'constricted','note mid f10')
    +`<ellipse cx="174" cy="130" rx="8" ry="14" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.2"/>`
    +`<ellipse cx="184" cy="106" rx="7" ry="13" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.2" transform="rotate(18 184 106)"/>`
    +`<ellipse cx="194" cy="84" rx="6" ry="11" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.2" transform="rotate(24 194 84)"/>`
  );
  s+=G('a-fade',.6,
    T(292,32,'3 · true hypha','lab mid f12')+T(292,48,'37 °C + serum','note mid f10')
    +`<path d="M278 78 L292 168" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`
    +`<path d="M278 78 L292 168" stroke="${PAL.gold}" stroke-width="7.4" stroke-linecap="round"/>`
    +ln(279,102,286,100,INK,1.1)+ln(283,128,290,126,INK,1.1)
    +`<circle cx="293" cy="172" r="9" fill="none" stroke="${RED}" stroke-width="1.8" stroke-dasharray="3 2"/>`
    +Tc(288,232,'candidalysin (Ece1) lyses epithelium',RED,11,'note end')
  );
  return {vb:slim(246),s};
}

/* Plate 5 · Interactive chips explorer: Four major human fungal threats */
const FUNG=[
  {k:'Candida albicans',sub:'Mucosal commensal & opportunist',
   art:(cx,cy)=>`<ellipse cx="${cx-44}" cy="${cy+4}" rx="13" ry="16" fill="${PAL.green}" stroke="${INK}" stroke-width="1.3"/>`
     +`<circle cx="${cx-33}" cy="${cy-12}" r="7" fill="${PAL.green}" stroke="${INK}" stroke-width="1.1"/>`
     +arw(cx-16,cy,cx+12,cy,{blue:1})
     +`<path d="M${cx+26} ${cy+18} L${cx+68} ${cy-18}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`
     +`<path d="M${cx+26} ${cy+18} L${cx+68} ${cy-18}" stroke="${PAL.gold}" stroke-width="7.2" stroke-linecap="round"/>`
     +`<circle cx="${cx+72}" cy="${cy-22}" r="8" fill="none" stroke="${RED}" stroke-width="1.6" stroke-dasharray="3 2"/>`,
   rows:[
     ['Reservoir','Endogenous human gut, oral and vaginal microbiota (not soil)'],
     ['Morphology','Reversible switch between budding yeast, pseudohyphae and true hyphae at 37 °C'],
     ['Virulence','Als3 adhesin/invasin, biofilms on venous catheters and candidalysin (Ece1) pore peptide'],
     ['At-risk host','Broad-spectrum antibiotics, central lines, abdominal surgery, STAT3/IL-17 defects'],
     ['First-line','Echinocandin for candidaemia; fluconazole for susceptible mucosal disease']
   ],
   note:'Unlike true thermally dimorphic moulds, C. albicans forms hyphae at 37 °C rather than converting from mould to yeast.'},
  {k:'Candida auris',sub:'Multidrug-resistant ICU coloniser',
   art:(cx,cy)=>[-36,-10,16,40].map((d,i)=>`<ellipse cx="${cx+d}" cy="${cy+(i%2?8:-6)}" rx="12" ry="15" fill="${PAL.gold}" stroke="${INK}" stroke-width="1.3"/>`
     +arw(cx+d,cy+(i%2?-8:-22),cx+d,cy+(i%2?-24:-38),{red:1})).join('')
     +Tc(cx,cy+34,'persistent skin biofilms & drug efflux',RED,11,'note mid'),
   rows:[
     ['Reservoir','Hospital surfaces, thermometers and persistent human skin colonisation'],
     ['Morphology','Haploid budding or aggregating yeast; rarely forms true invasive hyphae'],
     ['Virulence','High-salt and 42 °C thermotolerance, tenacious surface biofilms and clonal outbreaks'],
     ['At-risk host','Ventilated ICU patients with indwelling lines and prolonged antibiotic/antifungal exposure'],
     ['First-line','Echinocandin (≈90% fluconazole-resistant; pan-resistant clades require combinations)']
   ],
   note:'Distinct geographic clades carrying ERG11, CDR1 and FKS1 mutations make C. auris an urgent hospital threat.'},
  {k:'Cryptococcus neoformans',sub:'Encapsulated CNS meningitis yeast',
   art:(cx,cy)=>`<circle cx="${cx-48}" cy="${cy}" r="22" fill="${PAL.lilac}" fill-opacity=".35" stroke="#7D4A98" stroke-width="1" stroke-dasharray="3 2"/>`
     +`<circle cx="${cx-48}" cy="${cy}" r="11" fill="${PAL.sand}" stroke="${INK}" stroke-width="1.3"/>`
     +arw(cx-18,cy,cx+8,cy,{blue:1})
     +`<circle cx="${cx+52}" cy="${cy}" r="36" fill="${PAL.lilac}" fill-opacity=".35" stroke="#7D4A98" stroke-width="1.2" stroke-dasharray="3 2"/>`
     +`<circle cx="${cx+52}" cy="${cy}" r="24" fill="${PAL.sand}" stroke="${INK}" stroke-width="1.6"/>`
     +T(cx+52,cy+4,'titan','mono mid f11'),
   rows:[
     ['Reservoir','Pigeon guano, decaying wood and soil; inhaled as desiccated yeasts or basidiospores'],
     ['Morphology','Encapsulated budding yeast (5–10 µm) expanding in lungs into polyploid titan cells (>30 µm)'],
     ['Virulence','Antiphagocytic GXM capsule, laccase-made melanin (from brain catecholamines) and urease'],
     ['At-risk host','Advanced HIV (CD4 < 100 cells/µL), solid-organ transplant recipients'],
     ['First-line','Liposomal amphotericin B + flucytosine induction, then fluconazole consolidation']
   ],
   note:'Cryptococcus is intrinsically resistant to echinocandins despite encoding Fks1, leaving polyenes, 5-FC and azoles essential.'},
  {k:'Aspergillus fumigatus',sub:'Airborne angioinvasive mould',
   art:(cx,cy)=>{
     let a=`<path d="M${cx-62} ${cy+26} V${cy-4}" stroke="${INK}" stroke-width="4"/><circle cx="${cx-62}" cy="${cy-10}" r="9" fill="${PAL.teal}" stroke="${INK}" stroke-width="1.1"/>`;
     for(let i=-2;i<=2;i++)a+=`<circle cx="${cx-62+i*6}" cy="${cy-24-Math.abs(i)*2}" r="2.6" fill="${PAL.teal}" stroke="${INK}" stroke-width=".7"/>`;
     a+=`<rect x="${cx+4}" y="${cy-24}" width="84" height="48" rx="6" fill="${PAL.rose}" fill-opacity=".35"/>`;
     a+=`<path d="M${cx-10} ${cy+12} L${cx+38} ${cy} L${cx+76} ${cy-16} M${cx+38} ${cy} L${cx+76} ${cy+14}" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"/>`;
     a+=`<path d="M${cx-10} ${cy+12} L${cx+38} ${cy} L${cx+76} ${cy-16} M${cx+38} ${cy} L${cx+76} ${cy+14}" stroke="${PAL.gold}" stroke-width="3.2" stroke-linecap="round" fill="none"/>`;
     return a+T(cx+46,cy+36,'45° angioinvasive hyphae','note mid f10');
   },
   rows:[
     ['Reservoir','Compost and soil worldwide; humans inhale hundreds of 2–3 µm conidia daily'],
     ['Morphology','Septate hyphae branching dichotomously at 45° angles; DHN-melanin coats resting conidia'],
     ['Virulence','Thermotolerance to >50 °C, gliotoxin, siderophores and blood-vessel invasion (infarction)'],
     ['At-risk host','Prolonged neutropenia (leukaemia/HSCT), chronic granulomatous disease, high-dose steroids'],
     ['First-line','Voriconazole or isavuconazole (agricultural TR34/L98H CYP51A resistance is rising)']
   ],
   note:'Healthy alveolar macrophages and neutrophils clear conidia daily; neutropenia lets hyphae invade blood vessels.'}
];
let fungSel=0;
function scF5(n){
  const c=FUNG[fungSel];
  return expPlate(n,{h:c.k,sub:c.sub,art:c.art,artH:86,rows:c.rows,_note:c.note});
}

/* Plate 6 · Antifungal immunity: Dectin-1 -> Syk -> CARD9 -> IL-17 / Th17 + neutrophils (<55 words) */
function scF6(n){
  const N=n?{
    bg:{x:180,y:34,w:210,t:'exposed β-1,3-glucan',f:PAL.green},
    dc:{x:180,y:98,w:210,t:'Dectin-1 → Syk kinase',sub:'myeloid C-type lectin',f:PAL.teal},
    c9:{x:180,y:168,w:210,t:'CARD9–BCL10–MALT1',sub:'NF-κB · IL-23 & IL-1β',f:PAL.lilac},
    th:{x:94,y:248,w:156,t:'Th17 (STAT3)|IL-17 & IL-22',f:PAL.blue},
    pmn:{x:268,y:248,w:156,t:'neutrophils|ROS & NETs',f:PAL.gold}
  }:{
    bg:{x:96,y:96,w:146,t:'exposed|β-1,3-glucan',f:PAL.green},
    dc:{x:262,y:96,w:142,t:'Dectin-1|→ Syk kinase',f:PAL.teal},
    c9:{x:428,y:96,w:152,t:'CARD9–BCL10|–MALT1 hub',sub:'IL-23, IL-6, IL-1β',f:PAL.lilac},
    th:{x:316,y:208,w:184,t:'Th17 (STAT3)|IL-17 & IL-22 peptides',f:PAL.blue},
    pmn:{x:532,y:208,w:164,t:'neutrophils|NADPH ROS & NETs',f:PAL.gold}
  };
  const E=n?[
    ['bg','dc',''],['dc','c9',''],['c9','th','',{blue:1}],['c9','pmn',''],['th','pmn','',{blue:1}]
  ]:[
    ['bg','dc',''],['dc','c9',''],['c9','th','',{blue:1}],['c9','pmn',''],['th','pmn','CXCL8',{blue:1,side:1}]
  ];
  let s=G('a-fade',0,flow(N,E));
  const p=para(n?18:24,n?298:264,'Parallel arm: CD4⁺ Th1 IFN-γ licenses macrophages to kill intracellular Cryptococcus and Histoplasma.',n?44:82,'note start f12',16,.5);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:s+p.s};
}

/* Plate 7 · Host immune defects mapped to specific fungal syndromes */
function scF7(n){
  const rows=[
    ['CARD9 loss','broken Dectin-1 → NF-κB relay','spontaneous CNS candidiasis & deep dermatophytosis'],
    ['STAT3 / IL-17','missing Th17 mucosal defence','chronic mucocutaneous candidiasis (skin, nails, thrush)'],
    ['CD4⁺ loss (HIV)','no Th1 IFN-γ macrophage licensing','Cryptococcus meningitis, Pneumocystis pneumonia, Histoplasma'],
    ['Neutropenia / CGD','no hyphal phagocytosis or NADPH ROS','angioinvasive Aspergillus fumigatus & candidaemia']
  ];
  const t=wtable(n,n?['Defect','Broken arm','Syndrome']:['Host defect','Broken arm','Signature fungal syndrome'],rows,
    n?[[12,12],[106,15],[218,16]]:[[24,18],[184,26],[376,32]],{y0:30,R:n?346:616});
  const p=para(n?16:24,t.y+12,'Clinical human genetics cleanly separates mucosal from systemic antifungal immunity: IL-17 pathway defects cause superficial Candida disease without bloodstream invasion, whereas neutropenia or CD4 depletion unleashes fatal invasive moulds or encapsulated yeasts.',n?44:82,'note start f13',17,.5);
  return {vb:n?slim(p.y+8):wide(p.y+10),s:t.s+p.s};
}

/* Plate 8 · The four systemic antifungal drug classes on the fungal cell (<55 words) */
function scF8(n){
  let s='';
  if(!n){
    // Fungal cell layers across middle
    s+=G('a-fade',0,
      `<rect x="130" y="54" width="380" height="32" rx="4" fill="${PAL.green}" fill-opacity=".5"/>`
      +T(320,74,'β-1,3-glucan cell wall','lab mid f12')
      +membraneBand(130,510,104,22,{sides:['',''],sideX:136})
      +box(200,96,60,38,PAL.teal,5)+Tc(230,119,'Fks1','#3A2E22',12,'mono mid','600')
      +[328,350,372].map(x=>`<polygon points="${x},107 ${x+6},115 ${x},123 ${x-6},115" fill="${PAL.ochre}" stroke="${INK}" stroke-width="1"/>`).join('')
      +T(350,142,'ergosterol','lab mid f11')
      +box(157,174,112,34,PAL.gold,4)+Tc(213,195,'Erg11 (CYP51)','#3A2E22',11,'mono mid','600')
      +box(371,174,128,34,PAL.lilac,4)+Tc(435,195,'Fcy1: 5-FC→5-FU','#3A2E22',11,'mono mid','600')
      +T(435,224,'blocks RNA & DNA','note mid f11')
    );
    // Four red inhibitions clear of every other arrow/text
    s+=G('a-fade',.4,
      arw(230,94,230,80,{blue:1})
      +inh(112,115,194,115)+Tc(106,112,'echinocandins',RED,11,'note end')+Tc(106,126,'(caspofungin)',RED,10,'note end')
      +inh(456,34,364,102)+Tc(462,34,'polyenes (amphotericin B)',RED,11,'note start')+Tc(462,48,'ergosterol sponge & pores',RED,10,'note start')
      +inh(112,191,158,191)+Tc(106,188,'azoles',RED,11,'note end')+Tc(106,202,'(fluconazole)',RED,10,'note end')
      +inh(532,191,498,191)+Tc(538,188,'flucytosine',RED,11,'note start')+Tc(538,202,'(5-FC prodrug)',RED,10,'note start')
    );
    return {vb:wide(242),s};
  }
  // Narrow clean 4-row target schematic
  const rows=[
    [48,'echinocandins','Fks1 synthase','β-1,3-glucan wall lysis',PAL.teal],
    [104,'amphotericin B','ergosterol','sterol sponge & pores',PAL.ochre],
    [160,'azoles','Erg11 (CYP51)','blocks ergosterol synthesis',PAL.gold],
    [216,'flucytosine','Fcy1 → 5-FU','blocks fungal RNA & DNA',PAL.lilac]
  ];
  rows.forEach((r,i)=>{
    const y=r[0];
    s+=G('a-fade',(i*.2).toFixed(1),
      Tc(18,y+4,r[1],RED,11,'note start')
      +inh(118,y,154,y)
      +box(160,y-15,118,30,r[4],4)+Tc(219,y+4,r[2],'#3A2E22',11,'mono mid','600')
      +T(219,y+29,r[3],'note mid f10')
    );
  });
  return {vb:slim(264),s};
}

/* Plate 9 · Ergosterol biosynthesis & toxic methyl-sterol trap (<55 words) */
function scF9(n){
  const N=n?{
    ac:{x:180,y:34,w:186,t:'acetyl-CoA → squalene',f:PAL.sand},
    la:{x:180,y:106,w:170,t:'lanosterol',sub:'Erg1 epoxidase step',f:PAL.gold},
    er:{x:94,y:190,w:152,t:'ergosterol',sub:'membrane sterol',f:PAL.ochre},
    tx:{x:268,y:190,w:152,t:'14α-methyl-diol',sub:'Erg3 toxic sterol',f:PAL.rose}
  }:{
    ac:{x:98,y:92,w:146,t:'acetyl-CoA|→ squalene',f:PAL.sand},
    la:{x:288,y:92,w:136,t:'lanosterol',f:PAL.gold},
    er:{x:516,y:58,w:160,t:'ergosterol',sub:'healthy membrane',f:PAL.ochre},
    tx:{x:516,y:148,w:168,t:'14α-methyl-3,6-diol',sub:'Erg3 toxic arrest',f:PAL.rose}
  };
  const E=n?[
    ['ac','la','Erg1'],['la','er','Erg11',{blue:1}],['la','tx','Erg3 shunt',{red:1}]
  ]:[
    ['ac','la','Erg1',{side:-1}],['la','er','Erg11 (CYP51)',{blue:1,side:-1}],['la','tx','Erg3 bypass',{red:1,side:1}]
  ];
  let s=G('a-fade',0,flow(N,E));
  if(!n){
    s+=G('a-fade',.4,
      Tc(192,138,'terbinafine ⊣ Erg1',RED,11,'note mid')
      +Tc(396,34,'azoles ⊣ Erg11',RED,11,'note mid')
      +Tc(516,106,'amphotericin B ⊣ ergosterol',RED,11,'note mid')
    );
    return {vb:wide(194),s};
  }
  s+=G('a-fade',.4,
    Tc(22,72,'terbinafine ⊣ Erg1',RED,11,'note start')
    +Tc(94,234,'azoles ⊣ Erg11',RED,11,'note mid')
    +Tc(180,254,'amphotericin B ⊣ membrane ergosterol',RED,11,'note mid')
  );
  return {vb:slim(272),s};
}

/* Plate 10 · Antifungal resistance mechanisms */
function scF10(n){
  const items=[
    ['Azole efflux (CDR1, MDR1)','Gain-of-function mutations in Tac1 or Mrr1 transcription factors overexpress ABC (Cdr1/Cdr2) and MFS (Mdr1) efflux pumps, lowering intracellular fluconazole concentrations in C. albicans and C. auris.'],
    ['Target alteration (ERG11, CYP51A)','Point mutations in the Erg11 active site weaken azole binding, while ERG11 gene amplification or agricultural TR34/L98H promoter-tandem repeats in A. fumigatus CYP51A confer pan-azole resistance.'],
    ['Echinocandin FKS1 hotspots','Amino-acid substitutions in two conserved hotspot regions of Fks1 (or Fks2 in Nakaseomyces glabratus) raise echinocandin MICs dramatically across Candida species.'],
    ['Flucytosine salvage loss','Single-step loss of cytosine permease (Fcy2), cytosine deaminase (Fcy1) or uracil phosphoribosyltransferase (Fur1) causes rapid resistance during monotherapy, so 5-FC is always paired with amphotericin B.']
  ];
  const c=cards(n,items,{y:20});
  return {vb:n?slim(c.y+6):wide(c.y+8),s:c.s};
}

const S=[
  {p:1,title:'Why fungi are hard to treat',draw:scF1,text:"Because fungi are fellow eukaryotes with 80S ribosomes, histone-wrapped chromatin and ER–Golgi secretion, most broad cytotoxic drugs harm human cells too. Selective antifungal therapy and innate immunity both focus on the fungal envelope: ergosterol in the membrane and chitin plus β-glucans in the wall."},
  {p:1,title:'The layered fungal envelope',draw:scF2,text:"Above an ergosterol-rich plasma membrane, transmembrane Chs and Fks1 synthases extrude load-bearing chitin microfibrils and a branched β-1,3-glucan scaffold, capped by β-1,6-glucan and glycosylated mannoproteins that mask inner glucan from immune sensors. Cryptococcus neoformans adds cell-wall melanin and a thick glucuronoxylomannan (GXM) polysaccharide capsule that blocks phagocytosis."},
  {p:2,title:'Thermal dimorphism',draw:scF3,text:"True systemic dimorphic pathogens — Histoplasma, Blastomyces, Coccidioides, Paracoccidioides and Talaromyces marneffei — grow as saprophytic septate moulds at 25 °C in soil and release infectious conidia. Once inhaled into a 37 °C lung, histidine-kinase sensors such as Drk1 reprogramme them into budding tissue yeasts (or endospore-filled Coccidioides spherules) able to cause disease in immunocompetent hosts."},
  {p:2,title:'Candida polymorphism and candidalysin',draw:scF4,text:"Candida albicans obeys the opposite temperature rule: it colonises warm mucosal surfaces as a budding yeast and elongates at 37 °C in serum or neutral pH into pseudohyphae and true parallel-walled hyphae. Invasive hyphae express the ECE1 polypeptide, processed by Kex2 protease into candidalysin — an amphipathic pore-forming peptide toxin that damages host epithelial membranes."},
  {p:2,title:'Four major human fungal threats',chips:'fungi',draw:scF5,text:"Most lethal human mycoses come from four genera. Compare mucosal-commensal Candida albicans, hospital-adapted multidrug-resistant Candida auris, encapsulated Cryptococcus neoformans (with its polyploid titan cells and tropism for the central nervous system) and airborne angioinvasive Aspergillus fumigatus."},
  {p:3,title:'Sensing β-glucan: Dectin-1 to Th17',draw:scF6,text:"When fungal growth or drug damage exposes inner β-1,3-glucan, myeloid C-type lectin Dectin-1 phosphorylates its hemITAM motif to recruit Syk kinase and assemble the CARD9–BCL10–MALT1 complex. The resulting cytokines polarise STAT3-dependent Th17 cells (IL-17 and IL-22) for mucosal barrier defence and recruit neutrophils that destroy hyphae with NADPH-oxidase ROS and NETs."},
  {p:3,title:'Host defects and fungal syndromes',draw:scF7,text:"Specific immune lesions unmask specific fungi. Inherited CARD9 deficiency causes invasive CNS candidiasis; STAT3 or IL-17 blockade causes chronic mucocutaneous candidiasis; CD4⁺ T-cell depletion in HIV unleashes Cryptococcus meningitis and Pneumocystis pneumonia; and prolonged neutropenia or chronic granulomatous disease invites angioinvasive Aspergillus."},
  {p:4,title:'Where the four drug classes strike',draw:scF8,text:"Only four systemic drug classes dominate clinical treatment. Echinocandins non-competitively inhibit Fks1 β-1,3-glucan synthase; polyenes (amphotericin B) extract ergosterol into extramembranous sterol sponges and form membrane pores; azoles inhibit CYP51 (Erg11); and flucytosine (5-FC) is deaminated selectively inside fungi by Fcy1 into 5-fluorouracil to poison RNA and thymidylate synthesis."},
  {p:4,title:'Ergosterol synthesis and toxic sterols',draw:scF9,text:"Ergosterol biosynthesis offers two sequential targets: allylamines such as terbinafine inhibit Erg1 (squalene epoxidase) in dermatophytes, whereas triazoles inhibit the cytochrome P450 Erg11 (lanosterol 14α-demethylase). Blocking Erg11 both depletes ergosterol and diverts precursors through Erg3 into toxic 14α-methyl-3,6-diol; cross-inhibition of human liver CYPs explains azole drug interactions."},
  {p:4,title:'Antifungal resistance',draw:scF10,text:"Because systemic classes are so few, resistance quickly narrows clinical options. Fungi evade azoles through CDR1/MDR1 efflux pumps and ERG11 or agricultural CYP51A mutations, evade echinocandins via FKS1 hotspot substitutions, and lose 5-FC salvage enzymes within days if flucytosine is given alone — pathways that converge in pan-resistant Candida auris."}
];
const CHIPS={fungi:{list:FUNG.map(f=>f.k),get:()=>fungSel,set:k=>fungSel=k}};
