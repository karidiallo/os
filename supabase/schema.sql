-- Mr. X Private OS v3.0
-- Run in Supabase SQL Editor. Uses one private JSONB workspace per authenticated user.
create table if not exists public.workspace (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.workspace enable row level security;
drop policy if exists "Users can read own workspace" on public.workspace;
drop policy if exists "Users can insert own workspace" on public.workspace;
drop policy if exists "Users can update own workspace" on public.workspace;
create policy "Users can read own workspace" on public.workspace for select to authenticated using (auth.uid() = user_id);
create policy "Users can insert own workspace" on public.workspace for insert to authenticated with check (auth.uid() = user_id);
create policy "Users can update own workspace" on public.workspace for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update on public.workspace to authenticated;

-- Optimistic concurrency: stale clients cannot overwrite newer revisions.
alter table public.workspace add column if not exists revision bigint not null default 0;
create or replace function public.save_workspace(p_payload jsonb,p_expected bigint)
returns bigint language plpgsql security invoker set search_path = public as $$
declare v bigint;
begin
 if auth.uid() is null then raise exception 'Authentication required'; end if;
 if jsonb_typeof(p_payload) <> 'object' then raise exception 'Invalid payload'; end if;
 if p_expected is null then
 insert into public.workspace(user_id,payload,revision) values(auth.uid(),p_payload,1) on conflict do nothing returning revision into v;
 else
 update public.workspace set payload=p_payload,revision=revision+1,updated_at=now() where user_id=auth.uid() and revision=p_expected returning revision into v;
 end if;
 return v;
end; $$;
revoke all on function public.save_workspace(jsonb,bigint) from public,anon;
grant execute on function public.save_workspace(jsonb,bigint) to authenticated;
