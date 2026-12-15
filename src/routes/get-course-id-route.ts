import { eq } from 'drizzle-orm';
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { db } from '../database/client.ts';
import { courses } from '../database/schema.ts';
import { getCourseByIdSchema } from '../schemas/get-course-id-schema.ts';
import { getAuthenticatedUserFromRequest } from '../utils/get-authenticated-user-from-request.ts';

export const getCoursesByIdRoute: FastifyPluginAsyncZod = async (server) => {
  server.get(
    '/api/courses/:id',
    getCourseByIdSchema,
    async (request, reply) => {
      const user = getAuthenticatedUserFromRequest(request);

      type Params = {
        id: string;
      };

      const params = request.params as Params;
      const { id } = params;

      const result = await db.select().from(courses).where(eq(courses.id, id));

      if (result.length > 0) {
        return { course: result[0] };
      }

      reply.status(404).send({ message: 'Course not found' });
    },
  );
};
