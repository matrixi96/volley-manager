// ================= BIURO TRENERA: zakładka „Mecz” poza meczem na żywo =================
// scena gabinetu, najbliższy mecz, teczka meczowa (odprawa / rywal / konferencja / przemowa), sprawy na biurku, gotowość drużyny, sezon i posada, terminarz, notatki asystenta
const BRL=(p,e)=>typeof LANG!=='undefined'&&LANG==='en'?e:p;
NAV_L.mecz='Biuro trenera';
function brKey(c){return c?[c.kind,c.h,c.a,S().n].join('|'):'';}
function brOp(c){return c?(c.h===SAVE.team?c.a:c.h):null;}
// ostatnie mecze ligowe drużyny (od najnowszego): 1 = wygrana, 0 = porażka
function brForm(ti,n){const s=S();const L=[];for(const rd of (s.results||[]).slice().reverse()){const g=rd.find(x=>x.h===ti||x.a===ti);if(!g)continue;const me=g.h===ti;L.push((me?g.sw[0]:g.sw[1])>(me?g.sw[1]:g.sw[0])?1:0);if(L.length>=(n||5))break;}return L;}
function brFormH(ti){const L=brForm(ti,5);if(!L.length)return `<span class="mut small">${BRL('brak meczów','no matches')}</span>`;return `<span class="brform">${L.slice().reverse().map(x=>`<i class="${x?'w':'l'}">${x?BRL('W','W'):BRL('P','L')}</i>`).join('')}</span>`;}
function brPos(ti){try{const s=S();if(s.phase!=='liga'&&s.phase!=='po')return null;if(lgOf(ti)!==myLg())return null;const i=leagueTable().findIndex(x=>x.i===ti);return i>=0?i+1:null;}catch(e){return null;}}
// bilans z rywalem w tym sezonie (liga, play-off, puchar)
function brH2H(op){const s=S();let w=0,l=0,last=null;for(const rd of (s.results||[]))for(const g of rd){if((g.h===SAVE.team&&g.a===op)||(g.a===SAVE.team&&g.h===op)){const me=g.h===SAVE.team;const a=me?g.sw[0]:g.sw[1],b=me?g.sw[1]:g.sw[0];if(a>b)w++;else l++;last=`${a}:${b}`;}}
  if(s.po)for(const sr of s.po.series)for(const g of sr.games)if(g.sw&&((g.h===SAVE.team&&g.a===op)||(g.a===SAVE.team&&g.h===op))){const me=g.h===SAVE.team;const a=me?g.sw[0]:g.sw[1],b=me?g.sw[1]:g.sw[0];if(a>b)w++;else l++;last=`${a}:${b}`;}
  return {w,l,last};}
// trofea klubu z czasów obecnego trenera (+ historia klubu, jeśli jest)
function brTrophies(){const co=coach();const T=TEAMS[SAVE.team];const L=[];if(co&&T)for(const t of co.trophies||[])if(String(t).includes(T.name))L.push(String(t).slice(0,2));
  try{if(typeof histClubTitles==='function')for(let i=0;i<histClubTitles(SAVE.team);i++)L.push('🏆');}catch(e){}return L;}
// ---- scena: gabinet trenera ----
function scnOffice(c){const k='of';const col=scnCol();const t=myTeam();const op=c?TEAMS[brOp(c)]:null;const ev=nextEvent();const days=c&&ev?daysBetween(today(),ev.d):null;
  const tro=brTrophies();let cups='';const n=Math.min(7,tro.length);
  for(let i=0;i<n;i++){const x=352+i*20;const ic=tro[i];cups+=ic.startsWith('🏆')?`<path d="M${x-6} 44 h12 l-2 10 q-4 4 -8 0 z" fill="#facc15"/><rect x="${x-1.5}" y="54" width="3" height="5" fill="#ca8a04"/><rect x="${x-5}" y="59" width="10" height="3" fill="#a16207"/>`
    :`<circle cx="${x}" cy="54" r="6" fill="${ic.startsWith('🥈')?'#cbd5e1':'#d97706'}"/><path d="M${x-4} 44 l4 6 l4 -6" stroke="${col}" stroke-width="2" fill="none"/>`;}
  if(!n)cups=scnTxt(410,56,BRL('miejsce na trofea','room for trophies'),{s:9,f:'#94a3b8'});
  const lu=myLineup();const dots=[[786,58],[786,82],[786,106],[812,58],[812,82],[812,106]];
  const board=`<rect x="740" y="26" width="250" height="104" rx="3" fill="#f8fafc"/><rect x="740" y="26" width="250" height="104" rx="3" fill="none" stroke="#94a3b8" stroke-width="3"/>
    <rect x="770" y="44" width="140" height="74" fill="none" stroke="#16a34a" stroke-width="1.6"/><path d="M840 44 V118" stroke="#0f172a" stroke-width="2.2"/><path d="M816 44 V118 M864 44 V118" stroke="#16a34a" stroke-width="1"/>
    ${dots.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="${col}"/>`).join('')}${[[868,62],[884,86],[866,106]].map(([x,y])=>`<path d="M${x-4} ${y-4} L${x+4} ${y+4} M${x+4} ${y-4} L${x-4} ${y+4}" stroke="#dc2626" stroke-width="2"/>`).join('')}
    <path d="M814 70 Q845 50 878 64" stroke="#f59e0b" stroke-width="2" fill="none" stroke-dasharray="4 3"/>
    ${scnTxt(950,58,op?'vs':'',{s:11,f:'#475569'})}${scnTxt(950,80,op?op.short:BRL('przerwa','break'),{s:op?18:12,w:700,f:'#0f172a'})}${scnTxt(950,100,c?(c.kind==='liga'?BRL('liga','league'):c.kind==='cup'?BRL('puchar','cup'):c.kind==='euro'?BRL('Europa','Europe'):c.kind==='po'?'play-off':BRL('sparing','friendly')):'',{s:10,f:'#64748b'})}`;
  const cal=`<rect x="1040" y="30" width="110" height="92" rx="4" fill="#f1f5f9"/><rect x="1040" y="30" width="110" height="22" rx="4" fill="${col}"/>${scnTxt(1095,46,BRL('do meczu','to the match'),{s:10,w:700,f:'#fff'})}
    ${scnTxt(1095,96,days==null?'—':days===0?BRL('dziś','today'):String(days),{s:days===0?22:34,w:800,f:'#0f172a'})}${scnTxt(1095,114,days==null||days===0?'':days===1?BRL('dzień','day'):BRL('dni','days'),{s:10,f:'#475569'})}`;
  const pennant=`<path d="M320 26 L320 32 L470 32 L470 26 Z" fill="#4a3826"/>${scnShelf(320,36,150,86)}<rect x="320" y="36" width="150" height="30" fill="#2b2118"/>${cups}`;
  const desk=`${scnDesk(380,420,k)}<rect x="418" y="128" width="96" height="22" rx="2" fill="#0f172a"/><rect x="422" y="131" width="88" height="14" fill="#38bdf8" opacity=".35"/>
    <rect x="690" y="134" width="84" height="16" rx="2" fill="#d6a756"/><rect x="690" y="134" width="84" height="5" fill="#b8893d"/>${scnTxt(732,147,BRL('TECZKA','FOLDER'),{s:8,w:700,f:'#5b3b12'})}
    <rect x="642" y="132" width="14" height="18" rx="3" fill="#f8fafc"/><path d="M656 137 q6 1 0 8" stroke="#f8fafc" stroke-width="2" fill="none"/>`;
  const flag=`<path d="M1010 140 L1010 70" stroke="#94a3b8" stroke-width="3"/><path d="M1010 72 L1060 82 L1010 94 Z" fill="${col}"/>${scnTxt(1028,86,t.short,{s:9,w:700,f:'#fff'})}`;
  const body=`<rect width="1200" height="200" fill="#1b2230"/><rect y="150" width="1200" height="50" fill="#222b39"/>${scnWindow(60,26,220,100,k)}${pennant}${board}${cal}
    ${scnCoach(124,540,26)}${desk}${scnPlate(600,176,SAVE.coach?`${SAVE.coach.first} ${SAVE.coach.last}`:BRL('Trener','Manager'),BRL('trener','manager')+' · '+t.short)}`;
  return scnWrap(k,body,BRL('Biuro trenera','Manager’s office'));}
// ---- najbliższy mecz ----
function brMatchCard(c,lab){const me=SAVE.team,op=brOp(c);const meHome=c.h===me;const ev=nextEvent();const pa=brPos(me),pb=brPos(op);const h=brH2H(op);
  const side=(ti,pos)=>`<div class="brteam"><div class="brname">${tDot(ti)}${tName(ti)}</div><div class="small mut">${pos?`${pos}. ${BRL('miejsce','place')} · `:''}${BRL('forma','form')} ${brFormH(ti)}</div></div>`;
  const spar=c.kind==='spar'&&typeof sparCanCancel==='function'&&sparCanCancel(S().spar.res.length)?`<button class="ghost bad" onclick="sparCancel(${S().spar.res.length})">✕ ${BRL('Odwołaj sparing','Cancel friendly')}</button>`:'';
  return `<div class="card brmatch"><div class="small mut">${esc(lab)}${ev?` · ${ev.d===today()?BRL('dziś, ','today, '):''}${fmtLong(ev.d)}${ev.t?' · '+ev.t:''}`:''} · ${meHome?BRL('u siebie','home'):BRL('wyjazd','away')}</div>
   <div class="brvs">${side(c.h,c.h===me?pa:pb)}<b>vs</b>${side(c.a,c.a===me?pa:pb)}</div>
   <div class="brfacts small"><span>${BRL('Siła','Strength')}: <b>${lineupStrength(myTeam(),myLineup())}</b> ${BRL('vs','vs')} <b>${teamStrength(TEAMS[op])}</b> ${stars(teamStrength(TEAMS[op]))}</span>
    ${h.w+h.l?`<span>${BRL('Bilans w sezonie','Season record')}: <b>${h.w}–${h.l}</b></span><span>${BRL('ostatnio','last time')} <b>${h.last}</b></span>`:`<span class="mut">${BRL('W tym sezonie jeszcze bez meczu z tym rywalem','No match against this opponent yet this season')}</span>`}
    <span>${BRL('Zagrywka','Serve')}: ${SERVE_OPT[myTac().serve][0]} · ${BRL('Rozegranie','Setting')}: ${DIST_OPT[myTac().dist][0]}</span></div>
   ${injWarn()}
   <div class="row wrap" style="gap:8px;margin-top:10px"><button class="btn" onclick="playNext()">▶ ${BRL('Graj mecz','Play match')}</button><button class="ghost" onclick="simNext()">⏩ ${BRL('Symuluj','Simulate')}</button><button class="ghost" onclick="go('sklad')">👥 ${BRL('Skład','Squad')}</button><button class="ghost" onclick="go('taktyka')">📋 ${BRL('Taktyka','Tactics')}</button><span class="sp"></span>${spar}</div></div>`;}
// ---- teczka meczowa ----
const BR_T=[['odp','Odprawa','Briefing'],['ryw','Rywal','Opponent'],['konf','Konferencja','Press'],['prz','Przemowa','Team talk']];
function brUnwrap(h){return String(h||'').replace(/^<div class="card[^"]*">/,'<div class="brin">');}
function brRival(op){const T=TEAMS[op];if(!T)return '';const lu=autoLineup(T);const ids=Object.values(lu);const ps=ids.map(id=>T.players.find(p=>p.id===id)).filter(Boolean);
  const sc=RSC()[op];const pct=(a,b)=>b?Math.round(a/b*100)+'%':'—';
  const pts=p=>{const ml=(p.ml||[]).slice(-5);if(!ml.length)return null;return Math.round(ml.reduce((a,x)=>a+(x.pts||0),0)/ml.length*10)/10;};
  const top=ps.filter(p=>p.pos!=='L'&&p.pos!=='R').sort((a,b)=>rating(b)-rating(a)).slice(0,3);
  const dirs=sc&&sc.tot?(()=>{const L=sc.w.L4,Rr=sc.w.R2;const wl=L[0]+L[1]+L[2],wr=Rr[0]+Rr[1]+Rr[2];const side=sc.tot-sc.mid-sc.pipe;
    return `<div class="brdirs"><div><small>${BRL('Lewe skrzydło (strefa 4)','Left wing (zone 4)')}</small><b>${pct(wl,sc.tot)}</b><span class="mut">${BRL('po skosie','cross')} ${pct(L[0],wl)} · ${BRL('po prostej','line')} ${pct(L[1],wl)} · ${BRL('kiwka','tip')} ${pct(L[2],wl)}</span></div>
     <div><small>${BRL('Prawe skrzydło (strefa 2)','Right wing (zone 2)')}</small><b>${pct(wr,sc.tot)}</b><span class="mut">${BRL('po skosie','cross')} ${pct(Rr[0],wr)} · ${BRL('po prostej','line')} ${pct(Rr[1],wr)} · ${BRL('kiwka','tip')} ${pct(Rr[2],wr)}</span></div>
     <div><small>${BRL('Środek','Middle')}</small><b>${pct(sc.mid,sc.tot)}</b><span class="mut">${BRL('ataki środkowych','middle blockers')}</span></div><div><small>Pipe</small><b>${pct(sc.pipe,sc.tot)}</b><span class="mut">${BRL('z drugiej linii','back row')}</span></div></div>
     <p class="small mut">${BRL(`Dane z ${sc.m} ${sc.m===1?'meczu':'meczów'} rywala w tym sezonie (${sc.tot} ataków).`,`From ${sc.m} opponent matches this season (${sc.tot} attacks).`)}</p>`;})():`<p class="small mut">${BRL('Rywal nie grał jeszcze meczu ze statystykami — kierunki ataku pojawią się po jego pierwszych meczach.','The opponent has no matches with statistics yet — attack directions will appear after its first matches.')}</p>`;
  return `<div class="brin"><div class="row wrap" style="gap:10px;align-items:center"><div>${tDot(op)}<b>${esc(T.name)}</b> · ${BRL('forma','form')} ${brFormH(op)}${brPos(op)?` · ${brPos(op)}. ${BRL('miejsce','place')}`:''}</div></div>
   <h3>${BRL('Najgroźniejsi zawodnicy','Most dangerous players')}</h3><div class="brtop">${top.map(p=>{const v=pts(p);return `<div class="dvt" onclick="openPop('${p.id}')">${pFace(p,40)}<div><b>${esc(p.first[0])}. ${esc(p.last)}</b><small>${POS_NAMES[p.pos]} · ${BRL('ocena','rating')} ${rating(p)}</small>${v!=null?`<small>${BRL('średnio','avg')} ${String(v).replace('.',',')} ${BRL('pkt w meczu','pts per match')}</small>`:''}</div></div>`;}).join('')}</div>
   <h3>${BRL('Kierunki ataku','Attack directions')}</h3>${dirs}
   <h3>${BRL('Prawdopodobny skład','Probable line-up')}</h3><div class="brlu">${ps.map(p=>`<span class="brlp" onclick="openPop('${p.id}')">${pTag(p.pos)} ${esc(p.last)} <b>${rating(p)}</b></span>`).join('')}</div></div>`;}
// przemowa: ton na start meczu (wpływa na pierwszy set) + przemowa w szatni przygotowana wcześniej (wygłaszana w dniu meczu)
const BR_TONE=[['luz','Na luzie','Relaxed','„Bawcie się grą — bez nerwów.”','“Enjoy the game — no nerves.”'],['konc','Koncentracja','Focus','„Od pierwszej piłki pełne skupienie.”','“Full focus from the first ball.”'],['pres','Presja','Pressure','„Chcę zwycięstwa od pierwszej akcji!”','“I want to win from the first rally!”']];
function brToneB(p,t){const T=x=>hasT(p,x);if(t==='luz')return T('ner')?0.03:T('amb')||T('suk')?-0.005:T('spo')?0.006:0.01;
  if(t==='konc')return T('pro')||T('spo')||T('zde')?0.02:T('len')?-0.005:0.01;if(t==='pres')return T('amb')||T('suk')||T('zde')||T('wer')?0.025:T('ner')?-0.03:0.005;return 0;}
function BRP(){return SAVE.brPre||(SAVE.brPre={});}
function brPreSet(c,f,v){const P=BRP();const key=brKey(c);if(P.key!==key){P.key=key;P.tone=null;P.talk=null;}P[f]=P[f]===v?null:v;save();render();}
function brTalkCard(c){const P=BRP();const key=brKey(c);const cur=P.key===key?P:{};const lu=new Set(Object.values(myLineup()));const ps=myTeam().players.filter(p=>lu.has(p.id));
  const tone=BR_TONE.map(([k,pl,en,qp,qe])=>{const bs=ps.map(p=>brToneB(p,k));const g=bs.filter(b=>b>=0.015).length,b=bs.filter(b=>b<0).length;
    return `<button class="tkopt ${cur.tone===k?'on':''}" onclick="brPreSet(myNext(),'tone','${k}')"><span><b>${BRL(pl,en)}</b><small class="mut"> ${BRL(qp,qe)}</small></span><span class="tkp ${b?'y':'g'}">${BRL(`pasuje ${g}`,`suits ${g}`)}${b?BRL(`, źle: ${b}`,`, badly: ${b}`):''}</span></button>`;}).join('');
  const talk=PM_TALK.map(([k,n,q])=>`<button class="tkopt ${cur.talk===k?'on':''}" onclick="brPreSet(myNext(),'talk','${k}')"><span><b>${_t(n)}</b><small class="mut"> ${_t(q)}</small></span>${cur.talk===k?`<span class="tkp g">${BRL('przygotowana','prepared')}</span>`:''}</button>`).join('');
  return `<div class="brin"><h3>${BRL('Ton na start meczu','Tone for the start')}${tipQ(BRL('Działa tylko w pierwszym secie: zawodnicy, którym ton pasuje, grają nieco pewniej, a ci, którym nie pasuje — nieco gorzej (zależy od charakteru).','Works only in the first set: players who like the tone play a bit more confidently, the others a bit worse (depends on character).'))}</h3>${tone}
   <h3>${BRL('Przemowa w szatni','Dressing-room talk')}${tipQ(BRL('Wybierz ją wcześniej — w dniu meczu zostanie wygłoszona automatycznie (krok „Przemowa” w dniu meczowym). Wpływa na morale zawodników wyjściowego składu.','Choose it in advance — on match day it is given automatically (the “Team talk” step). It affects the morale of the starting players.'))}</h3>${talk}
   ${cur.tone||cur.talk?`<p class="small good">✓ ${BRL('Przygotowane na ten mecz.','Prepared for this match.')}</p>`:`<p class="small mut">${BRL('Nic nie jest jeszcze przygotowane.','Nothing prepared yet.')}</p>`}</div>`;}
// ton działa w pierwszym secie (tylko Twoja drużyna)
{const _mb=mb;mb=function(p,m,i){let b=_mb.apply(this,arguments);const sd=m.sides[i];if(sd&&sd.stT&&m.sets&&m.sets.length===0)b+=brToneB(p,sd.stT);return b;};}
{const _bm=buildMatch;buildMatch=function(ctx){const m=_bm.apply(this,arguments);try{const P=SAVE.brPre;if(m&&P&&P.tone&&P.key===brKey(ctx))m.sides.forEach(sd=>{if(sd.team&&sd.team.idx===SAVE.team)sd.stT=P.tone;});}catch(e){console.error(e);}return m;};}
// przygotowana przemowa: w dniu meczu wygłaszana sama
{const _pn=pmNext;pmNext=function(){const r=_pn.apply(this,arguments);try{const P=SAVE.brPre;const c=myNext();if(ui.pm&&ui.pm.step===3&&!ui.pm.res&&P&&P.talk&&P.key===brKey(c))pmTalk(P.talk);}catch(e){console.error(e);}return r;};}
function brFolder(c){const op=brOp(c);const t=ui.brT||'odp';let body='';
  if(t==='odp')body=brUnwrap(typeof preCard==='function'&&op!=null&&op>=0?preCard(op):'')||`<div class="brin mut small">${BRL('Asystent nie ma uwag do tego meczu.','No notes from the assistant for this match.')}</div>`;
  else if(t==='ryw')body=brRival(op);
  else if(t==='konf'){const h=c.kind!=='spar'&&c.kind!=='nt'&&typeof mdPreCard==='function'?mdPreCard(c):'';body=h?brUnwrap(h):`<div class="brin mut small">${BRL('Przed tym meczem nie ma konferencji prasowej.','There is no press conference before this match.')}</div>`;}
  else body=brTalkCard(c);
  const P=SAVE.mdP;const pend=(()=>{try{const M=MD();return M.pre&&M.pre.key===mdKey(c)?M.pre.qs.filter(x=>!x.ans).length:0;}catch(e){return 0;}})();
  return `<div class="card brfold"><div class="brtabs">${BR_T.map(([k,pl,en])=>`<button class="${t===k?'on':''}" onclick="ui.brT='${k}';render()">${BRL(pl,en)}${k==='konf'&&pend?` <i class="brn">${pend}</i>`:''}${k==='prz'&&BRP().key===brKey(c)&&(BRP().tone||BRP().talk)?' ✓':''}</button>`).join('')}</div>${body}</div>`;}
// ---- prawa kolumna ----
function brDesk(){const box=mailBox();const mails=box.filter(m=>m.act&&!m.ar&&daysBetween(m.d,today())<=14).length;
  const exp=myTeam().players.filter(p=>!p.jr&&p.ce!=null&&p.ce<=S().n&&!p.tl).length;const inj=myTeam().players.filter(p=>p.inj>0&&!p.jr).length;
  const conf=(()=>{try{const c=myNext();if(!c)return 0;const M=MD();return M.pre&&M.pre.key===mdKey(c)?M.pre.qs.filter(x=>!x.ans).length:0;}catch(e){return 0;}})();
  const rows=[['✉️',BRL('Decyzje w poczcie','Inbox decisions'),mails,"ui.mailF='act';go('poczta')"],['💬',BRL('Zawodnicy proszą o rozmowę','Players want a talk'),typeof ixN==='function'?ixN():0,"ui.ixTab=null;go('rozmowy')"],
   ['👔',BRL('Sprawy zarządu','Board matters'),typeof bmN==='function'?bmN():0,"ui.ixTab='zarzad';go('rozmowy')"],['📞',BRL('Agenci czekają','Agents waiting'),typeof agN==='function'?agN():0,"ui.ixTab='agenci';go('rozmowy')"],
   ['🎤',BRL('Pytania na konferencji','Press questions'),conf,"ui.brT='konf';render()"],['📝',BRL('Kontrakty kończące się w tym sezonie','Contracts ending this season'),exp,"go('sklad')"],['🚑',BRL('Kontuzje','Injuries'),inj,"go('sklad')"]];
  return `<div class="card"><h3>${BRL('Na biurku','On the desk')}</h3>${rows.map(([ic,l,n,a])=>`<button class="brdesk ${n?'on':''}" onclick="${a}"><span>${ic} ${l}</span><b>${n}</b></button>`).join('')}</div>`;}
function brReady(){const lu=myLineup();const t=myTeam();const ids=[...new Set(Object.values(lu))];const ps=ids.map(id=>t.players.find(p=>p.id===id)).filter(Boolean);const warn=[];
  const tiles=ps.map(p=>{const fr=frOf(p),mor=p.mor==null?60:p.mor;if(p.inj>0)warn.push(`🚑 ${p.last}: ${BRL('kontuzja','injury')} (${p.inj} ${BRL('dni','days')})`);else if(fr<65)warn.push(`🔋 ${p.last}: ${BRL('zmęczony','tired')} (${fr}%)`);if(mor<45)warn.push(`😟 ${p.last}: ${BRL('niskie morale','low morale')} (${mor}%)`);
    return `<div class="brrd" onclick="openPop('${p.id}')">${pTag(p.pos)}<b>${esc(p.last)}</b><span class="${p.inj>0?'bad':fr>=80?'good':fr>=65?'':'bad'}">${p.inj>0?'🚑 '+p.inj+'d':fr+'%'}</span><i style="width:${p.inj>0?0:fr}%;background:${fr>=80?'var(--good)':fr>=65?'#eab308':'var(--bad)'}"></i></div>`;}).join('');
  return `<div class="card"><h3>${BRL('Gotowość drużyny','Team readiness')}${tipQ(BRL('Wyjściowy skład: świeżość (pasek) i problemy. Kliknij zawodnika, żeby zobaczyć kartę.','Starting line-up: freshness (bar) and problems. Click a player to open his card.'))}</h3><div class="brready">${tiles}</div>
   ${warn.length?`<div class="small" style="margin-top:8px">${warn.slice(0,4).map(w=>`<div>${esc(w)}</div>`).join('')}</div>`:`<p class="small good" style="margin-top:8px">✓ ${BRL('Wszyscy gotowi do gry.','Everyone is ready.')}</p>`}</div>`;}
function brSeason(){const s=S();const b=SAVE.board;const g=s.goal||goalFor(SAVE.team);const pos=brPos(SAVE.team);const cf=Math.round(bConf());const B=SAVE.bm||{};const u=B.ult;const M=typeof MD==='function'?MD():{rel:50};const cred=SAVE.ix&&SAVE.ix.cred!=null?SAVE.ix.cred:50;
  const bar=(v,lab,tip)=>`<div class="brbar"><span>${lab}</span><div class="conf"><i style="width:${v}%;background:${v>=60?'var(--good)':v>=35?'#eab308':'var(--bad)'}"></i></div><b>${v}%</b></div>`;
  return `<div class="card"><h3>${BRL('Sezon i posada','Season and job')}</h3>
   <div class="brkv"><span class="mut">${BRL('Cel zarządu','Board goal')}</span><b>${esc(goalTxt(g,myLg()))}</b></div>${pos?`<div class="brkv"><span class="mut">${BRL('Teraz','Now')}</span><b class="${pos<=g?'good':pos<=g+2?'':'bad'}">${pos}. ${BRL('miejsce','place')}</b></div>`:''}
   ${bar(cf,BRL('Zaufanie zarządu','Board confidence'))}${bar(M.rel||50,BRL('Relacje z mediami','Media relations'))}${bar(Math.round(cred),BRL('Wiarygodność w szatni','Dressing-room credibility'))}
   ${u?`<div class="brult">⚠️ ${BRL(`Ultimatum: ${u.need} zwycięstw w ${u.n} meczach — masz ${u.w||0} z ${(u.w||0)+(u.p||0)}.`,`Ultimatum: ${u.need} wins in ${u.n} matches — you have ${u.w||0} of ${(u.w||0)+(u.p||0)}.`)}</div>`:''}</div>`;}
function brSched(){let ev={};try{ev=myEvents();}catch(e){}const ds=Object.keys(ev).sort();const up=[];let last=null;
  for(const d of ds)for(const e of ev[d]){if(e.r){if(d<=today())last={d,e};}else if(d>=today()&&up.length<5)up.push({d,e});}
  const kl=e=>e.kind==='liga'?BRL('Liga','League'):e.kind==='cup'?BRL('Puchar','Cup'):e.kind==='euro'?BRL('Europa','Europe'):e.kind==='po'?'Play-off':BRL('Sparing','Friendly');
  const res=x=>{const g=x.e.r;if(!g||!g.sw)return '';const me=g.h===SAVE.team;const a=me?g.sw[0]:g.sw[1],b=me?g.sw[1]:g.sw[0];return `<b class="${a>b?'good':'bad'}">${a}:${b}</b>`;};
  return `<div class="card"><div class="row" style="align-items:center"><h3 style="margin:0">${BRL('Terminarz','Fixtures')}</h3><span class="sp"></span><button class="link small" onclick="go('kalendarz')">${BRL('cały terminarz','all fixtures')} →</button></div>
   <div class="brsched">${last?`<div class="brs last"><small>${fmtShort(last.d)} · ${kl(last.e)}</small><span>${last.e.home?'🏠':'✈️'} ${tName(last.e.op)}</span>${res(last)}</div>`:''}${up.map(x=>`<div class="brs"><small>${fmtShort(x.d)} · ${kl(x.e)}</small><span>${x.e.home?'🏠':'✈️'} ${tName(x.e.op)}</span></div>`).join('')||`<p class="small mut">${BRL('Brak zaplanowanych meczów.','No matches scheduled.')}</p>`}</div></div>`;}
function brNotes(c){const t=myTeam();const L=[];const lu=new Set(Object.values(myLineup()));
  const tired=t.players.filter(p=>lu.has(p.id)&&!p.inj&&frOf(p)<65).sort((a,b)=>frOf(a)-frOf(b))[0];if(tired)L.push(BRL(`${tired.last} jest zmęczony (${frOf(tired)}%) — rozważ zmiennika albo lżejszy trening.`,`${tired.last} is tired (${frOf(tired)}%) — consider a substitute or lighter training.`));
  const exp=t.players.filter(p=>!p.jr&&p.ce!=null&&p.ce<=S().n&&rating(p)>=70).sort((a,b)=>rating(b)-rating(a))[0];if(exp)L.push(BRL(`Kontrakt ${exp.first} ${exp.last} kończy się po sezonie — warto porozmawiać o przedłużeniu.`,`${exp.first} ${exp.last}'s contract ends after the season — consider an extension.`));
  try{const rows=devRows('m3',true).filter(x=>x.d>=0.3);if(rows[0])L.push(BRL(`${rows[0].p.first} ${rows[0].p.last} robi największe postępy w klubie (${devSign(rows[0].d)} w 3 miesiące).`,`${rows[0].p.first} ${rows[0].p.last} is improving most (${devSign(rows[0].d)} in 3 months).`));}catch(e){}
  if(typeof ixN==='function'&&ixN())L.push(BRL(`${ixN()} ${ixN()===1?'zawodnik czeka':'zawodników czeka'} na rozmowę — bez odpowiedzi po meczu poczują się zlekceważeni.`,`${ixN()} player(s) waiting for a talk.`));
  if(c&&c.kind==='liga'){const st=lgStreak();if(st.l>=3)L.push(BRL(`${st.l} porażki z rzędu — zebranie drużyny może poprawić atmosferę.`,`${st.l} defeats in a row — a team meeting may help.`));}
  if(!L.length)L.push(BRL('Wszystko pod kontrolą. Skup się na meczu.','Everything under control. Focus on the match.'));
  return `<div class="card"><h3>${BRL('Notatki asystenta','Assistant notes')}</h3>${L.slice(0,3).map(x=>`<p class="small brnote">📝 ${esc(x)}</p>`).join('')}</div>`;}
// ---- cały widok ----
function biuroView(_sv){const s=S();const c=myNext();let main;
  if(c){const lab=c.kind==='nt'?`🎌 ${s.nt.comps[c.ci].n}`:c.kind==='euro'?euroLab(c):c.kind==='cup'?cupName(myCountry()):c.kind==='spar'?BRL('Sparing — mecz towarzyski','Friendly match'):c.kind==='po'?(()=>{const sr=s.po.series.find(x=>x.id===c.sid);return sr?`${STAGE[sr.st]} · ${BRL('mecz','game')} ${sr.games.length+1} · ${seriesScore(sr)}`:'Play-off';})():s.phase==='liga'?`${LG_N[myLg()]} · ${BRL('kolejka','round')} ${s.round+1}/${s.rounds.length}`:BRL('Mecz','Match');
    main=brMatchCard(c,lab)+(c.kind!=='nt'?brFolder(c):'');}
  else main=_sv();
  const msg=ui.msg&&c?`<div class="card msg">${ui.msg}</div>`:'';
  return scnSafe(()=>scnOffice(c))+msg+`<div class="brgrid"><div class="brcol">${main}${brSched()}</div><div class="brcol">${brDesk()}${brReady()}${brSeason()}${brNotes(c)}</div></div>`;}
{const _sv=seasonView;seasonView=function(){const s=S();if(!s||SAVE.fired||s.phase==='end'||ui.pm||SAVE.team==null)return _sv.apply(this,arguments);try{return biuroView(()=>_sv.apply(this,arguments));}catch(e){console.error(e);return _sv.apply(this,arguments);}};}
