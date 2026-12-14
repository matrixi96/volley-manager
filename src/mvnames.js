// Nazwiska pod zawodnikami w widoku hali (płótno): skracane tak, żeby nie nachodziły na sąsiadów.
// Szerokość napisu = połowa odstępu do najbliższego zawodnika obok (w podobnej wysokości), najwyżej 64 px.
function mvNameFit(g,o,x,y,ord){const nm=String(o.p.last||'');let gap=128;
  for(const q of ord){if(q===o)continue;const [qx,qy]=mvP(q.x,q.y);if(Math.abs(qy-y)<20){const d=Math.abs(qx-x);if(d<gap)gap=d;}}
  const maxW=Math.max(16,Math.min(64,gap-6));if(g.measureText(nm).width<=maxW)return nm;
  for(let k=nm.length-1;k>=1;k--){const t=nm.slice(0,k)+'.';if(g.measureText(t).width<=maxW)return t;}
  return nm.charAt(0)+'.';}
