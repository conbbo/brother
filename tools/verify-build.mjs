import { spawnSync } from 'node:child_process';

const build = spawnSync(process.execPath, ['tools/build.mjs'], { stdio: 'inherit' });
if (build.error || build.status !== 0) process.exit(build.status || 1);
const server = spawnSync(process.execPath, [new URL('serve.mjs', import.meta.url).pathname], {
  cwd: 'dist',
  env: { ...process.env, PORT: process.env.PORT || '4173' },
  stdio: 'inherit',
});
if (server.error || server.status !== 0) process.exit(server.status || 1);
