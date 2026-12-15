import z from 'zod';
import { checkRequestJwt } from '../routes/hooks/check-request-jwt.ts';
import { checkUserRole } from '../routes/hooks/check-user-role.ts';

export const createCourseSchema = {
  preHandler: [checkRequestJwt, checkUserRole('manager')],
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
};
