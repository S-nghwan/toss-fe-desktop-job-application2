import multipart from '@fastify/multipart';
import { allJobCatalogs } from './data/jobcatalog';
import fastify from 'fastify';
import { v4 } from 'uuid';

const data: {
  drafts: Record<
    string,
    {
      id: string;
      dataJSON: string;
      savedAt: Date;
    }
  >;
  attachments: Record<
    string,
    {
      id: string;
      filename: string;
      savedAt: Date;
    }
  >;
} = {
  drafts: {},
  attachments: {},
};

export function makeServer({ logLevel = 'info' }: { logLevel?: string }) {
  const server = fastify({
    logger: {
      level: logLevel,
      transport: {
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'SYS:standard',
        },
      },
    },
  });
  server.setNotFoundHandler((_, reply) => {
    reply.status(404).send('not found');
  });
  server.setErrorHandler((error, _, reply) => {
    console.error(error);
    reply.status(500).send('Internal server error');
  });
  server.register(multipart);

  server.get('/health', () => {
    return { ok: true };
  });

  server.get('/api/job-catalogs', async (_, reply) => {
    const errorProbability = Math.random();
    if (errorProbability > 0.9) {
      reply.status(500).send('failed to get job catalogs');
    }

    return reply.send({ positions: allJobCatalogs() });
  });
  server.post('/api/jobs/apply', async (_, reply) => {
    const errorProbability = Math.random();
    if (errorProbability > 0.9) {
      return reply.status(500).send('failed to apply job');
    }
    const id = v4();
    data.drafts = {};
    return reply.send({ id });
  });

  return server;
}
