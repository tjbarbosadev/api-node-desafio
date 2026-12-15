import request from 'supertest';
import { expect, test } from 'vitest';
import { server } from '../app.ts';
import { makeUser } from '../tests/factories/make-user.ts';

test('should be able to login', async () => {
  // Test implementation
  await server.ready();

  const { user, password } = await makeUser();

  const response = await request(server.server).post('/api/sessions').send({
    email: user.email,
    password: password,
  });

  expect(response.status).toBe(201);
  expect(response.body).toHaveProperty('token');
});
