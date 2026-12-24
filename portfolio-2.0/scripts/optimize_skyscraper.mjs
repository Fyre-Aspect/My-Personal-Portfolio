// Shrink the 27MB skyscraper GLB into a web-usable asset.
//
// Nearly all of its weight is eleven full-size JPEG/PNG textures (the geometry is
// only ~33k triangles), so the mesh stays untouched and the textures are resized
// and re-encoded as WebP. three.js reads EXT_texture_webp natively, so nothing
// changes in the app beyond the URL.
//
//   node scripts/optimize_skyscraper.mjs
import { NodeIO } from '@gltf-transform/core';
import { EXTTextureWebP } from '@gltf-transform/extensions';
import { dedup, prune, textureCompress } from '@gltf-transform/functions';
import sharp from 'sharp';

const INPUT = 'public/skyscraper.glb';
const OUTPUT = 'public/skyscraper_optimized.glb';
const MAX_TEXTURE = 1024;

const io = new NodeIO().registerExtensions([EXTTextureWebP]);
const doc = await io.read(INPUT);

await doc.transform(
  dedup(),
  prune(),
  textureCompress({
    encoder: sharp,
    targetFormat: 'webp',
    resize: [MAX_TEXTURE, MAX_TEXTURE],
    quality: 85,
  }),
);

await io.write(OUTPUT, doc);
console.log(`Done -> ${OUTPUT}`);
