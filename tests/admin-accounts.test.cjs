const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { buildSync } = require('esbuild');
const compiled = buildSync({ entryPoints: ['supabase/functions/admin-accounts/handler.ts'], bundle: true, write: false, format: 'cjs', platform: 'node' });
const mod = { exports: {} };
vm.runInNewContext(compiled.outputFiles[0].text, { module: mod, exports: mod.exports, Request, Response });
const { createAccountHandler } = mod.exports;
const callerId = '11111111-1111-4111-8111-111111111111', targetId = '22222222-2222-4222-8222-222222222222';
const ok = data => ({ data, error: null });
function setup(options = {}) {
  const writes = [], reads = [];
  const caller = { id: callerId, app_metadata: { astari_admin: true }, ...options.caller };
  const target = { id: targetId, email: 'player@example.test', app_metadata: {}, user_metadata: { portrait: 'keep-me' }, ...options.target };
  const client = {
    auth: {
      getUser: async token => { reads.push(['caller', token]); return options.invalidSession ? { data: { user: null }, error: {} } : ok({ user: caller }); },
      admin: {
        getUserById: async id => { reads.push(['target', id]); return ok({ user: target }); },
        updateUserById: async (id, data) => { writes.push(['auth', id, data]); return options.authError ? { error: { message: 'Email already registered.' } } : ok({ user: target }); },
        deleteUser: async id => { writes.push(['delete', id]); return ok({}); },
      },
    },
    from(table) { return { update(data) { return { async eq(key, id) { writes.push([table, id, data]); return options.memberError ? { error: {} } : ok({}); } }; } }; },
  };
  const handler = createAccountHandler(client);
  async function request(body, token = 'valid-admin-token') {
    const response = await handler(new Request('https://example.test/admin-accounts', { method: 'POST', headers: token ? { Authorization: 'Bearer ' + token } : {}, body: JSON.stringify({ userId: target.id, ...body }) }));
    return { status: response.status, body: await response.json() };
  }
  return { request, handler, reads, writes, target };
}
test('missing, invalid, anonymous and nonadmin sessions cannot mutate accounts', async () => {
  for (const options of [{ invalidSession: true }, { caller: { app_metadata: {}, user_metadata: { astari_admin: true } } }, { caller: { is_anonymous: true } }]) {
    const context = setup(options);
    assert.ok([401, 403].includes((await context.request({ action: 'delete', confirmation: context.target.email })).status));
    assert.equal(context.writes.length, 0);
    assert.equal(context.reads.length, 1, 'authorization happens before reading target accounts');
  }
  const context = setup();
  assert.equal((await context.request({ action: 'delete' }, '')).status, 401);
  assert.equal(context.reads.length, 0);
});
test('details preserve metadata and write the name to campaign membership', async () => {
  const context = setup();
  const response = await context.request({ action: 'details', displayName: ' New name ', email: 'new@example.test' });
  assert.equal(response.status, 200);
  assert.equal(context.writes[0][2].user_metadata.portrait, 'keep-me');
  assert.equal(context.writes[0][2].user_metadata.display_name, 'New name');
  assert.equal(context.writes[0][2].email, 'new@example.test');
  assert.equal(context.writes[1][2].display_name, 'New name');
  const failure = setup({ authError: true });
  assert.equal((await failure.request({ action: 'details', displayName: 'Name', email: 'used@example.test' })).status, 400);
  assert.equal(failure.writes.length, 1, 'failed auth changes do not overwrite campaign membership');
  const partial = setup({ memberError: true });
  assert.match((await partial.request({ action: 'details', displayName: 'Name', email: partial.target.email })).body.warning, /could not sync/);
});
test('passwords are validated and never returned; role injection is rejected', async () => {
  const context = setup();
  for (const body of [{ action: 'password', password: 'short' }, { action: 'password', password: 'valid-password', app_metadata: { astari_admin: true } }, { action: 'details', displayName: '', email: 'invalid' }, { action: 'toString' }]) {
    assert.equal((await context.request(body)).status, 400);
  }
  assert.equal(context.writes.length, 0);
  const response = await context.request({ action: 'password', password: 'replacement-password' });
  assert.equal(response.status, 200);
  assert.equal(context.writes[0][2].password, 'replacement-password');
  assert.ok(!JSON.stringify(response.body).includes('replacement-password'));
});
test('deletion requires the current exact email and protects administrator accounts', async () => {
  const context = setup();
  assert.equal((await context.request({ action: 'delete', confirmation: 'wrong@example.test' })).status, 400);
  assert.equal(context.writes.length, 0);
  assert.equal((await context.request({ action: 'delete', confirmation: context.target.email })).status, 200);
  assert.equal(context.writes[0][0], 'delete');
  for (const target of [{ id: callerId }, { app_metadata: { astari_admin: true } }]) {
    const protectedAccount = setup({ target });
    assert.equal((await protectedAccount.request({ action: 'delete', confirmation: protectedAccount.target.email })).status, 403);
    assert.equal(protectedAccount.writes.length, 0);
  }
  const otherAdmin = setup({ target: { app_metadata: { astari_admin: true } } });
  assert.equal((await otherAdmin.request({ action: 'password', password: 'replacement-password' })).status, 403);
  assert.equal(otherAdmin.writes.length, 0);
});
test('CORS and method handling do not access account data', async () => {
  const context = setup();
  assert.equal((await context.handler(new Request('https://example.test', { method: 'OPTIONS' }))).status, 204);
  assert.equal((await context.handler(new Request('https://example.test'))).status, 405);
  assert.equal(context.reads.length, 0);
});
