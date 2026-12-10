-- ============================================================================
-- EMPIRE FORGE - COMPLETE MULTIPLAYER SCHEMA (safe to re-run)
-- Paste the whole file into Supabase > SQL Editor > Run.
-- OPTIONAL clean wipe (uncomment ONLY if you want to reset every player):
--   truncate public.game_saves, public.world_cities, public.world_alliances,
--            public.world_events restart identity cascade;
-- ============================================================================

-- ---------------------------------------------------------------------------
-- 1. TABLES
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  player_id   text not null check (player_id ~ '^[A-Za-z0-9_]{3,20}$'),
  created_at  timestamptz not null default now()
);
create unique index if not exists profiles_player_id_lower_idx on public.profiles (lower(player_id));

create table if not exists public.game_saves (
  user_id     uuid primary key references auth.users(id) on delete cascade,
  state       jsonb not null,
  turn        integer not null default 1,
  updated_at  timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, player_id)
  values (new.id, coalesce(nullif(new.raw_user_meta_data->>'player_id',''), 'Player_'||substr(new.id::text,1,6)))
  on conflict (id) do update set player_id = excluded.player_id;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create table if not exists public.world_alliances (
  id              text primary key,
  owner_user_id   uuid references auth.users(id) on delete set null,
  name            text not null,
  ticker          text not null,
  color           text not null default '#eab308',
  desc_html       text not null default '',
  recruit_open    boolean not null default true,
  recruit_msg     text not null default '',
  roles           jsonb not null default '[]'::jsonb,
  member_roles    jsonb not null default '{}'::jsonb,
  pending_invites jsonb not null default '[]'::jsonb,
  diplomacy       jsonb not null default '{}'::jsonb,
  is_ai           boolean not null default false,
  updated_at      timestamptz not null default now()
);

create table if not exists public.world_cities (
  id                text primary key,
  user_id           uuid not null references auth.users(id) on delete cascade,
  owner_name        text not null,
  alliance_id       text,
  name              text not null,
  x                 integer not null,
  y                 integer not null,
  is_capital        boolean not null default false,
  is_coastal        boolean not null default false,
  defense           integer not null default 500,
  max_def           integer not null default 500,
  founded_at        bigint not null default 1,
  towns             jsonb not null default '[]'::jsonb,
  troops_summary    jsonb not null default '{}'::jsonb,
  resources_summary jsonb not null default '{}'::jsonb,
  destroyed         boolean not null default false,
  updated_at        timestamptz not null default now()
);
alter table public.world_cities alter column alliance_id drop not null;

create table if not exists public.world_events (
  id              bigserial primary key,
  target_user_id  uuid references auth.users(id) on delete cascade,
  actor_user_id   uuid references auth.users(id) on delete set null,
  actor_name      text not null,
  kind            text not null,
  payload         jsonb not null default '{}'::jsonb,
  processed       boolean not null default false,
  created_at      timestamptz not null default now()
);
create index if not exists world_events_target_idx on public.world_events (target_user_id, processed);

-- pending treaty proposals (server remembers them so nobody can fake an "accept")
create table if not exists public.world_proposals (
  id              text primary key,
  from_alliance   text not null,
  target_alliance text not null,
  rel             text not null,
  created_at      timestamptz not null default now()
);

-- global game clock: every player shares the same turn number
create table if not exists public.world_config (
  id           int primary key default 1 check (id = 1),
  epoch        timestamptz not null default now(),
  turn_seconds int not null default 600      -- 1 turn = 10 minutes. Change if you like.
);
insert into public.world_config (id) values (1) on conflict do nothing;

create or replace function public.server_now() returns timestamptz
language sql stable as $$ select now() $$;

-- no two live cities on the same square (stops simultaneous-spawn collisions)
do $$ begin
  if exists (select 1 from public.world_cities where not destroyed group by x, y having count(*) > 1) then
    raise notice 'Duplicate city squares exist. Fix them, then re-run this file to create the unique index.';
  else
    create unique index if not exists world_cities_xy_uniq on public.world_cities (x, y) where destroyed = false;
  end if;
end $$;

-- remove the old fake AI alliances / references
delete from public.world_alliances where is_ai;
update public.world_alliances set diplomacy = diplomacy - 'red' - 'dun';

-- ---------------------------------------------------------------------------
-- 2. ROW LEVEL SECURITY
-- ---------------------------------------------------------------------------
alter table public.profiles        enable row level security;
alter table public.game_saves      enable row level security;
alter table public.world_alliances enable row level security;
alter table public.world_cities    enable row level security;
alter table public.world_events    enable row level security;
alter table public.world_proposals enable row level security;
alter table public.world_config    enable row level security;

drop policy if exists "profiles read own"   on public.profiles;
drop policy if exists "profiles read all"   on public.profiles;
drop policy if exists "profiles insert own" on public.profiles;
drop policy if exists "profiles update own" on public.profiles;
create policy "profiles read all"   on public.profiles for select using (true);
create policy "profiles insert own" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles update own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "saves read own"   on public.game_saves;
drop policy if exists "saves insert own" on public.game_saves;
drop policy if exists "saves update own" on public.game_saves;
create policy "saves read own"   on public.game_saves for select using (auth.uid() = user_id);
create policy "saves insert own" on public.game_saves for insert with check (auth.uid() = user_id);
create policy "saves update own" on public.game_saves for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- alliances: everyone can read, ALL writes go through mp_alliance_action()
drop policy if exists "alliances read all"   on public.world_alliances;
drop policy if exists "alliances insert own" on public.world_alliances;
drop policy if exists "alliances update own" on public.world_alliances;
drop policy if exists "alliances delete own" on public.world_alliances;
create policy "alliances read all" on public.world_alliances for select using (true);

drop policy if exists "cities read all"   on public.world_cities;
drop policy if exists "cities insert own" on public.world_cities;
drop policy if exists "cities update own" on public.world_cities;
drop policy if exists "cities delete own" on public.world_cities;
create policy "cities read all"   on public.world_cities for select using (true);
create policy "cities insert own" on public.world_cities for insert with check (auth.uid() = user_id);
create policy "cities update own" on public.world_cities for update using (auth.uid() = user_id);
create policy "cities delete own" on public.world_cities for delete using (auth.uid() = user_id);

drop policy if exists "events read own"   on public.world_events;
drop policy if exists "events update own" on public.world_events;
create policy "events read own"   on public.world_events for select using (auth.uid() = target_user_id);
create policy "events update own" on public.world_events for update using (auth.uid() = target_user_id);

drop policy if exists "config read" on public.world_config;
create policy "config read" on public.world_config for select using (true);
-- world_proposals: RLS on, no policies = only the RPC can touch it

-- ---------------------------------------------------------------------------
-- 3. HELPER FUNCTIONS
-- ---------------------------------------------------------------------------
create or replace function public.mp_has_perm(p_roles jsonb, p_member_roles jsonb, p_actor text, p_perm text)
returns boolean language sql immutable as $$
  select coalesce((
    select (r->'perms'->>p_perm)::boolean
    from jsonb_array_elements(coalesce(p_roles,'[]'::jsonb)) r
    where r->>'id' = (coalesce(p_member_roles,'{}'::jsonb)->>p_actor)
    limit 1), false)
$$;

-- set a relation on BOTH alliances
create or replace function public.mp_set_rel(p_a text, p_b text, p_rel text) returns void
language sql security definer set search_path = public as $$
  update public.world_alliances
     set diplomacy = jsonb_set(coalesce(diplomacy,'{}'::jsonb), array[p_b], to_jsonb(p_rel)), updated_at = now()
   where id = p_a;
  update public.world_alliances
     set diplomacy = jsonb_set(coalesce(diplomacy,'{}'::jsonb), array[p_a], to_jsonb(p_rel)), updated_at = now()
   where id = p_b;
$$;

-- MMAP / MMDAP / Confederation: allies of the victim declare war on the aggressor (chains)
create or replace function public.mp_cascade_war(p_aggr text, p_victim text) returns void
language plpgsql security definer set search_path = public as $$
declare
  seen  text[] := array[p_victim];
  queue text[] := array[p_victim];
  cur   text;
  a     record;
  v_tick text;
begin
  select ticker into v_tick from public.world_alliances where id = p_aggr;
  while coalesce(array_length(queue,1),0) > 0 loop
    cur := queue[1];
    queue := queue[2:array_length(queue,1)];
    for a in
      select w.id, w.owner_user_id, w.diplomacy
        from public.world_alliances w
       where w.id <> p_aggr
    loop
      if a.id = any(seen) then continue; end if;
      if (a.diplomacy->>cur) in ('mmap','mmdap','confederation') then
        if coalesce((select x.diplomacy->>a.id from public.world_alliances x where x.id = p_aggr),'none') <> 'war' then
          perform public.mp_set_rel(a.id, p_aggr, 'war');
          if a.owner_user_id is not null then
            insert into public.world_events (target_user_id, actor_user_id, actor_name, kind, payload)
            values (a.owner_user_id, null, '['||coalesce(v_tick,'?')||']', 'diplomacy_update',
                    jsonb_build_object('from', p_aggr, 'rel', 'war'));
          end if;
          seen  := seen  || a.id;
          queue := queue || a.id;
        end if;
      end if;
    end loop;
  end loop;
end $$;

-- when a military pact is signed, p_y inherits p_x's wars
create or replace function public.mp_inherit_one(p_x text, p_y text) returns void
language plpgsql security definer set search_path = public as $$
declare o text;
begin
  for o in
    select e.key
      from public.world_alliances w, jsonb_each_text(coalesce(w.diplomacy,'{}'::jsonb)) e
     where w.id = p_x and e.value = 'war' and e.key <> p_y
  loop
    if coalesce((select diplomacy->>o from public.world_alliances where id = p_y),'none') <> 'war' then
      perform public.mp_set_rel(p_y, o, 'war');
    end if;
  end loop;
end $$;

-- helpers must NOT be callable from the browser
revoke execute on function public.mp_set_rel(text,text,text)  from public, anon, authenticated;
revoke execute on function public.mp_cascade_war(text,text)   from public, anon, authenticated;
revoke execute on function public.mp_inherit_one(text,text)   from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- 4. COMBAT RPC
-- ---------------------------------------------------------------------------
drop function if exists public.mp_combat_action(text, integer, jsonb, jsonb, boolean, uuid, text, text, text, jsonb);
create or replace function public.mp_combat_action(
  p_target_city_id text,
  p_new_defense integer,
  p_new_troops jsonb,
  p_new_resources jsonb,
  p_destroyed boolean,
  p_new_owner_id uuid,
  p_new_owner_name text,
  p_new_alliance_id text,
  p_event_kind text,
  p_event_payload jsonb
) returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_actor text;
  v_old_user uuid;
  v_old_def integer;
  v_def integer;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'error', 'Not authenticated');
  end if;
  select coalesce((select player_id from public.profiles where id = v_uid), 'Player') into v_actor;

  select user_id, defense into v_old_user, v_old_def
    from public.world_cities where id = p_target_city_id and not destroyed;
  if not found then
    return jsonb_build_object('ok', false, 'error', 'Target city not found');
  end if;
  if v_old_user = v_uid then
    return jsonb_build_object('ok', false, 'error', 'Cannot attack your own city');
  end if;
  if p_new_owner_id is not null and p_new_owner_id <> v_uid then
    return jsonb_build_object('ok', false, 'error', 'Invalid new owner');
  end if;
  if p_event_kind not in ('attack','airstrike','thief','capture','ruin') then
    return jsonb_build_object('ok', false, 'error', 'Invalid action');
  end if;

  if not p_destroyed and p_new_owner_id is not null then
    update public.world_cities
       set user_id = p_new_owner_id,
           owner_name = coalesce(p_new_owner_name, v_actor),
           alliance_id = p_new_alliance_id,
           defense = greatest(0, p_new_defense),
           troops_summary = coalesce(p_new_troops, troops_summary),
           resources_summary = coalesce(p_new_resources, resources_summary),
           updated_at = now()
     where id = p_target_city_id;
  else
    v_def := greatest(0, least(p_new_defense, v_old_def));   -- an attack can never raise defense
    update public.world_cities
       set defense = v_def,
           troops_summary = coalesce(p_new_troops, troops_summary),
           resources_summary = coalesce(p_new_resources, resources_summary),
           destroyed = p_destroyed,
           updated_at = now()
     where id = p_target_city_id;
  end if;

  insert into public.world_events (target_user_id, actor_user_id, actor_name, kind, payload)
  values (
    v_old_user, v_uid, v_actor, p_event_kind,
    coalesce(p_event_payload, '{}'::jsonb) || jsonb_build_object('cityId', p_target_city_id)
  );

  return jsonb_build_object('ok', true);
end $$;

-- ---------------------------------------------------------------------------
-- 5. ALLIANCE / DIPLOMACY RPC
-- ---------------------------------------------------------------------------
drop function if exists public.mp_alliance_action(text, text, jsonb);
create or replace function public.mp_alliance_action(
  p_alliance_id text,
  p_action text,
  p_payload jsonb
) returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_actor text;
  v_al record;
  v_prop record;
  v_old_id text;
  v_roles jsonb;
  v_mr jsonb;
  v_inv jsonb;
  v_role_id text;
  v_target_id text;
  v_target_uid uuid;
  v_next_owner uuid;
  v_first_member text;
  v_is_owner boolean;
  v_can_manage boolean;
  v_can_kick boolean;
  v_can_invite boolean;
  v_can_diplo boolean;
  v_rel text;
  v_pid text;
  v_ticker text;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'error', 'Not authenticated');
  end if;
  select player_id into v_actor from public.profiles where id = v_uid;
  if v_actor is null then
    select raw_user_meta_data->>'player_id' into v_actor from auth.users where id = v_uid;
  end if;
  v_actor := coalesce(v_actor, 'Player');

  -- ===== CREATE =====
  if p_action = 'create_alliance' then
    v_ticker := upper(substr(coalesce(nullif(p_payload->>'ticker',''), 'ALLY'), 1, 4));
    if exists (select 1 from public.world_alliances where upper(ticker) = v_ticker and id <> p_alliance_id) then
      return jsonb_build_object('ok', false, 'error', 'That ticker is already in use');
    end if;

    v_old_id := p_payload->>'old_alliance_id';
    if v_old_id is not null and v_old_id <> '' then
      update public.world_alliances
         set member_roles = member_roles - v_actor, updated_at = now()
       where id = v_old_id;
      delete from public.world_alliances where id = v_old_id and member_roles = '{}'::jsonb;
    end if;

    v_roles := jsonb_build_array(
      jsonb_build_object('id','r1','name','Founder','perms',jsonb_build_object('invite',true,'diplo',true,'kick',true,'manage',true)),
      jsonb_build_object('id','r2','name','Officer','perms',jsonb_build_object('invite',true,'diplo',true,'kick',false,'manage',false)),
      jsonb_build_object('id','r3','name','Member','perms',jsonb_build_object('invite',false,'diplo',false,'kick',false,'manage',false))
    );

    insert into public.world_alliances (id, owner_user_id, name, ticker, color, desc_html, recruit_open, recruit_msg, roles, member_roles, pending_invites, diplomacy, is_ai)
    values (
      p_alliance_id, v_uid,
      coalesce(nullif(p_payload->>'name',''), v_actor || ' Alliance'),
      v_ticker,
      coalesce(nullif(p_payload->>'color',''), '#eab308'),
      'Founded by <b>' || v_actor || '</b>.',
      true, 'Active empires welcome!',
      v_roles, jsonb_build_object(v_actor, 'r1'), '[]'::jsonb, '{}'::jsonb, false
    )
    on conflict (id) do update
      set name = excluded.name, ticker = excluded.ticker, color = excluded.color,
          member_roles = excluded.member_roles, updated_at = now()
      where public.world_alliances.owner_user_id = v_uid;

    update public.world_cities set alliance_id = p_alliance_id, updated_at = now() where user_id = v_uid;
    return jsonb_build_object('ok', true, 'allianceId', p_alliance_id);
  end if;

  -- ===== LEAVE =====
  if p_action = 'leave_alliance' then
    update public.world_cities set alliance_id = null, updated_at = now()
     where user_id = v_uid and alliance_id = p_alliance_id;
    select * into v_al from public.world_alliances where id = p_alliance_id;
    if v_al.id is not null then
      v_mr := coalesce(v_al.member_roles, '{}'::jsonb) - v_actor;
      if v_mr = '{}'::jsonb then
        delete from public.world_alliances where id = p_alliance_id;
      else
        v_next_owner := v_al.owner_user_id;
        if v_al.owner_user_id = v_uid then
          select k into v_first_member from jsonb_object_keys(v_mr) k limit 1;
          select id into v_next_owner from public.profiles where lower(player_id) = lower(v_first_member) limit 1;
          v_mr := jsonb_set(v_mr, array[v_first_member], '"r1"'::jsonb);
        end if;
        update public.world_alliances
           set member_roles = v_mr,
               owner_user_id = coalesce(v_next_owner, v_al.owner_user_id),
               updated_at = now()
         where id = p_alliance_id;
      end if;
    end if;
    return jsonb_build_object('ok', true);
  end if;

  -- ===== everything below needs an existing alliance =====
  select * into v_al from public.world_alliances where id = p_alliance_id;
  if not found then
    return jsonb_build_object('ok', false, 'error', 'Alliance not found');
  end if;
  v_is_owner   := coalesce(v_al.owner_user_id = v_uid, false);
  v_can_manage := v_is_owner or public.mp_has_perm(v_al.roles, v_al.member_roles, v_actor, 'manage');
  v_can_kick   := v_can_manage or public.mp_has_perm(v_al.roles, v_al.member_roles, v_actor, 'kick');
  v_can_invite := v_can_manage or public.mp_has_perm(v_al.roles, v_al.member_roles, v_actor, 'invite');
  v_can_diplo  := v_is_owner or public.mp_has_perm(v_al.roles, v_al.member_roles, v_actor, 'diplo');

  -- ===== JOIN OPEN =====
  if p_action = 'join_open' then
    if not v_al.recruit_open then
      return jsonb_build_object('ok', false, 'error', 'This alliance is invite-only');
    end if;
    v_old_id := p_payload->>'old_alliance_id';
    if v_old_id is not null and v_old_id <> '' and v_old_id <> p_alliance_id then
      update public.world_alliances set member_roles = member_roles - v_actor, updated_at = now() where id = v_old_id;
      delete from public.world_alliances where id = v_old_id and member_roles = '{}'::jsonb;
    end if;
    -- lowest-ranked role (role order = hierarchy, last one is the lowest)
    v_role_id := coalesce((select r.value->>'id'
                             from jsonb_array_elements(v_al.roles) with ordinality r(value, ord)
                            where r.value->>'id' <> 'r1'
                            order by r.ord desc limit 1), 'r3');
    update public.world_alliances
       set member_roles = coalesce(member_roles, '{}'::jsonb) || jsonb_build_object(v_actor, v_role_id),
           updated_at = now()
     where id = p_alliance_id;
    update public.world_cities set alliance_id = p_alliance_id, updated_at = now() where user_id = v_uid;
    return jsonb_build_object('ok', true, 'roleId', v_role_id);

  -- ===== ACCEPT INVITE =====
  elsif p_action = 'accept_invite' then
    select coalesce(i->>'roleId','r3') into v_role_id
      from jsonb_array_elements(coalesce(v_al.pending_invites,'[]'::jsonb)) i
     where lower(i->>'name') = lower(v_actor) limit 1;
    if v_role_id is null then
      return jsonb_build_object('ok', false, 'error', 'No invitation found for you');
    end if;
    v_old_id := p_payload->>'old_alliance_id';
    if v_old_id is not null and v_old_id <> '' and v_old_id <> p_alliance_id then
      update public.world_alliances set member_roles = member_roles - v_actor, updated_at = now() where id = v_old_id;
      delete from public.world_alliances where id = v_old_id and member_roles = '{}'::jsonb;
    end if;
    select coalesce(jsonb_agg(i), '[]'::jsonb) into v_inv
      from jsonb_array_elements(coalesce(v_al.pending_invites,'[]'::jsonb)) i
     where lower(i->>'name') <> lower(v_actor);
    update public.world_alliances
       set member_roles = coalesce(member_roles, '{}'::jsonb) || jsonb_build_object(v_actor, v_role_id),
           pending_invites = v_inv,
           updated_at = now()
     where id = p_alliance_id;
    update public.world_cities set alliance_id = p_alliance_id, updated_at = now() where user_id = v_uid;
    return jsonb_build_object('ok', true, 'roleId', v_role_id);

  -- ===== UPDATE (profile / roles / kick / invite) =====
  elsif p_action = 'update_alliance' then
    if not v_is_owner and not (coalesce(v_al.member_roles,'{}'::jsonb) ? v_actor) then
      return jsonb_build_object('ok', false, 'error', 'Not a member of this alliance');
    end if;

    if v_can_manage then
      update public.world_alliances
         set name = coalesce(p_payload->>'name', name),
             ticker = upper(substr(coalesce(p_payload->>'ticker', ticker),1,4)),
             color = coalesce(p_payload->>'color', color),
             desc_html = coalesce(p_payload->>'desc_html', desc_html),
             recruit_open = coalesce((p_payload->>'recruit_open')::boolean, recruit_open),
             recruit_msg = coalesce(p_payload->>'recruit_msg', recruit_msg),
             roles = coalesce(p_payload->'roles', roles),
             member_roles = coalesce(p_payload->'member_roles', member_roles),
             pending_invites = coalesce(p_payload->'pending_invites', pending_invites),
             updated_at = now()
       where id = p_alliance_id;
    end if;

    if p_payload ? 'kicked_player' then
      if not v_can_kick then
        return jsonb_build_object('ok', false, 'error', 'No kick permission');
      end if;
      if v_al.member_roles->>(p_payload->>'kicked_player') = 'r1' then
        return jsonb_build_object('ok', false, 'error', 'Cannot kick the Founder');
      end if;
      update public.world_alliances
         set member_roles = member_roles - (p_payload->>'kicked_player'), updated_at = now()
       where id = p_alliance_id;
      select id into v_target_uid from public.profiles where lower(player_id) = lower(p_payload->>'kicked_player');
      if v_target_uid is not null then
        update public.world_cities set alliance_id = null, updated_at = now()
         where user_id = v_target_uid and alliance_id = p_alliance_id;
        insert into public.world_events (target_user_id, actor_user_id, actor_name, kind, payload)
        values (v_target_uid, v_uid, v_actor, 'alliance_kick',
                jsonb_build_object('allianceId', p_alliance_id, 'allianceName', v_al.name));
      end if;
    end if;

    if p_payload ? 'invited_player' then
      if not v_can_invite then
        return jsonb_build_object('ok', false, 'error', 'No invite permission');
      end if;
      if not v_can_manage then
        if coalesce(p_payload->>'role_id','r3') = 'r1' then
          return jsonb_build_object('ok', false, 'error', 'You cannot invite someone as Founder');
        end if;
        update public.world_alliances
           set pending_invites = coalesce(pending_invites,'[]'::jsonb)
                 || jsonb_build_object('name', p_payload->>'invited_player', 'roleId', coalesce(p_payload->>'role_id','r3')),
               updated_at = now()
         where id = p_alliance_id;
      end if;
      select id into v_target_uid from public.profiles where lower(player_id) = lower(p_payload->>'invited_player');
      if v_target_uid is not null then
        insert into public.world_events (target_user_id, actor_user_id, actor_name, kind, payload)
        values (v_target_uid, v_uid, v_actor, 'alliance_invite',
                jsonb_build_object('allianceId', p_alliance_id, 'allianceName', v_al.name, 'ticker', v_al.ticker,
                                   'roleId', coalesce(p_payload->>'role_id','r3')));
      end if;
    end if;
    return jsonb_build_object('ok', true);

  -- ===== WAR / DROP RELATIONS (direct) =====
  elsif p_action = 'set_diplomacy' then
    if not v_can_diplo then
      return jsonb_build_object('ok', false, 'error', 'No diplomacy permission');
    end if;
    v_target_id := p_payload->>'target_id';
    v_rel := p_payload->>'rel';
    if v_rel not in ('war','none') then
      return jsonb_build_object('ok', false, 'error', 'Pacts must be proposed and accepted');
    end if;
    if v_target_id is null or v_target_id = p_alliance_id
       or not exists (select 1 from public.world_alliances where id = v_target_id) then
      return jsonb_build_object('ok', false, 'error', 'Unknown target alliance');
    end if;
    perform public.mp_set_rel(p_alliance_id, v_target_id, v_rel);
    delete from public.world_proposals
     where (from_alliance = p_alliance_id and target_alliance = v_target_id)
        or (from_alliance = v_target_id and target_alliance = p_alliance_id);
    if v_rel = 'war' then
      perform public.mp_cascade_war(p_alliance_id, v_target_id);
    end if;
    select owner_user_id into v_target_uid from public.world_alliances where id = v_target_id;
    if v_target_uid is not null and v_target_uid <> v_uid then
      insert into public.world_events (target_user_id, actor_user_id, actor_name, kind, payload)
      values (v_target_uid, v_uid, v_actor, 'diplomacy_update',
              jsonb_build_object('from', p_alliance_id, 'rel', v_rel));
    end if;
    return jsonb_build_object('ok', true);

  -- ===== SEND PROPOSAL =====
  elsif p_action = 'send_proposal' then
    if not v_can_diplo then
      return jsonb_build_object('ok', false, 'error', 'No diplomacy permission');
    end if;
    v_target_id := p_payload->>'target_id';
    v_rel := p_payload->>'rel';
    if v_rel not in ('nap','mdap','mmap','mmdap','confederation') then
      return jsonb_build_object('ok', false, 'error', 'Invalid treaty type');
    end if;
    if v_target_id is null or v_target_id = p_alliance_id
       or not exists (select 1 from public.world_alliances where id = v_target_id) then
      return jsonb_build_object('ok', false, 'error', 'Unknown target alliance');
    end if;
    v_pid := coalesce(nullif(p_payload->>'id',''), md5(random()::text || clock_timestamp()::text));
    insert into public.world_proposals (id, from_alliance, target_alliance, rel)
    values (v_pid, p_alliance_id, v_target_id, v_rel)
    on conflict (id) do nothing;
    select owner_user_id into v_target_uid from public.world_alliances where id = v_target_id;
    if v_target_uid is not null then
      insert into public.world_events (target_user_id, actor_user_id, actor_name, kind, payload)
      values (v_target_uid, v_uid, v_actor, 'send_proposal',
              jsonb_build_object('id', v_pid, 'from', p_alliance_id, 'target_id', v_target_id, 'rel', v_rel));
    end if;
    return jsonb_build_object('ok', true);

  -- ===== CANCEL PROPOSAL =====
  elsif p_action = 'cancel_proposal' then
    if not v_can_diplo then
      return jsonb_build_object('ok', false, 'error', 'No diplomacy permission');
    end if;
    delete from public.world_proposals where id = p_payload->>'id' and from_alliance = p_alliance_id;
    return jsonb_build_object('ok', true);

  -- ===== RESPOND TO PROPOSAL =====
  elsif p_action = 'respond_proposal' then
    if not v_can_diplo then
      return jsonb_build_object('ok', false, 'error', 'No diplomacy permission');
    end if;
    v_target_id := p_payload->>'from';
    select * into v_prop from public.world_proposals
     where id = p_payload->>'id' and target_alliance = p_alliance_id and from_alliance = v_target_id;
    if v_prop.id is null then
      return jsonb_build_object('ok', false, 'error', 'Proposal not found or already handled');
    end if;
    delete from public.world_proposals where id = v_prop.id;

    if coalesce((p_payload->>'accepted')::boolean, false) then
      perform public.mp_set_rel(p_alliance_id, v_target_id, v_prop.rel);
      if v_prop.rel in ('mmap','mmdap','confederation') then
        perform public.mp_inherit_one(p_alliance_id, v_target_id);
        perform public.mp_inherit_one(v_target_id, p_alliance_id);
      end if;
    end if;

    select owner_user_id into v_target_uid from public.world_alliances where id = v_target_id;
    if v_target_uid is not null then
      insert into public.world_events (target_user_id, actor_user_id, actor_name, kind, payload)
      values (v_target_uid, v_uid, v_actor, 'respond_proposal',
              jsonb_build_object('id', v_prop.id, 'from', v_target_id, 'target_id', p_alliance_id,
                                 'rel', v_prop.rel,
                                 'accepted', coalesce((p_payload->>'accepted')::boolean, false)));
    end if;
    return jsonb_build_object('ok', true);
  end if;

  return jsonb_build_object('ok', false, 'error', 'Unknown action');
end $$;

-- ---------------------------------------------------------------------------
-- 6. GRANTS + REALTIME
-- ---------------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select on public.profiles, public.world_alliances, public.world_cities, public.world_config to anon, authenticated;
grant insert, update on public.profiles to authenticated;
grant select, insert, update on public.game_saves to authenticated;
grant insert, update, delete on public.world_cities to authenticated;
grant select, update on public.world_events to authenticated;
grant usage, select on all sequences in schema public to authenticated;

grant execute on function public.mp_combat_action(text, integer, jsonb, jsonb, boolean, uuid, text, text, text, jsonb) to authenticated;
grant execute on function public.mp_alliance_action(text, text, jsonb) to authenticated;
grant execute on function public.server_now() to anon, authenticated;

do $$ begin
  alter publication supabase_realtime add table public.world_cities;
exception when duplicate_object then null;
end $$;
do $$ begin
  alter publication supabase_realtime add table public.world_alliances;
exception when duplicate_object then null;
end $$;
do $$ begin
  alter publication supabase_realtime add table public.world_events;
exception when duplicate_object then null;
end $$;
