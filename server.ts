import fastify from "fastify";
import crypto from "node:crypto";

const server = fastify({
  logger: {
    transport: {
      target: "pino-pretty",
      options: {
        translateTime: "HH:MM:ss Z",
        ignore: "pid,hostname",
      },
    },
  },
});

const courses = [
  { id: crypto.randomUUID(), name: "Course 1" },
  { id: crypto.randomUUID(), name: "Course 2" },
  { id: crypto.randomUUID(), name: "Course 3" },
];

server.get("/api/courses", (request: any, reply: any) => {
  return { courses };
});

server.get("/api/courses/:id", (request, reply) => {
  type Params = {
    id: number | string;
  };

  const params = request.params as Params;

  const { id } = params;
  const course = courses.find((course) => course.id === id);

  if (course) return { course };

  return reply.status(404).send();
});

server.post("/api/courses", (request, reply) => {
  type Body = {
    title: string;
  };

  const body = request.body as Body;

  const courseTitle = body.title;
  const courseId = crypto.randomUUID();

  if (!courseTitle)
    return reply.status(400).send({ message: "Título obrigatório" });

  courses.push({
    id: courseId,
    name: courseTitle,
  });

  return reply.status(201).send({ courseId });
});

server.delete("/api/courses/:id", (request, reply) => {
  type Params = {
    id: number | string;
  };

  const params = request.params as Params;

  const { id } = params;
  const courseIndex = courses.findIndex((course) => course.id === id);

  if (courseIndex === -1) return reply.status(404).send();

  courses.splice(courseIndex, 1);

  return reply.status(204).send();
});

server.listen({ port: 3001 }).then(() => {
  console.log("Server is running on port 3001");
});
