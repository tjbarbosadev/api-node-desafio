import { server } from './app.ts';

server.listen({ port: 3001 }).then(() => {
  console.log('Server is running on port 3001');
});
