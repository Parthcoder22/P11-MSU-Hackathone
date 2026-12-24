#!/usr/bin/env node
// =============================================================================
// Gramin Udyam Sahayak – RAG & Environment Setup Diagnostics
// Run with: node --dns-result-order=ipv4first scripts/verify-setup.js
// =============================================================================

import fs from 'fs';
import path from 'path';
import dns from 'dns';
import { fileURLToPath } from 'url';

try {
  dns.setDefaultResultOrder('ipv4first');
} catch (_) {}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const MODEL_DIR = path.resolve(ROOT_DIR, 'models', 'Xenova', 'all-MiniLM-L6-v2');
const ENV_PATH = path.resolve(ROOT_DIR, '.env');

// Load .env if present (never print any secret/key values)
let dotenvLoaded = false;
try {
  const dotenv = await import('dotenv');
  dotenv.default.config({ path: ENV_PATH });
  dotenvLoaded = true;
} catch (_) {
  // Fallback: minimal .env parser for key presence checks if node_modules is not installed
  if (fs.existsSync(ENV_PATH)) {
    const raw = fs.readFileSync(ENV_PATH, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx <= 0) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      const val = trimmed.slice(eqIdx + 1).trim();
      if (!(key in process.env)) {
        process.env[key] = val.replace(/^['"]|['"]$/g, '');
      }
    }
    dotenvLoaded = true;
  }
}

const results = [];

function record(status, check, detail) {
  results.push({ status, check, detail });
}

/**
 * Infer business sector category from file name (mirrors scripts/ingest.js)
 */
function inferCategory(fileName) {
  const name = fileName.toLowerCase();
  if (name.includes('dairy') || name.includes('cow') || name.includes('buffalo') || name.includes('milk')) {
    return 'Dairy & Livestock';
  }
  if (name.includes('garment') || name.includes('textile') || name.includes('charkha') || name.includes('weaving')) {
    return 'Handloom & Textiles';
  }
  if (name.includes('bakery') || name.includes('spice') || name.includes('food') || name.includes('cereal') || name.includes('soya')) {
    return 'Agro-Processing';
  }
  if (name.includes('paper') || name.includes('soap') || name.includes('polish') || name.includes('wiper') || name.includes('bag') || name.includes('wood')) {
    return 'Handicrafts & Rural Manufacturing';
  }
  if (name.includes('pmegp') || name.includes('pmfme') || name.includes('nulm') || name.includes('guidelines') || name.includes('pattern')) {
    return 'Government Scheme Guidelines';
  }
  return 'General Micro-Enterprise';
}

function checkEnvVars() {
  console.log('\n[1/4] Environment Variables (values redacted)');
  console.log('-----------------------------------------------------------------');

  const envFileExists = fs.existsSync(ENV_PATH);
  record(
    envFileExists ? 'PASS' : 'WARN',
    '.env file',
    envFileExists ? 'Present' : 'Not found locally (using process.env only)'
  );
  console.log(`  ${envFileExists ? 'PASS' : 'WARN'}  .env file: ${envFileExists ? 'Present' : 'MISSING'}`);

  const geminiSet = Boolean(process.env.GEMINI_API_KEY?.trim());
  const supabaseUrlSet = Boolean(process.env.SUPABASE_URL?.trim());
  const anonKeySet = Boolean(
    process.env.SUPABASE_ANON_KEY?.trim() || process.env.SUPABASE_PUBLISHABLE_KEY?.trim()
  );
  const anonSource = process.env.SUPABASE_ANON_KEY?.trim()
    ? 'SUPABASE_ANON_KEY'
    : process.env.SUPABASE_PUBLISHABLE_KEY?.trim()
      ? 'SUPABASE_PUBLISHABLE_KEY'
      : null;
  const secretKeySet = Boolean(process.env.SUPABASE_SECRET_KEY?.trim());
  const openaiSet = Boolean(process.env.OPENAI_API_KEY?.trim());

  const checks = [
    { label: 'GEMINI_API_KEY', set: geminiSet, required: true, detail: geminiSet ? 'SET' : 'MISSING' },
    { label: 'SUPABASE_URL', set: supabaseUrlSet, required: true, detail: supabaseUrlSet ? 'SET' : 'MISSING' },
    {
      label: 'SUPABASE_ANON_KEY / SUPABASE_PUBLISHABLE_KEY',
      set: anonKeySet,
      required: true,
      detail: anonKeySet ? `SET (${anonSource})` : 'MISSING',
    },
    { label: 'SUPABASE_SECRET_KEY', set: secretKeySet, required: true, detail: secretKeySet ? 'SET' : 'MISSING' },
    { label: 'OPENAI_API_KEY (optional)', set: openaiSet, required: false, detail: openaiSet ? 'SET' : 'MISSING (optional)' },
  ];

  for (const item of checks) {
    const status = item.set ? 'PASS' : 'WARN';
    record(status, `Env: ${item.label}`, item.detail);
    console.log(`  ${status}  ${item.label}: ${item.detail}`);
  }
}

function checkLocalModel() {
  console.log('\n[2/4] Local Offline Embedding Model');
  console.log('-----------------------------------------------------------------');

  const dirExists = fs.existsSync(MODEL_DIR);
  const configExists = dirExists && fs.existsSync(path.join(MODEL_DIR, 'config.json'));
  const onnxExists = dirExists && fs.existsSync(path.join(MODEL_DIR, 'onnx'));

  if (dirExists && configExists && onnxExists) {
    record('PASS', 'Model: Xenova/all-MiniLM-L6-v2', 'Local ONNX model files present');
    console.log('  PASS  models/Xenova/all-MiniLM-L6-v2: Ready for offline embeddings');
  } else if (dirExists) {
    record('WARN', 'Model: Xenova/all-MiniLM-L6-v2', 'Directory exists but config.json or onnx/ is missing');
    console.log('  WARN  models/Xenova/all-MiniLM-L6-v2: Incomplete (missing config.json or onnx/)');
  } else {
    record('WARN', 'Model: Xenova/all-MiniLM-L6-v2', 'Directory not found locally');
    console.log('  WARN  models/Xenova/all-MiniLM-L6-v2: MISSING');
  }
}

function checkDataCatalog() {
  console.log('\n[3/4] Knowledge Base PDFs (data/)');
  console.log('-----------------------------------------------------------------');

  if (!fs.existsSync(DATA_DIR)) {
    record('WARN', 'data/ directory', 'Directory not found');
    console.log('  WARN  data/ directory: MISSING');
    return;
  }

  const pdfFiles = fs
    .readdirSync(DATA_DIR)
    .filter((f) => f.toLowerCase().endsWith('.pdf'))
    .sort((a, b) => a.localeCompare(b));

  record(pdfFiles.length > 0 ? 'PASS' : 'WARN', 'Total PDFs in data/', `${pdfFiles.length} PDF files`);
  console.log(`  ${pdfFiles.length > 0 ? 'PASS' : 'WARN'}  Total PDFs found: ${pdfFiles.length}`);

  // Detect duplicate (1).pdf or (2).pdf style filenames
  const duplicates = pdfFiles.filter((f) => /\(\d+\)\.pdf$/i.test(f));
  if (duplicates.length > 0) {
    record('WARN', 'Duplicate PDF filenames', `${duplicates.length} file(s): ${duplicates.join(', ')}`);
    console.log(`  WARN  Duplicate *(n).pdf filenames detected (${duplicates.length}):`);
    for (const dup of duplicates) {
      console.log(`        - ${dup}`);
    }
  } else {
    record('PASS', 'Duplicate PDF filenames', 'None detected');
    console.log('  PASS  Duplicate *(n).pdf filenames: None');
  }

  // Group by inferred sector category
  const byCategory = new Map();
  for (const file of pdfFiles) {
    const category = inferCategory(file);
    if (!byCategory.has(category)) byCategory.set(category, []);
    byCategory.get(category).push(file);
  }

  console.log('\n  Inferred Sector Breakdown:');
  for (const [category, files] of [...byCategory.entries()].sort((a, b) => b[1].length - a[1].length)) {
    console.log(`    - ${category}: ${files.length} PDF(s)`);
  }

  // Warn on UI business categories with 0 matching PDFs
  const uiCategories = [
    'Dairy & Livestock',
    'Handloom & Textiles',
    'Agro-Processing',
    'Grocery & Retail',
    'Handicrafts',
    'Tailoring & Garments',
  ];

  const missingUiCategories = uiCategories.filter((cat) => !byCategory.has(cat));
  if (missingUiCategories.length > 0) {
    record('WARN', 'UI category PDF coverage', `0 matching PDFs for: ${missingUiCategories.join(', ')}`);
    console.log('\n  WARN  UI categories with 0 direct matching PDFs:');
    for (const cat of missingUiCategories) {
      console.log(`        - ${cat} (0 PDFs)`);
    }
  } else {
    record('PASS', 'UI category PDF coverage', 'All tracked UI categories have matching PDFs');
    console.log('  PASS  All tracked UI categories have matching PDFs.');
  }
}

async function checkSupabase() {
  console.log('\n[4/4] Supabase Connectivity & Schema Verification');
  console.log('-----------------------------------------------------------------');

  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const supabaseKey =
    process.env.SUPABASE_SECRET_KEY?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    process.env.SUPABASE_ANON_KEY?.trim() ||
    process.env.SUPABASE_PUBLISHABLE_KEY?.trim();

  if (!supabaseUrl || !supabaseKey) {
    record('WARN', 'Supabase checks', 'Skipped (SUPABASE_URL or key not set)');
    console.log('  WARN  Skipping live Supabase checks: SUPABASE_URL or key is MISSING.');
    return;
  }

  let hostname;
  try {
    hostname = new URL(supabaseUrl).hostname;
  } catch (err) {
    record('WARN', 'Supabase URL format', `Invalid URL (${err.message})`);
    console.log('  WARN  SUPABASE_URL is not a valid URL.');
    return;
  }

  // 1. DNS Resolution
  try {
    const resolved = await dns.promises.lookup(hostname);
    record('PASS', 'Supabase DNS resolution', `Resolved (${resolved.family === 4 ? 'IPv4' : 'IPv6'})`);
    console.log(`  PASS  DNS resolution succeeded (IPv${resolved.family})`);
  } catch (err) {
    record('WARN', 'Supabase DNS resolution', `Failed: ${err.message}`);
    console.log(`  WARN  DNS resolution failed: ${err.message}`);
    return;
  }

  let createClient;
  try {
    ({ createClient } = await import('@supabase/supabase-js'));
  } catch (_) {
    record('WARN', 'Supabase client (@supabase/supabase-js)', 'Package not installed (run npm install)');
    console.log('  WARN  @supabase/supabase-js not installed; skipping Supabase queries.');
    return;
  }

  const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (url, options = {}) =>
        fetch(url, { ...options, signal: options.signal ?? AbortSignal.timeout(10000) }),
    },
  });

  // 2. document_chunks count
  try {
    const { count, error } = await supabase
      .from('document_chunks')
      .select('id', { count: 'exact', head: true });
    if (error) {
      record('WARN', 'Table: document_chunks', error.message);
      console.log(`  WARN  document_chunks check failed: ${error.message}`);
    } else {
      record('PASS', 'Table: document_chunks', `${count ?? 0} row(s)`);
      console.log(`  PASS  document_chunks reachable (${count ?? 0} chunks)`);
    }
  } catch (err) {
    record('WARN', 'Table: document_chunks', err.message);
    console.log(`  WARN  document_chunks check error: ${err.message}`);
  }

  // 3. loan_applications reachability
  try {
    const { count, error } = await supabase
      .from('loan_applications')
      .select('id', { count: 'exact', head: true });
    if (error) {
      record('WARN', 'Table: loan_applications', error.message);
      console.log(`  WARN  loan_applications check notice: ${error.message}`);
    } else {
      record('PASS', 'Table: loan_applications', `Reachable (${count ?? 0} row(s))`);
      console.log(`  PASS  loan_applications reachable (${count ?? 0} row(s))`);
    }
  } catch (err) {
    record('WARN', 'Table: loan_applications', err.message);
    console.log(`  WARN  loan_applications check error: ${err.message}`);
  }

  // 4. RPC: match_document_chunks
  try {
    const { error } = await supabase.rpc('match_document_chunks', {
      query_embedding: new Array(768).fill(0),
      match_threshold: 0.99,
      match_count: 1,
    });
    if (error && error.code === 'PGRST202') {
      record('WARN', 'RPC: match_document_chunks', 'Not found in schema cache');
      console.log('  WARN  RPC match_document_chunks: MISSING');
    } else if (error) {
      record('WARN', 'RPC: match_document_chunks', `Exists (returned notice: ${error.message})`);
      console.log(`  WARN  RPC match_document_chunks notice: ${error.message}`);
    } else {
      record('PASS', 'RPC: match_document_chunks', 'Exists and callable');
      console.log('  PASS  RPC match_document_chunks: Exists');
    }
  } catch (err) {
    record('WARN', 'RPC: match_document_chunks', err.message);
    console.log(`  WARN  RPC match_document_chunks error: ${err.message}`);
  }

  // 5. RPC: get_loan_application_status
  try {
    const { error } = await supabase.rpc('get_loan_application_status', {
      p_application_id: '00000000-0000-0000-0000-000000000000',
      p_mobile: '0000000000',
    });
    if (error && error.code === 'PGRST202') {
      record('WARN', 'RPC: get_loan_application_status', 'Not found in schema cache');
      console.log('  WARN  RPC get_loan_application_status: MISSING');
    } else if (error) {
      record('WARN', 'RPC: get_loan_application_status', `Exists (returned notice: ${error.message})`);
      console.log(`  WARN  RPC get_loan_application_status notice: ${error.message}`);
    } else {
      record('PASS', 'RPC: get_loan_application_status', 'Exists and callable');
      console.log('  PASS  RPC get_loan_application_status: Exists');
    }
  } catch (err) {
    record('WARN', 'RPC: get_loan_application_status', err.message);
    console.log(`  WARN  RPC get_loan_application_status error: ${err.message}`);
  }
}

function printSummaryTable() {
  const passCount = results.filter((r) => r.status === 'PASS').length;
  const warnCount = results.filter((r) => r.status === 'WARN').length;

  console.log('\n=================================================================');
  console.log('Summary');
  console.log('=================================================================');
  console.log(`  STATUS | CHECK                                      | DETAIL`);
  console.log('  -------+--------------------------------------------+-------------------------');
  for (const r of results) {
    const st = r.status.padEnd(4);
    const chk = r.check.slice(0, 42).padEnd(42);
    console.log(`  ${st}   | ${chk} | ${r.detail}`);
  }
  console.log('-----------------------------------------------------------------');
  console.log(`  Total Checks: ${results.length} | PASS: ${passCount} | WARN: ${warnCount}`);
  console.log('=================================================================\n');
}

async function main() {
  console.log('=================================================================');
  console.log('Gramin Udyam Sahayak – Setup & RAG Diagnostics');
  console.log('=================================================================');

  checkEnvVars();
  checkLocalModel();
  checkDataCatalog();
  await checkSupabase();
  printSummaryTable();
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(`WARN  Unexpected diagnostics error: ${err?.message || err}`);
    process.exit(0);
  });
