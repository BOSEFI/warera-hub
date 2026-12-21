// WarEra Hub data job. Runs in GitHub Actions. Key comes ONLY from the WARERA_API_KEY secret.
import fs from 'node:fs';
const KEY = process.env.WARERA_API_KEY;
if (!KEY) { console.error('WARERA_API_KEY is not set'); process.exit(1); }
const BASE = 'https://api2.warera.io/trpc';
const LIBYA = '6813b6d546e731854c7ac852';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const pick = (o, paths, d) => { for (const p of paths) { let v = o; for (const k of p.split('.')) v = v == null ? undefined : v[k]; if (v !== undefined && v !== null) return v; } return d; };
const unwrap = (j) => pick(j, ['result.data.json', 'result.data'], j);
const listOf = (d) => Array.isArray(d) ? d : (pick(d, ['items', 'results', 'data'], []) || []);
const HEX = /^[a-f0-9]{24}$/;

async function http(url) {
  for (let a = 1; a <= 4; a++) {
    await sleep(120);
    const r = await fetch(url, { headers: { 'X-API-Key': KEY, Accept: 'application/json' } });
    if (r.ok) return r.json();
    if ((r.status === 429 || r.status >= 500) && a < 4) { await sleep(2500 * a); continue; }
    throw new Error(`HTTP ${r.status}`);
  }
}
const trpc = async (proc, input = {}) => { try { return unwrap(await http(`${BASE}/${proc}?input=${encodeURIComponent(JSON.stringify(input))}`)); } catch (e) { throw new Error(`${proc}: ${e.message}`); } };
async function batch(proc, inputs) {
  const out = [];
  for (let i = 0; i < inputs.length; i += 50) {
    const chunk = inputs.slice(i, i + 50), body = {}; chunk.forEach((x, k) => (body[k] = x));
    let arr;
    try { arr = await http(`${BASE}/${chunk.map(() => proc).join(',')}?batch=1&input=${encodeURIComponent(JSON.stringify(body))}`); }
    catch (e) { throw new Error(`${proc} batch: ${e.message}`); }
    for (const it of arr) out.push(it && it.error ? null : unwrap(it));
  }
  return out;
}

fs.mkdirSync('data/state', { recursive: true });
const rd = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } };
const wr = (f, v) => fs.writeFileSync(f, JSON.stringify(v));
const now = Date.now(), DAY = new Date().toISOString().slice(0, 10);
const status = { updated: now, steps: {} };
async function step(name, fn) {
  const t = Date.now();
  try { const note = await fn(); status.steps[name] = { ok: true, ms: Date.now() - t, note: note || undefined }; }
  catch (e) { console.error(name, e.message); status.steps[name] = { ok: false, ms: Date.now() - t, error: String(e.message).slice(0, 300) }; }
}

// ---------- shared caches ----------
const C = {};            // country id -> record
const names = rd('data/state/names.json', {});   // user id -> username
let namesDirty = false;
async function userNames(ids, cap = 600) {
  const miss = [...new Set(ids.filter((i) => HEX.test(i || '') && !names[i]))].slice(0, cap);
  if (miss.length) {
    const res = await batch('user.getUserLite', miss.map((userId) => ({ userId })));
    res.forEach((u, i) => { if (u && u.username) { names[miss[i]] = u.username; namesDirty = true; } });
  }
}
async function ensureCountries(ids) {
  const miss = [...new Set(ids.filter((i) => i && !C[i]))].slice(0, 60);
  if (!miss.length) return;
  const res = await batch('country.getCountryById', miss.map((countryId) => ({ countryId })));
  res.forEach((c, i) => { if (c) C[miss[i]] = baseCountry(c, miss[i]); });
}
const rk = (c, k) => { const r = pick(c, ['rankings.' + k]); return r ? { v: r.value, r: r.rank } : null; };
function baseCountry(c, id) {
  const hourly = pick(c, ['income.total']);
  return {
    id: c._id || id, name: c.name || null, code: String(c.code || '').toLowerCase(),
    pop: c.currentPopulation ?? null, active: pick(c, ['rankings.countryActivePopulation.value'], null),
    dev: c.currentDevelopment ?? null, gov: c.govType || null,
    allies: c.allies || [], wars: c.warsWith || [], allianceId: c.allianceId || null,
    income: typeof hourly === 'number' ? hourly * 24 : null, taxes: c.taxes || {},
    unrest: c.unrest ? { bar: c.unrest.bar, max: c.unrest.barMax } : null,
    ranks: { dev: rk(c, 'countryDevelopment'), wealth: rk(c, 'countryWealth'), weekly: rk(c, 'weeklyCountryDamages'), damage: rk(c, 'countryDamages'), active: rk(c, 'countryActivePopulation') },
  };
}

// ---------- 1. countries + governments ----------
await step('countries', async () => {
  const list = listOf(await trpc('country.getAllCountries', {}));
  const ids = list.map((c) => c && (c._id || c.id)).filter(Boolean);
  if (ids.length < 2) throw new Error('country list too short: ' + ids.length);
  const full = await batch('country.getCountryById', ids.map((countryId) => ({ countryId })));
  full.forEach((c, i) => { if (c) C[ids[i]] = baseCountry(c, ids[i]); });
  const gov = await batch('government.getByCountryId', ids.map((countryId) => ({ countryId })));
  const people = [];
  gov.forEach((g) => { if (g) people.push(g.president, g.vicePresident, ...(g.ministers || []).map((m) => m.user)); });
  await userNames(people.filter(Boolean), 1500);
  gov.forEach((g, i) => {
    const c = C[ids[i]]; if (!c || !g) return;
    const p = (id) => (id ? { id, name: names[id] || null } : null);
    c.president = p(g.president); c.vice = p(g.vicePresident);
    c.ministers = (g.ministers || []).map((m) => ({ title: m.title, customTitle: m.customTitle || null, ...p(m.user) }));
    c.congress = (g.congressMembers || []).length;
  });
  // alliance names (endpoint name is a guess; skipped quietly if it fails)
  const aIds = [...new Set(Object.values(C).map((c) => c.allianceId).filter(Boolean))];
  let an = {};
  try { const r = await batch('alliance.getById', aIds.map((allianceId) => ({ allianceId }))); r.forEach((a, i) => { if (a && a.name) an[aIds[i]] = a.name; }); } catch (e) { status.allianceNames = 'unavailable'; }
  Object.values(C).forEach((c) => { c.alliance = c.allianceId ? { id: c.allianceId, name: an[c.allianceId] || null } : null; delete c.allianceId; });
  return `${Object.keys(C).length} countries`;
});

// ---------- 2. battles ----------
const endedShape = (b) => ({
  id: b._id, type: b.type, att: pick(b, ['attacker.country']), def: pick(b, ['defender.country']),
  attWon: pick(b, ['attacker.wonRoundsCount'], 0), defWon: pick(b, ['defender.wonRoundsCount'], 0),
  attDmg: pick(b, ['attacker.damages'], 0), defDmg: pick(b, ['defender.damages'], 0),
  startedAt: b.createdAt || null, endedAt: b.endedAt || null, wonBy: b.wonBy || null,
});
async function pages(input, max, size) {
  const items = [], seen = new Set(); let cursor;
  for (let i = 0; i < max; i++) {
    const d = await trpc('battle.getBattles', { ...input, limit: size, ...(cursor ? { cursor } : {}) });
    const page = listOf(d);
    for (const b of page) if (b && b._id && !seen.has(b._id)) { seen.add(b._id); items.push(b); }
    cursor = d && d.nextCursor; if (!cursor || page.length < size) break;
  }
  return items;
}
await step('battles', async () => {
  const items = await pages({ isActive: true }, 8, 30);
  await ensureCountries(items.flatMap((b) => [pick(b, ['attacker.country']), pick(b, ['defender.country'])]));
  const agg = (hits) => { const m = {}; for (const h of hits || []) if (h && h.user && !h.isMissed) m[h.user] = (m[h.user] || 0) + (h.damages || 0); return m; };
  const hit = items.map((b) => ({ a: agg(pick(b, ['currentRound.attacker.lastHits'], [])), d: agg(pick(b, ['currentRound.defender.lastHits'], [])) }));
  await userNames(hit.flatMap((h) => [...Object.keys(h.a), ...Object.keys(h.d)]), 400);
  const top = (m) => Object.entries(m).sort((x, y) => y[1] - x[1]).slice(0, 3).map(([id, dmg]) => ({ id, name: names[id] || null, dmg }));
  const battles = items.map((b, i) => ({
    ...endedShape(b), attDmg: pick(b, ['currentRound.attacker.damages'], 0), defDmg: pick(b, ['currentRound.defender.damages'], 0),
    attPts: pick(b, ['currentRound.attacker.points'], 0), defPts: pick(b, ['currentRound.defender.points'], 0),
    roundsToWin: b.roundsToWin ?? null, round: pick(b, ['currentRound.number'], null),
    hitters: { att: top(hit[i].a), def: top(hit[i].d) },
  }));
  wr('data/battles.json', { updated: now, battles });
  return `${battles.length} active`;
});
await step('archive', async () => {
  const ly = await pages({ isActive: false, countryId: LIBYA }, 5, 20);
  const gl = await pages({ isActive: false }, 3, 30);
  await ensureCountries([...ly, ...gl].flatMap((b) => [pick(b, ['attacker.country']), pick(b, ['defender.country'])]));
  wr('data/archive_ly.json', { updated: now, battles: ly.map(endedShape) });
  wr('data/archive.json', { updated: now, battles: gl.map(endedShape) });
  return `${ly.length} Libya, ${gl.length} global`;
});

// ---------- 3. Libya citizens ----------
const WAR = ['attack', 'criticalChance', 'criticalDamages', 'armor', 'precision', 'dodge'], ECO = ['companies', 'production', 'management'];
function buildMode(s) {
  if (!s || typeof s !== 'object') return null;
  const l = (k) => Number(s[k] && s[k].level) || 0;
  const w = WAR.reduce((a, k) => a + l(k), 0), e = ECO.reduce((a, k) => a + l(k), 0);
  if (w + e === 0) return null;
  const sh = w / (w + e); return sh >= 0.65 ? 'war' : sh <= 0.35 ? 'eco' : 'hybrid';
}
await step('libya', async () => {
  let st = rd('data/state/ids.json', { list: [], at: 0 });
  if (!st.list.length || now - st.at > 6 * 3600e3) {
    const all = []; let cursor;
    for (let i = 0; i < 40; i++) {
      const d = await trpc('user.getUsersByCountry', { countryId: LIBYA, limit: 100, ...(cursor ? { cursor } : {}) });
      all.push(...listOf(d).map((u) => (typeof u === 'string' ? u : u && u._id)).filter(Boolean));
      cursor = d && d.nextCursor; if (!cursor) break;
    }
    if (all.length) st = { list: [...new Set(all)], at: now }; wr('data/state/ids.json', st);
  }
  const ids = st.list; if (!ids.length) throw new Error('no citizen ids');
  const idSet = new Set(ids);
  const prevProf = rd('data/state/prof.json', {}), prof = { ...prevProf };
  const users = await batch('user.getUserById', ids.map((userId) => ({ userId })));
  users.forEach((u, i) => { if (u) prof[ids[i]] = { n: u.username || ids[i], l: u.leveling ? u.leveling.level : null, mu: u.mu || null, dmg: (u.stats && u.stats.damagesCount) || 0, mode: buildMode(u.skills) }; });
  wr('data/state/prof.json', prof);
  const have = ids.filter((i) => prof[i]);
  const muCount = {}; have.forEach((i) => { const m = prof[i].mu; if (m) muCount[m] = (muCount[m] || 0) + 1; });
  const muIds = Object.keys(muCount).sort((a, b) => muCount[b] - muCount[a]).slice(0, 100);
  const muRes = muIds.length ? await batch('mu.getById', muIds.map((muId) => ({ muId }))) : [];
  const mus = {}; muRes.forEach((m, i) => { if (m) mus[muIds[i]] = { n: m.name || muIds[i], dmg: pick(m, ['rankings.muDamages.value'], 0) }; });
  // daily baseline = yesterday's last totals when a new UTC day starts
  let base = rd('data/state/base.json', null);
  if (!base || base.day !== DAY) {
    const prevMu = rd('data/state/mu.json', {});
    base = { day: DAY, u: base ? Object.fromEntries(Object.entries(prevProf).map(([k, v]) => [k, v.dmg])) : {}, m: base ? Object.fromEntries(Object.entries(prevMu).map(([k, v]) => [k, v.dmg])) : {} };
  }
  have.forEach((i) => { if (base.u[i] === undefined) base.u[i] = prof[i].dmg; });
  Object.entries(mus).forEach(([i, m]) => { if (base.m[i] === undefined) base.m[i] = m.dmg; });
  wr('data/state/base.json', base); wr('data/state/mu.json', mus);
  // donations (donor assumed to be sellerId, unverified for user-to-user gifts)
  let don = rd('data/state/don.json', { day: DAY, last: now, tot: {} }), donOk = false;
  if (don.day !== DAY) don = { day: DAY, last: don.last, tot: {} };
  try {
    let newest = don.last, cursor;
    for (let i = 0; i < 6; i++) {
      const res = await trpc('transaction.getPaginatedTransactions', { transactionType: 'donation', limit: 100, ...(cursor ? { cursor } : {}) });
      donOk = true; let stop = false;
      for (const t of listOf(res)) {
        const ts = Date.parse(t.createdAt); if (!ts || ts <= don.last) { stop = true; break; }
        if (ts > newest) newest = ts;
        if (t.sellerId && idSet.has(t.sellerId)) don.tot[t.sellerId] = (don.tot[t.sellerId] || 0) + (Number(t.money) || 0);
      }
      cursor = res && res.nextCursor; if (stop || !cursor) break;
    }
    don.last = newest; wr('data/state/don.json', don);
  } catch (e) { status.donations = e.message; }
  wr('data/libya.json', {
    updated: now, day: DAY, citizens: ids.length, tracked: have.length, donOk,
    players: have.map((i) => ({ id: i, name: prof[i].n, level: prof[i].l, mode: prof[i].mode, mu: prof[i].mu, dailyDamage: Math.max(0, prof[i].dmg - base.u[i]), totalDamage: prof[i].dmg, dailyDonations: donOk ? (don.tot[i] || 0) : null })),
    mu: Object.entries(mus).map(([i, m]) => ({ id: i, name: m.n, members: muCount[i], dailyDamage: Math.max(0, m.dmg - (base.m[i] ?? m.dmg)) })),
  });
  return `${have.length}/${ids.length} citizens`;
});

// ---------- 4. global rankings (type names are a best guess; failures are recorded, not fatal) ----------
await step('rankings', async () => {
  const types = ['weeklyUserDamages', 'userDamages', 'userLevel', 'userWealth', 'userBounty', 'weeklyMuDamages', 'muDamages', 'weeklyCountryDamages', 'countryDamages'];
  const lists = {}, failed = {};
  for (const t of types) {
    try {
      const d = await trpc('ranking.getRanking', { rankingType: t, limit: 50 });
      lists[t] = listOf(d).slice(0, 50).map((x, i) => ({ id: x.user || x.mu || x.country || x._id || x.id || null, value: x.value ?? pick(x, ['stats.value']), rank: x.rank ?? i + 1 }));
    } catch (e) { failed[t] = e.message; }
  }
  const uids = Object.entries(lists).filter(([t]) => t.startsWith('user')).flatMap(([, l]) => l.map((x) => x.id));
  await userNames(uids, 400);
  const muIds = [...new Set(Object.entries(lists).filter(([t]) => /mu/i.test(t)).flatMap(([, l]) => l.map((x) => x.id)).filter((i) => HEX.test(i || '')))];
  const muN = {};
  if (muIds.length) { try { (await batch('mu.getById', muIds.map((muId) => ({ muId })))).forEach((m, i) => { if (m) muN[muIds[i]] = m.name; }); } catch {} }
  for (const [t, l] of Object.entries(lists)) l.forEach((x) => { x.name = t.startsWith('user') ? names[x.id] || null : t.includes('Country') ? (C[x.id] && C[x.id].name) || null : muN[x.id] || null; });
  wr('data/rankings.json', { updated: now, lists, failed });
  return `${Object.keys(lists).length} lists ok, ${Object.keys(failed).length} failed`;
});

// ---------- 5. market ----------
await step('market', async () => {
  const raw = await trpc('itemTrading.getPrices', {}), cur = {};
  for (const [k, v] of Object.entries(raw && typeof raw === 'object' ? (raw.prices || raw) : {})) { const p = typeof v === 'number' ? v : pick(v, ['price', 'avgPrice', 'value']); if (typeof p === 'number') cur[k] = p; }
  let hist = rd('data/state/price_hist.json', []); const last = hist[hist.length - 1];
  if (!last || now - last.t > 55 * 60000) { hist.push({ t: now, p: cur }); hist = hist.slice(-168); wr('data/state/price_hist.json', hist); }
  const avg = {};
  for (const k of Object.keys(cur)) { const v = hist.map((h) => h.p[k]).filter((x) => typeof x === 'number'); if (v.length) avg[k] = v.reduce((a, b) => a + b, 0) / v.length; }
  const rows = Object.keys(cur).filter((k) => avg[k]).map((k) => ({ item: k, price: cur[k], avg: avg[k], dev: (cur[k] - avg[k]) / avg[k] }));
  wr('data/market.json', { updated: now, samples: hist.length, warming: hist.length < 6,
    buy: rows.filter((r) => r.dev <= -0.04).sort((a, b) => a.dev - b.dev).slice(0, 10), sell: rows.filter((r) => r.dev >= 0.04).sort((a, b) => b.dev - a.dev).slice(0, 10), prices: cur });
  return `${Object.keys(cur).length} items, ${hist.length} samples`;
});

// ---------- write shared files ----------
if (Object.keys(C).length) wr('data/countries.json', { updated: now, countries: C });
if (namesDirty) wr('data/state/names.json', names);
// drop the Libya-only caches' bulk from the public status
wr('data/status.json', status);
console.log(JSON.stringify(status.steps, null, 1));
if (Object.values(status.steps).every((s) => !s.ok)) process.exit(1);
