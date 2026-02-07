import '@testing-library/jest-dom';

import { makeServer } from './src/apiserver/server';
import { afterEach, beforeAll, beforeEach, vi } from 'vitest';

let apiServer: { close: () => void } | null = null;
beforeAll(() => {
  location.href = 'http://localhost:3001';
});
beforeEach(async () => {
  const server = makeServer({ logLevel: 'error' });

  apiServer = await new Promise((resolve, reject) =>
    server.listen({ host: 'localhost', port: 3001 }, err => {
      if (err) {
        reject(err);
      } else {
        resolve(server);
      }
    })
  );
});
afterEach(() => {
  apiServer?.close();

  vi.useRealTimers();
});
