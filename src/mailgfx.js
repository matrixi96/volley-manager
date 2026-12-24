// ================= GRAFIKI WIADOMOŚCI + KARTA ZAWODNIKA Z POCZTY =================
// Każda wiadomość bez własnej grafiki dostaje scenę według kategorii (gabinet lekarski, trening, trybuny skauta,
// biuro transferów, sponsorzy, finanse, szatnia, biuro ligi, social media, klub, hala, zarząd, media) — z prawdziwymi
// osobami z klubu (lekarz, asystent, skaut, dyrektor finansowy, kapitan…) i twarzą zawodnika, którego dotyczy wiadomość.
// Jeśli w wiadomości pada nazwisko zawodnika, pod treścią są przyciski do jego karty.
const mgL=(p,e)=>typeof LANG!=='undefined'&&LANG==='en'?e:p;
// ---- osoby ----
function mgStaff(role,z,x,y,seed,col){const st=SAVE.staff&&SAVE.staff[role];if(st)return scnPut(sFace(st,z),x,y);return scnSuit((seed||role)+(SAVE.team||0),48,col||'#1f2937',z,x,y,scnFem((seed||role)+SAVE.team,30));}
function mgStaffName(role,def){const st=SAVE.staff&&SAVE.staff[role];return st?`${st.first} ${st.last}`:def;}
// ---- zawodnicy w treści: indeks „Imię Nazwisko” → zawodnik (odświeżany, gdy zmienia się dzień lub liczba zawodników) ----
let MG_IDX=null;
function mgIndex(){const P=W().players;const key=(SAVE._now||today())+':'+P.length;if(MG_IDX&&MG_IDX.key===key)return MG_IDX.map;const map=new Map();
  for(const p of P){if(p.retired)continue;const n=`${p.first} ${p.last}`;const o=map.get(n);if(!o||(o.tm!==SAVE.team&&p.tm===SAVE.team))map.set(n,p);}MG_IDX={key,map};return map;}
function mgPlayersIn(text){const map=mgIndex();const out=[];const s=String(text||'');if(s.length<5)return out;
  // szukamy po nazwiskach (szybko), potem sprawdzamy pełne „Imię Nazwisko”
  const words=new Set(s.match(/[\p{L}][\p{L}'’\-]+/gu)||[]);
  for(const [n,p] of map){if(!words.has(p.last))continue;if(s.includes(n)&&!out.includes(p))out.push(p);if(out.length>=3)break;}
  return out.sort((a,b)=>(b.tm===SAVE.team)-(a.tm===SAVE.team));}
// ---- elementy scen ----
const mgBg=(c1,c2)=>`<defs><linearGradient id="mgbg${c1.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="1200" height="200" fill="url(#mgbg${c1.slice(1)})"/>`;
const mgFloor=(y,c)=>`<rect y="${y}" width="1200" height="${200-y}" fill="${c}"/>`;
function mgPlatePl(p,x,y){return p?scnPlate(x,y,`${p.first} ${p.last}`,`${POS_NAMES[p.pos]||''} · ${p.age}${mgL(' l.',' y/o')}`):'';}
function mgFacePl(p,x,y,z){return p?scnPl(p,z||110,x,y):'';}
// ---- sceny kategorii ----
function mgMed(p){const k='md';return scnWrap(k,`${mgBg('#1d3340','#10202a')}${mgFloor(150,'#c9d6de')}
  <rect x="140" y="26" width="150" height="92" rx="6" fill="#0b1620" stroke="#5b7486" stroke-width="3"/><rect x="150" y="34" width="130" height="76" fill="#cfe8ff" opacity=".18"/>
  ${[0,1,2,3,4].map(i=>`<path d="M${170+i*0} ${50+i*11} Q215 ${44+i*11} 260 ${50+i*11}" stroke="#e0f2fe" stroke-opacity=".75" stroke-width="3" fill="none"/>`).join('')}<path d="M215 40 V108" stroke="#e0f2fe" stroke-opacity=".8" stroke-width="4"/>
  <rect x="980" y="30" width="70" height="70" rx="10" fill="#16a34a"/><path d="M1015 44 V86 M994 65 H1036" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
  <rect x="640" y="128" width="300" height="22" rx="6" fill="#e5e7eb"/><rect x="650" y="150" width="10" height="40" fill="#94a3b8"/><rect x="920" y="150" width="10" height="40" fill="#94a3b8"/>
  ${mgStaff('med',112,388,28,'lek','#e5e7eb')}${mgFacePl(p,700,20)}
  ${scnPlate(444,172,mgStaffName('med',mgL('Lekarz klubowy','Club doctor')),mgL('lekarz','doctor'))}${mgPlatePl(p,756,172)}`,mgL('Gabinet lekarski','Medical room'));}
function mgTrain(p){const k='tr';const cones=[200,280,360,860,940,1020].map((x,i)=>`<path d="M${x} 186 l10 -22 l10 22 z" fill="#f97316"/><rect x="${x-2}" y="184" width="24" height="4" fill="#ea580c"/>`).join('');
  return scnWrap(k,`${mgBg('#253246','#141c29')}${mgFloor(140,'#b7793d')}<path d="M0 140 L1200 140" stroke="#fff" stroke-width="3" opacity=".8"/><path d="M600 140 L560 200 M600 140 L640 200" stroke="#fff" stroke-width="2" opacity=".5"/>
  <rect x="80" y="40" width="1040" height="14" fill="#0b1018" opacity=".5"/>${scnTxt(600,51,(myTeam().short+' · '+mgL('TRENING','TRAINING')),{s:10,op:.7})}
  <rect x="1060" y="112" width="70" height="40" rx="4" fill="#1f2937"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${1072+(i%3)*22}" cy="${124+Math.floor(i/3)*16}" r="9" fill="#facc15" stroke="#1d4ed8" stroke-width="2"/>`).join('')}
  ${mgStaff('asy',112,388,30,'asy','#0f766e')}${mgFacePl(p,700,22)}${cones}
  ${scnPlate(444,174,mgStaffName('asy',mgL('Asystent trenera','Assistant coach')),mgL('asystent','assistant'))}${mgPlatePl(p,756,174)}`,mgL('Hala treningowa','Training hall'));}
function mgScout(p){const k='sk';const sc=(SAVE.scouts||[])[0];const rows=[0,1,2,3].map(i=>`<rect x="0" y="${60+i*24}" width="1200" height="20" fill="#1e293b" opacity="${0.9-i*0.12}"/>`).join('');
  const crowd=Array.from({length:60},(_,i)=>`<circle cx="${(i*97)%1200}" cy="${62+((i*7)%4)*24}" r="6" fill="#334155"/>`).join('');
  return scnWrap(k,`${mgBg('#0f172a','#0b1220')}<rect y="0" width="1200" height="56" fill="#0b1220"/>${rows}${crowd}${mgFloor(156,'#b7793d')}<path d="M0 156 H1200" stroke="#fff" stroke-width="2"/>
  ${sc?scnPut(sFace(sc,112),380,30):scnSuit('skaut'+SAVE.team,50,'#334155',112,380,30)}<g transform="translate(470,96)"><circle cx="0" cy="0" r="12" fill="#111827" stroke="#64748b" stroke-width="3"/><circle cx="26" cy="0" r="12" fill="#111827" stroke="#64748b" stroke-width="3"/><rect x="8" y="-5" width="10" height="10" fill="#64748b"/></g>
  <rect x="300" y="120" width="58" height="44" rx="3" fill="#fef9c3"/>${[0,1,2,3].map(i=>`<path d="M308 ${132+i*8} H350" stroke="#64748b" stroke-width="2"/>`).join('')}
  ${mgFacePl(p,700,24)}${scnPlate(436,176,sc?`${sc.first} ${sc.last}`:mgL('Skaut','Scout'),mgL('skaut','scout'))}${p?scnPlate(756,176,`${p.first} ${p.last}`,mgL('obserwowany','being watched')):''}`,mgL('Trybuny — obserwacja','In the stands — scouting'));}
function mgTrans(p){const k='tf';return scnWrap(k,`<rect width="1200" height="200" fill="#1a2230"/>${scnWindow(860,20,260,110,k)}${scnShelf(80,30,200,90)}
  ${scnSuit('dyr'+(SAVE.team||0),52,'#1f2937',112,388,28,scnFem('dyr'+SAVE.team,25))}${mgFacePl(p,700,24)}${scnDesk(300,600,k)}
  <rect x="530" y="150" width="70" height="44" fill="#f8fafc" transform="rotate(-6 565 172)"/>${[0,1,2,3].map(i=>`<path d="M${538} ${160+i*7} H${590}" stroke="#94a3b8" stroke-width="2" transform="rotate(-6 565 172)"/>`).join('')}<path d="M600 168 l36 -16" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
  ${scnPlate(444,176,mgL('Dyrektor sportowy','Sporting director'),myTeam().short)}${mgPlatePl(p,756,176)}`,mgL('Biuro dyrektora sportowego',"Sporting director's office"));}
function mgSpon(p,m){const k='sp';const sp=(SAVE.spons&&SAVE.spons.act)||[];const tt=String((m&&m.t)||'');const mm=tt.match(/:\s*([^:()]+?)\s*(?:\(|$)/);const wk=m&&m.b&&m.b.type==='spons';/* oferty — jeszcze nic nie podpisano */let S=(wk&&m.b.L&&m.b.L[0])||sp.find(x=>x&&x.n&&tt.includes(x.n))||(mm&&mm[1].length<40?{n:mm[1].trim()}:null)||sp[sp.length-1];const mk=S&&typeof spMark==='function'?spMark(S,64).replace('<svg class="spmark"','<svg x="568" y="34"'):'';
  return scnWrap(k,`<rect width="1200" height="200" fill="#111827"/><g filter="url(#scBl${k})">${scnWall()}</g><rect width="1200" height="200" fill="#05080f" opacity=".45"/>
  <rect x="520" y="22" width="160" height="96" rx="10" fill="#f8fafc" opacity=".95"/>${mk}${S?scnTxt(600,112,String(S.n).toUpperCase().slice(0,18),{s:12,f:'#0f172a'}):scnTxt(600,78,mgL('SPONSOR','SPONSOR'),{s:16,f:'#0f172a'})}
  ${scnSuit('mkt'+(SAVE.team||0),44,'#1e3a8a',108,330,40)}${scnSuit('spr'+((S&&S.n)||'x'),50,'#334155',108,762,40)}
  ${scnPlate(384,180,mgL('Dział marketingu','Marketing'),myTeam().short)}${scnPlate(816,180,S?S.n:mgL('Sponsor','Sponsor'),wk&&m.b.L?mgL('najlepsza oferta','best offer'):mgL('partner','partner'))}`,wk&&m.b.L?mgL('Oferty sponsorskie','Sponsor offers'):mgL('Podpisanie umowy','Signing the deal'));}
function mgFin(p){const k='fn';const bars=[42,58,36,70,64,82,55,90].map((v,i)=>`<rect x="${880+i*30}" y="${120-v}" width="20" height="${v}" fill="${i%3===2?'#ef4444':'#22c55e'}" opacity=".85"/>`).join('');
  return scnWrap(k,`<rect width="1200" height="200" fill="#161e2b"/><rect x="860" y="20" width="270" height="112" rx="6" fill="#0b1220" stroke="#334155" stroke-width="3"/>${bars}<path d="M880 120 H1120" stroke="#475569" stroke-width="2"/>
  ${scnShelf(80,30,200,90)}${mgStaff('fin',112,388,28,'fin','#1f2937')}${scnDesk(300,600,k)}
  <rect x="560" y="150" width="46" height="34" rx="4" fill="#1f2937"/>${[0,1,2,3,4,5].map(i=>`<rect x="${565+(i%3)*13}" y="${162+Math.floor(i/3)*10}" width="9" height="7" fill="#64748b"/>`).join('')}<rect x="565" y="153" width="36" height="6" fill="#86efac"/>
  ${[0,1,2,3].map(i=>`<ellipse cx="680" cy="${176-i*6}" rx="18" ry="5" fill="#eab308" stroke="#a16207"/>`).join('')}
  ${scnPlate(444,176,mgStaffName('fin',mgL('Dyrektor finansowy','Finance director')),mgL('finanse','finance'))}${mgFacePl(p,720,26,96)}`,mgL('Dział finansów','Finance department'));}
function mgTeam(p){const k='dr';const t=myTeam();const cap=typeof myCaptain==='function'?myCaptain():null;const who=p||cap;
  const lockers=Array.from({length:12},(_,i)=>`<rect x="${20+i*98}" y="18" width="88" height="128" rx="4" fill="#1e293b" stroke="#0b1220" stroke-width="3"/><rect x="${56+i*98}" y="70" width="16" height="4" fill="#64748b"/>`).join('');
  const shirts=[1,3,8,10].map((x,i)=>`<g transform="translate(${64+x*98},44) scale(.42)">${pzShirt({last:'',num:[4,7,11,15][i]},scnCol(),0,0)}</g>`).join('');
  return scnWrap(k,`<rect width="1200" height="200" fill="#0f172a"/>${lockers}${shirts}<rect x="0" y="150" width="1200" height="14" fill="#7c5a3a"/><rect y="164" width="1200" height="36" fill="#1f2937"/>
  ${who?scnPl(who,116,542,22):''}${who?scnPlate(600,178,`${who.first} ${who.last}`,who===cap&&!p?mgL('kapitan','captain'):`${POS_NAMES[who.pos]||''}`):''}`,mgL('Szatnia','Dressing room'));}
function mgLiga(p){const k='lg2';let rows='';try{const ph=S().phase;const tb=(ph==='liga'||ph==='po'||ph==='end')?leagueTable():null;(tb||[]).slice(0,5).forEach((r,i)=>{const T=TEAMS[r.i];rows+=`${scnTxt(890,52+i*18,`${i+1}. ${T?T.short:''}`,{a:'start',s:11,f:'#e2e8f0'})}${scnTxt(1100,52+i*18,String(r.pts!=null?r.pts:''),{a:'end',s:11,f:'#facc15'})}`;});}catch(e){}
  return scnWrap(k,`<rect width="1200" height="200" fill="#1b1730"/><rect x="870" y="26" width="250" height="110" rx="6" fill="#0b0920" stroke="#4c3d7a" stroke-width="3"/>${rows||scnTxt(995,86,LG_N[myLg()]||'',{s:14,f:'#e2e8f0'})}
  <path d="M220 60 h70 v20 q0 34 -35 40 q-35 -6 -35 -40 z" fill="#facc15"/><rect x="245" y="120" width="20" height="18" fill="#ca8a04"/><rect x="228" y="138" width="54" height="12" rx="2" fill="#a16207"/>
  ${scnSuit('liga'+myLg(),56,'#312e81',112,388,30)}${mgFacePl(p,700,24)}${scnDesk(300,600,k)}
  ${scnPlate(444,176,mgL('Biuro ligi','League office'),LG_N[myLg()]||'')}${mgPlatePl(p,756,176)}`,mgL('Biuro ligi','League office'));}
function mgSoc(p){const k='so';const t=myTeam();const hearts=[[300,60],[360,120],[880,50],[940,130],[820,100]].map(([x,y])=>scnTxt(x,y,'❤',{s:22,f:'#e1306c',op:.8})).join('');
  return scnWrap(k,`<rect width="1200" height="200" fill="#1a1426"/><rect x="520" y="10" width="160" height="186" rx="20" fill="#0b0b12" stroke="#3f3f5a" stroke-width="4"/><rect x="532" y="30" width="136" height="150" rx="6" fill="#f8fafc"/>
  <g transform="translate(546,40)">${typeof teamCrest==='function'?teamCrest(SAVE.team,26).replace('<svg','<svg x="0" y="0"'):''}</g>${scnTxt(578,56,t.short,{a:'start',s:11,f:'#0f172a'})}<rect x="542" y="72" width="116" height="70" rx="4" fill="${scnCol()}" opacity=".85"/>${scnTxt(600,112,'🏐',{s:26})}${scnTxt(548,164,'❤ 1,2 tys.  💬 84',{a:'start',s:10,f:'#334155'})}
  ${mgStaff('soc',104,330,40,'soc','#7e22ce')}${hearts}${mgFacePl(p,760,40,104)}${scnPlate(382,180,mgStaffName('soc',mgL('Social media','Social media')),mgL('social media','social media'))}`,mgL('Social media klubu','Club social media'));}
function mgClub(p){const k='kb';const col=scnCol();return scnWrap(k,`${mgBg('#1e3a5f','#0f1c30')}${mgFloor(160,'#334155')}
  <path d="M360 160 V84 Q600 28 840 84 V160 Z" fill="#1f2937" stroke="#475569" stroke-width="3"/><path d="M360 84 Q600 28 840 84" fill="none" stroke="${col}" stroke-width="8"/>
  ${Array.from({length:8},(_,i)=>`<rect x="${392+i*54}" y="104" width="34" height="40" fill="#fde68a" opacity="${0.35+((i*7)%5)/10}"/>`).join('')}
  <g transform="translate(570,40)">${typeof teamCrest==='function'?teamCrest(SAVE.team,60).replace('<svg','<svg x="0" y="0"'):''}</g>
  ${[200,1000].map(x=>`<rect x="${x}" y="40" width="4" height="120" fill="#94a3b8"/><path d="M${x+4} 44 h60 l-10 14 l10 14 h-60 z" fill="${col}"/>`).join('')}${mgFacePl(p,900,60,96)}`,mgL('Klub','Club'));}
function mgMatch(p){const k='mc';const crowd=Array.from({length:90},(_,i)=>`<circle cx="${(i*53)%1200}" cy="${20+((i*13)%5)*14}" r="5" fill="hsl(${(i*37)%360},40%,45%)" opacity=".7"/>`).join('');
  return scnWrap(k,`<rect width="1200" height="200" fill="#0b1220"/>${crowd}<rect y="92" width="1200" height="108" fill="#b7793d"/><path d="M200 200 L380 96 H820 L1000 200" fill="#2563eb" opacity=".55"/><path d="M600 96 V200" stroke="#fff" stroke-width="4"/><rect x="596" y="70" width="8" height="40" fill="#e5e7eb"/>
  <rect x="520" y="14" width="160" height="40" rx="6" fill="#020617" stroke="#334155"/>${scnTxt(600,40,myTeam().short+'  vs',{s:14,f:'#facc15'})}${mgFacePl(p,860,70,100)}`,mgL('Hala','Arena'));}
const MG_CAT={med:mgMed,trening:mgTrain,skaut:mgScout,trans:mgTrans,spon:mgSpon,fin:mgFin,druz:mgTeam,liga:mgLiga,soc:mgSoc,klub:mgClub,mecz:mgMatch,
  zarz:p=>typeof scnBoard==='function'?scnBoard({}):'',media:p=>typeof scnPress==='function'?scnPress({}):''};
// ---- podpięcie do poczty ----
{const _mb=mailBodyHtml;mailBodyHtml=function(m){
  // stare wiadomości „… dołącza do zespołu …” sprzed prezentacji → prezentacja
  try{if(m&&m.b&&m.b.type==='text'&&/dołącza do zespołu/.test(String(m.t||m.b.x||''))&&SAVE.team!=null){const ps=mgPlayersIn(String(m.t)+' '+String(m.b.x||''));const p=ps.find(x=>x.tm===SAVE.team);
    if(p&&typeof pzMailHtml==='function'){const tx=String(m.b.x||m.t);let from=-1,fee=0;const mt=tx.match(/ z (.+?) za ([\d\s,\.]+ ?(?:mln|tys\.)? ?zł)/);if(mt){from=TEAMS.findIndex(x=>x&&x.name===mt[1]);fee=pzFee(mt[2]);}
      m.b={type:'sign',pid:p.id,from,fee};}}}catch(e){console.error(e);}
  let h=_mb.apply(this,arguments);if(!m)return h;
  try{const txt=String(m.t||'')+' '+String(h).replace(/<[^>]+>/g,' ');const ps=mgPlayersIn(txt);const p=ps[0]||null;
    if(!(m.b&&m.b.type==='lg')&&!/class="scn/.test(h)){const f=MG_CAT[m.cat];if(f){const g=scnSafe(()=>f(p,m));if(g)h=g+h;}}
    const links=ps.filter(x=>!h.includes(`openCard('${x.id}')`)&&!h.includes(`openCard(\\'${x.id}\\')`));
    if(links.length)h+=`<div class="mact mglinks">${links.map(x=>`<button class="ghost" onclick="openCard('${x.id}')">👤 ${esc(x.first)} ${esc(x.last)}${x.tm!==SAVE.team&&x.tm>=0&&TEAMS[x.tm]?` <small class="mut">· ${esc(TEAMS[x.tm].short)}</small>`:''}</button>`).join('')}</div>`;}catch(e){console.error(e);}
  return h;};}
