alter table ore_lavoro
  add column if not exists progetto_id uuid references progetti (id) on delete cascade;

update ore_lavoro
set progetto_id = periodi_assistenza.progetto_id
from periodi_assistenza
where ore_lavoro.periodo_assistenza_id = periodi_assistenza.id
  and ore_lavoro.progetto_id is null;

alter table ore_lavoro alter column progetto_id set not null;
alter table ore_lavoro alter column periodo_assistenza_id drop not null;

create index if not exists ore_lavoro_progetto_id_idx on ore_lavoro (progetto_id);

create table if not exists report_tokens (
  id uuid primary key default gen_random_uuid(),
  progetto_id uuid not null references progetti (id) on delete cascade,
  token text not null unique,
  nota text,
  created_at timestamptz not null default now(),
  user_id uuid not null references auth.users (id) on delete cascade
);

create index if not exists report_tokens_progetto_id_idx on report_tokens (progetto_id);

alter table report_tokens enable row level security;

drop policy if exists "report_tokens owner full access" on report_tokens;
create policy "report_tokens owner full access"
  on report_tokens for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create or replace function public.report_lavorazioni(p_progetto uuid, p_token text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_allowed boolean;
  v_result jsonb;
begin
  select exists (
    select 1 from report_tokens
    where progetto_id = p_progetto and token = p_token
  ) into v_allowed;

  if not v_allowed then
    raise exception 'token non valido per questo progetto' using errcode = '42501';
  end if;

  select jsonb_build_object(
    'lavorazioni', coalesce(
      (
        select jsonb_agg(
          jsonb_build_object(
            'data', ore_lavoro.data,
            'ore', ore_lavoro.ore,
            'nota', ore_lavoro.nota,
            'dentroPeriodo', ore_lavoro.periodo_assistenza_id is not null
          )
          order by ore_lavoro.data desc nulls last
        )
        from ore_lavoro
        where ore_lavoro.progetto_id = p_progetto
      ),
      '[]'::jsonb
    ),
    'periodo', (
      select jsonb_build_object(
        'monteOre', periodi_assistenza.monte_ore,
        'dataInizio', periodi_assistenza.data_inizio
      )
      from periodi_assistenza
      where periodi_assistenza.progetto_id = p_progetto
      order by periodi_assistenza.data_inizio desc nulls last
      limit 1
    )
  ) into v_result;

  return v_result;
end;
$$;

revoke all on function public.report_lavorazioni(uuid, text) from public;
grant execute on function public.report_lavorazioni(uuid, text) to anon, authenticated;
