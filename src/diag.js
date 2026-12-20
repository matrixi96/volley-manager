// ---------- DIAGNOSTYKA MECZU: oś czasu ostatnich akcji (trafia do „Zgłoś błąd” → dane techniczne) ----------
// Zapisuje tylko zdarzenia meczu: start akcji, gwizdki, start animacji 3D, lądowanie piłki, zmianę wyniku na tablicy, koniec akcji.
const MTL={L:[],t0:0,n:0,top:''};
function mtl(e,x){try{const now=performance.now();if(e==='AKCJA'){MTL.t0=now;MTL.n++;}const m=ui.match;let v3=null;try{const M=typeof V3D!=='undefined'&&V3D.mod;if(M&&M.busy()&&M.debugInfo)v3=+M.debugInfo('_').vn.toFixed(2);}catch(_){}
  MTL.L.push(`#${MTL.n} ${String(Math.round(now-MTL.t0)).padStart(6)}ms ${e}${x!=null?' '+x:''}${v3!=null?' [3D '+v3+'s]':''}${m?` (an:${m.animating?1:0} pre:${m._pre?1:0} pauza:${m.paused?1:0})`:''}`);if(MTL.L.length>70)MTL.L.splice(0,MTL.L.length-70);}catch(_){}}
function mtlTop(src){try{const t=[...document.querySelectorAll('.fmtop .fmpt')].map(x=>x.textContent).join(':');if(t&&t!==MTL.top){MTL.top=t;mtl('TABLICA '+t,src);}}catch(_){}}
{const _t=tick;tick=function(){const m=ui.match;const was=m&&m.animating;const sc=m?m.score.join(':'):'';const r=_t.apply(this,arguments);try{if(m&&!was&&m.animating){MTL.an=true;mtl('AKCJA',`${sc} → ${m.score.join(':')}`);}}catch(_){}return r;};}
{const _w=sndWhistle;sndWhistle=function(g){mtl(g>=0.36?'GWIZDEK (koniec)':'GWIZDEK (zagrywka)');return _w.apply(this,arguments);};}
{const _l=sndLand;sndLand=function(Q){if(Q&&!Q.ended)mtl('LĄDOWANIE',Q.end!=null?'plan '+Q.end.toFixed(2)+'s':'');const r=_l.apply(this,arguments);mtlTop('lądowanie');return r;};}
{const _d=sndDone;sndDone=function(){mtl('KONIEC 3D');return _d.apply(this,arguments);};}
{const _p=sndPh;sndPh=function(ph){const Q=SND.q;if(Q&&!Q.go)mtl('START 3D',ph);return _p.apply(this,arguments);};}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{const m=ui.match;if(m&&ui.tab==='mecz'){if(MTL.an&&!m.animating)mtl('KONIEC AKCJI');MTL.an=!!m.animating;mtlTop('render');}}catch(_){}return r;};}
{const _sp=sndPoint;sndPoint=function(){mtl('DŹWIĘK PUNKTU (bez animacji)');return _sp.apply(this,arguments);};}
{const _bt=bugTech;bugTech=function(){const s=_bt.apply(this,arguments);return MTL.L.length?s+'\nOś czasu meczu (ostatnie akcje):\n'+MTL.L.slice(-40).map(x=>'  '+x).join('\n'):s;};}
