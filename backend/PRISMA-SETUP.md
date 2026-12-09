# Prisma Postgres Setup

**Stack:** pnpm, Prisma 7.4.1, Prisma Postgres (eu-west-3, Paris), CommonJS project

Run every command from the `backend` folder. Use `pnpm exec` instead of `pnpm dlx` so the pinned local version runs.

---

## Step 1: Install exact versions

```bash
pnpm add -E @prisma/client@7.4.1 @prisma/adapter-pg@7.4.1 pg@8.18.0 dotenv@17.3.1
pnpm add -E -D prisma@7.4.1 @types/pg@8.16.0 @types/node@25.3.0
```

The `-E` flag pins exact versions (no `^` or `~`).

## Step 2: Allow Prisma's build scripts

```bash
pnpm approve-builds
```

Press `a` to select all (`@prisma/engines` and `prisma`), press Enter, then approve. Then run:

```bash
pnpm install
```

## Step 3: Initialize the database

```bash
pnpm exec prisma init --db
```

Sign in, choose the region `eu-west-3 - Europe (Paris)`, and enter a project name. This creates `prisma/schema.prisma` and `.env`.

## Step 4: Create the config file

Create `prisma.config.ts` in the `backend` root:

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

> The `/// <reference types="node" />` line must stay at the very top of the file.

## Step 5: Set up the schema

Open `prisma/schema.prisma` and replace its contents with the following:

```prisma
generator client {
  provider = "prisma-client"
  output   = "../src/generated/prisma"
}

datasource db {
  provider = "postgresql"
}

model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String
  createdAt DateTime @default(now())
}
```

> Use forward slashes in `output`. Backslashes create a folder with a literal `\` in its name.
>
> Prisma models use `String` (capital S), not `string`.

## Step 6: Add the database URL

Open `.env` and set `DATABASE_URL` to the direct `postgres://` connection string from the Prisma Console. Don't use the `prisma+postgres://` version.

```env
DATABASE_URL="postgres://USER:PASSWORD@HOST:5432/DB?sslmode=verify-full"
```

> Never commit `.env` or share the password.

## Step 7: Push the schema and generate the client

```bash
pnpm exec prisma db push
pnpm exec prisma generate
```

- `db push` creates or updates the tables in the database.
- `generate` writes the client to `src/generated/prisma/`.

You should see:

```
Your database is now in sync with your Prisma schema.
```

## Step 8: Create the Prisma client

Create `src/lib/prisma.ts`:

```ts
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
export const prisma = new PrismaClient({ adapter });
```

Import it anywhere in the app:

```ts
import { prisma } from "./lib/prisma";
```

## Step 9: Test the connection (optional)

This project is CommonJS, so wrap queries in a function. Top-level `await` won't compile.

Create a temporary file, such as `src/server.ts`:

```ts
import { prisma } from "./lib/prisma";

async function main() {
  console.log(await prisma.user.findMany());
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
```

Run it:

```bash
pnpm exec tsx src/server.ts
```

An empty array `[]` means the connection works. Delete the test code afterward.

## Step 10: Update `.gitignore`

```gitignore
node_modules
.env
src/generated/
```

## Step 11: Update the scripts

In `package.json`:

```json
"scripts": {
  "build": "prisma generate && tsc",
  "start": "node dist/server.js"
}
```

---

## Changing the schema later

1. Edit `prisma/schema.prisma`.
2. Run `pnpm exec prisma db push`.
3. Run `pnpm exec prisma generate`.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `No command registered for push` | You used `pnpm dlx`. Use `pnpm exec` instead. |
| `Ignored build scripts` | Run `pnpm approve-builds`. |
| `process` is underlined in the config | Install `@types/node` and keep `/// <reference types="node" />` at the top of `prisma.config.ts`. |
| Backslash folder inside `src/generated` | Use forward slashes in `output`, delete the bad folder, then regenerate. |
| `Top-level await is not supported` | Wrap the code in an `async` function. |
| `P1001 Can't reach database` | In PowerShell, run `Test-NetConnection db.prisma.io -Port 5432`. If it fails, switch networks or turn off the VPN. Also confirm you're using the direct `postgres://` URL. |
| SSL warning about `verify-full` | Add `?sslmode=verify-full` to `DATABASE_URL`. |
