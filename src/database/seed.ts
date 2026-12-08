import { fakerPT_BR as faker } from '@faker-js/faker';
import { db } from './client.ts';
import { courses, enrollements, users } from './schema.ts';

async function seed() {
  const userInsert = await db
    .insert(users)
    .values([
      { name: faker.person.fullName(), email: faker.internet.email() },
      { name: faker.person.fullName(), email: faker.internet.email() },
      { name: faker.person.fullName(), email: faker.internet.email() },
      { name: faker.person.fullName(), email: faker.internet.email() },
      { name: faker.person.fullName(), email: faker.internet.email() },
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
