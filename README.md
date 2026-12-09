# API de cursos

API REST de cursos desenvolvida ao longo do curso de Node.js da Rocketseat. O projeto demonstra a criação de uma API com Fastify, validação com Zod, persistência em PostgreSQL via Drizzle ORM e testes de integração.

## Stack e responsabilidades

| Tecnologia | Uso no projeto |
| --- | --- |
| Node.js 24+ | Executa a aplicação e os arquivos TypeScript diretamente, sem etapa de build. |
| TypeScript | Adiciona tipagem estática; o `tsconfig.json` mantém o modo estrito habilitado. |
| Fastify 5 | Servidor HTTP e registro das rotas da API. |
| Zod | Valida parâmetros, query strings e corpos das requisições. |
| `fastify-type-provider-zod` | Conecta os schemas Zod à validação e à serialização do Fastify. |
| PostgreSQL 17 | Banco relacional para cursos, usuários e matrículas, com chaves e restrições. |
| Drizzle ORM | Consultas tipadas ao banco e definição do schema em TypeScript. |
| Drizzle Kit | Gera e aplica migrations e abre o Drizzle Studio. |
| Docker Compose | Sobe um PostgreSQL local com configuração reproduzível. |
| Vitest | Executa os testes automatizados. |
| Supertest | Faz requisições HTTP ao servidor Fastify nos testes, sem precisar expor uma porta fixa. |
| Faker | Gera títulos e dados de exemplo para testes e seed. |
| Swagger e Scalar | Geram e exibem a documentação interativa da API em `/docs`. |
| Pino e `pino-pretty` | Registram as requisições em formato legível durante o desenvolvimento. |

## Roteiro acadêmico: construindo a API

Este roteiro organiza o desenvolvimento do zero. No clone deste repositório, pule a instalação manual de dependências e use `npm install`; os comandos abaixo servem para entender em que etapa cada stack entra.

### 1. Preparar o projeto e o TypeScript

- [ ] Instalar Node.js 24+ e npm.
- [ ] Inicializar o projeto com `npm init -y`.
- [ ] Instalar o TypeScript e os tipos do Node:

  ```bash
  npm install -D typescript @types/node
  ```

- [ ] Criar `tsconfig.json` com modo estrito, resolução de módulos Node e `noEmit`. O Node 24 executa os arquivos TypeScript diretamente, então este projeto não precisa de uma etapa de build.

### 2. Criar o servidor HTTP e validar contratos

- [ ] Instalar Fastify e Zod:

  ```bash
  npm install fastify zod fastify-type-provider-zod pino-pretty
  ```

- [ ] Criar `src/app.ts` para configurar o Fastify e registrar plugins e rotas.
- [ ] Criar `src/server.ts` para iniciar o servidor na porta `3001`.
- [ ] Definir schemas Zod para os parâmetros, query strings e corpos. O provider integra esses schemas ao Fastify para validar entradas e serializar respostas.

### 3. Adicionar persistência com PostgreSQL e Drizzle

- [ ] Instalar o cliente PostgreSQL e o Drizzle:

  ```bash
  npm install drizzle-orm pg
  npm install -D drizzle-kit dotenv-cli
  ```

- [ ] Subir o PostgreSQL com Docker Compose e configurar `.env` com `DATABASE_URL`.
- [ ] Criar `drizzle.config.ts` e `src/database/client.ts`.
- [ ] Modelar `courses`, `users` e `enrollments` em `src/database/schema.ts`, incluindo chaves estrangeiras e restrições de unicidade.
- [ ] Gerar e aplicar migrations. Assim, o schema versionado cria as tabelas no banco sem depender de alterações manuais.

### 4. Implementar os endpoints

- [ ] Criar `POST /api/courses`: validar o título e inserir o curso.
- [ ] Criar `GET /api/courses/:id`: validar o UUID, consultar o banco e responder `404` quando não encontrar o curso.
- [ ] Criar `GET /api/courses`: adicionar busca, ordenação e paginação; usar `enrollments` para calcular matrículas por curso.
- [ ] Separar handlers em `src/routes/` e schemas reutilizáveis em `src/schemas/`. O Zod mantém o contrato HTTP explícito e permite gerar a documentação.

### 5. Documentar a API

- [ ] Integrar `@fastify/swagger` e Scalar.
- [ ] Instalar as dependências da documentação:

  ```bash
  npm install @fastify/swagger @scalar/fastify-api-reference
  ```

- [ ] Descrever tags, parâmetros, respostas e exemplos nos schemas das rotas.
- [ ] Conferir os endpoints pela interface em `/docs`.

### 6. Testar os fluxos HTTP

- [ ] Instalar Vitest e Supertest:

  ```bash
  npm install -D vitest @vitest/coverage-v8 supertest @types/supertest
  ```

- [ ] Criar `vitest.config.mts` para configurar o runner.
- [ ] Criar `.env.test` apontando para um banco separado, `desafio_test`.
- [ ] Criar factories em `src/tests/factories/` para preparar dados necessários a cada cenário.
- [ ] Escrever testes de integração em `src/routes/*.test.ts`: chamar o Fastify com Supertest e verificar status e corpo da resposta.
- [ ] Configurar o `pretest` para aplicar migrations ao banco de teste antes do Vitest. Separar esse banco evita que os testes alterem os dados de desenvolvimento.

### 7. Criar dados de demonstração

- [ ] Instalar Faker e criar `src/database/seed.ts`.

  ```bash
  npm install -D @faker-js/faker
  ```

- [ ] Popular usuários, cursos e matrículas para explorar a listagem e os contadores.
- [ ] Executar o seed somente no banco de desenvolvimento; os testes devem preparar os próprios dados com factories.

Para consultar comandos e arquivos do estado atual do projeto, siga as seções **Configuração inicial**, **Testes** e **Fluxo de desenvolvimento do schema** abaixo.

## Pré-requisitos

- Node.js 24 ou superior
- npm
- Docker e Docker Compose

## Configuração inicial

Execute os passos nesta ordem a partir da raiz do projeto.

### 1. Instale as dependências

```bash
npm install
```

### 2. Configure as variáveis de ambiente

Crie um arquivo `.env` para desenvolvimento:

```env
NODE_ENV=development
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/desafio
```

Crie também `.env.test`, que mantém os testes isolados do banco de desenvolvimento:

```env
NODE_ENV=test
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/desafio_test
```

Os arquivos `.env` e `.env.test` são ignorados pelo Git. Não coloque credenciais reais em arquivos versionados.

### 3. Inicie o PostgreSQL

```bash
docker compose up -d postgres
```

O serviço `postgres` usa a imagem `postgres:17` e expõe a porta `5432` na máquina local. No primeiro início, o PostgreSQL cria o banco `desafio` e executa `docker/setup.sql`, que cria também `desafio_test`.

Os scripts em `/docker-entrypoint-initdb.d` só são executados quando o diretório de dados do PostgreSQL é inicializado pela primeira vez. Se o container já existia antes da criação do banco de teste, crie-o uma vez manualmente:

```bash
docker compose exec postgres createdb -U postgres desafio_test
```

Confira se o serviço está ativo:

```bash
docker compose ps
```

### 4. Aplique as migrations de desenvolvimento

O schema está definido em `src/database/schema.ts`; as migrations ficam em `drizzle/`. O Drizzle Kit precisa da `DATABASE_URL` carregada para executar.

```bash
dotenv -e .env -- npm run db:migrate
```

### 5. (Opcional) Popule o banco local

O seed usa Faker para inserir usuários, cursos e matrículas no banco definido em `.env`:

```bash
npm run db:seed
```

Execute-o depois das migrations. Ele é opcional para iniciar a API e deve ser usado no banco de desenvolvimento, não no banco de testes.

## Executar a API

Com o PostgreSQL ativo e as migrations aplicadas:

```bash
npm run dev
```

A API fica disponível em `http://localhost:3001`. Com `NODE_ENV=development`, o Fastify exibe logs de requisições. A documentação Swagger/Scalar fica em [`http://localhost:3001/docs`](http://localhost:3001/docs).

## Testes

Os testes usam `.env.test` e o banco separado `desafio_test`. O script `pretest` aplica automaticamente as migrations nesse banco antes de executar o Vitest:

```bash
npm test
```

Os testes de rota usam Supertest para chamar o Fastify e consultam o PostgreSQL real. A factory `src/tests/factories/make-course.ts` cria cursos para os cenários que precisam de dados existentes. O logger do Fastify fica desativado quando `NODE_ENV=test`; logs SQL do Drizzle também são ativados somente em desenvolvimento.

Para executar um teste específico:

```bash
npx dotenv -e .env.test -- npx vitest run src/routes/get-course-id-route.test.ts
```

## Fluxo de desenvolvimento do schema

Quando alterar as tabelas em `src/database/schema.ts`:

1. Gere uma migration com o banco de desenvolvimento configurado:

   ```bash
   dotenv -e .env -- npm run db:generate
   ```

2. Revise o SQL gerado em `drizzle/`.
3. Aplique a migration:

   ```bash
   dotenv -e .env -- npm run db:migrate
   ```

4. Rode os testes para validar o comportamento:

   ```bash
   npm test
   ```

O Drizzle Kit gera as migrations a partir da diferença entre o schema TypeScript e o snapshot anterior. As migrations são versionadas para manter os bancos de desenvolvimento e teste alinhados.

## Endpoints

### Listar cursos

```http
GET /api/courses
```

Query params opcionais:

| Parâmetro | Valores | Comportamento |
| --- | --- | --- |
| `search` | Texto | Filtra cursos cujo título contém o termo, sem diferenciar maiúsculas de minúsculas. |
| `orderBy` | `title` ou `id` | Define o campo de ordenação. O padrão é `title`. |
| `page` | Número | Seleciona a página; o padrão é `1`, com 10 cursos por página. |

Resposta `200`:

```json
{
  "courses": [
    {
      "id": "uuid",
      "title": "JavaScript",
      "enrollees": 2
    }
  ],
  "total": 1
}
```

`total` informa a quantidade de cursos que corresponde à busca, antes da paginação. `enrollees` informa o número de matrículas no curso.

### Buscar curso por ID

```http
GET /api/courses/:id
```

Retorna `200` com os dados do curso ou `404` quando não há curso com o ID informado. O parâmetro `id` deve ser um UUID.

### Criar curso

```http
POST /api/courses
Content-Type: application/json
```

Corpo:

```json
{
  "title": "JavaScript",
  "description": "Curso introdutório de JavaScript"
}
```

O título deve ter pelo menos 3 caracteres; `description` deve ser uma string. O título precisa ser único. Em caso de sucesso, a API responde com status `201`:

```json
{
  "courseID": "uuid"
}
```

## Modelo de dados

- `courses`: cursos com título único e descrição opcional.
- `users`: usuários com nome e e-mail único.
- `enrollments`: relação entre usuários e cursos, com data de criação e restrição para impedir matrículas duplicadas do mesmo usuário no mesmo curso.

O endpoint de listagem usa `enrollments` para calcular `enrollees`. O seed preenche as três tabelas; a API atual expõe rotas de cursos.

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor em modo de desenvolvimento com watch. |
| `npm test` | Aplica migrations em `desafio_test` e executa os testes com Vitest. |
| `npm run db:generate` | Gera migrations a partir do schema do Drizzle. Execute com `dotenv -e .env --`. |
| `npm run db:migrate` | Aplica migrations no banco indicado por `DATABASE_URL`. |
| `npm run db:seed` | Insere dados de exemplo no banco de desenvolvimento configurado em `.env`. |
| `npm run db:studio` | Abre o Drizzle Studio para inspecionar o banco. Execute com `dotenv -e .env --`. |

## Estrutura principal

```text
docker/                 SQL de inicialização do PostgreSQL
drizzle/                Migrations e snapshots do Drizzle
src/
  database/             Cliente, schema e seed
  routes/               Handlers e testes das rotas
  schemas/              Schemas Zod de entrada e resposta
  tests/factories/      Factories para dados de teste
  app.ts                Configuração do Fastify e registro das rotas
  server.ts             Inicialização do servidor HTTP
```
