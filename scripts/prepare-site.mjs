import { cp, mkdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { root } from './source.mjs';

const out = join(root, 'site');
await rm(out, { recursive: true, force: true });
await mkdir(join(out, 'assets'), { recursive: true });
await cp(join(root, 'index.html'), join(out, 'index.html'));
await cp(join(root, 'src'), join(out, 'src'), { recursive: true });
await cp(join(root, 'assets', 'rescene'), join(out, 'assets', 'rescene'), { recursive: true });
await cp(join(root, 'assets', 'audio'), join(out, 'assets', 'audio'), { recursive: true });
console.log('Prepared clean static site bundle in site/ (ready for GitHub Pages / Cloudflare Pages / EdgeOne Pages).');
