// ================= STRAŻ PRZYCISKÓW (bezpieczeństwo) =================
// Przyciski w HTML-u mają polecenie w atrybucie data-onclick (data-onchange, data-oninput…). Przeglądarka NIE wykonuje go jako kodu
// (polityka CSP nie zezwala na skrypty w atrybutach). Polecenie czyta ten moduł i wykonuje tylko wtedy, gdy:
//  1) ma dokładnie taki kształt jak w źródłach gry — zmieniać się mogą wyłącznie liczby i teksty (HT, lista tworzona przez build.py), albo
//  2) jest prostym ciągiem: funkcjaGry('tekst',1); ui.pole='x'; — z funkcją istniejącą w grze (HF, też z build.py).
// Dzięki temu tekst z cudzego zapisu gry (nazwa klubu, zawodnika…) nigdy nie stanie się programem.
const HF=new Set(/*HFUNCS*/[]);
const HT={/*HSHAPES*/};
const H_BAD=/^(?:__proto__|constructor|prototype)$/;
// rozbiór polecenia na części: teksty i liczby → V (wartości osobno), reszta bez zmian; null = niedozwolony znak
function hTok(s){const T=[],v=[];let i=0;const n=s.length;const op=()=>{const p=T[T.length-1];return p==null||/^(?:[(,=?:;{[+!<>*/%-]|&&|\|\||===?|!==?|=>|[<>]=|return)$/.test(p);};
  while(i<n){const c=s[i];if(/\s/.test(c)){i++;continue;}
    if(c==="'"||c==='"'){let j=i+1,x='';for(;;){if(j>=n)return null;const d=s[j];if(d===c)break;if(d==='\\'){const e=s[j+1];const M={n:'\n',t:'\t',"'":"'",'"':'"','\\':'\\'};if(!(e in M))return null;x+=M[e];j+=2;continue;}if(d==='\n')return null;x+=d;j++;}
      if(H_BAD.test(x))return null;T.push('V');v.push(x);i=j+1;continue;}
    let m=/^\d+(?:\.\d+)?(?:e[+-]?\d+)?|^\.\d+/i.exec(s.slice(i,i+40));
    if(m){let k=+m[0];if(T[T.length-1]==='-'){T.pop();if(op())k=-k;else T.push('-');}T.push('V');v.push(k);i+=m[0].length;if(/[\w$]/.test(s[i]||''))return null;continue;}
    m=/^[A-Za-z_$][\w$]*/.exec(s.slice(i,i+80));
    if(m){const w=m[0];i+=w.length;if(w==='true'||w==='false'||w==='null'||w==='undefined'){T.push('V');v.push(w==='true'?true:w==='false'?false:w==='null'?null:undefined);}else T.push(w);continue;}
    m=/^(?:===|!==|=>|==|!=|<=|>=|&&|\|\||\+\+|--|\+=|-=|[()[\]{}.,;:?=<>!+\-*/%])/.exec(s.slice(i,i+3));if(!m||s.startsWith('//',i)||s.startsWith('/*',i))return null;T.push(m[0]);i+=m[0].length;}
  return {T,v};}
// droga 2: proste ciągi wywołań i ustawień ekranu (ui.…)
function hSimple(T,v){let i=0,vi=0;const ok=t=>T[i]===t?(i++,true):false;const id=()=>/^[A-Za-z_$][\w$]*$/.test(T[i]||'')&&T[i]!=='V'?T[i++]:null;
  const val=()=>{if(ok('V')){const x=v[vi++];return ()=>x;}if(ok('event'))return (el,ev)=>ev;const num=ok('+');if(ok('this')){if(!ok('.'))return num?null:el=>el;const k=id();if(k!=='value'&&k!=='checked')return null;return num?el=>+el[k]:el=>el[k];}return null;};
  const block=end=>{const L=[];for(;;){while(ok(';'));if(i>=T.length||T[i]===end)return L;const f=stmt();if(!f)return null;L.push(f);if(i<T.length&&T[i]!==end&&T[i]!==';')return null;}};
  const stmt=()=>{
    if(ok('if')){for(const t of ['(','event','.','target','===','this',')'])if(!ok(t))return null;let L;if(ok('{')){L=block('}');if(!L||!ok('}'))return null;}else{const f=stmt();if(!f)return null;L=[f];}
      return (el,ev)=>{if(ev.target===el)for(const f of L)f(el,ev);};}
    if(ok('event')){if(!ok('.'))return null;const k=id();if((k!=='stopPropagation'&&k!=='preventDefault')||!ok('(')||!ok(')'))return null;return (el,ev)=>ev[k]();}
    const w=id();if(!w)return null;
    if(w==='ui'&&T[i]==='.'){const P=[];while(ok('.')){const k=id();if(!k||H_BAD.test(k))return null;P.push(k);}if(!ok('='))return null;const x=val();if(!x)return null;
      return (el,ev)=>{let o=ui;for(let k=0;k<P.length-1;k++){o=Object.prototype.hasOwnProperty.call(o,P[k])?o[P[k]]:null;if(o==null||typeof o!=='object')return;}o[P[P.length-1]]=x(el,ev);};}
    if(!HF.has(w)||!ok('('))return null;const A=[];if(!ok(')')){for(;;){const x=val();if(!x)return null;A.push(x);if(ok(')'))break;if(!ok(','))return null;}}
    return (el,ev)=>{const f=window[w];if(typeof f==='function')f.apply(null,A.map(x=>x(el,ev)));};};
  const L=block(null);return L&&i>=T.length?(el,ev)=>{for(const f of L)f(el,ev);}:null;}
// polecenie → funkcja(element, zdarzenie) albo null, gdy niedozwolone
const HC=new Map();
function hGet(code){let f=HC.get(code);if(f!==undefined)return f;f=null;
  if(code.length<4000){const r=hTok(code);if(r){while(r.T[r.T.length-1]===';')r.T.pop();const k=r.T.join(' ');if(!k)f=()=>{};else if(Object.prototype.hasOwnProperty.call(HT,k)){const g=HT[k],v=r.v;f=(el,ev)=>{g.call(el,ev,v);};}else f=hSimple(r.T,r.v);}}
  if(HC.size>4000)HC.clear();HC.set(code,f);return f;}
const HX={blocked:0};
function hRun(el,ev,code){const f=hGet(code);if(!f){HX.blocked++;console.error('Zablokowane polecenie przycisku: '+code.slice(0,160));return;}
  // funkcje gry mogą pytać zdarzenie o element, na którym jest polecenie (currentTarget), tak jak przy zwykłym przycisku
  try{Object.defineProperty(ev,'currentTarget',{value:el,configurable:true});}catch(e){}
  try{f(el,ev);}catch(e){if(window.reportError)window.reportError(e);else console.error(e);}
  try{delete ev.currentTarget;}catch(e){}}
if(typeof document!=='undefined'&&document.addEventListener){
  // zdarzenia, które „wędrują w górę” strony: kolejność i stopPropagation() jak przy zwykłych przyciskach
  for(const t of ['click','change','input','dragstart','dragover','dragleave','drop'])document.addEventListener(t,ev=>{const a='data-on'+t;for(const el of ev.composedPath()){if(el===document)break;if(!el.getAttribute)continue;const c=el.getAttribute(a);if(c!=null){if(t==='click'&&el.disabled)return;hRun(el,ev,c);}if(ev.cancelBubble)break;}});
  for(const t of ['focus','error'])document.addEventListener(t,ev=>{const el=ev.target;const c=el&&el.getAttribute?el.getAttribute('data-on'+t):null;if(c!=null)hRun(el,ev,c);},true);
}
