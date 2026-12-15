import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { db } from '../database/client.ts';
import { courses } from '../database/schema.ts';
import { createCourseSchema } from '../schemas/create-course-schema.ts';

export const createCoursesRoute: FastifyPluginAsyncZod = async (server) => {
  server.post('/api/courses', createCourseSchema, async (request, reply) => {
    const { title, description } = request.body;

    const result = await db
      .insert(courses)
      .values({
        title,
        description,
      })
      .returning();

    return reply.status(201).send({ courseID: result[0].id });
  });
};
