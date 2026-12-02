![Versão](https://img.shields.io/badge/vers%C3%A3o-0.0.1-blue) [![Licença](https://img.shields.io/badge/licen%C3%A7a-UNLICENSED-lightgrey)](https://github.com/PhilippeDi4s/blog-nestjs-api) [![Linguagem principal](https://img.shields.io/badge/linguagem-TypeScript-blue)](https://github.com/PhilippeDi4s/blog-nestjs-api)

# API blog

## 1. Visão Geral

 API REST para gerenciamento de conteúdo da aplicação de blog. Ela oferece cadastro e autenticação de usuários, publicação e administração de posts, upload de imagens para Cloudinary e registro de ações em uma trilha de auditoria.

## 2. Tecnologias Utilizadas

As versões indicadas são as resolvidas no `package-lock.json`.

### API e backend

| Tecnologia/pacote | Versão | Uso |
|---|---:|---|
| Node.js | 22 ou superior | Runtime requerido por `file-type` 22.3.0. |
| TypeScript | 5.9.3 | Linguagem da aplicação; compilação com alvo ES2022. |
| `@nestjs/common` | 11.1.28 | Controllers, módulos, guards, pipes e exceções. |
| `@nestjs/core` | 11.1.28 | Runtime e bootstrap NestJS. |
| `@nestjs/platform-express` | 11.1.28 | Adaptador HTTP Express e interceptação de uploads. |
| Express | 5.2.1 | Servidor HTTP usado pelo adaptador NestJS. |
| `@nestjs/config` | 4.0.4 | Carregamento de configuração no NestJS. |
| `@nestjs/jwt` | 11.0.2 | Emissão de tokens JWT. |
| `@nestjs/mapped-types` | 2.1.1 | Composição de DTOs de atualização. |
| `@nestjs/passport` | 11.0.5 | Integração Passport com NestJS. |
| `passport` | 0.7.0 | Middleware de autenticação. |
| `passport-jwt` | 4.0.1 | Estratégia JWT via Bearer token. |
| `@nestjs/serve-static` | 5.0.5 | Pacote de arquivos estáticos declarado no manifesto. |
| `class-validator` | 0.15.1 | Validação de DTOs. |
| `class-transformer` | 0.5.1 | Transformação de parâmetros e DTOs. |
| `bcryptjs` | 3.0.3 | Hash e comparação de senhas. |
| `@nestjs/throttler` | 6.5.0 | Limitação de requisições. |
| `helmet` | 8.3.0 | Cabeçalhos HTTP de segurança. |
| `cookie-parser` | 1.4.7 | Middleware de leitura de cookies. |
| `reflect-metadata` | 0.2.2 | Metadados usados pelo NestJS e TypeORM. |
| `rxjs` | 7.8.2 | Primitivas reativas usadas pelo NestJS. |

### Banco de dados e arquivos

O banco relacional usado pela aplicação é PostgreSQL.

| Tecnologia/pacote | Versão | Uso |
|---|---:|---|
| TypeORM | 1.1.0 | Entidades, repositórios e migrações. |
| `pg` | 8.22.0 | Driver PostgreSQL. |
| `@nestjs/typeorm` | 11.0.3 | Integração TypeORM com NestJS. |
| `dotenv` | 17.4.1 | Carregamento de variáveis nos DataSources. |
| Cloudinary SDK | 2.10.0 | Armazenamento e exclusão de imagens. |
| Multer | 2.2.0 | Recepção de arquivos em memória pelo adaptador Express. |
| `file-type` | 22.3.0 | Detecção do tipo real do arquivo enviado. |
| `sharp` | 0.35.3 | Rotação, redimensionamento e conversão para WebP. |

### Ferramentas de desenvolvimento e testes

| Pacote | Versão |
|---|---:|
| `@nestjs/cli` | 11.0.23 |
| `@nestjs/schematics` | 11.1.0 |
| `@nestjs/testing` | 11.1.28 |
| TypeScript | 5.9.3 |
| `ts-node` | 10.9.2 |
| `ts-node` + `tsconfig-paths` | 4.2.0 |
| `tsx` | 4.23.13 |
| `ts-loader` | 9.6.2 |
| Jest | 30.4.2 |
| `ts-jest` | 29.4.11 |
| Supertest | 7.2.2 |
| ESLint | 9.39.4 |
| `typescript-eslint` | 8.63.0 |
| `@eslint/js` | 9.39.4 |
| `@eslint/eslintrc` | 3.3.5 |
| `eslint-config-prettier` | 10.1.8 |
| `eslint-plugin-prettier` | 5.5.6 |
| Prettier | 3.9.4 |
| `globals` | 17.7.0 |
| `source-map-support` | 0.5.21 |
| `@types/cookie-parser` | 1.4.10 |
| `@types/express` | 5.0.6 |
| `@types/jest` | 30.0.0 |
| `@types/multer` | 2.2.0 |
| `@types/node` | 24.13.3 |
| `@types/passport-jwt` | 4.0.1 |
| `@types/supertest` | 7.2.0 |

## 3. Estrutura de Diretórios

```text
.
├── dev/                                      # Arquivos de apoio ao desenvolvimento
│   └── images/                               # Imagens de exemplo para upload
│       ├── image.gif
│       ├── image.jpeg
│       ├── image.png
│       └── image.webp
├── rest-client/
│   └── request.http                          # Requisições manuais para cliente REST
├── src/
│   ├── main.ts                               # Inicialização HTTP, CORS, Helmet e validação global
│   ├── app.module.ts                         # Módulo raiz, conexão TypeORM e throttling
│   ├── data-source.ts                        # DataSource usado pela aplicação
│   ├── migration-data-source.ts               # DataSource direto usado pelas migrações
│   ├── activity-logs/                        # Registro e consulta de auditoria
│   │   ├── activity-logs.controller.ts       # Consultas administrativas de auditoria
│   │   ├── activity-logs.module.ts           # Registro do módulo de auditoria
│   │   ├── activity-logs.service.ts          # Escrita e busca de registros
│   │   ├── dto/
│   │   │   ├── admin-action-reason.dto.ts    # Validação de motivo administrativo
│   │   │   ├── filters-log.dto.ts            # Filtros e paginação de logs
│   │   │   └── log-response.dto.ts           # Projeção de resposta sem dados sensíveis
│   │   ├── entities/activity.entity.ts       # Entidade da tabela activity_logs
│   │   ├── enums/action-type.enum.ts          # Tipos de ação auditada
│   │   ├── enums/entity-type.enum.ts          # Tipos de entidade auditada
│   │   └── types/log-metadata.types.ts        # Tipos para metadados de auditoria
│   ├── auth/                                 # Autenticação JWT e autorização por papel
│   │   ├── auth.controller.ts                # Login, logout e usuário autenticado
│   │   ├── auth.module.ts                    # Configuração JWT e Passport
│   │   ├── auth.service.ts                   # Regras de login e sessões
│   │   ├── decorators/roles.decorator.ts      # Metadados para papéis autorizados
│   │   ├── dto/login.dto.ts                  # Validação de credenciais
│   │   ├── guards/jwt-auth.guard.ts           # Proteção de rotas autenticadas
│   │   ├── guards/roles.guard.ts              # Verificação do papel do usuário
│   │   ├── guards/strategies/jwt.strategy.ts  # Leitura e validação do Bearer token
│   │   └── types/
│   │       ├── authenticated-request.ts       # Tipo da requisição autenticada
│   │       ├── jwt-payload.type.ts            # Formato do payload JWT
│   │       └── session-status.ts              # Estados calculados de sessão
│   ├── commoun/                              # Componentes compartilhados
│   │   ├── common.module.ts                  # Registro dos providers compartilhados
│   │   ├── dto/
│   │   │   ├── confirm-admin-action.dto.ts   # Senha e motivo para ações administrativas
│   │   │   └── pagination.dto.ts              # Validação de page e limit
│   │   ├── filters/all-exeptions.filter.ts    # Formato global de exceções
│   │   ├── hashing/
│   │   │   ├── bcrypt-hashing.service.ts      # Implementação de hashing com bcrypt
│   │   │   └── hashing.service.ts             # Contrato de hashing
│   │   ├── pipes/custom-parse-int-pipe.pipe.ts # Conversão e validação de inteiros
│   │   └── utils/
│   │       ├── create-slug-from-text.ts       # Geração de slug a partir de texto
│   │       ├── generate-random-suffix.ts      # Sufixo aleatório para IDs de arquivos
│   │       ├── parseCorsWhitelist.ts          # Leitura da lista de origens CORS
│   │       └── slugify.ts                     # Normalização de texto para slug
│   ├── database/
│   │   └── seeds/create-admin.seed.ts         # Criação idempotente do primeiro administrador
│   ├── images/                               # Catálogo e remoção de imagens
│   │   ├── admin-image.controller.ts          # Rotas administrativas de imagens
│   │   ├── images.controller.ts               # Rotas de imagens do usuário
│   │   ├── images.module.ts                   # Registro do módulo de imagens
│   │   ├── images.service.ts                  # Consultas e regras de remoção
│   │   ├── dto/filters-image.dto.ts           # Filtros da listagem administrativa
│   │   ├── dto/image-response.dto.ts          # Projeção de resposta de imagem
│   │   ├── entities/image.entity.ts           # Entidade da tabela images
│   │   └── types/image-log-snapshot.ts        # Snapshot de imagem para auditoria
│   ├── migrations/                           # Migrações incrementais do PostgreSQL
│   │   ├── 1788387174587-AddUnaccentExtension.ts # Habilita a extensão unaccent
│   │   ├── 1788400000000-RenameForceLogoutToIsLogged.ts # Adiciona validade de sessão
│   │   ├── 1793174400000-AddAffectedUserToActivityLogs.ts # Liga logs ao usuário afetado
│   │   └── 1796139687860-init.ts              # Cria posts e ajusta colunas/índices existentes
│   ├── post/                                 # Posts públicos, próprios e administrativos
│   │   ├── admin-post.controller.ts           # Rotas administrativas de posts
│   │   ├── post.controller.ts                 # Rotas públicas e do autor
│   │   ├── post.module.ts                     # Registro do módulo de posts
│   │   ├── post.service.ts                    # Consultas e regras de posts
│   │   ├── dto/create-post.dto.ts              # Validação de criação de post
│   │   ├── dto/filters-post.dto.ts             # Filtros da listagem administrativa
│   │   ├── dto/post-response.dto.ts            # Projeção de resposta de post
│   │   ├── dto/update-post-admin.dto.ts        # Atualização por administrador
│   │   ├── dto/update-post.dto.ts              # Atualização pelo autor
│   │   ├── entities/post.entity.ts             # Entidade da tabela posts
│   │   └── types/post-log-snapshot.ts          # Snapshot de post para auditoria
│   ├── storage/                              # Abstração do provedor de imagens
│   │   ├── image-storage.interface.ts          # Contrato de upload e exclusão
│   │   ├── storage.module.ts                   # Associação do contrato ao Cloudinary
│   │   └── cloudinary/
│   │       ├── cloudinary.provider.ts           # Configuração do cliente Cloudinary
│   │       └── cloudinary-storage.provider.ts   # Operações remotas de imagem
│   ├── upload/                               # Recepção e processamento de uploads
│   │   ├── upload.config.ts                    # Multer em memória, filtro e limite
│   │   ├── upload.controller.ts                # Endpoint multipart de upload
│   │   ├── upload.module.ts                    # Registro do módulo de upload
│   │   └── upload.service.ts                   # Verificação, conversão e persistência
│   └── user/                                 # Cadastro, perfil e administração de usuários
│       ├── admin-user.controller.ts            # Rotas administrativas de usuários
│       ├── user.controller.ts                  # Cadastro e operações do próprio usuário
│       ├── user.module.ts                      # Registro do módulo de usuários
│       ├── user.service.ts                     # Regras de negócio e persistência
│       ├── dto/create-user.dto.ts               # Validação de cadastro
│       ├── dto/filters-user.dto.ts              # Filtros administrativos e de sessão
│       ├── dto/update-password.dto.ts            # Validação de troca de senha
│       ├── dto/update-user-admin.dto.ts          # Atualização de usuário por admin
│       ├── dto/update-user.dto.ts                # Atualização do próprio perfil
│       ├── dto/user-profile-response.dto.ts      # Resposta do perfil com contagem de posts
│       ├── dto/user-response.dto.ts              # Projeção pública do usuário
│       ├── entities/user.entity.ts              # Entidade da tabela users
│       ├── enum/user-role.enum.ts                # Papéis user e admin
│       └── types/user-log-snapshot.ts            # Snapshot de usuário para auditoria
├── .gitignore                                  # Exclusões do Git
├── .prettierrc                                 # Preferências do Prettier
├── env.example                                 # Modelo de variáveis de ambiente
├── eslint.config.mjs                           # Configuração flat do ESLint
├── nest-cli.json                               # Configuração do Nest CLI
├── package.json                                # Metadados, dependências e scripts npm
├── package-lock.json                           # Versões resolvidas das dependências
├── README.md                                   # Documentação do projeto
├── tsconfig.build.json                         # Exclusões da compilação
└── tsconfig.json                               # Opções do TypeScript
```

## 4. Pré-requisitos e Instalação

### Pré-requisitos

- Node.js 22 ou superior e npm.
- PostgreSQL acessível pelas URLs de conexão.
- Cloudinary configurado para utilizar os endpoints de upload.

### Instalação local

```bash
npm ci
cp env.example .env
```

Edite `DATABASE_URL`, `DATABASE_URL_UNPOOLED` e `JWT_SECRET` em `.env`. Configure também as credenciais do Cloudinary e `ALLOWED_IMAGE_TYPES` se for usar uploads.

### Migrações

O DataSource das migrações usa `DATABASE_URL_UNPOOLED` (conexão direta). Os comandos disponíveis pelo CLI TypeORM instalado no projeto são:

```bash
npx typeorm-ts-node-commonjs migration:show -d src/migration-data-source.ts
npx typeorm-ts-node-commonjs migration:run -d src/migration-data-source.ts
npx typeorm-ts-node-commonjs migration:generate src/migrations/AtualizarEsquema -d src/migration-data-source.ts
npx typeorm-ts-node-commonjs migration:revert -d src/migration-data-source.ts
```

As migrações versionadas são incrementais e pressupõem as tabelas `users`, `images` e `activity_logs` já existentes. A migração `1796139687860-init` cria `posts`, recria colunas de data e altera índices e chaves estrangeiras. Como ela remove e recria `createdAt`, `updatedAt` e `deletedAt`, os valores anteriores são descartados: `createdAt` e `updatedAt` recebem o padrão `now()` e `deletedAt` volta a `NULL`.

### Desenvolvimento

```bash
npm run start:dev
```

### Produção

```bash
npm ci
npm run build
npm run start:prod
```

Para criar o primeiro administrador, preencha `ADMIN_NAME`, `ADMIN_EMAIL` e `ADMIN_PASSWORD` e execute:

```bash
npm run seed:admin
```

## 5. Variáveis de Ambiente

O arquivo versionado de exemplo chama-se `env.example`. O runtime TypeORM utiliza `DATABASE_URL`; o DataSource de migrações utiliza `DATABASE_URL_UNPOOLED`.

| Variável | Necessária | Descrição |
|---|---|---|
| `DATABASE_URL` | Sim | URL PostgreSQL da conexão usada pela API. |
| `DATABASE_URL_UNPOOLED` | Para migrações | URL PostgreSQL direta usada pelo CLI TypeORM. |
| `JWT_SECRET` | Sim | Chave para assinar e validar tokens JWT. |
| `JWT_EXPIRATION` | Não | Validade do JWT em segundos; padrão `86400`. |
| `JWT_EXPIRES_IN_SEC` | Recomendada | Valor em segundos retornado como `expiresIn` na resposta de login. |
| `APP_PORT` | Não | Porta HTTP; padrão `3001`. |
| `CORS_WHITELIST` | Não | Origens permitidas separadas por espaços. |
| `ALLOWED_IMAGE_TYPES` | Para upload | Lista de MIME types aceita, separada por vírgulas. |
| `IMAGE_MAX_UPLOAD_SIZE` | Não | Tamanho máximo aceito pelo serviço em bytes; padrão `921600`. |
| `MAX_INPUT_PIXELS` | Não | Limite de pixels lido pelo Sharp; padrão `25000000`. |
| `CLOUDINARY_CLOUD_NAME` | Para upload | Nome da conta Cloudinary. |
| `CLOUDINARY_API_KEY` | Para upload | Chave de API Cloudinary. |
| `CLOUDINARY_API_SECRET` | Para upload | Segredo de API Cloudinary. |
| `ADMIN_NAME` | Para seed | Nome do administrador inicial. |
| `ADMIN_EMAIL` | Para seed | E-mail do administrador inicial. |
| `ADMIN_PASSWORD` | Para seed | Senha do administrador inicial. |

`env.example` também contém `DB_TYPE`, `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, `DB_DATABASE`, `DB_SYNCHRONIZE` e `DB_AUTO_LOAD_ENTITIES`; os DataSources atuais conectam-se pelas duas URLs `DATABASE_URL` e `DATABASE_URL_UNPOOLED`.

Exemplo de configuração:

```dotenv
DATABASE_URL=postgresql://postgres:changeme@localhost:5432/the_blog
DATABASE_URL_UNPOOLED=postgresql://postgres:changeme@localhost:5432/the_blog

JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRATION=86400
JWT_EXPIRES_IN_SEC=86400

APP_PORT=3001
CORS_WHITELIST="http://localhost:3000"

ALLOWED_IMAGE_TYPES=image/png,image/jpeg,image/webp,image/gif
IMAGE_MAX_UPLOAD_SIZE=921600
MAX_INPUT_PIXELS=25000000

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

ADMIN_NAME=Nome do administrador
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=replace_with_a_strong_password
```

## 6. Arquitetura e Decisões Técnicas

- A aplicação usa módulos NestJS separados por domínio: autenticação, usuários, posts, imagens, upload e auditoria. Controllers definem o HTTP e services concentram regras e acesso aos repositórios TypeORM.
- A API inicializa o TypeORM com `AppDataSource.options`, definido em `src/data-source.ts`, e mantém `synchronize` desativado. As migrações usam `MigrationDataSource`, definido em `src/migration-data-source.ts`, com a URL direta.
- PostgreSQL armazena usuários, posts, imagens e logs de atividade. A remoção normal de usuários, posts e imagens usa exclusão lógica; a remoção de uma conta também apaga definitivamente os posts e as imagens enviados por ela. As entidades usam UUIDs e colunas de data com fuso (`timestamptz`).
- A autenticação combina JWT, Passport e `JwtAuthGuard`. A estratégia lê `Authorization: Bearer <token>` e valida o estado de bloqueio e a sessão (`isLogged`); `RolesGuard` limita rotas administrativas ao papel `admin`.
- Senhas são processadas pelo serviço de hashing com `bcryptjs`. A entidade de usuário exclui `passwordHash` das consultas comuns e os DTOs de resposta projetam os campos retornados.
- O storage de imagens é abstraído por `ImageStorageProvider`; `CloudinaryStorageProvider` implementa upload e exclusão remotos.
- A remoção de conta (`DELETE /user/me` ou `DELETE /admin/users/:id/delete`) é processada em uma transação: apaga definitivamente todos os posts do usuário, incluindo os que já estavam removidos logicamente; remove os registros de todas as imagens enviadas por ele, também incluindo imagens já removidas logicamente; e limpa a capa dessas imagens nos posts que permanecem. A linha do usuário recebe exclusão lógica, tem nome e e-mail anonimizados e senha apagada; a sessão é encerrada. Após o commit, a API tenta remover cada arquivo do Cloudinary. Falhas no Cloudinary são registradas e não cancelam a requisição nem desfazem a transação.
- O upload é recebido em memória, limitado pelo Multer a 900 KiB, verificado pelo conteúdo com `file-type`, orientado e redimensionado para no máximo 1920×1080, e convertido para WebP com Sharp antes do envio.
- A validação global transforma os parâmetros, remove campos não declarados e rejeita propriedades extras. Helmet configura cabeçalhos HTTP e CORS é definido por `CORS_WHITELIST`.
- O limite global é de 100 requisições por minuto, com bloqueio de cinco segundos. Cadastro e login têm limite de cinco requisições por minuto.
- Eventos de criação, atualização, remoção, sessão e operações administrativas são registrados em `activity_logs`; ações administrativas também recebem motivo e, conforme a operação, confirmação por senha.

## 7. Endpoints e Documentação da API

A base local padrão é `http://localhost:3001`; `APP_PORT` altera a porta. As rotas protegidas exigem `Authorization: Bearer <JWT>`. As rotas sob `/admin` exigem papel `admin`.

### Autenticação

| Método | Rota | Descrição | Autenticação |
|---|---|---|---|
| GET | `/auth/me` | Retorna o usuário autenticado. | JWT |
| POST | `/auth/login` | Autentica e emite JWT. | Pública |
| POST | `/auth/logout` | Encerra a sessão atual. | JWT |
| POST | `/auth/admin/:id/logout` | Encerra a sessão de outro usuário. | JWT + admin |

### Usuários

| Método | Rota | Descrição | Autenticação |
|---|---|---|---|
| POST | `/user` | Cadastra usuário. | Pública |
| GET | `/user/me` | Retorna o usuário atual. | JWT |
| GET | `/user/me/profile` | Retorna perfil e contagem de posts publicados. | JWT |
| PATCH | `/user/me` | Atualiza o próprio perfil. | JWT |
| PATCH | `/user/me/password` | Altera a própria senha. | JWT |
| DELETE | `/user/me` | Remove logicamente a própria conta, anonimiza seus dados e apaga definitivamente seus posts e registros de imagens. | JWT |
| GET | `/admin/users` | Lista usuários com filtros e paginação. | JWT + admin |
| GET | `/admin/users/:id` | Consulta usuário por UUID. | JWT + admin |
| PATCH | `/admin/users/:id/update` | Atualiza dados de usuário. | JWT + admin |
| PATCH | `/admin/users/:id/promote` | Promove usuário a admin. | JWT + admin |
| PATCH | `/admin/users/:id/demote` | Rebaixa usuário para user. | JWT + admin |
| PATCH | `/admin/users/:id/block` | Bloqueia usuário. | JWT + admin |
| PATCH | `/admin/users/:id/unblock` | Desbloqueia usuário. | JWT + admin |
| PATCH | `/admin/users/:id/restore` | Restaura conta removida logicamente. | JWT + admin |
| DELETE | `/admin/users/:id/delete` | Remove logicamente uma conta, anonimiza seus dados e apaga definitivamente seus posts e registros de imagens. Exige confirmação de senha. | JWT + admin |

A remoção de conta encerra a sessão e preserva a linha do usuário para manter as referências da auditoria. Posts e registros de imagens são apagados do PostgreSQL dentro da mesma transação; arquivos no Cloudinary são removidos depois do commit, em modo best effort. Imagens usadas como capa por posts que não pertencem ao usuário são desassociadas antes da exclusão. A falha ao remover um arquivo remoto é registrada com seu `publicId` e não interrompe a operação.

### Posts

| Método | Rota | Descrição | Autenticação |
|---|---|---|---|
| GET | `/post` | Lista posts publicados. | Pública |
| GET | `/post/:slug` | Consulta post publicado por slug. | Pública |
| POST | `/post/me` | Cria post para o usuário autenticado. | JWT |
| GET | `/post/me` | Lista posts do usuário autenticado. | JWT |
| GET | `/post/me/:id` | Consulta post próprio por UUID. | JWT |
| PATCH | `/post/me/:id` | Atualiza post próprio. | JWT |
| DELETE | `/post/me/:id` | Remove logicamente post próprio. | JWT |
| GET | `/admin/posts` | Lista posts com filtros e paginação. | JWT + admin |
| GET | `/admin/posts/:id` | Consulta post por UUID. | JWT + admin |
| PATCH | `/admin/posts/:id/update` | Atualiza post como administrador. | JWT + admin |
| PATCH | `/admin/posts/:id/restore` | Restaura post removido logicamente. | JWT + admin |
| DELETE | `/admin/posts/:id` | Remove post como administrador. | JWT + admin |

### Imagens e uploads

| Método | Rota | Descrição | Autenticação |
|---|---|---|---|
| POST | `/upload` | Envia imagem em `multipart/form-data`, campo `file`. | JWT |
| GET | `/images/me` | Lista imagens do usuário autenticado. | JWT |
| GET | `/images/:id` | Consulta imagem por UUID. | JWT |
| DELETE | `/images/:id` | Remove imagem do usuário. | JWT |
| GET | `/admin/images` | Lista imagens com filtros e paginação. | JWT + admin |
| DELETE | `/admin/images/:id` | Remove imagem como administrador. | JWT + admin |

### Auditoria

| Método | Rota | Descrição | Autenticação |
|---|---|---|---|
| GET | `/admin/activity-logs` | Lista eventos com filtros e paginação. | JWT + admin |
| GET | `/admin/activity-logs/:id` | Consulta evento por UUID. | JWT + admin |

Listagens aceitam `page` e `limit`; os DTOs limitam `limit` ao intervalo de 1 a 100. DTOs específicos também aceitam filtros próprios de usuário, post, imagem e auditoria.

### Exemplos

Cadastro:

```http
POST http://localhost:3001/user
Content-Type: application/json

{
  "name": "Ana da Silva",
  "email": "ana@example.com",
  "password": "senha-segura"
}
```

Login:

```http
POST http://localhost:3001/auth/login
Content-Type: application/json

{
  "email": "ana@example.com",
  "password": "senha-segura"
}
```

Resposta de login:

```json
{
  "accessToken": "<jwt>",
  "expiresIn": 86400
}
```

Criação de post:

```http
POST http://localhost:3001/post/me
Authorization: Bearer <jwt>
Content-Type: application/json

{
  "title": "Um título de exemplo para o post",
  "excerpt": "Um resumo de exemplo para este post",
  "content": "Conteúdo do post.",
  "coverImage": "https://example.com/capa.jpg",
  "published": true
}
```

O upload de imagem pode ser chamado com:

```bash
curl -X POST http://localhost:3001/upload \
  -H "Authorization: Bearer <jwt>" \
  -F "file=@./dev/images/image.jpeg"
```

## 8. Testes

O projeto configura Jest com `ts-jest`, ambiente Node e descoberta de arquivos `*.spec.ts` dentro de `src`. Os comandos npm disponíveis para testes são:

```bash
npm test
npm run test:watch
npm run test:cov
npm run test:debug
```

## 9. Deploy

O manifesto define build e inicialização da aplicação em modo de produção:

```bash
npm ci
npm run build
npm run start:prod
```

## 10. Licença

O `package.json` declara a licença do pacote como `UNLICENSED`.
