create table if not exists public.preventivo (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  prospect_id uuid references public.prospect (id) on delete set null,
  titolo text not null,
  tipo text not null check (tipo in ('landing', 'vetrina')),
  wireframe boolean not null default true,
  moodboard boolean not null default true,
  cms boolean not null default false,
  ecommerce boolean not null default false,
  brand boolean not null default false,
  ore_assistenza numeric(6, 2) not null default 0,
  cliente text not null
    check (cliente in ('sconosciuto', 'conoscente', 'agenzia', 'segnalatore')),
  sconto numeric(5, 2) not null default 0,
  totale numeric(10, 2) not null default 0,
  created_at timestamptz not null default now()
);

alter table public.preventivo
  add column if not exists moodboard boolean not null default true;

alter table public.preventivo enable row level security;

drop policy if exists "preventivi leggibili dal proprietario" on public.preventivo;

create policy "preventivi leggibili dal proprietario"
  on public.preventivo for select
  using (auth.uid() = user_id);

drop policy if exists "preventivi inseribili dal proprietario" on public.preventivo;

create policy "preventivi inseribili dal proprietario"
  on public.preventivo for insert
  with check (auth.uid() = user_id);

drop policy if exists "preventivi modificabili dal proprietario" on public.preventivo;

create policy "preventivi modificabili dal proprietario"
  on public.preventivo for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "preventivi eliminabili dal proprietario" on public.preventivo;

create policy "preventivi eliminabili dal proprietario"
  on public.preventivo for delete
  using (auth.uid() = user_id);

create index if not exists preventivo_recenti_idx
  on public.preventivo (user_id, created_at desc);
