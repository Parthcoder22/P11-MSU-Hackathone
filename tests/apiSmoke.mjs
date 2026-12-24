// =============================================================================
// Gramin Udyam Sahayak – Manual API Smoke Test Script
// Run: node tests/apiSmoke.mjs
// Optional: API_BASE_URL=http://localhost:3001 node tests/apiSmoke.mjs
// Read-only / validation-only: never submits fake rows to Supabase.
// =============================================================================

import assert from 'node:assert/strict';

const BASE_URL = (process.env.API_BASE_URL || 'http://localhost:3001').replace(/\/+$/, '');

let passed = 0;
let failed = 0;

async function check(name, fn) {
  try {
    await fn();
    passed += 1;
    console.log(`  PASS  ${name}`);
  } catch (err) {
    failed += 1;
    console.error(`  FAIL  ${name}`);
    console.error(`        ${err instanceof Error ? err.message : String(err)}`);
  }
}

async function fetchJson(path, options = {}) {
  const url = `${BASE_URL}${path}`;
  const res = await fetch(url, {
    ...options,
    signal: AbortSignal.timeout(15000),
  });
  let body = null;
  try {
    body = await res.json();
  } catch {
    body = null;
  }
  return { status: res.status, body };
}

console.log(`\nRunning API smoke tests against ${BASE_URL}...\n`);

// 1. Health check
await check('GET /api/health returns 200 and success=true', async () => {
  const { status, body } = await fetchJson('/api/health');
  assert.equal(status, 200, `Expected 200, got ${status}`);
  assert.equal(body?.success, true, 'Expected body.success === true');
});

// 2. PIN code location lookup
await check('GET /api/location-lookup?pincode=394210 returns 200 and pincode payload', async () => {
  const { status, body } = await fetchJson('/api/location-lookup?pincode=394210');
  assert.equal(status, 200, `Expected 200, got ${status}`);
  assert.equal(body?.success, true, 'Expected body.success === true');
  assert.equal(body?.data?.pincode, '394210', 'Expected data.pincode === "394210"');
  assert.ok(typeof body?.data?.state === 'string', 'Expected data.state to be a string');
  assert.ok(typeof body?.data?.district === 'string', 'Expected data.district to be a string');
});

// 3. /api/generate-advisory 400 validation checks
await check('POST /api/generate-advisory rejects missing location with 400', async () => {
  const { status, body } = await fetchJson('/api/generate-advisory', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ businessCategory: 'Dairy & Livestock', marginMoney: 14000 }),
  });
  assert.equal(status, 400, `Expected 400, got ${status}`);
  assert.equal(body?.success, false, 'Expected body.success === false');
});

await check('POST /api/generate-advisory rejects missing businessCategory with 400', async () => {
  const { status, body } = await fetchJson('/api/generate-advisory', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ location: 'Surat, Gujarat', marginMoney: 14000 }),
  });
  assert.equal(status, 400, `Expected 400, got ${status}`);
  assert.equal(body?.success, false, 'Expected body.success === false');
});

await check('POST /api/generate-advisory rejects non-positive marginMoney with 400', async () => {
  const { status, body } = await fetchJson('/api/generate-advisory', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      location: 'Surat, Gujarat',
      businessCategory: 'Dairy & Livestock',
      marginMoney: -100,
    }),
  });
  assert.equal(status, 400, `Expected 400, got ${status}`);
  assert.equal(body?.success, false, 'Expected body.success === false');
});

// 4. /api/application-status 400 validation checks
await check('GET /api/application-status rejects missing query params with 400', async () => {
  const { status, body } = await fetchJson('/api/application-status');
  assert.equal(status, 400, `Expected 400, got ${status}`);
  assert.equal(body?.success, false, 'Expected body.success === false');
});

await check('GET /api/application-status rejects invalid mobile number with 400', async () => {
  const { status, body } = await fetchJson('/api/application-status?applicationId=GUS-TEST&mobile=12345');
  assert.equal(status, 400, `Expected 400, got ${status}`);
  assert.equal(body?.success, false, 'Expected body.success === false');
});

console.log(`\nSummary: ${passed} passed, ${failed} failed.\n`);
if (failed > 0) {
  process.exit(1);
}
