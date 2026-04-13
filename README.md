# DISC Multirrol

Test DISC adaptado a cuatro roles (madre, padre, vendedor, coach) con
registro de usuarios y persistencia de resultados.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Supabase (Auth + Postgres con RLS)
- Vercel

## Setup local

```bash
npm install
cp .env.example .env.local   # y rellena las variables
npm run dev
```

Variables necesarias (Vercel → Project Settings → Environment Variables):

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Supabase

Proyecto: `disc-multirrol` (ver dashboard Supabase).

Tabla `public.results`:

```sql
create table public.results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('madre','padre','vendedor','coach')),
  scores jsonb not null,
  top_profile text not null check (top_profile in ('D','I','S','C')),
  created_at timestamptz not null default now()
);
```

RLS: los usuarios sólo pueden `insert` y `select` sus propios registros
(`auth.uid() = user_id`).

### Email confirmation

Por defecto Supabase exige confirmación de email en signup. Para una
demo más fluida puedes desactivarlo en:

Authentication → Providers → Email → **Confirm email** OFF.

## Flujo

1. `/` — landing con login/signup
2. `/roles` — selector de los 4 roles (protegido)
3. `/test/[role]` — 20 preguntas con opciones barajadas por carga
4. `/result/[role]` — gráfica D/I/S/C + perfil + consejos, botón Guardar

## Estructura

```
app/                  rutas (App Router)
components/           UI reutilizable
lib/disc/             preguntas, perfiles, scoring
lib/supabase/         clients browser y server
lib/utils/            utilidades (shuffle)
middleware.ts         auth gate + redirect
```
