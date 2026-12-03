import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

// Ships the pre-rendered kitten picture: a big-eyed ginger kitten in a blue knit scarf.
const kittenPicture = new URL("./entry.png", import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const png = readFileSync(kittenPicture);
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (png.length > 1_048_576 || width > 1024 || height > 1024) {
  throw new Error(`entry.png breaks the gate: ${png.length} bytes, ${width}x${height}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(kittenPicture, `${outDir}/entry.png`);
console.log(`wrote ${outDir}/entry.png: ${width}x${height}, ${png.length} bytes`);
