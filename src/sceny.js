// ================= SCENY ROZMÓW: grafiki do konferencji, rozmów z agentem, zawodnikiem, zarządem i federacją =================
// Jedna scena = jedno SVG 1200×200 (rysowane przycięte do szerokości okna — ważne rzeczy w środkowych 600 jednostkach).
function scL(pl,en){return typeof LANG!=='undefined'&&LANG==='en'?en:pl;}
function scnCol(){return SAVE.team!=null&&TEAMS[SAVE.team]?TEAMS[SAVE.team].color:'#ffb020';}
function scnPut(svg,x,y){return String(svg||'').replace(/^<svg class="face"/,`<svg x="${x}" y="${y}"`);}
function scnImg(src,x,y,z){return `<image href="${src}" x="${x}" y="${y}" width="${z}" height="${z}" preserveAspectRatio="xMidYMin slice"/>`;}
function scnCoach(z,x,y){const c=SAVE.coach;if(!c)return '';return scnPut(faceSvg(c.face,{size:z,age:typeof coachAge==='function'?coachAge(c):45,color:scnCol(),kind:'coach',outfit:c.outfit,look:c.look,bare:1}),x,y);}
function scnPl(p,z,x,y){if(!p)return '';if(typeof FP!=='undefined'&&FP.ok&&!p.jr&&typeof fpPick==='function'){const f=fpPick(p);if(f)return scnImg('twarze/'+encodeURI(f),x,y,z);}
  const t=p.tm>=0?TEAMS[p.tm]:null;const kit=t&&typeof teamKit==='function'?teamKit(p.tm).h:null;
  return scnPut(faceSvg(p.id,{size:z,age:p.age,color:t?t.color:'#64748b',kit,kind:p.jr?'junior':'player',nat:typeof pNat==='function'?pNat(p):p.nat,bare:1}),x,y);}
function scnSuit(seed,age,col,z,x,y,fem){return scnPut(faceSvg(seed,{size:z,age,color:col,kind:'coach',fem:!!fem,bare:1}),x,y);}
function scnFem(seed,p){return (hashN(String(seed))%100)<p;}
function scnTxt(x,y,t,o){o=o||{};return `<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-size="${o.s||11}" font-weight="${o.w||700}" fill="${o.f||'#e5e7eb'}" font-family="Barlow Condensed,Arial,sans-serif"${o.op?` opacity="${o.op}"`:''}>${esc(t)}</text>`;}
// tabliczka z nazwiskiem na blacie
function scnPlate(x,y,name,sub,col){y=Math.min(y,sub?172:180);/* tabliczka nie wychodzi poza dół obrazka */const w=Math.max(84,String(name).length*6.4+18,String(sub||'').length*4.6+16);
  return `<rect x="${x-w/2}" y="${y}" width="${w}" height="${sub?26:17}" rx="2" fill="#f1f5f9"/><rect x="${x-w/2}" y="${y}" width="${w}" height="3" fill="${col||scnCol()}"/>${scnTxt(x,y+13,name,{s:11,f:'#0f172a'})}${sub?scnTxt(x,y+23,sub,{s:8.5,w:600,f:'#475569'}):''}`;}
// sylwetka od tyłu (dziennikarze, publiczność)
function scnBack(x,y,r,f){return `<path d="M${x-r*2.3} 200 Q${x-r*2.1} ${y+r*0.9} ${x} ${y+r*0.85} Q${x+r*2.1} ${y+r*0.9} ${x+r*2.3} 200Z" fill="${f||'#06080d'}"/><ellipse cx="${x}" cy="${y}" rx="${r*0.82}" ry="${r}" fill="${f||'#06080d'}"/>`;}
function scnDefs(k){return `<defs><radialGradient id="scSp${k}" cx="50%" cy="0%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <linearGradient id="scVg${k}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".22" stop-color="#000" stop-opacity="0"/><stop offset=".78" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>
  <linearGradient id="scWd${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4a32"/><stop offset=".12" stop-color="#4a3222"/><stop offset="1" stop-color="#24170f"/></linearGradient>
  <linearGradient id="scSky${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e3a5f"/><stop offset=".7" stop-color="#c2703d"/><stop offset="1" stop-color="#f4a261"/></linearGradient>
  <filter id="scBl${k}"><feGaussianBlur stdDeviation=".8"/></filter><radialGradient id="scFl${k}"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".25" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`;}
function scnWrap(k,body,cap){return `<div class="scn" role="img" aria-label="${esc(cap||'')}"><svg viewBox="0 0 1200 200" preserveAspectRatio="xMidYMid slice">${scnDefs(k)}${body}<rect width="1200" height="200" fill="url(#scVg${k})"/></svg>${cap?`<div class="scncap">${esc(cap)}</div>`:''}</div>`;}
let SCN_N=0;
// okno z panoramą miasta
function scnWindow(x,y,w,h,k){let b='';const r=mulberry32(strSeed('okno'+x));for(let i=0;i<12;i++){const bw=w/9+r()*w/10,bx=x+i*w/11-6,bh=h*(0.25+r()*0.5);b+=`<rect x="${bx.toFixed(0)}" y="${(y+h-bh).toFixed(0)}" width="${bw.toFixed(0)}" height="${bh.toFixed(0)}" fill="#141c2c"/>`;
   for(let j=0;j<6;j++)if(r()<0.45)b+=`<rect x="${(bx+3+r()*(bw-8)).toFixed(0)}" y="${(y+h-bh+4+r()*(bh-8)).toFixed(0)}" width="3" height="3" fill="#fcd34d" opacity=".8"/>`;}
  return `<rect x="${x-6}" y="${y-6}" width="${w+12}" height="${h+12}" fill="#2a2f3a"/><svg x="${x}" y="${y}" width="${w}" height="${h}" overflow="hidden"><rect x="0" y="0" width="${w}" height="${h}" fill="url(#scSky${k})"/><g transform="translate(${-x} ${-y})">${b}</g></svg><path d="M${x+w/2} ${y} V${y+h} M${x} ${y+h*0.45} H${x+w}" stroke="#2a2f3a" stroke-width="5"/>`;}
// regał z książkami / segregatorami
function scnShelf(x,y,w,h){let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#2b2118"/>`;const r=mulberry32(strSeed('pol'+x));const C=['#7f1d1d','#1e3a8a','#14532d','#78350f','#334155','#a16207','#581c87'];
  for(let rr=0;rr<3;rr++){const yy=y+8+rr*(h-10)/3;let xx=x+6;while(xx<x+w-14){const bw=6+r()*7,bh=(h-10)/3-10-r()*8;s+=`<rect x="${xx.toFixed(0)}" y="${(yy+(h-10)/3-10-bh).toFixed(0)}" width="${bw.toFixed(0)}" height="${bh.toFixed(0)}" fill="${C[Math.floor(r()*C.length)]}"/>`;xx+=bw+1.5;}
   s+=`<rect x="${x}" y="${(yy+(h-10)/3-10).toFixed(0)}" width="${w}" height="4" fill="#4a3826"/>`;}return s;}
function scnDesk(x,w,k){return `<rect x="${x}" y="150" width="${w}" height="50" fill="url(#scWd${k})"/><rect x="${x-8}" y="146" width="${w+16}" height="7" rx="2" fill="#7a573c"/>`;}

// ---- flagi reprezentacji (paski/proste wzory) ----
const SC_FLAG={PL:['h','#ffffff','#dc143c'],DE:['h','#111111','#dd0000','#ffce00'],IT:['v','#009246','#ffffff','#ce2b37'],TR:['tr'],BR:['br'],FR:['v','#0055a4','#ffffff','#ef4135'],RS:['h','#c6363c','#0c4076','#ffffff'],
  US:['us'],AR:['h','#74acdf','#ffffff','#74acdf'],CU:['cu'],SI:['h','#ffffff','#0000ff','#ff0000'],BG:['h','#ffffff','#00966e','#d62612'],NL:['h','#ae1c28','#ffffff','#21468b'],BE:['v','#111111','#fdda24','#ef3340'],
  CA:['ca'],JP:['jp'],IR:['h','#239f40','#ffffff','#da0000'],UA:['h','#0057b7','#ffd700'],CZ:['cz'],FI:['fi']};
function scnFlag(c,x,y,w,h){const F=SC_FLAG[c]||['h','#ffffff',(typeof NT_COL!=='undefined'&&NT_COL[c])||'#64748b'];const t=F[0];let b='';
  if(t==='h'||t==='v'){const n=F.length-1;for(let i=0;i<n;i++)b+=t==='h'?`<rect x="${x}" y="${(y+h*i/n).toFixed(2)}" width="${w}" height="${(h/n+.3).toFixed(2)}" fill="${F[i+1]}"/>`:`<rect x="${(x+w*i/n).toFixed(2)}" y="${y}" width="${(w/n+.3).toFixed(2)}" height="${h}" fill="${F[i+1]}"/>`;}
  else if(t==='tr')b=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#e30a17"/><circle cx="${x+w*.4}" cy="${y+h/2}" r="${h*.27}" fill="#fff"/><circle cx="${x+w*.45}" cy="${y+h/2}" r="${h*.22}" fill="#e30a17"/>`;
  else if(t==='br')b=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#009c3b"/><path d="M${x+w*.08} ${y+h/2} L${x+w/2} ${y+h*.1} L${x+w*.92} ${y+h/2} L${x+w/2} ${y+h*.9}Z" fill="#ffdf00"/><circle cx="${x+w/2}" cy="${y+h/2}" r="${h*.22}" fill="#002776"/>`;
  else if(t==='us'){for(let i=0;i<7;i++)b+=`<rect x="${x}" y="${(y+h*i*2/13).toFixed(2)}" width="${w}" height="${(h/13).toFixed(2)}" fill="#b22234"/>`;b=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/>`+b+`<rect x="${x}" y="${y}" width="${w*.4}" height="${h*7/13}" fill="#3c3b6e"/>`;}
  else if(t==='cu'){b=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#002a8f"/>`;for(let i=1;i<5;i+=2)b+=`<rect x="${x}" y="${(y+h*i/5).toFixed(2)}" width="${w}" height="${(h/5).toFixed(2)}" fill="#fff"/>`;b+=`<path d="M${x} ${y} L${x+w*.42} ${y+h/2} L${x} ${y+h}Z" fill="#cf142b"/>`;}
  else if(t==='ca')b=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/><rect x="${x}" y="${y}" width="${w/4}" height="${h}" fill="#d52b1e"/><rect x="${x+w*.75}" y="${y}" width="${w/4}" height="${h}" fill="#d52b1e"/><path d="M${x+w/2} ${y+h*.18} L${x+w*.6} ${y+h*.6} L${x+w/2} ${y+h*.52} L${x+w*.4} ${y+h*.6}Z" fill="#d52b1e"/>`;
  else if(t==='jp')b=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/><circle cx="${x+w/2}" cy="${y+h/2}" r="${h*.3}" fill="#bc002d"/>`;
  else if(t==='cz')b=`<rect x="${x}" y="${y}" width="${w}" height="${h/2}" fill="#fff"/><rect x="${x}" y="${y+h/2}" width="${w}" height="${h/2}" fill="#d7141a"/><path d="M${x} ${y} L${x+w*.5} ${y+h/2} L${x} ${y+h}Z" fill="#11457e"/>`;
  else if(t==='fi')b=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/><rect x="${x}" y="${y+h*.38}" width="${w}" height="${h*.24}" fill="#003580"/><rect x="${x+w*.28}" y="${y}" width="${w*.18}" height="${h}" fill="#003580"/>`;
  return `<g>${b}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#0006" stroke-width=".6"/></g>`;}
// ---- ścianka: logotypy obecnych sponsorów klubu (od tytularnego), a w reprezentacji — flaga i barwy ----
function scnWall(nt){const col=nt?((typeof NT_COL!=='undefined'&&NT_COL[nt])||'#dc2626'):scnCol();let w='';
  const ORD={tit:0,main:1,tech:2,mid:3};let sp=[];try{sp=(SAVE.spons&&SAVE.spons.act||[]).slice().sort((a,b)=>(ORD[a.cat]??9)-(ORD[b.cat]??9));}catch(e){}
  const short=nt?nt:myTeam().short;
  for(let r=0;r<5;r++)for(let c=0;c<14;c++){const x=c*96+(r%2)*48-30,y=r*34+4;const n=r*14+c;
    if(nt){w+=(c+r)%2?`<rect x="${x}" y="${y}" width="84" height="26" rx="3" fill="${col}" opacity=".35"/>${scnTxt(x+42,y+18,short,{s:14,op:.85})}`:scnFlag(nt,x+12,y+2,60,22);continue;}
    if(!sp.length||(c+r)%2){w+=`<rect x="${x}" y="${y}" width="84" height="26" rx="3" fill="${col}" opacity=".22"/>${scnTxt(x+42,y+18,short,{s:14,op:.55})}`;continue;}
    const S=sp[Math.floor(n/2)%sp.length];const mk=typeof spMark==='function'?spMark(S,20).replace('<svg class="spmark"',`<svg x="${x+4}" y="${y+3}"`):'';
    const nm=String(S.n||'').split(' ')[0].toUpperCase();
    w+=`<rect x="${x}" y="${y}" width="84" height="26" rx="3" fill="#f1f5f9" opacity=".85"/>${mk}${scnTxt(x+54,y+17.5,nm.length>8?nm.slice(0,8):nm,{s:nm.length>6?10:12,f:S.col||'#0f172a'})}`;}
  return w;}
// ---- konferencja prasowa ----
function scnPress(o){o=o||{};const k='pr';const nt=o.nt||null;const col=nt?((typeof NT_COL!=='undefined'&&NT_COL[nt])||'#dc2626'):scnCol();const t=myTeam();const wall=scnWall(nt);
  const mics=[['#dc2626','TV'],['#2563eb','R'],['#facc15','24'],['#16a34a','FM'],['#f97316','S']].map((m,i)=>{const x=562+i*19,tx=600+(x-600)*0.45;
    return `<path d="M${x} 146 L${tx} 128" stroke="#111" stroke-width="2.4"/><rect x="${tx-5}" y="114" width="10" height="16" rx="5" fill="#1f2937"/><rect x="${tx-8}" y="127" width="16" height="11" rx="1.5" fill="${m[0]}"/>${scnTxt(tx,135.5,m[1],{s:7,f:'#fff'})}`;}).join('');
  const fl=[[250,70],[930,55],[330,120],[860,115],[1040,90],[160,95]].map(([x,y],i)=>`<circle class="scnfl" style="animation-delay:${(i*0.73).toFixed(2)}s" cx="${x}" cy="${y}" r="34" fill="url(#scFl${k})"/>`).join('');
  const body=`<rect width="1200" height="200" fill="#111827"/><g filter="url(#scBl${k})">${wall}</g><rect width="1200" height="200" fill="#05080f" opacity=".38"/><rect width="1200" height="200" fill="url(#scSp${k})"/>
   ${scnCoach(124,538,20)}
   <rect x="330" y="150" width="540" height="50" fill="#0b1018"/><rect x="320" y="144" width="560" height="8" rx="2" fill="#2b3445"/><rect x="330" y="176" width="540" height="5" fill="${col}"/>
   ${mics}<rect x="676" y="119" width="11" height="27" rx="3" fill="#7dd3fc" opacity=".55"/><rect x="678" y="114" width="7" height="6" fill="#0ea5e9"/>
   ${scnPlate(600,154,SAVE.coach?`${SAVE.coach.first} ${SAVE.coach.last}`:scL('Trener','Manager'),nt?scL('selekcjoner · ','head coach · ')+natN(nt):scL('trener · ','manager · ')+t.short,col)}
   ${scnBack(250,170,24)}${scnBack(345,186,22)}<rect x="360" y="146" width="52" height="30" rx="4" fill="#020305"/><circle cx="386" cy="161" r="10" fill="#111827" stroke="#334155" stroke-width="2"/>
   ${scnBack(860,182,23)}<rect x="880" y="126" width="11" height="20" rx="2" fill="#020305"/><rect x="882" y="128" width="7" height="14" fill="#93c5fd" opacity=".85"/>
   ${scnBack(960,168,26)}<rect x="900" y="132" width="78" height="40" rx="5" fill="#020305"/><rect x="968" y="140" width="26" height="22" rx="10" fill="#0b0f17" stroke="#1f2937" stroke-width="2"/><circle cx="913" cy="140" r="3" fill="#ef4444" class="scnrec"/>
   ${fl}`;
  return scnWrap(k,body,o.cap||scL('Sala konferencyjna','Press room'));}

// ---- rozmowa z agentem ----
function scnAgent(p,o){o=o||{};const k='ag';const a=agentOf(p);const st=a.S?a.S[0]:'';
  const body=`<rect width="1200" height="200" fill="#1c222d"/><rect y="118" width="1200" height="82" fill="#2a2119"/>${scnWindow(250,18,250,112,k)}${scnShelf(720,14,230,126)}
   <rect x="560" y="30" width="80" height="56" fill="#f8fafc" opacity=".9"/><rect x="566" y="36" width="68" height="44" fill="${scnCol()}" opacity=".55"/>${scnTxt(600,64,myTeam().short,{s:14,f:'#fff'})}
   ${scnCoach(122,388,24)}${scnSuit('ag'+a.first+a.last,40+hashN(a.last)%20,'#1f2937',122,690,24,/a$/.test(a.first))}
   ${scnDesk(300,600,k)}
   <g transform="rotate(-6 570 158)"><rect x="540" y="150" width="62" height="40" fill="#f8fafc"/><path d="M546 160 H594 M546 166 H590 M546 172 H594 M546 178 H576" stroke="#94a3b8" stroke-width="1.4"/>${scnTxt(571,157,scL('KONTRAKT','CONTRACT'),{s:7,f:'#0f172a'})}</g>
   <rect x="612" y="160" width="42" height="7" rx="3" fill="#1e293b" transform="rotate(14 633 163)"/><rect x="504" y="152" width="14" height="17" rx="2" fill="#e2e8f0"/><path d="M518 156 q7 2 0 9" stroke="#e2e8f0" stroke-width="2" fill="none"/>
   ${scnPlate(450,172,SAVE.coach?SAVE.coach.last:scL('Trener','Manager'),scL('trener','manager'))}${scnPlate(752,172,`${a.first} ${a.last}`,scL('agent zawodnika: ','agent of ')+p.first[0]+'. '+p.last,'#64748b')}`;
  return scnWrap(k,body,o.cap||scL('Spotkanie z agentem','Meeting with an agent'));}

// ---- rozmowa z zawodnikiem (gabinet trenera) ----
function scnPlayer(p,o){o=o||{};const k='pl';const col=scnCol();
  const court=`<rect x="530" y="22" width="140" height="92" rx="3" fill="#f8fafc"/><rect x="540" y="30" width="120" height="76" fill="none" stroke="#16a34a" stroke-width="2"/><path d="M600 30 V106 M560 30 V106 M640 30 V106" stroke="#16a34a" stroke-width="1.4"/><path d="M600 30 V106" stroke="#0f172a" stroke-width="2.4"/>
    ${[[552,44],[552,68],[552,92],[575,56],[575,82]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#2563eb"/>`).join('')}${[[630,50],[648,74],[628,96]].map(([x,y])=>`<path d="M${x-4} ${y-4} L${x+4} ${y+4} M${x+4} ${y-4} L${x-4} ${y+4}" stroke="#dc2626" stroke-width="2"/>`).join('')}<path d="M580 70 Q600 52 622 62" stroke="#f59e0b" stroke-width="2" fill="none" stroke-dasharray="4 3"/>`;
  const body=`<rect width="1200" height="200" fill="#18202c"/><rect y="124" width="1200" height="76" fill="#232b38"/>${court}
   <path d="M260 26 L330 26 L295 80 Z" fill="${col}"/>${scnTxt(295,46,myTeam().short,{s:11,f:'#fff'})}
   <rect x="870" y="70" width="120" height="6" fill="#4a3826"/>${[0,1,2].map(i=>`<path d="M${890+i*36} 70 l-8 -24 h16 z" fill="#fbbf24"/><rect x="${886+i*36}" y="62" width="8" height="8" fill="#b45309"/>`).join('')}
   ${scnCoach(118,392,28)}${scnPl(p,118,690,28)}${scnDesk(300,600,k)}
   <rect x="560" y="154" width="80" height="22" rx="2" fill="#0f172a"/><rect x="564" y="157" width="72" height="14" fill="#38bdf8" opacity=".35"/><rect x="655" y="156" width="14" height="18" rx="3" fill="#7dd3fc" opacity=".5"/>
   ${scnPlate(451,176,SAVE.coach?SAVE.coach.last:scL('Trener','Manager'),scL('trener','manager'))}${scnPlate(749,176,`${p.first} ${p.last}`,POS_NAMES[p.pos]+' · '+p.age+scL(' l.',' y/o'))}`;
  return scnWrap(k,body,o.cap||scL('Gabinet trenera',"Manager's office"));}

// ---- spotkanie z zarządem ----
function scnBoard(o){o=o||{};const k='bd';const col=scnCol();const T=[scL('Prezes','Chairman'),scL('Dyrektor sportowy','Sporting director'),scL('Dyrektor finansowy','Finance director')];
  const body=`<rect width="1200" height="200" fill="#151b25"/>${scnWindow(250,16,700,104,k)}<rect y="124" width="1200" height="76" fill="#1f2530"/>
   ${T.map((n,i)=>scnSuit('zarz'+SAVE.team+i,52+i*4,['#334155','#1e293b','#3f3f46'][i],104,[322,432,542][i],40,i>0&&scnFem('zf'+SAVE.team+i,30))).join('')}${scnCoach(116,742,28)}
   <path d="M230 150 L970 150 L1000 200 L200 200 Z" fill="#2b2017"/><rect x="226" y="144" width="748" height="8" rx="2" fill="#6b4a32"/>
   ${[374,484,594].map(x=>`<rect x="${x-14}" y="154" width="28" height="18" fill="#f8fafc" opacity=".85"/>`).join('')}<rect x="770" y="153" width="58" height="22" rx="2" fill="#f8fafc" opacity=".9"/><path d="M776 160 H820 M776 166 H812" stroke="#94a3b8" stroke-width="1.3"/>
   ${T.map((n,i)=>scnPlate([374,484,594][i],176,n,'',col)).join('')}${scnPlate(800,170,SAVE.coach?SAVE.coach.last:scL('Trener','Manager'),scL('trener','manager'))}`;
  return scnWrap(k,body,o.cap||scL('Sala zarządu','Boardroom'));}

// ---- rozmowa z federacją (reprezentacja) ----
function scnFed(c,o){o=o||{};const k='fd';const col=(typeof NT_COL!=='undefined'&&NT_COL[c])||'#dc2626';
  const body=`<rect width="1200" height="200" fill="#141a24"/><rect x="0" y="0" width="1200" height="20" fill="${col}" opacity=".85"/><rect x="0" y="20" width="1200" height="8" fill="#f8fafc" opacity=".8"/>
   <circle cx="662" cy="66" r="26" fill="none" stroke="${col}" stroke-width="5"/><circle cx="662" cy="66" r="19" fill="${col}" opacity=".25"/>${scnTxt(662,73,c,{s:17})}${scnTxt(662,108,scL('FEDERACJA','FEDERATION'),{s:10,op:.75})}${scnTxt(662,121,natN(c).toUpperCase(),{s:10,op:.75})}
   ${[0,1,2].map(i=>scnSuit('fed'+c+i,50+i*5,col,100,[262,372,482][i],44,i>0&&scnFem('ff'+c+i,30))).join('')}${scnCoach(116,742,28)}
   <rect x="230" y="150" width="400" height="50" fill="#0e131c"/><rect x="222" y="144" width="416" height="8" rx="2" fill="#2b3445"/><rect x="230" y="172" width="400" height="4" fill="${col}"/>
   <rect x="720" y="150" width="160" height="50" fill="#0e131c"/><rect x="714" y="144" width="172" height="8" rx="2" fill="#2b3445"/>
   ${scnPlate(312,156,scL('Prezes','President'),'',col)}${scnPlate(422,156,scL('Wiceprezes','Vice-president'),'',col)}${scnPlate(532,156,scL('Dyr. sportowy','Sporting dir.'),'',col)}${scnPlate(800,156,SAVE.coach?SAVE.coach.last:scL('Trener','Manager'),scL('kandydat','candidate'),col)}`;
  return scnWrap(k,body,o.cap||scL('Rozmowa rekrutacyjna','Job interview'));}
function scnSafe(f){try{return f();}catch(e){console.error(e);return '';}}

// ---- podpięcie ----
{const _m=mdMailHtml;mdMailHtml=function(m){const h=_m.apply(this,arguments);const b=m&&m.b||{};const M=typeof MD==='function'?MD():null;const P=M&&(b.w==='pre'?M.pre:M.post);const op=P&&P.op;const ntc=op!=null&&typeof isNT==='function'&&isNT(op)&&typeof myNT==='function'?myNT():null;return scnSafe(()=>scnPress({nt:ntc,cap:b.w==='pre'?scL('Konferencja przed meczem','Pre-match press conference'):scL('Konferencja po meczu','Post-match press conference')}))+h;};}
{const _c=mdPreCard;mdPreCard=function(){const h=_c.apply(this,arguments);if(!h)return h;const i=h.indexOf('</h2>');return i<0?h:h.slice(0,i+5)+scnSafe(()=>scnPress({cap:scL('Konferencja przed meczem','Pre-match press conference')}))+h.slice(i+5);};}
{const _mb=mailBodyHtml;mailBodyHtml=function(m){const h=_mb.apply(this,arguments);const b=m&&m.b||{};
  if(b.type==='ag'){const q=SAVE.ag&&SAVE.ag.q.find(x=>x.id===b.id);const P=q&&PLAYERS[q.pid];if(P)return scnSafe(()=>scnAgent(P.p))+h;}
  if(b.type==='ix'){const q=SAVE.ix&&SAVE.ix.q.find(x=>x.id===b.id);const P=q&&PLAYERS[q.pid];if(P)return scnSafe(()=>scnPlayer(P.p))+h;}
  if(b.type==='bm'&&SAVE.bm&&SAVE.bm.q.find(x=>x.id===b.id))return scnSafe(()=>scnBoard())+h;
  if(b.type==='ntinv')return scnSafe(()=>scnFed(b.c))+h;
  return h;};}
{const _v=bmView;bmView=function(){const h=_v.apply(this,arguments);const k='<div class="card"><h2>Spotkanie z zarządem';const i=h.indexOf(k);return i<0?h:h.slice(0,i)+'<div class="card">'+scnSafe(()=>scnBoard())+h.slice(i+18);};}
{const _v=ntIntModal;ntIntModal=function(){const h=_v.apply(this,arguments);const I=ui.ntInt;if(!h||!I)return h;return h.replace('<div class="mcard">','<div class="mcard scnm">'+scnSafe(()=>scnFed(I.c)));};}
{const _v=negModal;negModal=function(){const h=_v.apply(this,arguments);const n=typeof NG==='function'?NG():null;const P=n&&PLAYERS[n.pid];if(!h||!P)return h;
  return h.replace('<div class="mcard ngcard">','<div class="mcard ngcard">'+scnSafe(()=>scnAgent(P.p,{cap:n.kind==='renew'?scL('Negocjacje: przedłużenie kontraktu','Negotiations: contract extension'):scL('Negocjacje transferowe','Transfer negotiations')})));};}
