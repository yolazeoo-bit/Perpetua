/* Empire Forge - Serverless Multiplayer Client (Supabase Auth, Realtime & Sync).
   Pure browser JS, works directly on GitHub Pages alongside map-data.js and game.js. */
(function () {
  const SB_URL = 'https://jpnpckeytfpjxkhokqmd.supabase.co';
  const SB_KEY = 'sb_publishable_c5smsyOgGrTrpcN_eMjdOA_TU_68qF_';
  const sb = window.supabase ? window.supabase.createClient(SB_URL, SB_KEY) : null;
  const toEmail = id => id.toLowerCase() + '@empireforge.game';

  let mode = 'login';
  let user = null;
  let playerId = '';
  let loaded = false;
  let timer = null;
  let saving = false;
  let again = false;
  let realtimeChannel = null;

  // ---------- AUTH OVERLAY (styles live in ./styles.css) ----------
  const R = (a, b) => a + Math.random() * (b - a);
  const JET = '<svg width="130" height="40" viewBox="-70 -20 140 40"><path d="M70,0 L36,-4 L-6,-5 L-34,-17 L-44,-17 L-34,-4 L-52,-3 L-52,3 L-34,4 L-44,17 L-34,17 L-6,5 L36,4Z" fill="#0b0b10"/><ellipse cx="-56" cy="0" rx="12" ry="3" fill="#ffb347"/></svg>';
  let fx = '<div class="auth-img"></div><div class="auth-flash"></div>';
  for (let i = 0; i < 4; i++) {
    fx += `<div class="jet${i % 2 ? ' r' : ''}" style="--y:${Math.round(R(4, 42))}%;--t:${R(9, 17).toFixed(1)}s;--d:${(i * 3.2).toFixed(1)}s;--rot:${i % 2 ? -4 : 3}deg">${JET}</div>`;
  }
  for (let i = 0; i < 10; i++) {
    const v = `--x:${R(4, 96).toFixed(1)}%;--t:${R(4, 8).toFixed(1)}s;--d:${R(0, 6).toFixed(1)}s`;
    fx += `<i class="bomb" style="${v}"></i><i class="boom" style="${v}"></i>`;
  }
  for (let i = 0; i < 30; i++) {
    fx += `<i class="ember" style="--x:${R(0, 100).toFixed(1)}%;--s:${R(2, 5).toFixed(1)}px;--t:${R(5, 11).toFixed(1)}s;--d:${R(0, 10).toFixed(1)}s;--dx:${Math.round(R(-120, 120))}px"></i>`;
  }
  fx += '<div class="auth-scan"></div>';

  const ov = document.createElement('div');
  ov.id = 'auth-overlay';
  ov.innerHTML = `<div class="auth-bg">${fx}</div>
    <div class="auth-box">
      <h1>Empire Forge</h1>
      <div class="auth-sub">Shared Multiplayer World</div>
      <div class="auth-tabs">
        <button id="at-login" class="active">Log in</button>
        <button id="at-signup">Sign up</button>
      </div>
      <label>Player ID<input id="auth-id" autocomplete="username" maxlength="20" placeholder="3-20 letters, numbers, _"></label>
      <label>Password<input id="auth-pw" type="password" autocomplete="current-password" placeholder="min 6 characters"></label>
      <label id="auth-pw2-wrap" style="display:none">Confirm password<input id="auth-pw2" type="password" autocomplete="new-password"></label>
      <div id="auth-msg"></div>
      <button id="auth-go">Log in</button>
    </div>`;
  document.body.appendChild(ov);

  const $ = id => document.getElementById(id);
  const msg = (t, ok) => {
    const m = $('auth-msg');
    if (!m) return;
    m.textContent = t || '';
    m.className = ok ? 'ok' : '';
  };

  function setMode(m) {
    mode = m;
    msg('');
    $('at-login').classList.toggle('active', m === 'login');
    $('at-signup').classList.toggle('active', m === 'signup');
    $('auth-pw2-wrap').style.display = m === 'signup' ? 'flex' : 'none';
    $('auth-go').textContent = m === 'signup' ? 'Create account' : 'Log in';
    $('auth-pw').autocomplete = m === 'signup' ? 'new-password' : 'current-password';
  }
  $('at-login').onclick = () => setMode('login');
  $('at-signup').onclick = () => setMode('signup');
  $('auth-go').onclick = submit;
  ov.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });

  const chip = document.createElement('div');
  chip.className = 'user-chip';
  chip.style.display = 'none';
  chip.innerHTML = `<span id="chip-name"></span><span class="save-state" id="chip-world"></span><button class="btn small" id="chip-sync" title="Refresh world">Sync</button><span class="save-state" id="chip-save"></span><button class="btn small" id="chip-out">Log out</button>`;
  const td = document.querySelector('.turn-display');
  if (td && td.parentNode) td.parentNode.insertBefore(chip, td);

  $('chip-out').onclick = async () => {
    if (timer) {
      clearTimeout(timer);
      timer = null;
      try { await saveNow(); } catch (_) {}
    }
    try { await sb?.auth.signOut(); } catch (_) {}
    location.reload();
  };
  $('chip-sync').onclick = async () => {
    if (loaded) await syncAllWorld(true);
  };
  const status = t => {
    const el = $('chip-save');
    if (el) el.textContent = t;
  };

  async function submit() {
    if (!sb) return msg('Supabase SDK failed to load. Check your network connection.');
    const id = $('auth-id').value.trim();
    const pw = $('auth-pw').value;
    if (!/^[A-Za-z0-9_]{3,20}$/.test(id)) return msg('Player ID: 3-20 letters, numbers or _ only.');
    if (pw.length < 6) return msg('Password must be at least 6 characters.');
    if (mode === 'signup' && pw !== $('auth-pw2').value) return msg('Passwords do not match.');
    $('auth-go').disabled = true;
    msg('Connecting to world server...', true);
    try {
      if (mode === 'signup') {
        const { data, error } = await sb.auth.signUp({
          email: toEmail(id),
          password: pw,
          options: { data: { player_id: id } }
        });
        if (error) throw error;
        if (!data.session) {
          throw new Error('Turn off "Confirm email" in Supabase > Authentication > Providers > Email to play immediately.');
        }
        await begin(data.user, true);
      } else {
        const { data, error } = await sb.auth.signInWithPassword({
          email: toEmail(id),
          password: pw
        });
        if (error) {
          throw new Error(/invalid/i.test(error.message) ? 'Wrong Player ID or password.' : error.message);
        }
        await begin(data.user, false);
      }
    } catch (e) {
      msg(/already registered|already exists/i.test(e.message) ? 'That Player ID is taken.' : e.message);
    } finally {
      $('auth-go').disabled = false;
    }
  }

  // ---------- MULTIPLAYER HELPERS ----------
  const PALETTE = ['#22c55e', '#f97316', '#a855f7', '#ec4899', '#14b8a6', '#38bdf8', '#f59e0b', '#84cc16'];
  function colorForUser(uid) {
    let h = 0;
    for (let i = 0; i < uid.length; i++) h = (h * 31 + uid.charCodeAt(i)) >>> 0;
    return PALETTE[h % PALETTE.length];
  }

  function pickMultiplayerSpawn(existing) {
    const others = [...state.otherCities, ...(existing || [])];
    const taken = new Set(others.map(c => c.x + ',' + c.y));
    const cands = [];
    for (let y = -CY0 + 4; y <= CY0 - 4; y += 2) {
      for (let x = -CX0 + 4; x <= CX0 - 4; x += 2) {
        if (!cellOk(x, y, taken)) continue;
        let md = 999;
        for (const c of others) {
          const d = Math.max(Math.abs(c.x - x), Math.abs(c.y - y));
          if (d < md) md = d;
        }
        if (md > TERR_R * 2 + 1) cands.push({ x, y, md });
      }
    }
    if (cands.length) {
      cands.sort((a, b) => b.md - a.md);
      const pool = cands.slice(0, Math.max(1, Math.floor(cands.length * 0.45)));
      return pool[Math.floor(Math.random() * pool.length)];
    }
    for (let y = -CY0 + 2; y <= CY0 - 2; y++) {
      for (let x = -CX0 + 2; x <= CX0 - 2; x++) {
        if (cellOk(x, y, taken) && !others.some(c => Math.max(Math.abs(c.x - x), Math.abs(c.y - y)) <= TERR_R)) {
          return { x, y };
        }
      }
    }
    return findValidCell(Math.floor(Math.random() * 60 - 30), Math.floor(Math.random() * 80 - 40), taken);
  }

  function buildTroopsObj(sum) {
    const o = {};
    Object.keys(UNITS).forEach(k => {
      o[k] = { count: Math.max(0, Math.floor((sum && sum[k]) || 0)), prod: 0 };
    });
    return o;
  }

  function buildResourcesObj(sum) {
    const b = { gold: 15000, oil: 1000, iron: 1000, coal: 1000, bauxite: 500, silica: 500, wood: 2000 };
    if (sum) {
      for (const r in b) {
        if (sum[r] !== undefined) b[r] = Math.max(0, Math.floor(sum[r]));
      }
    }
    return b;
  }

  function cityToWorldRow(c) {
    const ts = {};
    for (const k in c.troops) ts[k] = c.troops[k].count || 0;
    return {
      id: c.id,
      user_id: user.id,
      owner_name: playerId,
      alliance_id: state.playerAllianceId || null,
      name: c.name,
      x: c.x,
      y: c.y,
      is_capital: !!c.isCapital,
      is_coastal: !!c.isCoastal,
      defense: Math.max(0, Math.floor(c.defense || 0)),
      max_def: Math.max(100, Math.floor(c.maxDef || 500)),
      founded_at: Math.floor(c.foundedAt || Date.now()),
      towns: (c.towns || []).map(t => ({
        id: t.id,
        cityId: c.id,
        name: t.name,
        x: t.x,
        y: t.y,
        est: t.est || Date.now(),
        plots: t.plots,
        constructionQueue: t.constructionQueue || [],
        jets: t.jets || 0,
        jetFuel: t.jetFuel || 0,
        wingFuel: t.wingFuel || 0
      })),
      troops_summary: ts,
      resources_summary: c.resources,
      destroyed: false,
      updated_at: new Date().toISOString()
    };
  }

  async function publishMyWorld() {
    if (!user || !loaded || !sb) return null;
    const rows = state.cities.map(cityToWorldRow);
    if (rows.length) {
      const { error } = await sb.from('world_cities').upsert(rows, { onConflict: 'id' });
      if (error) {
        console.error('publish world_cities error:', error);
        return error;
      }
    }
    return null;
  }

  function ensureRefugeeCapital(existing) {
    if (state.cities.length > 0) return;
    const pos = pickMultiplayerSpawn(existing || []);
    const cap = makeTown(
      'wc_' + user.id.slice(0, 8) + '_' + Date.now().toString(36),
      playerId + ' Capital',
      pos.x,
      pos.y,
      true,
      state.playerAllianceId || null,
      Date.now()
    );
    cap.isCapital = true;
    cap.maxDef = cap.defense = 500;
    state.cities.push(cap);
    const al = state.playerAllianceId ? state.alliances[state.playerAllianceId] : null;
    if (al && !al.members.includes(cap.id)) al.members.push(cap.id);
    addLog(`All cities lost — established new capital "${cap.name}" at (${cap.x}, ${cap.y}).`, 'gold');
  }

  // ---------- EVENTS & WORLD SYNC ----------
  async function processWorldEvents() {
    if (!user || !loaded || !sb) return false;
    const { data: evts, error } = await sb
      .from('world_events')
      .select('*')
      .eq('target_user_id', user.id)
      .eq('processed', false)
      .order('id', { ascending: true });
    if (error || !evts || !evts.length) return false;

    const doneIds = [];
    for (const ev of evts) {
      doneIds.push(ev.id);
      const p = ev.payload || {};
      if (ev.kind === 'attack' || ev.kind === 'airstrike') {
        const c = state.cities.find(x => x.id === p.cityId);
        if (c) {
          if (p.newDefense !== undefined) c.defense = Math.max(0, Number(p.newDefense));
          if (p.kills) {
            for (const [k, n] of Object.entries(p.kills)) {
              if (c.troops[k]) c.troops[k].count = Math.max(0, c.troops[k].count - n);
            }
          }
          addLog(`⚔️ ${ev.actor_name} attacked ${c.name} for ${p.damage || 0} damage! Defense: ${Math.floor(c.defense)}/${c.maxDef}.`, 'red');
        }
      } else if (ev.kind === 'thief') {
        const c = state.cities.find(x => x.id === p.cityId);
        if (c && p.stolen) {
          for (const [r, amt] of Object.entries(p.stolen)) {
            if (c.resources[r] !== undefined) c.resources[r] = Math.max(0, c.resources[r] - amt);
          }
          addLog(`🗝️ ${ev.actor_name}'s thieves stole from ${c.name}!`, 'red');
        }
      } else if (ev.kind === 'capture' || ev.kind === 'ruin') {
        const c = state.cities.find(x => x.id === p.cityId);
        if (c) {
          state.cities = state.cities.filter(x => x.id !== c.id);
          const al = state.alliances[state.playerAllianceId];
          if (al) al.members = al.members.filter(m => m !== c.id);
          addLog(`${ev.kind === 'capture' ? '🏴' : '💥'} ${ev.actor_name} ${ev.kind === 'capture' ? 'CAPTURED' : 'RUINED'} ${c.name}!`, 'red');
        }
      } else if (ev.kind === 'send_proposal') {
        if (!state.proposals.incoming.some(x => x.id === p.id)) {
          state.proposals.incoming.push({
            id: p.id || ('mp_' + ev.id),
            from: p.from,
            target: state.playerAllianceId,
            rel: p.rel,
            fromMember: ev.actor_name,
            turn: state.turn
          });
          addLog(`📜 ${ev.actor_name} proposed ${RELATIONS[p.rel]?.name || p.rel}.`, 'gold');
        }
      } else if (ev.kind === 'respond_proposal') {
        state.proposals.outgoing = state.proposals.outgoing.filter(x => x.id !== p.id);
        if (p.accepted) {
          const other = p.target_id || p.from;
          if (state.alliances[state.playerAllianceId] && other) state.alliances[state.playerAllianceId].diplomacy[other] = p.rel;
          if (state.alliances[other]) state.alliances[other].diplomacy[state.playerAllianceId] = p.rel;
          addLog(`🤝 ${ev.actor_name} accepted ${RELATIONS[p.rel]?.name || p.rel}.`, 'green');
        } else {
          addLog(`❌ ${ev.actor_name} rejected ${RELATIONS[p.rel]?.name || p.rel}.`, 'red');
        }
      } else if (ev.kind === 'diplomacy_update') {
        if (p.from && state.alliances[state.playerAllianceId]) state.alliances[state.playerAllianceId].diplomacy[p.from] = p.rel;
        if (p.from && state.alliances[p.from]) state.alliances[p.from].diplomacy[state.playerAllianceId] = p.rel;
        if (p.rel === 'war') addLog(`🔥 ${ev.actor_name} declared WAR on your alliance!`, 'red');
        else addLog(`📜 ${ev.actor_name} updated diplomacy to ${RELATIONS[p.rel]?.name || p.rel}.`, 'gold');
      } else if (ev.kind === 'alliance_invite') {
        state.incomingAllianceInvites = state.incomingAllianceInvites || [];
        if (!state.incomingAllianceInvites.some(i => i.allianceId === p.allianceId)) {
          state.incomingAllianceInvites.push({
            allianceId: p.allianceId,
            allianceName: p.allianceName,
            ticker: p.ticker,
            roleId: p.roleId,
            from: ev.actor_name
          });
          addLog(`📩 ${ev.actor_name} invited you to [${p.ticker}] ${p.allianceName}.`, 'green');
        }
      } else if (ev.kind === 'alliance_kick' && state.playerAllianceId === p.allianceId) {
        await window.MP.leaveAlliance(true);
        addLog(`You were removed from ${p.allianceName}. You are now independent.`, 'red');
      }
    }

    await sb.from('world_events').update({ processed: true }).in('id', doneIds);
    if (state.cities.length === 0) {
      const { data: wc } = await sb.from('world_cities').select('x,y').eq('destroyed', false);
      ensureRefugeeCapital(wc || []);
      await publishMyWorld();
    }
    state.activeCityIndex = Math.max(0, Math.min(state.activeCityIndex, state.cities.length - 1));
    return true;
  }

  async function syncWorldFromSupabase(redraw) {
    if (!user || !loaded || !sb) return;
    const [{ data: alRows, error: alErr }, { data: cityRows, error: cityErr }] = await Promise.all([
      sb.from('world_alliances').select('*'),
      sb.from('world_cities').select('*').eq('destroyed', false)
    ]);
    if (alErr) console.error('sync world_alliances error:', alErr);
    if (cityErr) console.error('sync world_cities error:', cityErr);

    const playerIds = new Set();
    if (alRows) {
      const serverIds = new Set(alRows.map(a => a.id));
      for (const k of Object.keys(state.alliances)) {
        if (!serverIds.has(k)) delete state.alliances[k];
      }
      if (state.playerAllianceId && !serverIds.has(state.playerAllianceId)) {
        state.playerAllianceId = null;
        state.playerRoles = [];
        state.cities.forEach(c => { c.allianceId = null; });
      }
      alRows.forEach(a => {
        const ex = state.alliances[a.id];
        const mem = (cityRows || []).filter(c => c.alliance_id === a.id).map(c => c.id);
        if (state.playerAllianceId && a.id === state.playerAllianceId) {
          const mr = a.member_roles || {};
          if (mr[playerId]) state.playerRoles = [mr[playerId]];
          state.alliances[a.id] = Object.assign(ex || {}, {
            id: a.id,
            ownerUserId: a.owner_user_id,
            name: a.name,
            ticker: a.ticker,
            color: a.color,
            isPlayer: true,
            desc: a.desc_html || '',
            recruitOpen: a.recruit_open,
            recruitMsg: a.recruit_msg || '',
            roles: a.roles?.length ? a.roles : (ex?.roles || []),
            memberRoles: mr,
            pendingInvites: a.pending_invites || [],
            diplomacy: Object.assign({}, ex?.diplomacy || {}, a.diplomacy || {}),
            members: mem.length ? mem : (ex?.members || [])
          });
        } else {
          state.alliances[a.id] = {
            id: a.id,
            ownerUserId: a.owner_user_id,
            name: a.name,
            ticker: a.ticker,
            color: a.color,
            isPlayer: true,
            remote: true,
            isRemotePlayer: true,
            desc: a.desc_html || '',
            recruitOpen: a.recruit_open,
            recruitMsg: a.recruit_msg || '',
            roles: a.roles || [],
            memberRoles: a.member_roles || {},
            pendingInvites: a.pending_invites || [],
            diplomacy: a.diplomacy || {},
            members: mem
          };
        }
      });
    }

    if (cityRows) {
      const remote = [];
      cityRows.forEach(r => {
        playerIds.add(r.owner_name);
        if (r.user_id === user.id) return;
        if (r.alliance_id && !state.alliances[r.alliance_id]) {
          state.alliances[r.alliance_id] = {
            id: r.alliance_id,
            name: r.owner_name + "'s Alliance",
            ticker: r.owner_name.slice(0, 4).toUpperCase(),
            color: colorForUser(r.user_id),
            isPlayer: true,
            remote: true,
            desc: '',
            diplomacy: {},
            members: [],
            roles: [],
            memberRoles: {}
          };
        }
        remote.push({
          id: r.id,
          name: r.name,
          x: r.x,
          y: r.y,
          isPlayer: false,
          remote: true,
          isRemotePlayer: true,
          remoteUserId: r.user_id,
          ownerName: r.owner_name,
          allianceId: r.alliance_id || null,
          playerColor: colorForUser(r.user_id),
          isCapital: !!r.is_capital,
          isCoastal: !!r.is_coastal,
          defense: Number(r.defense),
          maxDef: Number(r.max_def),
          foundedAt: Number(r.founded_at),
          towns: Array.isArray(r.towns) ? r.towns : [],
          troops: buildTroopsObj(r.troops_summary),
          resources: buildResourcesObj(r.resources_summary),
          taxRate: 30,
          inventory: {},
          plots: Array(30).fill(null),
          commanders: {},
          research: {},
          researchQueue: [],
          constructionQueue: [],
          productionQueue: [],
          trainingQueue: []
        });
      });
      state.otherCities = remote;
      const wc = $('chip-world');
      if (wc) wc.textContent = `(${Math.max(1, playerIds.size)} players)`;
    }

    if (redraw) {
      const ae = document.activeElement;
      const typing = ae && (/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName) || ae.isContentEditable);
      if (typing) {
        renderTopBar();
        renderMap();
        renderLogs();
      } else {
        coreRenderAll();
      }
    }
  }

  async function syncAllWorld(manual) {
    const hadEv = await processWorldEvents();
    await syncWorldFromSupabase(true);
    if (hadEv) await saveNow();
    if (manual) status('Synced');
  }

  // ---------- PUBLIC MULTIPLAYER API ----------
  window.MP = {
    async syncCities() {
      await publishMyWorld();
    },

    async foundCityRemote(city) {
      if (!user || !loaded || !sb) return { ok: false, error: 'Not signed in.' };
      const { error } = await sb.from('world_cities').insert([cityToWorldRow(city)]);
      if (error) {
        if (error.code === '23505') return { ok: false, error: 'That square was just claimed by another player.' };
        if (error.code === '42501') return { ok: false, error: 'Database permission error — run updated schema.sql in Supabase.' };
        return { ok: false, error: error.message || 'Could not found city.' };
      }
      return { ok: true };
    },

    async syncAlliance(al) {
      if (!user || !loaded || !al || !sb) return;
      const { error } = await sb.rpc('mp_alliance_action', {
        p_alliance_id: al.id,
        p_action: 'update_alliance',
        p_payload: {
          name: al.name,
          ticker: al.ticker,
          color: al.color,
          desc_html: al.desc || '',
          recruit_open: al.recruitOpen !== false,
          recruit_msg: al.recruitMsg || '',
          roles: al.roles,
          member_roles: al.memberRoles,
          pending_invites: al.pendingInvites,
          kicked_player: al._lastKicked || undefined,
          invited_player: al._lastInvited || undefined,
          role_id: al._lastInviteRole || undefined
        }
      });
      delete al._lastKicked;
      delete al._lastInvited;
      delete al._lastInviteRole;
      if (error) showToast('Alliance sync failed: ' + error.message, 'red');
      await syncWorldFromSupabase(true);
    },

    async joinAlliance(targetAid) {
      if (!user || !loaded || !sb) return false;
      const { data, error } = await sb.rpc('mp_alliance_action', {
        p_alliance_id: targetAid,
        p_action: 'join_open',
        p_payload: { old_alliance_id: state.playerAllianceId }
      });
      if (error || !data?.ok) {
        showToast(data?.error || error?.message || 'Could not join alliance.', 'red');
        return false;
      }
      state.playerAllianceId = targetAid;
      state.playerRoles = [data.roleId || 'r3'];
      state.cities.forEach(c => { c.allianceId = targetAid; });
      await syncAllWorld(false);
      await saveNow();
      return true;
    },

    async acceptInvite(allianceId) {
      if (!user || !loaded || !sb) return false;
      const { data, error } = await sb.rpc('mp_alliance_action', {
        p_alliance_id: allianceId,
        p_action: 'accept_invite',
        p_payload: { old_alliance_id: state.playerAllianceId }
      });
      if (error || !data?.ok) {
        showToast(data?.error || error?.message || 'Could not accept invite.', 'red');
        return false;
      }
      state.incomingAllianceInvites = (state.incomingAllianceInvites || []).filter(i => i.allianceId !== allianceId);
      state.playerAllianceId = allianceId;
      state.playerRoles = [data.roleId || 'r3'];
      state.cities.forEach(c => { c.allianceId = allianceId; });
      await syncAllWorld(false);
      await saveNow();
      return true;
    },

    async createAlliance(name, ticker, color) {
      if (!user || !loaded || !sb) return false;
      const newId = 'al_' + user.id.replace(/-/g, '').slice(0, 10) + '_' + Date.now().toString(36).slice(-3);
      const { data, error } = await sb.rpc('mp_alliance_action', {
        p_alliance_id: newId,
        p_action: 'create_alliance',
        p_payload: { name, ticker, color, old_alliance_id: state.playerAllianceId }
      });
      if (error || !data?.ok) {
        showToast(data?.error || error?.message || 'Could not create alliance.', 'red');
        return false;
      }
      state.alliances[newId] = {
        id: newId,
        ownerUserId: user.id,
        name,
        ticker,
        color,
        isPlayer: true,
        desc: '',
        recruitOpen: true,
        recruitMsg: 'Open!',
        pendingInvites: [],
        diplomacy: {},
        members: state.cities.map(c => c.id),
        roles: [
          { id: 'r1', name: 'Founder', perms: { invite: true, diplo: true, kick: true, manage: true } },
          { id: 'r2', name: 'Officer', perms: { invite: true, diplo: true, kick: false, manage: false } },
          { id: 'r3', name: 'Member', perms: { invite: false, diplo: false, kick: false, manage: false } }
        ],
        memberRoles: { [playerId]: 'r1' }
      };
      state.playerAllianceId = newId;
      state.playerRoles = ['r1'];
      state.cities.forEach(c => { c.allianceId = newId; });
      addLog(`Founded alliance [${ticker}] ${name}.`, 'green');
      await publishMyWorld();
      await syncAllWorld(false);
      await saveNow();
      return true;
    },

    async leaveAlliance(fromKick) {
      if (!user || !loaded || !sb) return;
      const oldId = state.playerAllianceId;
      if (oldId && !fromKick) {
        await sb.rpc('mp_alliance_action', { p_alliance_id: oldId, p_action: 'leave_alliance', p_payload: {} });
      }
      state.playerAllianceId = null;
      state.playerRoles = [];
      state.cities.forEach(c => { c.allianceId = null; });
      if (!fromKick) addLog('Left your alliance. You are now independent.', 'gold');
      await publishMyWorld();
      await syncAllWorld(false);
      await saveNow();
    },

    async diplomacyAction(action, payload) {
      if (!user || !loaded || !state.playerAllianceId || !sb) return;
      const { error } = await sb.rpc('mp_alliance_action', {
        p_alliance_id: state.playerAllianceId,
        p_action: action,
        p_payload: payload
      });
      if (error) {
        console.error('diplomacyAction error:', error);
        addLog('Multiplayer diplomacy error: ' + error.message, 'red');
      } else {
        await syncWorldFromSupabase(true);
      }
    },

    async combatAction(kind, targetCity, extra) {
      if (!user || !loaded || !targetCity || (!targetCity.remote && !targetCity.isRemotePlayer) || !sb) return;
      const ts = {};
      for (const k in targetCity.troops) ts[k] = targetCity.troops[k].count || 0;
      const { error } = await sb.rpc('mp_combat_action', {
        p_target_city_id: targetCity.id,
        p_new_defense: Math.max(0, Math.floor(targetCity.defense || 0)),
        p_new_troops: ts,
        p_new_resources: targetCity.resources || {},
        p_destroyed: kind === 'ruin',
        p_new_owner_id: kind === 'capture' ? user.id : null,
        p_new_owner_name: kind === 'capture' ? playerId : null,
        p_new_alliance_id: kind === 'capture' ? state.playerAllianceId : null,
        p_event_kind: kind,
        p_event_payload: Object.assign({ cityId: targetCity.id, newDefense: Math.floor(targetCity.defense || 0) }, extra || {})
      });
      if (error) {
        console.error('combatAction error:', error);
        addLog('Multiplayer combat error: ' + error.message, 'red');
      }
      if (kind === 'capture' || kind === 'ruin') {
        await publishMyWorld();
        await syncWorldFromSupabase(true);
      }
    }
  };

  // ---------- SNAPSHOTS & LOAD ----------
  function snapshot() {
    const s = JSON.parse(JSON.stringify(state));
    s.otherCities = [];
    delete s.mapView;
    delete s.mapNat;
    delete s.lastReport;
    s._nextRoleId = nextRoleId;
    s._proposalIdCounter = proposalIdCounter;
    s._townIdCounter = townIdCounter;
    s._flightIdCounter = flightIdCounter;
    return s;
  }

  function applySave(s) {
    nextRoleId = s._nextRoleId || nextRoleId;
    proposalIdCounter = s._proposalIdCounter || proposalIdCounter;
    townIdCounter = Math.max(townIdCounter, s._townIdCounter || 1);
    flightIdCounter = Math.max(flightIdCounter, s._flightIdCounter || 1);
    delete s._nextRoleId;
    delete s._proposalIdCounter;
    delete s._townIdCounter;
    delete s._flightIdCounter;
    Object.assign(state, s);
    state.otherCities = [];
    state.mapView = { zoom: 1, panX: 0, panY: 0, initialized: false };
    state.activeCityIndex = Math.min(state.activeCityIndex || 0, Math.max(0, state.cities.length - 1));
    state.cities.forEach(c => {
      while (c.plots.length < 30) c.plots.push(null);
      c.towns = c.towns || [];
      c.towns.forEach(t => {
        while ((t.plots || []).length < 7) t.plots.push(null);
        t.constructionQueue = t.constructionQueue || [];
        t.jets = t.jets || 0;
        t.jetFuel = t.jetFuel || 0;
        t.wingFuel = t.wingFuel || 0;
        if (!t.est) t.est = c.foundedAt || 100;
      });
      if (!c.foundedAt) c.foundedAt = 100;
    });
    state.occupations = state.occupations || [];
    state.airFlights = state.airFlights || [];
    state.incomingAllianceInvites = state.incomingAllianceInvites || [];
    state.lastReport = null;
  }

  async function begin(u, isNew) {
    user = u;
    playerId = (u.user_metadata && u.user_metadata.player_id) || 'Player';
    await sb.from('profiles').upsert({ id: u.id, player_id: playerId }, { onConflict: 'id' });

    if (!isNew) {
      const { data, error } = await sb.from('game_saves').select('state').eq('user_id', u.id).maybeSingle();
      if (error) throw error;
      if (data && data.state) applySave(data.state);
      else isNew = true;
    }

    state.playerUserId = u.id;
    state.playerMemberName = playerId;
    const { data: exCities } = await sb.from('world_cities').select('*').eq('destroyed', false);

    state.playerColor = state.playerColor || colorForUser(u.id);
    if (isNew) {
      const pos = pickMultiplayerSpawn(exCities || []);
      const cap = makeTown('wc_' + u.id.slice(0, 8) + '_cap', playerId + ' Capital', pos.x, pos.y, true, null, Date.now());
      cap.isCapital = true;
      cap.maxDef = cap.defense = 500;
      state.alliances = {};
      state.otherCities = [];
      state.playerAllianceId = null;
      state.playerRoles = [];
      state.cities = [cap];
      state.activeCityIndex = 0;
      state.showDots = true;
      state.logs = [{
        turn: 1,
        msg: `Welcome ${playerId}! Your capital "${cap.name}" spawned at (${cap.x}, ${cap.y}) with ${cap.towns.length} province towns. Open the Alliance tab to create or join an alliance.`,
        type: 'gold'
      }];
    } else if (state.playerAllianceId === 'you') {
      delete state.alliances.you;
      state.playerAllianceId = null;
      state.playerRoles = [];
      state.showDots = true;
      state.cities.forEach((c, i) => {
        c.allianceId = null;
        if (i === 0) c.isCapital = true;
      });
    }

    state.cities.forEach((c, i) => {
      if (!c.id || /^c\d+$/.test(c.id)) c.id = 'wc_' + u.id.slice(0, 8) + '_' + (i + 1);
    });
    syncDotsBtn();

    loaded = true;
    await processWorldEvents();
    let pubErr = await publishMyWorld();
    if (pubErr && pubErr.code === '23505' && isNew && state.cities.length) {
      const { data: freshCities } = await sb.from('world_cities').select('*').eq('destroyed', false);
      const pos2 = pickMultiplayerSpawn(freshCities || []);
      const cap = state.cities[0];
      cap.x = pos2.x;
      cap.y = pos2.y;
      cap.isCoastal = isCoastalCell(cap.x, cap.y);
      cap.towns = [];
      spawnProvinceTowns(cap, INIT_PROVINCE_TOWNS);
      pubErr = await publishMyWorld();
    }

    await syncWorldFromSupabase(false);
    await saveNow();

    if (pubErr) {
      const msgTxt = pubErr.code === '42501'
        ? 'Database permission denied (42501). Paste and Run the updated schema.sql in Supabase SQL Editor.'
        : 'Multiplayer sync failed (' + pubErr.message + ').';
      addLog(msgTxt, 'red');
      showToast(msgTxt, 'red');
    }

    $('chip-name').textContent = playerId;
    chip.style.display = 'flex';
    status('Saved');
    ov.style.display = 'none';
    state.mapView.initialized = false;
    coreRenderAll();

    try {
      if (realtimeChannel) sb.removeChannel(realtimeChannel);
      realtimeChannel = sb.channel('world-live')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'world_cities' }, () => syncWorldFromSupabase(true))
        .on('postgres_changes', { event: '*', schema: 'public', table: 'world_alliances' }, () => syncWorldFromSupabase(true))
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'world_events', filter: 'target_user_id=eq.' + u.id }, () => syncAllWorld(false))
        .subscribe();
    } catch (_) {}

    setInterval(() => {
      if (loaded && !document.hidden) syncAllWorld(false);
    }, 12000);
  }

  async function saveNow() {
    if (!user || !loaded || !sb) return;
    if (saving) { again = true; return; }
    saving = true;
    status('Saving...');
    const snap = snapshot();
    const [{ error }, pubErr] = await Promise.all([
      sb.from('game_saves').upsert({
        user_id: user.id,
        state: snap,
        turn: snap.turn,
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id' }),
      publishMyWorld()
    ]);
    const anyErr = error || pubErr;
    saving = false;
    status(anyErr ? 'Save failed!' : 'Saved');
    if (anyErr) console.error('saveNow error:', anyErr);
    if (again) {
      again = false;
      saveNow();
    }
  }

  function scheduleSave() {
    if (!loaded) return;
    status('Unsaved...');
    clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      saveNow();
    }, 1200);
  }

  window.EF_AFTER_RENDER = () => {
    if (loaded) scheduleSave();
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && timer) {
      clearTimeout(timer);
      timer = null;
      saveNow();
    }
  });

  (async () => {
    if (!sb) {
      msg('Supabase SDK did not load. Check your connection.');
      return;
    }
    const { data } = await sb.auth.getSession();
    if (data && data.session) {
      try {
        await begin(data.session.user, false);
      } catch (e) {
        console.error(e);
        msg('Could not load your save: ' + e.message);
      }
    }
  })();
})();
