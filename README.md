# ecom-api

A layered, TypeScript-based e-commerce backend API built with Express, PostgreSQL, and Prisma. Built as a hands-on learning project to establish core backend engineering patterns — layered architecture, real database persistence, authentication, and role-based authorization — ahead of moving into NestJS.

## Tech Stack

- **Runtime:** Node.js
- **Language:** TypeScript
- **Framework:** Express
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Auth:** JWT (jsonwebtoken) + bcrypt for password hashing
- **Containerization:** Docker / Docker Compose
- **Package manager:** pnpm

## Architecture

This project follows a **layered architecture**, with a strict separation of concerns:

```
src/
├── index.ts              # App entry point — wires everything together
├── db/                    # Database client setup (Prisma)
├── types/                 # Shared TypeScript interfaces and types
├── routes/                # URL + HTTP method → controller mapping
├── controllers/            # Translates HTTP (req/res) into service calls
├── services/               # Business logic — no knowledge of HTTP at all
└── middleware/              # Auth & authorization checks, run before route handlers
```

**Why this structure:** each layer has exactly one responsibility, and depends only on the _shape_ of the layer below it, never its implementation details. For example, the service layer was originally built against an in-memory array, then swapped for real PostgreSQL queries via Prisma — with zero changes required in the controllers, routes, or anywhere above the service layer. This is the practical payoff of separating "how data is HTTP-handled" (controllers) from "how data is actually stored and manipulated" (services).

## Features

- Full CRUD for products (create, read, update, delete)
- User registration and login with hashed passwords (bcrypt)
- JWT-based authentication
- Role-based authorization (`admin` vs `customer`)
- Input validation at the controller layer
- Database-level constraints (e.g., unique email, required fields)
- Dockerized application and database

## Getting Started

### Prerequisites

- Node.js (v22+)
- pnpm
- Docker & Docker Compose

### Setup

1. Clone the repository:

   ```bash
   git clone <your-repo-url>
   cd ecom-api
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Copy the environment template and fill in real values:

   ```bash
   cp .env.example .env
   ```

4. Start the database (and app, if using Compose):

   ```bash
   docker compose up -d
   ```

5. Run database migrations:

   ```bash
   pnpm migrate
   ```

6. Generate the Prisma Client:

   ```bash
   pnpm generate
   ```

7. Start the dev server:

   ```bash
   pnpm dev
   ```

8. In a separate terminal, optionally run the type-checker in watch mode:
   ```bash
   pnpm typecheck
   ```

The API will be running at `http://localhost:3000`.

## API Endpoints

### Health

| Method | Endpoint  | Auth required | Description        |
| ------ | --------- | ------------- | ------------------ |
| GET    | `/health` | No            | Basic health check |

### Auth

| Method | Endpoint         | Auth required | Description                 |
| ------ | ---------------- | ------------- | --------------------------- |
| POST   | `/auth/register` | No            | Create a new user account   |
| POST   | `/auth/login`    | No            | Log in, receive a JWT token |

### Products

| Method | Endpoint        | Auth required      | Description                |
| ------ | --------------- | ------------------ | -------------------------- |
| GET    | `/products`     | No                 | List all products          |
| GET    | `/products/:id` | No                 | Get a single product by ID |
| POST   | `/products`     | Yes (`admin` only) | Create a new product       |
| PATCH  | `/products/:id` | Yes (`admin` only) | Update an existing product |
| DELETE | `/products/:id` | Yes (`admin` only) | Delete a product           |

Authenticated requests require an `Authorization: Bearer <token>` header, using the token returned from `/auth/login`.

## Environment Variables

See `.env.example` for the full list. At minimum, you need:

- `DATABASE_URL` — PostgreSQL connection string
- `JWT_SECRET` — secret key used to sign and verify JWTs

## What's Not Included Yet

This project is an active learning exercise, not a finished production system. Known, intentional gaps:

- **No automated tests** — not yet covered in the learning curriculum at the time of writing.
- **No multitenancy** — the real-world project this is practicing for requires multi-tenant support; this learning project intentionally scoped that out to focus on core CRUD, auth, and authorization first.
- **No "forgot password" flow** — deliberately deferred; requires email infrastructure not yet set up.
- **No raw Node.js core module usage** — this project relies on Express's abstractions over Node's `http` module; Node internals (streams, buffers, raw `http`) are being learned separately.

## License

ISC
