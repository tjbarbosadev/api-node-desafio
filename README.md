# API de cursos

API REST para cadastro e consulta de cursos, desenvolvida com Fastify, TypeScript, Zod, Drizzle ORM e PostgreSQL.

## Tecnologias

- Node.js 24 ou superior
- Fastify 5
- TypeScript
- Zod
- Drizzle ORM e Drizzle Kit
- PostgreSQL 17
- Scalar para documentação interativa

## Pré-requisitos

- Node.js 24+
- npm
- Docker e Docker Compose

## Configuração

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Inicie o banco de dados PostgreSQL:

   ```bash
   docker compose up -d
   ```

   O PostgreSQL ficará disponível em `localhost:5432`. A configuração padrão do Compose cria o banco `desafio`, com usuário e senha `postgres`.

3. Crie um arquivo `.env` na raiz do projeto:

   ```env
   DATABASE_URL=postgres://postgres:postgres@localhost:5432/desafio
   ```

4. Aplique as migrations:

   ```bash
   set -a && . ./.env && set +a && npm run db:migrate
   ```

## Executar em desenvolvimento

Com o PostgreSQL iniciado e o arquivo `.env` configurado:

```bash
npm run dev
```

A API será iniciada em `http://localhost:3001`.

## Documentação da API

Com a aplicação em execução, acesse a documentação interativa em:

[`http://localhost:3001/docs`](http://localhost:3001/docs)

## Fluxo da aplicação

O Fastify recebe as requisições e encaminha cada uma para sua rota. Os dados de entrada são validados com Zod; as operações no banco são feitas pelo Drizzle ORM.

```mermaid
flowchart TD
    client[Cliente HTTP] --> api[Fastify]
    api --> route{Rota}

    route -->|GET /api/courses| list[Handler de listagem]
    list --> listQuery[Drizzle: consulta cursos]
    listQuery --> db[(PostgreSQL)]
    db -->|Lista de cursos| list
    list -->|200: cursos| client

    route -->|GET /api/courses/:id| idValidation[Validação do ID com Zod]
    idValidation --> idHandler[Handler de busca por ID]
    idHandler --> idQuery[Drizzle: consulta por ID]
    idQuery --> db
    db --> idResult{Curso encontrado?}
    idResult -->|Sim| idHandler
    idResult -->|Não| notFound[404: curso não encontrado]
    idHandler -->|200: curso| client
    notFound --> client

    route -->|POST /api/courses| bodyValidation[Validação do corpo com Zod]
    bodyValidation --> createHandler[Handler de criação]
    createHandler --> insert[Drizzle: insere curso]
    insert --> db
    db -->|ID criado| createHandler
    createHandler -->|201: courseID| client

    idValidation -.->|Inválido| validationError[Resposta de erro de validação]
    bodyValidation -.->|Inválido| validationError
    validationError --> client
```

## Endpoints

### Listar cursos

```http
GET /api/courses
```

Retorna uma lista de cursos com seus IDs e títulos.

### Buscar curso por ID

```http
GET /api/courses/:id
```

Retorna o curso correspondente ao ID informado ou `404` quando ele não existe.

### Criar curso

```http
POST /api/courses
Content-Type: application/json
```

Corpo da requisição:

```json
{
  "title": "JavaScript",
  "description": "Curso introdutório de JavaScript"
}
```

O título deve ter pelo menos 3 caracteres. Os títulos precisam ser únicos. Em caso de sucesso, a API responde com status `201` e o ID do curso criado.

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia a API em modo de desenvolvimento com reinicialização automática |
| `npm run db:generate` | Gera migrations a partir do schema do Drizzle |
| `npm run db:migrate` | Aplica as migrations pendentes |
| `npm run db:studio` | Abre o Drizzle Studio |
