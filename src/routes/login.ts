// Suelen_Saraiva83@live.com

import { verify } from 'argon2';
import { eq } from 'drizzle-orm';
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import jwt from 'jsonwebtoken';
import z from 'zod';
import { db } from '../database/client.ts';
import { users } from '../database/schema.ts';

export const LoginRoute: FastifyPluginAsyncZod = async (server) => {
  server.post(
    '/api/sessions',
    {
      schema: {
        tags: ['auth'],
        summary: 'Login a user and generate a session token',
        description:
          'This endpoint allows you to login a user and generate a session token.',
        body: z.object({
          email: z.string().email('Invalid email address'),
          password: z
            .string()
            .min(6, 'Password must be at least 6 characters long'),
        }),
        response: {
          201: z.object({
            token: z.string(),
          }),
          400: z.object({
            message: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { email, password } = request.body;

      const result = await db
        .select()
        .from(users)
        .where(eq(users.email, email));

      if (result.length === 0) {
        return reply.status(400).send({ message: 'Invalid email or password' });
      }

      const user = result[0];

      const doesPasswordMatch = await verify(user.password, password);

      if (!doesPasswordMatch) {
        return reply.status(400).send({ message: 'Invalid email or password' });
      }

      const token = jwt.sign(
        { sub: user.id, role: user.role },
        process.env.JWT_SECRET!,
        { expiresIn: '1h' },
      );

      return reply.status(201).send({ token });
    },
  );
};
