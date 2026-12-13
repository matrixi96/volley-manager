// v270: negocjacje pensji przy zatrudnianiu sztabu + samodzielne wyszukiwanie personelu (rynek specjalistów)
const stL=(p,e)=>LANG==='en'?e:p;
function stHash(s){let h=7;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))%100003;return h/100003;}
function stRoleN(r){return r==='sk'?stL('Skaut','Scout'):(ROLE_N[r]||r);}
// minimalna pensja, na którą kandydat się zgodzi (ukryta): zwykle 78–93% żądania; dobrzy specjaliści idący do słabego klubu są mniej elastyczni
function stMin(c){if(c.min==null){const rep=SAVE.ai[SAVE.team].rep;let f=0.78+0.15*stHash(c.id);if(c.skill>=14&&rep<50)f+=0.05;if(c.nat&&c.nat!==tmCountry(SAVE.team))f+=0.03;c.min=round5k(Math.min(1,f)*(c.dem||c.wage));}return c.min;}
function stDem(c){if(c.dem==null)c.dem=c.wage;return c.dem;}
// rynek specjalistów: odświeżany co miesiąc, więcej kandydatów niż w propozycjach, także z zagranicy
function stMkt(){const m=(SAVE._now||today()).slice(0,7);if(SAVE.stMkt&&SAVE.stMkt.d===m)return SAVE.stMkt.l;
  const old=(SAVE.stMkt&&SAVE.stMkt.l)||[];const home=tmCountry(SAVE.team);const hq=(myInfra().sied-1)*0.7;const rep=SAVE.ai[SAVE.team].rep;const l=[];
  for(const [r] of STAFF_ROLES)for(let i=0;i<7;i++){const nat=R()<0.6?home:natPick(R,home);const nm=natName(nat);
    const sk=Math.round(clamp(3+R()*15+hq+(R()<0.15?3:0),1,20));const c={id:'st'+(W().nextId++),first:nm[0],last:nm[1],role:r,skill:sk,age:28+Math.floor(R()*34),wage:0,nat,mkt:1};
    c.wage=round5k(staffWage(sk)*(nat!==home?1.1:1));
    // świetni specjaliści rzadko rozmawiają z klubami o niskiej renomie
    if(sk>=17&&rep<45&&R()<0.6)c.no=1;l.push(c);}
  SAVE.stMkt={d:m,l};return l;}
function stFind(id){return (SAVE.staffPool||[]).find(x=>x.id===id)||(SAVE.stMkt&&SAVE.stMkt.l||[]).find(x=>x.id===id);}
function stNegOpen(id,mode){const c=stFind(id);if(!c)return;
  if(c.no)return tradeMsg(false,stL(`${c.first} ${c.last} nie jest zainteresowany pracą w klubie o obecnej renomie.`,`${c.first} ${c.last} is not interested in working for a club of this reputation.`));
  if(c.out)return tradeMsg(false,stL(`${c.first} ${c.last} zerwał rozmowy z klubem. Spróbuj z kimś innym.`,`${c.first} ${c.last} has broken off talks with the club. Try someone else.`));
  stDem(c);stMin(c);ui.stNeg={id,mode:mode||'main',off:round5k(c.dem*0.85),tries:c.tries||0,msg:null};render();}
function stNegSet(v){if(!ui.stNeg)return;ui.stNeg.off=round5k(+v);const el=document.getElementById('stnegv');if(el)el.textContent=fmt(ui.stNeg.off);}
function stNegClose(){ui.stNeg=null;render();}
function stHire(c,wage,mode){const w0=c.wage;c.wage=wage;const inPool=(SAVE.staffPool||[]).includes(c);if(!inPool)SAVE.staffPool.push(c);
  if(mode==='extra')hireScoutExtra(c.id);else hireStaff(c.id);
  const ok=!SAVE.staffPool.includes(c);
  if(ok){if(SAVE.stMkt)SAVE.stMkt.l=SAVE.stMkt.l.filter(x=>x!==c);delete c.min;delete c.dem;delete c.tries;delete c.mkt;}
  else{c.wage=w0;if(!inPool)SAVE.staffPool=SAVE.staffPool.filter(x=>x!==c);}
  return ok;}
function stNegOffer(acceptDem){const n=ui.stNeg;if(!n)return;const c=stFind(n.id);if(!c){ui.stNeg=null;render();return;}
  const dem=stDem(c),min=stMin(c);const off=acceptDem?dem:n.off;
  if(off>=min||off>=dem){ui.stNeg=null;const w=Math.min(off,Math.max(dem,off));if(stHire(c,w,n.mode)&&off<dem)news(stL(`🤝 Negocjacje: ${c.first} ${c.last} zgodził się na ${fmt(w)}/rok (żądał ${fmt(dem)}).`,`🤝 Negotiation: ${c.first} ${c.last} agreed to ${fmt(w)}/yr (asked ${fmt(dem)}).`));return;}
  n.tries=c.tries=(c.tries||0)+1;
  if(off<min*0.8||n.tries>=3){c.out=1;ui.stNeg=null;tradeMsg(false,off<min*0.8?stL(`${c.first} ${c.last} uznał ofertę za obraźliwą i zerwał rozmowy.`,`${c.first} ${c.last} found the offer insulting and broke off talks.`):stL(`${c.first} ${c.last}: nie dogadaliśmy się. Kandydat zerwał rozmowy.`,`${c.first} ${c.last}: no agreement. The candidate broke off talks.`));return;}
  const cnt=round5k(Math.max(min,dem-(dem-off)*(0.3+0.2*stHash(c.id+n.tries))));c.dem=cnt;
  n.msg=stL(`Za mało. Kandydat schodzi z żądaniem do ${fmt(cnt)}/rok. Zostało prób: ${3-n.tries}.`,`Too low. The candidate lowers the demand to ${fmt(cnt)}/yr. Attempts left: ${3-n.tries}.`);n.off=Math.min(n.off,cnt);render();}
function stNegModal(){const n=ui.stNeg;if(!n)return '';const c=stFind(n.id);if(!c){ui.stNeg=null;return '';}const cur=n.mode==='main'?SAVE.staff[c.role]:null;
  const dem=stDem(c),lo=round5k(dem*0.6),hi=round5k(dem*1.3);const bl=typeof budLeft==='function'?budLeft().wg:0;
  return `<div class="modal" onclick="if(event.target===this)stNegClose()"><div class="mcard stneg">
   <div class="row">${sFace(c,64)}<div style="margin-left:10px"><h2 style="margin:0">${esc(c.first)} ${esc(c.last)}</h2><div class="small mut">${stRoleN(c.role)}${n.mode==='extra'?stL(' (dodatkowy)',' (extra)'):''} · ${c.nat?natFl(c.nat)+' ':''}${c.age} ${stL('l.','y.')} · ${stL('jakość','quality')} <span class="sk ${aCls(c.skill)}">${c.skill}/20</span></div></div><span class="sp"></span><button class="ghost" onclick="stNegClose()">✕</button></div>
   <div class="kstrip" style="margin-top:12px"><div><span>${stL('Żądanie','Asking')}</span><b class="acc">${fmt(dem)}</b><small>${stL('rocznie','per year')}</small></div><div><span>${stL('Twoja oferta','Your offer')}</span><b id="stnegv">${fmt(n.off)}</b><small>${stL('rocznie','per year')}</small></div><div><span>${stL('Budżet płacowy','Wage budget')}</span><b class="${bl-(n.off-(cur?cur.wage:0))<0?'bad':''}">${fmt(bl)}</b><small>${stL('wolne przed zatrudnieniem','free before hiring')}</small></div></div>
   <input type="range" min="${lo}" max="${hi}" step="5000" value="${n.off}" oninput="stNegSet(this.value)" style="width:100%;margin:12px 0">
   ${n.msg?`<div class="card tmsg no">${esc(n.msg)}</div>`:''}
   <p class="small mut">${stL('Kandydat ma swoje minimum. Za niska oferta obniża jego żądanie, ale po 3 nieudanych próbach (albo przy ofercie obraźliwie niskiej) zrywa rozmowy.','The candidate has a minimum. A low offer lowers the demand, but after 3 failed attempts (or an insultingly low offer) talks are broken off.')}${cur?' '+stL(`Obecny ${stRoleN(c.role).toLowerCase()} ${cur.first} ${cur.last} dostanie odprawę ${fmt(round5k(cur.wage/4))}.`,`The current ${stRoleN(c.role).toLowerCase()} ${cur.first} ${cur.last} gets severance of ${fmt(round5k(cur.wage/4))}.`):''}</p>
   <div class="row wrap" style="gap:8px"><button onclick="stNegOffer()">${stL('Złóż ofertę','Make offer')}</button><button class="ghost" onclick="stNegOffer(1)">${stL('Przyjmij żądanie','Accept demand')} (${fmt(dem)})</button><span class="sp"></span><button class="link" onclick="stNegClose()">${stL('Anuluj','Cancel')}</button></div></div></div>`;}
// wyszukiwarka personelu
function stSF(){return ui.stSF=ui.stSF||{r:'',sk:0,w:0,nat:'',sort:'sk'};}
function stSet(k,v){stSF()[k]=v;render();}
function stSearchHtml(){const f=stSF();const home=tmCountry(SAVE.team);let l=stMkt().slice();
  if(f.r)l=l.filter(c=>c.role===f.r);if(f.sk)l=l.filter(c=>c.skill>=f.sk);if(f.w)l=l.filter(c=>stDem(c)<=f.w);
  if(f.nat==='home')l=l.filter(c=>c.nat===home);else if(f.nat==='for')l=l.filter(c=>c.nat!==home);
  l.sort(f.sort==='w'?(a,b)=>stDem(a)-stDem(b):f.sort==='age'?(a,b)=>a.age-b.age:(a,b)=>b.skill-a.skill||stDem(a)-stDem(b));
  const opt=(v,t,cur)=>`<option value="${v}" ${String(cur)===String(v)?'selected':''}>${t}</option>`;
  const wages=[0,50000,80000,120000,180000,250000];
  return `<div class="card"><div class="row wrap"><h2 style="margin:0">🔎 ${stL('Szukaj personelu','Staff search')}</h2><span class="sp"></span><button class="link" onclick="ui.stSrch=0;render()">${stL('Zamknij','Close')}</button></div>
   <p class="small mut">${stL('Rynek specjalistów odświeża się co miesiąc. Tu sam wybierasz, z kim rozmawiać — także o pensji. Zagraniczni specjaliści chcą trochę więcej.','The specialist market refreshes every month. Here you choose who to talk to — including about wages. Foreign specialists ask a bit more.')}</p>
   <div class="row wrap stflt">
    <label>${stL('Stanowisko','Role')} <select onchange="stSet('r',this.value)">${opt('',stL('wszystkie','all'),f.r)}${STAFF_ROLES.map(([r])=>opt(r,stRoleN(r),f.r)).join('')}</select></label>
    <label>${stL('Jakość min.','Min quality')} <select onchange="stSet('sk',+this.value)">${[0,8,10,12,14,16].map(v=>opt(v,v?v+'+':stL('dowolna','any'),f.sk)).join('')}</select></label>
    <label>${stL('Pensja maks.','Max wage')} <select onchange="stSet('w',+this.value)">${wages.map(v=>opt(v,v?fmt(v):stL('dowolna','any'),f.w)).join('')}</select></label>
    <label>${stL('Kraj','Country')} <select onchange="stSet('nat',this.value)">${opt('',stL('wszystkie','all'),f.nat)}${opt('home',natFl(home)+' '+stL('krajowi','domestic'),f.nat)}${opt('for',stL('zagraniczni','foreign'),f.nat)}</select></label>
    <label>${stL('Sortuj','Sort')} <select onchange="stSet('sort',this.value)">${opt('sk',stL('jakość','quality'),f.sort)}${opt('w',stL('pensja','wage'),f.sort)}${opt('age',stL('wiek','age'),f.sort)}</select></label></div>
   <div class="tw"><table class="tbl small"><tr><th>${stL('Jakość','Qual.')}</th><th></th><th>${stL('Specjalista','Specialist')}</th><th>${stL('Stanowisko','Role')}</th><th>${stL('Wiek','Age')}</th><th>${stL('Żądanie','Asking')}</th><th></th></tr>
   ${l.map(c=>{const cur=SAVE.staff[c.role];return `<tr class="${c.no||c.out?'mut':''}"><td><span class="sk ${aCls(c.skill)}">${c.skill}</span></td><td>${sFace(c,28)}</td><td>${natFl(c.nat)} ${esc(c.first)} ${esc(c.last)}</td><td>${stRoleN(c.role)}${cur?` <small class="mut">(${stL('obecny','current')} ${cur.skill})</small>`:` <small class="bad">${stL('wakat','vacant')}</small>`}</td><td>${c.age}</td><td>${fmt(stDem(c))}</td>
    <td>${c.no?`<small class="mut">${stL('niezainteresowany','not interested')}</small>`:c.out?`<small class="mut">${stL('zerwał rozmowy','broke off talks')}</small>`:`<button class="ghost" onclick="stNegOpen('${c.id}','main')">${cur?stL('Negocjuj (zastąp)','Negotiate (replace)'):stL('Negocjuj','Negotiate')}</button>${c.role==='sk'&&cur?` <button class="ghost" onclick="stNegOpen('${c.id}','extra')">+ ${stL('skaut','scout')}</button>`:''}`}</td></tr>`;}).join('')||`<tr><td colspan="7" class="mut">${stL('Nikt nie spełnia kryteriów. Poluzuj filtry.','Nobody matches. Loosen the filters.')}</td></tr>`}</table></div></div>`;}
{const _sv=staffView;staffView=function(){if(SAVE.team==null)return _sv();
  const top=`<div class="row wrap" style="margin-bottom:8px"><button class="${ui.stSrch?'':'ghost'}" onclick="ui.stSrch=ui.stSrch?0:1;render()">🔎 ${stL('Szukaj personelu','Staff search')}</button><span class="small mut" style="margin-left:8px">${stL('Sam znajdź specjalistę i wynegocjuj pensję — nie musisz czekać na propozycje.','Find a specialist yourself and negotiate the wage — no need to wait for proposals.')}</span></div>`;
  return top+(ui.stSrch?stSearchHtml():'')+_sv()+stNegModal();};}
