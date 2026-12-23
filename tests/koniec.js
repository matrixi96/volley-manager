// koniec sezonu nie może blokować kalendarza: na dniu zakończenia i 5 dni wokół niego „Następny dzień” i „Dalej” przesuwają datę o dokładnie jeden dzień; potem czas dochodzi do 1 czerwca
// xvfb-run -a node tests/koniec.js
const G0=require('./pcpage');
(async()=>{const G=await G0.open();const pg=G.pg;pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,200)));
 const r=await pg.evaluate(()=>{let a=5;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
  const L=[];console.error=(...x)=>{const e=x[0];if(L.length<10)L.push(e&&e.stack?e.stack.slice(0,300):String(e));};
  ui.start=false;window.BLK_OFF=true;pickTeam(3);SAVE.coach={first:'A',last:'B',exp:'zaw',rep:45,attrs:{tak:12,tre:12,mlo:12,neg:12,mot:12,opa:12,det:12,aut:12},face:'c1',hist:[],trophies:[],seasons:1,dob:'1985-03-03',joined:today()};SAVE.tips='off';
  try{localStorage.setItem('vm_dp','off');}catch(e){}
  let g=0;while(g++<900&&!(S().phase==='end'&&today()>=S().endDate)){SAVE.fired=null;const c=myNext(),e=nextEvent();if(c&&e&&e.d<=today()){simNext();ui.match=null;ui.view=null;ui.pm=null;}else{if(S().phase==='off')ui.confirm='start';nextDay();}}
  const out=[['stan',S().phase,today(),'endDate',S().endDate]];
  let bad=0;for(const old of ['run','off'])for(const fn of ['nextDay','nextAction'])for(let k=-2;k<=3;k++){localStorage.setItem('vm_dp',old);const d0=addDays(S().endDate,k);SAVE.date=d0;ui.msg=null;SAVE._plKey=null;go('home');window[fn]();const okno=!!document.getElementById('dpov');dpClose();if(okno!==(old==='run')&&!/^mail:/.test(DP.last||''))out.push(['uwaga: okno',old,fn,d0,okno]);
    const mail=/^mail:/.test(DP.last||'')&&ui.tab==='poczta';/* nowa sprawa do decyzji otwiera pocztę */DP.last=null;
    if(today()!==addDays(d0,1)||!(ui.tab==='home'||mail)||document.getElementById('dpov')||/mecz/.test(ui.msg||'')){bad++;out.push(['ŹLE',fn,d0,today(),ui.tab,ui.msg]);}}
  SAVE.date=S().endDate;const n0=S().n;let c=0;localStorage.setItem('vm_dp','off');while(S().n===n0&&c++<120)nextAction();out.push(['nowy sezon po',c,'kliknięciach',today(),S().phase,ui.msg||'']);if(S().phase!=='off')bad++;
  // awaria jednej czynności dnia nie może zatrzymać kalendarza
  const cb=checkBuild;checkBuild=function(){throw new Error('test');};const d1=today();nextDay();checkBuild=cb;if(today()===d1){bad++;out.push(['ŹLE: błąd w dniu blokuje kalendarz']);}
  out.push([bad?'BŁĘDY: '+bad:'KONIEC SEZONU OK']);
  return {out,L};});
 console.log(r.out.map(x=>x.join(' ')).join('\n'),'\n',r.L);await G.close();})();
