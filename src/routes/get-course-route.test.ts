import { randomUUID } from 'node:crypto';
import request from 'supertest';
import { expect, test } from 'vitest';
import { server } from '../app';
import { makeCourse } from '../tests/factories/make-course';

test('get course route', async () => {
  await server.ready(); // Ensure the server is ready before making requests

  const titleID = randomUUID(); // Generate a unique title for the course

  const course = await makeCourse(titleID); // Create a course to ensure there is a valid ID for testing

  const response = await request(server.server).get(
    `/api/courses?search=${titleID}`,
  );

  expect(response.status).toBe(200);
  expect(response.body).toEqual({
    total: 1,
    courses: [
      {
        id: course.id,
        title: course.title,
        enrollees: 0,
      },
    ],
  });

  console.log('Response body:', response.body); // Log the response body for debugging
});
