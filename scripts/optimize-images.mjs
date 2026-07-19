// scripts/optimize-images.mjs — one-time retrofit for existing photos/ originals.
// Downsizes to ≤2048px longest side, re-encodes in place (same format), strips EXIF
// (auto-orienting first), normalizes .JPG/.JPEG/.PNG extensions to lowercase, and
// fixes file permissions. Idempotent: already-small files are skipped.
//
// Run by Zaki, never by CI:
//   node scripts/optimize-images.mjs --dry-run   # report only, writes nothing
//   node scripts/optimize-images.mjs             # real run (commit first; git is the undo)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PHOTOS = path.join(ROOT, 'photos');
const MAX_DIMENSION = 2048;
const JPEG_QUALITY = 82;
const DRY_RUN = process.argv.includes('--dry-run');

const IMAGE_EXT = /\.(jpe?g|png)$/i;

function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else if (IMAGE_EXT.test(entry.name)) files.push(full);
  }
  return files;
}

function lowercaseTarget(filePath) {
  const dir = path.dirname(filePath);
  const ext = path.extname(filePath);
  const base = path.basename(filePath, ext);
  return path.join(dir, `${base}${ext.toLowerCase()}`);
}

async function processFile(filePath) {
  const rel = path.relative(ROOT, filePath);
  const before = fs.statSync(filePath).size;
  const meta = await sharp(filePath).metadata();
  const isPng = meta.format === 'png';
  const longest = Math.max(meta.width, meta.height);
  const target = lowercaseTarget(filePath);
  const needsRename = target !== filePath;
  const needsResize = longest > MAX_DIMENSION;
  // Heuristic: >0.6 bytes/pixel for a JPEG means it was never compressed for web.
  const needsRecode = !isPng && before / (meta.width * meta.height) > 0.6;

  if (!needsRename && !needsResize && !needsRecode) {
    return { rel, before, after: before, action: 'skip (already optimized)' };
  }

  const actions = [];
  if (needsResize) actions.push(`resize ${meta.width}x${meta.height} → ≤${MAX_DIMENSION}`);
  if (needsRecode) actions.push('re-encode');
  if (needsRename) actions.push(`rename → ${path.basename(target)}`);

  if (DRY_RUN) {
    return { rel, before, after: before, action: `WOULD ${actions.join(', ')}` };
  }

  let pipeline = sharp(filePath).rotate().resize({
    width: MAX_DIMENSION,
    height: MAX_DIMENSION,
    fit: 'inside',
    withoutEnlargement: true,
  });
  pipeline = isPng
    ? pipeline.png({ compressionLevel: 9 })
    : pipeline.jpeg({ quality: JPEG_QUALITY, mozjpeg: true });

  const buffer = await pipeline.toBuffer();
  // Case-only renames need a two-step move on macOS's case-insensitive filesystem.
  if (needsRename) {
    const tmp = `${filePath}.optimize-tmp`;
    fs.renameSync(filePath, tmp);
    fs.writeFileSync(target, buffer);
    fs.rmSync(tmp);
  } else {
    fs.writeFileSync(filePath, buffer);
  }
  fs.chmodSync(target, 0o644);
  const after = fs.statSync(target).size;
  return { rel, before, after, action: actions.join(', ') };
}

const files = walk(PHOTOS);
if (files.length === 0) {
  process.stderr.write('ERROR: no images found under photos/\n');
  process.exit(1);
}

process.stdout.write(`${DRY_RUN ? '[dry run] ' : ''}scanning ${files.length} images under photos/\n\n`);

let totalBefore = 0;
let totalAfter = 0;
for (const file of files) {
  const { rel, before, after, action } = await processFile(file);
  totalBefore += before;
  totalAfter += after;
  const mb = (n) => (n / 1024 / 1024).toFixed(2);
  process.stdout.write(`${rel}: ${mb(before)}MB → ${mb(after)}MB  [${action}]\n`);
}

const pct = totalBefore === 0 ? 0 : Math.round((1 - totalAfter / totalBefore) * 100);
process.stdout.write(
  `\ntotal: ${(totalBefore / 1024 / 1024).toFixed(1)}MB → ${(totalAfter / 1024 / 1024).toFixed(1)}MB (${pct}% smaller)\n`
);
if (DRY_RUN) process.stdout.write('dry run — nothing was written\n');
