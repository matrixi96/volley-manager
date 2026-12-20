// ================= KONTRAKTY: klauzule, procent od sprzedaży, wymiana zawodników, wypożyczenie z opcją wykupu =================
// p.cl = {rc: kwota wykupu, bm: premia za mecz, bt: premia za trofeum, opt: opcja przedłużenia o rok (decyduje klub)}
// p.soC = {tm, pct} — poprzedni klub dostaje pct% przy naszej sprzedaży; p.loan.opt — cena wykupu z wypożyczenia
const KTL=(p,e)=>typeof LANG!=='undefined'&&LANG==='en'?e:p;
const $v=id=>{const e=document.getElementById(id);return e?e:null;};
// ---- etap z klubem ----
function negClubExtras(){const so=$v('ngso'),sw=$v('ngsw');return {so:so?+so.value||0:0,sw:sw&&sw.value?sw.value:null};}
function negSwapVal(sw,ti){if(sw.loan)return {no:`${sw.last} jest na wypożyczeniu — nie może być częścią transferu.`};if(sw.jr)return {no:'Nie bierzemy juniorów w rozliczeniu.'};
  if(lgGap(lgOf(ti),myLg())>1)return {no:`${sw.last} nie chce przejść do dużo słabszej ligi.`};
  const T=TEAMS[ti];const best=T.players.filter(x=>x.pos===sw.pos).map(x=>rating(x)).sort((a,b)=>b-a);const need=best.length<POS_STD[sw.pos]||rating(sw)>(best[1]||0);
  return {v:Math.round(pValue(sw)*(need?0.85:0.45)/10000)*10000,need};}
function negClubExtraForm(p){const mine=myTeam().players.filter(x=>!x.jr&&!x.loan&&x.id!==p.id);
  return `<label>${KTL('Procent od kolejnej sprzedaży','Sell-on percentage')} <select id="ngso"><option value="0">${KTL('bez','none')}</option><option value="10">10%</option><option value="20">20%</option><option value="30">30%</option></select></label>
   <label>${KTL('Zawodnik w rozliczeniu','Player in exchange')} <select id="ngsw"><option value="">— ${KTL('bez','none')} —</option>${mine.map(x=>`<option value="${x.id}">${esc(x.last)} (${POS_SHORT[x.pos]}, ${rating(x)}, ${KTL('wart.','val.')} ${fmtShort2(pValue(x))})</option>`).join('')}</select></label>`;}
// ---- etap z agentem: dodatkowe zapisy ----
function negClauses(){const rc=$v('ngrc'),bm=$v('ngbm'),bt=$v('ngbt'),op=$v('ngopt');if(!rc&&!bm&&!bt&&!op)return null;
  const c={rc:rc?+rc.value||0:0,bm:bm?Math.max(0,Math.round((+bm.value||0)/1000)*1000):0,bt:bt?Math.max(0,round5k(+bt.value||0)):0,opt:!!(op&&op.checked)};return c.rc||c.bm||c.bt||c.opt?c:null;}
function negTrophyP(){try{const l=myLg();const rk=lgIds(l).map(i=>({i,s:teamStrength(TEAMS[i])})).sort((a,b)=>b.s-a.s).findIndex(x=>x.i===SAVE.team)+1;return rk<=2?0.4:rk<=4?0.2:0.08;}catch(e){return 0.1;}}
// wartość zapisów dla zawodnika, w przeliczeniu na rok pensji
function negClauseVal(c,p,wNeed){if(!c)return 0;let v=0;if(c.rc)v+=wNeed*(c.rc<=1.5?0.09:c.rc<=2?0.05:0.02);if(c.bm)v+=c.bm*20*0.85;if(c.bt)v+=c.bt*negTrophyP();if(c.opt)v-=wNeed*0.06;return Math.round(v);}
function negClauseTxt(c,p){if(!c)return '';const L=[];if(c.rc)L.push(`${KTL('kwota wykupu','release clause')} ${fmt(Math.round(pValue(p)*c.rc/10000)*10000)}`);if(c.bm)L.push(`${KTL('premia za mecz','appearance bonus')} ${fmt(c.bm)}`);if(c.bt)L.push(`${KTL('premia za trofeum','trophy bonus')} ${fmt(c.bt)}`);if(c.opt)L.push(KTL('opcja przedłużenia o rok','one-year option'));return L.join(', ');}
function negClauseForm(p,n){const v=pValue(p);const o=x=>Math.round(v*x/10000)*10000;
  return `<details class="ngcl"><summary>${KTL('Dodatkowe zapisy w kontrakcie','Extra contract clauses')}</summary><div class="ngclb">
   <label>${KTL('Kwota wykupu','Release clause')} <select id="ngrc"><option value="0">${KTL('bez klauzuli','none')}</option><option value="3">${fmt(o(3))} (3×)</option><option value="2">${fmt(o(2))} (2×)</option><option value="1.5">${fmt(o(1.5))} (1,5×)</option></select></label>
   <label>${KTL('Premia za mecz','Appearance bonus')} <input id="ngbm" type="number" step="1000" min="0" value="0"></label>
   <label>${KTL('Premia za trofeum','Trophy bonus')} <input id="ngbt" type="number" step="5000" min="0" value="0"></label>
   <label class="ngchk"><input id="ngopt" type="checkbox"> ${KTL('Opcja przedłużenia o rok (decyduje klub)','One-year extension option (club decides)')}</label></div>
   <p class="small mut">${KTL('Niska kwota wykupu i premie pozwalają zejść z pensji — ale przy kwocie wykupu bogatszy klub może zabrać zawodnika bez Twojej zgody. Opcja przedłużenia podnosi żądania agenta. Premię za mecz płacisz za każdy mecz, w którym zawodnik zagra.','A low release clause and bonuses let you lower the wage — but a richer club can take the player without your consent. The extension option raises the agent’s demands. The appearance bonus is paid for every match the player plays.')}</p></details>`;}
function negApplyClauses(p,c){if(!c){delete p.cl;return;}p.cl={rc:c.rc?Math.round(pValue(p)*c.rc/10000)*10000:0,bm:c.bm||0,bt:c.bt||0,opt:!!c.opt};}
// ---- premie za mecz (po każdym oficjalnym meczu) ----
function clMatchPay(m){if(!m||!m.sides)return;const i=m.sides.findIndex(sd=>sd.team&&sd.team.idx===SAVE.team);if(i<0)return;let sum=0,n=0;
  for(const cp of m.sides[i].pl){const P=PLAYERS[cp.id];const p=P&&P.p;if(!p||!p.cl||!p.cl.bm)continue;const st=cp.st||{};const played=(st.srv||0)+(st.att||0)+(st.rec||0)+(st.dig||0)+(st.blk||0)+(st.ace||0)>0;if(!played)continue;sum+=p.cl.bm;n++;}
  if(sum){money(-sum,'Premie');finLog(KTL(`Premie za mecz z kontraktów (${n} zaw.)`,`Appearance bonuses (${n} players)`),-sum);}}
{const _am=mdAfterMatch;mdAfterMatch=function(m,c){const r=_am.apply(this,arguments);try{if(c&&c.kind!=='spar'&&c.kind!=='nt')clMatchPay(m);}catch(e){console.error(e);}return r;};}
// ---- premie za trofeum: gdy trener zdobywa trofeum z klubem ----
function clTrophyCheck(){const co=coach();if(!co||SAVE.team==null)return;const T=TEAMS[SAVE.team];const n=(co.trophies||[]).filter(t=>String(t).startsWith('🏆')&&String(t).includes(T.name)).length;
  if(SAVE.clTro==null){SAVE.clTro=n;return;}if(n<=SAVE.clTro)return;const k=n-SAVE.clTro;SAVE.clTro=n;let sum=0,c=0;for(const p of myTeam().players)if(p.cl&&p.cl.bt){sum+=p.cl.bt*k;c++;}
  if(sum){money(-sum,'Premie');finLog(KTL(`Premie za trofeum z kontraktów (${c} zaw.)`,`Trophy bonuses (${c} players)`),-sum);news(KTL(`💰 Wypłacono premie za trofeum z kontraktów: ${fmt(sum)}.`,`💰 Trophy bonuses paid: ${fmt(sum)}.`));}}
// ---- kwota wykupu: bogatszy klub może zapłacić i zabrać zawodnika (tylko w oknie transferowym) ----
function clReleaseCheck(d){if(SAVE.team==null||!windowOpen())return;for(const p of myTeam().players.slice()){const rc=p.cl&&p.cl.rc;if(!rc||p.loan||R()>0.012)continue;
  const r=rating(p);const L=TEAMS.filter(t=>t.idx!==SAVE.team&&!isYT(t.idx)&&SAVE.ai[t.idx]&&SAVE.ai[t.idx].bud>=rc&&t.players.length<16&&forCan(t,p)&&lgGap(lgOf(t.idx),myLg())<=0&&(t.players.filter(x=>x.pos===p.pos).map(x=>rating(x)).sort((a,b)=>b-a)[0]||0)<r+2);
  if(!L.length||myTeam().players.length-1<SQUAD_MIN)continue;const t=L[Math.floor(R()*L.length)];
  money(rc,'Transfery');SAVE.ai[t.idx].bud-=rc;finLog(KTL(`Klauzula wykupu: ${p.first} ${p.last} (${t.short})`,`Release clause: ${p.first} ${p.last} (${t.short})`),rc);clSellOn(p,rc);
  movePlayer(p,t.idx);p.wage=Math.max(p.wage,wageDemand(p));p.ce=contractEndFor(2+Math.floor(R()*2));delete p.cl;delete p.tl;
  if(SAVE.lineup&&Object.values(SAVE.lineup).includes(p.id))SAVE.lineup=autoLineup(myTeam());
  sendMail({cat:'transfer',from:t.name,t:KTL(`${t.name} płaci kwotę wykupu za ${p.last}`,`${t.name} pays ${p.last}'s release clause`),s:KTL(`${fmt(rc)} — zawodnik odchodzi.`,`${fmt(rc)} — the player leaves.`),
    b:{type:'text',x:KTL(`${t.name} zapłacił kwotę wykupu zapisaną w kontrakcie ${p.first} ${p.last} (${fmt(rc)}). Klub nie mógł odmówić — zawodnik przechodzi do nowej drużyny.`,`${t.name} paid the release clause in ${p.first} ${p.last}'s contract (${fmt(rc)}). The club could not refuse.`)},ic:'💸'});
  news(KTL(`💸 ${t.name} płaci ${fmt(rc)} kwoty wykupu i zabiera ${p.first} ${p.last}.`,`💸 ${t.name} pays the ${fmt(rc)} release clause for ${p.first} ${p.last}.`));}}
// ---- opcja przedłużenia: po sezonie, gdy kontrakt wygasa ----
function clOptUse(pid){const P=PLAYERS[pid];if(!P)return;const p=P.p;if(!p.cl||!p.cl.opt||p.tm!==SAVE.team)return;p.ce=(p.ce||S().n)+1;p.cl.opt=false;news(KTL(`✍️ Klub skorzystał z opcji: kontrakt ${p.first} ${p.last} przedłużony do ${ceDate(p.ce)}.`,`✍️ Option used: ${p.first} ${p.last}'s contract extended to ${ceDate(p.ce)}.`));
  for(const m of mailBox())if(m.b&&m.b.type==='clopt'&&m.b.pid===pid)m.act=0;save();render();}
function clOptMail(){const s=S();if(!s||SAVE.team==null)return;for(const p of myTeam().players){if(!p.cl||!p.cl.opt||p.ce==null||p.ce>s.n||p.clOptM===s.n)continue;p.clOptM=s.n;
  sendMail({cat:'transfer',from:KTL('Dział kontraktów','Contracts'),t:KTL(`Opcja przedłużenia: ${p.first} ${p.last}`,`Extension option: ${p.first} ${p.last}`),s:KTL(`Kontrakt wygasa ${ceDate(p.ce)} — możesz przedłużyć go o rok na obecnych warunkach.`,`The contract ends ${ceDate(p.ce)} — you can extend it by a year.`),b:{type:'clopt',pid:p.id},act:1,ic:'✍️'});}}
{const _mb=mailBodyHtml;mailBodyHtml=function(m){if(!m.b||m.b.type!=='clopt')return _mb.apply(this,arguments);const P=PLAYERS[m.b.pid];if(!P)return `<p class="mtext mut">—</p>`;const p=P.p;const can=p.cl&&p.cl.opt&&p.tm===SAVE.team;
  return `<p class="mtext">${KTL(`Kontrakt ${p.first} ${p.last} (${POS_NAMES[p.pos].toLowerCase()}, ${p.age} l., ocena ${rating(p)}) wygasa ${ceDate(p.ce)}. W kontrakcie jest opcja przedłużenia o rok — decyzja należy do klubu, a pensja zostaje bez zmian (${fmt(p.wage)}/rok).`,`${p.first} ${p.last}'s contract ends ${ceDate(p.ce)}. It has a one-year extension option — the club decides and the wage stays at ${fmt(p.wage)}/year.`)}</p>
   <div class="mact">${can?`<button class="btn" onclick="clOptUse('${p.id}')">${KTL('Przedłuż o rok','Extend by a year')}</button><button class="ghost" onclick="openCard('${p.id}')">${KTL('Karta zawodnika','Player card')}</button>`:`<span class="mut small">${KTL('Opcja nie jest już dostępna.','The option is no longer available.')}</span>`}</div>`;};}
// ---- procent od kolejnej sprzedaży: gdy sprzedajemy zawodnika, poprzedni klub dostaje swoją część ----
function clSellOn(p,fee){const so=p.soC;if(!so||!so.pct||!TEAMS[so.tm])return;const x=Math.round(fee*so.pct/100/1000)*1000;if(x<=0)return;money(-x,'Transfery');if(SAVE.ai[so.tm])SAVE.ai[so.tm].bud+=x;
  finLog(KTL(`Procent od sprzedaży dla ${TEAMS[so.tm].short} (${so.pct}%): ${p.last}`,`Sell-on to ${TEAMS[so.tm].short} (${so.pct}%): ${p.last}`),-x);delete p.soC;}
{const _ab=acceptBuy;acceptBuy=function(pid,tm,fee){const P=PLAYERS[pid];const p=P&&P.p;const was=p?p.tm:null;const r=_ab.apply(this,arguments);try{if(p&&was===SAVE.team&&p.tm===tm){clSellOn(p,fee);delete p.cl;}}catch(e){console.error(e);}return r;};}
// ---- wypożyczenie z opcją wykupu ----
function loanOptPrice(p){return Math.round(askingPrice(p)*1.05/10000)*10000;}
function loanInOpt(pid){if(ui.liOpt!==pid&&ui.confirm==='li'+pid)ui.confirm=null;ui.liOpt=pid;window.__liO=1;try{loanIn(pid);}finally{window.__liO=0;}}
{const _li=loanIn;loanIn=function(pid){if(!window.__liO){if(ui.liOpt===pid&&ui.confirm==='li'+pid)ui.confirm=null;ui.liOpt=null;}const want=ui.liOpt===pid;const r=_li.apply(this,arguments);try{const p=PLAYERS[pid].p;if(want&&p.loan&&p.tm===SAVE.team&&p.loan.from!==SAVE.team&&!p.loan.opt){const extra=round5k(p.loan.fee*0.3);p.loan.opt=loanOptPrice(p);
    if(extra){money(-extra,'Transfery');SAVE.ai[p.loan.from].bud+=extra;finLog(KTL(`Opcja wykupu: ${p.first} ${p.last}`,`Buy option: ${p.first} ${p.last}`),-extra);}ui.liOpt=null;news(KTL(`📝 Wypożyczenie ${p.last} z opcją wykupu za ${fmt(p.loan.opt)}.`,`📝 ${p.last} loan includes a buy option at ${fmt(p.loan.opt)}.`));save();}
    if(!ui.confirm&&p.loan)ui.liOpt=null;}catch(e){console.error(e);}return r;};}
function loanBuy(pid){const P=PLAYERS[pid];if(!P)return;const p=P.p;const L=p.loan;if(!L||!L.opt||p.tm!==SAVE.team)return;if(ui.confirm!=='lb'+pid){ui.confirm='lb'+pid;render();return;}ui.confirm=null;
  if(typeof budCan==='function'){const e=budCan('tr',L.opt);if(e)return tradeMsg(false,e);}
  money(-L.opt,'Transfery');SAVE.ai[L.from].bud+=L.opt;finLog(KTL(`Wykup z wypożyczenia: ${p.first} ${p.last} (${TEAMS[L.from].short})`,`Loan buyout: ${p.first} ${p.last}`),-L.opt);
  const from=L.from;delete p.loan;p.ce=Math.max(p.ce||0,contractEndFor(2));news(KTL(`✍️ Wykupujemy ${p.first} ${p.last} z ${TEAMS[from].name} za ${fmt(L.opt)}.`,`✍️ We buy ${p.first} ${p.last} from ${TEAMS[from].name} for ${fmt(L.opt)}.`));save();tradeMsg(true,KTL(`${p.last} zostaje w klubie na stałe.`,`${p.last} joins permanently.`));}
{const _la=loanInAct;loanInAct=function(p){const h=_la.apply(this,arguments);const T=loanInTerms(p);if(!h||!T||T.no)return h;const ex=round5k(T.fee*0.3);const on=ui.confirm==='li'+p.id&&ui.liOpt===p.id;
  const btn=`<button class="${on?'btn':'ghost'} sm" ${windowOpen()?'':'disabled'} onclick="loanInOpt('${p.id}')" style="margin-left:6px">${on?KTL(`Potwierdź: ${fmt(T.fee+ex)}`,`Confirm: ${fmt(T.fee+ex)}`):KTL(`Z opcją wykupu za ${fmt(loanOptPrice(p))} (+${fmt(ex)})`,`With buy option at ${fmt(loanOptPrice(p))} (+${fmt(ex)})`)}</button>`;
  const i=h.lastIndexOf('</div>');return h.slice(0,i)+btn+h.slice(i);};}
// ---- karta zawodnika: zapisy w kontrakcie ----
function clCardHtml(p){const L=[];const c=p.cl;if(c){if(c.rc)L.push(`<div class="kab"><span>${KTL('Kwota wykupu','Release clause')}</span><b>${fmt(c.rc)}</b></div>`);if(c.bm)L.push(`<div class="kab"><span>${KTL('Premia za mecz','Appearance bonus')}</span><b>${fmt(c.bm)}</b></div>`);if(c.bt)L.push(`<div class="kab"><span>${KTL('Premia za trofeum','Trophy bonus')}</span><b>${fmt(c.bt)}</b></div>`);
    if(c.opt)L.push(`<div class="kab"><span>${KTL('Opcja przedłużenia','Extension option')}</span><b>${p.tm===SAVE.team&&p.ce<=S().n?`<button class="link small" onclick="clOptUse('${p.id}')">${KTL('przedłuż o rok','extend')}</button>`:KTL('tak','yes')}</b></div>`);}
  if(p.soC&&TEAMS[p.soC.tm])L.push(`<div class="kab"><span>${KTL('Procent od sprzedaży','Sell-on')}</span><b>${p.soC.pct}% · ${esc(TEAMS[p.soC.tm].short)}</b></div>`);
  if(p.loan&&p.loan.opt&&p.tm===SAVE.team)L.push(`<div class="kab"><span>${KTL('Opcja wykupu','Buy option')}</span><b><button class="link small" onclick="loanBuy('${p.id}')">${ui.confirm==='lb'+p.id?KTL('potwierdź','confirm'):''} ${fmt(p.loan.opt)}</button></b></div>`);
  return L.join('');}
{const _kp=kProfile;kProfile=function(p,act){const h=_kp.apply(this,arguments);try{const x=clCardHtml(p);if(!x)return h;const k=/(<div class="kab"><span>Kontrakt do<\/span><b>[^<]*<\/b><\/div>)/;return k.test(h)?h.replace(k,'$1'+x):h;}catch(e){return h;}};}
// ---- codziennie ----
{const _md=mailDaily;mailDaily=function(d){const r=_md.apply(this,arguments);try{clTrophyCheck();clReleaseCheck(d);const s=S();if(s&&(s.phase==='po'||s.phase==='end'||s.phase==='off'))clOptMail();}catch(e){console.error(e);}return r;};}
