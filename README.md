# Controlo Escolar

Sistema de gestão escolar (MySQL + Express API + React/Vite).

## Estrutura

```
escola/
├─ api/          # Backend Express + MySQL
│  ├─ controllers/
│  ├─ routes/
│  ├─ db/
│  └─ utils/
├─ front/        # Frontend React 19 + Vite + Tailwind CSS 4
├─ database.sql  # Esquema SQL + seed de admin
└─ package.json  # Scripts e dependências do backend
```

## Pré-requisitos

- Node.js 18+
- MySQL 8+ a correr localmente

## Setup

1. **Criar a base de dados**

   ```bash
   mysql -u root -p < database.sql
   ```

   Isto cria a base `controlo_escolar`, todas as tabelas e um utilizador admin:

   | Email             | Password   |
   |-------------------|------------|
   | `admin@escola.com`| `admin123` |

2. **Configurar o `.env`** (raiz)

   ```
   JWT_SECRET=...       # segredo para assinar os tokens
   PORT=4000            # opcional (padrão 4000)
   ```

3. **Configurar o MySQL** (opcional) — em `api/db/db.Mysql.js` ajuste
   `user`, `password` e `host` conforme a sua instalação.

4. **Instalar dependências**

   ```bash
   npm install          # backend
   cd front
   npm install          # frontend
   ```

5. **Correr**

   ```bash
   npm run dev          # terminal 1 -> API em http://localhost:4000
   cd front
   npm run dev          # terminal 2 -> frontend em http://localhost:5173
   ```

   O Vite faz proxy de `/api` para a API (ver `front/vite.config.js`).

## Funcionalidades / Perfis

| Rota           | Perfil                          |
|----------------|---------------------------------|
| `/admin`       | Administrador (estatísticas, escolas, eventos) |
| `/distrito`    | Distrito (escolas, professores, estudantes, eventos) |
| `/escola`      | Escola (gestão escolar, estudantes, professores, mapas) |
| `/professor`   | Professor (horário, notas, faltas, eventos) |
| `/estudante`   | Estudante (horário, provas, notas, faltas) |
| `/pai`         | Encarregado de educação (notas, horário, pagamentos) |

Os painéis de Professor, Estudante e Pai usam dados de demonstração (mock)
enquanto não existem tabelas específicas de horários/notas/faltas no schema.

## Endpoints principais (API)

- `POST /api/auth/signin` · `POST /api/auth/signup` · `POST /api/auth/create-user`
- `GET  /api/user/me` · `PUT /api/user/:id` · `POST /api/user/signout`
- `GET|POST|PUT|DELETE /api/escolas` (admin/distrito)
- `GET|POST|PUT|DELETE /api/distrito` (escola + utilizador)
- `GET|POST` `/api/escola` e `/api/escola/usuarios/:userId`
- `GET|POST /api/alunos` e `GET|POST /api/professores`
- `GET|POST|PUT|DELETE /api/eventos`