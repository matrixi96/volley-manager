// v270: stałe identyfikatory w SVG (twarze, herby, stroje). Każde rysowanie dawało nowy id przycięcia (clip-path),
// a przeglądarka pamiętała każdy z nich — przy codziennym odświeżaniu ekranu pamięć rosła o setki MB na sezon.
// Id wyliczany z treści rysunku: ten sam rysunek = ten sam id, liczba id nie rośnie.
function svgIdFix(h,re,pre){if(typeof h!=='string')return h;const m=h.match(re);if(!m)return h;const U=m[0];return h.split(U).join(pre+strSeed(h.split(U).join('#')).toString(36));}
{const _f=faceSvg;faceSvg=function(){return svgIdFix(_f.apply(this,arguments),/f\d+_\d+/,'fx');};}
if(typeof crestSvg==='function'){const _c=crestSvg;crestSvg=function(){return svgIdFix(_c.apply(this,arguments),/cr\d+/,'cx');};}
if(typeof kitSvg==='function'){const _k=kitSvg;kitSvg=function(){return svgIdFix(_k.apply(this,arguments),/kt\d+/,'kx');};}
if(typeof jersey==='function'){const _j=jersey;jersey=function(){return svgIdFix(_j.apply(this,arguments),/jk\d+/,'jx');};}
