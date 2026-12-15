import type { FastifyReply, FastifyRequest } from 'fastify';
import jwt from 'jsonwebtoken';
import type { JwtPayload } from '../../@types/payload.d.ts';

export async function checkRequestJwt(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const token = request.headers.authorization;

  if (!token) {
    return reply.status(401).send({ message: 'Missing token' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;

    request.user = payload; // Attach the payload to the request object for further use
  } catch (error) {
    return reply.status(401).send({ message: 'Invalid token' });
  }
}
