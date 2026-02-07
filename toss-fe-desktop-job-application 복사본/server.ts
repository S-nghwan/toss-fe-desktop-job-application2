import { Hono } from 'hono';

const server = new Hono();

server.get('/api/hello-world', async c => {
  return c.text('Hello World');
});

export default server;
