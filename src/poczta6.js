// ================= POCZTA: rutynowe raporty bez zaśmiecania skrzynki =================
// Raporty, które przychodzą regularnie (medyczny i treningowy co tydzień, rozwój co miesiąc, raport o rywalu, rozliczenie dnia meczowego,
// konferencje prasowe, social media, ostrzeżenia licencyjne, nowe oferty sponsorów), zostają w skrzynce tylko w najnowszym wydaniu.
// Starsze trafiają do archiwum (nic nie ginie). Nigdy nie archiwizujemy wiadomości z gwiazdką ani czekających na decyzję (act).
// SAVE.mailAuto: 0 = wyłączone (domyślnie włączone).
const P6=(p,e)=>typeof LANG!=='undefined'&&LANG==='en'?e:p;
const MAIL_SER=[['medw',/^Raport medyczny tygodnia/],['trw',/^Raport tygodniowy z trening/],['trm',/^Raport miesięczny z trening/],['dev',/^Raport rozwoju/],['soc',/^Social media: /],
  ['lic',/^(Uwaga na wymogi licencyjne|Licencja zagrożona)/],['ryw',/^Raport o rywalu/],['mday',/^Dzień meczowy/],['spon',/^Nowe oferty sponsorskie/]];
function mailSer(m){if(!m)return null;if(m.b&&m.b.type==='md')return 'konf';if(m.b&&m.b.type==='dev')return 'dev';const t=String(m.t||'');for(const [k,re] of MAIL_SER)if(re.test(t))return k;return null;}
function mailAutoOn(){return !SAVE||SAVE.mailAuto!==0;}
function mailAutoArch(m){const k=mailSer(m);if(!k)return 0;let n=0;for(const x of mailBox()){if(x===m||x.ar||x.st||x.act)continue;if(mailSer(x)===k){x.ar=1;x.r=1;x.aa=1;n++;}}return n;}
// porządek w istniejącej skrzynce: z każdej serii zostaje najnowsza wiadomość (skrzynka jest od najnowszych)
function mailAutoClean(){const seen=new Set();let n=0;for(const x of mailBox()){const k=mailSer(x);if(!k||x.ar)continue;if(!seen.has(k)){seen.add(k);continue;}if(x.st||x.act)continue;x.ar=1;x.r=1;x.aa=1;n++;}return n;}
function mailAutoSet(v){SAVE.mailAuto=v?1:0;if(v)mailAutoClean();save();render();}
{const _sm=sendMail;sendMail=function(o){const r=_sm.apply(this,arguments);try{if(r&&mailAutoOn())mailAutoArch(r);}catch(e){console.error(e);}return r;};}
{const _mv=mailView;mailView=function(){try{if(SAVE&&SAVE.team!=null&&mailAutoOn()&&SAVE.mailAutoV!==1){SAVE.mailAutoV=1;mailAutoClean();}}catch(e){console.error(e);}const h=_mv.apply(this,arguments);
  const n=mailBox().filter(m=>m.aa&&m.ar).length;
  const bar=`<div class="mlgset small"><label class="mopt" style="padding:0"><input type="checkbox" ${mailAutoOn()?'checked':''} onchange="mailAutoSet(this.checked)"> ${P6('Rutynowe raporty: w skrzynce tylko najnowszy, starsze w archiwum','Routine reports: only the latest in the inbox, older ones archived')}</label>${n?`<span class="mut">${P6(`(w archiwum: ${n})`,`(archived: ${n})`)}</span>`:''}<span class="mut">${P6('Dotyczy raportów sztabu, raportów o rywalu, konferencji, social mediów i rozliczeń meczowych. Wiadomości z gwiazdką i czekające na decyzję zostają.','Applies to staff reports, opponent reports, press conferences, social media and matchday accounts. Starred messages and ones awaiting a decision stay.')}</span></div>`;
  return h+bar;};}
