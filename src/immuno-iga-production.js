/*META
{"title":"How IgA Is Made","eyebrow":"Immunology · an animated primer","h1":"Making an antibody for the body's wet surfaces, and carrying it there","parts":["Where it starts","Homing and transport","Forms and species"],"foot":"Textbook level (Janeway, 9th edition, chapters 5, 10 and 12). Diagrams are schematic; quantities are rounded.","description":"Peyer's patches and M cells, T-dependent and T-independent switching to IgA, gut homing, the J chain, transport by the polymeric immunoglobulin receptor, IgA1 and IgA2, and differences between mice and people."}
META*/
const ROUTE=[
 {k:'With T-cell help',rows:[['Where','germinal centres of Peyer’s patches and mesenteric lymph nodes'],['Signals','CD40L from helper T cells, with TGF-β'],['Antibody','mutated, often of high affinity'],['Typical targets','protein antigens, including toxins and microbes at the epithelium']]},
 {k:'Without T-cell help',rows:[['Where','isolated lymphoid follicles and, probably, the lamina propria'],['Signals','BAFF and APRIL from dendritic and epithelial cells, with TGF-β'],['Antibody','few mutations, usually of lower affinity'],['Typical targets','repeated surface structures shared by many gut bacteria']]}];
let routeSel=0;
function scA1(n){return introPlate(n,{q:'The gut, airways and glands are the body’s largest exposed surfaces. How does antibody get to the outside of them?',
  belief:'B cells in gut lymphoid tissue switch to IgA, travel through the blood and settle beneath the epithelium as plasma cells. They secrete IgA in pairs, and epithelial cells carry the pairs across into the mucus. The body makes more IgA each day than all other antibody classes together.',
  items:['Peyer’s patches and M cells','Switching to IgA, with and without T cells','Homing back to the gut','Dimers and the J chain','Transport across the epithelium','IgA1, IgA2, mice and people'],
  art:(cx,cy)=>[-1,1].map(d=>`<path d="M${cx+d*16} ${cy} H${cx+d*50} M${cx+d*50} ${cy} l${d*26} -24 M${cx+d*50} ${cy} l${d*26} 24" stroke="${BLUE}" stroke-width="7" stroke-linecap="round" fill="none"/>`).join('')+`<circle cx="${cx}" cy="${cy}" r="11" fill="${CAT[2]}" stroke="${INK}"/>`+T(cx,cy+30,'J chain','note mid f12'),artH:130});}
function scA2(n){
  const N=n?{m:{x:180,y:40,w:230,t:'M cell takes up antigen|from the gut lumen',f:CAT[0]},d:{x:180,y:120,w:230,t:'dendritic cell below|presents it to T cells',f:CAT[1]},b:{x:180,y:200,w:230,t:'B cells respond in the|follicle and switch to IgA',f:CAT[2]},l:{x:180,y:280,w:230,t:'cells leave through|the lymph',f:CAT[3]}}
    :{m:{x:110,y:60,w:176,t:'M cell takes up|antigen from lumen',f:CAT[0]},d:{x:330,y:60,w:176,t:'dendritic cell below|presents it to T cells',f:CAT[1]},b:{x:530,y:60,w:172,t:'B cells respond|and switch to IgA',f:CAT[2]},l:{x:530,y:150,w:172,t:'cells leave through|the lymph',f:CAT[3]}};
  let s=G('a-fade',0,flow(N,[['m','d','',{}],['d','b','',{}],['b','l','',{}]]));
  const b=bullets(n?24:30,n?340:210,[['Peyer’s patches','Clusters of lymphoid follicles in the wall of the small intestine. Together with the appendix and isolated follicles they form the gut-associated lymphoid tissue.'],
   ['M cells','Thin epithelial cells over the follicles, with little mucus above them, that pass particles from the lumen to the immune cells beneath.'],
   ['A second sampler','Dendritic cells in the lamina propria also collect antigen and carry it to the mesenteric lymph nodes.']],n?44:88,{d0:.6,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scA3(n){const c=ROUTE[routeSel];return explorer(n,{h:c.k,sub:'route to IgA',rows:c.rows,note:'Both routes use AID and the same class-switch machinery (primer 7). TGF-β turns on transcription through the IgA constant-region genes, which directs the switch there.'},{y:32});}
function scA4(n){
  const N=n?{a:{x:180,y:40,w:240,t:'activated in gut|lymphoid tissue',f:CAT[0]},b:{x:180,y:120,w:240,t:'lymph, then thoracic duct,|then blood',f:CAT[6]},c:{x:180,y:200,w:240,t:'gut lamina propria:|IgA plasma cell',f:CAT[1]}}
    :{a:{x:110,y:60,w:170,t:'activated in gut|lymphoid tissue',f:CAT[0]},b:{x:320,y:60,w:180,t:'lymph, then thoracic|duct, then blood',f:CAT[6]},c:{x:530,y:60,w:170,t:'gut lamina propria:|IgA plasma cell',f:CAT[1]}};
  let s=G('a-fade',0,flow(N,[['a','b','',{}],['b','c','',{}]]));
  const b=bullets(n?24:30,n?260:124,[['Imprinted on the way out','Gut dendritic cells make retinoic acid from vitamin A. It makes lymphocytes express the integrin α4β7 and the chemokine receptor CCR9.'],
   ['An address in the gut wall','α4β7 binds MAdCAM-1 on gut blood vessels, and CCR9 responds to CCL25 made by the small-intestinal epithelium.'],
   ['Other surfaces','CCL28, made by several mucosal epithelia, attracts IgA plasma cells through CCR10. In lactation, cells first activated in the gut settle in the breast, so milk carries IgA against gut microbes.']],n?44:88,{d0:.6,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scA5(n){
  const x0=n?20:30,x1=n?340:610,y0=70,y1=190,mid=(x0+x1)/2;
  const cellW=(x1-x0)/3;
  let s=G('a-fade',0,[0,1,2].map(i=>box(x0+i*cellW,y0,cellW-3,y1-y0,CAT[0],6)).join('')+T(x0,y0-34,'gut lumen and mucus','note start f13')+T(x0,y1+44,'lamina propria','note start f13'));
  const dim=(x,y)=>[-1,1].map(d=>`<path d="M${x+d*3} ${y} h${d*10} l${d*8} -7 M${x+d*13} ${y} l${d*8} 7" stroke="${BLUE}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`).join('')+`<circle cx="${x}" cy="${y}" r="3.6" fill="${CAT[2]}" stroke="${INK}"/>`;
  s+=G('a-fade',.4,dim(mid,y1+36)+badge(mid+38,y1+36,1));
  s+=G('a-fade',.7,arw(mid,y1+24,mid,y1-26)+badge(mid+20,y1-12,2));
  s+=G('a-fade',1,`<circle cx="${mid}" cy="${(y0+y1)/2}" r="26" fill="#F4EFE2" stroke="${INK}"/>`+dim(mid,(y0+y1)/2)+badge(mid+38,(y0+y1)/2,3));
  s+=G('a-fade',1.3,arw(mid,y0+28,mid,y0-14)+dim(mid,y0-28)+badge(mid+38,y0-28,4));
  const b=bullets(n?24:30,y1+86,[['Secreted as a dimer','The plasma cell joins two IgA molecules with a J chain.'],
   ['Bound underneath','The dimer binds the polymeric immunoglobulin receptor (pIgR) on the base of the epithelial cell. IgM pentamers, which also have a J chain, use the same receptor.'],
   ['Carried across','The receptor and its cargo cross the cell in a vesicle. This is transcytosis.'],
   ['Released with a tag','The receptor is cut at the surface. The part left on the antibody, the secretory component, helps anchor it in mucus and protects it from digestion.']],n?44:88,{d0:1.5,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scA6(n){
  const t=wtable(n,['','IgA1','IgA2'],[['Hinge','long, with O-linked sugars','short'],['Bacterial IgA1 proteases','can cut the hinge','resistant'],['Serum','most of the IgA','a small part'],['Secretions','the larger share in the airways and upper gut','the larger share in the colon']],n?[[12,13],[122,16],[240,15]]:[[24,24],[220,28],[430,26]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'In human blood IgA is mainly a monomer made by plasma cells in the bone marrow; in secretions it is mainly a dimer made locally. Some bacteria that live on mucosal surfaces, including Neisseria gonorrhoeae, Neisseria meningitidis, Haemophilus influenzae and Streptococcus pneumoniae, make proteases that cut IgA1.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scA7(n){
  const t=wtable(n,['','Mouse','Human'],[['IgA genes','one','two: IgA1 and IgA2'],['IgA in blood','mostly dimers and larger polymers','mostly monomers'],['Route through the liver into bile','a major route: liver cells carry pIgR','minor: pIgR is on bile-duct cells, not liver cells'],['Source of much laboratory evidence','germ-free and gene-deficient mice','biopsies, secretions and people with immune deficiencies']],n?[[12,14],[122,16],[238,16]]:[[24,26],[230,28],[430,28]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Germ-free mice have very little gut IgA, and it rises when they are given gut bacteria. The microbiota is a main stimulus for IgA.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scA8(n){
  const t=wtable(n,['Year','Who','Finding'],[['1959','Heremans and colleagues','IgA purified from human serum'],['1965','Tomasi and colleagues','IgA in secretions differs from serum IgA and carries an extra component'],['1971','Craig and Cebra','Peyer’s patches are a rich source of cells that become IgA plasma cells (rabbits)'],['1984','Mostov, Friedlander and Blobel','the pIgR gene sequence shows that secretory component is part of the receptor']],n?[[10,7],[62,15],[176,22]]:[[24,8],[100,28],[320,38]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
const S=[
 {p:1,title:'Antibody for wet surfaces',draw:scA1,text:"IgA is the main antibody of mucosal surfaces and glands. It is made just beneath the epithelium and carried across it into the mucus."},
 {p:1,title:'Sampling the gut',draw:scA2,text:"Antigen from the gut lumen crosses M cells into Peyer’s patches, where dendritic cells, T cells and B cells meet. The B cells that respond there tend to switch to IgA."},
 {p:1,title:'Two routes to IgA',chips:'route',draw:scA3,text:"B cells can switch to IgA with help from T cells or without it. Pick a route to compare where it happens, the signals used, and the antibody that results."},
 {p:2,title:'Finding the way back',draw:scA4,text:"B cells activated in the gut leave through the lymph, circulate in the blood and return to the gut wall. Vitamin A, through retinoic acid, gives them the homing receptors they need."},
 {p:2,title:'Across the epithelium',draw:scA5,text:"IgA is secreted as a dimer held by a J chain. A receptor on the underside of epithelial cells carries it across, and part of that receptor stays attached as the secretory component."},
 {p:3,title:'IgA1 and IgA2',draw:scA6,text:"People have two IgA subclasses that differ mainly at the hinge. The long hinge of IgA1 can be cut by proteases from some mucosal bacteria; the short hinge of IgA2 resists them."},
 {p:3,title:'Mice and people',draw:scA7,text:"Mice have one IgA gene, mostly polymeric serum IgA, and a strong liver route into bile. People have two genes and mostly monomeric serum IgA."},
 {p:3,title:'A short history',draw:scA8,text:"IgA was purified in 1959. Over the next twenty-five years its secretory form, its origin in Peyer’s patches and its receptor were worked out."}];
const CHIPS={route:{list:ROUTE.map(v=>v.k),get:()=>routeSel,set:k=>routeSel=k}};
