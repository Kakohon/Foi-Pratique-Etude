-- Run only on an isolated local Supabase test database after migrations.
-- Transaction rolled back. UUIDs and addresses are deliberately fictional.
begin;
insert into auth.users (id, email) values
  ('00000000-0000-4000-8000-000000000001', 'fiction-one@example.invalid'),
  ('00000000-0000-4000-8000-000000000002', 'fiction-two@example.invalid'),
  ('00000000-0000-4000-8000-000000000003', 'fiction-leader@example.invalid');
insert into public.community_profiles (user_id, display_name, city, languages, contact_channel, consent_version) values
  ('00000000-0000-4000-8000-000000000001', 'FICTIF-UN', 'VILLE-FICTIVE', array['fr'], 'email', 'test'),
  ('00000000-0000-4000-8000-000000000002', 'FICTIF-DEUX', 'VILLE-FICTIVE', array['fr'], 'email', 'test');
insert into private.community_roles (user_id, role) values ('00000000-0000-4000-8000-000000000003', 'leader');
set local role anon;
do $$ begin
  begin perform * from public.community_profiles; raise exception 'FAIL: anon read';
  exception when insufficient_privilege then null; end;
  begin perform public.community_validate_member('00000000-0000-4000-8000-000000000001'); raise exception 'FAIL: anon validation';
  exception when insufficient_privilege then null; end;
end $$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000001', true);
do $$ begin
  if (select count(*) from public.community_profiles) <> 1 then raise exception 'FAIL: profile isolation'; end if;
  if exists (select 1 from public.community_profiles where display_name = 'FICTIF-DEUX') then raise exception 'FAIL: other profile visible'; end if;
  begin perform public.community_validate_member('00000000-0000-4000-8000-000000000002'); raise exception 'FAIL: pending can validate';
  exception when insufficient_privilege then null; end;
  begin update public.community_profiles set consent_version = 'tampered'; raise exception 'FAIL: consent editable';
  exception when insufficient_privilege then null; end;
  begin perform * from private.community_roles; raise exception 'FAIL: roles readable';
  exception when insufficient_privilege then null; end;
end $$;
select set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000003', true);
select public.community_validate_member('00000000-0000-4000-8000-000000000001');
reset role;
do $$ begin
  if not exists (select 1 from private.community_roles where user_id = '00000000-0000-4000-8000-000000000001' and role = 'member') then raise exception 'FAIL: validation missing'; end if;
  if (select count(*) from private.community_audit where action = 'validate_member') <> 1 then raise exception 'FAIL: audit missing'; end if;
end $$;
rollback;
