/**
 * Photos to prepare (npm run photos:prepare): blur licence plates before a photo is used
 * (Prompt.md §2 and §8). Regions are [x0, y0, x1, y1] in source pixels (npm run photos:grid).
 *
 * The company has no own photos besides its logo; the illustrative Pexels photos live in the
 * git-ignored source-assets/stock/ and their blurred copies stay there too (docs/ASSET_PROVENANCE.md).
 */
export default {
  from: 'source-assets/stock',
  to: 'source-assets/stock',
  photos: [
    { from: 'stock-golf-punainen.jpg', to: 'prepared-golf-punainen.jpg', blur: [[2210, 740, 2350, 825]] },
    { from: 'stock-golf-mk2.jpg', to: 'prepared-golf-mk2.jpg', blur: [[845, 1262, 1050, 1342]] },
  ],
}
