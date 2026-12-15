import { randomUUID } from 'node:crypto';
import request from 'supertest';
import { expect, test } from 'vitest';
import { server } from '../app';
import { makeCourse } from '../tests/factories/make-course';
import { makeAuthenticatedUser } from '../tests/factories/make-user';

test('get course route', async () => {
  await server.ready();
  const { token } = await makeAuthenticatedUser('manager');

  const titleID = randomUUID();

  const course = await makeCourse(titleID);

  const response = await request(server.server)
    .get(`/api/courses?search=${titleID}`)
    .set('Authorization', token);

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
});
