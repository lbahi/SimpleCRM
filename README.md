# SimpleCRM

A small CRM for teams that need to know who each lead is, who owns it and when to call back.

## Features

- Public capture forms
- Admin inbox for assigning leads to team members
- Lead statuses, ratings, notes and reminders
- A repeat submission with the same phone number is added to the existing lead
- Admin and Member roles
- Interface in Arabic, French and English

## Requirements

- Node.js 22.12 or later
- PostgreSQL 16 (or Docker)

## Installation

```bash
git clone https://github.com/lbahi/SimpleCRM.git
cd SimpleCRM
npm install
docker compose up -d postgres
cp .env.example .env
```

Set these values in `.env`:

| Variable | Value |
|---|---|
| `DATABASE_URL` | `postgresql://postgres:postgres@localhost:5432/simplecrm` for the Docker database |
| `JWT_SECRET` | A random string of at least 32 characters |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` locally |

The other variables in `.env.example` are for email and integrations.

Create the tables and the first admin account (`admin@simplecrm.local`):

```bash
npx prisma migrate deploy
ADMIN_PASSWORD='choose-a-long-password' npx tsx seed.ts
npm run dev
```

Open http://localhost:3000.

## Demo data

**This deletes all leads and all members.** Use it on an empty demo database only.

```bash
ADMIN_PASSWORD='choose-a-long-password' MEMBER_PASSWORD='another-long-password' npx tsx prisma/seed.ts
```

The demo admin is `admin@simplecrm.com`.

## Before going online

The database password in `docker-compose.yml` is for local use only. Change it on any server.
