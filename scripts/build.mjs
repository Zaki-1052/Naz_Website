// scripts/build.mjs — stitches src/partials into src/pages, copies static assets,
// and injects image dimensions into gallery manifests, producing dist/.
// Two-pass fail-fast: pass 1 validates everything in memory; pass 2 writes.
// A broken source tree never produces a partial dist/.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { imageSize } from 'image-size';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PAGES_DIR = path.join(ROOT, 'src', 'pages');
const PARTIALS_DIR = path.join(ROOT, 'src', 'partials');
const DIST = path.join(ROOT, 'dist');

// Static assets copied into dist/ (repo-relative from → dist-relative to).
// Directories copy recursively; .DS_Store is always skipped.
const STATIC_COPIES = [
  { from: 'photos', to: 'photos' },
  { from: 'fonts/HelloWordsmith.ttf', to: 'fonts/HelloWordsmith.ttf' },
  { from: 'fonts/HelloSixBoys.ttf', to: 'fonts/HelloSixBoys.ttf' },
  { from: 'fonts/Poppins-Regular.ttf', to: 'fonts/Poppins-Regular.ttf' },
  { from: 'src/css', to: 'css' },
  { from: 'src/js', to: 'js' },
  { from: 'admin', to: 'admin' },
];

// Gallery manifests: copied with per-item image dimensions (w/h) injected.
const DIMENSION_MANIFESTS = ['content/art.json', 'content/cakes.json'];

// Manifests validated for JSON syntax and copied verbatim.
const VERBATIM_MANIFESTS = ['content/posts.json'];

const INCLUDE_PATTERN = /<!--\s*build:include\s+([\w.-]+)\s*-->/g;

class BuildError extends Error {}

function log(message) {
  process.stdout.write(`${message}\n`);
}

function fail(message) {
  process.stderr.write(`ERROR: ${message}\n`);
  process.exit(1);
}

// Empties dist/ instead of deleting the directory itself so a local static
// server whose working directory is dist/ doesn't wedge the build.
function emptyDist() {
  fs.mkdirSync(DIST, { recursive: true });
  for (const entry of fs.readdirSync(DIST)) {
    fs.rmSync(path.join(DIST, entry), { recursive: true, force: true });
  }
}

// macOS resolves paths case-insensitively but Netlify's Linux runner does not,
// so every repo path is verified segment-by-segment with exact case.
function assertRepoPathCase(relPath) {
  let dir = ROOT;
  for (const segment of relPath.split('/')) {
    let entries;
    try {
      entries = fs.readdirSync(dir);
    } catch {
      throw new BuildError(`path not found: ${relPath} (missing directory: ${path.relative(ROOT, dir)})`);
    }
    if (!entries.includes(segment)) {
      throw new BuildError(`path not found with exact case: ${relPath} (no "${segment}" in ${path.relative(ROOT, dir) || '.'})`);
    }
    dir = path.join(dir, segment);
  }
}

function loadPartials() {
  const partials = new Map();
  for (const name of fs.readdirSync(PARTIALS_DIR)) {
    if (name.endsWith('.html')) {
      partials.set(name, fs.readFileSync(path.join(PARTIALS_DIR, name), 'utf8'));
    }
  }
  return partials;
}

function buildPage(fileName, source, partials) {
  const stitched = source.replace(INCLUDE_PATTERN, (_match, partialName) => {
    if (!partials.has(partialName)) {
      throw new BuildError(`${fileName}: unknown partial "${partialName}" (have: ${[...partials.keys()].join(', ')})`);
    }
    return partials.get(partialName).trimEnd();
  });
  if (/build:include/.test(stitched)) {
    throw new BuildError(`${fileName}: unresolved build:include marker after stitching`);
  }
  const pageName = fileName.replace(/\.html$/, '');
  return stitched.replace(`data-page="${pageName}"`, `data-page="${pageName}" aria-current="page"`);
}

function buildManifest(relPath, { withDimensions }) {
  const raw = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  let data;
  try {
    data = JSON.parse(raw);
  } catch (error) {
    throw new BuildError(`${relPath}: invalid JSON (${error.message})`);
  }
  if (!Array.isArray(data.items)) {
    throw new BuildError(`${relPath}: expected top-level {"items": [...]}`);
  }
  if (!withDimensions) {
    return { data, count: data.items.length };
  }
  const items = data.items.map((item, index) => {
    if (typeof item.src !== 'string' || !item.src.startsWith('/')) {
      throw new BuildError(`${relPath} item ${index}: "src" must be a root-relative path starting with "/"`);
    }
    if (typeof item.alt !== 'string' || item.alt.trim() === '') {
      throw new BuildError(`${relPath} item ${index} (${item.src}): "alt" is required`);
    }
    const repoRel = item.src.slice(1);
    assertRepoPathCase(repoRel);
    const { width, height } = imageSize(path.join(ROOT, repoRel));
    if (!width || !height) {
      throw new BuildError(`${relPath} item ${index}: could not read dimensions of ${item.src}`);
    }
    return { ...item, w: width, h: height };
  });
  return { data: { items }, count: items.length };
}

function copyFiltered(from, to) {
  fs.cpSync(from, to, {
    recursive: true,
    filter: (source) => path.basename(source) !== '.DS_Store',
  });
}

function main() {
  // Pass 1 — validate and assemble everything in memory.
  const partials = loadPartials();
  if (partials.size === 0) {
    throw new BuildError(`no partials found in ${path.relative(ROOT, PARTIALS_DIR)}`);
  }

  const pageFiles = fs.readdirSync(PAGES_DIR).filter((name) => name.endsWith('.html'));
  if (pageFiles.length === 0) {
    throw new BuildError(`no pages found in ${path.relative(ROOT, PAGES_DIR)}`);
  }
  const builtPages = pageFiles.map((fileName) => ({
    fileName,
    html: buildPage(fileName, fs.readFileSync(path.join(PAGES_DIR, fileName), 'utf8'), partials),
  }));

  for (const { from } of STATIC_COPIES) {
    assertRepoPathCase(from);
  }

  const builtManifests = [
    ...DIMENSION_MANIFESTS.map((relPath) => ({ relPath, ...buildManifest(relPath, { withDimensions: true }) })),
    ...VERBATIM_MANIFESTS.map((relPath) => ({ relPath, ...buildManifest(relPath, { withDimensions: false }) })),
  ];

  // Pass 2 — wipe dist/ contents and write everything.
  emptyDist();

  for (const { fileName, html } of builtPages) {
    fs.writeFileSync(path.join(DIST, fileName), html);
    log(`built: ${fileName}`);
  }

  for (const { from, to } of STATIC_COPIES) {
    const dest = path.join(DIST, to);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    copyFiltered(path.join(ROOT, from), dest);
  }
  log(`copied: ${STATIC_COPIES.length} static entries`);

  for (const { relPath, data, count } of builtManifests) {
    const dest = path.join(DIST, relPath);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, `${JSON.stringify(data, null, 2)}\n`);
    log(`manifest validated: ${relPath} (${count} items)`);
  }

  log(`build complete → ${path.relative(ROOT, DIST)}/`);
}

try {
  main();
} catch (error) {
  if (error instanceof BuildError) {
    fail(error.message);
  }
  throw error;
}
