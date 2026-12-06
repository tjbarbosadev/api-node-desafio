import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { db } from '../database/client.ts';
import { courses } from '../database/schema.ts';
import { getCourseSchema } from '../schemas/get-course-schema.ts';

export const getCoursesRoute: FastifyPluginAsyncZod = async (server) => {
  server.get(
    '/api/courses',
    getCourseSchema,
    async (request: any, reply: any) => {
      const result = await db
        .select({
          id: courses.id,
          title: courses.title,
        })
        .from(courses);
      return reply.send({ courses: result });
    },
  );
};
