# Database migrations disabled

For the Vercel deployment, database migrations and Drizzle/Postgres usage were disabled to prevent build-time DB connectivity errors.

Changes made:

- `lib/db/migrate.ts` — replaced with a no-op `runMigrate()` that logs a migration skipped message.
- `lib/db/index.ts` — added a mock `db` client (`insert`, `select`, `update`) that resolves immediately.
- `package.json` — removed the migration call from the `build` script so Vercel will not attempt to run migrations during build.

If you want to re-enable the database later:

1. Restore a real `lib/db/index.ts` with your Drizzle client.
2. Restore the `build` script to include `tsx lib/db/migrate && next build` (or run migrations via CI).

