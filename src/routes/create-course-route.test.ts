import { faker } from '@faker-js/faker';
import request from 'supertest';
import { expect, test } from 'vitest';
import { server } from '../app.ts';
import { makeAuthenticatedUser } from '../tests/factories/make-user.ts';

test('create course route', async () => {
  await server.ready();

  const { token } = await makeAuthenticatedUser('manager');

  const response = await request(server.server)
    .post('/api/courses')
    .set('Content-Type', 'application/json')
    .set('Authorization', token)
    .send({
      title: faker.lorem.words(3),
      description: faker.lorem.paragraph(),
    });

  expect(response.status).toBe(201);
  expect(response.body).toEqual({
    courseID: expect.any(String),
  });
});
