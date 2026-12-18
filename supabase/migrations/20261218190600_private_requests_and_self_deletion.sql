create schema if not exists dhikr_private;
revoke all on schema dhikr_private from public, anon;
grant usage on schema dhikr_private to authenticated;

create table dhikr_private.requests (
 id uuid primary key default gen_random_uuid(),
 sender uuid not null references auth.users(id) on delete cascade,
 created_at timestamptz not null default now(),
 entry_id text not null check (length(entry_id) between 1 and 150),
 citation text not null check (length(citation)<=500),
 kind text not null check (kind in ('Arabic','Transliteration','Translation','Source','Count or occasion','Other','Privacy','Support')),
 suggestion text not null check(length(trim(suggestion)) between 8 and 3000),
 evidence text check(length(evidence)<=800 and evidence ~ '^https://[^[:space:]]+$'),
 email text check(length(email)<=254 and email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$')
);
create index request_limits on dhikr_private.requests(sender,created_at);
create table dhikr_private.deletion_intents (
 owner_id uuid primary key references auth.users(id) on delete cascade,
 previous_session uuid not null, started_at timestamptz not null default now()
);
alter table dhikr_private.requests enable row level security;
alter table dhikr_private.deletion_intents enable row level security;
revoke all on all tables in schema dhikr_private from public, anon, authenticated;

-- No client table permissions. Each narrow entry point checks the live session.
create function dhikr_private.submit(entry text, citation text, kind text, suggestion text, evidence text, email text)
returns void language plpgsql security definer set search_path = '' as $$
declare who uuid := auth.uid();
begin
 if not exists(select 1 from auth.sessions s join auth.users u on u.id=s.user_id
 where s.user_id=who and s.id=(auth.jwt()->>'session_id')::uuid and u.email_confirmed_at is not null)
 then raise exception 'Sign in with a confirmed account'; end if;
 perform pg_advisory_xact_lock(hashtextextended(who::text,0));
 if (select count(*) from dhikr_private.requests r where r.sender=who and r.created_at>now()-interval '1 day')>=5
 or exists(select 1 from dhikr_private.requests r where r.sender=who and r.created_at>now()-interval '60 seconds')
 then raise exception 'Please wait before sending another report'; end if;
 insert into dhikr_private.requests(sender,entry_id,citation,kind,suggestion,evidence,email)
 values(who,entry,citation,kind,suggestion,nullif(evidence,''),nullif(email,''));
end $$;

create function dhikr_private.delete_self(confirmation text)
returns void language plpgsql security definer set search_path = '' as $$
declare who uuid := auth.uid(); sid uuid := (auth.jwt()->>'session_id')::uuid;
begin
 if who is null or not exists(select 1 from auth.sessions where id=sid and user_id=who)
 then raise exception 'Sign in first'; end if;
 if confirmation='BEGIN' then
   insert into dhikr_private.deletion_intents(owner_id,previous_session) values(who,sid)
   on conflict(owner_id) do update set previous_session=sid,started_at=now();
   return;
 end if;
 if confirmation is distinct from 'DELETE' or not exists(
  select 1 from dhikr_private.deletion_intents i join auth.sessions s on s.user_id=i.owner_id
  where i.owner_id=who and i.previous_session<>sid and s.id=sid and s.created_at>i.started_at
    and i.started_at>now()-interval '10 minutes')
 then raise exception 'Fresh sign-in and confirmation required'; end if;
 delete from auth.users where id=who;
 if not found then raise exception 'Account unavailable'; end if;
end $$;

create function public.submit_dhikr_request(entry text,citation text,kind text,suggestion text,evidence text,email text)
returns void language sql security invoker set search_path = '' as $$
 select dhikr_private.submit($1,$2,$3,$4,$5,$6)
$$;
create function public.delete_dhikr_account(confirmation text)
returns void language sql security invoker set search_path = '' as $$
 select dhikr_private.delete_self($1)
$$;
revoke execute on all functions in schema dhikr_private from public,anon;
grant execute on all functions in schema dhikr_private to authenticated;
revoke execute on function public.submit_dhikr_request(text,text,text,text,text,text),public.delete_dhikr_account(text) from public,anon;
grant execute on function public.submit_dhikr_request(text,text,text,text,text,text),public.delete_dhikr_account(text) to authenticated;
