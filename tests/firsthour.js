// Pierwsza godzina gry oczami nowego gracza: od ekranu startowego przez tworzenie trenera, wybór klubu,
// po pierwszy miesiąc — klikając prawdziwe przyciski („ROZPOCZNIJ NOWĄ GRĘ”, „Dalej”, „GRAJ MECZ”…), z domyślnymi
// ustawieniami (samouczek włączony). Zrzut po każdym kroku: tests/out/first/NN_opis.jpg + lista kroków w konsoli.
// Uruchom: node tests/firsthour.js [liczba kroków po wyborze klubu, domyślnie 30]
const path=require('path'),fs=require('fs');
let chromium;try{({chromium}=require('playwright'));}catch(e){({chromium}=require('/opt/npm-tools/node_modules/playwright'));}
const STEPS=+process.argv[2]||30;const FILE='file://'+path.resolve(__dirname,'..','index.html');
const OUT=path.join(__dirname,'out','first');fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});
  const pg=await b.newPage({viewport:{width:1440,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.text().startsWith('UTKNELO'))console.log(m.text());});
  await pg.goto(FILE);await pg.waitForFunction(()=>window.vmReady,null,{timeout:15000});await pg.waitForTimeout(600);
  let n=0;const log=[];
  const shot=async(name,full)=>{n++;const f=`${String(n).padStart(2,'0')}_${name}.jpg`;await pg.screenshot({path:path.join(OUT,f),type:'jpeg',quality:72,fullPage:!!full});
    const info=await pg.evaluate(()=>{const s=typeof S==='function'&&SAVE&&SAVE.team!=null?S():null;return {d:s?today():'',tab:ui.tab,ph:s?s.phase:'',msg:(document.querySelector('.card.msg,.tmsg')||{}).innerText||''};});
    log.push(`${f}  ${info.d} ${info.ph||''} [${info.tab}] ${info.msg.slice(0,90).replace(/\s+/g,' ')}`);};
  const click=async sel=>{const el=await pg.$(sel);if(!el)return false;await el.click();await pg.waitForTimeout(250);return true;};
  await shot('ekran_startowy');
  await pg.click('button.smbig');await pg.waitForTimeout(300);await shot('ladowanie');await pg.waitForSelector('#ccf',{timeout:60000});await pg.waitForTimeout(300);await shot('tworzenie_trenera',true);
  await pg.fill('#ccf','Marek');await pg.fill('#ccl','Nowicjusz');
  await pg.click('button:has-text("Rozdaj losowo")');await pg.waitForTimeout(200);await pg.evaluate(()=>ccNext());await pg.waitForTimeout(300);await shot('swiat_gry',true);
  await pg.evaluate(()=>stWorldNext());await pg.waitForSelector('.teamcard',{timeout:60000});await pg.waitForTimeout(300);await shot('wybor_klubu',true);
  // nowy gracz zwykle wybiera klub, którym może: pierwszy niezablokowany w 1. Lidze
  await pg.evaluate(()=>{const bs=[...document.querySelectorAll('.teamcard:not(.locked):not(.foundcard)')];const pick=bs[Math.min(4,bs.length-1)];pick.click();});await pg.waitForFunction(()=>SAVE&&SAVE.team!=null,null,{timeout:60000});await pg.waitForTimeout(1500);
  await shot('pierwszy_ekran',true);
  if(await pg.$('button:has-text("Tak, podpowiadaj")')){await pg.click('button:has-text("Tak, podpowiadaj")');await pg.waitForTimeout(300);await shot('po_wyborze_podpowiedzi',true);}
  for(let k=0;k<STEPS;k++){
    // jeśli coś blokuje, nowy gracz otwiera pocztę i odpowiada pierwszym sensownym przyciskiem
    const st=await pg.evaluate(()=>{const L=typeof blkPending==='function'?blkPending():[];return {blk:L.length,t:L[0]&&L[0].t,live:!!(typeof liveMatch==='function'&&liveMatch())};});
    if(st.blk){await pg.evaluate(()=>{const m=blkPending()[0];ui.tab='poczta';mailOpen(m.id);render();});await pg.waitForTimeout(250);await shot('decyzja',true);
      await pg.evaluate(()=>{const m=blkPending()[0];if(!m)return;const box=document.createElement('div');box.innerHTML=mailBodyHtml(m);document.body.appendChild(box);box.style.display='none';const bs=[...box.querySelectorAll('button[onclick]')].filter(x=>!/go\(|openCard/.test(x.getAttribute('onclick')));window.__A=window.__A||{};const k=window.__A[m.id]=(window.__A[m.id]||0)+1;if(k>6){console.log('UTKNELO '+m.t+' :: '+bs.map(b=>b.textContent.trim()).join(' | '));mailDone(m.id);}else if(bs.length)bs[(k-1)%bs.length].click();else mailDone(m.id);box.remove();render();});continue;}
    const pm=await pg.evaluate(()=>ui.pm?ui.pm.step:0);
    if(pm){await shot('dzien_meczowy_krok'+pm,true);await pg.evaluate(()=>{if(ui.pm.step<3)pmNext();else if(!ui.pm.res)pmTalk('calm');else playNext();});await pg.waitForTimeout(300);continue;}
    if(st.live){await pg.evaluate(()=>{const m=ui.match;m.quick=true;while(!m.over)doRally(m);ui.view='post';render();});await pg.waitForTimeout(300);await shot('po_meczu',true);await pg.evaluate(()=>{ui.match=null;ui.view=null;ui.pm=null;go('home');});continue;}
    if(await pg.$('.modal')){await shot('okno',true);await pg.evaluate(()=>{const b=document.querySelector('.modal .btn')||document.querySelector('.modal button');if(b)b.click();});await pg.waitForTimeout(300);if(await pg.$('.modal'))await pg.evaluate(()=>{document.querySelectorAll('.modal').forEach(m=>m.remove());});}
    await pg.click('button.tplay');// „Dalej” / „Graj mecz” — dni lecą same aż do zdarzenia
    await pg.waitForFunction(()=>typeof DP==='undefined'||!DP.run,null,{timeout:60000}).catch(()=>{});await pg.waitForTimeout(400);
    const lab=await pg.evaluate(()=>ui.match?'mecz':ui.tab);await shot('krok_'+lab,true);
    const d=await pg.evaluate(()=>today());if(d>='2026-10-10')break;}
  fs.writeFileSync(path.join(OUT,'kroki.txt'),log.join('\n'));console.log(log.join('\n'));if(errs.length)console.log('BŁĘDY JS:',[...new Set(errs)].join(' | '));
  await b.close();})();
