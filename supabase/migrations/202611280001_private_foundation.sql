-- Foundation only. Do not deploy until legal, operational and security review.
-- No public signup trigger: an authenticated user can create only their own pending profile.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table public.community_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(trim(display_name)) between 1 and 80),
  city text not null check (char_length(trim(city)) between 1 and 80),
  languages text[] not null check (cardinality(languages) between 1 and 5),
  contact_channel text not null check (contact_channel in ('email', 'whatsapp', 'telephone', 'other')),
  consent_version text not null check (char_length(consent_version) between 1 and 40),
  consented_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
create table private.community_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('member', 'leader', 'admin')),
  validated_at timestamptz not null default now()
);
create table private.community_audit (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id) on delete set null,
  subject_id uuid references auth.users(id) on delete cascade,
  action text not null check (action in ('validate_member')),
  created_at timestamptz not null default now()
);
alter table public.community_profiles enable row level security;
alter table private.community_roles enable row level security;
alter table private.community_audit enable row level security;
revoke all on public.community_profiles from public, anon, authenticated;
revoke all on all tables in schema private from public, anon, authenticated;
grant select on public.community_profiles to authenticated;
grant insert (user_id, display_name, city, languages, contact_channel, consent_version) on public.community_profiles to authenticated;
grant update (display_name, city, languages, contact_channel) on public.community_profiles to authenticated;
create policy profile_read_own on public.community_profiles for select to authenticated using (user_id = auth.uid());
create policy profile_create_own on public.community_profiles for insert to authenticated with check (user_id = auth.uid());
create policy profile_update_own on public.community_profiles for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- The only validation operation grants member, never leader/admin. Bootstrap and
-- role changes require a separate reviewed administrative procedure.
create function public.community_validate_member(target uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null or not exists (
    select 1 from private.community_roles r where r.user_id = auth.uid() and r.role in ('leader', 'admin')
  ) then raise exception 'not authorized' using errcode = '42501'; end if;
  if not exists (select 1 from public.community_profiles p where p.user_id = target) then
    raise exception 'profile not found';
  end if;
  insert into private.community_roles (user_id, role) values (target, 'member') on conflict (user_id) do nothing;
  if found then
    insert into private.community_audit (actor_id, subject_id, action) values (auth.uid(), target, 'validate_member');
  end if;
end;
$$;
revoke all on function public.community_validate_member(uuid) from public, anon;
grant execute on function public.community_validate_member(uuid) to authenticated;

-- Deliberately no public role listing, profile directory, activity tables,
-- signup endpoint, automatic approval, or account deletion endpoint in this foundation.
