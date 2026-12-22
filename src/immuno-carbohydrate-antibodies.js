/*META
{"title":"Antibodies to Carbohydrates","eyebrow":"Immunology · an animated primer","h1":"How B cells respond to sugars, and how vaccines add T-cell help","parts":["Without T cells","Who responds","Conjugate vaccines"],"foot":"Textbook level (Janeway, 9th edition, chapters 10 and 16). Diagrams are schematic. Vaccine schedules change, so check current national guidance.","description":"T-independent antigens, marginal-zone and B-1 cells, natural antibodies and blood groups, why infants respond poorly to polysaccharides, how antibodies bind sugars, and how conjugate vaccines recruit T-cell help."}
META*/
const TI=[
 {k:'TI-1',rows:[['Example','lipopolysaccharide'],['How it activates','at high dose, through a Toll-like receptor on many B cells (shown mainly in mice); at low dose, only B cells whose receptor binds it'],['Response','mostly IgM; at high dose not specific'],['Infants','can respond']]},
 {k:'TI-2',rows:[['Example','capsular polysaccharides of Streptococcus pneumoniae'],['How it activates','its repeated units cross-link many B-cell receptors at once'],['Response','IgM and some IgG; few germinal centres; little memory'],['Infants','respond poorly until about two years of age']]},
 {k:'T-dependent',rows:[['Example','proteins such as tetanus toxoid'],['How it activates','receptor binding plus help from a T cell that recognises a peptide from the antigen'],['Response','germinal centres, class switching, affinity maturation and memory'],['Infants','respond, though less strongly than older children']]}];
let tiSel=1;
function sug(x,y,k,col){let s='';for(let i=0;i<k;i++)s+=(i?ln(x+(i-1)*22+7,y,x+i*22-7,y):'')+`<polygon points="${[0,1,2,3,4,5].map(j=>FX(x+i*22+8*Math.cos(j*Math.PI/3))+','+FX(y+8*Math.sin(j*Math.PI/3))).join(' ')}" fill="${col}" stroke="${INK}"/>`;return s;}
function scC1(n){return introPlate(n,{q:'Many dangerous bacteria wear a coat of sugar. T cells mostly see peptides, so how are antibodies to that coat made?',
  belief:'Repeated sugars can switch on some B cells directly, without T-cell help. The response is quick but short-lived, and it is weak in infants. Linking the sugar to a protein brings T cells in, which is how conjugate vaccines work.',
  items:['T-dependent and T-independent antigens','Marginal-zone and B-1 cells','Natural antibodies and blood groups','How antibodies bind sugars','Why infants respond poorly','Conjugate vaccines'],
  art:(cx,cy)=>sug(cx-77,cy,8,CAT[2])+T(cx,cy+34,'a repeating polysaccharide','note mid f12'),artH:120});}
function scC2(n){const c=TI[tiSel];return explorer(n,{h:c.k,sub:'kind of antigen',rows:c.rows,note:'TI stands for thymus-independent: these antigens can raise antibody in animals that lack T cells.'},{y:32});}
function scC3(n){
  const t=wtable(n,['Cells','Where','What they add'],[['Marginal-zone B cells','spleen, next to the blood sinuses','fast IgM to microbes in blood'],['B-1 cells','mouse body cavities; the human counterpart is debated','natural IgM, renewed by self-division'],['Follicular B cells','lymph-node and spleen follicles','mainly T-dependent responses']],n?[[12,14],[122,16],[238,16]]:[[24,24],[220,30],[440,26]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'The spleen matters. People without a working spleen are at high risk of severe infection with encapsulated bacteria such as Streptococcus pneumoniae, and are offered vaccines against them.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scC4(n){
  const c=cards(n,[['Natural antibodies','Antibodies, mostly IgM, present without known infection or vaccination. Many bind common sugars on microbes, with low affinity.'],['ABO blood groups','The A and B antigens are sugars on red cells. People make IgM to the ones they lack, probably prompted by similar sugars on gut bacteria. This is why blood must be matched.'],['Alpha-gal','Most mammals carry the sugar galactose-α-1,3-galactose; people, apes and Old World monkeys do not, and people make antibody to it. It is one barrier to pig-to-human transplants.'],['Low affinity, high avidity','One sugar site usually binds weakly. IgM has ten sites, so many weak contacts together hold firmly to a repeated surface.']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scC5(n){
  const A=axes(n?60:70,40,n?276:500,n?150:170,{xr:[0,6],yr:[0,4],xt:[0,1,2,3,4,5,6],yt:[],xlab:'age in years',ylab:'antibody (schematic)'});
  let s=G('a-fade',0,A.s)+G('a-draw',.3,curve(A,x=>3/(1+Math.exp(-(x-2.6)*1.9)),{col:'#6A5B47'}))+G('a-draw',.7,curve(A,x=>3.4*(1-Math.exp(-(x+.15)/.5)),{col:BLUE}));
  s+=G('a-fade',1,T(A.px(.9),A.py(3.55),'conjugate vaccine','note start f12 halo')+T(A.px(3.1),A.py(1.5),'polysaccharide alone','note start f12 halo'));
  const b=bullets(n?24:30,n?250:270,[['The gap','Children under about two years respond poorly to pure polysaccharides. That is also when infections such as Haemophilus influenzae type b meningitis were most common.'],['Why','Their marginal-zone B cells are immature, and these antigens bring no T-cell help.'],['Adults too','Pure polysaccharide gives adults useful antibody but little memory, so later doses do not boost it well.']],n?44:88,{d0:1.2,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scC6(n){
  const N=n?{a:{x:180,y:40,w:250,t:'B cell receptor binds|the sugar part',f:CAT[0]},b:{x:180,y:120,w:250,t:'whole conjugate is taken|up; protein is digested',f:CAT[6]},c:{x:180,y:200,w:250,t:'carrier peptide shown|on MHC class II',f:CAT[2]},d:{x:180,y:280,w:250,t:'helper T cell for the|carrier gives help',f:CAT[1]}}
    :{a:{x:120,y:50,w:200,t:'B cell receptor binds|the sugar part',f:CAT[0]},b:{x:440,y:50,w:220,t:'whole conjugate is taken|up; protein is digested',f:CAT[6]},c:{x:440,y:140,w:220,t:'carrier peptide shown|on MHC class II',f:CAT[2]},d:{x:120,y:140,w:200,t:'helper T cell for the|carrier gives help',f:CAT[1]}};
  let s=G('a-fade',0,flow(N,[['a','b','',{}],['b','c','',{}],['c','d','',{}]]));
  const b=bullets(n?24:30,n?340:206,[['Linked recognition','The B cell sees the sugar and the T cell sees the protein. Help reaches the right B cell because the two are joined.'],['What help adds','Germinal centres, switching to IgG, higher affinity and memory, in infants as well as adults.'],['A second mechanism','Some T cells may recognise carrier peptides that still have sugar attached. How much this contributes is less certain.']],n?44:88,{d0:.8,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scC7(n){
  const t=wtable(n,['','Polysaccharide','Conjugate'],[['T-cell help','no','yes'],['Infants','poor response','good response'],['Memory','little','yes; boosters work'],['Carriage in nose and throat','little effect','reduced, so others are protected too'],['Limit','short-lived','only the serotypes included']],n?[[12,13],[122,15],[236,16]]:[[24,28],[250,24],[430,28]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Carrier proteins in licensed vaccines include tetanus toxoid, diphtheria toxoid and CRM197, a harmless mutant of diphtheria toxin. When some serotypes are removed by vaccination, others can become more common; this is serotype replacement.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scC8(n){
  const t=wtable(n,['Year','Who','Finding'],[['1900','Landsteiner','human blood falls into groups; now known to differ by sugars'],['1923','Heidelberger and Avery','the type-specific substance of pneumococcus is a polysaccharide'],['1929','Avery and Goebel','a sugar joined to a protein raises antibody to the sugar'],['1945','MacLeod and colleagues','pneumococcal polysaccharides protect adults in a trial'],['1987','first licensed conjugate','against Haemophilus influenzae type b'],['2000','first pneumococcal conjugate','seven serotypes, for children']],n?[[10,7],[62,15],[176,22]]:[[24,8],[100,28],[320,38]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
const S=[
 {p:1,title:'A coat of sugar',draw:scC1,text:"Bacterial capsules are chains of repeated sugars. B cells can respond to them without T cells, but the response has limits that conjugate vaccines overcome."},
 {p:1,title:'Kinds of antigen',chips:'ti',draw:scC2,text:"Antigens differ in whether B cells need T-cell help. Pick a kind to compare how it activates B cells and what response follows."},
 {p:2,title:'The cells that respond',draw:scC3,text:"Marginal-zone B cells in the spleen respond quickly to polysaccharides in the blood. In mice, B-1 cells add natural antibody."},
 {p:2,title:'Antibodies already there',draw:scC4,text:"Everyone carries antibodies to some sugars, including the blood-group antigens they lack. They bind weakly at each site but hold on through many sites at once."},
 {p:2,title:'The gap in infancy',draw:scC5,text:"Young children respond poorly to pure polysaccharides but well to conjugates. The curves are schematic."},
 {p:3,title:'How a conjugate works',draw:scC6,text:"A B cell that binds the sugar takes up the attached protein and presents its peptides. A helper T cell specific for the protein then helps the B cell make antibody to the sugar."},
 {p:3,title:'Sugar alone or joined',draw:scC7,text:"Conjugates work in infants, give memory and reduce carriage. Both kinds protect only against the serotypes they contain."},
 {p:3,title:'A short history',draw:scC8,text:"Work on pneumococcus showed that sugars can be antigens and that joining them to a protein improves the response. Licensed conjugate vaccines followed about sixty years later."}];
const CHIPS={ti:{list:TI.map(v=>v.k),get:()=>tiSel,set:k=>tiSel=k}};
