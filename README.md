# 🌾 Gramin Udyam Sahayak (ग्रामीण उद्यम सहायक | ગ્રામીણ ઉદ્યમ સહાયક)

### *AI-Powered Hyper-Local Business Feasibility, Concessional Credit Calculator & Multilingual Advisory Portal for Rural Micro-Enterprises*

---

## 📌 Overview

**Gramin Udyam Sahayak** is an end-to-end digital portal built for **Problem Statement P11**, empowering first-time rural Indian micro-entrepreneurs to evaluate business ideas, structure concessional government-backed credit, and prepare bank-ready Detailed Project Reports (DPRs).

The application is mapped directly to the **two core P11 modules** plus a **multilingual AI Business Advisory Assistant**:

1. **Module 1 — Hyper-Local Business Feasibility Report**: Combines local RAG retrieval over 45+ official DPRs and scheme guidelines (`Xenova/all-MiniLM-L6-v2` + Supabase `pgvector`) with live hyper-local signals (India Post PIN lookup, e-NAM APMC mandi pricing, and OpenStreetMap Nominatim/Overpass competitor scanning) and Gemini synthesis to generate SWOT analysis, local risk severity ratings, pricing benchmarks, distribution channels, and alternative sector suggestions.
2. **Module 2 — Smart Financial Calculator & Scheme Router**: Deterministically routes projects under exact **NBCFDC / P11 concessional credit rules**, supporting both **Margin → Project Size** and a **Reverse Calculator** (Target Project Size → Required Margin), cap shortfall notices, a moratorium-aligned quarterly repayment schedule, 100% itemized CapEx/OpEx splits, and interactive unit economics (DSCR, break-even, and revenue/cost stress-test sliders).
3. **Multilingual AI Business Advisory Assistant**: A conversational follow-up advisor (`POST /api/advisor-chat`) grounded in the entrepreneur's exact plan numbers and RAG DPR excerpts, available in **English, Hindi (हिंदी), and Gujarati (ગુજરાતી)** alongside voice auto-fill and text-to-speech (TTS).

> **Important Note on Loan Submission**: Submitting an application creates a **pre-application record in Supabase** (with a local session fallback and offline IndexedDB queue) — it is **not** a live government agency or JanSamarth portal filing. Applicants pair their tracked pre-application ID with the **printable 6-page DPR PDF** when visiting their bank branch, State Channelizing Agency (SCA), or District Industries Centre (DIC).

---

## 🚀 Key Features

- **8 Supported Sectors + Custom Business**:
  - Pre-configured sector benchmarks for **Dairy & Livestock**, **Handloom & Textiles**, **Grocery & Retail**, **Agro-Processing**, **Handicrafts**, **Bakery & Food Processing**, **Soap & Home Care**, and **Tailoring & Garments**, plus free-text custom business entry with automatic benchmark fallback.
- **Margin → Project Size & Reverse Calculator**:
  - Enter available **margin cash (10% equity)** to calculate total project cost and loan eligibility — or switch to the **Reverse Calculator** to enter a target project size and get the exact minimum required margin.
- **Exact NBCFDC / P11 Concessional Credit Rules**:

  | Scheme | Project Cost Range | Max Loan Cap | Interest Rate | Tenure | Moratorium (Grace) |
  | :--- | :--- | :--- | :--- | :--- | :--- |
  | **Micro Finance Scheme** | Up to ₹1,40,000 (≤ ₹1.40L) | **₹1,25,000** (₹1.25L) | **6.5% p.a.** | **3 years** (36 mo) | **3 months** |
  | **Term Loan Scheme** | ₹1,40,001 – ₹50,00,000 (₹1.40L–₹50L) | **₹45,00,000** (₹45L) | **8.0% p.a.** | **7 years** (84 mo) | **6 months** |

  - **Cap Shortfall Notice**: When the 90% raw loan exceeds the scheme cap (e.g., ₹1.25L for Micro Finance or ₹45L for Term Loan), the calculator displays the exact `effectiveContribution` and `equityShortfall`. Projects above **₹50,00,000** trigger a limit-exceeded warning directing borrowers to CGTMSE / Stand-Up India.
- **Moratorium-Aligned Quarterly Repayment Schedule**:
  - Generates a quarter-by-quarter amortization schedule with an interest-only **MORATORIUM** phase followed by reducing-balance **REPAYMENT** quarters. Displayed monthly EMI is aligned directly to the post-moratorium quarterly installment (`quarterlyInstallment / 3`).
- **100% Itemized CapEx / OpEx Split**:
  - Sector-specific capital expenditure (machinery, sheds, equipment) and working capital (raw materials, inventory, buffer) line items totaling 100% of project cost.
- **Unit Economics, DSCR, Break-Even & Stress-Test Sliders**:
  - Calculates estimated monthly revenue, itemized operating expenses, net monthly surplus, **Debt Service Coverage Ratio (DSCR)** (`STRONG` ≥ 1.5, `MODERATE` ≥ 1.0, `WEAK` < 1.0), break-even timeline, and interactive revenue/cost stress-test sliders.
- **Live RAG Citations**:
  - Local ONNX `Xenova/all-MiniLM-L6-v2` embeddings queried against **Supabase `pgvector`** (HNSW cosine index) across 45+ official DPRs and scheme guidelines, returning matched filenames and chunk counts as citations.
- **Hyper-Local Data Integrations (with Offline Fallbacks)**:
  - **India Post PIN Code Lookup** (`api.postalpincode.in`) for auto-filling village, block, district, and state.
  - **e-NAM APMC Mandi Pricing** (`enam.gov.in`) for regional commodity modal/min/max prices.
  - **OpenStreetMap Nominatim & Overpass Competitor Scan** to geocode the location and count similar units within a configurable radius.
- **Multilingual UI (EN / HI / GU), TTS & Voice Auto-Fill**:
  - Full interface toggle across **English**, **Hindi (हिंदी)**, and **Gujarati (ગુજરાતી)**, built-in text-to-speech (`buildSpeechText`) narration, and vernacular voice-to-form auto-fill (`POST /api/transcribe-voice`).
- **AI Business Advisor Chat**:
  - Interactive multilingual Q&A assistant (`POST /api/advisor-chat`) grounded in the user's financial plan and retrieved DPR excerpts.
- **Printable 6-Page DPR Export**:
  - Dedicated browser-native print layout (`src/DPRExport.tsx`) producing a formal 6-page Detailed Project Report with cover page, financial structure, CapEx/OpEx table, SWOT, risks, repayment schedule, and RAG citations.
- **Track Status & Saved Plans**:
  - Privacy-safe application tracking (`GET /api/application-status`) requiring **both** Application ID and 10-digit mobile number (backed by the hardened `get_loan_application_status` Supabase RPC), plus saved plans in the portal.
- **Offline-First PWA with IndexedDB Queue**:
  - Service worker (`public/sw.js`) caches static assets (cache-first) and API GET responses (network-first), and queues offline `POST /api/submit-application` requests in **IndexedDB** (`gus-offline-db` / `pending_applications`) with Background Sync (`sync-applications`) replay when connectivity returns.

---

## 🏗️ Architecture & Tech Stack

```
                        ┌──────────────────────────────────────────────┐
                        │       React 19 + Vite 6 + PWA Frontend       │
                        │  (Tailwind CSS v4, TSX, IndexedDB Offline DB)│
                        └──────────────────────┬───────────────────────┘
                                               │ /api (Vite Proxy / VITE_API_URL)
                                               ▼
                        ┌──────────────────────────────────────────────┐
                        │          Express.js Backend Server           │
                        │        (Node.js ESM, Multer, CORS)           │
                        └──┬───────────────────┬───────────────────┬───┘
                           │                   │                   │
                           ▼                   ▼                   ▼
              ┌────────────────────┐ ┌───────────────────┐ ┌───────────────────┐
              │ Local ONNX + Gemini│ │   Hyper-Local     │ │ Supabase Postgres │
              │ all-MiniLM-L6-v2   │ │ India Post, e-NAM │ │ (pgvector HNSW,   │
              │ gemini-3.5-flash-  │ │ OSM Nominatim &   │ │  Hardened RLS &   │
              │ lite fallback chain│ │ Overpass APIs     │ │  SECURITY DEFINER │
              │ + optional Whisper │ │                   │ │       RPCs)       │
              └────────────────────┘ └───────────────────┘ └───────────────────┘
```

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 6, TypeScript, Tailwind CSS v4, Lucide React, Motion, Service Worker + IndexedDB PWA |
| **Backend** | Node.js (ESM), Express 4, Multer (in-memory 25 MB audio uploads), CORS, Dotenv |
| **Database & Vector Store** | Supabase (PostgreSQL 15+), `pgvector` (`VECTOR(768)` with HNSW cosine index), Hardened Row Level Security (RLS), `match_document_chunks` & `get_loan_application_status` RPCs |
| **Embeddings (RAG)** | Local ONNX **`Xenova/all-MiniLM-L6-v2`** via `@xenova/transformers` loaded from `./models/` (`allowRemoteModels = false`; zero API rate limits; 384-dim vectors zero-padded to 768-dim) |
| **LLM Generation** | Google Gemini fallback chain: **`gemini-3.5-flash-lite`** → `gemini-flash-lite-latest` → `gemini-3.5-flash` → `gemini-3.6-flash` → `gemini-3.8-flash` → `gemini-flash-latest` |
| **Voice Transcription** | Optional **OpenAI Whisper** (`whisper-1`) with automatic fallback to direct **Gemini audio** extraction using the same model chain |
| **External Data APIs** | India Post (`api.postalpincode.in`), e-NAM (`enam.gov.in`), OpenStreetMap Nominatim & Overpass |
| **Document Ingestion** | `pdf-parse` (with zlib stream recovery fallback for damaged PDFs) |

---

## 📁 Repository Structure

```
P11-MSU-Hackathone/
├── data/                        # 45+ Government DPRs & Scheme Guidelines (PDF)
├── docs/
│   └── DEPLOYMENT.md            # Step-by-step production deployment guide
├── models/
│   └── Xenova/all-MiniLM-L6-v2/ # Bundled local ONNX embedding model
├── public/
│   ├── manifest.json            # PWA manifest
│   └── sw.js                    # Service worker + IndexedDB offline queue
├── routes/
│   ├── advisory.js              # /api/generate-advisory & /api/advisor-chat
│   └── localdata.js             # PIN lookup, geocode, mandi prices & Overpass scan
├── scripts/
│   ├── ingest.js                # Local ONNX PDF ingestion pipeline into pgvector
│   ├── rag_migration.sql        # Standalone RAG migration SQL
│   └── verify-setup.js          # Environment verification helper
├── src/
│   ├── components/
│   │   └── AdvisorChat.tsx      # Multilingual AI Business Advisor Chat UI
│   ├── utils/
│   │   └── financialEngine.ts   # Deterministic NBCFDC/P11 financial & viability engine
│   ├── App.tsx                  # Main portal UI (EN/HI/GU, voice, tracking, saved plans)
│   ├── DPRExport.tsx            # Printable 6-page DPR PDF component
│   ├── i18n.ts                  # EN/HI/GU translations & TTS speech builder
│   ├── RepaymentSchedule.tsx    # Moratorium-aligned quarterly schedule view
│   └── ViabilityDashboard.tsx   # Unit economics, DSCR, break-even & stress-test sliders
├── tests/                       # Financial engine unit tests & API smoke checks
├── .env.example                 # Environment variable template
├── package.json                 # Scripts & dependencies
├── schema.sql                   # Full Supabase schema (tables, RLS, pgvector, RPCs)
├── server.js                    # Express backend entry point
├── vercel.json                  # Vercel SPA build & rewrite config
└── vite.config.ts               # Vite config with /api proxy to localhost:3001
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health status check |
| `POST` | `/api/generate-advisory` | Computes deterministic financial plan, queries `pgvector` RAG + live hyper-local APIs, and generates a structured feasibility report via Gemini (with offline fallback) |
| `POST` | `/api/advisor-chat` | Multilingual (`EN`/`HI`/`GU`) conversational Q&A grounded in the active financial plan and top RAG DPR excerpts |
| `POST` | `/api/transcribe-voice` | Accepts multipart `audio` upload (max 25 MB); transcribes via optional OpenAI Whisper (`whisper-1`) or direct Gemini audio and extracts `location`, `marginMoney`, and `businessCategory` |
| `POST` | `/api/submit-application` | Validates borrower fields, recomputes capped loan eligibility server-side, and stores a **pre-application record** in Supabase (`loan_applications`) with local session fallback |
| `GET` | `/api/application-status` | Privacy-safe status lookup requiring both `?applicationId=...&mobile=...` via hardened `get_loan_application_status` RPC |
| `GET` | `/api/location-lookup` | India Post PIN code lookup (`?pincode=XXXXXX`) returning state, district, block, and post offices (with offline fallback table) |
| `GET` | `/api/geocode` | Geocodes a village/block/district query (`?q=...`) via OpenStreetMap Nominatim (or offline PIN table) |
| `GET` | `/api/mandi-prices` | Fetches regional APMC commodity prices (`?commodity=...&district=...`) from e-NAM with offline benchmark fallback |
| `GET` | `/api/nearby-businesses` | Counts nearby similar units (`?lat=...&lng=...&category=...&radius=...`) via OpenStreetMap Overpass API with regional benchmark fallback |

---

## ⚙️ Local Setup & Run Guide

### 1. Prerequisites
- **Node.js** v18+ and **npm** v9+
- A **Supabase** project ([supabase.com](https://supabase.com))
- A **Google Gemini API Key** ([aistudio.google.com](https://aistudio.google.com/))

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env` and fill in your credentials (never commit `.env`):
```env
# ── Gemini AI ────────────────────────────────────────────────
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"

# ── Supabase ─────────────────────────────────────────────────
SUPABASE_URL="https://your-project-id.supabase.co"
SUPABASE_ANON_KEY="your-supabase-anon-key"
SUPABASE_SECRET_KEY="your-supabase-service-role-secret-key"

# ── Server ───────────────────────────────────────────────────
PORT=3001

# ── Optional OpenAI Key (Whisper voice transcription) ────────
OPENAI_API_KEY="your-optional-openai-key"
```

### 4. Bootstrap Supabase Database
1. Open **Supabase Dashboard → SQL Editor**.
2. Paste and run [`schema.sql`](schema.sql).
   - Creates `loan_applications` (with hardened RLS blocking public `SELECT`) and `get_loan_application_status(p_application_id, p_mobile)`.
   - Enables `vector` (`pgvector`), creates `document_chunks` (`VECTOR(768)` with HNSW index), and creates `match_document_chunks`.

### 5. Ingest Knowledge Base into `pgvector`
```bash
npm run ingest
```
- Runs with `--dns-result-order=ipv4first` to prevent Windows/Node IPv6 timeout issues.
- Parses PDFs in `./data/`, splits into ~800-char chunks (150-char overlap), computes embeddings locally via `Xenova/all-MiniLM-L6-v2` (zero API cost/rate limits), pads 384 → 768 dims, and bulk-inserts into Supabase. Pass `--force` to re-index already ingested files.

### 6. Run Locally
**Recommended (Frontend + Backend together):**
```bash
npm run dev:all
```
- **Frontend Portal**: `http://localhost:3000` (proxies `/api` → `http://localhost:3001`)
- **Backend API**: `http://localhost:3001`
- **Health Check**: `http://localhost:3001/api/health`

**Or run in separate terminals:**
```bash
npm run server   # Express backend on :3001
npm run dev      # Vite frontend on :3000
```

**Verification Commands:**
```bash
npm run lint     # tsc --noEmit
npm run build    # Vite production build -> dist/
```

For step-by-step cloud deployment instructions (Supabase + Render/Railway + Vercel), see [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).

---

## 📄 License

Open-source project built for rural micro-enterprise enablement and financial inclusion under Hackathon Problem Statement P11.
