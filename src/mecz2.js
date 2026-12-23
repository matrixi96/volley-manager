// ================= KOMBINACJE, KIWKA ROZGRYWAJĄCEGO, OBRONA NA ZAGRANIE, ZAGRANIA ZAWODNIKÓW =================
const ZL=(p,e)=>typeof LANG!=='undefined'&&LANG==='en'?e:p;
const COMBO_OPT=[['Klasycznie','Bez kombinacji: skrzydła, krótka i atak z drugiej linii wg rozegrania.'],
  ['Przesuwka','Środkowy wbiega za plecy rozgrywającego i atakuje z prawej strony. Środkowy bloku rywala częściej się spóźnia przy krótkiej. Środkowy dostaje więcej piłek.'],
  ['Pipe','Przyjmujący z drugiej linii atakuje z szóstej strefy, środkiem boiska. Rywal częściej stawia pojedynczy blok. Wymaga dobrego przyjęcia.'],
  ['Krzyżowa (X)','Środkowy i skrzydłowy krzyżują drogi nabiegu. Blok rywala częściej się myli przy wszystkich atakach z pierwszej linii.'],
  ['Fałszywy najazd','Środkowy zawsze wyskakuje do krótkiej, ale piłka idzie na skrzydło: środkowy bloku zostaje z nim. Środkowy atakuje rzadziej. Mało skuteczne na rywala, którego środkowy skacze w ciemno.']];
const DUMP_OPT=[['Wg rozgrywającego','Kiwa, gdy uzna, że rywal się nie spodziewa (częściej, gdy dobrze czyta grę lub ma to zagranie).'],['Częściej','Rozgrywający z pierwszej linii częściej przerzuca drugą piłkę. Rywal szybciej to wyczuje.'],['Nigdy','Rozgrywający zawsze wystawia.']];
const DFOC_OPT=[['Standardowo','Obrona bez specjalnych zadań.'],['Ostry skos','Obrońca strefy 4/2 pilnuje krótkiego skosu pod linią 3 m. Pozostałe zagrania trochę łatwiej przechodzą.'],['Róg prostej','Obrońca prostej stoi głębiej, w rogu boiska. Pozostałe zagrania trochę łatwiej przechodzą.'],['Plasowanie za blok','Ktoś stale asekuruje piłki plasowane za blok, w głąb boiska. Pozostałe zagrania trochę łatwiej przechodzą.'],['Kiwka rozgrywającego','Blokujący pilnują kiwki rozgrywającego na drugą piłkę. Trochę łatwiej o skończoną krótką.']];
function tacSeg(k,opts,cur,t){return `<div class="seg">${opts.map((o,i)=>`<button class="${(cur||0)===i?'on':''}" title="${esc(o[1])}" onclick="tacSet('${k}',${i})">${o[0]}</button>`).join('')}</div><div class="small mut tacd">${esc(opts[cur||0][1])}</div>`;}
function atk2Html(t){return `<div class="card"><h2>Kombinacje i druga piłka${tipQ('Kombinacje w ataku działają tylko po dobrym przyjęciu lub obronie. Mylą środkowego bloku rywala, ale czasem nie wychodzą (piłka w siatce).')}</h2>
  <div class="tacrow"><div class="tacl"><b>Kombinacja w ataku</b><small class="mut">po dobrym przyjęciu</small></div>${tacSeg('combo',COMBO_OPT,t.combo,t)}</div>
  <div class="tacrow"><div class="tacl"><b>Kiwka rozgrywającego</b><small class="mut">rozgrywający w pierwszej linii</small></div>${tacSeg('dump',DUMP_OPT,t.dump,t)}</div></div>`;}
function def2Html(t){return `<div class="card"><h2>Obrona na zagranie${tipQ('Jeden obrońca dostaje specjalne zadanie: pilnuje konkretnego zagrania rywala. Raport skauta i analityk podpowiadają, czego rywal używa najczęściej.')}</h2>
  <div class="tacrow"><div class="tacl"><b>Pilnujemy</b><small class="mut">ulubionego zagrania rywala</small></div>${tacSeg('dFoc',DFOC_OPT,t.dFoc,t)}</div></div>`;}
function tac2Inline(t){return `<div class="tacrow"><div class="tacl"><b>Kombinacja w ataku</b></div>${tacSeg('combo',COMBO_OPT,t.combo,t)}</div><div class="tacrow"><div class="tacl"><b>Kiwka rozgrywającego</b></div>${tacSeg('dump',DUMP_OPT,t.dump,t)}</div><div class="tacrow"><div class="tacl"><b>Obrona: pilnujemy</b></div>${tacSeg('dFoc',DFOC_OPT,t.dFoc,t)}</div>`;}
// ---- zagrania na karcie zawodnika ----
const ZG_EN={sharp:'Sharp cross-court',corner:'Corner attack',roll:'Roll shot behind the block',dump:'Setter dump',srvLine:'Serve on the line'};
function zgN(k){return typeof LANG!=='undefined'&&LANG==='en'&&ZG_EN[k]?ZG_EN[k]:(ZG[k]?ZG[k][0]:k);}
const ZG_REQ={sharp:[['ata',12]],corner:[['ata',12],['sil',11]],roll:[['kiw',11]],dump:[['czy',11]],srvLine:[['zag',12]]};
function zgFits(p,k){const z=ZG[k];if(!z||p.pos==='L')return false;if(z[2]==='R')return p.pos==='R';if(z[2]==='A')return p.pos!=='R';return true;}
function zgReqMiss(p,k){return (ZG_REQ[k]||[]).filter(([a,v])=>(p[a]||0)<v);}
function zgCardHtml(p,mine){const L=zgList(p);const pr=p.zgP&&p.itr&&String(p.itr.f||'').startsWith('z:')?p.zgP:0;
  if(!L.length&&!pr)return '';
  return `<div class="small" style="margin:4px 0 8px"><b>${ZL('Zagrania','Signature shots')}:</b> ${L.map(k=>`<span class="zgch" title="${esc(ZG[k][1])}">🏐 ${esc(zgN(k))}</span>`).join(' ')||'<span class="mut">—</span>'}${pr?` <span class="mut">· ${ZL('uczy się','learning')}: ${esc(zgN(p.itr.f.slice(2)))} ${Math.round(pr)}%</span>`:''}</div>`;}
// ---- trening indywidualny: nauka zagrania ----
{const _ti=trxInd;trxInd=function(){let h=_ti.apply(this,arguments);try{const t=myTeam();for(const p of t.players){const it=itrOf(p);
    const opts=Object.keys(ZG).filter(k=>zgFits(p,k)&&!zgList(p).includes(k)).map(k=>{const miss=zgReqMiss(p,k);return `<option value="z:${k}" ${it.f==='z:'+k?'selected':''} ${miss.length?'disabled':''}>🏐 ${zgN(k)}${miss.length?` (${ZL('wymaga','needs')}: ${miss.map(([a,v])=>`${(ATTRS.concat(PHYS,MENTAL).find(x=>x[0]===a)||[a,a])[1]} ${v}`).join(', ')})`:it.f==='z:'+k&&p.zgP?` — ${Math.round(p.zgP)}%`:''}</option>`;}).join('');
    if(!opts)continue;const key=`onchange="setItr('${p.id}','f',this.value)"><option value="">`;const i=h.indexOf(key);if(i<0)continue;const j=h.indexOf('</select>',i);
    h=h.slice(0,j)+`<optgroup label="${ZL('Nowe zagranie (kilka tygodni)','New signature shot (a few weeks)')}">${opts}</optgroup>`+h.slice(j);}}catch(e){console.error(e);}return h;};}
function zgGain(p,k){const it=itrOf(p);const iL=[0.7,1,1.35][it.i]||1;const at=(ZG_REQ[k]||[]).reduce((s,[a])=>s+(p[a]||10),0)/Math.max(1,(ZG_REQ[k]||[]).length);
  return (2.4+(at-12)*0.2)*iL*(hasT(p,'pra')?1.2:1)*(hasT(p,'len')?0.7:1)*(p.age<24?1.15:p.age>30?0.75:1);}
{const _td=trainDay;trainDay=function(d,md){const r=_td.apply(this,arguments);try{if(md&&md.has(d))return r;const t=myTeam();if(!t)return r;
  for(const p of t.players){const it=itrOf(p);if(!String(it.f||'').startsWith('z:')||p.inj>0)continue;const k=it.f.slice(2);if(!ZG[k]||zgList(p).includes(k)){p.itr.f=null;p.zgP=0;continue;}
    p.zgP=Math.min(100,(p.zgP||0)+Math.max(0.6,zgGain(p,k)));
    if(p.zgP>=100){(p.zgL=p.zgL||[]).push(k);p.zgP=0;p.itr.f=null;
      try{sendMail({cat:'trening',from:ZL('Asystent trenera','Assistant coach'),t:`${p.first} ${p.last} ${ZL('opanował zagranie','has mastered')}: ${zgN(k)}`,s:ZL('Trening indywidualny','Individual training'),b:{type:'text',x:`${p.first} ${p.last} ${ZL('opanował nowe zagranie','has mastered a new shot')}: ${zgN(k)}. ${ZG[k][1]} ${ZL('Wybierz mu nowy nacisk w treningu indywidualnym.','Pick a new individual training focus for him.')}`}});}catch(e){}}}}catch(e){console.error(e);}return r;};}
// ================= CHALLENGE (wideoweryfikacja) =================
// sporne piłki: piłka w linię, aut o centymetry, as na linii. Sędzia myli się w ok. 20% takich piłek.
// Każda drużyna ma 2 challenge na set; udany challenge zostaje. Trener (Ty) decyduje sam, rywale z komputera automatycznie.
const REF_ERR=0.2;
function chClose(r){const sq=r.seq||[];const L=sq[sq.length-1];if(!L)return null;
  if(L.k==='floor'&&L.ln&&r.type==='kill')return {inT:true};if(L.k==='ace'&&L.ln&&r.type==='ace')return {inT:true};
  if(L.k==='out'&&L.nr&&(r.type==='attErr'||r.type==='serr'))return {inT:false};return null;}
function chStats(m,r){if(!r.wrong)return;const sq=r.seq||[];const g=id=>findPl(m,id);const att=[...sq].reverse().find(x=>x.k==='att');const a=att&&g(att.id);const sv=sq[0]&&g(sq[0].id);const t=r.truth.type;
  if(t==='kill'&&a){a.st.kill--;a.st.attErr++;}else if(t==='attErr'&&a){a.st.attErr--;a.st.kill++;}
  else if(t==='ace'&&sv){sv.st.ace--;sv.st.srvErr++;const ac=sq.find(x=>x.k==='ace');const rc=ac&&g(ac.id);if(rc)rc.st.recErr--;}else if(t==='serr'&&sv){sv.st.srvErr--;sv.st.ace++;}}
function chApply(m,r,ls){const s=m.sides[ls];s.ch--;r.chBy=ls;r.chUsed=1;if(r.wrong){s.ch++;r.winner=r.truth.winner;r.type=r.truth.type;r.wrong=0;r.chOk=1;}else r.chOk=0;
  r.callIn=r.type==='kill'||r.type==='ace';r.text=(r.text||'')+` [Challenge ${s.team.short}: ${r.chOk?'decyzja zmieniona':'decyzja podtrzymana'}]`;chStats(m,r);}
function chCheck(m,r){const c=chClose(r);if(!c)return false;r.close=1;r.cm=c.inT?1+Math.floor(R()*6):2+Math.floor(R()*14);r.truth={winner:r.winner,type:r.type};
  if(R()<REF_ERR){r.wrong=1;r.winner=1-r.winner;r.type=c.inT?(r.type==='ace'?'serr':'attErr'):(r.type==='serr'?'ace':'kill');}
  r.callIn=r.type==='kill'||r.type==='ace';const ls=1-r.winner;const s=m.sides[ls];if(s.ch==null)s.ch=2;
  if(s.ch<=0){chStats(m,r);return false;}
  if(!m.quick&&typeof ui!=='undefined'&&ui.match===m&&ls===0&&m.ctx)return true;
  if(R()<(r.wrong?0.7:0.12))chApply(m,r,ls);else chStats(m,r);return false;}
function chResolve(m,use){const P=m.pendR;m.pendR=null;const r=P.r;if(use)chApply(m,r,0);else chStats(m,r);return applyRally(m,r,P.n);}
function chStart(m,ev,sl,sc){ui.chq={sl,sc,ev,t0:Date.now()};const arm=()=>{if(!ui.chq)return;if(m.paused){ui.chq.tm=setTimeout(arm,500);return;}ui.chq.tm=setTimeout(()=>chDecide(false),8000);};arm();render();}
function chDecide(use){const q=ui.chq;if(!q)return;clearTimeout(q.tm);ui.chq=null;const m=ui.match;if(!m||!m.pendR){render();return;}
  const ev=chResolve(m,use);rallyPost(m,ev);if(!m.over)persistLive();m.comm=rallyComment(m,ev,m.sets.length>q.sl,q.sc);
  if(use){ui.chRes={ok:!!ev.chOk,inT:ev.truth.type==='kill'||ev.truth.type==='ace',cm:ev.cm,w:ev.winner,until:Date.now()+6000};setTimeout(()=>{if(ui.chRes&&Date.now()>=ui.chRes.until){ui.chRes=null;if(ui.match)render();}},6100);}
  if(ev.setEnd&&!m.over){ui.toReq=false;startSetBreak();return;}if(ui.toReq&&!m.over){ui.toReq=false;startTimeout(0);return;}render();schedule(use?2600:400);}
function chReplaySvg(inT,cm){const S=4,lx=170,lw=5*S,br=10.5*S;const cx=inT?lx+lw+br-cm*S:lx+lw+br+cm*S;
  return `<svg viewBox="0 0 360 130" width="360" height="130" style="max-width:100%;border-radius:8px;display:block"><rect width="360" height="130" fill="#c8823f"/><rect x="${lx+lw}" width="${360-lx-lw}" height="130" fill="#2f6db3"/><rect x="${lx}" width="${lw}" height="130" fill="#f8fafc"/>
   <ellipse cx="${cx}" cy="65" rx="${br}" ry="${br*0.96}" fill="#facc15" fill-opacity=".55" stroke="#1e3a8a" stroke-width="3"/><path d="M${cx-br} 65 Q${cx} 40 ${cx+br} 65 M${cx} ${65-br} Q${cx-14} 65 ${cx} ${65+br}" stroke="#1e3a8a" stroke-width="2" fill="none" opacity=".6"/>
   <text x="90" y="122" fill="#fff" font-size="12" text-anchor="middle" font-weight="700">${ZL('BOISKO','COURT')}</text><text x="290" y="122" fill="#fff" font-size="12" text-anchor="middle" font-weight="700">${ZL('AUT','OUT')}</text></svg>`;}
function chCard(m){const now=Date.now();
  if(ui.chq&&m.pendR){const ev=ui.chq.ev;const left=m.sides[0].ch??2;const call=ev.callIn?ZL('piłka w boisku','ball in'):ZL('aut','out');
    return `<div class="card chcard"><div class="row wrap" style="gap:10px;align-items:center"><span style="font-size:26px">📺</span><div><b>${ZL('Sporna piłka — sędzia','Close call — referee')}: ${call.toUpperCase()}</b><div class="small mut">${ZL('Punkt dla','Point to')} ${esc(m.sides[ev.winner].team.short)}. ${ZL('Pozostałe challenge w secie','Challenges left this set')}: <b>${left}</b>. ${ZL('Udany challenge nie przepada.','A successful challenge is kept.')}</div></div><span class="sp"></span>
      <button class="btn" onclick="chDecide(true)">📺 Challenge</button><button class="ghost" onclick="chDecide(false)">${ZL('Akceptuję decyzję','Accept the call')}</button></div><div class="chbar"><i></i></div></div>`;}
  const r=ui.chRes;if(r&&now<r.until){return `<div class="card chcard"><div class="row wrap" style="gap:14px;align-items:center">${chReplaySvg(r.inT,r.cm)}<div><b style="font-size:17px;color:${r.ok?'var(--good)':'var(--bad)'}">${r.ok?ZL('DECYZJA ZMIENIONA','CALL OVERTURNED'):ZL('DECYZJA PODTRZYMANA','CALL STANDS')}</b>
    <div>${r.inT?ZL(`Piłka w boisku — dotyka linii (${r.cm} cm)`,`Ball in — touching the line (${r.cm} cm)`):ZL(`Aut — ${r.cm} cm za linią`,`Out — ${r.cm} cm beyond the line`)}</div><div class="small mut">${ZL('Punkt dla','Point to')} ${esc(m.sides[r.w].team.short)}${r.ok?'':' · '+ZL('tracisz jeden challenge','you lose one challenge')}</div></div></div></div>`;}
  return '';}
{const _fl=fmLiveView;fmLiveView=function(){let h=_fl.apply(this,arguments);try{const m=ui.match;const c=m?chCard(m):'';if(c){const i=h.indexOf('<div class="fmwrap">');h=i>=0?h.slice(0,i)+c+h.slice(i):c+h;}}catch(e){console.error(e);}return h;};}
// ================= ANALITYK: ZAGRANIA RYWALA W MECZU =================
const ZG_SHN={sharp:'Ostry skos',corner:'Róg prostej',roll:'Plasowanie za blok',seam:'Między obrońców',dump:'Kiwka rozgrywającego'};const ZG_SHE={sharp:'Sharp cross-court',corner:'Line corner',roll:'Roll shot',seam:'Between the defenders',dump:'Setter dump'};function shN(k){return typeof LANG!=='undefined'&&LANG==='en'?ZG_SHE[k]||k:ZG_SHN[k]||k;}
function anaZg(m,i){const c={};for(const d of m.dirStats||[]){if(d.i===i&&d.r==='kill'&&ZG_SHN[d.sh])c[d.sh]=(c[d.sh]||0)+1;}const dn=(m.dumpN||[0,0])[i]||0;if(dn)c.dump=dn;return Object.entries(c).sort((a,b)=>b[1]-a[1]);}
function setDFoc(v){tacSet('dFoc',v);}
{const _fa=fmAnalyst;fmAnalyst=function(m){let h=_fa.apply(this,arguments);try{const sk=anaSkill();const L=anaZg(m,1);if(!L.length)return h;const top=L.find(x=>x[0]!=='seam');const cur=(m.sides[0].tactics.dFoc)||0;const ti=top?DFOC.indexOf(top[0]):-1;
  const add=`<div class="small" style="margin-top:6px"><b>${ZL('Zagrania rywala','Opponent shots')}</b> <span class="mut">${ZL('punkty w tym meczu','points this match')}</span><div>${L.slice(0,sk>=9?4:2).map(([k,v])=>`${esc(shN(k))} <b>${k==='dump'?v+'×':v}</b>`).join(' · ')}</div>
    ${sk&&top&&top[1]>=2&&ti>0&&cur!==ti?`<div class="anaadv">💡 ${ZL('Rywal punktuje zagraniem','The opponent scores with')}: ${esc(shN(top[0]))}. <button class="link small" onclick="setDFoc(${ti})">${ZL('Obrona: pilnuj tego','Defence: cover it')}</button></div>`:cur?`<div class="mut">${ZL('Obrona pilnuje','Defence covers')}: ${esc(DFOC_OPT[cur][0])}</div>`:''}</div>`;
  const i=h.lastIndexOf('</div>');h=h.slice(0,i)+add+h.slice(i);}catch(e){console.error(e);}return h;};}
// ================= W TRAKCIE AKCJI EKRAN POKAZUJE STAN SPRZED AKCJI =================
// wynik akcji jest liczony przed animacją; dopóki piłka jest w grze, tablica, statystyki i relacja pokazują stan sprzed zagrywki
function snapPre(m){return {score:m.score.slice(),serving:m.serving,setsWon:m.setsWon.slice(),sets:m.sets.map(x=>x.slice()),setNo:m.setNo,logN:m.log.length,run:m.run?Object.assign({},m.run):m.run,
  rot:m.sides.map(s=>s.rot.slice()),st:new Map(m.sides.flatMap(s=>s.pl).map(p=>[p,JSON.parse(JSON.stringify(p.st||{}))]))};}
function withPre(m,f){const P=m&&m.animating&&m._pre;if(!P)return f();const keep={over:m.over,score:m.score,serving:m.serving,setsWon:m.setsWon,sets:m.sets,setNo:m.setNo,log:m.log,run:m.run,rot:m.sides.map(s=>s.rot),st:new Map()};
  try{m.over=false;m.score=P.score;m.serving=P.serving;m.setsWon=P.setsWon;m.sets=P.sets;m.setNo=P.setNo;m.run=P.run;m.log=m.log.slice(0,P.logN);m.sides.forEach((s,i)=>s.rot=P.rot[i]);for(const [p,st] of P.st){keep.st.set(p,p.st);p.st=st;}return f();}
  finally{m.over=keep.over;m.score=keep.score;m.serving=keep.serving;m.setsWon=keep.setsWon;m.sets=keep.sets;m.setNo=keep.setNo;m.log=keep.log;m.run=keep.run;m.sides.forEach((s,i)=>s.rot=keep.rot[i]);for(const [p,st] of keep.st)p.st=st;}}
{const _fl2=fmLiveView;fmLiveView=function(){const a=arguments,t=this;return withPre(ui.match,()=>_fl2.apply(t,a));};}
{const _sb=v3dSb;v3dSb=function(m){const P=m&&m.animating&&m._pre;if(!P)return _sb(m);return withPre(m,()=>_sb(m));};}
