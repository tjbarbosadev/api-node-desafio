import { fakerPT_BR as faker } from '@faker-js/faker';
import { hash } from 'argon2';
import { db } from './client.ts';
import { courses, enrollements, users } from './schema.ts';

async function seed() {
  const password = await hash('123456');

  const userInsert = await db
    .insert(users)
    .values([
      {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        password: password,
        role: 'student',
      },
      {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        password: password,
        role: 'student',
      },
      {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        password: password,
        role: 'student',
      },
      {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        password: password,
        role: 'student',
      },
      {
        name: faker.person.fullName(),
        email: faker.internet.email(),
        password: password,
        role: 'student',
      },
    ])
    .returning();

  const cousesInsert = await db
    .insert(courses)
    .values([
      { title: faker.lorem.words(3), description: faker.lorem.paragraph() },
      { title: faker.lorem.words(3), description: faker.lorem.paragraph() },
      { title: faker.lorem.words(3), description: faker.lorem.paragraph() },
      { title: faker.lorem.words(3), description: faker.lorem.paragraph() },
      { title: faker.lorem.words(3), description: faker.lorem.paragraph() },
    ])
    .returning();

  await db.insert(enrollements).values([
    { userId: userInsert[0].id, courseId: cousesInsert[0].id },
    { userId: userInsert[0].id, courseId: cousesInsert[1].id },
    { userId: userInsert[1].id, courseId: cousesInsert[1].id },
    { userId: userInsert[2].id, courseId: cousesInsert[3].id },
    { userId: userInsert[3].id, courseId: cousesInsert[4].id },
  ]);
}

seed();
