# BISWAJIT POWER HUB

A small site for a low-speed electric scooty showroom in Berhampore, West Bengal.

Public pages list the models. Staff add, edit, and delete them at `/admin`.

`main` is still the invoice tracker until the showroom pull request is merged.

## Run

```bash
npm install
env -u DATABASE_URL npm run dev
```

Open http://127.0.0.1:3000

## Data

A published copy uses its own Postgres database. The host sets `DATABASE_URL`. Schema changes live in `migrations/` and run at the end of `npm run build`. This app does not use the old Supabase invoice project.

When `DATABASE_URL` is unset, the site uses an in-memory [PGlite](https://pglite.dev/) database and loads the starter models from `migrations/001_models.sql`. That local database lasts for the server process, including reloads, and resets when the process stops. Leave `DATABASE_URL` unset for local runs so the app does not write to some other database.

## Staff password

Set `ADMIN_PASSWORD` on the host. The server compares it with the login form. The password is not put in client-side code, and it is not a `NEXT_PUBLIC_` variable.

In local development only (`NODE_ENV` is not `production`), if `ADMIN_PASSWORD` is unset, the staff password is:

`showroom-dev`

Production ignores that fallback. If production has no `ADMIN_PASSWORD`, `/admin` stays locked.
