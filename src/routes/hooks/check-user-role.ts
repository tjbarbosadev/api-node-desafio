import type { FastifyReply, FastifyRequest } from 'fastify';
import type { JwtPayload } from '../../@types/payload.d.ts';
import { getAuthenticatedUserFromRequest } from '../../utils/get-authenticated-user-from-request.ts';

export function checkUserRole(userRole: JwtPayload['role']) {
  return async function (request: FastifyRequest, reply: FastifyReply) {
    const user = getAuthenticatedUserFromRequest(request); // Assuming you have a function to get the authenticated user
    console.log('Request user:', user); // Log the user object for debugging

    const { role } = user as JwtPayload; // Cast the user to JwtPayload type

    if (role !== userRole) {
      return reply.status(401).send({ message: 'Unauthorized' });
    }
  };
}
