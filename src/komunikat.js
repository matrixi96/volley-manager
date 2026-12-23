// ================= KRÓTKI KOMUNIKAT (v328) =================
// ui.msg / ui.scMsg / ui.tmsg pokazują się tylko na niektórych ekranach. Gdy akcję wywołano gdzie indziej (np. „Sprawdź charakter” w okienku zawodnika
// w dniu meczowym), gracz nie widział żadnej odpowiedzi. Teraz taki komunikat pojawia się u góry ekranu i sam znika.
const TOAST={fresh:{},t:null,K:['msg','scMsg','tmsg','asMsg','forMsg','lnMsg','ntMsg','setLuMsg','socMsg','spMsg','sparMsg','trMsg','visMsg']};
for(const k of TOAST.K){let v=ui[k];Object.defineProperty(ui,k,{enumerable:true,configurable:true,get(){return v;},set(x){v=x;TOAST.fresh[k]=x?1:0;}});}
function toast(html,no){let el=document.getElementById('gstoast');if(!el){el=document.createElement('div');el.id='gstoast';document.body.appendChild(el);}
  el.className='gstoast'+(no?' no':'');el.innerHTML=html;el.style.animation='none';void el.offsetWidth;el.style.animation='';clearTimeout(TOAST.t);TOAST.t=setTimeout(()=>{const e=document.getElementById('gstoast');if(e)e.remove();},Math.min(9000,2600+el.textContent.length*45));}
function toastCheck(){if(ui.start)return;for(const k of TOAST.K){if(!TOAST.fresh[k])continue;TOAST.fresh[k]=0;const v=ui[k];if(!v)continue;const h=k==='msg'?String(v):esc(typeof v==='string'?v:v.t||'');if(!h)continue;
    // już widać na ekranie (na wierzchu, w oknie przeglądarki)? — wtedy bez dymka
    const d=document.createElement('div');d.innerHTML=h;const n=s=>s.replace(/\s+/g,'').slice(0,36);const W=[n(d.textContent),n(i18nStr(d.textContent))].filter(Boolean);const L=[...document.querySelectorAll('.modal,#dpov')];const root=L.length?L[L.length-1]:document.querySelector('main');
    const seen=root&&[...root.querySelectorAll('div,p,span,small,b')].some(e=>{if(e.childElementCount>4)return false;const t=e.textContent;if(t.length>600)return false;const x=t.replace(/\s+/g,'');if(!W.some(w=>x.includes(w)))return false;const r=e.getBoundingClientRect();return r.height>0&&r.bottom>70&&r.top<innerHeight-20;});if(seen)continue;
    toast(h,typeof v==='object'&&(v.ok===false||v.ok===0));}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{toastCheck();}catch(e){console.error(e);}return r;};}
{const _g=guideReset;guideReset=function(){const r=_g.apply(this,arguments);toast(LANG==='en'?'✓ Tutorials will appear again when you open each screen.':'✓ Samouczki pokażą się znowu przy otwieraniu zakładek.');return r;};}
// „Ustaw automatycznie”, gdy najsilniejszy skład już stoi: odpowiedź zamiast ciszy
{const _a=autoLu;autoLu=function(){let a='';try{a=JSON.stringify(SAVE.lineup||null);}catch(e){}const r=_a.apply(this,arguments);try{if(a===JSON.stringify(SAVE.lineup||null))toast(LANG==='en'?'✓ The strongest available line-up is already set.':'✓ Najsilniejszy dostępny skład jest już ustawiony.');}catch(e){}return r;};}
{const _w=resetWeek;resetWeek=function(){const r=_w.apply(this,arguments);toast(LANG==='en'?'✓ The default weekly plan is set.':'✓ Ustawiony domyślny plan tygodnia.');return r;};}
