import { randomUUID } from 'crypto';
import request from 'supertest';
import { expect, test } from 'vitest';
import { server } from '../app.ts';
import { makeCourse } from '../tests/factories/make-course.ts';

test('get course by ID', async () => {
  await server.ready(); // Ensure the server is ready before making requests

  const course = await makeCourse(); // Create a course to ensure there is a valid ID for testing

  const response = await request(server.server).get(
    `/api/courses/${course.id}`,
  );

  expect(response.status).toBe(200);
  expect(response.body).toEqual({
    course: {
      id: expect.any(String),
      title: expect.any(String),
      description: null,
    },
  });
});

test('get course by ID - not found', async () => {
  await server.ready(); // Ensure the server is ready before making requests

  const nonExistentId = randomUUID(); // Generate a random UUID that does not exist in the database

  const response = await request(server.server).get(
    `/api/courses/${nonExistentId}`,
  );

  expect(response.status).toBe(404);
});
