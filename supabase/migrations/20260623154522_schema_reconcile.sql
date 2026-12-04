do $$ begin
  create type progetto_stato as enum (
    'lead',
    'in_corso',
    'completato',
    'in_assistenza',
    'archiviato'
  );
exception when duplicate_object then null; end $$;

create table if not exists clienti (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  email text,
  telefono text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  user_id uuid not null references auth.users (id) on delete cascade
);

create table if not exists progetti (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid references clienti (id) on delete set null,
  nome text not null,
  tipo_lavoro text,
  preventivo numeric,
  stato progetto_stato not null default 'lead',
  assistenza_attiva boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  user_id uuid not null references auth.users (id) on delete cascade
);

create table if not exists periodi_assistenza (
  id uuid primary key default gen_random_uuid(),
  progetto_id uuid not null references progetti (id) on delete cascade,
  monte_ore numeric not null default 0,
  data_inizio date,
  created_at timestamptz not null default now(),
  user_id uuid not null references auth.users (id) on delete cascade
);

create table if not exists ore_lavoro (
  id uuid primary key default gen_random_uuid(),
  periodo_assistenza_id uuid not null references periodi_assistenza (id) on delete cascade,
  data date,
  ore numeric not null default 0,
  nota text,
  created_at timestamptz not null default now(),
  user_id uuid not null references auth.users (id) on delete cascade
);

create table if not exists scadenze (
  id uuid primary key default gen_random_uuid(),
  progetto_id uuid not null references progetti (id) on delete cascade,
  descrizione text,
  importo numeric not null default 0,
  data_scadenza date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  user_id uuid not null references auth.users (id) on delete cascade
);

create index if not exists clienti_user_id_idx on clienti (user_id);
create index if not exists progetti_cliente_id_idx on progetti (cliente_id);
create index if not exists progetti_user_id_idx on progetti (user_id);
create index if not exists periodi_assistenza_progetto_id_idx on periodi_assistenza (progetto_id);
create index if not exists ore_lavoro_periodo_assistenza_id_idx on ore_lavoro (periodo_assistenza_id);
create index if not exists scadenze_progetto_id_idx on scadenze (progetto_id);

alter table clienti enable row level security;
alter table progetti enable row level security;
alter table periodi_assistenza enable row level security;
alter table ore_lavoro enable row level security;
alter table scadenze enable row level security;

drop policy if exists "clienti owner full access" on clienti;
create policy "clienti owner full access"
  on clienti for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists "progetti owner full access" on progetti;
create policy "progetti owner full access"
  on progetti for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists "periodi_assistenza owner full access" on periodi_assistenza;
create policy "periodi_assistenza owner full access"
  on periodi_assistenza for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists "ore_lavoro owner full access" on ore_lavoro;
create policy "ore_lavoro owner full access"
  on ore_lavoro for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists "scadenze owner full access" on scadenze;
create policy "scadenze owner full access"
  on scadenze for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
