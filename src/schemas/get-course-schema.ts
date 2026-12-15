import z from 'zod';
import { checkRequestJwt } from '../routes/hooks/check-request-jwt.ts';
import { checkUserRole } from '../routes/hooks/check-user-role.ts';

export const getCourseSchema = {
  preHandler: [checkRequestJwt, checkUserRole('manager')],
  schema: {
    tags: ['courses'],
    summary: 'Get all courses',
    description: 'This endpoint retrieves a list of all courses.',
    querystring: z.object({
      search: z
        .string()
        .optional()
        .describe('Search term to filter courses by title.'),
      orderBy: z
        .enum(['title', 'id'])
        .optional()
        .default('title')
        .describe('Field to order the courses by.'),
      page: z.coerce
        .number()
        .optional()
        .default(1)
        .describe('Page number for pagination.'),
    }),
    response: {
      200: z.object({
        courses: z.array(
          z.object({
            id: z.string().uuid(),
            title: z.string(),
            enrollees: z
              .number()
              .describe('Number of users enrolled in the course.'),
          }),
        ),
        total: z
          .number()
          .describe('Total number of courses matching the search criteria.'),
      }),
    },
  },
};
