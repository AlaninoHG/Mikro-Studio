-- Mikro Studio · Tablón de opiniones públicas
--
-- Pega todo este archivo en el SQL Editor de tu proyecto de Supabase (https://supabase.com/dashboard)
-- y pulsa Run. Es idempotente: puedes ejecutarlo de nuevo sin romper nada.
--
-- Qué hace:
--   · Crea la tabla public.opinions.
--   · Cualquiera (rol anon) puede leer las opiniones visibles e insertar una nueva (sin enlaces).
--   · Solo la cuenta del dueño (por defecto mikrostudio.dev@gmail.com) puede leer las ocultas,
--     ocultar/mostrar (update de "hidden") y eliminar.

create table if not exists public.opinions (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 60),
  role text not null default '' check (char_length(role) <= 60),
  rating smallint not null default 5 check (rating between 1 and 5),
  text text not null check (char_length(btrim(text)) between 10 and 480),
  lang text not null default 'es' check (lang in ('es', 'en')),
  hidden boolean not null default false,
  created_at timestamptz not null default now(),
  constraint opinions_no_links check (
    name !~* '(https?://|www\.)' and role !~* '(https?://|www\.)' and text !~* '(https?://|www\.)'
  )
);

create index if not exists opinions_created_idx on public.opinions (created_at desc);

alter table public.opinions enable row level security;

revoke all on table public.opinions from anon, authenticated;
grant select on table public.opinions to anon, authenticated;
grant insert (name, role, rating, text, lang) on table public.opinions to anon;
grant insert (name, role, rating, text, lang) on table public.opinions to authenticated;
grant update (hidden) on table public.opinions to authenticated;
grant delete on table public.opinions to authenticated;

drop policy if exists "opiniones_publicas" on public.opinions;
create policy "opiniones_publicas" on public.opinions
  for select to anon
  using (hidden = false);

drop policy if exists "opiniones_publicas_con_sesion" on public.opinions;
create policy "opiniones_publicas_con_sesion" on public.opinions
  for select to authenticated
  using (
    hidden = false
    or lower(auth.jwt() ->> 'email') = lower('mikrostudio.dev@gmail.com')
  );

drop policy if exists "cualquiera_opina" on public.opinions;
create policy "cualquiera_opina" on public.opinions
  for insert to anon, authenticated
  with check (hidden = false);

drop policy if exists "dueno_oculta" on public.opinions;
create policy "dueno_oculta" on public.opinions
  for update to authenticated
  using (lower(auth.jwt() ->> 'email') = lower('mikrostudio.dev@gmail.com'))
  with check (lower(auth.jwt() ->> 'email') = lower('mikrostudio.dev@gmail.com'));

drop policy if exists "dueno_elimina" on public.opinions;
create policy "dueno_elimina" on public.opinions
  for delete to authenticated
  using (lower(auth.jwt() ->> 'email') = lower('mikrostudio.dev@gmail.com'));
