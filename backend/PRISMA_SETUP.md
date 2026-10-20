# Prisma Postgres Setup (Working Reference)

Stack: pnpm, Prisma 7.4.1, Prisma Postgres (eu-west-3, Paris), CommonJS project.

Run every command from the `backend` folder. Use `pnpm exec`, not `pnpm dlx`, so the pinned local version runs.

---

## 1. Install exact versions

```bash
pnpm add -E @prisma/client@7.4.1 @prisma/adapter-pg@7.4.1 pg@8.18.0 dotenv@17.3.1
pnpm add -E -D prisma@7.4.1 @types/pg@8.16.0 @types/node@25.3.0
```

`-E` pins exact versions (no `^`).

## 2. Allow Prisma's build scripts

```bash
pnpm approve-builds
```

Press `a` to select all (`@prisma/engines` and `prisma`), press Enter, then approve.

```bash
pnpm install
```

## 3. Initialize the database

```bash
pnpm exec prisma init --db
```

Sign in, choose region `eu-west-3 - Europe (Paris)`, and enter a project name. This creates `prisma/schema.prisma` and `.env`.

## 4. Config file: `prisma.config.ts`

Create or rename the file at the backend root so it is named `prisma.config.ts`:

```bash
mv prisma7.config.ts prisma.config.ts
```

Contents:

```ts
/// <reference types="node" />
import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
```

The `/// <reference types="node" />` line must stay at the very top of the file.

## 5. Schema: `prisma/schema.prisma`

```prisma
generator client {
  provider = "prisma-client"
  output   = "../src/generated/prisma"
}

datasource db {
  provider = "postgresql"
}

model Conversation {
  // your fields
}
```

Use forward slashes in `output`. Backslashes create a folder with a literal `\` in its name.

## 6. Database URL: `.env`

`DATABASE_URL` must be the direct `postgres://` connection string from the Prisma Console, not `prisma+postgres://`:

```
DATABASE_URL="postgres://USER:PASSWORD@HOST:5432/DB?sslmode=verify-full"
```

Never commit `.env` or paste the password anywhere.

## 7. Push the schema and generate the client

```bash
pnpm exec prisma db push
pnpm exec prisma generate
```

- `db push` creates or updates tables in the database.
- `generate` writes the client to `src/generated/prisma/`.

Expected output: `Your database is now in sync with your Prisma schema.`

## 8. Create the client: `src/lib/prisma.ts`

```ts
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
export const prisma = new PrismaClient({ adapter });
```

Use it anywhere in the app:

```ts
import { prisma } from "./lib/prisma";
```

## 9. Test (optional, delete afterward)

This project is CommonJS, so wrap queries in a function. Top-level `await` won't compile.

```ts
import { prisma } from "./lib/prisma";

async function main() {
  console.log(await prisma.conversation.findMany());
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
```

Run:

```bash
pnpm exec tsx src/server.ts
```

An empty array `[]` means the connection works.

## 10. `.gitignore`

```
node_modules
.env
src/generated/
```

## 11. Scripts: `package.json`

```json
"scripts": {
  "build": "prisma generate && tsc",
  "start": "node dist/server.js"
}
```

---

## Changing the schema later

1. Edit `prisma/schema.prisma`.
2. `pnpm exec prisma db push`
3. `pnpm exec prisma generate`

## Troubleshooting

| Problem | Fix |
|---|---|
| `No command registered for push` | You used `pnpm dlx`. Use `pnpm exec`. |
| `Ignored build scripts` | Run `pnpm approve-builds`. |
| `process` underlined in config | Install `@types/node` and keep `/// <reference types="node" />` at the top of `prisma.config.ts`. |
| Backslash folder in `src/generated` | Use forward slashes in `output`, delete the bad folder, regenerate. |
| `Top-level await is not supported` | Wrap the code in an `async` function. |
| `P1001 Can't reach database` | Run `Test-NetConnection db.prisma.io -Port 5432` in PowerShell. If it fails, change networks or disable the VPN. Also confirm the direct `postgres://` URL. |
| SSL warning about `verify-full` | Add `?sslmode=verify-full` to `DATABASE_URL`. |
