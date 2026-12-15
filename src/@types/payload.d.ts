export type JwtPayload = {
  sub: string;
  role: 'student' | 'manager';
  iat: number;
  exp: number;
};
