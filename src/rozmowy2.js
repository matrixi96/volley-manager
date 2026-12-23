// ================= ROZMOWY 2: nowe tematy rozmów z zawodnikami, zebranie drużyny, nowe pytania na konferencjach, sprawy zarządu i agentów =================
const RZL=(p,e)=>typeof LANG!=='undefined'&&LANG==='en'?e:p;

// ---------- 1. rozmowy z zawodnikiem: rola, rozwój, szatnia, zdrowie ----------
TALK_K.push(
 ['rbig','Zapowiedz większą rolę','„Od teraz będziesz grał więcej” — obietnica czasu gry'],
 ['rexp','Wyjaśnij jego rolę w zespole','Powiedz jasno, czego od niego oczekujesz'],
 ['dprog','Pochwal postępy','Doceń, jak rozwinął się w tym sezonie'],
 ['dgoal','Wyznacz cel rozwojowy','Konkretny cel na 6 tygodni w jednej umiejętności'],
 ['slead','Poproś o pomoc w szatni','Niech pociągnie za sobą młodszych i zmienników'],
 ['scalm','Podnieś na duchu','Wsparcie, gdy brakuje mu pewności siebie'],
 ['sdisc','Upomnij za zachowanie','Jasny sygnał: narzekanie psuje atmosferę'],
 ['hinj','Wesprzyj w czasie kontuzji','Pokaż, że klub na niego czeka']);
TALK_G.push(['rl','Rola',['rbig','rexp']],['dv','Rozwój',['dprog','dgoal']],['sz','Szatnia',['slead','scalm','sdisc']],['zd','Zdrowie',['hinj']]);
const TALK_NEW=['rbig','rexp','dprog','dgoal','slead','scalm','sdisc','hinj'];
// kiedy temat ma sens (inaczej nie jest pokazywany)
const TALK_AV={rbig:p=>!p.jr&&ROLE_I[roleOf(p)]>=1,rexp:p=>!p.jr,dprog:p=>!!p.base,dgoal:p=>!p.dg&&p.age<=31&&!!dgAttr(p),
 slead:p=>!p.jr&&(hasT(p,'lid')||p.age>=27),scalm:p=>(p.mor==null?60:p.mor)<62||hasT(p,'ner')||fmOf(p)<50,sdisc:p=>(p.unh||0)>=1,hinj:p=>p.inj>0,
 motiv:p=>!p.inj};
Object.assign(TALK_LINES,{
 rbig:{g:['Dziękuję, trenerze! Nie zawiodę.','Na to czekałem. Pokażę, że to dobra decyzja.'],n:['Dobrze… zobaczymy, czy to się sprawdzi na boisku.'],b:['Słyszałem już takie zapowiedzi.']},
 rexp:{g:['Jasne, wiem, na czym stoję. Tak jest lepiej.','Rozumiem swoją rolę i zrobię swoje.'],n:['Rozumiem… choć liczyłem na więcej.'],b:['Czyli mam siedzieć na ławce i się nie odzywać?','Nie zgadzam się z tym, trenerze.']},
 dprog:{g:['Dzięki! Czuję, że idę do przodu.','To efekt ciężkiej pracy. Będę jej dokładał.'],n:['Miło słyszeć, choć sam widzę jeszcze dużo braków.'],b:['Postępy? Przecież stoję w miejscu.']},
 dgoal:{g:['Cel przyjęty. Rozliczy mnie pan za sześć tygodni.','Lubię konkretne cele. Biorę się do pracy.'],n:['Spróbuję, zobaczymy, co z tego wyjdzie.'],b:['Znowu dodatkowe zadania… nie wiem, czy mam na to siłę.']},
 slead:{g:['Może pan na mnie liczyć. Pogadam z chłopakami.','Chętnie pomogę młodszym — sam kiedyś potrzebowałem wsparcia.'],n:['Spróbuję, ale to nie jest moja rola.'],b:['Mam dbać o innych? Najpierw muszę zadbać o siebie.']},
 scalm:{g:['Dzięki, trenerze. Tego potrzebowałem.','Dobrze wiedzieć, że ktoś we mnie wierzy.'],n:['OK… postaram się.'],b:['Nie potrzebuję pocieszania.','Proszę mnie nie traktować jak dziecka.']},
 sdisc:{g:['Ma pan rację. Przesadziłem.','Rozumiem. To się nie powtórzy.'],n:['Usłyszałem.'],b:['Wszyscy narzekają, a obrywa się tylko mnie!','To nie ja jestem problemem w tej szatni.']},
 hinj:{g:['Dziękuję, trenerze. Wrócę silniejszy.','To dla mnie dużo znaczy. Rehabilitacja idzie dobrze.'],n:['Dzięki, robię, co mogę.'],b:['Wolałbym już grać, a nie rozmawiać.']}});
// umiejętność do poprawy: najsłabsza z najważniejszych na jego pozycji
function dgAttr(p){const w=WEIGHTS[p.pos]||{};const ks=Object.keys(w).filter(k=>ATTRS.concat(PHYS).some(a=>a[0]===k)).sort((a,b)=>w[b]-w[a]).slice(0,5).filter(k=>(p[k]||0)<20);if(!ks.length)return null;return ks.sort((a,b)=>p[a]-p[b])[0];}
function dgProg(p,k){return (p[k]||0)+((p.xp&&p.xp[k])||0);}
// oczekiwany postęp w 6 tygodni na podstawie ostatnich 30 dni treningu (min. 0,3 pkt, maks. 1,5 pkt)
function dgNeed(p,k){let g=null;try{const rep=(SAVE.trn&&SAVE.trn.rep)||[];const lim=addDays(today(),-30);const a=repAgg(rep.filter(x=>x.d>lim),p.id);g=a&&a.g?a.g[k]:null;}catch(e){}
  const base=g!=null&&g>0?g*1.4*1.25:p.age<=23?0.7:p.age<=28?0.5:0.35;return Math.round(clamp(base,0.3,1.5)*10)/10;}
{const _ts=talkScore;talkScore=function(p,k,t){if(!TALK_NEW.includes(k))return _ts.apply(this,arguments);
  const tk=TALK_T[t][1];let q=0;const why=[];const sh=typeof plShare==='function'?plShare(p):null;
  if(k==='rbig'){q=1.3;if(hasT(p,'amb')||hasT(p,'suk'))q+=0.3;if(sh!=null&&sh>=roleExp(p)+0.1){q-=0.5;why.push('i tak gra dużo');}why.push('obietnica gry — trzeba jej dotrzymać');}
  else if(k==='rexp'){const ex=roleExp(p);if(sh==null){q=0.4;why.push('za wcześnie, by ocenić czas gry');}else if(sh>=ex-0.05){q=1;why.push('gra tyle, ile zakłada jego rola');}
    else{q=0.1;why.push('gra mniej, niż oczekuje');if(hasT(p,'loj')||hasT(p,'pro')||hasT(p,'oby'))q+=0.6;if(hasT(p,'amb')||hasT(p,'kap')||hasT(p,'suk'))q-=0.7;}}
  else if(k==='dprog'){const d=rating(p)-baseRating(p);if(d>=3){q=1.6;why.push(RZL(`duży postęp w tym sezonie (+${d})`,`big progress this season (+${d})`));}else if(d>=1){q=0.9;why.push(RZL(`widoczny postęp (+${d})`,`visible progress (+${d})`));}else{q=-0.3;why.push('brak postępu — pochwała na wyrost');}
    if(d>=1&&p.age<=23)q+=0.3;if(d<1&&hasT(p,'len'))q-=0.4;if(t===2)q-=0.2;}
  else if(k==='dgoal'){q=0.6;if(hasT(p,'amb')||hasT(p,'pra')||hasT(p,'pro')||hasT(p,'zde'))q+=0.6;if(hasT(p,'len')){q-=1;why.push('leniwy nie lubi rozliczania');}if(hasT(p,'kap'))q-=0.3;if((p.fr!=null?p.fr:100)<45){q-=0.4;why.push('jest zmęczony');}
    const a=dgAttr(p);if(a)why.push(RZL(`cel: ${attrName(a).toLowerCase()} +${String(dgNeed(p,a)).replace('.',',')} pkt w 6 tygodni`,`goal: ${i18nStr(attrName(a)).toLowerCase()} +${dgNeed(p,a)} in 6 weeks`));}
  else if(k==='slead'){q=0.7;if(hasT(p,'lid')){q+=0.7;why.push('naturalny lider');}if(hasT(p,'oby'))q+=0.3;if(hasT(p,'kap')||hasT(p,'ind')){q-=0.9;why.push('woli dbać o siebie');}
    const t0=myTeam();if(t0&&hRank(p,t0)>8){q-=0.5;why.push('nie ma autorytetu w szatni');}}
  else if(k==='scalm'){const mor=p.mor==null?60:p.mor;if(mor<45){q=1.5;why.push('potrzebował wsparcia');}else if(mor<62){q=0.9;}else{q=0.1;why.push('nie potrzebuje pocieszania');}if(hasT(p,'ner')){q+=0.4;if(t===2){q-=0.8;why.push('nerwowy źle znosi ostry ton');}}}
  else if(k==='sdisc'){q=0.5+((p.unh||0)>=3?0.2:0);if(hasT(p,'pro')||hasT(p,'oby')||hasT(p,'sta'))q+=0.4;if(hasT(p,'loj'))q+=0.3;if(hasT(p,'kap')){q-=1;why.push('kapryśny odbierze to jako atak');}if(hasT(p,'ind'))q-=0.5;
    if(t===2&&!hasT(p,'kap'))q+=0.2;if(t===0){q-=0.2;why.push('za łagodnie, żeby zadziałało');}}
  else if(k==='hinj'){q=1;if(p.inj>=14)q+=0.3;if(hasT(p,'pro')||hasT(p,'loj'))q+=0.2;if(hasT(p,'kap'))q-=0.3;why.push(`kontuzja: jeszcze ${p.inj} dni`);}
  q=clamp(q*(q>0?tk:(t===0?0.8:tk)),-2,2);return {q,r:null,why};};}
{const _td=talkDo;talkDo=function(pid,k,t){if(!TALK_NEW.includes(k))return _td.apply(this,arguments);
  const P=PLAYERS[pid];if(!P)return;const p=P.p;if(talkLeft(p))return;const sc=talkScore(p,k,t);const q=sc.q;
  const out=q>=0.5?'g':q>-0.3?'n':'b';const L=TALK_LINES[k][out];const line=L[Math.floor(R()*L.length)];const m0=p.mor==null?60:p.mor,f0=fmOf(p);const fx=[];
  if(k==='rbig'){const i=Math.max(0,ROLE_I[roleOf(p)]-1);p.role=ROLES[i][0];addMor(p,q*5);relAdd(p,3);fx.push(RZL(`nowa rola: ${ROLES[i][1].toLowerCase()}`,`new role: ${i18nStr(ROLES[i][1]).toLowerCase()}`));
    if(ROLES[i][2]>0){ixPromise(p,'czas',28,{need:Math.max(0.4,ROLES[i][2]-0.15)});fx.push(RZL('obietnica: więcej gry w ciągu 4 tygodni','promise: more playing time within 4 weeks'));}}
  else if(k==='rexp'){addMor(p,q*4);relAdd(p,q>0?2:-3);if(q>0&&p.unh)p.unh=Math.max(0,p.unh-1);fx.push(q>0?RZL('mniej pretensji o czas gry','less upset about playing time'):RZL('▼ nadal ma żal o czas gry','▼ still upset about playing time'));}
  else if(k==='dprog'){addMor(p,q*5);relAdd(p,q>0?3:-1);if(q>=1&&(hasT(p,'amb')||hasT(p,'pra'))){p.trB={v:0.15,until:addDays(today(),14)};fx.push(RZL('lepsze treningi przez 2 tygodnie','better training for 2 weeks'));}}
  else if(k==='dgoal'){const a=dgAttr(p);if(a){const need=dgNeed(p,a);p.dg={k:a,v0:dgProg(p,a),need,until:addDays(today(),42),d:today()};
      fx.push(RZL(`cel: ${attrName(a).toLowerCase()} +${String(need).replace('.',',')} pkt do ${fmtShort(p.dg.until)}`,`goal: ${i18nStr(attrName(a)).toLowerCase()} +${need} by ${fmtShort(p.dg.until)}`));
      if(q>0){p.trB={v:Math.round((0.15+q*0.08)*100)/100,until:addDays(today(),21)};fx.push('lepsze treningi przez 3 tygodnie');}else{addMor(p,-2);fx.push(RZL('▼ przyjął cel bez entuzjazmu','▼ took the goal without enthusiasm'));}}}
  else if(k==='slead'){if(q>0){const t0=myTeam();const lu=new Set(Object.values(myLineup()));let n=0;for(const x of t0.players)if(x!==p&&(x.age<=23||!lu.has(x.id))){addMor(x,q>=1?3:2);n++;}relAdd(p,3);p.ldr=today();fx.push(RZL(`młodsi i zmiennicy +${q>=1?3:2} morale (${n})`,`younger players and back-ups +${q>=1?3:2} morale (${n})`));}else{addMor(p,-3);fx.push(RZL('▼ nie chce brać tego na siebie','▼ does not want to take it on'));}}
  else if(k==='scalm'){addMor(p,q*6);if(hasT(p,'ner'))formAdd(p,q*0.8);relAdd(p,2);}
  else if(k==='sdisc'){if(q>0){p.unh=Math.max(0,(p.unh||0)-2);addMor(p,-1);for(const x of myTeam().players)if(x!==p&&(hasT(x,'pro')||hasT(x,'oby')))addMor(x,1);fx.push(RZL('mniej narzekania w szatni','less complaining in the dressing room'));fx.push(RZL('profesjonaliści docenili stanowczość','the professionals liked your firmness'));}
    else{p.unh=(p.unh||0)+1;addMor(p,-5);relAdd(p,-6);fx.push(RZL('▼ psuje atmosferę jeszcze bardziej','▼ spoils the mood even more'));}}
  else if(k==='hinj'){addMor(p,q*5);relAdd(p,3);if(q>=1&&p.inj>=8&&(hasT(p,'pro')||hasT(p,'pra')||hasT(p,'zde'))){p.inj=Math.max(1,p.inj-2);fx.push(RZL('sumienna rehabilitacja: wróci 2 dni szybciej','diligent rehab: back 2 days earlier'));}}
  p.talkD=today();const res={pid,k,t,line,out,m0,m1:p.mor==null?60:p.mor,f0,f1:fmOf(p),fx,why:sc.why};ui.talkRes=res;save();render();};}
// tematy, które teraz nie mają sensu, są ukryte
{const _tm=talkModal;talkModal=function(){const P=typeof ui.talk==='string'&&PLAYERS[ui.talk];if(!P)return _tm.apply(this,arguments);const p=P.p;
  const K0=TALK_K.slice(),G0=TALK_G.map(g=>[g[0],g[1],g[2].slice()]);
  try{const ok=k=>!TALK_AV[k]||TALK_AV[k](p);const keep=K0.filter(x=>ok(x[0]));TALK_K.length=0;TALK_K.push(...keep);
    const G=G0.map(g=>[g[0],g[1],g[2].filter(ok)]).filter(g=>g[2].length);TALK_G.length=0;TALK_G.push(...G);
    if(!keep.some(x=>x[0]===ui.talkK))ui.talkK=keep[0]?keep[0][0]:'praise';
    return _tm.apply(this,arguments);}finally{TALK_K.length=0;TALK_K.push(...K0);TALK_G.length=0;TALK_G.push(...G0);}};}
{const _tf=talkFx;talkFx=function(r){return _tf(r).replace(/<span class="tkp g">▼ /g,'<span class="tkp r">');};}
// cel rozwojowy: rozliczenie codziennie
function dgCheck(d){if(SAVE.team==null)return;for(const p of myTeam().players){const g=p.dg;if(!g)continue;const got=dgProg(p,g.k)-g.v0;
  if(got>=g.need-1e-6){delete p.dg;addMor(p,6);relAdd(p,4);sendMail({cat:'trening',from:`${p.first} ${p.last}`,t:RZL(`Cel rozwojowy osiągnięty: ${p.last}`,`Development goal reached: ${p.last}`),s:RZL(`${attrName(g.k)} +${String(Math.round(got*10)/10).replace('.',',')} pkt. Zawodnik jest zadowolony (+6 morale).`,`${attrName(g.k)} +${Math.round(got*10)/10}. The player is pleased (+6 morale).`),b:{type:'text',x:RZL(`${p.first} ${p.last} osiągnął cel rozwojowy: ${attrName(g.k).toLowerCase()} +${String(Math.round(got*10)/10).replace('.',',')} pkt (cel: +${String(g.need).replace('.',',')}). Rośnie jego zaufanie do trenera.`,`${p.first} ${p.last} reached the development goal: ${attrName(g.k)} +${Math.round(got*10)/10} (target +${g.need}).`)},ic:'🎯'});continue;}
  if(d>g.until){delete p.dg;const amb=hasT(p,'amb')||hasT(p,'suk');addMor(p,amb?-5:-3);sendMail({cat:'trening',from:`${p.first} ${p.last}`,t:RZL(`Cel rozwojowy nieosiągnięty: ${p.last}`,`Development goal missed: ${p.last}`),s:RZL(`Postęp: +${String(Math.round(got*10)/10).replace('.',',')} z ${String(g.need).replace('.',',')} pkt.`,`Progress: +${Math.round(got*10)/10} of ${g.need}.`),b:{type:'text',x:RZL(`${p.first} ${p.last} nie osiągnął celu (${attrName(g.k).toLowerCase()}): +${String(Math.round(got*10)/10).replace('.',',')} z wymaganych ${String(g.need).replace('.',',')} pkt. Jest rozczarowany (${amb?'−5':'−3'} morale).`,`${p.first} ${p.last} missed the goal (${attrName(g.k)}).`)},ic:'🎯'});}}}
{const _md=mailDaily;mailDaily=function(d){const r=_md.apply(this,arguments);try{dgCheck(d);}catch(e){console.error(e);}return r;};}

// ---------- 2. zebranie drużyny ----------
// SAVE.zb = {last: data, log:[{d,k,o,g,n,b}]}; raz na 14 dni, w trakcie sezonu (bez okresu przerwy)
function ZB(){return SAVE.zb||(SAVE.zb={last:null,log:[]});}
const ZEB_CD=14;
function zebLeft(){const z=ZB();return z.last?Math.max(0,ZEB_CD-daysBetween(z.last,today())):0;}
function zebCtx(){const L=mdForm();const s=S();let pos=null;try{if(s.phase==='liga'||s.phase==='po'){pos=leagueTable().findIndex(x=>x.i===SAVE.team)+1;}}catch(e){}return {w:L.filter(x=>x).length,n:L.length,pos,goal:s.goal||goalFor(SAVE.team)};}
const ZEB=[
 ['forma','Forma drużyny',c=>c.n?`${c.w} wygrane w ostatnich ${c.n} meczach`:'sezon dopiero się zaczyna',[
  ['chwal','Jestem z was dumny — tak trzymać.',(p,c)=>{let q=c.n&&c.w>=Math.ceil(c.n*0.6)?0.9:c.w>=c.n/2?0.3:-0.6;if(hasT(p,'amb')||hasT(p,'suk'))q+=0.1;return q;}],
  ['kryt','Oczekuję dużo więcej — tak dalej nie będzie.',(p,c)=>{let q=c.n&&c.w<=c.n/2?0.6:-0.8;if(hasT(p,'pro')||hasT(p,'zde')||hasT(p,'amb'))q+=0.4;if(hasT(p,'kap')||hasT(p,'ner'))q-=0.7;return q;}],
  ['spok','Spokojnie — analizujemy i pracujemy dalej.',(p,c)=>{let q=0.35;if(hasT(p,'spo')||hasT(p,'pro'))q+=0.3;if(hasT(p,'amb'))q-=0.15;return q;}]]],
 ['cel','Cele sezonu',c=>RZL(`cel zarządu: ${goalTxt(c.goal,lgOf(SAVE.team))}${c.pos?` · teraz ${c.pos}. miejsce`:''}`,`board goal: ${goalTxt(c.goal,lgOf(SAVE.team))}${c.pos?` · now ${i18nOrd(c.pos)} place`:''}`),[
  ['zarz','Gramy o cel zarządu — i go osiągniemy.',(p,c)=>{let q=0.45;if(hasT(p,'pro'))q+=0.3;if(c.pos&&c.pos>c.goal+2)q-=0.3;return q;}],
  ['wyzej','Stać nas na więcej niż cel zarządu.',(p,c)=>{let q=0.2;if(hasT(p,'amb')||hasT(p,'suk')||hasT(p,'zde'))q+=0.7;if(hasT(p,'ner'))q-=0.6;if(c.pos&&c.pos>c.goal)q-=0.4;return q;}],
  ['bez','Bez presji — mecz po meczu.',(p,c)=>{let q=0.3;if(hasT(p,'ner'))q+=0.6;if(hasT(p,'amb')||hasT(p,'suk'))q-=0.4;return q;}]]],
 ['atm','Atmosfera w szatni',c=>{const u=myTeam().players.filter(p=>(p.unh||0)>=2).length;return u?`${u} ${u===1?'zawodnik narzeka':'zawodników narzeka'}`:'w szatni spokojnie';},[
  ['jedna','Jesteśmy jedną drużyną — wygrywamy i przegrywamy razem.',(p,c)=>{let q=0.6;if(hasT(p,'lid')||hasT(p,'loj'))q+=0.3;if(hasT(p,'ind'))q-=0.5;return q;}],
  ['twardo','Kto psuje atmosferę, ten nie gra.',(p,c)=>{let q=0.2;if(hasT(p,'pro')||hasT(p,'oby'))q+=0.5;if(hasT(p,'kap')||hasT(p,'ind'))q-=0.9;if((p.unh||0)>=2)q-=0.5;return q;}],
  ['drzwi','Drzwi mojego gabinetu są otwarte — przyjdźcie z każdą sprawą.',(p,c)=>{let q=0.55;if((p.unh||0)>=1)q+=0.3;if(hasT(p,'ind'))q-=0.2;return q;}]]]];
function zebDo(k,o,t){if(zebLeft())return;const T=ZEB.find(x=>x[0]===k);if(!T)return;const O=T[3].find(x=>x[0]===o);if(!O)return;const c=zebCtx();const tk=TALK_T[t][1];
  const mot=(cA('mot')-10)*0.03;const rows=[];let g=0,b=0;
  for(const p of myTeam().players){if(p.jr)continue;let q=O[2](p,c)+mot+(R()-0.5)*0.3;q=clamp(q*(q>0?tk:(t===0?0.8:tk)),-2,2);
    addMor(p,q*4);relAdd(p,q>0.3?1:q<-0.3?-2:0);
    if(o==='twardo'){if(q>0)p.unh=Math.max(0,(p.unh||0)-1);else if((p.unh||0)>=1)p.unh++;}
    if(o==='drzwi'&&q>0&&(p.unh||0)>=1&&R()<0.5)p.unh--;
    if(o==='chwal'&&q>0&&hasT(p,'len'))p.trB={v:-0.1,until:addDays(today(),7)};
    if(o==='kryt'&&q>0)p.trB={v:0.2,until:addDays(today(),10)};
    rows.push([p.id,Math.round(q*10)/10]);if(q>=0.3)g++;else if(q<=-0.3)b++;}
  rows.sort((a,b)=>b[1]-a[1]);const z=ZB();z.last=today();z.log.unshift({d:today(),k,o,g,n:rows.length-g-b,b});z.log=z.log.slice(0,20);
  ui.zebRes={k,o,rows,g,b,n:rows.length-g-b};save();render();}
function zebView(){const left=zebLeft();const res=ui.zebRes;const c=zebCtx();const z=ZB();const t=ui.zebT==null?1:ui.zebT;const k=ui.zebK||'forma';const T=ZEB.find(x=>x[0]===k)||ZEB[0];
  const head=`<div class="card"><h2>${RZL('Zebranie drużyny','Team meeting')}${tipQ(RZL('Mówisz do całej kadry naraz. Każdy zawodnik reaguje po swojemu — według charakteru, wyników i relacji z Tobą. Zebranie możesz zwołać raz na 14 dni.','You speak to the whole squad at once. Each player reacts according to character, results and his relationship with you. Once every 14 days.'))}</h2>
   <p class="small mut">${RZL('Morale zespołu','Team morale')}: <b>${Math.round(myTeam().players.reduce((a,p)=>a+(p.mor==null?60:p.mor),0)/Math.max(1,myTeam().players.length))}%</b>${z.last?` · ${RZL('ostatnie zebranie','last meeting')}: ${fmtShort(z.last)}`:''}</p>`;
  let body='';
  if(res){const rs=res.rows.map(([id,q])=>{const P=PLAYERS[id];if(!P)return '';const p=P.p;return `<div class="zbr ${q>=0.3?'g':q<=-0.3?'r':'y'}" title="${esc(p.first+' '+p.last)}">${pFace(p,40)}<span>${esc(p.last)}</span><b>${q>=0.3?'👍':q<=-0.3?'👎':'😐'}</b></div>`;}).join('');
    body=`<div class="tklab">${RZL('Reakcje zawodników','Player reactions')}</div><div class="zbgrid">${rs}</div>
     <p class="small" style="margin-top:8px">👍 ${res.g} · 😐 ${res.n} · 👎 ${res.b} — ${res.g>res.b*2?RZL('drużyna przyjęła to dobrze.','the squad took it well.'):res.b>res.g?RZL('część szatni jest urażona.','part of the dressing room is upset.'):RZL('reakcje są mieszane.','mixed reactions.')}</p>
     <button class="btn" onclick="ui.zebRes=null;render()">OK</button>`;}
  else if(left)body=`<p class="mut">${RZL(`Następne zebranie możliwe za ${left} ${left===1?'dzień':'dni'}.`,`Next meeting possible in ${left} days.`)}</p>`;
  else body=`<div class="tklab">${RZL('Temat','Topic')}</div><div class="tktone tkgrp">${ZEB.map(x=>`<button class="${x[0]===T[0]?'on':''}" onclick="ui.zebK='${x[0]}';ui.zebO=null;render()">${x[1]}</button>`).join('')}</div>
    <p class="small mut" style="margin:6px 0">${esc(T[2](c))}</p>
    <div class="tklab">${RZL('Co mówisz?','What do you say?')}</div>${T[3].map(o=>{const ps=myTeam().players.filter(p=>!p.jr);const qs=ps.map(p=>o[2](p,c));const g=qs.filter(q=>q>=0.3).length,b=qs.filter(q=>q<=-0.3).length;
      const [pl,cl]=g>=ps.length*0.6?['dobra','g']:b>=ps.length*0.35?['zła','r']:['mieszana','y'];return `<button class="tkopt ${ui.zebO===o[0]?'on':''}" onclick="ui.zebO='${o[0]}';render()"><span><b>${esc(o[1])}</b></span><span class="tkp ${cl}">${RZL('reakcja','reaction')}: ${pl}</span></button>`;}).join('')}
    <div class="tklab">${RZL('Ton','Tone')}</div><div class="tktone">${TALK_T.map(([n],i)=>`<button class="${t===i?'on':''}" onclick="ui.zebT=${i};render()">${n}</button>`).join('')}</div>
    <div class="row" style="gap:8px;margin-top:12px"><button class="btn" ${ui.zebO?'':'disabled'} onclick="zebDo('${T[0]}',ui.zebO,${t})">${RZL('Zwołaj zebranie','Hold the meeting')}</button></div>`;
  const log=z.log.length?`<div class="card"><h2>${RZL('Poprzednie zebrania','Previous meetings')}</h2>${z.log.slice(0,6).map(l=>{const T2=ZEB.find(x=>x[0]===l.k);const O2=T2&&T2[3].find(x=>x[0]===l.o);return `<div class="small" style="margin:4px 0">${fmtShort(l.d)} — ${T2?T2[1]:''}: „${O2?esc(O2[1]):''}” · 👍 ${l.g} · 😐 ${l.n} · 👎 ${l.b}</div>`;}).join('')}</div>`:'';
  return head+body+'</div>'+log;}
ROZ_TABS.splice(1,0,['zebr','Zebranie drużyny',()=>0]);
const ROZ_VIEW={zarzad:()=>bmView(),media:()=>mdView(),agenci:()=>agView(),zebr:()=>zebView()};
rozmowyView=function(){const tab=ui.ixTab||null;const T=ROZ_TABS.find(t=>t[0]===tab)||ROZ_TABS[0];
  const head=`<div class="card"><div class="row wrap" style="gap:6px">${ROZ_TABS.map(([k,l,n])=>`<button class="tabb ${T[0]===k?'on':''}" onclick="ui.ixTab=${k?`'${k}'`:'null'};render()">${l}${n()?` (${n()})`:''}</button>`).join('')}</div></div>`;
  const f=ROZ_VIEW[T[0]];return head+(f?f():ixView());};

// ---------- 3. konferencje: nowe pytania przed i po meczu ----------
function md2Streak(){const L=[];const s=S();for(const rd of (s.results||[]).slice().reverse()){const g=rd.find(x=>x.h===SAVE.team||x.a===SAVE.team);if(!g)continue;const me=g.h===SAVE.team;L.push((me?g.sw[0]:g.sw[1])>(me?g.sw[1]:g.sw[0])?1:0);if(L.length>=8)break;}let n=0;for(const x of L){if(x===1)n++;else break;}return n;}
function md2LastVs(op){const s=S();for(const rd of (s.results||[]).slice().reverse())for(const g of rd){if((g.h===SAVE.team&&g.a===op)||(g.a===SAVE.team&&g.h===op)){const me=g.h===SAVE.team;const a=me?g.sw[0]:g.sw[1],b=me?g.sw[1]:g.sw[0];return {w:a>b,sc:`${a}:${b}`};}}return null;}
function md2PreExtra(c,P){const M=MD();const rec=M.recent||(M.recent=[]);const t=myTeam();const op=mdOpp(c);const cand=[];const s=S();
  if(c.kind==='cup'||c.kind==='euro')cand.push([3,{k:'puchar',kd:c.kind}]);
  const lv=md2LastVs(op);if(lv&&!lv.w)cand.push([3,{k:'rewanz',sc:lv.sc}]);
  if(c.kind==='liga'){try{const tb=leagueTable();const a=tb.findIndex(x=>x.i===SAVE.team)+1,b=tb.findIndex(x=>x.i===op)+1;if(a&&b&&a<=3&&b<=3&&s.round>=4)cand.push([3,{k:'szczyt',a,b}]);}catch(e){}}
  const stars=t.players.filter(p=>!p.jr).sort((a,b)=>rating(b)-rating(a)).slice(0,6);const inj=stars.find(p=>p.inj>0);if(inj)cand.push([2,{k:'kontuzja',pid:inj.id}]);
  const nw=t.players.find(p=>typeof newSign==='function'&&newSign(p)&&p.jd&&daysBetween(p.jd,today())<70&&!p.inj);if(nw)cand.push([2,{k:'nowy',pid:nw.id}]);
  const avg=t.players.reduce((a,p)=>a+rating(p),0)/Math.max(1,t.players.length);const yg=t.players.find(p=>!p.jr&&p.age<=21&&rating(p)>=avg-3&&!p.inj);if(yg)cand.push([1,{k:'mlody',pid:yg.id}]);
  const st=md2Streak();if(st>=4)cand.push([2,{k:'seria',n:st}]);
  const fresh=cand.filter(([w,q])=>!rec.includes(q.k+(q.pid||''))&&!P.qs.some(x=>x.k===q.k));if(!fresh.length||R()>0.8)return null;
  const tot=fresh.reduce((a,x)=>a+x[0],0);let r=R()*tot,pick=fresh[0][1];for(const [w,q] of fresh){r-=w;if(r<=0){pick=q;break;}}rec.push(pick.k+(pick.pid||''));M.recent=rec.slice(-6);return pick;}
{const _pf=mdPreFor;mdPreFor=function(c){const M=MD();const fresh=!(M.pre&&M.pre.key===mdKey(c));const P=_pf.apply(this,arguments);
  if(P&&fresh&&!P.x2){P.x2=1;try{const q=md2PreExtra(c,P);if(q&&P.qs.length<3)P.qs.push(Object.assign({ans:null,res:null},q));}catch(e){console.error(e);}}return P;};}
const allMine=f=>{for(const p of myTeam().players)f(p);};
function md2Q(x,ctx){const t=myTeam();const p=x.pid!=null&&PLAYERS[x.pid]?PLAYERS[x.pid].p:null;const op=ctx&&ctx.op!=null?ctx.op:null;
  const lu=new Set(Object.values(myLineup()));
  switch(x.k){
  case 'puchar':return {k:x.k,t:x.kd==='euro'?'Jak podchodzicie do meczu w europejskich pucharach?':'Jak traktujecie mecz pucharowy?',o:[
    ['max','Gramy najmocniejszym składem — chcemy trofeum.',q=>{bAdd(1);for(const p0 of t.players)if(lu.has(p0.id))addMor(p0,2);return 'Zarząd zadowolony, podstawowi zawodnicy zmotywowani (+2).';}],
    ['rot','Damy szansę zmiennikom.',q=>{for(const p0 of t.players)if(!lu.has(p0.id)&&!p0.jr)addMor(p0,4);bAdd(x.kd==='euro'?-2:-1);return 'Zmiennicy +4 morale, zarząd nieco zaniepokojony.';}],
    ['nic','Każdy mecz traktujemy tak samo.',q=>{mdRel(-1);return 'Bez nagłówków.';}]]};
  case 'rewanz':return {k:x.k,t:RZL(`Ostatnio przegraliście z tym rywalem ${x.sc}. Czy to mecz o rewanż?`,`Last time you lost to this opponent ${x.sc}. Is this a revenge match?`),o:[
    ['rew','Tak — mamy rachunki do wyrównania.',q=>{allMine(p0=>addMor(p0,hasT(p0,'amb')||hasT(p0,'zde')?4:2));if(op!=null)for(const p0 of TEAMS[op].players)addMor(p0,2);mdRel(2);return 'Drużyna nakręcona (+2–4 morale), rywal też.';}],
    ['nowy','To nowy mecz — przeszłość się nie liczy.',q=>{allMine(p0=>{if(hasT(p0,'pro')||hasT(p0,'spo'))addMor(p0,1);});return 'Spokojny przekaz.';}],
    ['wnioski','Wyciągnęliśmy wnioski z tamtej porażki.',q=>{allMine(p0=>addMor(p0,1));bAdd(1);return 'Drużyna +1 morale, zarząd docenia analizę.';}]]};
  case 'szczyt':return {k:x.k,t:RZL(`Mecz na szczycie: ${x.a}. drużyna z ${x.b}. Czy to mecz o mistrzostwo?`,`Top-of-the-table clash: ${i18nOrd(x.a)} against ${i18nOrd(x.b)}. Is this a title decider?`),o:[
    ['klucz','To kluczowy mecz sezonu.',q=>{allMine(p0=>addMor(p0,hasT(p0,'ner')?-2:3));mdRel(2);mdFol(0.01);return 'Drużyna zmobilizowana (nerwowi czują presję). Media zachwycone.';}],
    ['jeden','To tylko jeden z wielu meczów.',q=>{allMine(p0=>{if(hasT(p0,'ner'))addMor(p0,2);});mdRel(-1);return 'Nerwowi odetchnęli, media rozczarowane.';}],
    ['faw','Faworytem jest rywal — my nie mamy nic do stracenia.',q=>{allMine(p0=>addMor(p0,2));return 'Drużyna gra na luzie (+2 morale).';}]]};
  case 'kontuzja':if(!p)return null;return {k:x.k,t:RZL(`Jak drużyna poradzi sobie bez kontuzjowanego ${p.first} ${p.last}?`,`How will the team cope without the injured ${p.first} ${p.last}?`),o:[
    ['szansa','To szansa dla innych.',q=>{for(const p0 of t.players)if(p0!==p&&p0.pos===p.pos)addMor(p0,4);return `Zmiennicy na pozycji ${POS_SHORT[p.pos]} +4 morale.`;}],
    ['strata','To duża strata, ale damy radę.',q=>{addMor(p,3);relAdd(p,3);return RZL(`${p.last} docenił słowa (+3), drużyna spokojna.`,`${p.last} appreciated the words (+3), the team is calm.`);}],
    ['nic','Nie rozmawiamy o nieobecnych.',q=>{mdRel(-1);return 'Krótko i bez emocji.';}]]};
  case 'nowy':if(!p)return null;return {k:x.k,t:RZL(`Jak w zespole odnajduje się ${p.first} ${p.last}?`,`How is ${p.first} ${p.last} settling into the team?`),o:[
    ['swiet','Świetnie — to był dobry transfer.',q=>{addMor(p,4);relAdd(p,2);for(const p0 of t.players)if(p0!==p&&p0.pos===p.pos&&hasT(p0,'amb'))addMor(p0,-1);return `${p.last} +4 morale.`;}],
    ['czas','Potrzebuje jeszcze czasu.',q=>{addMor(p,hasT(p,'pro')?1:-1);mdRel(1);return 'Rozsądna odpowiedź.';}],
    ['wiecej','Oczekuję od niego więcej.',q=>{if(hasT(p,'pro')||hasT(p,'sta')||hasT(p,'zde')){addMor(p,1);return RZL(`${p.last} wziął to za motywację.`,`${p.last} took it as motivation.`);}addMor(p,-4);relAdd(p,-3);return RZL(`${p.last} poczuł się krytykowany publicznie (−4).`,`${p.last} felt publicly criticised (−4).`);}]]};
  case 'mlody':if(!p)return null;return {k:x.k,t:RZL(`Czy ${p.first} ${p.last} (${p.age} l.) dostanie więcej szans?`,`Will ${p.first} ${p.last} (${p.age}) get more chances?`),o:[
    ['tak','Tak — zasłużył na grę.',q=>{addMor(p,5);relAdd(p,3);ixPromise(p,'czas',28,{need:0.4});return RZL(`${p.last} +5 morale. Obietnica: więcej gry w ciągu 4 tygodni.`,`${p.last} +5 morale. Promise: more playing time within 4 weeks.`);}],
    ['cierp','Musi cierpliwie czekać na swój moment.',q=>{addMor(p,hasT(p,'amb')?-4:-1);return 'Młody zawodnik liczył na więcej.';}],
    ['trening','Wszystko zależy od jego pracy na treningach.',q=>{if(hasT(p,'amb')||hasT(p,'pra')){p.trB={v:0.12,until:addDays(today(),14)};return RZL(`${p.last} będzie trenował jeszcze mocniej.`,`${p.last} will train even harder.`);}return 'Bez większego wpływu.';}]]};
  case 'seria':return {k:x.k,t:RZL(`Wygraliście ${x.n} meczów z rzędu. Czy stać was na mistrzostwo?`,`You have won ${x.n} matches in a row. Can you win the title?`),o:[
    ['mistrz','Tak — gramy o mistrzostwo.',q=>{bAdd(2);MD().boast=S().n;allMine(p0=>{if(hasT(p0,'amb')||hasT(p0,'suk'))addMor(p0,3);});mdRel(3);return 'Zarząd i ambitni zachwyceni. Media rozliczą to po sezonie.';}],
    ['krok','Najważniejszy jest najbliższy mecz.',q=>{allMine(p0=>{if(hasT(p0,'pro'))addMor(p0,1);});return 'Profesjonalna odpowiedź.';}],
    ['char','Ta drużyna ma charakter.',q=>{allMine(p0=>addMor(p0,hasT(p0,'len')?0:2));return 'Drużyna +2 morale.';}]]};
  case 'tb':return {k:x.k,t:ctx&&ctx.won?'Wygraliście dopiero w tie-breaku. Skąd tyle nerwów?':'Przegraliście dopiero w tie-breaku. Duży niedosyt?',o:ctx&&ctx.won?[
    ['char','To pokazuje charakter tej drużyny.',q=>{allMine(p0=>addMor(p0,2));return 'Drużyna +2 morale.';}],
    ['zamyk','Musimy lepiej zamykać sety.',q=>{allMine(p0=>addMor(p0,hasT(p0,'pro')?1:-1));bAdd(1);return 'Zarząd docenił szczerość, część drużyny liczyła na pochwałę.';}]]:[
    ['dumny','Byliśmy blisko — jestem dumny z drużyny.',q=>{allMine(p0=>{addMor(p0,2);relAdd(p0,1);});return 'Drużyna docenia wsparcie.';}],
    ['wygr','Takie mecze trzeba wygrywać.',q=>{allMine(p0=>addMor(p0,hasT(p0,'pro')||hasT(p0,'zde')?1:-2));bAdd(1);return 'Zarząd zadowolony, w szatni lekki żal.';}]]};
  case 'gladko':return {k:x.k,t:'Gładkie 3:0. Czy rywal był aż tak słaby?',o:[
    ['my','To my zagraliśmy bardzo dobrze.',q=>{allMine(p0=>addMor(p0,2));return 'Drużyna +2 morale.';}],
    ['szac','Szacunek dla rywala — miał słabszy dzień.',q=>{mdRel(2);return 'Klasa w wypowiedzi (+relacje z mediami).';}],
    ['euf','Nie popadamy w euforię.',q=>{allMine(p0=>{if(hasT(p0,'len'))p0.trB={v:0.1,until:addDays(today(),7)};});return 'Leniwi nie odpuszczą treningów.';}]]};
  case 'powrot':return {k:x.k,t:'Odrobiliście straty z 0:2. Co powiedział pan drużynie?',o:[
    ['tajem','To zostaje w szatni.',q=>{mdRel(-1);allMine(p0=>addMor(p0,2));return 'Szatnia docenia lojalność, media mniej.';}],
    ['wiara','Że wierzę w nich do końca.',q=>{allMine(p0=>{addMor(p0,3);relAdd(p0,1);});mdRel(1);return 'Drużyna +3 morale.';}],
    ['amator','Że gramy jak amatorzy.',q=>{allMine(p0=>addMor(p0,hasT(p0,'pro')||hasT(p0,'sta')?2:-2));mdRel(3);mdFol(0.01);return 'Nagłówki gwarantowane, część szatni urażona.';}]]};
  case 'pogrom':return {k:x.k,t:'Porażka 0:3. Co się stało?',o:[
    ['wstyd','Wstyd. Przepraszamy kibiców.',q=>{mdRel(2);allMine(p0=>addMor(p0,hasT(p0,'pro')?1:-2));return 'Kibice docenili, szatnia przyjęła to ciężko.';}],
    ['analiza','Przeanalizujemy to spokojnie.',q=>{return 'Bez emocji.';}],
    ['lepszy','Rywal był dziś po prostu lepszy.',q=>{mdRel(1);allMine(p0=>addMor(p0,1));return 'Drużyna +1 morale.';}]]};
  case 'mvpp':if(!p)return null;return {k:x.k,t:RZL(`Mimo porażki ${p.first} ${p.last} zdobył ${x.pts} pkt. Czy to pociecha?`,`Despite the defeat ${p.first} ${p.last} scored ${x.pts} points. Is that a consolation?`),o:[
    ['chwal','Tak — zagrał świetny mecz.',q=>{addMor(p,4);relAdd(p,2);allMine(p0=>{if(p0!==p&&hasT(p0,'amb'))addMor(p0,-1);});return `${p.last} +4 morale.`;}],
    ['zesp','Liczy się wynik drużyny.',q=>{if(!hasT(p,'pro'))addMor(p,-2);return 'Drużyna przed indywidualnościami.';}]]};}
  return null;}
{const _b=mdBuildQ;mdBuildQ=function(x,ctx){const r=_b.apply(this,arguments);if(r)return r;try{return md2Q(x,Object.assign({},ctx||{},ctx&&ctx.m?{won:MD().post&&MD().post.won}:{}));}catch(e){console.error(e);return null;}};}
// po meczu: drugie pytanie, gdy mecz był wyjątkowy
{const _am=mdAfterMatch;mdAfterMatch=function(m,c){const before=MD().post;const r=_am.apply(this,arguments);try{const P=MD().post;if(!P||P===before||!m||!m.sets)return r;const me=P.me;
  const sets=m.sets.map(s=>[s[me],s[1-me]]);const won=P.won;const sw=[sets.filter(s=>s[0]>s[1]).length,sets.filter(s=>s[0]<s[1]).length];let q=null;
  const down02=sets.length>=4&&sets[0][0]<sets[0][1]&&sets[1][0]<sets[1][1];
  if(won&&down02)q={k:'powrot'};else if(sets.length===5)q={k:'tb'};else if(!won&&sw[0]===0)q={k:'pogrom'};else if(won&&sw[1]===0&&R()<0.6)q={k:'gladko'};
  if(!q&&!won){const best=m.sides[me].pl.map(p=>({id:p.id,pts:p.st.kill+p.st.blk+p.st.ace})).sort((a,b)=>b.pts-a.pts)[0];if(best&&best.pts>=18)q={k:'mvpp',pid:best.id,pts:best.pts};}
  if(q&&R()<0.85)P.qs.push(Object.assign({ans:null,res:null},q));}catch(e){console.error(e);}return r;};}

// ---------- 4. zarząd: nowe prośby i sprawy ----------
BM_REQ.push(
 ['prom','Kampania promocyjna dla kibiców','Więcej obserwujących klub i lepsza frekwencja (+5% fanów).',()=>null,()=>bmChance(0.5)*(SAVE.fin.bal>0?1:0.6),
  ok=>{if(ok){mdFol(0.05);bAdd(-1);return 'Zarząd sfinansował kampanię: klub zyska nowych kibiców (+5% obserwujących).';}bAdd(-1);return 'Zarząd odmówił: „Najlepszą promocją są wyniki”.';}],
 ['med','Sprzęt do odnowy biologicznej','Do końca sezonu kontuzje goją się szybciej.',()=>null,()=>bmChance(0.45)*(SAVE.fin.bal>0?1:0.5),
  ok=>{if(ok){BM().medN=S().n;return 'Zarząd kupił sprzęt do odnowy biologicznej: w tym sezonie kontuzje będą goić się szybciej.';}bAdd(-1);return 'Zarząd odmówił: sprzęt w klubie wystarcza.';}],
 ['prem','Premie dla zawodników','Jednorazowe premie: +5 morale całej drużyny.',()=>null,()=>bmChance(0.5)*(SAVE.fin.bal>200000?1:0.5),
  ok=>{if(ok){const c=bmPremia();money(-c,'Premie');finLog('Premie dla zawodników (zgoda zarządu)',-c);for(const p of myTeam().players)addMor(p,5);bAdd(-1);return RZL(`Zarząd zgodził się na premie (${fmt(c)}). Drużyna +5 morale.`,`The board agreed to bonuses (${fmt(c)}). Team +5 morale.`);}bAdd(-1);return 'Zarząd odmówił: premie dopiero za trofeum.';}],
 ['wot','Wotum zaufania','Prosisz zarząd o jasne poparcie (tylko przy niskim zaufaniu).',()=>bConf()>=55?'Zarząd ma do Ciebie zaufanie — wotum nie jest potrzebne.':null,()=>clamp(0.3+(cA('aut')-10)/25+((coach()?coach().rep:40)-40)/200,0.08,0.7),
  ok=>{if(ok){bAdd(10);return 'Zarząd publicznie potwierdził zaufanie do trenera (+10).';}bAdd(-5);return 'Zarząd odmówił wotum zaufania. Twoja pozycja jest słabsza (−5).';}]);
function bmPremia(){const t=myTeam();const w=t.players.reduce((a,p)=>a+(p.wage||0),0);return round5k(clamp(w*0.02,30000,400000));}
// szybsze leczenie po zakupie sprzętu
{const _md=mailDaily;mailDaily=function(d){const r=_md.apply(this,arguments);try{if(SAVE.bm&&SAVE.bm.medN===S().n)for(const p of myTeam().players)if(p.inj>1&&R()<0.2)p.inj--;}catch(e){}return r;};}
Object.assign(BMQ,{
 seriaP:{t:q=>'Zarząd pyta o serię porażek',x:q=>RZL(`„Przegraliście ${q.n} meczów z rzędu. Kibice są niespokojni. Jak zamierza pan to zatrzymać?”`,`“You have lost ${q.n} matches in a row. The fans are uneasy. How do you intend to stop it?”`),
  o:[['plan','Mam plan: zmieniam taktykę i skład.',q=>clamp(0.45+(cA('tak')-10)/25,0.15,0.85),(q,ok)=>{bAdd(ok?3:-3);return ok?'Zarząd daje panu czas na zmiany.':'Zarząd nie jest przekonany do planu.';}],
    ['wzm','Potrzebuję wzmocnienia składu.',q=>bmChance(0.35),(q,ok)=>{if(ok){const b=BUD();const add=b?round5k(Math.max(100000,b.tr*0.1)):0;if(b)b.trAdd=(b.trAdd||0)+add;bAdd(-2);return RZL(`Zarząd dołożył ${fmt(add)} na transfery.`,`The board added ${fmt(add)} for transfers.`);}bAdd(-3);return 'Zarząd odmówił — oczekuje poprawy z obecnym składem.';}],
    ['cierp','Proszę o cierpliwość — forma wróci.',q=>clamp(0.35+((coach()?coach().rep:40)-40)/120,0.1,0.75),(q,ok)=>{bAdd(ok?2:-4);return ok?'Zarząd uspokojony.':'Zarząd traci cierpliwość.';}]]},
 seriaW:{t:q=>'Zarząd gratuluje serii zwycięstw',x:q=>RZL(`„${q.n} zwycięstw z rzędu — świetna robota! Czy czegoś panu potrzeba?”`,`“${q.n} wins in a row — great work! Do you need anything?”`),
  o:[['prem','Proszę o premie dla zawodników.',q=>bmChance(0.55)*(SAVE.fin.bal>0?1:0.4),(q,ok)=>{if(ok){const c=bmPremia();money(-c,'Premie');finLog('Premie za serię zwycięstw',-c);for(const p of myTeam().players)addMor(p,4);return RZL(`Zarząd wypłacił premie (${fmt(c)}). Drużyna +4 morale.`,`The board paid bonuses (${fmt(c)}). Team +4 morale.`);}return 'Zarząd odmówił: premie dopiero za trofeum.';}],
    ['bud','Proszę o pieniądze na wzmocnienie.',q=>bmChance(0.5),(q,ok)=>{if(ok){const b=BUD();const add=b?round5k(Math.max(100000,b.tr*0.12)):0;if(b)b.trAdd=(b.trAdd||0)+add;bAdd(-1);return RZL(`Zarząd dołożył ${fmt(add)} do budżetu transferowego.`,`The board added ${fmt(add)} to the transfer budget.`);}return 'Zarząd woli nie zmieniać zwycięskiego składu.';}],
    ['dzieki','Dziękuję — pracujemy dalej.',q=>0.95,(q,ok)=>{bAdd(3);return 'Zarząd docenił skromność (+3 zaufania).';}]]},
 fin:{t:q=>'Zarząd: problem z finansami',x:q=>RZL(`„Saldo klubu jest ujemne (${fmt(q.bal)}). Musimy to naprawić. Co pan proponuje?”`,`“The club balance is negative (${fmt(q.bal)}). We have to fix it. What do you propose?”`),
  o:[['sprz','Wystawię na sprzedaż zawodnika z najwyższą pensją.',q=>0.9,(q,ok)=>{const p=myTeam().players.filter(x=>!x.jr&&!x.tl).sort((a,b)=>(b.wage||0)-(a.wage||0))[0];if(p){tlSet(p.id,pValue(p));bAdd(3);return RZL(`${p.first} ${p.last} trafił na listę transferową. Zarząd docenia odpowiedzialność (+3).`,`${p.first} ${p.last} has been transfer-listed. The board appreciates the responsibility (+3).`);}return 'Brak zawodnika do sprzedaży.';}],
    ['spons','Poszukam nowych sponsorów.',q=>bmChance(0.4),(q,ok)=>{bAdd(ok?1:-3);return ok?'Zarząd daje panu czas na znalezienie pieniędzy.':'Zarząd chce konkretów, nie obietnic.';}],
    ['wyn','Wyniki sportowe przyniosą pieniądze.',q=>clamp(0.25+(bConf()-50)/100,0.05,0.6),(q,ok)=>{bAdd(ok?0:-5);return ok?'Zarząd przyjął to z rezerwą.':'Zarząd jest zaniepokojony podejściem do finansów (−5).';}]]}});
{const _ba=bmAnswer;bmAnswer=function(id,opt,auto){const B=BM();const q=B.q.find(x=>x.id===id);if(q&&opt==='_ignore'&&['seriaP','seriaW','fin'].includes(q.k)){B.q=B.q.filter(x=>x!==q);bAdd(-3);const txt='Zarząd nie doczekał się odpowiedzi i jest rozczarowany (−3).';B.log.unshift({d:today(),k:q.k,ok:false,txt});B.log=B.log.slice(0,30);if(auto){news('👔 '+txt);return;}ui.bmRes={txt,ok:false};save();render();return;}return _ba.apply(this,arguments);};}
function lgStreak(){const s=S();let w=0,l=0;const L=[];for(const rd of (s.results||[]).slice().reverse()){const g=rd.find(x=>x.h===SAVE.team||x.a===SAVE.team);if(!g)continue;const me=g.h===SAVE.team;L.push((me?g.sw[0]:g.sw[1])>(me?g.sw[1]:g.sw[0]));if(L.length>=10)break;}
  for(const x of L){if(x)w++;else break;}for(const x of L){if(!x)l++;else break;}return {w,l};}
{const _bd=bmDaily;bmDaily=function(d){const r=_bd.apply(this,arguments);try{if(SAVE.team==null||!S()||SAVE.fired||!coach()||SAVE.ownClub)return r;const B=BM();const s=S();if(s.phase!=='liga'&&s.phase!=='po')return r;if(B.q.length>=2)return r;
  const st=lgStreak();
  if(st.l>=4&&(!B.lsD||daysBetween(B.lsD,d)>=30)){B.lsD=d;bmOpen({k:'seriaP',n:st.l});}
  else if(st.w>=5&&(!B.wsD||daysBetween(B.wsD,d)>=45)){B.wsD=d;bmOpen({k:'seriaW',n:st.w});}
  else if(SAVE.fin&&SAVE.fin.bal<-50000&&(!B.finD||daysBetween(B.finD,d)>=60)){B.finD=d;bmOpen({k:'fin',bal:SAVE.fin.bal});}}catch(e){console.error(e);}return r;};}

// ---------- 5. agenci: czas gry, oferta z zagranicy, telefon do agenta ----------
Object.assign(AGQ,{
 min:{t:p=>RZL(`Agent ${agName(p)}: ${p.last} gra za mało`,`Agent ${agName(p)}: ${p.last} plays too little`),
  x:(p,q)=>RZL(`„Mój klient ${p.first} ${p.last} gra w ostatnich meczach tylko ${Math.round(q.sh*100)}% czasu. To za mało dla zawodnika jego klasy. Jaki klub ma na niego plan?”`,`“My client ${p.first} ${p.last} has played only ${Math.round(q.sh*100)}% of the time in recent matches. That is too little for a player of his class. What plan does the club have for him?”`),
  o:[['obiet','Dostanie więcej szans w najbliższych tygodniach.',(p,q)=>0.9,(p,q,ok)=>{ixPromise(p,'czas',28,{need:Math.max(0.4,roleExp(p)-0.15)});addMor(p,4);return 'Agent przyjął obietnicę. Zawodnik musi teraz grać więcej (Skład → Dynamika zespołu → Obietnice).';}],
    ['walcz','Musi wywalczyć miejsce na treningach.',(p,q)=>clamp(0.3+agSoft(p)*0.6+(hasT(p,'pro')||hasT(p,'pra')?0.2:0),0.1,0.85),(p,q,ok)=>{if(ok){p.trB={v:0.15,until:addDays(today(),14)};return 'Agent przekaże to klientowi. Zawodnik będzie trenował jeszcze mocniej.';}addMor(p,-6);p.wantOut=S().n;return 'Agent jest niezadowolony: klient zacznie rozglądać się za innym klubem.';}],
    ['lista','Jeśli chce, może poszukać nowego klubu.',(p,q)=>1,(p,q,ok)=>{tlSet(p.id,pValue(p));addMor(p,2);return 'Zawodnik trafił na listę transferową. Agent szuka mu klubu.';}]]},
 zag:{t:p=>`Agent ${agName(p)}: oferta z zagranicy dla ${p.last}`,
  x:(p,q)=>{const T=TEAMS[q.club];const k=String(Math.round(q.w/Math.max(1,p.wage)*10)/10);if(typeof LANG!=='undefined'&&LANG==='en')return `“${T?T.name:'A club from abroad'} (${T?natN(tmCountry(q.club)):''}) want my client. They are offering him about ${fmtShort2(q.w)} a year — ${k} times what he earns now. Is the club ready to talk about a transfer?”`;return `„${T?T.name:'Klub z zagranicy'} (${T?COUNTRIES[tmCountry(q.club)].n:''}) chce mojego klienta. Oferują mu ok. ${fmtShort2(q.w)} rocznie — ${k.replace('.',',')} razy więcej niż teraz. Czy klub jest gotów rozmawiać o transferze?”`;},
  o:[['sprz','Porozmawiamy, jeśli zapłacą odpowiednią kwotę.',(p,q)=>1,(p,q,ok)=>{tlSet(p.id,round5k(pValue(p)*1.4));addMor(p,3);return RZL(`${p.last} jest na liście transferowej z wyższą ceną. Kluby mogą składać oferty.`,`${p.last} is on the transfer list at a higher price. Clubs can make offers.`);}],
    ['podw','Nie sprzedajemy — zaproponujemy mu lepszy kontrakt.',(p,q)=>clamp(0.35+agSoft(p)*0.5+(hasT(p,'loj')?0.3:0),0.1,0.9),(p,q,ok)=>{if(ok){ixPromise(p,'podwyzka',30,{w:p.wage});addMor(p,2);return 'Agent czeka na lepszą ofertę kontraktu w ciągu 30 dni (obietnica).';}addMor(p,-6);p.wantOut=S().n;return 'Agent uważa, że klub nie przebije takiej oferty. Zawodnik myśli o wyjeździe.';}],
    ['nie','Nie ma tematu.',(p,q)=>clamp(0.2+(hasT(p,'loj')?0.5:0)+agSoft(p)*0.3,0.05,0.8),(p,q,ok)=>{if(ok){addMor(p,-2);return 'Agent przyjął odmowę.';}addMor(p,-9);relAdd(p,-6);p.wantOut=S().n;return 'Zawodnik jest rozgoryczony — chciał spróbować sił za granicą.';}]]}});
// rzadkie dodatkowe sprawy od agentów
function agForeignClub(p){const my=myCountry();const L=TEAMS.filter(t=>t&&!t.yt&&t.idx!==SAVE.team&&tmCountry(t.idx)!==my&&LG_LV[lgOf(t.idx)]===0&&(LG_ECO[lgOf(t.idx)]||0)>=0.9&&t.players&&t.players.length&&teamStrength(t)>=teamStrength(myTeam())-2);return L.length?L[Math.floor(R()*L.length)].idx:null;}
{const _ad=agDaily;agDaily=function(d){const r=_ad.apply(this,arguments);try{if(SAVE.team==null||!SAVE.world||!S())return r;const X=AG();if(X.q.length>=2||(X.last&&daysBetween(X.last,d)<18)||R()>0.06)return r;
  const t=myTeam();const avg=t.players.reduce((a,p)=>a+rating(p),0)/Math.max(1,t.players.length);const cand=[];const X2=IX();
  for(const p of t.players){if(p.jr||p.loan||p.tl||(p.agD&&daysBetween(p.agD,d)<90))continue;const sh=plShare(p);
    if(sh!=null&&(p.pl8||[]).length>=5&&sh<roleExp(p)-0.3&&rating(p)>=avg-3&&!X2.pr.some(x=>x.st==='open'&&x.pid===p.id&&x.k==='czas'))cand.push([2,{k:'min',pid:p.id,sh}]);
    if(rating(p)>=avg+3&&p.age>=23&&p.age<=31&&!(typeof ixFresh==='function'&&ixFresh(p))){const c=agForeignClub(p);if(c!=null)cand.push([1,{k:'zag',pid:p.id,club:c,w:round5k(Math.max(p.wage*1.6,wageDemand(p)*1.5))}]);}}
  if(!cand.length)return r;const tot=cand.reduce((a,c)=>a+c[0],0);let x=R()*tot,pick=cand[0][1];for(const c of cand){x-=c[0];if(x<=0){pick=c[1];break;}}const P=PLAYERS[pick.pid];if(P)P.p.agD=d;agOpen(pick);}catch(e){console.error(e);}return r;};}
// telefon do agenta: Twoi zawodnicy i zawodnicy z listy obserwowanych; jeden telefon w sprawie zawodnika na 21 dni
function agCallLeft(p){return p.agCall?Math.max(0,21-daysBetween(p.agCall,today())):0;}
function agCallDo(pid,k){const P=PLAYERS[pid];if(!P)return;const p=P.p;if(agCallLeft(p))return;p.agCall=today();const st=agStyle(p);let txt='';
  if(k==='ocz'){const w=typeof wageNeeded==='function'?wageNeeded(p):wageDemand(p);const yrs=p.age<=24?RZL('3–4 lata','3–4 years'):p.age>=31?RZL('1–2 lata','1–2 years'):RZL('2–3 lata','2–3 years');const sat=p.tm>=0&&TEAMS[p.tm]?pSat(p,TEAMS[p.tm]).v:50;
    txt=RZL(`„${p.first} oczekuje ok. ${fmtShort2(w)} rocznie, najchętniej na ${yrs}. ${sat>=60?'Dobrze mu w klubie — chce zostać.':sat>=42?'Waha się, czy zostać.':'Szczerze? Rozgląda się za czymś nowym.'}”`,`“${p.first} expects about ${fmtShort2(w)} a year, ideally for ${yrs}. ${sat>=60?'He is happy at the club and wants to stay.':sat>=42?'He is unsure whether to stay.':'Honestly? He is looking for something new.'}”`);}
  else if(k==='odej'){const want=p.wantOut===S().n||(p.tm>=0&&TEAMS[p.tm]&&pSat(p,TEAMS[p.tm]).v<42);const sui=want&&typeof ixSuitor==='function'?ixSuitor(p):null;
    txt=want?RZL(`„Nie będę ukrywał — myśli o zmianie klubu.${sui!=null?` Pyta o niego ${TEAMS[sui].name}.`:''}”`,`“I won’t hide it — he is thinking about changing clubs.${sui!=null?` ${TEAMS[sui].name} are asking about him.`:''}”`):RZL(`„Nie, ${p.first} jest zadowolony i skupia się na grze u was.”`,`“No, ${p.first} is happy and focused on playing for you.”`);}
  else if(k==='dost'){const d=willD(p);const w=typeof wageNeeded==='function'?wageNeeded(p):wageDemand(p);if(typeof addKnow==='function')addKnow(p.id,8);
    txt=RZL(`„${d>=5?`${p.first} chętnie posłucha waszej oferty.`:d>=-10?`Trzeba go będzie przekonać — liczy się projekt sportowy i pieniądze.`:`Szczerze — wasz klub nie jest teraz dla niego kierunkiem.`} Oczekiwania: ok. ${fmtShort2(w)} rocznie.${p.ce!=null?` Kontrakt ma do ${sLabel(p.ce)}.`:''}”`,`“${d>=5?`${p.first} will gladly listen to your offer.`:d>=-10?`He will need convincing — the sporting project and the money matter.`:`Honestly — your club is not a direction for him right now.`} Expectations: about ${fmtShort2(w)} a year.${p.ce!=null?` His contract runs until ${sLabel(p.ce)}.`:''}”`);}
  AG().log.unshift({d:today(),pid,k:'call',txt:`${p.last}: ${txt}`});AG().log=AG().log.slice(0,30);ui.agRes={txt:`${agName(p)} (${st[0]}): ${txt}`,pid};save();render();}
function agCallCard(){const mine=myTeam().players.filter(p=>!p.jr);const sh=(SC().short||[]).map(id=>PLAYERS[id]&&PLAYERS[id].p).filter(p=>p&&p.tm!==SAVE.team);const sel=ui.agCallP&&PLAYERS[ui.agCallP]?PLAYERS[ui.agCallP].p:null;
  const opt=p=>`<option value="${p.id}" ${sel===p?'selected':''}>${esc(p.first+' '+p.last)} (${POS_SHORT[p.pos]}${p.tm>=0&&p.tm!==SAVE.team&&TEAMS[p.tm]?', '+TEAMS[p.tm].short:p.tm<0?', wolny':''})</option>`;
  let act='';if(sel){const left=agCallLeft(sel);const mineP=sel.tm===SAVE.team;
    act=left?`<span class="small mut">${RZL(`Agent nie odbierze — dzwoniłeś niedawno (za ${left} dni).`,`The agent won’t pick up — you called recently (try again in ${left} days).`)}</span>`:mineP?`<button class="ghost sm" onclick="agCallDo('${sel.id}','ocz')">${RZL('Jakie ma oczekiwania przy nowym kontrakcie?','What does he expect from a new contract?')}</button><button class="ghost sm" onclick="agCallDo('${sel.id}','odej')">${RZL('Czy myśli o odejściu?','Is he thinking about leaving?')}</button>`
      :`<button class="ghost sm" onclick="agCallDo('${sel.id}','dost')">${RZL('Czy byłby zainteresowany przejściem do nas?','Would he be interested in joining us?')}</button>`;}
  return `<div class="card"><h2>📞 Zadzwoń do agenta${tipQ('Możesz zapytać agenta o swojego zawodnika albo o zawodnika z listy obserwowanych (Transfery → Obserwowani). Agent mówi szczerze, ale w sprawie jednego zawodnika odbierze raz na 3 tygodnie.')}</h2>
   <div class="row wrap" style="gap:8px;align-items:center"><select onchange="ui.agCallP=this.value;render()"><option value="">— wybierz zawodnika —</option><optgroup label="Moi zawodnicy">${mine.map(opt).join('')}</optgroup>${sh.length?`<optgroup label="Obserwowani">${sh.map(opt).join('')}</optgroup>`:''}</select>${act}</div>
   ${sel?`<div class="small mut" style="margin-top:6px">Agent: ${esc(agName(sel))} — ${agStyle(sel)[0]}</div>`:''}</div>`;}
{const _av=agView;agView=function(){const h=_av.apply(this,arguments);const k='<div class="card"><h2>Ostatnie rozmowy z agentami';const i=h.indexOf(k);return i<0?h+agCallCard():h.slice(0,i)+agCallCard()+h.slice(i);};}
