/*META
{"title":"Oral Vaccines","eyebrow":"Immunology · an animated primer","h1":"Vaccines that are swallowed, and the idea of vaccines in food","parts":["Why and why not","Vaccines in use","Plants and food"],"foot":"Textbook level (Janeway, 9th edition, chapters 12 and 16), with public information on licensed products. Products and recommendations change, so check current national guidance.","description":"Why mucosal vaccination is attractive and difficult, licensed oral vaccines against polio, rotavirus, cholera and typhoid, why they work less well in some places, plant-made vaccines, and how mucosal protection is measured."}
META*/
const OV=[
 {k:'Polio (Sabin)',rows:[['Type','live attenuated virus, given as drops'],['Strengths','cheap, easy to give, raises gut immunity and so reduces spread'],['Limits','very rarely the vaccine virus regains the ability to cause paralysis, and where vaccination coverage is low it can spread between people; many countries now use the injected vaccine'],['Status','central to the near-eradication of polio']]},
 {k:'Rotavirus',rows:[['Type','live attenuated virus, given to young infants'],['Strengths','large falls in severe diarrhoea and hospital admissions'],['Limits','less effective in low-income countries; a small added risk of intussusception'],['Status','in many national programmes since 2006']]},
 {k:'Cholera',rows:[['Type','killed whole bacteria, some with cholera toxin B subunit; one live vaccine'],['Strengths','useful in outbreaks; vaccinated communities also protect others'],['Limits','protection fades over a few years and is weaker in young children'],['Status','a global stockpile is kept for outbreaks']]},
 {k:'Typhoid (Ty21a)',rows:[['Type','live attenuated bacteria in capsules'],['Strengths','no injection; protection for several years'],['Limits','several doses; not for young children or people with weak immune systems'],['Status','mostly for travellers; injected conjugate vaccines are used in programmes']]}];
let ovSel=0;
function scO1(n){return introPlate(n,{q:'Most infections enter through a mucosal surface. Why are most vaccines still injected?',
  belief:'A vaccine given by mouth can raise IgA and T cells in the gut, where they are needed, and it needs no needle. But it must survive digestion, cross the epithelium and overcome the gut’s habit of tolerance. Only a few have succeeded.',
  items:['Injected and oral vaccines compared','Four barriers to oral delivery','Licensed oral vaccines','Why results differ between places','Plant-made and edible vaccines','Measuring protection'],
  art:(cx,cy)=>`<path d="M${cx-14} ${cy-44} q14 -22 14 -22 q0 0 14 22 a14 14 0 1 1 -28 0" fill="${CAT[0]}" stroke="${INK}"/>`+`<path d="M${cx-46} ${cy+2} h92 l-10 34 h-72 z" fill="${CAT[2]}" stroke="${INK}"/>`,artH:140});}
function scO2(n){
  const t=wtable(n,['','Injected','Oral'],[['Antibody in blood','strong, mostly IgG','weaker, varies'],['Secretory IgA in gut','little, if not primed by infection','yes'],['Delivery','trained staff, needles, waste','drops, drinks or capsules'],['Dose','small and known','larger; the amount absorbed varies'],['Main risk of failure','little effect at the mucosa','digestion or tolerance']],n?[[12,14],[122,16],[242,15]]:[[24,26],[220,30],[440,28]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
function scOd(n){
  const N=n?{a:{x:120,y:40,w:200,t:'swallowed',f:CAT[7]},b:{x:120,y:125,w:200,t:'stomach',f:CAT[2]},c:{x:120,y:210,w:200,t:'small intestine:|mucus, epithelium',f:CAT[0]},d:{x:120,y:300,w:200,t:'Peyer’s patch:|T and B cells',f:CAT[1]},e:{x:120,y:390,w:200,t:'IgA plasma cells|in the gut wall',f:CAT[3]}}
    :{a:{x:76,y:60,w:110,t:'swallowed',f:CAT[7]},b:{x:252,y:60,w:110,t:'stomach',f:CAT[2]},c:{x:486,y:60,w:190,t:'small intestine:|mucus, epithelium',f:CAT[0]},d:{x:486,y:165,w:190,t:'Peyer’s patch:|T and B cells',f:CAT[1]},e:{x:190,y:165,w:190,t:'IgA plasma cells|in the gut wall',f:CAT[3]}};
  let s=G('a-fade',0,flow(N,[['a','b','',{}],['b','c','',{}],['c','d','',{}],['d','e','',{}]]));
  const B=n?[[236,125],[236,210],[236,292],[236,312]]:[[216,96],[500,24],[404,206],[494,206]];
  s+=G('a-fade',.8,B.map((b,i)=>badge(b[0],b[1],i+1)).join('')
    +['digestion','uptake','tolerance','adjuvant'].map((t,i)=>T(B[i][0]+14,B[i][1]+4,t,'note start f13')).join(''));
  const p=para(n?16:24,n?446:246,'Live vaccines manage most of this journey by themselves, though many need a buffer or coated capsule to survive the stomach. A purified protein needs help at every numbered step, which the next plate explains.',n?50:92,'note start f13',17,1.2);
  return {vb:n?slim(p.y+6):wide(p.y+6),s:s+p.s};
}
function scO3(n){
  const c=cards(n,[['Digestion','Stomach acid and enzymes destroy most proteins. Oral vaccines are given with a buffer, in coated capsules, or as microbes that survive.'],['Uptake','Little intact protein crosses the epithelium. Live microbes reach lymphoid tissue by themselves.'],['Tolerance','A harmless protein in the gut tends to cause tolerance, not immunity. The vaccine must also carry signals that the innate system recognises.'],['Adjuvants','Cholera toxin and its relatives are powerful mucosal adjuvants in animals but too toxic for people. The non-toxic B subunit is safe but a weaker adjuvant.']],{y:24,num:1});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scO4(n){const c=OV[ovSel];return explorer(n,{h:c.k,sub:'licensed oral vaccine',rows:c.rows,note:'Most licensed oral vaccines are live attenuated or whole killed microbes. None is a purified protein on its own.'},{y:32});}
function scO5(n){
  const h=hbars(n,n?10:20,50,n?340:590,[['high income',85,CAT[0],'about 85–90%'],['low income',50,CAT[2],'about 50%']],{max:100,lw:n?96:130,vw:n?90:110,bh:22,gap:14});
  let s=T(n?16:24,30,'Protection against severe rotavirus disease, rounded','note start '+(n?'f12':'f13'))+h.s;
  const b=bullets(n?24:30,h.y+34,[['The pattern','Oral polio, rotavirus and cholera vaccines all tend to work less well in low-income settings.'],['Likely reasons','Maternal antibody in blood and milk, other gut infections, undernutrition, and gut damage from repeated infection. No single cause explains it.'],['Still worth it','Where disease is common, a less effective vaccine can prevent more deaths than a highly effective one where disease is rare.']],n?44:88,{d0:.6,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scO6(n){
  const c=cards(n,[['The idea','In the 1990s researchers proposed growing vaccine proteins in food plants, to be eaten locally without cold storage.'],['What was shown','Volunteers who ate raw potato containing a bacterial toxin subunit made antibodies to it (1998). Small trials with other antigens followed.'],['What went wrong','The dose varied between plants, cooking destroyed many antigens, tolerance was a worry, and the plants had to be kept apart from the food supply.'],['Where it stands','No edible plant vaccine is licensed for people. Plants are now used more as factories: the protein is purified and given as a measured dose. A plant-made COVID-19 vaccine, given by injection, was approved in Canada in 2022 and discontinued in 2023 when its maker closed.']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scO7(n){
  const t=wtable(n,['Measure','What it tells you','Limits'],[['IgA in stool or saliva','antibody at the surface','varies through the day; hard to standardise'],['IgA-secreting cells in blood about a week after the dose','cells on their way to the gut','brief window'],['Antibody in blood','easy to measure and compare','may not reflect the gut'],['Shedding after a dose of oral polio vaccine','whether the gut blocks infection','only for some vaccines'],['Protection in trials','the outcome that matters','slow and costly']],n?[[12,17],[134,15],[244,15]]:[[24,34],[290,26],[470,22]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
function scO8(n){
  const t=wtable(n,['Year','Event','Why it matters'],[['1961–62','Sabin’s oral polio vaccine licensed','mass vaccination with drops'],['1980s','Ty21a typhoid vaccine licensed','a live oral bacterial vaccine'],['1992','Mason, Lam and Arntzen','hepatitis B surface antigen made in tobacco plants'],['1998','Tacket and colleagues','first human trial of an edible plant vaccine'],['2006','two rotavirus vaccines licensed widely','large falls in severe disease'],['2013','oral cholera vaccine stockpile','supply for outbreaks']],n?[[10,8],[70,15],[184,21]]:[[24,10],[110,34],[370,32]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
const S=[
 {p:1,title:'By mouth',draw:scO1,text:"An oral vaccine could protect the gut directly and be given without needles. Digestion and tolerance make that hard, and only a few oral vaccines are in use."},
 {p:1,title:'Injected or oral',draw:scO2,text:"Injected vaccines raise antibody in the blood; oral vaccines can also raise secretory IgA in the gut. Each has practical strengths and limits."},
 {p:1,title:'The journey',draw:scOd,text:"A swallowed vaccine passes the stomach, crosses the lining of the small intestine and reaches a Peyer’s patch. The numbers mark the four places where it can fail."},
 {p:1,title:'Four barriers',draw:scO3,text:"Each barrier has shaped how oral vaccines are made. Buffers, capsules, live microbes and mucosal adjuvants are answers to particular problems."},
 {p:2,title:'Vaccines you swallow',chips:'ov',draw:scO4,text:"Several oral vaccines are licensed. Pick one to compare its type, strengths and limits."},
 {p:2,title:'The same vaccine, different places',draw:scO5,text:"Oral vaccines often protect less well in low-income settings. The reasons are mixed, and the vaccines still prevent many deaths there."},
 {p:3,title:'Vaccines in plants',draw:scO6,text:"Edible vaccines were a hopeful idea of the 1990s. Early trials raised antibody, but dose control, tolerance and regulation stood in the way, and plants are now used mainly to make proteins for purification."},
 {p:3,title:'Measuring protection',draw:scO7,text:"Protection at a mucosal surface is harder to measure than antibody in blood. Several methods are used, and none is perfect."},
 {p:3,title:'A short history',draw:scO8,text:"Oral polio vaccine showed that a swallowed vaccine could change the course of a disease. Oral typhoid, rotavirus and cholera vaccines followed, while edible plant vaccines stayed experimental."}];
const CHIPS={ov:{list:OV.map(v=>v.k),get:()=>ovSel,set:k=>ovSel=k}};
