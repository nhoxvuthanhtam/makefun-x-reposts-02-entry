// Entry for make.fun's bounty "Get the most reposts and likes on make.fun's newest X posts"
// (slug: makefun-x-reposts-02), entered by @thanh-tam-vu.
//
// What this program does (Node 22, standard library only, no network):
// it copies POSTS.json from the repository root to the output directory,
// where the make.fun grader reads it. POSTS.json names the entrant's own
// posts on X — each one a quote of a different recent post by @makefunai,
// carrying "make.fun" and the entrant's play code in its own words.
// The posts themselves are the entry; this program only hands in their
// addresses, and nothing it writes about the posts is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Validate POSTS.json before handing it in: it must be {"posts": [...]}
// with 1 to 15 post addresses, each a string. A malformed file fails here
// with a clear message instead of being refused by the grader.
let postsJson: string;
try {
  postsJson = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
} catch (err) {
  console.error(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

let parsed: { posts?: unknown };
try {
  parsed = JSON.parse(postsJson) as { posts?: unknown };
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

const posts = parsed.posts;
if (
  !Array.isArray(posts) ||
  posts.length < 1 ||
  posts.length > 15 ||
  posts.some((post) => typeof post !== 'string' || post.length === 0)
) {
  console.error('POSTS.json must name 1 to 15 post addresses: {"posts": ["https://x.com/<handle>/status/<id>"]}');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
