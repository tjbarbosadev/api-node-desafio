import { randomUUID } from 'crypto';
import request from 'supertest';
import { expect, test } from 'vitest';
import { server } from '../app.ts';
import { makeCourse } from '../tests/factories/make-course.ts';
import { makeAuthenticatedUser } from '../tests/factories/make-user.ts';

test('get course by ID', async () => {
  await server.ready();

  const { token } = await makeAuthenticatedUser('student');
  const course = await makeCourse();

  const response = await request(server.server)
    .get(`/api/courses/${course.id}`)
    .set('Authorization', `${token}`);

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
  await server.ready();

  const { token } = await makeAuthenticatedUser('student');
  const nonExistentId = randomUUID();

  const response = await request(server.server)
    .get(`/api/courses/${nonExistentId}`)
    .set('Authorization', `${token}`);

  expect(response.status).toBe(404);
});
