// ================= EKRAN PRZED MECZEM (v328) =================
// Zakładki „Mecz / Biuro trenera” nie ma już w menu. W dniu meczowym żółty przycisk „Przejdź do meczu” otwiera ten ekran:
// Rywal · Skład · Taktyka · Konferencja · Przemowa, a u góry zawsze „Graj mecz” i „Symuluj mecz”. Kroków nie trzeba przechodzić po kolei.
for(const g of NAV_GROUPS)g[1]=g[1].filter(k=>k!=='mecz');
NAV_L.mecz='Mecz';
const PMT=[['ryw','Rywal','Opponent'],['sklad','Skład','Squad'],['tak','Taktyka','Tactics'],['konf','Konferencja','Press'],['prz','Przemowa','Team talk']];
function pmOk(){const c=myNext();return !!(ui.pm&&c&&ui.pm.key===pmKey(c));}
function pmDay(){const c=S()&&!SAVE.fired?myNext():null;const e=c?nextEvent():null;return !!(c&&e&&e.d<=today());}
// zakładka „mecz” istnieje tylko jako ekran meczu: przed, w trakcie i zaraz po nim
function meczOk(){return !!(liveMatch()||ui.match||pmOk());}
function pmTab(k){ui.pmT=k;window.scrollTo(0,0);render();}
function pmLab(c){const s=S();return c.kind==='nt'?`🎌 ${s.nt.comps[c.ci].n}`:c.kind==='euro'?euroLab(c):c.kind==='cup'?cupName(myCountry()):c.kind==='spar'?BRL('Sparing — mecz towarzyski','Friendly match'):c.kind==='po'?(()=>{const sr=s.po.series.find(x=>x.id===c.sid);return sr?`${STAGE[sr.st]} · ${BRL('mecz','game')} ${sr.games.length+1} · ${seriesScore(sr)}`:'Play-off';})():s.phase==='liga'?`${LG_N[myLg()]} · ${BRL('kolejka','round')} ${s.round+1}/${s.rounds.length}`:BRL('Mecz','Match');}
function pmHead(c){const op=brOp(c);const nt=c.kind==='nt';const ev=nextEvent();const home=c.h===SAVE.team;const h=nt?{w:0,l:0}:brH2H(op);
  const side=ti=>`<div class="brteam"><div class="brname">${nt?teamCrest(ti,20)+' '+esc((TEAMS[ti]||{}).name||''):tDot(ti)+tName(ti)}</div>${nt?'':`<div class="small mut">${brPos(ti)?`${brPos(ti)}. ${BRL('miejsce','place')} · `:''}${BRL('forma','form')} ${brFormH(ti)}</div>`}</div>`;
  return `<div class="card brmatch pmhead"><div class="row wrap" style="gap:8px;align-items:center"><span class="small mut">${esc(pmLab(c))}${ev&&ev.t?' · '+ev.t:''}${nt?'':' · '+(home?BRL('u siebie','home'):BRL('wyjazd','away'))}</span><span class="sp"></span><button class="link small" onclick="pmCancel()">← ${BRL('Wróć','Back')}</button></div>
   <div class="brvs">${side(c.h)}<b>vs</b>${side(c.a)}</div>
   ${nt?'':`<div class="brfacts small"><span>${BRL('Siła','Strength')}: <b>${lineupStrength(myTeam(),myLineup())}</b> vs <b>${teamStrength(TEAMS[op])}</b> ${stars(teamStrength(TEAMS[op]))}</span>${h.w+h.l?`<span>${BRL('Bilans w sezonie','Season record')}: <b>${h.w}–${h.l}</b></span>`:''}</div>${injWarn()}`}
   <div class="pmgo"><button class="btn" onclick="playNext()">▶ ${BRL('Graj mecz','Play match')}</button><button class="ghost" onclick="simNext()">⏩ ${BRL('Symuluj mecz','Simulate match')}</button></div></div>`;}
function pmConfN(c){try{const M=MD();return M.pre&&M.pre.key===mdKey(c)?M.pre.qs.filter(x=>!x.ans).length:0;}catch(e){return 0;}}
function pmTalkTab(c){const p=brTalkCard(c).split('<h3>');// tylko „ton na start”; przemowę wygłasza się niżej, od razu
  const tone=p.length>1?`<div class="card">${p[0]}<h3>${p[1]}</div></div>`:'';
  return pmTalkCard().replace(/<button class="btn" onclick="playNext\(\)">[\s\S]*?<\/button>/,'')+tone;}
function pmScreen(){const c=myNext();const nt=c.kind==='nt';const op=brOp(c);const L=PMT.filter(([k])=>!nt||!['ryw','konf'].includes(k));let t=ui.pmT||'ryw';if(!L.some(x=>x[0]===t))t=L[0][0];
  const cf=c.kind!=='spar'&&!nt&&typeof mdPreCard==='function'?mdPreCard(c):'';let body='';
  if(t==='ryw'){const od=typeof preCard==='function'?preCard(op):'';body=`<div class="card">${brRival(op)}</div>${od||''}`;}
  else if(t==='sklad')body=squadView();else if(t==='tak')body=tacticsView();
  else if(t==='konf')body=cf||`<div class="card mut small">${BRL('Przed tym meczem nie ma konferencji prasowej.','There is no press conference before this match.')}</div>`;
  else body=pmTalkTab(c);
  const n=pmConfN(c);const said=ui.pm.res&&!ui.pm.res.no;
  return pmHead(c)+`<div class="card pmtabs"><div class="brtabs">${L.map(([k,pl,en])=>`<button class="${t===k?'on':''}" onclick="pmTab('${k}')">${BRL(pl,en)}${k==='konf'&&n&&cf?` <i class="brn">${n}</i>`:''}${k==='prz'&&said?' ✓':''}</button>`).join('')}</div></div>${body}`;}
{const _sv=seasonView;seasonView=function(){if(pmOk()&&!liveMatch())try{return pmScreen();}catch(e){console.error(e);}return _sv.apply(this,arguments);};}
{const _ps=pmStart;pmStart=function(){ui.pmT='ryw';return _ps.apply(this,arguments);};}
pmCancel=function(){ui.pm=null;go('home');};
// „Graj mecz”: od razu na boisko, z każdej zakładki (przemowa jest dobrowolna)
{const _pn=playNext;playNext=function(){if(!pmOk()){ui.pm=null;return _pn.apply(this,arguments);}
  ui.pm.step=3;if(!ui.pm.res)ui.pm.res={k:null,r:[],no:1};const r=_pn.apply(this,arguments);if(ui.pm&&ui.pm.res&&ui.pm.res.no)ui.pm.res=null;return r;};}
{const _sn=simNext;simNext=function(){const had=ui.pm;ui.pm=null;const r=_sn.apply(this,arguments);if(!ui.match&&had)ui.pm=had;return r;};}
// żółty przycisk: „Dalej” → „Przejdź do meczu” → „Graj mecz”
{const _al=actLabel;actLabel=function(){return !liveMatch()&&pmOk()&&ui.tab==='mecz'?_t('GRAJ MECZ'):_al.apply(this,arguments);};}
{const _na=nextAction;nextAction=function(){if(!liveMatch()&&!SAVE.fired){if(ui.match&&ui.match.over){ui.match=null;ui.view=null;if(ui.tab==='mecz'){render();return;}}
   if(pmOk()){if(ui.tab!=='mecz'){go('mecz');return;}playNext();return;}ui.pm=null;}return _na.apply(this,arguments);};}
// po meczu i z każdego starego odnośnika do zakładki „Mecz”: ekran główny; po ostatnim meczu sezonu raz — podsumowanie w Tabeli
{const _r=render;render=function(){try{if(ui.tab==='mecz'&&!ui.start&&SAVE&&SAVE.team!=null&&S()&&!meczOk()){const s=S();ui.tab='home';if(s.phase==='end'&&SAVE.endSeen!==s.n){SAVE.endSeen=s.n;ui.tab='tabela';}}}catch(e){console.error(e);}return _r.apply(this,arguments);};}
// podsumowanie zakończonego sezonu (miejsce, nagrody, klasyfikacja, oferty pracy) — na górze Tabeli
{const _tv=tablesView;tablesView=function(){const h=_tv.apply(this,arguments);try{if(S()&&S().phase==='end'&&!SAVE.fired)return seasonView().replace(bracketHtml(),'')+h;}catch(e){console.error(e);}return h;};}
// sprawy, które rozstrzygnęły się same (agent się rozmyślił, termin minął), przestają wołać „Wymaga działania” — wcześniej dopiero po otwarciu wiadomości
let MS_K='';
function msKey(){const q=x=>x&&x.q?x.q.length:0;return [today(),ui.tab==='poczta',q(SAVE.ag),q(SAVE.bm),q(SAVE.ix),(SAVE.inbox||[]).length,mailBox().filter(m=>m.act).length].join('/');}
function mailSweep(){if(!SAVE||SAVE.team==null||!S())return;if(msKey()===MS_K)return;for(const m of mailBox())if(m.act&&m.b)try{mailBodyHtml(m);}catch(e){console.error(e);}MS_K=msKey();}
{const _r=render;render=function(){try{if(!ui.start&&!(ui.match&&!ui.match.over))mailSweep();}catch(e){console.error(e);}return _r.apply(this,arguments);};}
// szukana fraza w poczcie nie zostaje po wyjściu z zakładki — chowała nowe sprawy do decyzji
{const _g=go;go=function(tab){if(tab!==ui.tab||tab==='poczta'&&ui.mailF==='act')ui.mailQ='';ui.mentE=null;
  // odnośnik do meczu spoza dnia meczowego: analiza najbliższego rywala na ekranie głównym albo terminarz
  if(tab==='mecz'&&SAVE&&SAVE.team!=null&&S()&&!meczOk()){if(pmDay())return pmStart();const n=myNext();_g(n&&n.kind!=='nt'?'home':'kalendarz');if(n)setTimeout(()=>{const e=document.querySelector('.hvriv');if(e)e.scrollIntoView({behavior:'smooth',block:'center'});},60);return;}
  return _g.apply(this,arguments);};}
// po zwolnieniu: oferty pracy są na samej górze ekranu głównego, a żółty przycisk prowadzi prosto do nich
{const _hv=homeView;homeView=function(){const h=_hv.apply(this,arguments);return SAVE&&SAVE.fired?firedView()+h:h;};}
{const _al=actLabel;actLabel=function(){return SAVE&&SAVE.fired&&!liveMatch()?(LANG==='en'?'JOB OFFERS':'OFERTY PRACY'):_al.apply(this,arguments);};}
{const _na=nextAction;nextAction=function(){if(SAVE&&SAVE.fired&&!liveMatch()){ui.match=null;go('home');window.scrollTo(0,0);return;}return _na.apply(this,arguments);};}
{const _nd=nextDay;nextDay=function(){if(SAVE&&SAVE.fired&&!liveMatch()){ui.match=null;go('home');window.scrollTo(0,0);return;}return _nd.apply(this,arguments);};}
