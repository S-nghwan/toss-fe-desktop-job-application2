/// <reference types="vitest" />
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import paths from 'vite-tsconfig-paths';

import { apiServerConfig } from './iso.config';
import { makeServer } from './src/apiserver/server';

const config = apiServerConfig();
const server = makeServer({});
server.listen({ port: config.port, host: config.host }, (err, addr) => {
  console.log(err ?? `Server listening at ${addr}`);
});

export default defineConfig({
  plugins: [paths(), react()],
  root: '.',
  server: {
    open: true,
    proxy: {
      '/api': {
        target: `http://${config.host}:${config.port}`,
        changeOrigin: true,
        secure: false,
      },
    },
  },
  build: {
    rollupOptions: {
      input: './index.html',
      onwarn: (warning, warn) => {
        // https://github.com/TanStack/query/issues/5175#issuecomment-1482196558
        if (warning.code === 'MODULE_LEVEL_DIRECTIVE') {
          return;
        }
        warn(warning);
      },
    },
  },
});
