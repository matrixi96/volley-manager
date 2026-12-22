// ===== Świat: kraje, ligi zagraniczne, narodowości zawodników =====
// Ligi: 0–2 Polska (Ekstraliga, 1. Liga, 2. Liga), 3–4 Niemcy, 5–6 Włochy, 7–8 Turcja, 9–10 Japonia, 11–12 Brazylia, 13–14 Francja, 15–16 Belgia, 17–18 Iran, 19–20 Czechy.
// Nazwy klubów i zawodnicy są fikcyjni (prawdziwe miasta).
const COUNTRIES={PL:{n:'Polska',gen:'Polski',fl:'🇵🇱',lgs:[0,1,2],cup:'Puchar Polski'},DE:{n:'Niemcy',gen:'Niemiec',fl:'🇩🇪',lgs:[3,4],cup:'Puchar Niemiec'},
  IT:{n:'Włochy',gen:'Włoch',fl:'🇮🇹',lgs:[5,6],cup:'Puchar Włoch'},TR:{n:'Turcja',gen:'Turcji',fl:'🇹🇷',lgs:[7,8],cup:'Puchar Turcji'}};
const CTRY=['PL','DE','IT','TR'];
LG_N=['Ekstraliga','1. Liga','2. Liga','Meisterliga','Aufstiegsliga','Lega Oro','Lega Argento','Boğaziçi Ligi','1. Lig'];
LG_SHORT=['EL','1L','2L','ML','AL','LO','LAR','BL','1LG'];
LG_ECO=[1,0.45,0.2,0.55,0.18,1.15,0.4,1.1,0.3];
LG_PRIZE=[1,0.3,0.1,0.5,0.08,1.1,0.25,1,0.15];
LG_REP=[[95,7],[50,3],[30,2],[72,4],[30,2],[98,6],[48,3],[92,6],[36,2]];
const LG_C=['PL','PL','PL','DE','DE','IT','IT','TR','TR'],LG_LV=[0,1,2,0,1,0,1,0,1];
const LG_GEN=['Ekstraligi','1. Ligi','2. Ligi','Meisterligi','Aufstiegsligi','Lega Oro','Lega Argento','Boğaziçi Ligi','1. Lig'];
const LG_LOC=['Ekstralidze','1. Lidze','2. Lidze','Meisterlidze','Aufstiegslidze','Lega Oro','Lega Argento','Boğaziçi Ligi','1. Lig'];
function lgCountry(l){return LG_C[l]||'PL';}
function tmCountry(ti){return lgCountry(lgOf(ti));}
function lgUp(l){const c=COUNTRIES[lgCountry(l)].lgs;const i=c.indexOf(l);return i>0?c[i-1]:null;}
function lgDown(l){const c=COUNTRIES[lgCountry(l)].lgs;const i=c.indexOf(l);return i>=0&&i<c.length-1?c[i+1]:null;}
// ile szczebli wyżej gra liga „his” od ligi „mine” (w jednym kraju: poziomy; między krajami: z renomy lig, ok. 40 pkt na szczebel)
function lgGap(mine,his){if(lgCountry(mine)===lgCountry(his))return LG_LV[mine]-LG_LV[his];return Math.round(((LG_REP[his]||[50])[0]-(LG_REP[mine]||[50])[0])/40);}
function lgFull(l){const c=COUNTRIES[lgCountry(l)];return `${c.fl} ${LG_N[l]}`;}
function allLgs(){return LG_N.map((_,i)=>i);}
// ---- narodowości ----
const NAT={
 PL:['Polska','🇵🇱',null,null],
 DE:['Niemcy','🇩🇪',['Lukas','Jonas','Leon','Felix','Tim','Moritz','Paul','Niklas','Jan','Florian','Tobias','Simon','Erik','Julian','Max','Christian','Johannes','Fabian'],['Müller','Schmidt','Schneider','Fischer','Weber','Meyer','Wagner','Becker','Schulz','Hoffmann','Koch','Richter','Klein','Wolf','Neumann','Schwarz','Krüger','Hartmann','Lange','Brandt','Vogel','Krause','Lehmann']],
 IT:['Włochy','🇮🇹',['Alessandro','Matteo','Lorenzo','Simone','Luca','Giovanni','Riccardo','Federico','Davide','Marco','Andrea','Fabio','Daniele','Gabriele','Tommaso','Filippo','Nicola','Stefano'],['Rossi','Bianchi','Romano','Colombo','Ricci','Marino','Greco','Bruno','Gallo','Conti','De Luca','Costa','Giordano','Mancini','Rizzo','Lombardi','Moretti','Barbieri','Fontana','Santoro','Ferrari','Esposito','Russo']],
 TR:['Turcja','🇹🇷',['Mert','Emre','Burak','Can','Efe','Kaan','Arda','Yiğit','Berkay','Doğukan','Oğuzhan','Murat','Serhat','Ahmet','Mehmet','Cem','Bedirhan','Hasan'],['Yılmaz','Kaya','Demir','Şahin','Çelik','Yıldız','Aydın','Öztürk','Arslan','Doğan','Kılıç','Aslan','Çetin','Kara','Koç','Kurt','Özdemir','Şimşek','Polat','Erdoğan','Güneş','Akın']],
 BR:['Brazylia','🇧🇷',['Lucas','Bruno','Ricardo','Leandro','Fernando','Thiago','Gustavo','Rafael','Matheus','Felipe','Alan','Adriano','Rodrigo','Diego','Vinícius','Henrique'],['Silva','Souza','Oliveira','Santos','Pereira','Lima','Costa','Ferreira','Rodrigues','Almeida','Nascimento','Carvalho','Ribeiro','Gomes','Martins','Barbosa','Rocha','Araújo']],
 FR:['Francja','🇫🇷',['Antoine','Jean','Nicolas','Théo','Benjamin','Hugo','Quentin','Mathis','Julien','Lucas','Maxime','Romain','Florian','Adrien','Clément','Arthur'],['Martin','Bernard','Dubois','Thomas','Robert','Richard','Petit','Durand','Leroy','Moreau','Simon','Laurent','Lefebvre','Michel','Garcia','Fournier','Girard','Bonnet','Dupont']],
 RS:['Serbia','🇷🇸',['Nikola','Marko','Aleksandar','Vuk','Stefan','Luka','Pavle','Nemanja','Milan','Petar','Dušan','Đorđe','Ivan','Bogdan','Lazar'],['Jovanović','Petrović','Nikolić','Marković','Đorđević','Stojanović','Ilić','Stanković','Pavlović','Milošević','Todorović','Lukić','Perić','Popović','Simić','Ristić']],
 US:['USA','🇺🇸',['Matt','Aaron','Jeff','Kyle','Taylor','Thomas','Max','Erik','Jake','Brandon','Ryan','Cody','Tyler','Chris','Nathan','Josh'],['Smith','Johnson','Williams','Brown','Davis','Miller','Wilson','Moore','Clark','Taylor','Thompson','White','Harris','Martin','Lewis','Walker','Hall','Young']],
 AR:['Argentyna','🇦🇷',['Luciano','Agustín','Bruno','Ezequiel','Nicolás','Santiago','Joaquín','Federico','Pablo','Martín','Gonzalo','Tomás','Lautaro','Franco'],['González','Rodríguez','Fernández','López','Martínez','Pérez','García','Sánchez','Romero','Sosa','Torres','Álvarez','Ruiz','Díaz','Gómez','Benítez','Acosta']],
 CU:['Kuba','🇨🇺',['Javier','Miguel','Jesús','Leonel','Dariel','Yunior','Reinaldo','Yasiel','Dayron','Adrián','Carlos','Alejandro','Yordanis','Raúl'],['Herrera','Pérez','Gutiérrez','Mesa','Alfonso','Marrero','Rodríguez','Hernández','Díaz','Fernández','Castillo','Morales','Ramírez','Suárez','Rivero']],
 SI:['Słowenia','🇸🇮',['Jan','Rok','Gregor','Matic','Uroš','Jani','Mitja','Dejan','Nik','Tilen','Luka','Aljaž','Blaž','Domen'],['Kovač','Horvat','Krajnc','Zupan','Novak','Kos','Golob','Vidmar','Kolar','Potočnik','Mlakar','Žagar','Kranjc','Bizjak','Hribar']],
 BG:['Bułgaria','🇧🇬',['Aleksandar','Teodor','Georgi','Nikolay','Martin','Valentin','Dimitar','Ivan','Hristo','Stefan','Kaloyan','Boris','Plamen','Yordan'],['Ivanov','Petrov','Georgiev','Dimitrov','Todorov','Stoyanov','Kolev','Popov','Iliev','Angelov','Hristov','Marinov','Mihaylov','Yankov','Pavlov']],
 NL:['Holandia','🇳🇱',['Thijs','Maarten','Gijs','Fabian','Luuk','Sjoerd','Jeroen','Daan','Bram','Stefan','Koen','Rick','Tim','Joris'],['de Jong','Jansen','de Vries','van Dijk','Bakker','Visser','Smit','Meijer','Mulder','Bos','Vos','Peters','Hendriks','Dekker','Brouwer']],
 BE:['Belgia','🇧🇪',['Sam','Pieter','Arno','Stijn','Jelle','Tomas','Wout','Lowie','Matthijs','Bram','Kevin','Thomas','Jonas','Robbe'],['Peeters','Janssens','Maes','Jacobs','Mertens','Willems','Claes','Goossens','Wouters','Hermans','Lambert','Dubois','Leclercq','Michiels','Vermeulen']],
 CA:['Kanada','🇨🇦',['Stephen','Eric','Lucas','Brett','Ryan','Nicholas','Danny','Jordan','Liam','Noah','Owen','Logan','Mathieu','Félix'],['Tremblay','Roy','Gagnon','Côté','Bouchard','Gauthier','Morin','Lavoie','Fortin','Campbell','Stewart','MacDonald','Bélanger','Wilson','Clarke']],
 JP:['Japonia','🇯🇵',['Haruto','Sota','Yuto','Riku','Kaito','Daiki','Takumi','Shota','Ryota','Kazuki','Naoki','Hiroto','Kosei','Shun'],['Sato','Suzuki','Tanaka','Watanabe','Ito','Nakamura','Kobayashi','Kato','Yoshida','Yamada','Sasaki','Matsumoto','Inoue','Kimura','Hayashi']],
 IR:['Iran','🇮🇷',['Amin','Mohammad','Mahdi','Ali','Amir','Esmaeil','Hossein','Reza','Arman','Hamed','Saman','Behnam','Farhad','Navid'],['Jafari','Salehi','Ahmadi','Hosseini','Rezaei','Mohammadi','Rahimi','Moradi','Kazemi','Ghasemi','Hashemi','Sadeghi','Rostami','Nouri','Bagheri']],
 UA:['Ukraina','🇺🇦',['Dmytro','Vitalii','Illia','Andrii','Maksym','Bohdan','Oleksii','Serhii','Denys','Taras','Roman','Ivan','Mykola','Artem'],['Kovalenko','Bondarenko','Tkachenko','Kravchenko','Shevchenko','Melnyk','Boiko','Moroz','Lysenko','Savchenko','Rudenko','Polishchuk','Hnatiuk','Pavlenko','Marchenko']],
 CZ:['Czechy','🇨🇿',['Jan','Adam','Lukáš','Ondřej','Jakub','Patrik','Tomáš','Filip','Daniel','Michal','Martin','Vojtěch','Petr','Josef'],['Novák','Svoboda','Novotný','Dvořák','Černý','Procházka','Kučera','Veselý','Horák','Polák','Fila','Sedlák','Mareš','Král','Beneš']],
 FI:['Finlandia','🇫🇮',['Luka','Joonas','Niko','Aleksi','Elias','Severi','Oskari','Jesse','Lauri','Ville','Tuomas','Mikko','Juho','Antti'],['Korhonen','Virtanen','Mäkinen','Nieminen','Hämäläinen','Laine','Heikkinen','Koskinen','Järvinen','Lehtonen','Saarinen','Salminen','Kinnunen','Turunen','Lindholm']]};
const NAT_W=[['BR',10],['FR',8],['RS',7],['US',7],['AR',5],['CU',6],['SI',4],['BG',5],['NL',4],['BE',4],['CA',4],['JP',3],['IR',3],['UA',4],['CZ',3],['FI',2],['PL',6],['IT',6],['DE',5],['TR',4]];
const NAT_HOME={PL:0.72,DE:0.5,IT:0.62,TR:0.7};
function natFl(c){return (NAT[c]||NAT.PL)[1];}
function natN(c){return (NAT[c]||NAT.PL)[0];}
function pNat(p){return p&&p.nat||'PL';}
function natPick(rnd,home){rnd=rnd||R;if(home&&rnd()<(NAT_HOME[home]||0.7))return home;const tot=NAT_W.reduce((s,x)=>s+(x[0]===home?0:x[1]),0);let x=rnd()*tot;for(const [c,w] of NAT_W){if(c===home)continue;x-=w;if(x<=0)return c;}return 'BR';}
function natName(c,rnd){rnd=rnd||R;const N=NAT[c];const F=N&&N[2]||FIRST,L=N&&N[3]||LAST;return [F[Math.floor(rnd()*F.length)],L[Math.floor(rnd()*L.length)]];}
// ---- kluby zagraniczne (fikcyjne nazwy, prawdziwe miasta) ----
(function(){const P=['#ef4444','#3b82f6','#22c55e','#eab308','#a855f7','#f97316','#06b6d4','#ec4899','#64748b','#14b8a6','#dc2626','#2563eb','#16a34a','#ca8a04','#7c3aed','#0891b2'];
 const add=(lg,list)=>list.forEach(([name,short,q],i)=>TEAM_DEFS.push({name,short,q,color:P[(i*5+lg*3)%P.length],lg}));
 add(3,[['Adler Berlin','ADB',13.8],['Möwen Lüneburg','MOL',13.4],['Zeppeline Friedrichshafen','ZEF',13.0],['Falken Düren','FAD',12.4],['Bären Giesen','BAG',12.0],['Löwen Ludwigsburg','LOL',11.7],['Panther München','PAM',12.2],['Netzfalken Königs Wusterhausen','NKW',11.2],['Hirsche Karlsruhe','HIK',10.9],['Stiere Bitterfeld','STB',10.6],['Seeadler Warnemünde','SEW',10.5],['Elbwölfe Dresden','ELD',11.0],['Füchse Frankfurt','FUF',10.8],['Haie Hamburg','HAH',10.4],['Luchse Leipzig','LUL',10.7]]);
 add(4,[['Dachse Bühl','DAC',9.8],['Kieler Störche','KST',9.6],['Hannover Hornissen','HAN',9.5],['Mainz Meteore','MAM',9.2],['Stuttgart Steinböcke','STS',9.3],['Kölner Kraniche','KOK',9.0],['Bremer Biber','BRB',8.9],['Dortmund Drachen','DOD',8.8],['Freiburg Füchsinnen','FRF',8.6],['Rostock Robben','ROR',8.5],['Essen Eisvögel','ESE',8.4],['Kassel Kometen','KAK',8.3],['Ulmer Uhus','ULU',8.1],['Würzburg Wespen','WUW',8.0]]);
 add(5,[['Grifoni Perugia','GRP',14.8],['Aquile Trento','AQT',14.6],['Leoni Civitanova','LEO',14.3],['Lupi Piacenza','LUP',14.0],['Canarini Modena','CAM',13.8],['Fulmini Milano','FUM',13.7],['Tori Monza','TOM',13.3],['Scaligeri Verona','SCV',13.4],['Falchi Cisterna','FAC',13.0],['Draghi Padova','DRP',13.1],['Gabbiani Grottazzolina','GAG',12.8],['Stambecchi Cuneo','STC',12.9]]);
 add(6,[['Leonesse Brescia','LBR',11.6],['Aironi Cantù','AIC',11.2],['Vespe Aversa','VEA',11.3],['Palio Siena','PAS',11.0],['Mosaici Ravenna','MOR',10.9],['Delfini Taranto','DET',10.8],['Elefanti Catania','ELC',10.6],['Orobici Bergamo','ORB',10.7],['Squali Pineto','SQP',10.4],['Gabbiani Fano','GAF',10.3],['Rondini Prata','ROP',10.2],['Delta Porto Viro','DPV',10.1],['Lucani Lagonegro','LUC',10.0],['Sirene Sorrento','SIS',10.0]]);
 add(7,[['Kartallar Ankara','KAA',14.3],['Aslanlar İstanbul','ASI',14.0],['Kanaryalar İstanbul','KNI',13.6],['Şahinler Ankara','SAA',13.8],['Körfez İzmir','KOI',13.0],['Kaplanlar Bursa','KAB',12.6],['Dalgalar Antalya','DAA',12.4],['Selçuklu Konya','SEK',12.2],['Erciyes Kayseri','ERK',12.1],['Fıstıklar Gaziantep','FIG',12.0],['Meteor Eskişehir','MEE',12.3],['Kalesi Afyon','KAF',11.8],['Sakarya Kurtları','SKK',11.9],['Körfez Kocaeli','KKO',12.0]]);
 add(8,[['Mersin Denizcileri','MED',11.0],['Adana Pamukları','ADP',10.8],['Samsun Kuşları','SAK',10.6],['Trabzon Fırtınası','TRF',10.7],['Denizli Horozları','DEH',10.4],['Manisa Tarzanları','MAT',10.3],['Malatya Kayısıları','MAL',10.1],['Sivas Yiğitleri','SIY',10.0],['Edirne Pehlivanları','EDP',9.9],['Bolu Dağları','BOD',9.8],['Çorum Leblebileri','COL',9.6],['Tokat Bağları','TOB',9.6],['Hatay Zeytinleri','HAZ',9.5],['Muğla Martıları','MUM',9.4]]);
})();
// stare zapisy: zawodnicy bez narodowości są Polakami (tak byli generowani)
function ensNat(){if(!SAVE.world)return;for(const p of W().players)if(!p.nat)p.nat='PL';}
// ---- ligi juniorów U20 w pozostałych krajach (juniorzy klubów najwyższej ligi; szybka symulacja wyniku) ----
function jrStr(ti){const j=W().players.filter(p=>p.tm===ti&&p.jr).map(p=>rating(p)).sort((a,b)=>b-a).slice(0,7);return j.length?j.reduce((s,x)=>s+x,0)/j.length:45;}
function jrQuick(h,a){const d=(jrStr(h)-jrStr(a)+1.5)/5;const ph=1/(1+Math.exp(-d));const sw=[0,0],sets=[];
  while(sw[0]<3&&sw[1]<3){const tb=sw[0]+sw[1]===4;const lim=tb?15:25;const hw=R()<ph;const lo=Math.max(0,Math.round(lim-2-R()*(lim*0.45)));const wpts=lo>=lim-1?lo+2:lim;sets.push(hw?[wpts,lo]:[lo,wpts]);sw[hw?0:1]++;}
  return {h,a,sets,sw};}
function jrInitOther(s){s.jo={};const my=tmCountry(SAVE.team);for(const c of CTRY){if(c===my)continue;const ids=lgIds(COUNTRIES[c].lgs[0]);if(ids.length<4)continue;
  const f=makeFixtures(ids.length).map(rd=>rd.map(([h,a])=>[ids[h],ids[a]]));s.jo[c]={ids,rounds:f.concat(f.map(rd=>rd.map(([h,a])=>[a,h]))),res:[],champ:null};}}
function jrOtherRound(r){const s=S();if(!s.jo)jrInitOther(s);for(const c in s.jo){const J=s.jo[c];if(J.res.length>r||!J.rounds[r])continue;
  J.res.push(J.rounds[r].map(([h,a])=>{ensureJuniors(h);ensureJuniors(a);return jrQuick(h,a);}));if(J.res.length===J.rounds.length)J.champ=tableFrom(J.res,J.ids)[0].i;}}
function jrOtherFinish(){const s=S();if(!s.jo)return;for(const c in s.jo){const J=s.jo[c];while(J.res.length<J.rounds.length)jrOtherRound(J.res.length);}}
var FIX_DYN=1,FIX_PRO=1,FIX_CUP=1;// poprawki balansu: dynastie, beniaminkowie, niespodzianki w pucharach
// ===== Zasady lig (sezon 2026/27, na podstawie regulaminów i doniesień) =====
// po: liczba wygranych potrzebna w ćwierćfinale/półfinale/finale/meczu o 3. miejsce (qf:0 = od razu półfinały 1–4, b:0 = bez meczu o brąz)
// down: ilu spada do niższej ligi (tyle samo awansuje); maxF: najwięcej obcokrajowców jednocześnie na boisku (wliczając libero); playout: dół tabeli gra baraż
const LG_CFG=[
 {po:{qf:2,sf:2,f:2,b:2},down:1,maxF:3},          // Ekstraliga (PL: min. 3 Polaków na boisku, play-off do 2 wygranych)
 {po:{qf:2,sf:2,f:3,b:2},down:2,maxF:2},          // 1. Liga (min. 4 Polaków)
 {po:{qf:2,sf:2,f:3,b:2},down:0,maxF:1},          // 2. Liga (min. 5 Polaków)
 {po:{qf:2,sf:2,f:3,b:2},down:1,maxF:null},       // Meisterliga (14, w tym kadra młodzieżowa bez spadku i play-off)
 {po:{qf:2,sf:2,f:2,b:0},down:0,maxF:null},       // Aufstiegsliga
 {po:{qf:3,sf:3,f:3,b:0},down:1,maxF:null,playout:true}, // Lega Oro: play-off do 3 wygranych, baraż 9–12 decyduje o jedynym spadkowiczu
 {po:{qf:2,sf:2,f:2,b:0},down:0,maxF:null},       // Lega Argento: play-off do 2 wygranych, awansuje zwycięzca
 {po:{qf:0,sf:2,f:3,b:2},down:2,maxF:3},          // Boğaziçi Ligi: play-off 1–4 (półfinały do 2, finał do 3 wygranych)
 {po:{qf:2,sf:2,f:1,b:0},down:0,maxF:null,up:'rs1+po'}]; // 1. Lig: zwycięzca sezonu zasadniczego awansuje bezpośrednio, drugi przez play-off
function lgCfg(l){return LG_CFG[l]||LG_CFG[1];}
function isYT(ti){return !!(TEAM_DEFS[ti]&&TEAM_DEFS[ti].yt);}
// ---- limit obcokrajowców ----
function tmMaxF(team){if(!team||team.idx==null||!SAVE.lg)return null;const l=SAVE.lg[team.idx];if(l==null||l<0)return null;const c=lgCfg(l).maxF;return c==null?null:c;}
function isForeign(p,team){return pNat(p)!==LG_C[SAVE.lg[team.idx]];}
// ilu obcokrajowców jest na boisku w najgorszym momencie: libero wchodzi za środkowego w drugiej linii, środkowy wraca tylko na własną zagrywkę,
// więc razem na boisku bywają: oba środkowe (zagrywka) albo libero z jednym środkowym — nigdy libero z oboma
function forMoment(team,others,mids,lib){const f=p=>p&&isForeign(p,team)?1:0;const base=others.reduce((a,p)=>a+f(p),0);const fm=mids.map(f),fl=lib?f(lib):0;
  let best=fm.reduce((a,b)=>a+b,0);if(lib)for(const x of fm)best=Math.max(best,x+fl);if(lib&&!mids.length)best=fl;return base+best;}
function luForeign(team,lu){const P=k=>team.players.find(p=>p.id===lu[k]);return forMoment(team,['R','A','P1','P2'].map(P),['S1','S2'].map(P).filter(Boolean),P('L'));}
// asystent wybiera, których obcokrajowców odsunąć: sprawdza wszystkie kombinacje i wybiera tę, która najmniej osłabia skład
// (wcześniej odsuwał po kolei „najtańszego” — potrafił zostawić libero z zagranicy, a na rozegranie wstawić atakującego)
function lineupFix(team,lu){const mx=tmMaxF(team);if(mx==null)return lu;lu=Object.assign({},lu);if(luForeign(team,lu)<=mx)return lu;
  const P=k=>team.players.find(x=>x.id===lu[k]);const fk=LINEUP_KEYS.filter(([k])=>{const p=P(k);return p&&isForeign(p,team);});
  const used0=new Set(Object.values(lu));const dom=team.players.filter(p=>!p.inj&&!used0.has(p.id)&&!isForeign(p,team));
  const cand={},cur={};for(const [k,,pos] of fk){cand[k]=dom.slice().sort((a,b)=>lineupScore(b,pos)-lineupScore(a,pos));cur[k]=lineupScore(P(k),pos);}
  const n=fk.length;let best=null;
  for(let m=1;m<(1<<n);m++){const keys=fk.filter((x,i)=>m>>i&1);
    // ważniejsze miejsca (większa strata) wybierają zastępcę jako pierwsze
    keys.sort((a,b)=>(cur[b[0]]-lineupScore(cand[b[0]][0]||P(b[0]),b[2]))-(cur[a[0]]-lineupScore(cand[a[0]][0]||P(a[0]),a[2])));
    const t=Object.assign({},lu);const used=new Set();let loss=0,ok=true;
    for(const [k,,pos] of keys){const c=cand[k].find(p=>!used.has(p.id));if(!c){ok=false;break;}used.add(c.id);t[k]=c.id;loss+=cur[k]-lineupScore(c,pos);}
    if(!ok||luForeign(team,t)>mx)continue;if(!best||loss<best.loss-1e-9)best={t,loss};}
  if(best)return best.t;
  // brak rozwiązania zgodnego z limitem: jak dawniej, po kolei
  let guard=8;while(luForeign(team,lu)>mx&&guard-->0){const used=new Set(Object.values(lu));const keys=LINEUP_KEYS.filter(([k])=>{const p=team.players.find(x=>x.id===lu[k]);return p&&isForeign(p,team);});
    let b=null;for(const [k,,pos] of keys){const cp=team.players.find(x=>x.id===lu[k]);const c=team.players.filter(p=>!p.inj&&!used.has(p.id)&&!isForeign(p,team)).sort((a,b)=>lineupScore(b,pos)-lineupScore(a,pos))[0];
      if(!c)continue;const loss=lineupScore(cp,pos)-lineupScore(c,pos);if(!b||loss<b.loss)b={k,c,loss};}
    if(!b)break;lu[b.k]=b.c.id;}
  return lu;}
// ---- ilu obcokrajowców klub komputera trzyma w kadrze (limit ligi na boisku + rezerwowi) ----
function forCapL(l){const mx=lgCfg(l).maxF;if(mx==null)return Infinity;return mx+(LG_LV[l]===0?3:1);}
function forCap(t){if(!t||t.idx==null||!SAVE.lg)return Infinity;const l=SAVE.lg[t.idx];return l==null||l<0?Infinity:forCapL(l);}
function forN(t){return t.players.filter(p=>isForeign(p,t)).length;}
// czy klub komputera może jeszcze wziąć tego zawodnika (Twój klub decyduje sam)
function domAt(t,pos){return t.players.filter(p=>p.pos===pos&&!p.jr&&!isForeign(p,t)).length;}
function forCan(t,p){if(!t||t.idx===SAVE.team||!p)return true;const c=forCap(t);if(c===Infinity||!isForeign(p,t))return true;
  // obcokrajowca na pozycję bierze tylko klub, który ma już na niej zawodnika z kraju ligi (inaczej limit zmusza do gry kimś poza pozycją)
  return forN(t)<c&&domAt(t,p.pos)>=1;}
function forNeedHome(t,pos){const c=forCap(t);return c!==Infinity&&(forN(t)>=c-1||domAt(t,pos)===0);}
// nowa gra: kadry w ligach z limitem dostają najwyżej tylu obcokrajowców, ilu klub może sensownie trzymać — nadmiarowi rezerwowi
// stają się zawodnikami z kraju ligi (nowe imię i nazwisko; umiejętności bez zmian, więc siła drużyn się nie zmienia)
function forWorldFix(){for(const t of TEAMS){if(!t||isYT(t.idx))continue;const c=forCap(t);if(c===Infinity)continue;const home=LG_C[SAVE.lg[t.idx]];let guard=20;
  const nat=f=>{let h=7;for(const ch of String(f.id))h=(h*131+ch.charCodeAt(0))>>>0;const rnd=mulberry32(h);const used=new Set(t.players.map(p=>p.last));let nm=natName(home,rnd),k=0;while(used.has(nm[1])&&k++<8)nm=natName(home,rnd);f.nat=home;f.first=nm[0];f.last=nm[1];};
  // każda pozycja ma co najmniej jednego zawodnika z kraju ligi
  for(const pos of ['R','A','P','S','L'])if(domAt(t,pos)===0){const f=t.players.filter(p=>p.pos===pos&&isForeign(p,t)).sort((a,b)=>rating(a)-rating(b))[0];if(f)nat(f);}
  while(forN(t)>c&&guard-->0){const st=new Set(Object.values(autoLineup(t)));const f=t.players.filter(p=>isForeign(p,t)).sort((a,b)=>(st.has(a.id)-st.has(b.id))||rating(a)-rating(b))[0];if(!f)break;
    nat(f);}}}
// po sezonie: klub z nadmiarem obcokrajowców nie przedłuża / rozwiązuje umowy z najmniej potrzebnymi (najwyżej 2 na lato)
function forTrim(t){const c=forCap(t);if(c===Infinity||t.idx===SAVE.team)return 0;let k=0;
  while(forN(t)>c&&k<2&&t.players.length>SQUAD_MIN){const st=new Set(Object.values(autoLineup(t)));const f=t.players.filter(p=>isForeign(p,t)&&!p.loan).sort((a,b)=>(st.has(a.id)-st.has(b.id))||rating(a)-rating(b))[0];
    if(!f)break;f.tm=-1;f.wage=0;f.ce=0;k++;t.players=W().players.filter(x=>x.tm===t.idx&&!x.jr);}
  // pozycja bez zawodnika z kraju ligi: klub dokupuje takiego zawodnika (gdy ma miejsce w kadrze)
  for(const pos of ['R','A','P','S','L'])if(domAt(t,pos)===0&&t.players.some(p=>p.pos===pos)&&t.players.length<17&&typeof aiSign==='function'){aiSign(t,pos);k++;}
  return k;}
function sideForOK(s,outP,inP){const mx=tmMaxF(s.team);if(mx==null)return true;const sw=p=>p===outP?inP:p;
  const others=[],mids=[];for(const x of s.slots){const p=sw(x.p);if(x.role==='S')mids.push(p);else others.push(p);}
  return forMoment(s.team,others,mids,s.libero?sw(s.libero):null)<=mx;}
function forRuleTxt(l){const c=lgCfg(l);return c.maxF==null?'bez limitu obcokrajowców':`na boisku najwyżej ${c.maxF} ${c.maxF===1?'obcokrajowiec':'obcokrajowców'} (w każdej chwili min. ${6-c.maxF} zawodników z kraju ligi; libero liczy się, gdy jest na boisku)`;}
// ---- zmiany struktury lig w starych zapisach: przeniesienia wchodzą od nowego sezonu ----
function worldMigrate(){if(SAVE.wv>=3)return;for(const t of TEAMS){const d=TEAM_DEFS[t.idx];if(d&&d.mvLg!=null)SAVE.lg[t.idx]=d.mvLg;}SAVE.wv=3;}
(function(){const D=TEAM_DEFS;const f=n=>D.findIndex(d=>d.name===n);
  const h=f('Haie Hamburg');if(h>=0){D[h].lg=4;D[h].mvLg=4;}
  const l=f('Luchse Leipzig');if(l>=0){Object.assign(D[l],{name:'Bundesnachwuchs Berlin',short:'BNB',q:9.6,yt:true,color:'#64748b'});}
  D.push({name:'Leuchttürme Lübeck',short:'LLT',q:8.2,color:'#0ea5e9',lg:4});
  D.push({name:'Hetman Zawiercie',short:'HZA',q:12.6,color:'#b45309',lg:0});
  D.push({name:'Wilki Częstochowa',short:'WCZ',q:12.4,color:'#4b5563',lg:0});})();
// ===== Kolejne kraje (6 z 10 najsilniejszych lig świata, bez Rosji): fikcyjne nazwy klubów w prawdziwych miastach, siła lig zbliżona do rzeczywistości =====
// kolejność dopisywania jest stała (indeksy lig 9–20 i kolejne drużyny) — stare zapisy dostają te kluby od razu (ensureLeagues), a ich ligi grają od bieżącego sezonu
(function(){const P=['#ef4444','#3b82f6','#22c55e','#eab308','#a855f7','#f97316','#06b6d4','#ec4899','#64748b','#14b8a6','#dc2626','#2563eb','#16a34a','#ca8a04','#7c3aed','#0891b2'];
 LG_N.push("Sakura League");LG_SHORT.push("SKL");LG_GEN.push("Sakura League");LG_LOC.push("Sakura League");LG_C.push("JP");LG_LV.push(0);LG_ECO.push(0.95);LG_PRIZE.push(0.9);LG_REP.push([90, 6]);LG_CFG.push({po: {qf: 0, sf: 2, f: 2, b: 0}, down: 1, maxF: 2});
 [["Hayabusa Osaka","HYO",14.2],["Ryūjin Osaka","RYO",14.0],["Raiun Nagoya","RNA",13.5],["Tora Kariya","TKA",13.2],["Hōō Tokyo","HTK",12.9],["Sakura Hiroshima","SHI",12.6],["Fuji Mishima","FMI",12.3],["Yukiguni Nagano","YNA",12.0],["Shirokuma Asahikawa","SAS",11.6],["Kitsune Sakai","KSA",11.2]].forEach(([name,short,q],i)=>TEAM_DEFS.push({name,short,q,color:P[(i*5+9*3)%P.length],lg:9}));
 LG_N.push("Sakura Challenge");LG_SHORT.push("SKC");LG_GEN.push("Sakura Challenge");LG_LOC.push("Sakura Challenge");LG_C.push("JP");LG_LV.push(1);LG_ECO.push(0.3);LG_PRIZE.push(0.2);LG_REP.push([38, 3]);LG_CFG.push({po: {qf: 0, sf: 1, f: 1, b: 0}, down: 0, maxF: 1});
 [["Tsubame Kawasaki","TSU",10.0],["Kujaku Fukuoka","KJF",9.8],["Date Sendai","DTS",9.6],["Minato Kobe","MNK",9.4],["Miyabi Kyoto","MYK",9.2],["Kamome Yokohama","KMY",9.1],["Tanuki Saitama","TNS",9.0],["Kome Niigata","KMN",8.9],["Momotarō Okayama","MOK",8.7],["Higo Kumamoto","HGK",8.6]].forEach(([name,short,q],i)=>TEAM_DEFS.push({name,short,q,color:P[(i*5+10*3)%P.length],lg:10}));
 COUNTRIES.JP={n:"Japonia",gen:"Japonii",fl:"🇯🇵",lgs:[9, 10],cup:"Puchar Japonii"};CTRY.push("JP");NAT_HOME.JP=0.86;
 LG_N.push("Liga Atlântica");LG_SHORT.push("LAT");LG_GEN.push("Ligi Atlântica");LG_LOC.push("Lidze Atlântica");LG_C.push("BR");LG_LV.push(0);LG_ECO.push(0.6);LG_PRIZE.push(0.55);LG_REP.push([84, 6]);LG_CFG.push({po: {qf: 2, sf: 2, f: 2, b: 0}, down: 2, maxF: 2});
 [["Garças Belo Horizonte","GBH",13.9],["Tucanos Contagem","TUC",13.6],["Capivaras Uberlândia","CPU",13.2],["Tamanduás Campinas","TMC",12.8],["Tubarões São Paulo","TSP",12.5],["Jaguatiricas Joinville","JGJ",12.2],["Araras Guarulhos","ARG",11.9],["Bem-te-vis São José","BTV",11.6],["Gaviões Suzano","GVS",11.3],["Ipês Maringá","IPM",11.0],["Candangos Brasília","CDB",10.7],["Sertanejos Montes Claros","SMC",10.4]].forEach(([name,short,q],i)=>TEAM_DEFS.push({name,short,q,color:P[(i*5+11*3)%P.length],lg:11}));
 LG_N.push("Liga Atlântica B");LG_SHORT.push("LAB");LG_GEN.push("Ligi Atlântica B");LG_LOC.push("Lidze Atlântica B");LG_C.push("BR");LG_LV.push(1);LG_ECO.push(0.18);LG_PRIZE.push(0.1);LG_REP.push([34, 2]);LG_CFG.push({po: {qf: 2, sf: 2, f: 2, b: 0}, down: 0, maxF: 1});
 [["Cariocas Rio de Janeiro","CRJ",9.8],["Gaivotas Niterói","GNI",9.6],["Pinhões Curitiba","PCU",9.5],["Gaúchos Porto Alegre","GPA",9.3],["Ilhéus Florianópolis","IFL",9.1],["Frevo Recife","FRV",8.9],["Jangadas Fortaleza","JFO",8.8],["Baianos Salvador","BSV",8.6],["Pequis Goiânia","PQG",8.5],["Canaviais Ribeirão Preto","CRP",8.3],["Marés Santos","MRS",8.2],["Cafeeiros Londrina","CFL",8.0]].forEach(([name,short,q],i)=>TEAM_DEFS.push({name,short,q,color:P[(i*5+12*3)%P.length],lg:12}));
 COUNTRIES.BR={n:"Brazylia",gen:"Brazylii",fl:"🇧🇷",lgs:[11, 12],cup:"Puchar Brazylii"};CTRY.push("BR");NAT_HOME.BR=0.88;
 LG_N.push("Division Élite");LG_SHORT.push("DE1");LG_GEN.push("Division Élite");LG_LOC.push("Division Élite");LG_C.push("FR");LG_LV.push(0);LG_ECO.push(0.5);LG_PRIZE.push(0.5);LG_REP.push([74, 5]);LG_CFG.push({po: {qf: 2, sf: 2, f: 2, b: 0}, down: 1, maxF: null});
 [["Aigles Tours","AGT",12.9],["Cigales Montpellier","CGM",12.6],["Sangliers Chaumont","SGC",12.3],["Faucons Poitiers","FCP",12.0],["Corbeaux Tourcoing","CBT",11.7],["Mouettes Cannes","MTC",11.4],["Lézards Nice","LZN",11.2],["Lutèce Paris","LTP",11.0],["Flamants Narbonne","FLN",10.8],["Goélands Saint-Nazaire","GSN",10.6],["Renards Plessis-Robinson","RPR",10.4],["Dauphins Sète","DPS",10.2]].forEach(([name,short,q],i)=>TEAM_DEFS.push({name,short,q,color:P[(i*5+13*3)%P.length],lg:13}));
 LG_N.push("Division Avenir");LG_SHORT.push("DE2");LG_GEN.push("Division Avenir");LG_LOC.push("Division Avenir");LG_C.push("FR");LG_LV.push(1);LG_ECO.push(0.18);LG_PRIZE.push(0.1);LG_REP.push([32, 2]);LG_CFG.push({po: {qf: 0, sf: 2, f: 2, b: 0}, down: 0, maxF: null});
 [["Violettes Toulouse","VTL",9.6],["Lions Lyon","LNL",9.4],["Calanques Marseille","CLM",9.3],["Vignerons Bordeaux","VGB",9.1],["Éléphants Nantes","ELN",9.0],["Hermines Rennes","HMR",8.8],["Cigognes Strasbourg","CGS",8.7],["Géants Lille","GTL",8.5],["Alpins Grenoble","ALG",8.4],["Moutardiers Dijon","MTD",8.2],["Champenois Reims","CPR",8.1],["Marins Le Havre","MLH",8.0]].forEach(([name,short,q],i)=>TEAM_DEFS.push({name,short,q,color:P[(i*5+14*3)%P.length],lg:14}));
 COUNTRIES.FR={n:"Francja",gen:"Francji",fl:"🇫🇷",lgs:[13, 14],cup:"Puchar Francji"};CTRY.push("FR");NAT_HOME.FR=0.55;
 LG_N.push("Topklasse");LG_SHORT.push("TK");LG_GEN.push("Topklasse");LG_LOC.push("Topklasse");LG_C.push("BE");LG_LV.push(0);LG_ECO.push(0.4);LG_PRIZE.push(0.4);LG_REP.push([66, 6]);LG_CFG.push({po: {qf: 0, sf: 2, f: 3, b: 0}, down: 1, maxF: null});
 [["Zwaluwen Roeselare","ZWR",12.9],["Kraaien Maaseik","KRM",12.6],["Beren Menen","BRM",11.4],["Leeuwen Leuven","LWL",11.0],["Ajuinen Aalst","AJA",10.7],["Stropdragers Gent","STG",10.4],["Sinjoren Antwerpen","SJA",10.1],["Manneken Brussel","MKB",9.9],["Coqs Waremme","CQW",9.6],["Polders Gistel","PDG",9.4]].forEach(([name,short,q],i)=>TEAM_DEFS.push({name,short,q,color:P[(i*5+15*3)%P.length],lg:15}));
 LG_N.push("Promotieklasse");LG_SHORT.push("PK");LG_GEN.push("Promotieklasse");LG_LOC.push("Promotieklasse");LG_C.push("BE");LG_LV.push(1);LG_ECO.push(0.15);LG_PRIZE.push(0.08);LG_REP.push([28, 2]);LG_CFG.push({po: {qf: 0, sf: 2, f: 2, b: 0}, down: 0, maxF: null});
 [["Reien Brugge","RBR",8.9],["Guldensporen Kortrijk","GSK",8.7],["Stokers Hasselt","SKH",8.6],["Maneblussers Mechelen","MBM",8.4],["Citadelle Namur","CTN",8.3],["Perron Liège","PRL",8.1],["Carolos Charleroi","CRC",8.0],["Doudou Mons","DDM",7.9],["Zeemeeuwen Oostende","ZMO",7.8],["Mijnwerkers Genk","MWG",7.6]].forEach(([name,short,q],i)=>TEAM_DEFS.push({name,short,q,color:P[(i*5+16*3)%P.length],lg:16}));
 COUNTRIES.BE={n:"Belgia",gen:"Belgii",fl:"🇧🇪",lgs:[15, 16],cup:"Puchar Belgii"};CTRY.push("BE");NAT_HOME.BE=0.55;
 LG_N.push("Liga Zagros");LG_SHORT.push("LZG");LG_GEN.push("Ligi Zagros");LG_LOC.push("Lidze Zagros");LG_C.push("IR");LG_LV.push(0);LG_ECO.push(0.45);LG_PRIZE.push(0.4);LG_REP.push([70, 5]);LG_CFG.push({po: {qf: 2, sf: 2, f: 3, b: 2}, down: 2, maxF: 1});
 [["Simorgh Tehran","SMT",12.8],["Zayandeh Isfahan","ZYI",12.5],["Shahin Tabriz","SHT",12.2],["Toos Mashhad","TSM",11.9],["Hafez Shiraz","HFS",11.6],["Daryacheh Urmia","DYU",11.3],["Alborz Qazvin","ABQ",11.0],["Karun Ahvaz","KRA",10.7],["Damavand Karaj","DMK",10.4],["Golestan Gorgan","GLG",10.1],["Kavir Kerman","KVK",9.9],["Rey Tehran","RYT",9.7]].forEach(([name,short,q],i)=>TEAM_DEFS.push({name,short,q,color:P[(i*5+17*3)%P.length],lg:17}));
 LG_N.push("1. Liga");LG_SHORT.push("IR1");LG_GEN.push("1. Ligi");LG_LOC.push("1. Lidze");LG_C.push("IR");LG_LV.push(1);LG_ECO.push(0.15);LG_PRIZE.push(0.08);LG_REP.push([30, 2]);LG_CFG.push({po: {qf: 0, sf: 2, f: 2, b: 0}, down: 0, maxF: 1});
 [["Ekbatan Hamadan","EKH",9.2],["Markazi Arak","MKA",9.0],["Gilan Rasht","GLR",8.9],["Badgir Yazd","BGY",8.7],["Soltanieh Zanjan","SLZ",8.6],["Sabalan Ardabil","SBA",8.4],["Bisotun Kermanshah","BSK",8.3],["Khalij Bandar Abbas","KBA",8.2],["Namak Qom","NKQ",8.0],["Mazandaran Sari","MZS",7.9],["Bandar Bushehr","BBU",7.8],["Kumis Semnan","KMS",7.8]].forEach(([name,short,q],i)=>TEAM_DEFS.push({name,short,q,color:P[(i*5+18*3)%P.length],lg:18}));
 COUNTRIES.IR={n:"Iran",gen:"Iranu",fl:"🇮🇷",lgs:[17, 18],cup:"Puchar Iranu"};CTRY.push("IR");NAT_HOME.IR=0.92;
 LG_N.push("Extraliga");LG_SHORT.push("CEX");LG_GEN.push("Extraligi");LG_LOC.push("Extralidze");LG_C.push("CZ");LG_LV.push(0);LG_ECO.push(0.35);LG_PRIZE.push(0.3);LG_REP.push([62, 4]);LG_CFG.push({po: {qf: 2, sf: 3, f: 3, b: 2}, down: 1, maxF: null});
 [["Ještěd Liberec","JSL",11.8],["Vltava České Budějovice","VCB",11.5],["Vřídlo Karlovy Vary","VKV",11.2],["Golem Praha","GLP",10.9],["Havíři Ostrava","HVO",10.6],["Hutníci Kladno","HKL",10.4],["Horníci Příbram","HPB",10.2],["Špilberk Brno","SPB",10.0],["Valaši Zlín","VLZ",9.8],["Sokoli Odolena Voda","SOV",9.6],["Jizera Benátky","JZB",9.4],["Beskydy Frýdek-Místek","BFM",9.2]].forEach(([name,short,q],i)=>TEAM_DEFS.push({name,short,q,color:P[(i*5+19*3)%P.length],lg:19}));
 LG_N.push("1. Liga");LG_SHORT.push("CZ1");LG_GEN.push("1. Ligi");LG_LOC.push("1. Lidze");LG_C.push("CZ");LG_LV.push(1);LG_ECO.push(0.12);LG_PRIZE.push(0.06);LG_REP.push([26, 2]);LG_CFG.push({po: {qf: 0, sf: 2, f: 2, b: 0}, down: 0, maxF: null});
 [["Hanáci Olomouc","HNO",8.7],["Orlice Hradec Králové","OHK",8.5],["Perníkáři Pardubice","PKP",8.4],["Radbuza Plzeň","RBP",8.2],["Labe Ústí","LBU",8.1],["Vysočina Jihlava","VSJ",8.0],["Slezané Opava","SZO",7.9],["Lázně Teplice","LZT",7.8],["Husité Tábor","HST",7.7],["Zahrada Kroměříž","ZHK",7.6],["Uhlíři Most","UHM",7.5],["Krakonoš Trutnov","KKT",7.4]].forEach(([name,short,q],i)=>TEAM_DEFS.push({name,short,q,color:P[(i*5+20*3)%P.length],lg:20}));
 COUNTRIES.CZ={n:"Czechy",gen:"Czech",fl:"🇨🇿",lgs:[19, 20],cup:"Puchar Czech"};CTRY.push("CZ");NAT_HOME.CZ=0.7;
})();
// v325: ligi, w których najmocniejszy klub wygrywał prawie wszystko, startują bardziej wyrównane — różnice między klubami maleją,
// a średni poziom ligi zostaje ten sam (kraje nadal różnią się siłą). Ekstraliga ma wyrównane wartości wpisane wprost w engine.js.
// Działa tylko przy tworzeniu nowego świata (zapisane kariery mają już swoich zawodników).
(function(){const K={1:0.85,3:0.42,4:0.5,7:0.65,11:0.7,13:0.75,15:0.35,17:0.75,19:0.5,18:0.8};
  for(const lg in K){const T=TEAM_DEFS.filter(d=>(d.lg||0)===+lg&&!d.yt);if(!T.length)continue;const m=T.reduce((a,d)=>a+d.q,0)/T.length;for(const d of T)d.q=Math.round((m+(d.q-m)*K[lg])*10)/10;}})();
