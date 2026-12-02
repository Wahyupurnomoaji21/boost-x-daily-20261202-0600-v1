// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261202-0600), Node 22, standard library only.
//
// The entry itself is the posts on X: up to four of our own posts, each one a
// quote of, or a direct reply to, a different one of make.fun's newest posts
// on x.com/makefunai, all from the single public account @Aairdropp_Id. Every
// post carries make.fun in its own words plus our play code, and the account
// likes each make.fun post it answers. The house reads the addresses from
// POSTS.json in this repository and the reposts, quotes and likes from X.
//
// All this program does is hand POSTS.json to the output directory: it reads
// the file, makes sure it is a JSON object with a "posts" list of at most
// four X post addresses (no repeats), and writes the very same bytes out so
// the grader sees exactly what the repository holds. Nothing it writes is
// scored. While the posts are still being drafted, POSTS.json holds an empty
// list; the real addresses replace the placeholder before submitting.
//
// Local run, the way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The repository root is the directory this file lives in; a local run may
// point somewhere else through MAKEFUN_BOT_DIR instead.
const repoRoot = process.env.MAKEFUN_BOT_DIR
  ?? fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postsPath = join(repoRoot, 'POSTS.json');
const outPath = join(outDir, 'POSTS.json');

function die(reason) {
  console.error(`main.ts: ${reason}`);
  process.exit(1);
}

// Pull the numeric post id out of an X address, or return null when the
// address is not a post address at all. Accepts x.com and twitter.com, with
// www. or mobile. in front, in both /status/<id> and /i/web/status/<id> form.
function postIdOf(address) {
  if (typeof address !== 'string') return null;
  let url;
  try {
    url = new URL(address);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:') return null;
  const host = url.hostname.replace(/^(www|mobile)\./, '');
  if (host !== 'x.com' && host !== 'twitter.com') return null;
  const parts = url.pathname.split('/').filter(Boolean);
  const last = parts[parts.length - 1];
  if (!/^\d+$/.test(last ?? '')) return null;
  if (parts.length === 3 && parts[1] === 'status') return last;
  if (parts.length === 4 && parts[0] === 'i' && parts[1] === 'web' && parts[2] === 'status') return last;
  return null;
}

let bytes;
try {
  bytes = readFileSync(postsPath);
} catch (err) {
  die(`cannot read ${postsPath}: ${err.message}`);
}

let doc;
try {
  doc = JSON.parse(bytes.toString('utf8'));
} catch (err) {
  die(`POSTS.json is not valid JSON: ${err.message}`);
}

if (doc === null || typeof doc !== 'object' || !Array.isArray(doc.posts)) {
  die('POSTS.json must be an object with a "posts" array.');
}

if (doc.posts.length > 4) {
  die(`POSTS.json lists ${doc.posts.length} posts; at most 4 are allowed.`);
}

const ids = [];
for (const address of doc.posts) {
  const id = postIdOf(address);
  if (id === null) die(`not an X post address: ${String(address)}`);
  if (ids.includes(id)) die(`post ${id} is listed twice.`);
  ids.push(id);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, bytes);
console.log(`Copied ${doc.posts.length} post address(es) to ${outPath}.`);
