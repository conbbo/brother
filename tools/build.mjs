import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';

const output = new URL('../dist/', import.meta.url);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await Promise.all([
  cp(new URL('../index.html', import.meta.url), new URL('index.html', output)),
  cp(new URL('../src/', import.meta.url), new URL('src/', output), { recursive: true }),
]);

const html = await readFile(new URL('index.html', output), 'utf8');
if (!html.includes('src/main.js')) throw new Error('构建入口缺失');
await writeFile(new URL('.nojekyll', output), '');
console.log('构建完成：dist/');
