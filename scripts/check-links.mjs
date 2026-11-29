// Fails on broken internal links. dist/ is served under BASE_PATH, so a link
// that forgets the base prefix is caught too. External links are skipped.
import { cp, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { LinkChecker } from 'linkinator';

const base = (process.env.BASE_PATH ?? '').replace(/^\/|\/$/g, '');
const root = await mkdtemp(join(tmpdir(), 'links-'));
await cp('dist', join(root, base), { recursive: true });

const result = await new LinkChecker().check({
  path: join(base, 'index.html'),
  serverRoot: root,
  recurse: true,
  linksToSkip: ['^https?://(?!localhost)'],
});
await rm(root, { recursive: true, force: true });

const broken = result.links.filter((link) => link.state === 'BROKEN');
for (const link of broken) console.error(`Broken: ${link.url} (on ${link.parent})`);
console.log(`Checked ${result.links.length} links, ${broken.length} broken.`);
process.exit(broken.length || !result.links.length ? 1 : 0);
