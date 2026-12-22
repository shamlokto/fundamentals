/*META
{"title":"The Paradigms of Immunology","eyebrow":"Immunology · an animated primer","h1":"Six ideas that organise the field, and the experiments behind them","parts":["Specificity","Self and recognition","Deciding to respond"],"foot":"Textbook level (Janeway, 9th edition, chapter 1 and appendices). Experiments are simplified to their main result.","description":"Clonal selection, acquired tolerance, MHC restriction, the two-signal model, pattern recognition and the danger model, each told through a key experiment."}
META*/
const IDEA=[
 {k:'Clonal selection',rows:[['Claim','each lymphocyte has one specificity, set before it meets antigen; antigen selects cells that then multiply'],['Key test','single cells from rats given two antigens each made antibody to only one (Nossal and Lederberg, 1958)'],['Still true?','yes; it is the foundation of adaptive immunity']]},
 {k:'Acquired tolerance',rows:[['Claim','not reacting to self is learned during development, not inherited as a fixed list'],['Key test','mice given foreign cells before or around birth later accepted skin from the donor strain (1953)'],['Still true?','yes; extended by anergy, regulatory T cells and AIRE']]},
 {k:'MHC restriction',rows:[['Claim','a T cell recognises a peptide together with a self MHC molecule'],['Key test','virus-specific T cells killed infected cells only when MHC was shared (1974)'],['Still true?','yes, with exceptions such as CD1- and MR1-restricted T cells']]},
 {k:'Two signals',rows:[['Claim','antigen alone is not enough; a second signal is needed, and without it the cell may be switched off'],['Key test','T cells given antigen without costimulation became unresponsive (1980s)'],['Still true?','yes; drugs that block or release costimulatory pathways are in the clinic']]},
 {k:'Pattern recognition',rows:[['Claim','innate receptors recognise conserved microbial molecules and license adaptive responses'],['Key test','mice unable to respond to lipopolysaccharide had a mutation in Tlr4 (1998)'],['Still true?','yes; it explains why most purified proteins need adjuvants']]},
 {k:'Danger',rows:[['Claim','the immune system responds to signs of damage, not to foreignness as such'],['Key evidence','molecules released by dying cells can activate innate cells'],['Still true?','in part; damage signals are real, and most immunologists see them as working beside microbial ones']]}];
let ideaSel=0;
function scP1(n){return introPlate(n,{q:'How can one system recognise almost anything, spare the body, and know when to act?',
  belief:'Immunology advanced through a few organising ideas. Each answered a puzzle, was tested by an experiment, and was later refined. Together they still frame how textbooks explain immunity.',
  items:['Clonal selection','Acquired tolerance','MHC restriction','Two signals','Pattern recognition','Danger'],
  art:(cx,cy)=>[-60,-20,20,60].map((d,i)=>`<circle cx="${cx+d}" cy="${cy-34}" r="12" fill="${CAT[i]}" stroke="${INK}"/>`).join('')+arw(cx-20,cy-16,cx-20,cy+8)+[-44,-20,4,-32,-8].map((d,i)=>`<circle cx="${cx+d}" cy="${cy+(i<3?24:46)}" r="11" fill="${CAT[1]}" stroke="${INK}"/>`).join('')+T(cx+26,cy+38,'one clone grows','note start f12'),artH:140});}
function scP2(n){const c=IDEA[ideaSel];return explorer(n,{h:c.k,sub:'an organising idea',rows:c.rows,note:'The dates are for the key test, not for the idea, which often came earlier.'},{y:32});}
function scP3(n){
  const N=n?{a:{x:180,y:40,w:250,t:'many lymphocytes,|one specificity each',f:CAT[0]},b:{x:180,y:120,w:250,t:'antigen binds the few|that fit',f:CAT[2]},c:{x:180,y:200,w:250,t:'those cells multiply:|effectors and memory',f:CAT[1]}}
    :{a:{x:110,y:55,w:170,t:'many lymphocytes,|one specificity each',f:CAT[0]},b:{x:320,y:55,w:180,t:'antigen binds the|few that fit',f:CAT[2]},c:{x:530,y:55,w:170,t:'those multiply:|effectors, memory',f:CAT[1]}};
  let s=G('a-fade',0,flow(N,[['a','b','',{}],['b','c','',{}]]));
  const b=bullets(n?24:30,n?260:122,[['The rival idea','Instructive theories held that antigen acts as a mould and gives antibody its shape. Pauling set out a version in 1940.'],['The selective idea','Jerne (1955) proposed that antigen selects from antibodies already present. Talmage and Burnet (1957) moved the choice to cells.'],['The test','Nossal and Lederberg put single antibody-forming cells in droplets. Each cell acted against one antigen, not both.'],['The genes','Hozumi and Tonegawa (1976) showed that antibody genes are rearranged in B cells, which explains where the variety comes from.']],n?44:88,{d0:.6,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scP4(n){
  const c=cards(n,[['Owen, 1945','Cattle twins that shared a blood supply before birth kept each other’s blood cells for life, without rejecting them.'],['Burnet and Fenner, 1949','Suggested that the body learns what is self early in development.'],['Billingham, Brent and Medawar, 1953','Mice injected before birth or as newborns with cells from another strain later accepted skin grafts from that strain. Grafts from a third strain were rejected.'],['What it means','Tolerance is specific and can be acquired. Burnet and Medawar shared the 1960 Nobel Prize.']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
function scP5(n){
  const t=wtable(n,['T cells from','Infected target cell','Killed?'],[['strain A, immunised with the virus','strain A, same virus','yes'],['strain A, immunised with the virus','strain B, same virus','no'],['strain A, immunised with the virus','strain A, different virus','no']],n?[[12,17],[142,16],[276,8]]:[[24,38],[300,28],[520,10]],{y0:30,R:n?354:620});
  const b=bullets(n?24:30,t.y+24,[['The experiment','Zinkernagel and Doherty (1974) used mouse T cells against a virus, lymphocytic choriomeningitis virus, and target cells of different strains.'],['The conclusion','The T cell must recognise both the virus and the host’s own MHC type.'],['The structure','The first crystal structure of an MHC class I molecule (Bjorkman, Wiley and colleagues, 1987) showed a groove that holds a peptide. Zinkernagel and Doherty received the 1996 Nobel Prize.']],n?44:88,{d0:.8,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:t.s+b.s};
}
function scP6(n){
  const t=wtable(n,['Antigen signal','Costimulation','T-cell outcome'],[['yes','yes (B7 to CD28)','activation'],['yes','no','anergy: the cell stops responding'],['no','yes','no response']],n?[[12,14],[122,16],[242,15]]:[[24,24],[220,28],[430,30]],{y0:30,R:n?354:620});
  const b=bullets(n?24:30,t.y+24,[['The idea','Bretscher and Cohn (1970) proposed two signals for B cells; Lafferty and Cunningham (1975) applied the idea to T cells.'],['The evidence','Jenkins and Schwartz (1987) showed that T cells given antigen by chemically fixed presenting cells became anergic.'],['In medicine','CTLA4-Ig blocks costimulation and is used in rheumatoid arthritis and, as belatacept, in kidney transplants. Antibodies to CTLA-4 and PD-1 release brakes on T cells in cancer.']],n?44:88,{d0:.8,gap:20});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:t.s+b.s};
}
function scP7(n){
  const t=wtable(n,['',n?'Patterns':'Pattern recognition','Danger'],[['Proposed by','Janeway, 1989','Matzinger, 1994'],['What starts a response','microbial molecules','signals from damaged or stressed cells'],['Explains well','why adjuvants work; Toll-like receptors','sterile injury; some graft rejection'],['Harder to explain','sterile inflammation','tolerance after some kinds of damage']],n?[[12,14],[122,16],[242,15]]:[[24,26],[220,30],[430,30]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'In 1996 Lemaitre, Hoffmann and colleagues found that flies need the Toll receptor to resist fungi. In 1997 Medzhitov and Janeway described a human relative, and in 1998 Beutler’s group identified the mouse receptor for lipopolysaccharide signalling. Many textbooks now use both ideas together.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scP8(n){
  const c=cards(n,[['Innate memory','Some innate cells respond more strongly after an earlier exposure, for example after BCG vaccination. This is called trained immunity.'],['Active tolerance','Regulatory T cells hold back responses throughout life, so tolerance is maintained and not only learned early.'],['Friendly foreigners','Food and resident microbes are foreign but usually tolerated, so foreignness alone does not decide the outcome.'],['How to use a paradigm','Ask what it explains, which experiment supports it, and which observation would not fit.']],{y:24});
  return {vb:n?slim(c.y+4):wide(c.y+6),s:c.s};
}
const S=[
 {p:1,title:'Ideas and experiments',draw:scP1,text:"A handful of ideas give immunology its shape. This primer takes six of them and asks which experiment made each one convincing."},
 {p:1,title:'Six ideas',chips:'idea',draw:scP2,text:"Pick an idea to see what it claims, the evidence that supported it, and how it stands today."},
 {p:1,title:'Clonal selection',draw:scP3,text:"Lymphocytes carry their specificity before they meet antigen. Antigen selects the cells that fit, and those cells multiply."},
 {p:2,title:'Learning self',draw:scP4,text:"Experiments with cattle twins and with newborn mice showed that tolerance is learned early in development and is specific."},
 {p:2,title:'MHC restriction',draw:scP5,text:"T cells from one mouse strain killed infected cells of the same strain but not of another. They recognise the virus together with self MHC."},
 {p:3,title:'Two signals',draw:scP6,text:"Antigen alone is not enough to activate a naive T cell. Without costimulation the cell can become unresponsive, which is one safeguard against self-reactivity."},
 {p:3,title:'What starts a response',draw:scP7,text:"Janeway proposed that microbial patterns start responses; Matzinger proposed that damage does. Both kinds of signal are now known."},
 {p:3,title:'Refining the ideas',draw:scP8,text:"Later findings stretch the paradigms without replacing them. Knowing their limits is part of knowing the subject."}];
const CHIPS={idea:{list:IDEA.map(v=>v.k),get:()=>ideaSel,set:k=>ideaSel=k}};
