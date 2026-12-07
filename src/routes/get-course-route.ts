import { and, asc, ilike, type SQL } from 'drizzle-orm';
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { db } from '../database/client.ts';
import { courses } from '../database/schema.ts';
import { getCourseSchema } from '../schemas/get-course-schema.ts';

export const getCoursesRoute: FastifyPluginAsyncZod = async (server) => {
  server.get('/api/courses', getCourseSchema, async (request, reply) => {
    const { search, orderBy, page } = request.query;

    const conditions: SQL[] = [];
    if (search) {
      conditions.push(ilike(courses.title, `%${search}%`));
    }

    const [result, total] = await Promise.all([
      db
        .select({
          id: courses.id,
          title: courses.title,
        })
        .from(courses)
        .orderBy(asc(courses[orderBy]))
        .offset((page - 1) * 2)
        .limit(2)
        .where(and(...conditions)),
      db.$count(courses, and(...conditions)),
    ]);

    return reply.send({ courses: result, total });
  });
};
