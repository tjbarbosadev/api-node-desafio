SELECT 'CREATE DATABASE desafio_test'
WHERE NOT EXISTS (
  SELECT 1 FROM pg_database WHERE datname = 'desafio_test'
)
\gexec