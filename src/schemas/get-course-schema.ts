import z from 'zod';

export const getCourseSchema = {
  schema: {
    tags: ['courses'],
    summary: 'Get all courses',
    description: 'This endpoint retrieves a list of all courses.',
    response: {
      200: z.object({
        courses: z.array(
          z.object({
            id: z.string().uuid(),
            title: z.string(),
          }),
        ),
      }),
    },
  },
};
