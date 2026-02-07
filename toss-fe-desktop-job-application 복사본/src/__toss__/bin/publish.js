import fs from 'fs';
import { findUp } from 'find-up';
import fsextra from 'fs-extra';
import { globby } from 'globby';
import path from 'node:path';
import { build } from 'vite';

run();

async function run() {
  const p = await findUp('package.json');
  if (p == null) {
    throw new Error('package.json not found');
  }
  const packageDir = path.dirname(p);
  const publishDir = path.join(packageDir, 'publish');
  const ctx = { packageDir, publishDir };

  // 1. copy packageRoot to packageRoot/publish
  await copyPackageToPublishDir(ctx, {
    // renameDestination: ({ to }) => to.replace(/\.skeleton\./g, '.'),
  });

  // 2. remove .example. in import paths under directory publish/src
  await removeFromImportPaths(ctx, {
    filesUnder: path.join(ctx.publishDir, 'src'),
    remove: '.example.',
  });

  // 4. bundle examples service in the mini-uglified format
  await bundleExample(ctx, { outDir: path.join(ctx.publishDir, 'public') });
  await fs.renameSync(
    path.join(ctx.publishDir, 'public/examples/index.example.html'),
    path.join(ctx.publishDir, 'public/examples/index.html'),
  );
}

async function copyPackageToPublishDir(ctx, { renameDestination }) {
  if (fs.existsSync(ctx.publishDir)) {
    fs.rmSync(ctx.publishDir, { recursive: true });
  }
  fs.mkdirSync(ctx.publishDir);

  const paths = await globby(`${ctx.packageDir}/**`, {
    ignoreFiles: [path.join(ctx.packageDir, '.publishignore')],
    dot: true,
  });
  for (const p of paths) {
    const from = ctx.packageDir;
    const to = path.join(ctx.publishDir, p.slice(ctx.packageDir.length + 1));
    await fsextra.copy(
      p,
      path.relative(from, renameDestination != null ? renameDestination({ from, to }) : to),
    );
  }
}
async function removeFromImportPaths(ctx, { filesUnder, remove }) {
  const paths = await globby(`${filesUnder}/**/*.{js,ts,jsx,tsx,html}`);
  for (const p of paths) {
    const content = fs.readFileSync(p, 'utf-8');
    fs.writeFileSync(
      p,
      content.replace(new RegExp(`(\\w)${remove}?(['"])`), (_, p1, p2) => `${p1}${p2}`),
    );
  }
  return;
}
async function bundleExample(ctx, { outDir }) {
  return build({
    configFile: path.join(ctx.packageDir, 'vite.config.example.js'),
    base: '/examples',
    build: {
      outDir,
      minify: true,
    },
  });
}
