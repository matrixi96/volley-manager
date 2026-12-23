// Taktyka: mocne strony i ryzyka każdej opcji, ocena opcji na najbliższego rywala, panel rywala i polecenia indywidualne w ataku
const TK_PM={
 serve:[['Mało błędów własnych','Rywal łatwo przyjmuje i gra szybko'],['Rozsądny balans','Bez wyraźnej przewagi'],['Asy i złe przyjęcia rywala','Dużo błędów w polu zagrywki']],
 dist:[['Trudno przewidzieć, kto zaatakuje','Najlepszy atakujący dostaje mniej piłek'],['Pewne piłki po każdym przyjęciu','Blok rywala szybciej się ustawia'],['Szybka piłka, blok nie zdąży','Wymaga dobrego przyjęcia'],['Najlepszy strzelec dostaje najwięcej','Łatwy do przeczytania, męczy atakującego']],
 atk:[['Zawodnicy sami dobierają uderzenie','Bez zaskoczenia'],['Więcej punktów z ataku','Więcej błędów i bloków'],['Mało błędów','Dobra asekuracja rywala łatwo broni']],
 adir:[['Każdy bije swój najlepszy kierunek','Analityk rywala to przewidzi'],['Groźny, gdy blok zamyka prostą','Blok na skos go zatrzyma'],['Groźny, gdy blok zamyka skos','Wąski cel, łatwiej o aut'],['Dobre na wysoki blok','Słabe na rywala z dobrą obroną'],['Punkty po rękach wysokiego bloku','Na niski blok łatwy aut']]};
const TK_LV=[['słabe','bad'],['przeciętne','mid'],['dobre','good']];
// średnie umiejętności wyjściowej siódemki: przyjęcie, blok, obrona, zagrywka, blok środkowych
function tkStats(t){const lu=autoLineup(t);const P=Object.values(lu).map(id=>t.players.find(p=>p.id===id)).filter(Boolean);
  const av=(L,k)=>L.length?L.reduce((a,p)=>a+(p[k]||0),0)/L.length:10;const of=ps=>P.filter(p=>ps.includes(p.pos));
  return {rec:av(of(['P','L']),'prz'),blk:av(of(['S','A','P']),'blo'),def:av(of(['P','L','R']),'obr'),srv:av(P.filter(p=>p.pos!=='L'),'zag'),mid:av(of(['S']),'blo')};}
let TK_LG=null;
function tkLeague(){const d=today()+'|'+SAVE.team+'|'+(SAVE.seasonN||0);if(TK_LG&&TK_LG.d===d)return TK_LG.v;const S=[];
  TEAMS.forEach((t,i)=>{if(t&&t.players&&t.players.length>=7&&(typeof lgOf!=='function'||lgOf(i)===lgOf(SAVE.team)))try{S.push(tkStats(t));}catch(e){}});
  const v={};for(const k of ['rec','blk','def','srv','mid']){const a=S.map(x=>x[k]);const m=a.reduce((x,y)=>x+y,0)/Math.max(1,a.length);const sd=Math.sqrt(a.reduce((x,y)=>x+(y-m)*(y-m),0)/Math.max(1,a.length))||1;v[k]=[m,sd];}
  TK_LG={d,v};return v;}
function tkLv(k,x){const L=tkLeague()[k];const z=(x-L[0])/L[1];return z<=-0.6?0:z>=0.6?2:1;}
function tkOpp(){try{const c=myNext();if(!c||c.kind==='nt')return null;const oi=c.h===SAVE.team?c.a:c.h;const t=TEAMS[oi];if(!t||!t.players)return null;
  const s=tkStats(t);const lv={};for(const k in s)lv[k]=tkLv(k,s[k]);return {oi,t,s,lv};}catch(e){return null;}}
// 1 = pasuje na rywala, -1 = ryzykowne na tego rywala, 0 = bez znaczenia
function tkFit(k,i,o){if(!o)return [0,''];const L=o.lv;const my=tkStats(myTeam());
  if(k==='serve'){if(i===2&&L.rec===0)return [1,'rywal słabo przyjmuje'];if(i===2&&L.rec===2)return [-1,'rywal świetnie przyjmuje'];if(i===0&&L.rec===2)return [1,'na dobre przyjęcie nie warto ryzykować'];if(i===0&&L.rec===0)return [-1,'oddajesz łatwe przyjęcie słabej linii'];}
  if(k==='dist'){if(i===2&&L.mid===0)return [1,'środkowi rywala słabo blokują'];if(i===2&&L.mid===2)return [-1,'mocny blok środkowych rywala'];if(i===1&&L.mid===2)return [1,'omija mocny środek rywala'];
    if(i===3){const lu=myLineup(),t=myTeam();const P=Object.values(lu).map(id=>t.players.find(p=>p.id===id)).filter(p=>p&&p.pos!=='L');const b=P.slice().sort((a,b)=>b.ata-a.ata)[0];if(b&&b.pos==='A')return [1,'atakujący to nasz najlepszy strzelec'];if(b)return [-1,'nasz najlepszy strzelec gra na innej pozycji'];}}
  if(k==='atk'){if(i===1&&L.def===0)return [1,'rywal słabo broni'];if(i===1&&L.blk===2)return [-1,'wysoki blok rywala'];if(i===2&&L.def===2)return [-1,'rywal dobrze broni'];if(i===2&&L.blk===2&&L.def===0)return [1,'wysoki blok, słaba obrona'];}
  if(k==='adir'){if((i===4||i===3)&&L.blk===2)return [1,'wysoki blok rywala'];if(i===4&&L.blk===0)return [-1,'niski blok rywala'];if(i===3&&L.def===2)return [-1,'rywal dobrze broni'];}
  return [0,''];}
famTag=function(k,i){const pm=TK_PM[k]&&TK_PM[k][i];if(!pm)return '';const [f,w]=tkFit(k,i,tkOpp());
  return `<span class="tkpm"><span class="good">+ ${esc(_t(pm[0]))}</span><span class="bad">− ${esc(_t(pm[1]))}</span>${f?`<span class="tkfit ${f>0?'ok':'no'}">${f>0?'✓ '+esc(_t('na tego rywala')):'⚠ '+esc(_t('ryzyko na tego rywala'))}: ${esc(_t(w))}</span>`:''}</span>`;};
function tkOppCard(){const o=tkOpp();if(!o)return '';const N=[['rec','Przyjęcie'],['blk','Blok'],['def','Obrona'],['srv','Zagrywka']];
  let tips=[];try{tips=(preTips(o.oi)||[]).filter(x=>x.btn).slice(0,3);}catch(e){}
  return `<div class="card tkopp"><div class="row wrap" style="gap:14px;align-items:center"><div><small class="mut">${_t('TAKTYKA NA RYWALA')}</small><div style="font-weight:700;font-size:16px">${teamCrest(o.oi,20)} ${esc(o.t.name)}</div></div>
   ${N.map(([k,l])=>{const v=TK_LV[o.lv[k]];return `<div class="tkm"><small>${_t(l)}</small><b class="${v[1]}">${_t(v[0])}</b></div>`;}).join('')}</div>
   ${tips.length?`<div class="tktips">${tips.map(x=>`<div class="tktip"><span class="asg">${esc(x.g)}</span><span style="flex:1"><b>${esc(x.t)}</b> <span class="small mut">${esc(x.why)}</span></span>${x.on?`<span class="good small" style="white-space:nowrap">✓ ${LANG==='en'?'applied':'zastosowane'}</span>`:`<button class="btn sm" onclick="${x.act}">${esc(x.btn)}</button>`}</div>`).join('')}</div>`:`<div class="small mut" style="margin-top:8px">${_t('Nasza taktyka pasuje do tego rywala.')}</div>`}
   <div class="small mut" style="margin-top:6px">${_t('Oceny na tle ligi. Przy każdej opcji niżej widać, czy pasuje na tego rywala.')}</div></div>`;}
// polecenia indywidualne w ataku
function tkAtkPHtml(t){const tm=myTeam(),lu=myLineup();const P=Object.values(lu).map(id=>tm.players.find(p=>p.id===id)).filter(p=>p&&p.pos!=='L'&&p.pos!=='R');const AP=t.atkP||{};
  const sel=(id,k,opts,cur)=>`<select onchange="tkSetP('${id}','${k}',this.value)"><option value="" ${cur==null?'selected':''}>${_t('jak strefa')}</option>${opts.map((o,i)=>`<option value="${i}" ${cur===i?'selected':''}>${esc(o[0])}</option>`).join('')}</select>`;
  return `<div class="card"><h2>${_t('Polecenia indywidualne')}${tipQ('Styl i kierunek ataku dla konkretnego zawodnika. Mają pierwszeństwo przed ustawieniem strefy i ogólnym. Zawodnik z niską koncentracją i słabym posłuszeństwem czasem zagra po swojemu.')}</h2>
   <div class="azg tkap"><div class="azh"></div><div class="azh">${_t('Styl ataku')}</div><div class="azh">${_t('Kierunek')}</div>${P.map(p=>{const c=AP[p.id]||{};const set=c.atk!=null||c.adir!=null;
     return `<div class="azn"><b>${esc(p.first[0])}. ${esc(p.last)}</b>${set?' <span class="good">●</span>':''}<small class="mut">${esc(POS_NAMES[p.pos])} · ${_t('atak')} ${p.ata} · ${_t('kiwka')} ${p.kiw??'—'}</small></div><div>${sel(p.id,'atk',ATK_OPT,c.atk)}</div><div>${sel(p.id,'adir',ADIR_OPT,c.adir)}</div>`;}).join('')}</div>
   ${Object.keys(AP).length?`<div style="margin-top:8px"><button class="link" onclick="tkClearP()">${_t('Wyczyść polecenia')}</button></div>`:''}</div>`;}
function tkSync(){const t=myTac();if(ui.match&&!ui.match.over)ui.match.sides[0].tactics.atkP=JSON.parse(JSON.stringify(t.atkP||{}));save();render();}
function tkSetP(id,k,v){const t=myTac();t.atkP=t.atkP||{};const key=/^\d+$/.test(id)?+id:id;const c=Object.assign({},t.atkP[key]);if(v===''||v==null)delete c[k];else c[k]=+v;if(Object.keys(c).length)t.atkP[key]=c;else delete t.atkP[key];tkSync();}
function tkClearP(){myTac().atkP={};tkSync();}
{const _tv=tacticsView;tacticsView=function(){let h=_tv();const g=ui.tacG||'srv';
  const i=h.indexOf('</div></div>');// koniec karty z zakładkami grup
  const opp=tkOppCard();if(opp&&i>=0)h=h.slice(0,i+12)+opp+h.slice(i+12);
  if(g==='atk'){const j=h.lastIndexOf('<p class="mut small">');const add=tkAtkPHtml(myTac());h=j>=0?h.slice(0,j)+add+h.slice(j):h+add;}
  return h;};}
// znaczniki „pasuje / ryzyko” także na przyciskach rodzaju i kierunku ataku
{const _ah=atkTacHtml;atkTacHtml=function(t){let h=_ah(t);const o=tkOpp();if(!o)return h;
  return h.replace(/onclick="tacSet\('(atk|adir)',(\d+)\)"([^>]*)>([^<]*)<\/button>/g,(m,k,i,a,l)=>{const [f]=tkFit(k,+i,o);return f?`onclick="tacSet('${k}',${i})"${a}>${l} <span class="${f>0?'good':'tkw'}">${f>0?'✓':'⚠'}</span></button>`:m;});};}

// ---- liderzy ataku: do kogo rozgrywający gra najczęściej (opcja 1 i opcja 2), osobno gdy atakujący jest w pierwszej i w drugiej linii ----
function leadCands(){const t=myTeam();const lu=myLineup();const ids=Object.entries(lu).filter(([k,v])=>v&&k!=='L').map(([k,v])=>v);
  return ids.map(id=>t.players.find(p=>p.id===id)).filter(p=>p&&p.pos!=='R'&&p.pos!=='L').sort((a,b)=>(b.ata||0)-(a.ata||0));}
function leadHtml(tc){const L=tc.lead||{};const C=leadCands();const opt=(cur,ex)=>`<option value="">— ${LANG==='en'?'none':'brak'} —</option>`+C.filter(p=>p.id===cur||p.id!==ex).map(p=>`<option value="${p.id}" ${p.id===cur?'selected':''}>${esc(p.last)} (${POS_SHORT[p.pos]} · ${LANG==='en'?'attack':'atak'} ${p.ata})</option>`).join('');
  const row=(k,lab,hint)=>{const v=L[k]||[];return `<div class="ldrow"><div><b>${lab}</b><small class="mut">${hint}</small></div>
    <label class="small"><span>${LANG==='en'?'Option 1':'Opcja 1'}</span><select onchange="setLead('${k}',0,this.value)">${opt(v[0],v[1])}</select></label>
    <label class="small"><span>${LANG==='en'?'Option 2':'Opcja 2'}</span><select onchange="setLead('${k}',1,this.value)">${opt(v[1],v[0])}</select></label></div>`;};
  return `<div class="card"><h2>${LANG==='en'?'Attack leaders':'Liderzy w ataku'}${tipQ(LANG==='en'?'Who the setter looks for first. Option 1 gets clearly more balls, option 2 a little more. The choice depends on where the opposite is: in the front row (three attackers at the net) or in the back row (the opposite attacks from behind the 3 m line).':'Do kogo rozgrywający gra w pierwszej kolejności. Opcja 1 dostaje wyraźnie więcej piłek, opcja 2 trochę więcej. Wybór zależy od tego, gdzie jest atakujący: w pierwszej linii (trzech atakujących pod siatką) albo w drugiej (atakujący gra z drugiej linii).')}</h2>
   ${row('f',LANG==='en'?'Opposite in the front row':'Atakujący w pierwszej linii',LANG==='en'?'three attackers at the net':'trzech atakujących pod siatką')}${row('b',LANG==='en'?'Opposite in the back row':'Atakujący w drugiej linii',LANG==='en'?'the opposite attacks from the back row':'atakujący gra z drugiej linii')}
   <p class="small mut" style="margin:8px 0 0">${LANG==='en'?'The more predictable the setting, the easier it is for the opponent to read the block — choose leaders who finish best.':'Im bardziej przewidywalne rozegranie, tym łatwiej rywalowi ustawić blok — wybieraj tych, którzy kończą najlepiej.'} ${LANG==='en'?'Only players in the starting line-up are listed.':'Na liście są zawodnicy z wyjściowego składu.'}</p></div>`;}
function setLead(k,i,id){const t=myTac();const L=Object.assign({f:[],b:[]},t.lead||{});const a=(L[k]||[]).slice();a[i]=id||null;if(a[0]&&a[0]===a[1])a[1]=null;L[k]=a;t.lead=L;save();if(ui.match&&!ui.match.over)ui.match.sides[0].tactics.lead=L;render();}
