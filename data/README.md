# DPR & Scheme Knowledge Base Catalog (`data/`)

This directory contains **45 PDF documents** (Detailed Project Reports and government scheme guidelines) used by the RAG ingestion pipeline (`scripts/ingest.js`) to ground feasibility reports and advisor chat responses.

> **Note:** Do not delete or rename files in `data/` without coordinating with the team and re-indexing affected `file_name` entries in Supabase (`document_chunks`).

---

## 1. PDFs Grouped by Inferred Sector Category

Categories below match the `inferCategory()` filename classification in `scripts/ingest.js`:

### Handicrafts & Rural Manufacturing (19 PDFs)
- `Banana_Paper_(_Samadhan_Projects_).pdf`
- `Bath_Soap_(_Samadhan_Projects_).pdf`
- `BUBBLE_PACKING_PAPER_(_POLYMER_AND_CHEMICAL_BASED_INDUSTRY_) (1).pdf` *(duplicate)*
- `BUBBLE_PACKING_PAPER_(_POLYMER_AND_CHEMICAL_BASED_INDUSTRY_).pdf`
- `Cigarette_paper_(_Samadhan_Projects_).pdf`
- `Coir_Paper_(_Samadhan_Projects_).pdf`
- `FLOOR_POLISH_(_POLYMER_AND_CHEMICAL_BASED_INDUSTRY_) (1).pdf` *(duplicate)*
- `FLOOR_POLISH_(_POLYMER_AND_CHEMICAL_BASED_INDUSTRY_).pdf`
- `floor_wiper_(_Samadhan_Projects_).pdf`
- `Gummed_Paper_Tape_(_Samadhan_Projects_).pdf`
- `Handmade_Paper_(_Samadhan_Projects_).pdf`
- `Handmade_paper_from_waste_(_Samadhan_Projects_).pdf`
- `laminate_wood_flooring_(_Samadhan_Projects_) (1).pdf` *(duplicate)*
- `laminate_wood_flooring_(_Samadhan_Projects_).pdf`
- `LAUNDRY_SOAP_(_POLYMER_AND_CHEMICAL_BASED_INDUSTRY_).pdf`
- `Laundry_Soap_(_Samadhan_Projects_).pdf`
- `PROJECT_PROFILE_FOR_COIR_PAPER-PAPER_PRODUCTS_MAKING_UNIT_(_COIR_BOARD_BASED_INDUSTRY_).pdf`
- `PROJECT_PROFILE_FOR_COMPOSTABLE_BAG_(_HAND_MADE_PAPER_AND_FIBRE_INDUSTRY_).pdf`
- `TOILET_SOAP_(_POLYMER_AND_CHEMICAL_BASED_INDUSTRY_).pdf`

### Dairy & Livestock (12 PDFs)
- `Baby_Cereal_Milk_Food_Project_(_Samadhan_Projects_).pdf`
- `Chocolate_Milk_(_Samadhan_Projects_).pdf`
- `Coconut_Milk_(_Samadhan_Projects_).pdf`
- `Coffee_Flavoured_Milk_(_Samadhan_Projects_).pdf`
- `Dairy_Farm_Cow_(_Samadhan_Projects_).pdf`
- `Dairy_Farm_Unit_(Buffalo)_(_Samadhan_Projects_).pdf`
- `Evaporated_Milk_(_Samadhan_Projects_).pdf`
- `MILK_BASED_PRODUCTS_(_AGRO_BASED_FOOD_PROCESSING_INDUSTRY_).pdf`
- `Milk_Chocolate_(_Samadhan_Projects_).pdf`
- `Milk_Powder_(_Samadhan_Projects_).pdf`
- `Milk_Processing_Plant(1000_ltr)_(_Samadhan_Projects_).pdf`
- `SOYA_MILK_(_AGRO_BASED_FOOD_PROCESSING_INDUSTRY_).pdf`

### Handloom & Textiles (6 PDFs)
- `Baby_Garments_(_Samadhan_Projects_).pdf`
- `CHILDREN_GARMENTS_(_SERVICE_AND_TEXTILE_INDUSTRY_).pdf`
- `Denim_Garments_(_Samadhan_Projects_).pdf`
- `Patchwork_Garment_DPR_(_Samadhan_Projects_).pdf`
- `Readymade_Garments_DPR_(_Samadhan_Projects_).pdf`
- `SOLAR_CHARKHA_SPINNING_WEAVING_PROCESSING_&_GARMENTS_MANUFACTURING_UNIT_(_RURAL_ENGG._AND_BIO-TECH_INDUSTRY_).pdf`

### Agro-Processing (4 PDFs)
- `BAKERY_PRODUCTS_(_AGRO_BASED_FOOD_PROCESSING_INDUSTRY_).pdf`
- `BAKERY_PRODUCTS_BIG_UNIT_(_AGRO_BASED_FOOD_PROCESSING_INDUSTRY_).pdf`
- `BAKERY_PRODUCTS_UNIT_(_AGRO_BASED_FOOD_PROCESSING_INDUSTRY_).pdf`
- `Spice_Grinding_Unit_(_Samadhan_Projects_).pdf`

### Government Scheme Guidelines (3 PDFs)
- `Guidelines_PMFME_NULM.pdf`
- `Pattern of Finance _ NBCFDC.pdf`
- `PMEGP.pdf`

### General Micro-Enterprise (1 PDF)
- `Floor_cleaner_(_Samadhan_Projects_).pdf`

---

## 2. Exact Duplicate Filenames Recommended for Optional Cleanup

The following **3 duplicate `(1).pdf` files** exist alongside their originals and can be optionally removed before a clean re-ingestion (also delete their `file_name` rows from `document_chunks` in Supabase if already indexed):

1. `BUBBLE_PACKING_PAPER_(_POLYMER_AND_CHEMICAL_BASED_INDUSTRY_) (1).pdf`
   - Duplicate of `BUBBLE_PACKING_PAPER_(_POLYMER_AND_CHEMICAL_BASED_INDUSTRY_).pdf`
2. `FLOOR_POLISH_(_POLYMER_AND_CHEMICAL_BASED_INDUSTRY_) (1).pdf`
   - Duplicate of `FLOOR_POLISH_(_POLYMER_AND_CHEMICAL_BASED_INDUSTRY_).pdf`
3. `laminate_wood_flooring_(_Samadhan_Projects_) (1).pdf`
   - Duplicate of `laminate_wood_flooring_(_Samadhan_Projects_).pdf`

---

## 3. Knowledge Base Gap List (UI Categories Needing DPR PDFs)

The following UI business categories currently have **0 directly matching DPR PDFs** (or rely only on adjacent/generic documents) and would benefit from additional DPRs:

- **Grocery & Retail** (0 PDFs) — e.g., Kirana store, rural mini-mart, agricultural input retail.
- **Handicrafts** (0 traditional craft PDFs) — existing `Handicrafts & Rural Manufacturing` PDFs focus on paper, soap, floor polish, wipers, and laminate flooring rather than bamboo craft, pottery/terracotta, wood carving, or artisanal handicrafts.
- **Tailoring & Garments** (0 dedicated tailoring-shop DPRs) — existing garment PDFs are factory-scale manufacturing DPRs mapped under `Handloom & Textiles`, rather than micro-scale local tailoring/boutique units.
- **Poultry, Goatry & Fisheries** (0 PDFs) — frequently requested rural livestock alternatives.
- **Rural Services** (0 PDFs) — e.g., two-wheeler/tractor repair, beauty parlor, CSC/digital kiosk, flour mill (`atta chakki`).

---

## 4. Safely Re-Running Ingestion After Adding New PDFs

1. **Ensure database schema is applied:**
   Verify `schema.sql` has been executed in the Supabase SQL Editor so the `document_chunks` table (`VECTOR(768)` + HNSW index) and `match_document_chunks` RPC exist.
2. **Verify local setup & environment:**
   Run `node --dns-result-order=ipv4first scripts/verify-setup.js` to confirm `.env` variables (`SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `GEMINI_API_KEY`), local `models/Xenova/all-MiniLM-L6-v2` files, and Supabase connectivity.
3. **Run incremental ingestion:**
   ```bash
   npm run ingest
   ```
   `scripts/ingest.js` automatically checks `document_chunks` by `file_name` and skips already-indexed PDFs, embedding only newly added PDFs locally using `Xenova/all-MiniLM-L6-v2` (384-dim zero-padded to 768-dim).
4. **Force full re-ingestion (only if chunking/cleaning logic or duplicate cleanup changed):**
   ```bash
   node --dns-result-order=ipv4first scripts/ingest.js --force
   ```
   `scripts/ingest.js` deletes existing chunks for each `file_name` before inserting the refreshed batches.
