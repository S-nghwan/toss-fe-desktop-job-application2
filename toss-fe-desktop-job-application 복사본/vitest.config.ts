import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config.mts';

// eslint-disable-next-line @typescript-eslint/naming-convention
const __filename = fileURLToPath(import.meta.url);
// eslint-disable-next-line @typescript-eslint/naming-convention
const __dirname = path.dirname(__filename);

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      exclude: ['node_modules', 'publish'],
      environment: 'happy-dom',

      testTimeout: 30_000,
      globals: true,
      setupFiles: [path.join(__dirname, './vitest.setup.ts')],

      /**
       * no concurrency in react-testing-library yet
       */
      maxConcurrency: 1,
      fileParallelism: false,
    },
  })
);
