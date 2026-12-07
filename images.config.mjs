/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 *
 * The company has no own photographs (only its logo): every photo here is an illustrative Pexels
 * photo (Pexels licence), labelled "Kuvituskuva" on the site and listed in
 * docs/ASSET_PROVENANCE.md and docs/IMAGE_REPLACEMENT_LIST.md. Originals live in the git-ignored
 * source-assets/stock/; plates were blurred with npm run photos:prepare.
 */
export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  quality: 78,
  images: {
    'stock-moottori': { file: 'source-assets/stock/stock-moottori.jpg', widths: [480, 720, 960, 1280] },
    'stock-golf': { file: 'source-assets/stock/prepared-golf-punainen.jpg', widths: [480, 720, 960, 1280] },
    'stock-moottoripyora': { file: 'source-assets/stock/stock-moottoripyora.jpg', widths: [480, 720, 960, 1280] },
    'stock-monkija': { file: 'source-assets/stock/stock-monkija.jpg', widths: [480, 720, 960, 1280], crop: [0, 1200, 2400, 1600] },
    'stock-renkaat': { file: 'source-assets/stock/stock-renkaat.jpg', widths: [480, 720, 960, 1280], crop: [0, 1300, 2400, 1600] },
    'stock-mopo': { file: 'source-assets/stock/stock-mopo.jpg', widths: [480, 720, 960, 1280] },
    'stock-moottorikelkka': { file: 'source-assets/stock/stock-moottorikelkka.jpg', widths: [480, 720, 960, 1280] },
    'stock-alusta': { file: 'source-assets/stock/stock-alusta.jpg', widths: [480, 720, 960, 1280] },
    'stock-golf-mk2': { file: 'source-assets/stock/prepared-golf-mk2.jpg', widths: [480, 720, 960, 1280, 1600], crop: [0, 500, 2400, 1300] },
  },
}
