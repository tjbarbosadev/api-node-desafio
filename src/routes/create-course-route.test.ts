import { faker } from '@faker-js/faker';
import request from 'supertest';
import { expect, test } from 'vitest';
import { server } from '../app.ts';

test('create course route', async () => {
  await server.ready(); // Ensure the server is ready before making requests

  const response = await request(server.server)
    .post('/api/courses')
    .set('Content-Type', 'application/json')
    .send({
      title: faker.lorem.words(3),
      description: faker.lorem.paragraph(),
    });

  expect(response.status).toBe(201);
  expect(response.body).toEqual({
    courseID: expect.any(String),
  });
});
