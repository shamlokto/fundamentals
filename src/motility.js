/*META
{"title":"Motility and Chemotaxis","eyebrow":"Cell structure · an animated primer","h1":"How bacteria move, steer and adapt: rotary stators, retracting pili and the chemotaxis circuit","parts":["Machines","Chemotaxis","Other ways to move"],"foot":"Research-grade primer (Pass 2: primary literature). Motor speeds, stator numbers and receptor stoichiometry are E. coli and Salmonella values unless another organism is named; the proton cost per turn was measured in a motile Streptococcus. Drawings are schematic.","description":"The flagellar motor and its MotA5B2 stators, how one-way stators drive a two-way rotor, runs and tumbles, the chemotaxis circuit with its gain and precise adaptation, E. coli versus B. subtilis wiring, type IV pili and twitching, gliding motors and archaella."}
META*/
/* Species and gene names are set in italics after layout: names keep a no-break space (E.\u00a0coli) so wrap() never splits them. */
const NBSP='\u00a0';
const ITAL=s=>s.replace(/(E\.\u00a0coli|B\.\u00a0subtilis|S\.\u00a0pneumoniae|P\.\u00a0aeruginosa|V\.\u00a0alginolyticus|N\.\u00a0gonorrhoeae|Neisseria\u00a0gonorrhoeae|Vibrio\u00a0alginolyticus|Salmonella|Vibrio|Myxococcus|Flavobacterium|Halobacterium|Streptococcus|\u0394?che[A-Z]\b)/g,'<tspan font-style="italic">$1</tspan>');
const EC='E.'+NBSP+'coli', BS='B.'+NBSP+'subtilis', SPN='S.'+NBSP+'pneumoniae', PA='P.'+NBSP+'aeruginosa';
function flagCell(cx,cy,k=1,o={}){let s=rodCell2(cx,cy,90*k,22*k);
  const fl=(x,y,dir)=>{let d=`M${x} ${y}`;for(let i=1;i<=8;i++)d+=` q ${dir*7*k} ${i%2?-9*k:9*k} ${dir*14*k} 0`;return `<path d="${d}" stroke="${INK}" stroke-width="${1.4*k}" fill="none"/>`;};
  if(o.bundle)s+=fl(cx-45*k,cy,-1)+fl(cx-45*k,cy+4*k,-1);
  else if(o.splay)s+=fl(cx-30*k,cy-20*k,-1).replace('<path','<path transform="rotate(30 '+(cx-30*k)+' '+(cy-20*k)+')"')+fl(cx+10*k,cy+20*k,1).replace('<path','<path transform="rotate(50 '+(cx+10*k)+' '+(cy+20*k)+')"');
  return s;}
function scF1(n){return introPlate(n,{q:'How does a cell two micrometres long swim towards food, and how does it decide which way that is?',
  belief:'Bacteria swim with ion-driven rotary motors, haul themselves along with retracting pili and glide on motors hidden in the envelope. '+EC+' steers by changing how often it tumbles, using a receptor array that compares now with the last few seconds. Structures solved since 2020 show how the stator turns and how the rotor reverses.',
  items:['The flagellar motor and MotA₅B₂ stators','One-way stators, a two-way rotor','Run-and-tumble trajectory explorer','Why a 2 µm cell senses in time','The chemotaxis circuit and adaptation','Type IV pili, endoflagella and gliding'],
  art:(cx,cy)=>{const wv=(x,y,ang,len)=>{let d=`M0 0`;for(let i=0;i<len;i++)d+=` q 6 ${i%2?-7:7} 12 0`;return `<path d="${d}" transform="translate(${x} ${y}) rotate(${ang})" stroke="${INK}" stroke-width="1.4" fill="none"/>`;};
    return rodCell2(cx+40,cy-40,80,20)+wv(cx,cy-42,180,7)+wv(cx,cy-36,182,7)+T(cx+40,cy-8,'run: flagella bundled behind','note mid f11')
      +rodCell2(cx+40,cy+46,80,20)+wv(cx+6,cy+40,215,5)+wv(cx+80,cy+50,25,5)+wv(cx+2,cy+52,160,5)+T(cx+40,cy+100,'tumble: the bundle flies apart','note mid f11');},artH:190});}
function scF2(n){
  // Gram-negative envelope with compartments labelled; L ring in the OM, P ring at the peptidoglycan, MS ring in the
  // inner membrane, C ring (switch) and export gate in the cytoplasm; stators span the IM and bind the peptidoglycan
  let s='';const cx=n?146:190, y=40, x0=cx-(n?90:110), x1=cx+(n?90:110), LX=x1+12;
  const OM=y+50, PG=y+92, IM=y+132, ring='#B9A27A', ROD='#D6C79F', STAT='#9DB4AE';
  s+=G('a-fade',0,membraneBand(x0,x1,OM,16,{fill:'#D9C89B'})+`<rect x="${x0}" y="${OM+16}" width="${x1-x0}" height="${IM-OM-16}" fill="#F3EEE2" opacity=".6"/>`
    +`<rect x="${x0}" y="${PG}" width="${x1-x0}" height="7" fill="#C6D3A8"/>`+membraneBand(x0,x1,IM,18)
    +[['outside',y+28],[n?'OM':'outer memb.',OM+12],['PG',PG+7],[n?'peri.':'periplasm',PG+28],[n?'IM':'inner memb.',IM+13],[n?'cyto.':'cytoplasm',IM+44]].map(l=>T(x0-6,l[1],l[0],'note end f12')).join(''));
  s+=G('a-fade',.3,`<rect x="${cx-8}" y="${OM-6}" width="16" height="${IM-OM+10}" fill="${ROD}" stroke="${INK}"/>`
    +`<rect x="${cx-22}" y="${OM+1}" width="44" height="13" rx="3" fill="${ring}" stroke="${INK}"/>`
    +`<rect x="${cx-22}" y="${PG-3}" width="44" height="13" rx="3" fill="${ring}" stroke="${INK}"/>`
    +`<rect x="${cx-28}" y="${IM-2}" width="56" height="22" rx="4" fill="#E0C88A" stroke="${INK}"/>`
    +`<path d="M${cx-48} ${IM+20} h96 v22 q0 10 -10 10 h-76 q-10 0 -10 -10z" fill="#C9A9D6" stroke="${INK}" class="tint"/>`
    +`<rect x="${cx-13}" y="${IM+20}" width="26" height="22" rx="3" fill="#E7A99B" stroke="${INK}"/>`);
  s+=G('a-fade',.6,`<path d="M${cx} ${OM-6} V${y+28} q0 -12 14 -14" stroke="${INK}" stroke-width="3.2" fill="none"/>`
    +`<path d="M${cx+14} ${y+14} q 16 -10 32 0 t 32 0 t 32 0${n?'':' t 32 0'}" stroke="${INK}" stroke-width="2.2" fill="none"/>`);
  s+=G('a-pop',.9,[-74,-60,60,74].map(d=>`<rect x="${cx+d-6}" y="${PG+2}" width="12" height="${IM+22-PG-2}" rx="3" fill="${STAT}" stroke="${INK}" class="tint"/>`).join('')
    +arw(cx-67,PG-10,cx-67,IM+32,{blue:1,w:2})+Tc(cx-67,PG-14,'H⁺','#2F5276',12,'mono mid','600'));
  s+=G('a-pop',1.2,blob(cx-30,IM+62,9,6,'#E0B84A')+Tc(cx-42,IM+66,'CheY-P',INK,12,'mono end','600'));
  const R=[['filament',cx+110,y+14,y+6],['hook',cx+10,y+22,y+26],['L ring',cx+22,OM+7,OM+8],['P ring',cx+22,PG+3,PG+4],['stator MotA₅B₂',cx+80,PG+22,PG+26],['MS ring',cx+28,IM+8,IM+12],['C ring (switch)',cx+48,IM+32,IM+36],['export gate',cx+13,IM+38,IM+56]];
  if(n)R[0][1]=cx+106;
  s+=G('a-fade',1.4,R.map(l=>ln(l[1],l[2],LX-4,l[3],'#9A8E78',.8)+T(LX,l[3]+4,n&&l[0]==='stator MotA₅B₂'?'stator':(n&&l[0]==='C ring (switch)'?'C ring':l[0]),'note start f12')).join(''));
  const yd=IM+(n?100:96);
  const rows=[['Stator unit','five MotA around two MotB (cryo-EM, 2020)'],['Units per motor','up to about 11, exchanging with a membrane pool; more join under load'],['Steps per turn','26 ('+EC+' chimeric motor, 2005)'],['Top speed','≈300 turns per second in '+EC+'; up to ≈1,700 in Na⁺-driven Vibrio'],['Ion cost','≈1,200 H⁺ per turn (motile Streptococcus, 1987)']];
  const it=n?[['Ion-powered','Ions flow down their gradient through each stator unit, which pushes on FliG at the top of the C ring. Stators bind peptidoglycan through MotB.'],['Load-sensing','A motor at low load runs on one or two stator units; raise the load and more are recruited within minutes.'],['Switchable','CheY-P binding FliM in the C ring flips rotation from counter-clockwise to clockwise.'],['Built from inside','A type III export gate sends flagellin up the hollow filament, to be added at the far tip.']]
    :[['Ion-powered','Ions flow down their gradient through each stator unit, which pushes on FliG at the top of the C ring. MotB anchors the stator to peptidoglycan.'],['Load-sensing','A motor at low load runs on one or two stator units; raise the load and more are recruited within minutes.'],['Switchable','CheY-P binding FliM in the C ring flips rotation from counter-clockwise to clockwise.'],['Built from inside','A type III export gate at the base sends flagellin up the hollow filament, to be added at the far tip.']];
  if(n){const b=bullets(24,yd,it,44,{d0:1.6,gap:20});
    const t=wtable(n,['By the numbers',''],rows,[[14,15],[128,30]],{y0:b.y+2,d0:2.4,R:350});
    return {vb:slim(t.y+6),s:s+b.s+t.s};}
  const t=wtable(n,['By the numbers',''],rows,[[24,16],[146,34]],{y0:yd+4,d0:2.4,R:392});
  const b=bullets(416,52,it,27,{d0:1.6,gap:20});
  return {vb:wide(Math.max(b.y-4,t.y+8)),s:s+t.s+b.s};
}
/* one stator, two directions: the MotA ring always turns the same way; it meshes with the outside (CCW) or the inside (CW) of the C ring */
let rotSel=0;
function scF3(n){
  const cw=rotSel===1, cx=n?150:165, cy=n?140:158, R=n?74:84, pr=19, TEALW='#9DB4AE', LIL='#C9A9D6';
  const P=(r,a)=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)];
  let s='';
  /* C ring as an annulus with 34 FliG teeth */
  let teeth='';for(let i=0;i<34;i++){const a=i*360/34,[xa,ya]=P(R-7,a),[xb,yb]=P(R+7,a);teeth+=`M${FX(xa)} ${FX(ya)} L${FX(xb)} ${FX(yb)}`;}
  s+=G('a-fade',0,`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${LIL}" stroke-width="14"/><circle cx="${cx}" cy="${cy}" r="${R+7}" fill="none" stroke="${INK}" stroke-width="1.2"/><circle cx="${cx}" cy="${cy}" r="${R-7}" fill="none" stroke="${INK}" stroke-width="1.2"/>`
    +`<path d="${teeth}" stroke="${INK}" stroke-width=".8" opacity=".45"/>`
    +T(cx-8,cy+34,'C ring','lab mid f13')+T(cx-8,cy+51,'34 FliG on top','note mid f12')+T(cx,cy+R+34,'seen from the filament side','note mid f12'));
  /* the stator unit: MotA pentagon around a MotB pair, outside (CCW) or inside (CW) the ring, at the right */
  const sx=cx+(cw?R-7-pr-1:R+7+pr+1), sy=cy;
  const pent=[0,1,2,3,4].map(i=>{const a=(-90+i*72)*Math.PI/180;return FX(sx+pr*Math.cos(a))+' '+FX(sy+pr*Math.sin(a));}).join(' L');
  s+=G('a-pop',.3,`<path d="M${pent}Z" fill="${TEALW}" stroke="${INK}" stroke-width="1.2" class="tint"/>`
    +`<circle cx="${sx-4}" cy="${sy}" r="3.4" fill="#E0C88A" stroke="${INK}" stroke-width=".7"/><circle cx="${sx+4}" cy="${sy}" r="3.4" fill="#E0C88A" stroke="${INK}" stroke-width=".7"/>`);
  /* the stator always turns clockwise in this view (muted arrow over its top) */
  const ar=pr+9, A1=cw?-170:-120, A2=cw?-60:-10, a1=[sx+ar*Math.cos(A1*Math.PI/180),sy+ar*Math.sin(A1*Math.PI/180)], a2=[sx+ar*Math.cos(A2*Math.PI/180),sy+ar*Math.sin(A2*Math.PI/180)];
  s+=G('a-fade',.6,`<path d="M${FX(a1[0])} ${FX(a1[1])} A${ar} ${ar} 0 0 1 ${FX(a2[0])} ${FX(a2[1])}" stroke="#6A5B47" stroke-width="1.6" fill="none" marker-end="url(#ahp)"/>`);
  /* the rotor: blue arc over the top, counter-clockwise (stator outside) or clockwise (stator inside) */
  const rr=R+22, [bx1,by1]=P(rr,cw?-128:-52), [bx2,by2]=P(rr,cw?-52:-128);
  s+=G('a-fade',.9,`<path d="M${FX(bx1)} ${FX(by1)} A${rr} ${rr} 0 0 ${cw?1:0} ${FX(bx2)} ${FX(by2)}" stroke="#2F5276" stroke-width="2.2" fill="none" marker-end="url(#ahb)"/>`
    +Tc(cx,cy-rr-10,cw?'rotor: clockwise':'rotor: counter-clockwise','#2F5276',12,'mono mid','600'));
  /* CheY-P on the ring in the clockwise state */
  if(cw)s+=G('a-pop',1.1,[150,180,210].map(a=>{const [qx,qy]=P(R-16,a);return blob(FX(qx),FX(qy),6,4.5,'#E0B84A');}).join('')+T(cx-R+26,cy-12,'CheY-P','mono start f10'));
  /* labels for the stator, below the ring on the right */
  const lx=cx+R+(n?12:26), ly=cy+R-(n?8:10);
  s+=G('a-fade',1.2,ln(sx+(cw?6:0),sy+pr+(cw?-2:2),lx+(cw?6:sx-lx),ly-13,'#9A8E78',.8)+T(lx,ly,'MotA₅ ring','note start f12 halo')+T(lx,ly+15,'around MotB₂','note start f12 halo'));
  const cap=cw?'CheY-P bound: the stator meshes with the inner face of the ring, so the rotor turns the same way as the stator':'Default: the stator meshes with the outer face of the ring, so the rotor turns the opposite way to the stator';
  const cy2=cy+R+(n?58:60), CL=wrap(cap,n?48:50);
  s+=G('a-fade',1.3,CL.map((l,i)=>T(n?16:24,cy2+i*17,l,'lab start f13')).join(''));
  const it=[['The stator is itself a rotor','Cryo-EM structures of 2020 show a ring of five MotA around two MotB. They imply that ion flow turns the MotA ring around the MotB pair, which is fixed to the peptidoglycan, always in the same sense.'],
   ['Outside: counter-clockwise','Meshed with the outer face of FliG, like two cogs side by side, the stator drives the rotor the opposite way. This is the default state, and it gives a run.'],
   ['Inside: clockwise','When CheY-P binds FliM, FliG domains swing through 180° and the ring remodels, so the stator engages from inside. The same stator rotation now turns the rotor clockwise (Salmonella basal bodies, 2024).']];
  const b=n?bullets(24,cy2+3*17+22,it,44,{d0:1.5,gap:20}):bullets(372,52,it,33,{d0:1.5,gap:20});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,cy2+3*17+8)),s:s+b.s};
}
const TRAJS=[
 {k:'Uniform medium',cheY:.45,meth:.5,bundle:1,grad:0,
  pts:[[60,110],[140,74],[118,144],[206,154],[244,82],[190,46],[286,70],[310,136]],
  cap:'Unbiased random walk: ≈1 s CCW runs and ≈0.1 s CW tumbles (mean turn ≈68°); no net drift.'},
 {k:'Step-up attractant',cheY:.12,meth:.5,bundle:1,grad:1,
  pts:[[36,144],[164,122],[184,138],[334,98],[352,114],[524,62],[596,52]],
  cap:'Attractant inhibits CheA → CheY-P drops → rare tumbles and long runs climbing up the gradient.'},
 {k:'Adapted (CheR)',cheY:.45,meth:.88,bundle:1,grad:1,
  pts:[[70,114],[152,78],[132,146],[220,150],[262,84],[214,48],[308,74],[338,134]],
  cap:'CheR methylates receptor glutamates, restoring baseline CheA/CheY-P and run–tumble scanning at high attractant.'},
 {k:'ΔcheY (smooth)',cheY:.02,meth:.5,bundle:1,grad:1,
  pts:[[36,98],[592,98]],
  cap:'Zero CheY-P: motors lock CCW in a permanent bundle; the cell swims straight and cannot bias its heading.'},
 {k:'CheY-P locked',cheY:.95,meth:.22,bundle:0,grad:1,
  pts:[[270,96],[286,82],[266,76],[292,104],[262,108],[280,118],[274,88],[296,92]],
  cap:'Excess CheY-P (as in ΔcheZ): motors spin CW, filaments splay apart and the cell tumbles almost in place.'}];
let trSel=1;
function scF4(n){
  const m=TRAJS[trSel], W=n?324:390, H=146, x0=n?18:24, y0=26;
  let s=`<rect x="${x0}" y="${y0}" width="${W}" height="${H}" rx="6" fill="${PAL.cream}" stroke="${INK}" stroke-width="1"/>`;
  if(m.grad)s+=`<rect x="${x0+W*.5}" y="${y0+1}" width="${W*.5-1}" height="${H-2}" rx="5" fill="${PAL.blue}" fill-opacity=".28"/>`
    +arw(x0+W-116,y0+H-14,x0+W-14,y0+H-14,{blue:1,w:1.3})+T(x0+W-122,y0+H-10,'attractant','note end f10');
  const sx=k=>(x0+12+(k-30)/580*(W-24)), sy=k=>(y0+10+(k-36)/130*(H-24));
  const pts=m.pts.map(p=>[FX(sx(p[0])),FX(sy(p[1]))]);
  s+=G('a-fade',0,`<path d="M${pts.map(p=>p.join(' ')).join(' L')}" stroke="${BLUE}" stroke-width="2" fill="none"/>`
    +pts.slice(1,-1).map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.4" fill="#B8892E" stroke="${INK}" stroke-width=".6"/>`).join(''));
  /* Right/below panel: flagellar bundle vs splay + CheY-P & receptor -CH3 bars */
  const px=n?18:434, py=n?186:26, pw=n?324:184;
  s+=G('a-fade',.25,box(px,py,pw,146,PAL.sand,5)
    +flagCell(px+(n?180:112),py+38,.68,m.bundle?{bundle:1}:{splay:1})
    +T(px+pw/2,py+74,m.bundle?'CCW bundle (run)':'CW splayed (tumble)','lab mid f12')
    +T(px+12,py+98,'CheY-P','mono start f10')+box(px+72,py+88,pw-86,12,PAL.cream,2)+box(px+72,py+88,Math.max(4,(pw-86)*m.cheY),12,PAL.rose,2)
    +T(px+12,py+122,'MCP-CH₃','mono start f10')+box(px+72,py+112,pw-86,12,PAL.cream,2)+box(px+72,py+112,Math.max(4,(pw-86)*m.meth),12,PAL.teal,2));
  const cy2=n?348:192;
  const p=para(n?18:24,cy2,m.cap,n?44:82,'lab start f13',17,.4);
  const b=bullets(n?24:30,p.y+12,[
   ['Biased random walk','Moving up an attractant gradient lowers tumble frequency so favourable runs last longer; the cell never steers like a boat (Berg and Brown, 1972).'],
   ['Run–reverse–flick','Single-flagellated Vibrio'+NBSP+'alginolyticus swims forward, reverses, then buckles its hook ~90° to pick a new heading (2011) by the same timing rule.']],n?44:86,{d0:.7,gap:18});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+p.s+b.s};
}
function scF4b(n){
  let s='';
  const w=n?324:284, h=124, x1=n?18:24, x2=n?18:332, y1=26, y2=n?162:26;
  /* Panel 1: Spatial head-to-tail fails at 2 µm */
  s+=G('a-fade',0,box(x1,y1,w,h,PAL.cream,5)
    +T(x1+12,y1+20,'Spatial head-to-tail fails','lab start f13')
    +rodCell2(x1+w*.42,y1+64,66,16)
    +T(x1+w*.42,y1+68,'2 µm','mono mid f10')
    +`<path d="M${x1+w*.68} ${y1+44} A26 26 0 0 1 ${x1+w*.66} ${y1+88}" stroke="${RED}" stroke-width="1.6" fill="none" marker-end="url(#ahr)"/>`
    +Tc(x1+w*.74,y1+62,'Brownian',RED,10,'note start')+Tc(x1+w*.74,y1+76,'90° in ≈3 s',RED,10,'note start')
    +T(x1+12,y1+110,'Δc across 2 µm ≈ 0.01% (lost in shot noise)','note start f11'));
  /* Panel 2: Temporal comparison over 25 µm run */
  s+=G('a-fade',.35,box(x2,y2,w,h,PAL.cream,5)
    +T(x2+12,y2+20,'Temporal memory succeeds','lab start f13')
    +rodCell2(x2+46,y2+64,46,12,{fill:PAL.sand})+T(x2+46,y2+90,'t = 0 s','mono mid f10')
    +arw(x2+76,y2+64,x2+w-82,y2+64,{blue:1,w:2})
    +Tc(x2+w/2,y2+54,'1 s run ≈ 25 µm',BLUE,11,'mono mid','600')
    +rodCell2(x2+w-48,y2+64,46,12)+T(x2+w-48,y2+90,'t = 1 s','mono mid f10')
    +T(x2+12,y2+110,'compares fast occupancy vs methylation memory','note start f11'));
  const b=bullets(n?24:30,n?304:174,[
    ['Shot noise & Brownian rotation','Across a 2 µm cell body, shallow gradients differ by fewer molecules than random arrival noise (Berg and Purcell, 1977), while water collisions spin the cell ~90° every 3 s.'],
    ['Outrunning diffusion in 1 s','Swimming 20–30 µm over 1 s samples >10 body lengths before rotational diffusion erases heading, whereas 15 µm eukaryotic neutrophils are big enough to read spatial gradients directly.']
  ],n?44:86,{d0:.7,gap:18});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scF5(n){
  const N=n?{mcp:{x:120,y:40,w:170,t:'receptor array|+ CheW',f:'#A9C4DC'},r:{x:300,y:40,w:80,t:'CheR',f:'#C6D3A8'},a:{x:130,y:140,w:110,t:'CheA',f:'#C9A9D6'},b:{x:300,y:140,w:90,t:'CheB-P',f:'#E7A99B'},y:{x:130,y:240,w:110,t:'CheY-P',f:'#E7A99B'},z:{x:300,y:240,w:80,t:'CheZ'},
     m:{x:130,y:340,w:130,t:'motor switch'}}
   :{mcp:{x:150,y:50,w:220,t:'receptors (MCPs) + CheW',f:'#A9C4DC'},a:{x:150,y:140,w:110,t:'CheA',f:'#C9A9D6'},y:{x:330,y:140,w:100,t:'CheY-P',f:'#E7A99B'},m:{x:550,y:140,w:120,t:'motor switch'},
     z:{x:330,y:230,w:90,t:'CheZ'},b:{x:150,y:230,w:100,t:'CheB-P',f:'#E7A99B'},r:{x:470,y:50,w:90,t:'CheR',f:'#C6D3A8'}};
  const E=n?[['mcp','a','activates',{side:1}],['a','y','P',{side:-1}],['a','b','P',{side:-1}],['y','m','CW: tumble',{side:-1}],['b','mcp','−CH₃',{side:1,dash:'4 3'}],['r','mcp','+CH₃',{side:1,dash:'4 3',lx:24}]]
    :[['mcp','a','activates',{side:-1}],['a','y','P'],['y','m','CW rotation: tumble',{lx:4,ly:4}],['a','b','P',{side:-1}],['b','mcp','removes|methyl groups',{bend:-90,dash:'4 3',off:16}],['r','mcp','adds methyl groups',{side:-1,dash:'4 3',lx:22}]];
  let s=G('a-fade',0,flow(N,E));
  /* inhibition, drawn as red T-bars: attractant lowers CheA activation; CheZ removes the phosphate from CheY-P */
  s+=G('a-fade',.5,n?Tc(112,112,'attractant ⊣',RED,12,'note end')+inh(256,240,191,240)+Tc(223,232,'−P',RED,12,'note mid')
    :Tc(162,113,'attractant ⊣',RED,12,'note start')+inh(330,212,330,160)+Tc(338,190,'removes phosphate',RED,12,'note start'));
  const by=n?390:290;
  const b=bullets(n?24:30,by,[['The array','Thousands of receptors pack as trimers of dimers on a 12 nm hexagonal lattice with CheW and CheA. The core unit is two trimers, two CheW and one CheA dimer.'],
   ['Excitation, in tenths of a second','Attractant binding lowers CheA autophosphorylation, so less phosphate passes to CheY. CheZ clears the CheY-P already made within tenths of a second, the motors stay counter-clockwise and the run continues.'],
   ['Gain','Receptors in the lattice switch together: the fractional change in kinase activity is about 35 times the change in receptor occupancy (FRET, 2002), and the motor answers CheY-P with a Hill coefficient near 10.'],
   ['Adaptation, in seconds','CheR methylates receptor glutamates and CheB-P demethylates them. Methylation raises CheA activity, so the kinase climbs back to its set point at the new concentration.']],n?44:88,{d0:1.2,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
/* adaptation: one stimulus or one genotype at a time; the layout stays still, only the curve and its note change */
const ADAPT=[
 {k:'attractant step',f:t=>t<10?0.5:0.5-0.45*Math.exp(-(t-10)/4),ev:'attractant added',back:1,note:'Wild type. Tumbling falls at once, then climbs back to exactly its old level as CheR methylates the receptors.'},
 {k:'attractant removed',f:t=>t<10?0.5:0.5+0.45*Math.exp(-(t-10)/3),ev:'attractant removed',back:1,note:'Wild type. Removal reads as bad news: tumbling jumps, CheB-P strips methyl groups and the rate returns to baseline.'},
 {k:'ΔcheR ΔcheB',f:t=>t<10?0.5:0.06,ev:'attractant added',wt:1,note:'No methylation, no memory: kinase activity simply follows receptor occupancy and never recovers. This is the strain used to measure receptor sensitivity by FRET.'},
 {k:'ΔcheR',f:t=>t<10?0.08:0.02,ev:'attractant added',wt:1,note:'Receptors stay under-methylated, so CheA activity is low and the cell swims smoothly. There is little response left to give and no recovery.'},
 {k:'ΔcheZ',f:t=>t<10?0.92:0.92-0.42*(Math.exp(-(t-10)/16)-Math.exp(-(t-10)/5)),ev:'attractant added',wt:1,note:'Without its phosphatase, CheY-P lasts for seconds, not tenths of a second: the cell tumbles incessantly and answers an attractant sluggishly.'},
 {k:'ΔcheY',f:t=>0.01,ev:'attractant added',wt:1,note:'No CheY-P reaches the motor, which turns counter-clockwise only. The cell runs without tumbling and cannot respond at all.'}];
let adSel=0;
function scF6(n){
  const m=ADAPT[adSel];
  const A=n?axes(54,40,280,150,{xr:[0,40],yr:[0,1],xt:[0,10,20,30,40],yt:[[0,'low'],[1,'high']],xlab:'time (s)',ylab:'tumble rate'}):axes(70,40,320,220,{xr:[0,40],yr:[0,1],xt:[0,10,20,30,40],yt:[[0,'low'],[1,'high']],xlab:'time (s)',ylab:'tumble rate'});
  let s=A.s;
  if(m.wt)s+=G('a-fade',.2,curve(A,ADAPT[0].f,{col:'#6A5B47',w:1.4,dash:'5 4',n:300})+T(FX(A.px(39)),FX(A.py(.5)-8),'wild type','note end f11 halo'));
  s+=G('a-fade',.3,curve(A,m.f,{col:'#2F5276',n:400}));
  s+=G('a-fade',.2,ln(FX(A.px(10)),A.y,FX(A.px(10)),A.y+A.h,'#6A5B47',1.2,'4 3')+T(FX(A.px(10)),A.y-8,m.ev,'note mid f11'));
  if(m.back)s+=G('a-fade',.6,T(FX(A.px(28)),FX(A.py(.5)+(adSel===1?20:-10)),'back to baseline','note mid f11 halo'));
  const ny=A.y+A.h+(n?58:60), NL=wrap(m.note,n?48:50);
  s+=G('a-fade',.5,T(n?16:24,ny,m.k,'mono acc start f12')+NL.map((l,i)=>T(n?16:24,ny+20+i*17,l,'lab start f13')).join(''));
  const it=[['Precise and robust','Predicted by Barkai and Leibler in 1997 and shown by Alon and colleagues in 1999: the return to baseline survives changes in protein levels. It comes from the wiring, not from fine-tuning.'],['Fold-change detection','The response follows the relative change in attractant, and the adaptation time stays the same over about a 10,000-fold range of backgrounds (2011).'],['The motor adapts too','Over minutes the C ring gains or loses FliM subunits, shifting its narrow operating range towards the prevailing CheY-P level (2012).']];
  const ye=ny+20+5*17;
  const b=n?bullets(24,ye+18,it,44,{d0:1,gap:22}):bullets(420,52,it,28,{d0:1,gap:22});
  return {vb:n?slim(b.y-4):wide(Math.max(b.y-4,ye+6)),s:s+b.s};
}
function scF7(n){
  const rows=[['Attractant binding','lowers CheA activity','raises CheA activity'],
   ['CheY-P at the motor','clockwise: tumble','counter-clockwise: run'],
   ['Up a gradient','fewer tumbles, longer runs','fewer tumbles, longer runs'],
   ['CheY-P phosphatase','CheZ','FliY at the switch, and CheC'],
   ['Adaptation','receptor methylation by CheR and CheB','methylation, plus the CheC–CheD and CheV systems']];
  const t=wtable(n,['',EC,BS],rows,n?[[10,13],[112,17],[236,17]]:[[24,22],[220,28],[424,28]],{y0:30,R:n?354:620});
  const p=para(n?16:24,t.y+14,'The parts are homologous but the sign of the first step is reversed, and both species end up lengthening runs that go up the gradient. CheC-type phosphatases and CheV are widespread in bacteria and archaea and absent from '+EC+', whose pathway is the lean one. Read any chemotaxis diagram with the organism in mind.',n?50:92,'note start f13',17,.8);
  return {vb:n?slim(p.y+6):wide(p.y+8),s:t.s+p.s};
}
function scF8(n){
  // type IV pilus machine in a Gram-negative envelope: secretin in the OM, platform in the IM, two ATPases beneath it
  let s='';const cx=n?146:190, y=40, x0=cx-(n?90:110), x1=cx+(n?90:110), LX=x1+12;
  const OM=y+50, PG=y+92, IM=y+132, PILIN='#A9C4DC';
  s+=G('a-fade',0,membraneBand(x0,x1,OM,16,{fill:'#D9C89B'})+`<rect x="${x0}" y="${OM+16}" width="${x1-x0}" height="${IM-OM-16}" fill="#F3EEE2" opacity=".6"/>`
    +`<rect x="${x0}" y="${PG}" width="${x1-x0}" height="7" fill="#C6D3A8"/>`+membraneBand(x0,x1,IM,18)
    +[['outside',y+28],[n?'OM':'outer memb.',OM+12],['PG',PG+7],[n?'peri.':'periplasm',PG+28],[n?'IM':'inner memb.',IM+13],[n?'cyto.':'cytoplasm',IM+44]].map(l=>T(x0-6,l[1],l[0],'note end f12')).join(''));
  /* secretin channel through the outer membrane; platform in the inner membrane */
  s+=G('a-fade',.3,`<rect x="${cx-22}" y="${OM-3}" width="12" height="22" rx="3" fill="#B9A27A" stroke="${INK}"/><rect x="${cx+10}" y="${OM-3}" width="12" height="22" rx="3" fill="#B9A27A" stroke="${INK}"/>`
    +`<rect x="${cx-20}" y="${IM-2}" width="40" height="22" rx="4" fill="#E0C88A" stroke="${INK}"/>`);
  /* the fibre: a column of pilin subunits from the platform through the secretin to the outside */
  let fib='';for(let yy=IM-8;yy>y-2;yy-=9)fib+=`<ellipse cx="${cx+((Math.round((IM-yy)/9))%2?2:-2)}" cy="${yy}" rx="6" ry="5" fill="${PILIN}" stroke="${INK}" stroke-width=".7"/>`;
  s+=G('a-fade',.6,fib);
  /* pilin pool in the inner membrane */
  s+=G('a-pop',.8,[-70,-54,-38].map(d=>`<ellipse cx="${cx+d}" cy="${IM+9}" rx="6" ry="5" fill="${PILIN}" stroke="${INK}" stroke-width=".7"/>`).join(''));
  /* the two ATPases under the platform */
  s+=G('a-pop',1,`<rect x="${cx-42}" y="${IM+22}" width="40" height="22" rx="5" fill="#A9C49A" stroke="${INK}" class="tint"/><rect x="${cx+2}" y="${IM+22}" width="40" height="22" rx="5" fill="#9DB4AE" stroke="${INK}" class="tint"/>`
    +Tc(cx-22,IM+37,'PilB',INK,12,'mono mid','600')+Tc(cx+22,IM+37,'PilT',INK,12,'mono mid','600'));
  s+=G('a-fade',1.2,arw(cx+34,PG+34,cx+34,PG-18,{w:1.6})+arw(cx+50,PG-18,cx+50,PG+34,{w:1.6}));
  const R=[['pilus (PilA)',cx+8,y+10,y+8],['PilQ secretin',cx+22,OM+8,OM+8],['extend / retract',cx+54,PG+8,PG+10],['PilC platform',cx+20,IM+10,IM+14],['two ATPases',cx+42,IM+36,IM+50]];
  const RN=['pilus (PilA)','PilQ secretin','both ways','PilC platform','two ATPases'];
  s+=G('a-fade',1.4,R.map((l,i)=>ln(l[1],l[2],LX-4,l[3],'#9A8E78',.8)+T(LX,l[3]+4,n?RN[i]:l[0],'note start f12')).join('')
    +T(cx-56,IM-7,'pilin pool','note mid f12'));
  /* extend, stick, retract: the cell is hauled towards the anchored tip */
  const tx=n?24:424, tw=n?312:196, ty0=n?IM+104:64, rh=n?56:66, TIP='#B8892E';
  const cellAt=[tx+30,tx+30,tx+30+(tw-110)*.62], tipX=tx+tw-8;
  ['extend','stick','retract: the cell is pulled along'].forEach((lab,i)=>{const yy=ty0+i*rh, c=cellAt[i], pe=i===0?c+28+(tipX-c-28)*.5:tipX;
    s+=G('a-fade',(1.6+i*.4).toFixed(1),ln(tx,yy+14,tx+tw,yy+14,'#9A8E78',.9)+rodCell2(c,yy,56,11)+ln(c+28,yy,pe,yy,INK,1.3)
      +(i?`<circle cx="${tipX}" cy="${yy}" r="3.4" fill="${TIP}" stroke="${INK}" stroke-width=".6"/>`:arw(pe+4,yy,pe+24,yy,{w:1.2}))
      +(i===2?arw(c-52,yy,c-34,yy,{w:1.2}):'')
      +badge(tx+8,yy-24,i+1)+T(tx+22,yy-20,lab,'note start f12'));});
  const yb=n?ty0+2*rh+44:IM+96;
  const it=[['Extend, stick, retract','PilB feeds pilin from the membrane into the base of the fibre and PilT takes it out again. The tip sticks, the fibre shortens and the cell is hauled forward: twitching.'],
   ['Fast and very strong','Retraction runs at about 1 µm/s in Neisseria'+NBSP+'gonorrhoeae, and a single pilus stalls only at about 110 pN, the strongest molecular motor reported at the time (2002).'],
   ['Steered by touch','In '+PA+' the Pil-Chp chemosensory system reads the pull on the pili and directs twitching towards it: mechanotaxis (2021).'],
   ['Also a DNA-uptake machine','Competent '+SPN+' puts out a pilus of ComGC that binds DNA (2013), and it must retract for transformation (2021). Gram-positive machines have no secretin.']];
  const b=bullets(n?24:30,yb,it,n?44:88,{d0:2.6,gap:22});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
function scF9(n){
  let s='';
  const w=n?324:284, h=118, x1=n?18:24, x2=n?18:332, y1=24, y2=n?154:24;
  /* Left: Spirochaete periplasmic endoflagella corkscrew */
  let cork=`M${x1+28} ${y1+64}`;for(let i=0;i<6;i++)cork+=` q 18 ${i%2?-22:22} 36 0`;
  let endo=`M${x1+32} ${y1+64}`;for(let i=0;i<6;i++)endo+=` q 18 ${i%2?16:-16} 36 0`;
  s+=G('a-fade',0,box(x1,y1,w,h,PAL.cream,5)
    +T(x1+12,y1+19,'Spirochaete endoflagella','lab start f13')
    +`<path d="${cork}" stroke="${PAL.sand}" stroke-width="15" fill="none" stroke-linecap="round"/>`
    +`<path d="${cork}" stroke="${INK}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`
    +`<path d="${endo}" stroke="${BLUE}" stroke-width="2" stroke-dasharray="4 2" fill="none"/>`
    +T(x1+12,y1+106,'periplasmic ribbon twists whole corkscrew body','note start f11'));
  /* Right: Helical focal-adhesion gliding (Myxococcus / Flavobacterium) */
  const cx2=x2+w*.48, cy2=y2+62;
  s+=G('a-fade',.35,box(x2,y2,w,h,PAL.cream,5)
    +T(x2+12,y2+19,'Helical focal-adhesion gliding','lab start f13')
    +ln(x2+20,cy2+20,x2+w-20,cy2+20,'#8C7A52',1.3)
    +rodCell2(cx2,cy2,148,18)
    +`<path d="M${cx2-56} ${cy2-14} L${cx2-22} ${cy2+16} L${cx2+12} ${cy2-14} L${cx2+46} ${cy2+16}" stroke="${PAL.teal}" stroke-width="2.4" fill="none"/>`
    +`<circle cx="${cx2-22}" cy="${cy2+18}" r="4.2" fill="${PAL.gold}" stroke="${INK}"/>`
    +`<circle cx="${cx2+46}" cy="${cy2+18}" r="4.2" fill="${PAL.gold}" stroke="${INK}"/>`
    +arw(cx2+78,cy2,cx2+102,cy2,{blue:1,w:1.5})
    +T(x2+12,y2+106,'motors pinned at focal contacts screw cell ahead','note start f11'));
  const b=bullets(n?24:30,n?290:164,[
    ['Corkscrewing through gel','Periplasmic endoflagella wrapped between inner and outer membranes rotate the entire spirochaete body (Borrelia, Treponema), boring through viscous mucus where external flagella stall.'],
    ['Helical gliding & 5:2 stators','Myxococcus (AglRQS–Glt) and Flavobacterium (GldL₅M₂–SprB, coupled to type IX secretion) share the five-around-two ion-channel motor architecture of MotA₅B₂, ExbBD and TolQR.'],
    ['ATP-driven archaella','Archaeal swimming filaments assemble like type IV pili from the base and spin directly on ATP hydrolysis rather than an ion gradient (Halobacterium, 2016).']
  ],n?44:86,{d0:.6,gap:18});
  return {vb:n?slim(b.y-4):wide(b.y-4),s:s+b.s};
}
const S=[
 {p:1,title:'Moving with purpose',draw:scF1,text:"Many bacteria can move, and those that do rarely move at random for long. E. coli swims with a bundle of rotating flagella, alternating straight runs with brief tumbles. By changing how often it tumbles in response to what it senses, it drifts towards food and away from harm. This primer follows the machines first, then the circuit that steers them, then the other ways bacteria get about."},
 {p:1,title:'The flagellar motor',draw:scF2,text:"The bacterial flagellum is a true rotary motor. Ions flowing through stator units in the inner membrane turn a rotor of rings, which spins a hook and a long helical filament. Each stator unit is five MotA around two MotB; up to about eleven sit around one E. coli motor, coming and going, and more are recruited when the load rises. The motor takes 26 steps per turn, reaches about 300 turns per second near zero load, and is reversed by one signalling protein, CheY-P, binding the C ring."},
 {p:1,title:'One-way stators, a two-way rotor',chips:'rot',draw:scF3,text:"Ions only flow one way, yet the motor turns both ways. The 2020 stator structures and the 2024 structures of Salmonella basal bodies explain how. The MotA ring turns in a single sense around its MotB pair. In the default state it meshes with the outer face of the C ring and drives it counter-clockwise; when CheY-P binds, FliG domains swing through 180 degrees, the stator engages from the inside, and the same stator rotation turns the rotor clockwise. Switch between the two states to see what moves."},
 {p:2,title:'Runs, tumbles and trajectories',chips:'traj',draw:scF4,text:"With all motors turning counter-clockwise, the flagella form a bundle and the cell swims straight; when one or more reverse, the bundle flies apart and the cell tumbles to a new heading. Switch across medium conditions and chemotaxis mutants to see how CheY-P levels and CheR methylation reshape the swimming track."},
 {p:2,title:'Why a 2 µm cell senses in time',draw:scF4b,text:"A two-micrometre bacterial cell cannot steer by comparing its nose with its tail: molecule-counting shot noise swamps tiny spatial differences across its body, and Brownian rotational collisions knock it off course within three seconds. Instead, swimming for one second covers more than ten body lengths, letting the receptor array compare now against its methylation memory from a few seconds ago."},
 {p:2,title:'The chemotaxis circuit',draw:scF5,text:"Receptors in a polar array control the kinase CheA. CheA phosphorylates CheY, which binds the motor and causes tumbles, and CheB, which demethylates the receptors; CheR adds methyl groups and CheZ removes the phosphate from CheY-P. Attractants inhibit CheA within tenths of a second; methylation restores it over seconds, giving the cell a short memory. Because receptors in the lattice switch together, the pathway amplifies: kinase activity changes about 35 times more than receptor occupancy."},
 {p:2,title:'Adaptation',chips:'adapt',draw:scF6,text:"When attractant is added, tumbling drops at once, then recovers over seconds to exactly its old level. The cell therefore responds to relative changes, not to absolute concentrations, and can keep climbing a gradient over an enormous range. Pick a stimulus or a mutant to see what each part contributes: without CheR and CheB there is no recovery, without CheZ the signal lingers, and without CheY the motor never hears from the receptors."},
 {p:2,title:'Same parts, opposite sign',draw:scF7,text:"The E. coli circuit is the textbook case, but it is not the only wiring. In Bacillus subtilis an attractant raises CheA activity, and CheY-P makes the motor turn counter-clockwise, which gives a run. The outcome is the same, longer runs up the gradient. B. subtilis also uses a phosphatase at the motor, FliY, and two further adaptation systems built from CheC, CheD and CheV, proteins that E. coli lacks."},
 {p:3,title:'Type IV pili and twitching',draw:scF8,text:"Type IV pili are thin fibres that a cell extends, attaches and retracts. Two ATPases work under a platform in the inner membrane: PilB feeds pilin into the base of the fibre and PilT removes it. Retraction is fast, about one micrometre per second, and a single pilus can pull with about 110 piconewtons. Pseudomonas aeruginosa steers twitching by sensing the pull itself, and competent pneumococci use a related retracting pilus to bring DNA to the cell."},
 {p:3,title:'Other ways to move',draw:scF9,text:"Flagellar swimming is only one strategy. Myxococcus glides on machinery that travels a helical path inside the cell; Flavobacterium drives a surface adhesin with a rotary motor; archaea swim with a filament related to pili and powered by ATP; spirochaetes spin their whole bodies. Several of these motors share one plan with the flagellar stator, a ring of five subunits turning around a pair, powered by ions crossing the inner membrane."}];
S.forEach(sc=>{const d=sc.draw;sc.draw=n=>{const o=d(n);return {vb:o.vb,s:ITAL(o.s)};};});
const CHIPS={rot:{list:['counter-clockwise: run','clockwise: tumble'],get:()=>rotSel,set:k=>rotSel=k},traj:{list:TRAJS.map(t=>t.k),get:()=>trSel,set:k=>trSel=k},adapt:{list:ADAPT.map(a=>a.k),get:()=>adSel,set:k=>adSel=k}};
