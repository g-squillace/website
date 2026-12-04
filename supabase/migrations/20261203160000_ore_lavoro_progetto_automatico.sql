create or replace function public.ore_lavoro_progetto_da_periodo()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.progetto_id is null and new.periodo_assistenza_id is not null then
    select periodi_assistenza.progetto_id
    into new.progetto_id
    from periodi_assistenza
    where periodi_assistenza.id = new.periodo_assistenza_id;
  end if;
  return new;
end;
$$;

drop trigger if exists ore_lavoro_progetto_da_periodo on ore_lavoro;

create trigger ore_lavoro_progetto_da_periodo
  before insert or update on ore_lavoro
  for each row
  execute function public.ore_lavoro_progetto_da_periodo();
