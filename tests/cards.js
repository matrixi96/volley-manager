const {chromium}=require(process.env.PW||'/opt/npm-tools/node_modules/playwright');
(async()=>{const G=await require('./pcpage').open();const pg=G.pg;const b={close:G.close};const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,150));});

const r=await pg.evaluate(async()=>{ui.start=false;pickTeam(lgTeams(0)[3].idx);SAVE.tut={done:1};SAVE.tips='off';let n=0,bad=[];
  for(const L of ['pl','en']){if(typeof setLang==='function')setLang(L);else LANG=L;
   for(const t of lgTeams(0).slice(0,4))for(const p of t.players){try{ui.card=p.id;ui.cTab='prof';render();n++;if(zgList(p).length&&!document.body.innerHTML.includes('zgch'))bad.push(p.last);}catch(e){bad.push(p.last+': '+e.message);}}
   ui.card=null;try{go('trening');ui.trTab='ind';render();}catch(e){bad.push('trening '+e.message);}}
  return {n,bad:bad.slice(0,5)};});
console.log(r.bad.length||errs.length?'BŁĘDY KART: '+JSON.stringify(r.bad)+' '+errs.slice(0,3).join(' | '):'Karty zawodników OK ('+r.n+')');await b.close();})();
