import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import z from 'zod';
import { db } from '../database/client.ts';
import { courses } from '../database/schema.ts';

export const createCoursesRoute: FastifyPluginAsyncZod = async (server) => {
  server.post(
    '/api/courses',
    {
      schema: {
        tags: ['courses'],
        summary: 'Create a new course',
        description:
          'This endpoint allows you to create a new course by providing a title and description.',
        body: z.object({
          title: z.string().min(3, 'Title must be at least 3 characters long'),
          description: z.string(),
        }),
        response: {
          201: z.object({
            courseID: z.string().uuid(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { title, description } = request.body;

      const result = await db
        .insert(courses)
        .values({
          title,
          description,
        })
        .returning();

      return reply.status(201).send({ courseID: result[0].id });
    },
  );
};
