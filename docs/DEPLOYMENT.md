# Production Deployment Guide — Gramin Udyam Sahayak

This guide covers deploying **Gramin Udyam Sahayak** across:
1. **Supabase** (PostgreSQL + `pgvector` + hardened RLS & RPCs)
2. **Render or Railway** (Express.js backend + local ONNX RAG embeddings)
3. **Vercel** (React 19 + Vite PWA frontend)

> **Security Reminder**: Never commit `.env` files, real API keys, service-role secrets, or personal URLs to Git. All examples below use placeholders only.

---

## Step 1: Supabase Database Setup

1. Create a new project at [supabase.com](https://supabase.com) and wait for it to become **Active**.
2. Open **Project Settings → API** and note:
   - `SUPABASE_URL` (`https://<your-project-id>.supabase.co`)
   - `SUPABASE_ANON_KEY` (publishable `anon` key)
   - `SUPABASE_SECRET_KEY` (service-role / secret key — **backend only**, never expose in the frontend)
3. Open **SQL Editor → New Query**, paste the full contents of [`../schema.sql`](../schema.sql), and click **Run**.
   Verify it completes without errors and sets up:
   - `uuid-ossp` and `vector` (`pgvector`) extensions.
   - `loan_applications` table with **hardened Row Level Security (RLS)**:
     - Public `INSERT` allowed for portal pre-application submissions.
     - Public `SELECT` **removed** so applicant names and Aadhaar-linked mobile numbers cannot be enumerated.
     - Full access granted to `service_role` only.
   - `get_loan_application_status(p_application_id UUID, p_mobile TEXT)` **`SECURITY DEFINER` RPC** — returns a single status record only when **both** the exact Application ID and 10-digit mobile number match.
   - `document_chunks` table (`embedding VECTOR(768)`) with an HNSW cosine index (`idx_document_chunks_embedding_hnsw`) and public read-only RLS.
   - `match_document_chunks(query_embedding VECTOR(768), match_threshold FLOAT, match_count INT)` RPC for semantic RAG retrieval.
4. **Ingest the PDF knowledge base** from your local machine (with `.env` pointing to your production Supabase project):
   ```bash
   npm run ingest
   ```
   - This loads the local ONNX model `Xenova/all-MiniLM-L6-v2` from `./models/`, processes all PDFs in `./data/`, pads embeddings from 384 → 768 dimensions, and uploads chunks into `document_chunks`.
   - Confirm rows exist in **Table Editor → `document_chunks`**.
   - Use `node --dns-result-order=ipv4first scripts/ingest.js --force` if you need to re-index already ingested files.

> **Important Note**: Loan submissions create a **pre-application record in Supabase** (not a live government agency or JanSamarth filing). Applicants use the returned Application ID with their printable 6-page DPR PDF at their bank branch / SCA / DIC.

---

## Step 2: Backend Deployment (Render or Railway)

The Express backend (`server.js`) serves all `/api/*` endpoints and runs local ONNX query embeddings (`models/Xenova/all-MiniLM-L6-v2`).

### Service Configuration
- **Repository**: Connect your GitHub repository.
- **Root Directory**: `/` (repo root).
- **Build Command**: `npm install`
- **Start Command**: `npm run server`
  - Runs `node --dns-result-order=ipv4first server.js` so outbound HTTPS calls to Supabase, India Post, e-NAM, and OpenStreetMap prefer IPv4.
- **Health Check Path**: `/api/health`
  - Expected response: HTTP `200` with `{ "success": true, "message": "Gramin Udyam Sahayak API is running." }`.

### Environment Variables (Secrets)
Configure these in your Render/Railway service dashboard:

| Variable | Required | Description / Example |
| :--- | :--- | :--- |
| `PORT` | Platform-managed | Defaults to `3001` locally; Render/Railway inject `PORT` automatically |
| `GEMINI_API_KEY` | **Yes** | Google AI Studio API key (`YOUR_GEMINI_API_KEY`) |
| `SUPABASE_URL` | **Yes** | `https://<your-project-id>.supabase.co` |
| `SUPABASE_ANON_KEY` | **Yes** | Your Supabase `anon` / publishable key (backend validates `SUPABASE_ANON_KEY` or `SUPABASE_PUBLISHABLE_KEY` at startup) |
| `SUPABASE_SECRET_KEY` | **Yes** | Your Supabase `service_role` / secret key (required for hardened RLS reads/writes on `loan_applications`) |
| `OPENAI_API_KEY` | Optional | Enables OpenAI Whisper (`whisper-1`) for `/api/transcribe-voice`; if omitted, falls back automatically to direct Gemini audio extraction |

### Memory / Cold Start Note
- Ensure the instance has sufficient RAM (at least **512 MB–1 GB** recommended) for loading the local ONNX `Xenova/all-MiniLM-L6-v2` model on the first RAG request.
- After deployment succeeds, verify the live health endpoint:
  ```bash
  curl https://<your-backend-url>/api/health
  ```
- Copy your deployed backend base URL (e.g., `https://<your-backend-url>`) for Step 3.

---

## Step 3: Frontend Deployment (Vercel)

This repository includes [`../vercel.json`](../vercel.json):
```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

1. Import the GitHub repository in **Vercel → Add New → Project**.
2. Confirm the detected build settings match `vercel.json`:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Add the **Environment Variable** in Vercel (**Settings → Environment Variables**):
   - Name: `VITE_API_URL`
   - Value: `https://<your-backend-url>`
   - **CRITICAL**: Do **NOT** include a trailing `/api` or trailing slash (e.g., use `https://<your-backend-url>`, **not** `https://<your-backend-url>/api`).
4. Click **Deploy**.
5. After any change to `VITE_API_URL`, trigger a **Redeploy** so Vite bakes the updated value into the static bundle.

---

## Step 4: Post-Deploy Verification Checklist

Run through these end-to-end checks on the live Vercel URL:

- [ ] **PIN Lookup**: Enter a valid 6-digit Indian PIN code (e.g., `382721` or `388001`) and verify village/block/district/state populate via `/api/location-lookup`.
- [ ] **Generate Advisory with RAG Citations**: Select a sector (or custom business), enter margin cash, click Generate, and confirm:
  - Accurate NBCFDC/P11 scheme routing (Micro Finance ≤ ₹1.40L at 6.5% / 3 yr / 3-mo moratorium; Term Loan ₹1.40L–₹50L at 8.0% / 7 yr / 6-mo moratorium).
  - Cap shortfall notice appears when the raw 90% loan exceeds ₹1.25L (Micro Finance) or ₹45L (Term Loan).
  - RAG citations badge lists matched PDF filenames from `document_chunks`.
- [ ] **Advisor Chat in EN / HI / GU**: Switch languages across English, Hindi, and Gujarati and send a question in the AI Business Advisor Chat; confirm grounded replies referencing the active plan's exact numbers.
- [ ] **Submit & Track Status**: Submit a test pre-application, copy the returned Application ID, then open **Track Status** and verify lookup succeeds **only** with the matching Application ID **and** 10-digit mobile number (and rejects a mismatched mobile).
- [ ] **Print DPR**: Trigger the printable 6-page DPR export and verify all pages, tables (CapEx/OpEx split, quarterly repayment schedule), and citations render cleanly in Print Preview / Save as PDF.
- [ ] **Mobile Layout**: Test on a narrow mobile viewport (e.g., 375px width) to confirm inputs, tabs, charts, Advisor Chat, and navigation fit without horizontal overflow.

---

## Troubleshooting

### `ECONNREFUSED` (Frontend cannot reach backend)
- **Local**: Ensure the backend is running (`npm run server` or `npm run dev:all`) and listening on port `3001` (matching `vite.config.ts`).
- **Production**: Verify `VITE_API_URL` in Vercel points to the live `https://<your-backend-url>` **without** a trailing `/api`, and that you redeployed after setting the variable.
- Check `https://<your-backend-url>/api/health` directly in a browser or via `curl`.

### `EADDRINUSE` (Port already in use)
- Another local process is already bound to port `3000` (Vite) or `3001` (Express).
- Stop the existing process or change `PORT` in `.env` (and update `vite.config.ts` proxy target if running locally on a different backend port).
- On Windows PowerShell, find the process using port `3001`:
  ```powershell
  Get-NetTCPConnection -LocalPort 3001 | Select-Object OwningProcess
  ```

### CORS Errors in Browser Console
- The backend enables `cors()` in `server.js`.
- If you still see CORS errors, confirm the frontend is calling the correct backend origin (`https://<your-backend-url>/api/...`, not `/api/api/...` caused by a trailing `/api` in `VITE_API_URL`).
- Verify the backend didn't crash or return a platform-level HTML error page (e.g., `502`/`503` during cold start), which lacks CORS headers.

### `ENOTFOUND` on Supabase Hostname (Paused Project)
- Free-tier Supabase projects pause automatically after periods of inactivity, making `<your-project-id>.supabase.co` unresolvable (`ENOTFOUND`).
- Go to **Supabase Dashboard**, open the project, and click **Restore project**. Wait 1–2 minutes until status is **Active**, then retry.
- Also confirm `SUPABASE_URL` has no typos or extra spaces.

### IPv4 DNS Flag (`--dns-result-order=ipv4first`)
- On Windows and some Node.js 18+/24+ environments, DNS resolution may try IPv6 first and time out when connecting to Supabase or Indian government APIs (`api.postalpincode.in`, `enam.gov.in`).
- Always start the backend and ingestion scripts using the npm scripts, which already include the flag:
  ```bash
  npm run server   # runs: node --dns-result-order=ipv4first server.js
  npm run ingest   # runs: node --dns-result-order=ipv4first scripts/ingest.js
  ```
- If your hosting platform overrides the start command, make sure it runs `npm run server` (not plain `node server.js`).
