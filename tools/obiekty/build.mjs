// Buduje obiekty/i3d.js (three.js + scena obiektów klubu).
// Przygotowanie: w dowolnym folderze `npm i three@0.170.0 esbuild@0.24.0`, potem: NM=<ten folder>/node_modules node tools/obiekty/build.mjs
const NM=process.env.NM||'/tmp/infra3d/node_modules';
const {build}=await import(NM+'/esbuild/lib/main.js');
await build({entryPoints:['tools/obiekty/i3d.src.js'],bundle:true,format:'esm',minify:true,target:'es2020',outfile:'obiekty/i3d.js',nodePaths:[NM],legalComments:'eof'});
console.log('ok obiekty/i3d.js');
