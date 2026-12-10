/**
 * Fotos de stock provisionales (Unsplash, licencia libre).
 *
 * El rediseño editorial necesita fotografía de ambiente que el taller aún
 * no tiene. Estas fotos ilustran el oficio —manos, tela, herramientas—
 * y nunca se presentan como trabajo propio: no entran a la galería ni a
 * la trayectoria. Cuando lleguen las fotos reales del taller, se procesan
 * con `pnpm images` y se cambia el slug en el componente que corresponda.
 *
 *     node scripts/stock-images.mjs
 *
 * Baja cada foto del CDN de Unsplash en dos anchos (WebP), mide las
 * dimensiones reales, las agrega al manifiesto de imágenes y deja los
 * créditos en `src/data/stock-credits.json`.
 */

import sharp from "sharp";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_DIR = path.join(ROOT, "public", "images", "stock");
const MANIFEST = path.join(ROOT, "src", "data", "images.manifest.json");
const CREDITS = path.join(ROOT, "src", "data", "stock-credits.json");

const WIDTHS = { large: 1800, small: 900 };
const QUALITY = 78;

const SOURCES = [
  {
    slug: "stock-corte-tela",
    cdn: "photo-1718184021018-d2158af6b321",
    page: "https://unsplash.com/photos/oshVSMH6JZQ",
    author: "SIL Group",
    note: "La página de la foto pide dar crédito a pepperlee.co.uk por la tela.",
  },
  {
    slug: "stock-cinta-saten",
    cdn: "photo-1536867520774-5b4f2628a69b",
    page: "https://unsplash.com/photos/qQKv7r1BaRw",
    author: "pina messina",
  },
  {
    slug: "stock-ruedos-jeans",
    cdn: "photo-1713880442898-0f151fba5e16",
    page: "https://unsplash.com/photos/5sHNWvDbphw",
    author: "TuanAnh Blue",
  },
  {
    slug: "stock-prensatelas",
    cdn: "photo-1497997092403-f091fcf5b6c4",
    page: "https://unsplash.com/photos/jNKv4QohAk0",
    author: "Alexander Andrews",
  },
  {
    slug: "stock-patron",
    cdn: "photo-1786276479250-e5840e89742e",
    page: "https://unsplash.com/photos/oTvBFTB0wow",
    author: "Erwin Bosman",
  },
  {
    slug: "stock-carretes",
    cdn: "photo-1758221213140-f45ab78d0478",
    page: "https://unsplash.com/photos/aQ8IxPtMZKg",
    author: "Debby Hudson",
  },
  {
    slug: "stock-maquina-manos",
    cdn: "photo-1773511237767-0e324389922a",
    page: "https://unsplash.com/photos/9m6eykr9_vU",
    author: "Phil Hearing",
  },
  {
    slug: "stock-costura-mezclilla",
    cdn: "photo-1770795264039-5e5525ed0de9",
    page: "https://unsplash.com/photos/WXuDzSIxiUo",
    author: "Saifee Art",
  },
];

async function download(cdn, width) {
  const url = `https://images.unsplash.com/${cdn}?w=${width}&q=90&fm=jpg`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} al bajar ${url}`);
  return Buffer.from(await response.arrayBuffer());
}

async function processOne({ slug, cdn }) {
  const large = await sharp(await download(cdn, WIDTHS.large))
    .webp({ quality: QUALITY })
    .toFile(path.join(OUT_DIR, `${slug}.webp`));
  const small = await sharp(await download(cdn, WIDTHS.small))
    .webp({ quality: QUALITY })
    .toFile(path.join(OUT_DIR, `${slug}-sm.webp`));

  return {
    src: `/images/stock/${slug}.webp`,
    srcSmall: `/images/stock/${slug}-sm.webp`,
    width: large.width,
    height: large.height,
    widthSmall: small.width,
    bytes: large.size,
  };
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const manifest = JSON.parse(await readFile(MANIFEST, "utf8"));
  const credits = {};

  for (const source of SOURCES) {
    const { bytes, ...entry } = await processOne(source);
    manifest[source.slug] = entry;
    credits[source.slug] = {
      author: source.author,
      page: source.page,
      license: "Unsplash License",
      ...(source.note ? { note: source.note } : {}),
    };
    console.log(
      `  ${source.slug.padEnd(26)} ${entry.width}×${entry.height}  ${(bytes / 1024).toFixed(0)} KB`,
    );
  }

  await writeFile(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  await writeFile(CREDITS, `${JSON.stringify(credits, null, 2)}\n`, "utf8");
  console.log(`\n${SOURCES.length} fotos de stock en ${path.relative(ROOT, OUT_DIR)}`);
}

await main();
