// Buduje 3d/m3d.js (three.js + mecz 3D) z czytelnych źródeł w tym folderze.
// Przygotowanie: w dowolnym folderze `npm i three@0.187 esbuild meshoptimizer`, potem w katalogu gry:
//   NM=<ten folder>/node_modules node tools/m3d/build.mjs        (sam kod)
//   NM=<ten folder>/node_modules node tools/m3d/lod.mjs          (uproszczone modele 3d/lod.bin — tylko po zmianie plików b0–b5.glb)
const NM = process.env.NM || '/tmp/m3d/node_modules';
const { build } = await import(NM + '/esbuild/lib/main.js');
const out = process.env.OUT || '3d/m3d.js';
await build({
  entryPoints: ['tools/m3d/m3d.src.js'],
  bundle: true,
  format: 'esm',
  minify: true,
  target: 'es2022',
  outfile: out,
  nodePaths: [NM],
  legalComments: 'eof',
});
console.log('ok', out);
