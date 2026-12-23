// Reprezentacja: wakaty i oferty pracy z rozmową rekrutacyjną, sztab opłacany przez federację, mecze i historia turniejów, karta zawodnika z listy kadry
function NTX(){return SAVE.ntx||(SAVE.ntx={vac:{},apps:{},n:-1});}
// priorytet federacji: czego szuka w selekcjonerze
const NT_PRI={wyniki:'stawia na wyniki',mlodzi:'chce odmłodzić kadrę',styl:'chce odważnej, ofensywnej gry'};
function ntPri(c){const rk=ntRank().findIndex(x=>x.c===c);if(rk<6)return 'wyniki';const X=NTX();const h=strSeed('pri'+c+(X.n>=0?X.n:S()?S().n:0))%3;return ['wyniki','mlodzi','styl'][h];}
function ntReq(c){const o=ntOffers().find(x=>x.c===c);return o?o.req:50;}
// wakaty: co roku kilka federacji szuka selekcjonera — od 1 maja (po zakończonym sezonie), żeby nowy selekcjoner zdążył z powołaniami na czerwiec
function ntVacKey(){const s=S();return s.phase==='end'&&today().slice(5)>='05-01'?s.n+1:s.n;}
function ntVacEnd(){const s=S();if(!s.rdates)return addDays(today(),90);const r=s.rdates[0];return ntVacKey()===s.n?r:(+r.slice(0,4)+1)+r.slice(4);}
// federacje nie zmieniają selekcjonera w trakcie turnieju: gdy kadra c (albo moja obecna) akurat gra, decyzja zapada dzień po finale
function ntBusy(c,d){const s=S();if(!s||!s.nt)return null;const me=myNT();
  for(const cp of s.nt.comps){if(cp.champ)continue;const g=cp.groups.flat();if(!g.includes(c)&&!(me&&g.includes(me)))continue;const st=ntStartD(cp),end=addDays(cp.koD[2],1);if(d>=st&&d<end)return {d:end,cp};}return null;}
function ntStartD(cp){return cp.gm.reduce((m,x)=>x.d<m?x.d:m,cp.gm[0].d);}
// najbliższy turniej, który jeszcze się nie zaczął (z podaną kadrą: tylko taki, w którym ona zagra)
function ntNextComp(c){const s=S();const d=today();if(!s)return null;
  if(s.phase==='end'){const Y=seasonYear(s.n+1);const rk=c?ntRank():null;for(const [i,cp] of ntComps(Y).entries()){if(c&&!rk.filter(x=>!cp.eu||NT_EU.includes(x.c)).slice(0,cp.teams).some(x=>x.c===c))continue;return {n:cp.n,d:Y+(i===0?'-06-06':'-07-24')};}return null;}
  if(!s.nt)return null;const L=s.nt.comps.filter(cp=>!cp.champ&&ntStartD(cp)>d&&(!c||cp.groups.flat().includes(c)));return L.length?{n:L[0].n,d:ntStartD(L[0])}:null;}
function ntVacGen(){const s=S();if(!s)return;const X=NTX();const key=ntVacKey();if(X.n===key)return;X.n=key;X.vac={};X.apps={};const me=myNT();const until=ntVacEnd();
  const pool=NT_CODES.filter(c=>c!==me);const k=3+Math.floor(R()*3);for(let i=0;i<k&&pool.length;i++){const c=pool.splice(Math.floor(R()*pool.length),1)[0];X.vac[c]={until};}
  if(SAVE.ntFired&&SAVE.ntFired!==me&&!X.vac[SAVE.ntFired])X.vac[SAVE.ntFired]={until};SAVE.ntFired=null;
  // oferta: federacja sama zaprasza trenera z wysoką reputacją
  const co=coach();const fresh=co&&!co.seasons&&daysBetween(co.joined||GAME_START,today())<180;// nowy trener: bez ofert z federacji w pierwszym półroczu
  if(co&&!me&&!fresh){const best=Object.keys(X.vac).filter(c=>co.rep>=ntReq(c)+5).sort((a,b)=>ntReq(b)-ntReq(a))[0];
    if(best){X.apps[best]={st:'inv',offer:1,d:today()};if(typeof sendMail==='function')sendMail({cat:'liga',from:`Federacja — ${natN(best)}`,t:`Oferta pracy: selekcjoner reprezentacji ${natN(best)}`,s:'Zaproszenie na rozmowę',b:{type:'ntinv',c:best},act:1,lab:'Reprezentacja'});}}
  if(co&&!me){const L=Object.keys(X.vac).filter(c=>co.rep>=ntReq(c)-10);if(L.length)news(`🎌 Selekcjonera szukają reprezentacje: ${L.map(natN).join(', ')}. Kandydaturę zgłosisz w zakładce Reprezentacja.`);}}
function ntVacOpen(c){const v=NTX().vac[c];return !!v&&today()<v.until;}
function ntApply(c){const X=NTX();if(!ntVacOpen(c)||X.apps[c])return;X.apps[c]={st:'wait',d:addDays(today(),1)};ui.ntMsg=`Wysłano zgłoszenie do federacji ${natN(c)}. Odpowiedź przyjdzie pocztą jutro.`;save();render();}
function ntDaily(d){if(SAVE.team==null||!S())return;try{ntVacGen();}catch(e){}const X=NTX();const co=coach();
  // gdy tego samego dnia zdecydowałoby kilka federacji, pierwsza jest ta z mocniejszą kadrą; po zatrudnieniu reszta zgłoszeń znika
  const due=Object.keys(X.apps).filter(c=>X.apps[c].st==='dec'&&X.apps[c].d<=d&&X.apps[c].hire);const ord=Object.keys(X.apps);if(due.length>1){const q={};for(const c of due)q[c]=ntReq(c);ord.sort((a,b)=>(q[b]||0)-(q[a]||0));}
  for(const c of ord){const a=X.apps[c];if(!a)continue;
    if(a.st==='wait'&&a.d<=d){const req=ntReq(c);const ok=co&&(co.rep>=req-10)&&R()<clamp(0.55+(co.rep-req)*0.04,0.1,0.95);
      if(ok){a.st='inv';sendMail({cat:'liga',from:`Federacja — ${natN(c)}`,t:`Zaproszenie na rozmowę: reprezentacja ${natN(c)}`,s:'Federacja chce Cię poznać',b:{type:'ntinv',c},act:1,lab:'Reprezentacja'});}
      else{a.st='no';sendMail({cat:'liga',from:`Federacja — ${natN(c)}`,t:`Odpowiedź federacji: ${natN(c)}`,s:'Kandydatura odrzucona',b:{type:'text',x:`Dziękujemy za zgłoszenie. Na tym etapie szukamy kandydata z większym doświadczeniem${co&&co.rep<req?` (oczekujemy reputacji ok. ${req}, Twoja: ${co.rep})`:''}.`},lab:'Reprezentacja'});}}
    if(a.st==='dec'&&a.d<=d){const bz=a.hire?ntBusy(c,d):null;if(bz){a.d=bz.d;continue;}if(a.hire){ntHire(c);sendMail({cat:'liga',from:`Federacja — ${natN(c)}`,t:`Zostajesz selekcjonerem reprezentacji ${natN(c)}`,s:'Federacja wybrała Ciebie',b:{type:'text',x:`Zarząd federacji jednogłośnie wybrał Ciebie. Powołania i sztab ustawisz w zakładce Reprezentacja. Pensję sztabu reprezentacji pokrywa federacja.${ntCallDue(' ',c)}`,go:'kadra'},lab:'Reprezentacja'});}
      else sendMail({cat:'liga',from:`Federacja — ${natN(c)}`,t:`Decyzja federacji: ${natN(c)}`,s:'Wybrano innego kandydata',b:{type:'text',x:`Dziękujemy za rozmowę. Federacja zdecydowała się na innego kandydata${a.why?' — '+a.why:''}.`},lab:'Reprezentacja'});a.st='done';}}}
{const _md=mailDaily;mailDaily=function(d){try{ntDaily(d);}catch(e){console.error(e);}return _md.apply(this,arguments);};}
// do kiedy trzeba podać powołania (najbliższy turniej mojej kadry)
function ntCallDue(pre,c){const t=ntNextComp(c);return t?(pre||'')+`Pierwszy turniej: ${t.n}, start ${fmtShort(t.d)} — do tego dnia wybierz 14 zawodników.`:'';}
// po podpisaniu umowy z jedną federacją pozostałe zgłoszenia i zaproszenia są wycofane (zgłosić się gdzie indziej można później od nowa)
function ntAppsDrop(c){const X=NTX();for(const k of Object.keys(X.apps))if(k!==c&&['wait','inv','dec'].includes(X.apps[k].st))delete X.apps[k];try{for(const m of mailBox())if(m.b&&m.b.type==='ntinv'&&m.act&&m.b.c!==c)m.act=0;}catch(e){}}
function ntHire(c){if(SAVE.ntJob)news(`🎌 Odchodzisz z reprezentacji ${natN(SAVE.ntJob.c)}.`);SAVE.ntJob={c,since:S().n,res:[],staff:{}};SAVE.ntCall=null;delete NTX().vac[c];ntAppsDrop(c);news(`🎌 Zostajesz selekcjonerem reprezentacji ${natN(c)} (obok pracy w klubie).`);}
// ---- rozmowa rekrutacyjna ----
const NT_Q=[
 ['Jaki cel stawiasz kadrze na najbliższe lato?',[['Medal — ta drużyna stać na podium.',{wyniki:2,mlodzi:-1,styl:0}],['Budowa zespołu na kolejne lata i szansa dla młodych.',{wyniki:-1,mlodzi:2,styl:0}],['Wyjście z grupy, a potem walka o każdy mecz.',{wyniki:1,mlodzi:1,styl:0}]]],
 ['Jak ma grać Twoja reprezentacja?',[['Ryzykowna zagrywka, szybkie rozegranie, odwaga.',{wyniki:0,mlodzi:0,styl:2}],['Pewnie i bez prostych błędów.',{wyniki:2,mlodzi:0,styl:-1}],['Dopasuję styl do zawodników, których mam.',{wyniki:1,mlodzi:1,styl:1}]]],
 ['Co z doświadczonymi zawodnikami?',[['Zostają liderami, ale młodzi dostaną minuty.',{wyniki:1,mlodzi:1,styl:1}],['Gra najlepszy — wiek nie ma znaczenia.',{wyniki:2,mlodzi:-1,styl:0}],['Czas na zmianę pokoleniową.',{wyniki:-1,mlodzi:2,styl:1}]]],
 ['Jak pogodzisz kadrę z pracą w klubie?',[['Latem kadra jest priorytetem, mam sztab do pomocy.',{wyniki:2,mlodzi:2,styl:2}],['Dam radę, to tylko kilka tygodni.',{wyniki:0,mlodzi:0,styl:0}],['Klub zawsze będzie na pierwszym miejscu.',{wyniki:-2,mlodzi:-2,styl:-2}]]],
 ['Jak chcesz współpracować z mediami?',[['Otwarcie — kibice powinni wiedzieć, co budujemy.',{wyniki:0,mlodzi:1,styl:2}],['Mówię mało, bronią mnie wyniki.',{wyniki:1,mlodzi:0,styl:0}],['Media mnie nie interesują.',{wyniki:-1,mlodzi:-1,styl:-1}]]],
 ['Kogo powołasz, gdy lider klubowy jest bez formy?',[['Tego, kto jest w formie — nazwiska nie grają.',{wyniki:2,mlodzi:1,styl:1}],['Lidera — doświadczenie wygrywa turnieje.',{wyniki:1,mlodzi:-1,styl:0}],['Młodego, który na to zasłużył.',{wyniki:0,mlodzi:2,styl:1}]]]];
// zaproszenie jest ważne tylko w sezonie, w którym przyszło, i dopóki trwa wakat (stare zawieszało grę w oknie rozmowy bez wyjścia)
function ntInvOpen(c){const X=NTX();if(!S()||X.n!==ntVacKey())return false;const a=X.apps[c];return !!(a&&a.st==='inv'&&ntVacOpen(c));}
function ntIntGone(){ui.ntInt=null;for(const m of mailBox())if(m.b&&m.b.type==='ntinv'&&m.act&&!ntInvOpen(m.b.c))m.act=0;render();toast(LANG==='en'?'This invitation is no longer valid.':'To zaproszenie jest już nieaktualne.',true);}
function ntIntStart(c){try{ntVacGen();}catch(e){}const a=NTX().apps[c];if(!ntInvOpen(c)){ntIntGone();return;}const r=mulberry32(strSeed('int'+c+NTX().n));const idx=[...NT_Q.keys()].sort(()=>r()-0.5).slice(0,3);ui.ntInt={c,q:idx,ans:[]};go('kadra');}
function ntIntAns(i){const I=ui.ntInt;if(!I)return;if(!NTX().apps[I.c]){ntIntGone();return;}I.ans.push(i);if(I.ans.length<I.q.length){render();return;}
  const c=I.c,pri=ntPri(c);const co=coach();const req=ntReq(c);const a=NTX().apps[c];let sc=0;I.q.forEach((qi,k)=>{sc+=NT_Q[qi][1][I.ans[k]][1][pri];});
  const p=clamp(0.4+(co.rep-req)*0.025+sc*0.08+(a.offer?0.15:0),0.05,0.95);const hire=R()<p;
  const bz=ntBusy(c,addDays(today(),1));a.st='dec';a.d=bz?bz.d:addDays(today(),1);I.late=bz?{d:bz.d,n:bz.cp.n}:null;a.hire=hire;a.why=!hire&&sc<2?`federacja ${NT_PRI[pri]}, a Twoja wizja do tego nie pasowała`:'';
  I.done=sc>=4?['dobrze','Członkowie zarządu kiwali głowami — Twoja wizja wyraźnie im się spodobała.']:sc>=1?['przeciętnie','Rozmowa była poprawna, ale bez zachwytu.']:['źle','Zarząd był wyraźnie chłodny — Twoje odpowiedzi rozminęły się z tym, czego szuka federacja.'];
  const M=mailBox().find(m=>m.b&&m.b.type==='ntinv'&&m.b.c===c&&m.act);if(M)M.act=0;save();render();}
function ntIntModal(){const I=ui.ntInt;if(!I)return '';const c=I.c;
  if(I.done)return `<div class="modal"><div class="mcard"><h2>${natFl(c)} Rozmowa z federacją ${esc(natN(c))}</h2><p>Rozmowa poszła <b>${I.done[0]}</b>. ${I.done[1]}</p><p class="small mut">${I.late?(LANG==='en'?`The federation will not change its head coach during a tournament (${i18nStr(I.late.n)}). You will get the decision on ${fmtShort(I.late.d)}.`:`Federacja nie zmienia selekcjonera w trakcie turnieju (${I.late.n}). Decyzję dostaniesz ${fmtShort(I.late.d)}.`):'Decyzja przyjdzie pocztą jutro.'}</p><button class="btn" onclick="ui.ntInt=null;render()">Zamknij</button></div></div>`;
  const k=I.ans.length,q=NT_Q[I.q[k]];
  return `<div class="modal"><div class="mcard"><div class="row"><h2 style="margin:0">${natFl(c)} Rozmowa rekrutacyjna — ${esc(natN(c))}</h2><span class="sp"></span><small class="mut">pytanie ${k+1} z ${I.q.length}</small><button class="ghost" title="${LANG==='en'?'Interrupt — you can come back to it later':'Przerwij — możesz do niej wrócić później'}" onclick="ui.ntInt=null;render()">✕</button></div>
   <p class="small mut">W zarządzie mówi się, że federacja ${NT_PRI[ntPri(c)]}.</p><p style="font-size:16px;margin:12px 0"><b>„${esc(q[0])}”</b></p>
   <div class="ntia">${q[1].map(([t],i)=>`<button class="ghost" onclick="ntIntAns(${i})">${esc(t)}</button>`).join('')}</div></div></div>`;}
{const _mb=mailBodyHtml;mailBodyHtml=function(m){if(m&&m.b&&m.b.type==='ntinv'){const c=m.b.c;const a=NTX().apps[c];const open=ntInvOpen(c);if(!open)m.act=0;
  return `<p>Federacja reprezentacji <b>${esc(natN(c))}</b> ${a&&a.offer?'sama zgłasza się z ofertą pracy':'zaprasza Cię na rozmowę'} na stanowisko selekcjonera. Kadra: siła ${ntStr(c)}, ${ntRank().findIndex(x=>x.c===c)+1}. miejsce w rankingu. Federacja ${NT_PRI[ntPri(c)]}.</p>${typeof ntInvMore==='function'?ntInvMore(c):''}${open?`<div class="mact"><button class="btn" onclick="ntIntStart('${c}')">Rozpocznij rozmowę</button><button class="ghost" onclick="NTX().apps['${c}'].st='done';mailDone('${m.id}');save();render()">Nie jestem zainteresowany</button></div>`:`<p class="mut">${a&&a.st!=='inv'?'Rozmowa się odbyła.':LANG==='en'?'This invitation is no longer valid.':'To zaproszenie jest już nieaktualne.'}</p>`}`;}return _mb.apply(this,arguments);};}
// ---- sztab reprezentacji (płaci federacja) ----
const NT_ROLES=[['asy','Asystent selekcjonera','lepsze zgranie kadry w meczach'],['ana','Analityk','lepsze zgranie i przygotowanie do rywala'],['fiz','Trener przygotowania fizycznego','mniej kontuzji na zgrupowaniu'],['fzj','Fizjoterapeuta','mniej kontuzji i szybszy powrót']];
function ntStaffMax(c){const rk=ntRank().findIndex(x=>x.c===c);return rk<5?18:rk<10?15:12;}
function ntCands(role){const c=myNT();const k='cand'+role+S().n+c;const r=mulberry32(strSeed(k));const mx=ntStaffMax(c);return [0,1,2].map(i=>{const [f,l]=natName(c,r);return {id:role+i,role,first:f,last:l,skill:Math.max(5,Math.min(mx,Math.round(mx-1-r()*8))),age:32+Math.floor(r()*25)};});}
function ntStaffHire(role,i){const J=SAVE.ntJob;if(!J)return;J.staff=J.staff||{};const x=ntCands(role)[i];if(!x)return;J.staff[role]=x;news(`🎌 ${x.first} ${x.last} dołącza do sztabu reprezentacji ${natN(J.c)} (${NT_ROLES.find(r=>r[0]===role)[1].toLowerCase()}).`);save();render();}
function ntStaffFire(role){const J=SAVE.ntJob;if(J&&J.staff)delete J.staff[role];save();render();}
function ntSk(role){const J=SAVE.ntJob;return J&&J.staff&&J.staff[role]?J.staff[role].skill:0;}
function ntStaffCard(){const J=SAVE.ntJob;if(!J)return '';const S2=J.staff||{};
  return `<div class="card"><h2>Sztab reprezentacji</h2><p class="small mut">Pensje sztabu kadry pokrywa federacja — nic nie płaci Twój klub. Najlepsi fachowcy chętniej idą do silniejszych reprezentacji (u Ciebie maks. ${ntStaffMax(J.c)}/20).</p>
   ${NT_ROLES.map(([k,n,ef])=>{const x=S2[k];return `<div class="ntst"><div><b>${n}</b><div class="small mut">${ef}</div></div>${x?`<div class="ntsc"><span>${esc(x.first)} ${esc(x.last)} <span class="sk ${aCls(x.skill)}">${x.skill}</span></span><button class="link small" onclick="ntStaffFire('${k}')">Zwolnij</button></div>`:`<div class="ntsc">${ntCands(k).map((c,i)=>`<button class="ghost sm" onclick="ntStaffHire('${k}',${i})">${esc(c.first[0])}. ${esc(c.last)} <span class="sk ${aCls(c.skill)}">${c.skill}</span></button>`).join('')}</div>`}</div>`;}).join('')}</div>`;}
// efekty sztabu: zgranie w meczach kadry i mniej kontuzji
{const _np=ntPart;ntPart=function(c,mine){const p=_np.apply(this,arguments);if(mine)p.x.ntChem=0.6+ntSk('asy')*0.008+ntSk('ana')*0.005;return p;};}
{const _nm=newMatch;newMatch=function(a,b){const m=_nm.apply(this,arguments);try{[a,b].forEach((p,i)=>{if(p&&p.x&&p.x.ntChem)m.sides[i].chem=Math.max(m.sides[i].chem||0,p.x.ntChem);});}catch(e){}return m;};}
{const _ni=ntInj;ntInj=function(m){const me=myNT();if(!me)return _ni.apply(this,arguments);const red=1-(ntSk('fiz')+ntSk('fzj'))/60;const mine=new Set(ntSquad(me).map(p=>p.id));
  // kontuzje zawodników mojej kadry rzadziej (losowanie z mniejszą szansą)
  const save0=m.sides.map(sd=>sd.pl.slice());m.sides.forEach(sd=>{sd.pl=sd.pl.filter(cp=>!mine.has(cp.id)||R()<red);});try{return _ni.apply(this,arguments);}finally{m.sides.forEach((sd,i)=>{sd.pl=save0[i];});}};}
// ---- historia turniejów ----
function NTH(){return SAVE.ntHist||(SAVE.ntHist=[]);}
{const _nd=ntDone;ntDone=function(cp){const me=myNT();try{NTH().push({Y:ntYear(),n:cp.n,k:cp.k,med:cp.medals.slice(),me:me||null,pl:me&&me!=='__'?ntPlace(cp,me):null});}catch(e){}const r=_nd.apply(this,arguments);if(me&&me!=='__'&&!SAVE.ntJob)SAVE.ntFired=me;return r;};}
function ntHistCard(){const H=NTH();const T={};for(const h of H)h.med.forEach((c,k)=>{T[c]=T[c]||[0,0,0];T[c][k]++;});const tab=Object.entries(T).sort((a,b)=>b[1][0]-a[1][0]||b[1][1]-a[1][1]||b[1][2]-a[1][2]);
  return `<div class="card"><h2>Historia turniejów</h2>${H.length?`<div class="tw"><table class="tbl"><thead><tr><th class="l">Rok</th><th class="l">Turniej</th><th class="l">🥇</th><th class="l">🥈</th><th class="l">🥉</th><th class="l">Twoja kadra</th></tr></thead><tbody>${H.slice().reverse().map(h=>`<tr><td class="l">${h.Y}</td><td class="l">${esc(h.n)}</td>${h.med.map(c=>`<td class="l">${natFl(c)} ${esc(natN(c))}</td>`).join('')}<td class="l">${h.me?`${natFl(h.me)} ${h.pl}. miejsce`:'<span class="mut">—</span>'}</td></tr>`).join('')}</tbody></table></div>
   <h3 style="margin-top:12px">Tabela medalowa</h3><div class="tw"><table class="tbl"><thead><tr><th class="l">Kraj</th><th>🥇</th><th>🥈</th><th>🥉</th></tr></thead><tbody>${tab.map(([c,m])=>`<tr><td class="l">${natFl(c)} ${esc(natN(c))}</td><td>${m[0]}</td><td>${m[1]}</td><td>${m[2]}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mut">Historia zapisuje się od pierwszego lata rozegranego w tej wersji gry.</p>'}</div>`;}
// ---- mecze mojej kadry ----
function ntMatchesCard(){const s=S();const me=myNT();if(!me||!s||!s.nt)return '';const L=[];s.nt.comps.forEach(cp=>cp.gm.concat(cp.ko).forEach(x=>{if(x.h===me||x.a===me)L.push({cp,x});}));L.sort((a,b)=>a.x.d<b.x.d?-1:1);
  const st={G:'Grupa',QF:'Ćwierćfinał',SF:'Półfinał',B:'O brąz',F:'Finał'};
  return `<div class="card"><h2>Mecze reprezentacji ${esc(natN(me))}</h2>${L.length?L.map(({cp,x})=>{const op=x.h===me?x.a:x.h;const sw=x.res?(x.h===me?x.res.sw:[x.res.sw[1],x.res.sw[0]]):null;
    return `<div class="res row"><span class="small mut" style="width:90px">${fmtShort(x.d)}</span><span class="small" style="width:170px">${esc(cp.n)} · ${st[x.st]||''}</span><span>${natFl(op)} ${esc(natN(op))}</span><span class="sp"></span>${sw?`<b class="${sw[0]>sw[1]?'good':'bad'}">${sw[0]>sw[1]?'W':'P'} ${sw.join(':')}</b>`:'<span class="mut small">—</span>'}</div>`;}).join(''):'<p class="mut">Brak meczów w tym roku.</p>'}</div>`;}
// ---- widok: wakaty zamiast listy „przyjmij”, sztab, mecze, historia, karta zawodnika ----
// podpowiedź: do kiedy się zgłosić, żeby zdążyć z powołaniami (odpowiedź jutro, rozmowa, decyzja następnego dnia)
function ntVacWhen(){const s=S();const d=today();const run=s.nt&&s.phase!=='end'?s.nt.comps.find(cp=>!cp.champ&&ntStartD(cp)<=d):null;const t=ntNextComp();const en=LANG==='en';
  if(run){const e=fmtShort(addDays(run.koD[2],1));return `<p class="small ntwhen">⏳ ${en?`The ${i18nStr(run.n)} is under way: teams that take part will choose a head coach after the final, on ${e}. You can apply and have the interview now.`:`Trwa ${run.n}: kadry, które w nim grają, wybiorą selekcjonera po finale, ${e}. Zgłosić się i odbyć rozmowę możesz już teraz.`}</p>`;}
  if(!t)return '';const last=addDays(t.d,-3);return `<p class="small ntwhen">⏳ ${d<=last?(en?`Apply by ${fmtShort(last)} to pick the squad for the ${i18nStr(t.n)} yourself (starts on ${fmtShort(t.d)}).`:`Zgłoś się do ${fmtShort(last)}, żeby samemu wybrać kadrę na ${t.n} (start ${fmtShort(t.d)}).`):(en?`The ${i18nStr(t.n)} starts on ${fmtShort(t.d)}. If you apply now, you will probably take over after it ends.`:`${t.n} — start ${fmtShort(t.d)}. Jeśli zgłosisz się teraz, kadrę obejmiesz najpewniej dopiero po nim.`)}</p>`;}
function ntVacCard(){const co=coach();const X=NTX();const me=myNT();const V=Object.keys(X.vac).filter(ntVacOpen);
  const row=c=>{const a=X.apps[c];const req=ntReq(c);const can=co&&co.rep>=req-10;const st=!a?(can?`<button class="ghost sm" onclick="ntApply('${c}')">Zgłoś kandydaturę</button>`:'<small class="mut">🔒 za niska reputacja</small>'):a.st==='wait'?'<small class="mut">zgłoszenie wysłane…</small>':a.st==='inv'?`<button class="btn sm" onclick="ntIntStart('${c}')">Rozmowa rekrutacyjna</button>`:a.st==='dec'?(a.d>addDays(today(),1)?`<small class="mut">${LANG==='en'?'decision on':'decyzja'} ${fmtShort(a.d)}</small>`:'<small class="mut">czekasz na decyzję…</small>'):a.st==='no'?'<small class="bad">odrzucone</small>':'<small class="mut">zakończone</small>';
    return `<div class="res row"><button class="link ntlk" onclick="ntOpen('${c}')">${natFl(c)} ${esc(natN(c))}</button><small class="mut" style="margin-left:8px">siła kadry ${ntStr(c)} · oczekiwana reputacja ok. ${req} · federacja ${NT_PRI[ntPri(c)]}</small><span class="sp"></span>${st}</div>`;};
  return `<div class="card"><h2>Praca selekcjonera</h2>${ui.ntMsg?`<div class="tmsg ok">${esc(ui.ntMsg)}</div>`:''}<p class="small mut">${me?`Prowadzisz reprezentację ${natN(me)}. Możesz zgłosić się też gdzie indziej — po zatrudnieniu odchodzisz z obecnej kadry.`:'Reprezentację prowadzi się obok klubu.'} Federacje szukają selekcjonera od maja do startu ligi. Zgłoś się na wolne miejsce — jeśli federacja Cię zaprosi, czeka Cię rozmowa rekrutacyjna, która może pójść dobrze albo źle. Twoja reputacja: <b>${co?co.rep:0}</b>.</p>${V.length?ntVacWhen():''}
   ${V.length?V.map(row).join(''):'<p class="mut">Teraz żadna federacja nie szuka selekcjonera. Nowe wakaty pojawiają się co roku 1 maja.</p>'}</div>`;}
{const _nv=ntView;ntView=function(){try{ntVacGen();}catch(e){}let h=_nv.apply(this,arguments);const me=myNT();
  if(!me){const i=h.indexOf('<div class="card"><h2>Praca selekcjonera</h2>');if(i>=0){const j=h.indexOf('<div class="card">',i+10);h=h.slice(0,i)+ntVacCard()+(j>=0?h.slice(j):'');}}
  else{const i=h.indexOf('<div class="card"><h2>Powołania');const add=ntStaffCard();if(i>=0){const j=h.indexOf('<div class="card">',i+10);h=j>=0?h.slice(0,j)+add+ntVacCard()+h.slice(j):h+add+ntVacCard();}else h+=add+ntVacCard();}
  h+=ntMatchesCard()+ntHistCard();return h.replace(/onclick="openPop\('([^']+)'\)"/g,`onclick="openCard('$1')"`)+ntIntModal();};}
