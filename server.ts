import { eq } from 'drizzle-orm';
import fastify from 'fastify';
import { db } from './src/database/client.ts';
import { courses } from './src/database/schema.ts';

const server = fastify({
  logger: {
    transport: {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss Z',
        ignore: 'pid,hostname',
      },
    },
  },
});
server.get('/api/courses', async (request: any, reply: any) => {
  const result = await db
    .select({
      id: courses.id,
      title: courses.title,
    })
    .from(courses);
  return reply.send({ courses: result });
});

server.get('/api/courses/:id', async (request, reply) => {
  type Params = {
    id: string;
  };

  const params = request.params as Params;
  const { id } = params;

  const result = await db.select().from(courses).where(eq(courses.id, id));

  if (result.length > 0) {
    return { course: result[0] };
  }

  return reply.status(404).send();
});

server.post('/api/courses', async (request, reply) => {
  type Body = {
    title: string;
    description: string;
  };

  const { title, description } = request.body as Body;

  const result = await db
    .insert(courses)
    .values({
      title,
      description,
    })
    .returning();

  return reply.status(201).send({ courseID: result[0].id });
});

server.listen({ port: 3001 }).then(() => {
  console.log('Server is running on port 3001');
});
