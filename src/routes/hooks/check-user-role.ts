import type { FastifyReply, FastifyRequest } from 'fastify';
import type { JwtPayload } from '../../@types/payload.d.ts';
import { getAuthenticatedUserFromRequest } from '../../utils/get-authenticated-user-from-request.ts';

export function checkUserRole(userRole: JwtPayload['role']) {
  return async function (request: FastifyRequest, reply: FastifyReply) {
    const user = getAuthenticatedUserFromRequest(request);

    const { role } = user as JwtPayload;

    if (role !== userRole) {
      return reply.status(401).send({ message: 'Unauthorized' });
    }
  };
}
