# {{PROJECT_NAME}}

A pragmatic full-stack starter for building authenticated web applications. It includes a Next.js App Router application, PostgreSQL and Prisma, Better Auth, a responsive shadcn/ui shell, dark mode, and a transactional password-reset email flow through Loops.

## Included

- Next.js 16, React 19, TypeScript, and Tailwind CSS 4
- PostgreSQL 17 with Prisma 7 and local Docker Compose development
- Better Auth with email/password sign-up, sign-in, sign-out, and password reset
- Loops transactional email adapter for password-reset emails
- Protected application layout with a sidebar, header, breadcrumbs, and theme switching
- shadcn/ui components, React Hook Form, Zod validation, and Sonner notifications
- Typed environment-variable validation with `@t3-oss/env-nextjs`

## Requirements

- [Bun](https://bun.sh/) 1.0 or later
- [Docker Compose](https://docs.docker.com/compose/) for the local PostgreSQL database
- A [Loops](https://loops.so/) account and transactional-email template if you use password reset (can be swapped easily for another provider)

## Quick Start

1. Install dependencies:

   ```bash
   bun install
   ```
2. Create your local environment file:

   ```bash
   cp .env.example .env
   ```
3. Generate a Better Auth secret with at least 32 characters and set it as `BETTER_AUTH_SECRET` in `.env`:
   [Better Auth generator](https://better-auth.com/docs/installation)
4. Add your Loops API key as `LOOPS_API_KEY` in `.env`.
5. Start PostgreSQL:

   ```bash
   docker compose up -d
   ```
6. Generate Prisma's client and apply the existing migrations:

   ```bash
   bun run db:generate
   bun run db:migrate
   ```
7. Start the development server:

   ```bash
   bun run dev
   ```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Copy `.env.example` to `.env`. `.env` is ignored by Git and must never be committed.

| Variable                | Required | Purpose                                                                                   |
| ----------------------- | -------- | ----------------------------------------------------------------------------------------- |
| `DATABASE_URL`        | Yes      | PostgreSQL connection URL. It matches the local Docker Compose database by default.       |
| `BETTER_AUTH_SECRET`  | Yes      | Secret used by Better Auth. Use a unique random value of at least 32 characters.          |
| `BETTER_AUTH_URL`     | Yes      | Canonical server URL, such as`http://localhost:3000` in development.                    |
| `NEXT_PUBLIC_APP_URL` | Yes      | Public application URL available to client code. Keep it aligned with`BETTER_AUTH_URL`. |
| `LOOPS_API_KEY`       | Yes      | API key used by the transactional email adapter.                                          |

Environment variables are validated in `src/env.ts` at startup. Add a variable there before consuming it in application code.

## Authentication and Email

The authentication configuration is in `src/server/auth.ts` and uses Better Auth with Prisma. Available routes include:

- `/register` for email/password registration
- `/login` for sign-in
- `/forgot-password` to request a reset link
- `/reset-password` to set a new password from a reset link
- `/app` for the protected application area

Password resets are delivered through `src/server/mailer.ts`, which currently uses Loops. Before enabling this in a deployed project:

1. Create a transactional email in Loops with a `resetPasswordUrl` variable.
2. Replace the `transactionalId` in `src/server/auth.ts` with the ID for that email.
3. Set `LOOPS_API_KEY` in the environment for every runtime that sends email.
4. Configure the production `BETTER_AUTH_URL` and `NEXT_PUBLIC_APP_URL` to the public HTTPS URL.

The mailer is intentionally isolated in `src/server/mailer.ts`. To use another provider, replace that adapter and update `src/env.ts` and `.env.example` with its required configuration.

Google and Microsoft provider examples are present but disabled in `src/server/auth.ts`. Enable a provider only after adding its credentials to `src/env.ts`, `.env`, and the corresponding provider configuration.

## Database

The schema and migrations live in `prisma/`. Prisma generates its client into `src/generated/prisma/`; that output is ignored and should not be edited manually.

| Command                 | Purpose                                                        |
| ----------------------- | -------------------------------------------------------------- |
| `bun run db:generate` | Generate the Prisma client after schema or dependency changes. |
| `bun run db:migrate`  | Create and apply a development migration.                      |
| `bun run db:studio`   | Open Prisma Studio for the configured database.                |

Use `bun run db:migrate` only against a development database. Apply committed migrations with your deployment process in production; do not use development migration commands against production data.

## Project Structure

```text
src/app/                 App Router routes and layouts
src/app/(marketing)/     Public marketing routes
src/app/(auth)/          Sign-in, registration, and password-reset routes
src/app/(app)/           Authenticated application routes
src/app/api/auth/        Better Auth API handler
src/components/auth/     Client-side authentication forms
src/components/layout/   Shared application and marketing layout components
src/components/ui/       shadcn/ui primitives
src/server/              Authentication, database, and email services
prisma/                  Database schema and migrations
```

The protected layout obtains the authenticated user from the Better Auth session. Use the session for identity fields such as `id`, `name`, `email`, and `image`; query the database separately only for application-specific profile data.

## Development Commands

| Command               | Purpose                                     |
| --------------------- | ------------------------------------------- |
| `bun run dev`       | Start the local Next.js development server. |
| `bun run build`     | Create a production build.                  |
| `bun run start`     | Run the production server after building.   |
| `bun run lint`      | Lint`src/`.                               |
| `bun run typecheck` | Run TypeScript without emitting output.     |
| `bun run check`     | Run linting and type checking.              |

Run `bun run check` before opening a pull request. Run `bun run build` when changing configuration, server code, or routing.

## Customization

Start with these files when adapting the template:

- `src/app/layout.tsx` for site metadata, fonts, and global providers
- `src/app/(marketing)/page.tsx` for the public landing page
- `src/components/layout/app-sidebar.tsx` for application branding and navigation
- `src/app/globals.css` for design tokens and global styles, you can use shadcn or compatible generators as well
- `public/logo.svg` and `src/app/favicon.ico` for visual identity
- `src/server/auth.ts` for authentication providers and session behavior

Keep secrets in environment variables, not in source code or client-side variables. Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser and must not contain credentials.

## About This Template

Created by [Nomeon](https://nomeon.nl) and Stijn Nijhuis.

The default `public/logo.svg` is the Nomeon placeholder logo. Replace it when branding the generated project.
