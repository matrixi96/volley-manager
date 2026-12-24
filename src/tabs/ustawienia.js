// ================= USTAWIENIA (dawniej „Zapis gry”): Ogólne · Grafika · Dźwięk · Zapis gry =================
NAV_L.zapis='Ustawienia';
IC.zapis='<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>';
// ---- preferencje graficzne i gry (zapamiętywane w urządzeniu) ----
const SET_SPEEDS=[[1600,'0,5x'],[800,'1x'],[250,'2x'],[50,'4x']];
function setPref(k,v){uiPrefSet(k,String(v));setApply();render();}
function setApply(){try{const z=Math.min(+uiPref('zoom','100')||100,Math.max(100,Math.floor(innerWidth/9.8)));/* powiększenie nie może wypchnąć górnego paska poza okno */document.documentElement.style.fontSize=z===100?'':(z/100*16)+'px';document.body.style.zoom=z===100?'':String(z/100);
  document.body.classList.toggle('calm',uiPref('calm','0')==='1');}catch(e){}}
// domyślne ustawienia widoku meczu przy starcie gry
(function(){try{const sp=+uiPref('speed','0');if(sp)ui.speed=sp;const mv=uiPref('mview',null);if(mv)ui.mview=mv;if(uiPref('anim','1')==='0')ui.anim=false;}catch(e){}setTimeout(setApply,0);addEventListener('resize',setApply);})();
function setMview(v){setPref('mview',v);ui.mview=uiPref('mview');}
function setHala3d(v){try{localStorage.setItem('vm_v3d2',v);}catch(e){}ui.v3d=v==='1';render();}
function setAnimPref(v){setPref('anim',v);ui.anim=uiPref('anim')!=='0';}
function setSpeedPref(v){setPref('speed',v);ui.speed=+uiPref('speed');}
function setSeg(k,opts,cur){return `<div class="seg">${opts.map(([v,l])=>`<button class="${String(cur)===String(v)?'on':''}" onclick="${k.split('#').join("'"+v+"'")}">${l}</button>`).join('')}</div>`;}
function setRow(label,ctrl,hint){return `<div class="setrow"><div><b>${label}</b>${hint?`<small class="mut">${hint}</small>`:''}</div><div>${ctrl}</div></div>`;}
function setGeneral(){return `<div class="card"><h2>${_t('Ogólne')}</h2>
  ${setRow(_t('Język / Language'),langBtns(),LANG==='en'?'The game reloads after changing the language.':'Po zmianie języka gra wczyta się ponownie.')}
  ${setRow(_t('Menu główne'),`<button class="ghost" onclick="ui.start=true;render()">${_t('⏏ Wyjdź do menu głównego')}</button>`,_t('Gra zapisuje się automatycznie.'))}
  ${qtCan()?setRow(_t('Wyjście z gry'),`<button class="ghost" onclick="ui.quitQ=1;render()">${_t('✕ Wyjdź z gry')}</button>`,_t('Zamyka program. Przed wyjściem możesz zapisać grę.')):''}</div>${typeof guideCard==='function'?guideCard():''}${qtModal()}`;}
// ---- wyjście z gry (wersja PC): pytanie „czy na pewno” + zapis przed wyjściem ----
function qtCan(){return location.protocol==='app:'||!!window.QT_TEST;}
function qtModal(){if(!ui.quitQ)return '';const sl=typeof stashSlot==='function'?stashSlot():0;
  if(ui.quitQ==='busy')return `<div class="modal"><div class="mcard" style="max-width:420px"><h2>${_t('Zapisywanie…')}</h2><p class="mut">${_t('Gra zamknie się, gdy zapis się skończy.')}</p></div></div>`;
  return `<div class="modal" onclick="if(event.target===this){ui.quitQ=0;render()}"><div class="mcard" style="max-width:460px"><h2>${_t('Czy na pewno chcesz wyjść z gry?')}</h2>
   <p>${_t('Gra zapisuje się sama na bieżąco. „Zapisz i wyjdź” zapisze jeszcze raz obecny stan i poczeka, aż zapis się skończy.')}</p>
   ${sl?`<p class="small mut">${_t('Kariera trafi też do slotu {0} — znajdziesz ją w „Wczytaj grę”.',sl)}</p>`:''}
   <div class="row wrap" style="gap:8px;margin-top:12px"><button class="btn" onclick="qtQuit(true)">${_t('💾 Zapisz i wyjdź')}</button><button class="ghost" onclick="qtQuit(false)">${_t('Wyjdź')}</button><span class="sp"></span><button class="ghost" onclick="ui.quitQ=0;render()">${_t('Anuluj')}</button></div></div></div>`;}
function qtQuit(sv){if(sv){try{save();if(typeof stashCurrent==='function')stashCurrent();}catch(e){console.error(e);}ui.quitQ='busy';render();}
  const t0=Date.now();const go=()=>{const pend=typeof ST!=='undefined'&&(ST.busy||Object.keys(ST.pend||{}).length);if(sv&&pend&&Date.now()-t0<4000){setTimeout(go,100);return;}if(window.QT_TEST){window.QT_DONE=1;return;}window.close();};setTimeout(go,sv?150:0);}
document.addEventListener('keydown',e=>{if(ui&&ui.quitQ&&ui.quitQ!=='busy'&&e.key==='Escape'){ui.quitQ=0;render();}});
function setGraphics(){const th=themeCur();const G=navGroups();const z=uiPref('zoom','100');const mv=uiPref('mview','hala');const v3=(()=>{try{return localStorage.getItem('vm_v3d2')!=='0';}catch(e){return true;}})();
  return `<div class="card"><h2>${_t('Grafika')}</h2>
  ${setRow(_t('Motyw'),setSeg("themeSet(#)",[['n',_t('Granat (kolor klubu)')],['fm',_t('Grafit')],['classic',_t('Klasyczny (złoty)')]],th==='n'||th==='fm'?th:'classic'))}
  ${setRow(_t('Rozmiar interfejsu'),setSeg("setPref('zoom',#)",[['90','90%'],['100','100%'],['110','110%'],['125','125%']],z),_t('Większy przydaje się na dużych ekranach, mniejszy na laptopach.'))}
  ${setRow(_t('Ograniczenie animacji'),setSeg("setPref('calm',#)",[['0',_t('Wył.')],['1',_t('Wł.')]],uiPref('calm','0')),_t('Wyłącza migające i pulsujące elementy interfejsu.'))}
  <h3>${_t('Mecz')}</h3>
  ${setRow(_t('Domyślny widok meczu'),setSeg("setMview(#)",[['hala',_t('Hala')],['klasyczny',_t('Klasyczny')]],mv))}
  ${setRow(_t('Hala'),setSeg("setHala3d(#)",[['1','3D'],['0','2D']],v3?'1':'0'),_t('3D wymaga mocniejszego komputera. Na słabszym telefonie wybierz 2D.'))}
  ${typeof v3dSetRows==='function'?v3dSetRows():''}
  ${setRow(_t('Animacja akcji'),setSeg("setAnimPref(#)",[['1',_t('Wł.')],['0',_t('Wył.')]],uiPref('anim','1')))}
  ${setRow(_t('Domyślna szybkość meczu'),setSeg("setSpeedPref(#)",SET_SPEEDS.map(([v,l])=>[String(v),l]),uiPref('speed',String(ui.speed||1600))))}
  <details style="margin-top:12px"><summary>${_t('Kolejność menu bocznego')}</summary><p class="small mut">${_t('Na komputerze możesz po prostu przeciągać pozycje w menu po lewej. Tutaj — strzałkami (działa też na telefonie).')}</p>
   ${G.map(([g,ks])=>`<div class="small mut" style="margin-top:6px">${_t(g)}</div>${ks.map(k=>`<div class="res row small" style="gap:6px"><span>${NAV_L[k]}</span><span class="sp"></span><button class="ghost sm" onclick="navStep('${k}',-1)">▲</button><button class="ghost sm" onclick="navStep('${k}',1)">▼</button></div>`).join('')}`).join('')}
   <button class="ghost sm" style="margin-top:8px" onclick="navReset()">${_t('Przywróć domyślną kolejność')}</button></details></div>`;}
function setSound(){const c=sndCfg();const tg=(k,v)=>`sndInit();sndSet('${k}',${v})`;
  return `<div class="card"><h2>${_t('Dźwięk')}</h2>
  ${setRow(_t('Dźwięk'),`<div class="seg"><button class="${c.on?'on':''}" onclick="${tg('on',1)}">${_t('Wł.')}</button><button class="${!c.on?'on':''}" onclick="${tg('on',0)}">${_t('Wył.')}</button></div>`)}
  ${setRow(_t('Głośność'),`<input type="range" min="0" max="100" value="${Math.round(c.vol*100)}" oninput="this.nextElementSibling.textContent=this.value+'%'" onchange="sndSet('vol',this.value/100)"> <b>${Math.round(c.vol*100)}%</b>`)}
  ${setRow(_t('Dźwięki meczu'),`<div class="seg"><button class="${c.match?'on':''}" onclick="${tg('match',1)}">${_t('Wł.')}</button><button class="${!c.match?'on':''}" onclick="${tg('match',0)}">${_t('Wył.')}</button></div>`,_t('Piłka, gwizdek sędziego, kibice.'))}
  ${setRow(_t('Kibice'),`<div class="seg"><button class="${c.crowd!==0?'on':''}" onclick="${tg('crowd',1)}">${_t('Wł.')}</button><button class="${c.crowd===0?'on':''}" onclick="${tg('crowd',0)}">${_t('Wył.')}</button></div>`,_t('Szum trybun i reakcje po punktach.'))}
  ${setRow(_t('Powiadomienia'),`<div class="seg"><button class="${c.ui?'on':''}" onclick="${tg('ui',1)}">${_t('Wł.')}</button><button class="${!c.ui?'on':''}" onclick="${tg('ui',0)}">${_t('Wył.')}</button></div>`,_t('Dźwięk nowej wiadomości.'))}
  <button class="ghost sm" style="margin-top:8px" onclick="sndInit();setTimeout(()=>{sndHit('serve');setTimeout(()=>sndHit('bump'),500);setTimeout(()=>sndHit('set'),900);setTimeout(()=>sndHit('spike'),1300);setTimeout(()=>sndHit('floor'),1650);setTimeout(()=>sndWhistle(0.3),1900);setTimeout(()=>sndCheer(1,25),2100);},50)">${_t('▶ Posłuchaj')}</button>
  <p class="small mut">${_t('Dźwięki są generowane w grze. Szybka symulacja meczu jest cicha.')}</p></div>`;}
const SET_TABS=[['ogol','Ogólne'],['graf','Grafika'],['dzw','Dźwięk'],['zap','Zapis gry']];
saveView=function(){const t=ui.setTab||'ogol';
  const body=t==='graf'?setGraphics():t==='dzw'?setSound():t==='zap'?saveBaseView():setGeneral();
  return `<div class="subtabs">${SET_TABS.map(([k,l])=>`<button class="${k===t?'on':''}" onclick="ui.setTab='${k}';ui.confirm=null;render()">${_t(l)}</button>`).join('')}</div>${body}`;};

// ================= ZGŁOŚ BŁĄD: przycisk na dole menu, formularz z danymi technicznymi =================
const BUG_REPO='https://github.com/matrixi96/volley-manager/issues/new';
// ostatnie błędy z gry (bez danych osobowych) — dołączane do zgłoszenia
const ERRLOG=[];
function errPush(t){try{t=String(t||'').slice(0,300);if(!t||ERRLOG.length&&ERRLOG[ERRLOG.length-1].t===t)return;ERRLOG.push({d:new Date().toISOString().slice(11,19),t});if(ERRLOG.length>15)ERRLOG.shift();}catch(e){}}
window.addEventListener('error',e=>errPush((e.message||'błąd')+(e.filename?` @${String(e.filename).split('/').pop()}:${e.lineno}`:'')));
window.addEventListener('unhandledrejection',e=>errPush('Promise: '+(e.reason&&e.reason.message||e.reason)));
{const _ce=console.error.bind(console);console.error=function(){try{errPush([...arguments].map(x=>x&&x.message?x.message+(x.stack?' | '+String(x.stack).split('\n')[1]:''):String(x)).join(' '));}catch(e){}return _ce.apply(console,arguments);};}
const BUG_KINDS=[['bug','🐞 Błąd'],['ui','🖥️ Wygląd / czytelność'],['bal','⚖️ Balans gry'],['idea','💡 Pomysł'],['inne','Inne']];
function bugTech(){const L=[];try{L.push('Wersja: '+(typeof APPV!=='undefined'?APPV:'?')+' ('+((document.querySelector('meta[name=vmv]')||{}).content||'')+')');}catch(e){}
  try{L.push('Ekran: '+(NAV_L[ui.tab]||ui.tab)+(ui.match&&!ui.match.over?' (trwa mecz)':''));}catch(e){}
  try{if(SAVE&&SAVE.team!=null){L.push(`Klub: ${TEAMS[SAVE.team].name} (${LG_SHORT[myLg()]}), sezon ${S().n}, faza ${S().phase}, data ${today()}`);}}catch(e){}
  try{L.push('Język: '+(typeof LANG!=='undefined'?LANG:'pl')+' · motyw: '+themeCur()+' · hala: '+(ui.v3d?'3D':'2D'));}catch(e){}
  try{L.push('Urządzenie: '+navigator.userAgent.replace(/\s+/g,' ').slice(0,160)+' · ekran '+screen.width+'×'+screen.height);}catch(e){}
  if(ERRLOG.length)L.push('Ostatnie błędy:\n'+ERRLOG.map(x=>`  ${x.d} ${x.t}`).join('\n'));else L.push('Ostatnie błędy: brak');
  return L.join('\n');}
function bugOpen(){ui.bug={k:'bug',t:'',d:'',tech:1,sav:1};ui.navOpen=false;render();}
// zgłoszenie do pliku (aplikacja na komputer): Dokumenty/Golden Set/Zgłoszenia — nie wymaga żadnego konta
const UB=(p,e)=>typeof LANG!=='undefined'&&LANG==='en'?e:p;
function bugDesk(){return !!(typeof DESK!=='undefined'&&DESK&&DESK.reportWrite);}
function bugFileName(){const d=new Date();const z=n=>String(n).padStart(2,'0');return `zgloszenie-${d.getFullYear()}${z(d.getMonth()+1)}${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}${z(d.getSeconds())}`;}
function bugPlain(){const b=ui.bug;const kind=(BUG_KINDS.find(x=>x[0]===b.k)||['',''])[1].replace(/^\S+\s/,'');
  return `Golden Set — ${UB('zgłoszenie','report')} (${new Date().toLocaleString()})\n${UB('Rodzaj','Type')}: ${_t(kind)}\n${UB('Tytuł','Title')}: ${b.t||'—'}\n\n${UB('Co się stało / co proponujesz','What happened / suggestion')}:\n${b.d||'—'}\n\n${UB('Jak to powtórzyć','How to reproduce')}:\n${b.steps||'—'}\n${b.tech?`\n--- ${UB('Dane techniczne','Technical data')} ---\n${bugTech()}\n`:''}`;}
async function bugFile(){bugRead();const b=ui.bug;if(!b.t&&!b.d){b.err=UB('Napisz krótki tytuł albo opis.','Write a short title or description.');render();return;}
  const name=bugFileName();let sv=null;if(b.sav){try{if(SAVE&&SAVE.team!=null)save();sv=ST.c[KEY]||null;}catch(e){sv=null;}}
  b.err=null;try{const txt=bugPlain();await DESK.reportWrite(name,txt,sv);bugKeep('plik');b.file=name;b.txt=txt;b.withSave=!!sv;
    b.done=UB(`Zapisano zgłoszenie: Dokumenty › Golden Set › Zgłoszenia › ${name}.txt${sv?' (oraz kopię zapisu gry)':''}.`,`Report saved: Documents › Golden Set › Zgłoszenia › ${name}.txt${sv?' (plus a copy of your save)':''}.`);
    try{DESK.reportShow(name);}catch(e){}}catch(e){b.err=UB('Nie udało się zapisać pliku: ','Could not save the file: ')+(e&&e.message||e);}render();}
function bugCopyTxt(){const b=ui.bug;if(!b||!b.txt)return;const ok=()=>{b.copied=1;render();};try{navigator.clipboard.writeText(b.txt).then(ok,()=>{b.show=b.txt;render();});}catch(e){b.show=b.txt;render();}}
function bugText(){const b=ui.bug;const kind=(BUG_KINDS.find(x=>x[0]===b.k)||['',''])[1];
  return `**Rodzaj:** ${kind}\n\n**Co się stało / co proponujesz:**\n${b.d||'(brak opisu)'}\n\n**Jak to powtórzyć:**\n${b.steps||'—'}\n${b.tech?`\n---\n**Dane techniczne**\n\`\`\`\n${bugTech()}\n\`\`\``:''}`;}
function bugRead(){const g=id=>{const e=document.getElementById(id);return e?e.value:'';};const b=ui.bug;b.t=g('bugt').trim();b.d=g('bugd').trim();b.steps=g('bugs').trim();}
function bugSend(){bugRead();const b=ui.bug;if(!b.t&&!b.d){b.err='Napisz krótki tytuł albo opis.';render();return;}
  const kind=(BUG_KINDS.find(x=>x[0]===b.k)||['',''])[1].replace(/^\S+\s/,'');const title=`[${kind}] ${b.t||b.d.slice(0,60)}`;
  let body=bugText();if(body.length>6000)body=body.slice(0,6000)+'\n…';
  const url=`${BUG_REPO}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}&labels=${encodeURIComponent(b.k==='idea'?'enhancement':'bug')}`;
  bugKeep('github');try{window.open(url,'_blank');}catch(e){location.href=url;}b.done='Otworzyłem stronę zgłoszenia na GitHubie — sprawdź treść i kliknij „Submit new issue”. Potrzebne jest darmowe konto GitHub.';render();}
function bugCopy(){bugRead();const b=ui.bug;const txt=`${b.t}\n\n${bugText()}`;bugKeep('kopia');
  const ok=()=>{b.done=UB('Skopiowano zgłoszenie do schowka — wklej je na forum gry na Steamie albo w wiadomości do autora gry (e-mail, Discord).','Report copied to the clipboard — paste it on the game’s Steam forum or in a message to the author (e-mail, Discord).');render();};
  try{navigator.clipboard.writeText(txt).then(ok,()=>{b.show=txt;render();});}catch(e){b.show=txt;render();}}
function bugKeep(how){try{const L=JSON.parse(uiPref('bugs','[]'));L.unshift({d:new Date().toISOString().slice(0,16),t:ui.bug.t||ui.bug.d.slice(0,60),how});uiPrefSet('bugs',JSON.stringify(L.slice(0,20)));}catch(e){}}
function bugModal(){const b=ui.bug;if(!b)return '';
  return `<div class="modal" onclick="if(event.target===this){ui.bug=null;render()}"><div class="mcard bugcard">
   <div class="row"><h2 style="margin:0">🐞 ${_t('Zgłoś błąd')}</h2><span class="sp"></span><button class="ghost" onclick="ui.bug=null;render()">✕</button></div>
   ${b.done?`<p class="good">${esc(b.done)}</p>${b.file?`<p class="small">${UB('Jak wysłać: wklej tekst zgłoszenia na forum gry na Steamie (przycisk niżej kopiuje tekst) albo wyślij plik'+(b.withSave?'i':'')+' autorowi gry. Kopia zapisu pozwala odtworzyć błąd dokładnie u autora.','How to send it: paste the report text on the game’s Steam forum (the button below copies the text) or send the file'+(b.withSave?'s':'')+' to the author. The save copy lets the author reproduce the bug exactly.')}</p>${b.copied?`<p class="small good">✓ ${UB('Skopiowano do schowka.','Copied to the clipboard.')}</p>`:''}${b.show?`<textarea class="code" readonly onclick="this.select()">${esc(b.show)}</textarea>`:''}`:''}<div class="row wrap" style="gap:8px">${b.file?`<button class="ghost" onclick="DESK.reportShow('${b.file}')">📂 ${UB('Pokaż w folderze','Show in folder')}</button><button class="ghost" onclick="bugCopyTxt()">📋 ${UB('Kopiuj tekst','Copy text')}</button>`:''}<button class="btn" onclick="ui.bug=null;render()">${_t('Zamknij')}</button></div>`:`
   <p class="small mut">${_t('Dziękujemy! Każde zgłoszenie pomaga poprawić grę. Opisz, co się stało i co robiłeś chwilę wcześniej.')}</p>
   <div class="seg" style="flex-wrap:wrap;margin:8px 0">${BUG_KINDS.map(([k,l])=>`<button class="${b.k===k?'on':''}" onclick="bugRead();ui.bug.k='${k}';render()">${l}</button>`).join('')}</div>
   <label class="bugl">${_t('Tytuł')}<input id="bugt" maxlength="90" value="${esc(b.t||'')}" placeholder="${_t('np. Mecz zatrzymał się po 2. secie')}"></label>
   <label class="bugl">${_t('Co się stało?')}<textarea id="bugd" rows="4" placeholder="${_t('Opisz problem albo pomysł')}">${esc(b.d||'')}</textarea></label>
   <label class="bugl">${_t('Jak to powtórzyć? (opcjonalnie)')}<textarea id="bugs" rows="2" placeholder="${_t('np. Poczta → raport skauta → kliknąłem „Profil”')}">${esc(b.steps||'')}</textarea></label>
   <label class="row small" style="gap:6px;margin:6px 0"><input type="checkbox" ${b.tech?'checked':''} onchange="bugRead();ui.bug.tech=this.checked?1:0;render()"> ${_t('Dołącz dane techniczne (wersja, ekran, urządzenie, ostatnie błędy)')}</label>
   ${b.tech?`<details class="small"><summary>${_t('Pokaż dane techniczne')}</summary><pre class="bugpre">${esc(bugTech())}</pre></details>`:''}
   ${b.err?`<p class="small bad">${esc(b.err)}</p>`:''}
   ${b.show?`<textarea class="code" readonly onclick="this.select()">${esc(b.show)}</textarea>`:''}
   ${bugDesk()?`<label class="row small" style="gap:6px;margin:6px 0"><input type="checkbox" ${b.sav?'checked':''} onchange="bugRead();ui.bug.sav=this.checked?1:0;render()"> ${UB('Dołącz kopię zapisu gry (pozwala dokładnie odtworzyć błąd)','Attach a copy of your save (lets the author reproduce the bug exactly)')}</label>`:''}
   <div class="row wrap" style="gap:8px;margin-top:10px">${bugDesk()?`<button class="btn" onclick="bugFile()">💾 ${UB('Zapisz zgłoszenie do pliku','Save the report to a file')}</button><button class="ghost" onclick="bugCopy()">📋 ${_t('Kopiuj zgłoszenie')}</button><button class="ghost" onclick="bugSend()" title="${UB('Wymaga darmowego konta GitHub','Requires a free GitHub account')}">GitHub</button>`:`<button class="btn" onclick="bugSend()">${_t('Wyślij przez GitHub')}</button><button class="ghost" onclick="bugCopy()">${_t('Kopiuj zgłoszenie')}</button>`}</div>
   <p class="small mut" style="margin-top:6px">${bugDesk()&&b.sav?UB('Kopia zapisu zawiera tylko dane z gry (klub, zawodnicy, wyniki) i wpisane przez Ciebie imię trenera.','The save copy contains only game data (club, players, results) and the coach name you typed in.'):_t('Do zgłoszenia nie trafia Twój zapis gry ani żadne dane osobowe.')}</p>`}</div></div>`;}
// przycisk na dole menu bocznego + okno nad wszystkimi ekranami
{const _nav=sideNav;sideNav=function(){const h=_nav.apply(this,arguments);return h.replace('<div class="nfoot">',`<div class="nfoot"><button class="nav small bugbtn" onclick="bugOpen()" title="${_t('Zgłoś błąd')}"><span class="ic">🐞</span><span class="tx">${_t('Zgłoś błąd')}</span></button>`);};}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{let el=document.getElementById('bugwrap');if(ui.bug){if(!el){el=document.createElement('div');el.id='bugwrap';document.body.appendChild(el);}
  const f=document.activeElement&&document.activeElement.id;const keep=f&&/^bug[tds]$/.test(f)?[f,document.activeElement.selectionStart]:null;el.innerHTML=bugModal();if(keep){const x=document.getElementById(keep[0]);if(x){x.focus();try{x.setSelectionRange(keep[1],keep[1]);}catch(e){}}}}else if(el)el.remove();}catch(e){}return r;};}
