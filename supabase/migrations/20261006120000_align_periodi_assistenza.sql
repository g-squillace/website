alter table periodi_assistenza add column if not exists canone numeric not null default 0;
alter table periodi_assistenza alter column canone set default 0;
alter table periodi_assistenza add column if not exists data_rinnovo_prossimo date;
