import { readFile, readdir } from 'node:fs/promises';
import { extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../src/content/docs/', import.meta.url));
const failures = [];
const files = [];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (['.md', '.mdx'].includes(extname(entry.name))) files.push(path);
  }
}

await walk(root);

const routeFor = (file) => {
  const name = relative(root, file).split(sep).join('/').replace(/\.(md|mdx)$/, '');
  return name === 'index' ? '/' : `/${name}/`;
};

const routes = new Set(files.map(routeFor));
const titles = new Map();

for (const file of files) {
  const source = (await readFile(file, 'utf8')).replaceAll('\r\n', '\n');
  const display = relative(root, file).split(sep).join('/');
  const frontmatter = source.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  const title = frontmatter.match(/^title:\s*["']?([^\n"']+)/m)?.[1]?.trim();
  const description = frontmatter.match(/^description:\s*["']?([^\n"']+)/m)?.[1]?.trim();
  if (!title) failures.push(`${display}: missing title frontmatter`);
  if (!description) failures.push(`${display}: missing description frontmatter`);
  if (/^#\s+/m.test(source.replace(/^---[\s\S]*?---\s*/, ''))) failures.push(`${display}: duplicate H1`);
  if (/gitbook\.io|\{%|\{% endhint|\/pages\/[A-Za-z0-9]+/.test(source)) failures.push(`${display}: contains a GitBook migration artifact`);
  if (/\b(?:relay\.vastbrowser\.com|controlpanel\.vastbrowser\.com)\b|vast:(?:relay|storage|passwords|network|browser):/.test(source)) failures.push(`${display}: contains a prohibited private implementation reference`);
  if (/current 0\.(?:4\.[23]|5\.[05]|6\.0) release|0\.(?:4\.[23]|5\.[05]|6\.0)\*\* is the current direct|current direct release(?: is)?,? `?0\.(?:5\.[05]|6\.0)/i.test(source)) failures.push(`${display}: outdated current-release claim`);
  if (!display.startsWith('releases/')) {
    if (/Labs (?:is |start[s]? )?disabled on a fresh profile|Vast Labs disabled|vault starts locked|Provides a local encrypted credential vault|Labs-gated local password vault|Password Manager\s*\|\s*Labs/.test(source)) failures.push(`${display}: obsolete native password or Labs-default guidance`);
  }
  if (display === 'developers/internal-pages.md') {
    const routeTable = source.match(/^\| Route[^\n]*\n\|[- |]+\n(?:\|[^\n]*\n)+/m)?.[0] ?? '';
    for (const route of ['vast://automation', 'vast://network', 'vast://diagnostics']) {
      if (!routeTable.includes('`' + route + '`')) failures.push(`${display}: ${route} must remain inside the route table`);
    }
  }
  if (title) {
    if (titles.has(title)) failures.push(`${display}: duplicate title also used by ${titles.get(title)}`);
    titles.set(title, display);
  }

  for (const match of source.matchAll(/\]\((\/[A-Za-z0-9_./-]+)(?:#[^)]+)?\)/g)) {
    const target = match[1].endsWith('/') ? match[1] : `${match[1]}/`;
    if (!routes.has(target) && !target.startsWith('/assets/') && !target.startsWith('/logos/')) {
      failures.push(`${display}: broken internal link ${match[1]}`);
    }
  }
}

const extensions = await readFile(join(root, 'extensions/extensions.md'), 'utf8');
if (!/listing URL/i.test(extensions) || !/Install in Vast/.test(extensions) || /navigation remains guarded/i.test(extensions)) failures.push('extensions: must describe in-store Install in Vast and listing-URL installs, without the retired guarded-navigation claim');
if (!/Manifest V2 extensions that block web requests/.test(extensions)) failures.push('extensions: must explain that MV2 blocking-webRequest extensions are not loaded');
const policies = await readFile(join(root, 'extensions/publishing-and-policies.md'), 'utf8');
if (!policies.includes('GPL-3.0-only') || /MIT License applies to Vast-owned/.test(policies)) failures.push('publishing policies: must identify GPL-3.0-only desktop source separately from third-party licenses');
const config = await readFile(new URL('../astro.config.mjs', import.meta.url), 'utf8');
if (!routes.has('/releases/1-1-0/')) failures.push('missing historical 1.1.0 release page');
if (!routes.has('/releases/1-2-4/')) failures.push('missing current 1.2.4 release page');
if (!config.includes("'releases/1-2-4'")) failures.push('missing 1.2.4 sidebar release entry');
for (const page of ['index.mdx', 'developers/faq.md']) {
  const source = await readFile(join(root, page), 'utf8');
  if (!source.includes('](/releases/1-2-4/)')) failures.push(`${page}: must link to the current release notes`);
}
if (!routes.has('/releases/0-6-0/')) failures.push('missing historical 0.6.0 release page');
if (!routes.has('/releases/0-5-5/')) failures.push('missing historical 0.5.5 release page');
const currentRelease = await readFile(join(root, 'releases/1-2-4.md'), 'utf8');
for (const heading of ["What's new", 'Improvements and fixes', 'Important upgrade information', 'Known limitations', 'Verified release artifacts']) {
  if (!currentRelease.includes(`## ${heading}`)) failures.push(`1.2.4 release notes: missing ${heading} section`);
}
for (const asset of ['Vast-Setup-1.2.4.exe', 'Vast-1.2.4-Portable.exe', 'VastUpdater-1.2.4.exe', 'Vast-1.2.4-x86_64.AppImage']) {
  if (!currentRelease.includes(`/download/v1.2.4/${asset}`)) failures.push(`1.2.4 release notes: missing verified artifact ${asset}`);
}
if (!/Linux/.test(currentRelease) || !/password[- ]manager/i.test(currentRelease)) failures.push('1.2.4 release notes: must describe Linux and password-manager extensions');
const previousRelease = await readFile(join(root, 'releases/0-5-5.md'), 'utf8');
if (!/0\.5\.4 was published earlier the same day and withdrawn/.test(previousRelease)) failures.push('0.5.5 release notes: must disclose the withdrawn 0.5.4');
const installation = await readFile(join(root, 'get-started/installation-and-updates.md'), 'utf8');
if (!/## Linux AppImage/.test(installation) || !/latest-linux\.yml/.test(installation)) failures.push('installation: must document the Linux AppImage and its update feed');
const videoAudio = await readFile(join(root, 'labs/video-and-audio.md'), 'utf8');
if (/bundled local runtime|expected to include the required runtime/i.test(videoAudio) || !/Download & Install/.test(videoAudio)) failures.push('video and audio: must describe the separately downloaded module');

if (files.length < 40) failures.push(`expected at least 40 documentation pages, found ${files.length}`);

if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Validated ${files.length} documentation pages.`);
}
