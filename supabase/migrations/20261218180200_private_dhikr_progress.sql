create table public.dhikr_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  backup jsonb not null check (
    jsonb_typeof(backup) = 'object'
    and backup @> '{"format":"dhikr","version":1}'
    and backup ? 'state' and jsonb_typeof(backup -> 'state') = 'object'
    and octet_length(backup::text) <= 10485760
  ),
  revision uuid not null default gen_random_uuid(),
  updated_at timestamptz not null default now()
);
alter table public.dhikr_progress enable row level security;
revoke all on public.dhikr_progress from public, anon, authenticated;
grant select, insert(user_id,backup), update(backup), delete on public.dhikr_progress to authenticated;
create policy "Own progress only" on public.dhikr_progress
  for all to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create function public.dhikr_progress_revision() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  new.revision := gen_random_uuid();
  new.updated_at := now();
  return new;
end;
$$;
revoke execute on function public.dhikr_progress_revision() from public, anon, authenticated;
create trigger revise_dhikr_progress before update on public.dhikr_progress
for each row execute function public.dhikr_progress_revision();
