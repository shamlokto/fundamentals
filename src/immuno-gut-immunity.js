/*META
{"title":"Gut Immunity","eyebrow":"Immunology · an animated primer","h1":"How the gut tolerates food and friendly microbes, and still fights infection","parts":["The barrier","Tolerance and balance","When it fails"],"foot":"Textbook level (Janeway, 9th edition, chapters 12, 14 and 15). Diagrams are schematic. Much of the evidence on single bacterial species comes from mice.","description":"Mucus and epithelium, gut lymphoid tissue, oral tolerance, how the microbiota shapes regulatory T cells, Th17 cells and innate lymphoid cells, and what goes wrong in coeliac and inflammatory bowel disease."}
META*/
const CELL=[
 {k:'Goblet cell',rows:[['Makes','mucins, the proteins of mucus'],['Role','keeps bacteria away from the epithelium'],['Where','small and large intestine; most numerous in the colon']]},
 {k:'Paneth cell',rows:[['Makes','antimicrobial proteins such as defensins, lysozyme and RegIII lectins'],['Role','keeps the crypts nearly free of bacteria and supports stem cells'],['Where','base of the crypts in the small intestine']]},
 {k:'M cell',rows:[['Shape','few microvilli, with little mucus above it'],['Role','passes particles from the lumen to lymphoid tissue'],['Where','over Peyer’s patches and isolated follicles']]},
 {k:'Enterocyte',rows:[['Makes','tight junctions, antimicrobial proteins, and pIgR for IgA transport'],['Role','absorbs food, seals the surface and signals to immune cells'],['Where','most of the epithelium']]},
 {k:'Intraepithelial lymphocyte',rows:[['What it is','mostly CD8⁺ T cells, some with γδ receptors'],['Role','kills damaged or infected epithelial cells and helps repair'],['Where','between the epithelial cells']]}];
let cellSel=0;
function scU1(n){return introPlate(n,{q:'The gut meets food, trillions of harmless bacteria and the occasional pathogen. How does it know when to respond?',
  belief:'Layers of mucus, antimicrobial proteins and IgA keep most microbes at a distance. Behind them the usual response to food and resident bacteria is active tolerance. Damage and invasion change the signals and allow inflammation.',
  items:['Mucus and epithelium','Gut lymphoid tissue','Oral tolerance','The microbiota and T cells','Innate lymphoid cells','Coeliac disease and inflammatory bowel disease'],
  art:(cx,cy)=>box(cx-90,cy-40,180,22,CAT[7],2)+box(cx-90,cy-18,180,18,CAT[2],2)+[0,1,2,3,4,5].map(i=>box(cx-90+i*30,cy,28,32,CAT[0],4)).join('')+T(cx,cy-25,'outer mucus','note mid f12')+T(cx,cy-5,'inner mucus','note mid f12')+T(cx,cy+50,'epithelium of the colon','note mid f12'),artH:140});}
function scU2(n){const c=CELL[cellSel];return explorer(n,{h:c.k,sub:'cell of the gut lining',rows:c.rows,note:'The colon has two mucus layers, and the inner one is almost free of bacteria. The small intestine has a single, looser layer and relies more on antimicrobial proteins.'},{y:32});}
function scUd(n){
  const W=n?320:290,P=n?[[20,20],[20,290]]:[[22,20],[328,20]];
  const bac=(x,y,k,a)=>rod(x,y,11,4.6,a,CAT[k%2?3:6]);
  const cell=(x,y,f)=>box(FX(x),y,17,22,f,3);
  const panel=([x,y],colon)=>{const base=y+170;let g=T(x,y+6,colon?'Colon':'Small intestine','lab start f14');
    g+=`<rect x="${x}" y="${y+16}" width="${W}" height="190" fill="#F4EFE2" stroke="${INK}"/>`;
    const N=Math.floor(W/20),x0=x+(W-N*20)/2+1;
    if(colon){g+=`<rect x="${x}" y="${y+66}" width="${W}" height="40" fill="${CAT[2]}" opacity=".45"/><rect x="${x}" y="${y+106}" width="${W}" height="38" fill="${CAT[2]}"/>`;
      for(let i=0;i<N;i++)g+=cell(x0+i*20,y+144,i%3===1?CAT[2]:CAT[0]);
      for(let i=0;i<22;i++)g+=bac(x+14+(i*47)%(W-28),y+26+(i*13)%34,i,i*50);
      for(let i=0;i<5;i++)g+=bac(x+W*.55+i*W*.09,y+80+(i%2)*12,i,i*70);
      g+=T(x+8,y+90,'outer mucus: some bacteria','note start f12 halo')+T(x+8,y+129,'inner mucus: almost none','note start f12 halo');
    }else{g+=`<rect x="${x}" y="${y+100}" width="${W}" height="44" fill="${CAT[2]}" opacity=".45"/>`;
      for(let i=0;i<N;i++)g+=cell(x0+i*20,y+144,i%6===2?CAT[2]:i===N-3?CAT[1]:CAT[0]);
      for(let i=0;i<8;i++)g+=bac(x+18+(i*61)%(W-36),y+30+(i*17)%52,i,i*50);
      g+=T(x+8,y+127,'one looser mucus layer','note start f12 halo')+blob(FX(x0+(N-3)*20+8.5),y+184,34,14,CAT[3])+T(FX(x0+(N-3)*20-34),y+189,'M cell over a follicle','note end f12');}
    if(colon)g+=T(x+8,y+189,'lamina propria: IgA plasma cells','note start f12');
    return g;};
  let s=G('a-fade',.1,panel(P[0],false))+G('a-fade',.6,panel(P[1],true));
  const ky=P[1][1]+226,kx=n?20:22;
  const keys=[[CAT[0],'enterocyte'],[CAT[2],'goblet cell'],[CAT[1],'M cell']];
  s+=G('a-fade',1,keys.map(([f,t],i)=>box(kx+i*(n?110:130),ky,12,12,f,2)+T(kx+18+i*(n?110:130),ky+11,t,'note start f12')).join(''));
  const p=para(n?16:24,ky+38,'The number of bacteria rises steeply from the upper small intestine to the colon, and the barrier changes with it. Not to scale.',n?50:92,'note start f13',17,1.2);
  return {vb:n?slim(p.y+4):wide(p.y+6),s:s+p.s};
}
function scU3(n){
  const t=wtable(n,['Site','What it holds','Role'],[['Peyer’s patches and isolated follicles','B-cell follicles, T cells, dendritic cells','start responses, especially IgA'],['Mesenteric lymph nodes','T and B cells; receive lymph from the gut wall','start responses and tolerance'],['Lamina propria','plasma cells, effector and memory T cells, macrophages','carry out responses'],['Epithelium','intraepithelial lymphocytes','watch and repair the surface']],n?[[12,14],[122,16],[242,15]]:[[24,24],[220,32],[460,24]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Resident macrophages in the gut wall take up and kill bacteria but respond with little inflammation, partly under the influence of IL-10.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scU4(n){
  const N=n?{a:{x:180,y:40,w:250,t:'food protein crosses|the epithelium',f:CAT[7]},b:{x:180,y:120,w:250,t:'CD103⁺ dendritic cell carries|it to the lymph node',f:CAT[0]},c:{x:180,y:200,w:250,t:'TGF-β and retinoic acid:|Foxp3⁺ regulatory T cells',f:CAT[1]},d:{x:180,y:280,w:250,t:'later responses to that|food are held down',f:CAT[2]}}
    :{a:{x:130,y:50,w:210,t:'food protein crosses|the epithelium',f:CAT[7]},b:{x:450,y:50,w:260,t:'CD103⁺ dendritic cell carries|it to the lymph node',f:CAT[0]},c:{x:450,y:140,w:260,t:'TGF-β and retinoic acid:|Foxp3⁺ regulatory T cells',f:CAT[1]},d:{x:130,y:140,w:210,t:'later responses to that|food are held down',f:CAT[2]}};
  let s=G('a-fade',0,flow(N,[['a','b','',{}],['b','c','',{}],['c','d','',{}]]));
  const b=bullets(n?24:30,n?340:206,[['Oral tolerance','Feeding a protein first makes an animal respond weakly when the same protein is later injected. It has been shown in many species.'],['More than one mechanism','Regulatory T cells are the main one. Large doses can also make responding T cells anergic or delete them.'],['In people','Introducing peanut early to infants at high risk greatly lowers the rate of peanut allergy (LEAP trial, 2015).']],n?44:88,{d0:.8,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scU5(n){
  const t=wtable(n,['Signal from microbes','Cells it favours','Effect'],[['segmented filamentous bacteria attached to the epithelium (mouse)','Th17 cells','IL-17 and IL-22; stronger barrier'],['certain Clostridia; short-chain fatty acids such as butyrate','regulatory T cells in the colon','less inflammation'],['many species','IgA plasma cells','coating of bacteria'],['microbes and diet, through receptors such as AhR','group 3 innate lymphoid cells','IL-22; antimicrobial proteins and repair']],n?[[12,16],[130,15],[242,15]]:[[24,34],[290,24],[460,24]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'Germ-free mice have small Peyer’s patches, little IgA and few Th17 cells in the gut. Giving them bacteria restores much of this.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scU6(n){
  const c=cards(n,[['Coeliac disease','A CD4⁺ T-cell response to gluten in people with HLA-DQ2 or DQ8. The enzyme tissue transglutaminase changes gluten peptides so that they bind these molecules better. A gluten-free diet treats it.'],['Crohn’s disease and ulcerative colitis','Long-lasting inflammation, thought to be an excessive response to gut bacteria in people with susceptible genes. Variants of NOD2, a sensor of bacterial cell wall, raise the risk of Crohn’s disease.'],['Loss of regulation','Children who lack Foxp3 (IPEX syndrome) or the IL-10 receptor develop severe gut inflammation early in life.'],['Treatment follows mechanism','Antibodies to TNF-α, to IL-12 and IL-23, and to the homing integrin α4β7 are used in inflammatory bowel disease.']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scU7(n){
  const t=wtable(n,['Year','Who','Finding'],[['1911','Wells and Osborne','guinea pigs fed a protein do not react to it later'],['1946','Chase','feeding a contact allergen prevents skin sensitisation'],['1993','Kühn and colleagues','mice without IL-10 develop gut inflammation'],['2009','Ivanov and colleagues','one kind of gut bacterium induces Th17 cells in mice'],['2011','Atarashi and colleagues','Clostridia increase regulatory T cells in the mouse colon']],n?[[10,7],[62,15],[176,22]]:[[24,8],[100,26],[310,40]],{y0:30,R:n?354:620});
  return {vb:n?slim(t.y+6):wide(t.y+8),s:t.s};
}
const S=[
 {p:1,title:'Keeping the peace',draw:scU1,text:"The gut epithelium is one cell thick and faces a dense community of bacteria. Barriers keep most of them away, and tolerance is the normal response to food and residents."},
 {p:1,title:'Cells of the lining',chips:'cell',draw:scU2,text:"The epithelium is a mixture of specialised cells. Pick one to see what it makes and what it does for defence."},
 {p:1,title:'Two barriers compared',draw:scUd,text:"The colon holds most of the gut’s bacteria and keeps them behind two layers of mucus. The small intestine has fewer bacteria, one looser layer, and M cells that sample the lumen."},
 {p:1,title:'Where responses happen',draw:scU3,text:"Responses start in the organised lymphoid tissue and lymph nodes, and are carried out in the lamina propria and epithelium."},
 {p:2,title:'Oral tolerance',draw:scU4,text:"A protein met first as food usually leads to regulatory T cells and a weaker response later. This is oral tolerance, and it is one reason most people are not allergic to food."},
 {p:2,title:'What microbes teach',draw:scU5,text:"Different gut bacteria favour different immune cells. Some examples are known in detail in mice; the human picture is less complete."},
 {p:3,title:'When balance is lost',draw:scU6,text:"Coeliac disease is a T-cell response to a food protein. Crohn’s disease and ulcerative colitis are thought to be excessive responses to gut bacteria in susceptible people."},
 {p:3,title:'A short history',draw:scU7,text:"Tolerance to fed proteins was described in 1911. Work with germ-free and gene-deficient mice later showed how strongly gut bacteria shape the immune system."}];
const CHIPS={cell:{list:CELL.map(v=>v.k),get:()=>cellSel,set:k=>cellSel=k}};
