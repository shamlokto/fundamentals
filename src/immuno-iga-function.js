/*META
{"title":"What IgA Does","eyebrow":"Immunology · an animated primer","h1":"Keeping microbes at a distance without a fight","parts":["At the surface","The microbiota","When it is missing"],"foot":"Textbook level (Janeway, 9th edition, chapters 10, 12 and 13). Drawings are schematic; frequencies are rounded and vary between populations.","description":"Neutralisation, immune exclusion and enchained growth, why IgA causes little inflammation, coating of the microbiota, IgA in breast milk, and selective IgA deficiency."}
META*/
const JOB=[
 {k:'Neutralise',rows:[['What happens','IgA covers the part of a toxin or microbe that binds to host cells'],['Result','the toxin or microbe cannot attach or enter'],['Where','in the mucus, and inside epithelial cells as IgA passes through them'],['Example','antibody to cholera toxin blocks its binding to the gut lining']]},
 {k:'Exclude',rows:[['What happens','IgA links microbes into clumps and holds them in mucus'],['Result','clumps are moved on by the flow of mucus and gut contents'],['Where','in the lumen and the outer mucus layer'],['Name','immune exclusion']]},
 {k:'Enchain growth',rows:[['What happens','IgA holds daughter bacteria together as they divide'],['Result','clones grow as clumps that are cleared together'],['Where','in the gut lumen'],['Evidence','shown in mice given an oral vaccine against Salmonella (2017)']]},
 {k:'Return antigen',rows:[['What happens','IgA in the lamina propria binds antigen that has got through, and pIgR carries both back out'],['Result','antigen is removed from the tissue without inflammation'],['Where','across the epithelium'],['Also','IgA–antigen complexes can be taken up by M cells and sampled again']]}];
let jobSel=0;
function dimF(x,y,a=0){return `<g transform="rotate(${a} ${x} ${y})">`+[-1,1].map(d=>`<path d="M${x+d*3} ${y} h${d*8} l${d*7} -6 M${x+d*11} ${y} l${d*7} 6" stroke="${BLUE}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join('')+`<circle cx="${x}" cy="${y}" r="3" fill="${CAT[2]}" stroke="${INK}"/></g>`;}
function scF1(n){return introPlate(n,{q:'The gut holds trillions of bacteria. How can antibody control them without inflaming the gut wall?',
  belief:'IgA works mostly outside the tissues. It blocks attachment, clumps microbes and helps mucus carry them away. It activates complement poorly, so it does this with little inflammation.',
  items:['Four jobs at the surface','Why IgA is a quiet antibody','IgA and the microbiota','Breast milk','Selective IgA deficiency','A short history'],
  art:(cx,cy)=>[[-34,-8,20],[34,-6,-20],[0,26,90]].map(([x,y,a])=>blob(cx+x*1.7,cy+y*1.2,20,9,CAT[1])).join('')+dimF(cx,cy-8)+dimF(cx-26,cy+16,55)+dimF(cx+26,cy+16,-55),artH:130});}
function scF2(n){const c=JOB[jobSel];return explorer(n,{h:c.k,sub:'a job of secretory IgA',rows:c.rows,note:'These jobs overlap: the same antibody can block attachment and hold bacteria together.'},{y:32});}
function scFd(n){
  const W=n?320:190,H=150,P=[0,1,2].map(i=>n?[20,24+i*216]:[22+i*203,24]);
  const heads=['Block attachment','Clump','Enchain'],caps=['IgA covers the parts of a toxin or microbe that would bind to the cell.','IgA links microbes that meet. Mucus carries the clump away.','Daughter cells stay tied together as they divide, so one clone moves as one clump.'];
  let s='';
  P.forEach(([x,y],i)=>{const cx=x+W/2,cells=[0,1,2,3].map(k=>box(FX(x+8+k*(W-16)/4),y+H-30,FX((W-16)/4-3),30,CAT[0],4)).join('');
    let g=badge(x+10,y+2,i+1)+T(x+26,y+7,heads[i],'lab start f14')+cells;
    if(i===0)g+=rodCell2(cx,y+64,44,11,{fill:CAT[1]})+dimF(cx-38,y+64)+dimF(cx+38,y+64)+dimF(cx,y+91);
    if(i===1)g+=rodCell2(cx-35,y+50,34,9,{fill:CAT[1]})+rodCell2(cx+35,y+50,34,9,{fill:CAT[2]})+rodCell2(cx,y+92,34,9,{fill:CAT[3]})+dimF(cx,y+50)+dimF(cx-20,y+72,50)+dimF(cx+20,y+72,-50);
    if(i===2)g+=[0,1,2,3].map(k=>rodCell2(cx,y+36+k*21,40,7,{fill:CAT[1]})).join('')+[0,1,2].map(k=>dimF(cx+(k%2?-10:10),y+46.5+k*21,90)).join('');
    s+=G('a-fade',(.2+i*.4).toFixed(1),g+wrap(caps[i],n?46:27).map((l,j)=>T(x+4,y+H+18+j*16,l,'note start f12')).join(''));});
  return {vb:n?slim(P[2][1]+H+58):wide(24+H+88),s};
}
function scF3(n){
  const t=wtable(n,['','Secretory IgA','IgG'],[['Main place','mucus and secretions','blood and tissues'],['Complement','does not start the classical pathway','human IgG1 and IgG3 start it well'],['Phagocytes','few of them in the lumen','strong uptake through Fcγ receptors'],['Usual result','microbes kept out, little inflammation','microbes destroyed, often with inflammation']],n?[[12,13],[116,18],[238,17]]:[[24,20],[180,32],[410,32]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'IgA is not always quiet. Neutrophils carry an IgA receptor (FcαRI, CD89) in people, and IgA in the tissues can trigger them. Mice lack this receptor.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scF4(n){
  const c=cards(n,[['Many bacteria are coated','In healthy people and mice, a fraction of gut bacteria carry IgA on their surface. Those living close to the epithelium tend to be coated more.'],['Two kinds of binding','Some IgA binds one microbe tightly. Some binds many bacteria weakly, by shared surface structures; this is called polyreactive.'],['Not only removal','IgA can also help some resident species stay in the mucus. Its effect depends on the microbe and the antibody.'],['A loop','Gut bacteria stimulate IgA production, and IgA in turn shapes which bacteria live near the gut wall. Mice that cannot make normal IgA have an altered microbiota.']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scF5(n){
  const A=axes(n?60:70,40,n?276:500,n?150:170,{xr:[0,12],yr:[0,4],xt:[0,3,6,9,12],yt:[],xlab:'months after birth',ylab:'antibody (schematic)'});
  let s=G('a-fade',0,A.s);
  s+=G('a-draw',.3,curve(A,x=>3.5*Math.exp(-x/1.5),{col:'#6A5B47'}))+G('a-draw',.7,curve(A,x=>2.6*(1-Math.exp(-x/6)),{col:BLUE}));
  s+=G('a-fade',1,T(A.px(1.6),A.py(2.2),'maternal IgG in blood','note start f12 halo')+T(A.px(7),A.py(2.35),'the infant’s own IgG','note start f12 halo'));
  const b=bullets(n?24:30,n?250:270,[['Before birth','Maternal IgG crosses the human placenta and protects the baby for several months while it fades.'],['Through milk','Breast milk supplies secretory IgA to the infant gut, where it blocks microbes in the lumen. In people little of it enters the infant’s blood.'],['Matched to the surroundings','Because B cells from the mother’s gut settle in the breast, her milk carries IgA to microbes she has met.']],n?44:88,{d0:1.2,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scF6(n){
  const c=cards(n,[['How common','Selective IgA deficiency is the commonest primary antibody deficiency: roughly 1 in 500 to 1 in 700 people of European ancestry, and much rarer in some East Asian populations.'],['Often silent','Most people with it are well. IgM is carried across the epithelium by the same receptor and probably compensates in part.'],['When it matters','Some have more airway and gut infections, including Giardia, and allergy and autoimmune disease such as coeliac disease are more common.'],['A clinical point','Coeliac disease is usually screened for with an IgA antibody test, so total IgA is checked too; the test can miss the disease in people who lack IgA.']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scF7(n){
  const t=wtable(n,['Year','Who','Finding'],[['1919','Besredka','proposed that local immunity in the gut can protect without antibody in the blood'],['1922','Davies','antibody found in the stools of patients with dysentery'],['1963','Chodirker and Tomasi','IgA is the main antibody class in several human secretions'],['1972','Williams and Gibbons','secretory IgA stops oral streptococci attaching to epithelial cells'],['2017','Moor and colleagues','IgA enchains growing Salmonella in the mouse gut']],n?[[10,7],[62,15],[176,22]]:[[24,8],[100,26],[310,40]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
const S=[
 {p:1,title:'A quiet guard',draw:scF1,text:"IgA protects the body’s wet surfaces mostly from the outside. It keeps microbes and toxins away from the epithelium and does so with little inflammation."},
 {p:1,title:'Four jobs',chips:'job',draw:scF2,text:"Secretory IgA can neutralise, exclude, hold dividing bacteria together, and carry antigen back out of the tissue. Pick a job to see how it works."},
 {p:1,title:'Three ways to stop a microbe',draw:scFd,text:"IgA can cover a microbe so that it cannot attach, link separate microbes into a clump, or hold the daughters of one dividing cell together. The blue cells are the epithelium."},
 {p:1,title:'Why it is quiet',draw:scF3,text:"IgG in the tissues calls in complement and phagocytes. Secretory IgA does not start the classical complement pathway and meets few phagocytes, so it mostly keeps microbes out."},
 {p:2,title:'Living with the microbiota',draw:scF4,text:"IgA coats a share of the bacteria in a healthy gut. The bacteria stimulate IgA, and IgA helps decide which of them live near the gut wall."},
 {p:2,title:'From mother to infant',draw:scF5,text:"A newborn has its mother’s IgG in its blood and receives her IgA in milk. The two protect different places while the infant’s own antibodies build up."},
 {p:3,title:'Living without IgA',draw:scF6,text:"Selective IgA deficiency is common and usually mild, partly because IgM can take over some of its work. Some people have more infections, allergy or autoimmune disease."},
 {p:3,title:'A short history',draw:scF7,text:"The idea of local immunity in the gut came before IgA was known. Later work showed that IgA dominates secretions and stops bacteria attaching."}];
const CHIPS={job:{list:JOB.map(v=>v.k),get:()=>jobSel,set:k=>jobSel=k}};
