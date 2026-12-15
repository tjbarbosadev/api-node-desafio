import z from 'zod';
import { checkRequestJwt } from '../routes/hooks/check-request-jwt.ts';

export const getCourseByIdSchema = {
  preHandler: [checkRequestJwt],
  schema: {
    tags: ['courses'],
    summary: 'Get a course by ID',
    description:
      'This endpoint retrieves a specific course by its unique identifier (ID).',
    response: {
      200: z.object({
        course: z.object({
          id: z.string().uuid(),
          title: z.string(),
          description: z.string().nullable(),
        }),
      }),
      404: z.object({
        message: z.string(),
      }),
    },
    params: z.object({
      id: z.uuid(),
    }),
  },
};
