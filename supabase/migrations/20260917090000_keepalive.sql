create table if not exists keepalive (
  id smallint primary key default 1,
  last_ping timestamptz not null default now(),
  constraint keepalive_single_row check (id = 1)
);

insert into keepalive (id) values (1) on conflict (id) do nothing;

alter table keepalive enable row level security;

create or replace function public.keepalive_ping()
returns timestamptz
language sql
security definer
set search_path = public
as $$
  insert into keepalive (id, last_ping)
  values (1, now())
  on conflict (id) do update set last_ping = now()
  returning last_ping;
$$;

revoke all on function public.keepalive_ping() from public;
grant execute on function public.keepalive_ping() to anon, authenticated;
