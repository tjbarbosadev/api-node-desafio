import { faker } from '@faker-js/faker';
import { hash } from 'argon2';
import jwt from 'jsonwebtoken';
import { randomUUID } from 'node:crypto';
import type { JwtPayload } from '../../@types/payload.d.ts';
import { db } from '../../database/client.ts';
import { users } from '../../database/schema.ts';

export async function makeUser(role?: JwtPayload['role']) {
  const passwordBeforeHash = randomUUID();

  const result = await db
    .insert(users)
    .values({
      name: faker.person.fullName(),
      email: faker.internet.email(),
      password: await hash(passwordBeforeHash),
      role,
    })
    .returning();

  return {
    user: result[0],
    password: passwordBeforeHash,
  };
}

export async function makeAuthenticatedUser(role: JwtPayload['role']) {
  const { user } = await makeUser(role);

  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined in the environment variables');
  }

  const token = jwt.sign(
    { sub: user.id, role: user.role },
    process.env.JWT_SECRET!,
    { expiresIn: '1h' },
  );

  return { user, token };
}
