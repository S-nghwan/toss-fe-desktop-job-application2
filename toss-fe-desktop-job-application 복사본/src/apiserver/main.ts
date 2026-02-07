import { makeServer } from 'apiserver/server';

import { apiServerConfig } from '../../iso.config';

const config = apiServerConfig();
const server = makeServer({});

server.listen({ port: config.port, host: config.host }, (err, addr) => {
  console.log(err ?? `Server listening at ${addr}`);
});
