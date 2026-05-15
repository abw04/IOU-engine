# 📖 Content Integration Guide — Dew-Scribe

**Purpose:** How to transform `source/*.md` files into structured app data.  
**Language:** All user-facing content in **Bahasa Indonesia**, Arabic text preserved as-is.

---

## 1. Source File Anatomy

Each halaqah in `source/Belajar Tauhid.md` follows this pattern:

```
---
# LESSON ID: {id} - Halaqah {nn} – {Judul}
**URL:** https://ilmiyyah.com/archives/{id}

Silsilah:... Audio:... Transkrip:...

{Arabic greeting — strip}

{Opening line — "Halaqah yang ke-X ...adalah tentang {topic}"}

{Body paragraphs — Indonesian explanation}

{Arabic verse/hadith block}
{Indonesian translation in quotes}({Source reference})

{More body paragraphs...}

{Closing line — "Itulah yang bisa kita sampaikan..."}

{Arabic closing — strip}
---
```

**Key observations:**
- 25 halaqāt total (IDs 531–580, even numbers)
- Arabic text always on its own line, no inline mixing
- Translations always in double quotes `"..."` followed by `(Source)`
- Some halaqāt have 1 dalil, others have 4–5
- Body length varies: shortest ~150 words, longest ~600 words

---

## 2. Data Model (Updated Types)

```ts
export type Dalil = {
  id: string;           // "h01-d1"
  arabic: string;       // Raw Arabic verse/hadith
  translation: string;  // Indonesian translation
  source: string;       // "QS. Adz-Dzāriyāt: 56" or "HR. Muslim"
  type: "quran" | "hadith" | "atsar";
};

export type Lesson = {
  id: number;           // 1–25
  lessonId: number;     // Original ilmiyyah ID (531, 534, etc.)
  title: string;        // Indonesian title from source
  slug: string;         // URL-safe slug
  url: string;          // Original ilmiyyah.com URL
  summary: string;      // Extracted & condensed summary (Indonesian)
  body: string;         // Full lesson body (Indonesian, markdown)
  keywords: string[];   // Key terms for Study Mode blur
  dalils: Dalil[];      // All proofs from this halaqah
  quiz: QuizQuestion[]; // Per-halaqah questions
  keyTakeaway: string;  // 1-sentence takeaway (Indonesian)
};

export type QuizQuestion = {
  id: string;           // "h01-q1"
  question: string;     // Indonesian
  options: string[];    // 4 options, Indonesian
  correct: number;      // 0-indexed
  explanation: string;  // Why correct answer is correct (Indonesian)
  dalilRef?: string;    // Links to a dalil ID if relevant
};

export type GlossaryEntry = {
  term: string;         // Arabic/transliterated term
  arabic?: string;      // Arabic script
  definition: string;   // Indonesian definition
  relatedLessons: number[]; // Which halaqāt reference this term
};
```

---

## 3. Content Types to Generate

### 3.1 Summary (`summary`)

| Guideline | Value |
|---|---|
| **Length** | 80–150 kata (words) |
| **Language** | Bahasa Indonesia |
| **Tone** | Ringkas, ilmiah, mudah dipahami |
| **Format** | Plain text with `**bold**` for key terms and `*italic*` for Arabic transliterations |
| **Source** | Condensed from body paragraphs — remove greetings, closings, repetition |
| **Must include** | The main ruling/hukum of the halaqah |
| **Must NOT include** | Arabic greeting/closing, "Itulah yang bisa kita sampaikan..." |

**Example (Halaqah 01):**
```
Mempelajari **Tauhid** merupakan kewajiban setiap Muslim karena Allāh ﷻ 
menciptakan manusia dan jin hanya untuk *beribadah* kepada-Nya. Allāh ﷻ 
mengutus para Rasul kepada setiap umat dengan tujuan mengajak kepada 
**Tauhid** dan menjauhi *thāghūt* (segala sesembahan selain Allāh). 
Seorang Muslim yang tidak memahami Tauhid belum benar-benar memahami 
agamanya.
```

### 3.2 Full Body (`body`)

| Guideline | Value |
|---|---|
| **Length** | As-is from source (150–600 kata) |
| **Language** | Bahasa Indonesia |
| **Format** | Markdown — preserve bullet points, numbered lists |
| **Strip** | Arabic greetings (السلام عليكم...), closings (والسلام عليكم...), "Itulah yang bisa kita sampaikan..." |
| **Strip** | Metadata line (Silsilah:... Audio:... Transkrip:...) |
| **Keep** | All explanatory paragraphs, examples, analogies |

### 3.3 Dalil / Flashcards (`dalils`)

| Guideline | Value |
|---|---|
| **Front side** | Arabic text only (original script) |
| **Back side** | Indonesian translation + source reference |
| **Source format** | `"QS. {Surah}: {Ayat}"` or `"HR. {Perawi}"` |
| **Type tagging** | `quran` for Qur'an verses, `hadith` for Prophet's sayings, `atsar` for companion/scholar statements |
| **Max Arabic length** | No limit — some verses are long, display must handle wrapping |
| **Translation length** | As-is from source — typically 1–3 sentences |

**Extraction rule:** Every Arabic text block followed by a quoted Indonesian translation is a dalil.

**Example (from Halaqah 01):**
```json
{
  "id": "h01-d1",
  "arabic": "وَمَا خَلَقْتُ الْجِنَّ وَالْإِنْسَ إِلَّا لِيَعْبُدُونِ",
  "translation": "Dan tidaklah Aku ciptakan jin dan manusia kecuali untuk beribadah kepada-Ku.",
  "source": "QS. Adz-Dzāriyāt: 56",
  "type": "quran"
}
```

### 3.4 Quiz Questions (`quiz`)

| Guideline | Value |
|---|---|
| **Per halaqah** | 2–4 soal (questions) |
| **Question length** | 15–40 kata |
| **Option count** | Selalu 4 pilihan |
| **Option length** | 5–20 kata each |
| **Language** | Bahasa Indonesia |
| **Explanation** | 1–2 kalimat, why correct answer is correct |
| **Difficulty** | Mix — 1 easy (definitional), 1–2 medium (application), 0–1 hard (cross-reference) |
| **Question types** | See table below |

**Question type distribution per halaqah:**

| Type | Contoh (Example) | Target |
|---|---|---|
| **Definisi** | "Apa makna Tauhid secara istilah?" | 1 per halaqah |
| **Dalil** | "Ayat yang memerintahkan menyembelih hanya untuk Allāh terdapat dalam surah...?" | 1 per halaqah |
| **Hukum** | "Apa hukum bersumpah dengan selain nama Allāh?" | 1 per halaqah (if applicable) |
| **Aplikasi** | "Seorang yang meyakini jimat bisa menyembuhkan dengan sendirinya, termasuk dalam...?" | 0–1 per halaqah |

**Example (Halaqah 09):**
```json
{
  "id": "h09-q1",
  "question": "Apa hukum menyembelih untuk selain Allāh ﷻ dalam rangka mengagungkan dan mendekatkan diri?",
  "options": [
    "Makruh",
    "Syirik kecil",
    "Syirik besar yang mengeluarkan dari Islam",
    "Diperbolehkan jika untuk orang shalih"
  ],
  "correct": 2,
  "explanation": "Menyembelih untuk selain Allāh termasuk syirik besar karena menyembelih adalah ibadah yang hanya boleh diserahkan kepada Allāh semata.",
  "dalilRef": "h09-d2"
}
```

### 3.5 Keywords (`keywords`)

| Guideline | Value |
|---|---|
| **Per halaqah** | 3–6 kata kunci |
| **Language** | Mixed — Arabic transliteration + Indonesian |
| **Purpose** | Powers the Study Mode blur effect |
| **Selection criteria** | Core terms that student must memorize — rulings, categories, conditions |

**Example keywords per halaqah:**

| Halaqah | Keywords |
|---|---|
| 01 | `["tauhid", "ibadah", "thāghūt"]` |
| 06 | `["nafi", "itsbat", "mengesakan", "syirik"]` |
| 09 | `["menyembelih", "qurban", "syirik besar", "laknat"]` |
| 14 | `["ghuluw", "berlebih-lebihan", "orang shalih", "kuburan"]` |
| 20 | `["riya'", "ikhlas", "syirik kecil"]` |

### 3.6 Key Takeaway (`keyTakeaway`)

| Guideline | Value |
|---|---|
| **Length** | 1 kalimat, max 30 kata |
| **Language** | Bahasa Indonesia |
| **Tone** | Direct, memorable, actionable |
| **Purpose** | Shown as a highlight/callout in the UI |

**Examples:**
- H01: *"Mempelajari Tauhid adalah kewajiban setiap Muslim karena ia adalah inti dari ajaran Islam."*
- H03: *"Syirik besar tidak akan diampuni jika seseorang meninggal tanpa bertaubat darinya."*
- H09: *"Menyembelih untuk selain Allāh adalah syirik besar meskipun hanya seekor lalat."*

### 3.7 Glossary (`glossary`)

| Guideline | Value |
|---|---|
| **Definition length** | 15–40 kata |
| **Language** | Bahasa Indonesia |
| **Include Arabic** | Yes — provide Arabic script alongside transliteration |
| **Cross-reference** | List which halaqāt use this term |
| **Source** | Extract terms from across all 25 halaqāt |

**Target: 25–40 entries.** Current app has 9 (in English). Expand and translate.

---

## 4. Parsing Rules

### 4.1 Halaqah Boundary
Split on `---` separator + `# LESSON ID:` heading pattern.

### 4.2 What to Strip
```
- Line: "السلام عليكم ورحمة الله وبركاته..."    → greeting, remove
- Line: "الحمد لله والصلاة والسلام..."           → greeting, remove  
- Line: "والسلام عليكم ورحمة اللّه وبركاته"      → closing, remove
- Line: "Silsilah:...Audio:...Transkrip:..."     → metadata, extract to fields
- Line: "Itulah yang bisa kita sampaikan..."     → closing filler, remove
- Line: "Itulah halaqah yang ke..."              → closing filler, remove
```

### 4.3 Dalil Extraction Pattern
```
{Line is Arabic script only}         → dalil.arabic
{Next non-empty line in quotes}      → dalil.translation  
{Parenthetical at end}               → dalil.source
```

Regex hint for Arabic-only line:
```regex
/^[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF\s\u064B-\u0652ۖۗۚۛۜ]+$/
```

### 4.4 Title Extraction
From heading: `# LESSON ID: {id} - Halaqah {nn} – {title}`
→ Use the part after `–` as the Indonesian title.

---

## 5. Language & Style Rules

### 5.1 UI Text Language

| Element | Language | Notes |
|---|---|---|
| Lesson titles | **Indonesian** | From source: "Mengapa Kita Harus Belajar Tauhid" |
| Summaries | **Indonesian** | Condensed from source body |
| Dalil Arabic | **Arabic** | Preserved exactly as-is |
| Dalil translation | **Indonesian** | From source, in quotes |
| Quiz questions | **Indonesian** | Generated from content |
| Glossary terms | **Arabic transliteration** | e.g. "Tawḥīd", "Rubūbiyyah" |
| Glossary definitions | **Indonesian** | Translated from current English |
| UI labels | **Indonesian** | "Cari topik...", "Mode Belajar", etc. |
| Section headers | **Indonesian** | "Peta Pikiran", "Ruang Revisi", etc. |

### 5.2 Transliteration Standard
Use **academic transliteration** consistent with source material:

| Arabic | Transliteration | NOT |
|---|---|---|
| ح | ḥ | h |
| ص | ṣ | sh |
| ط | ṭ | t |
| ع | ʿ | ' |
| ء | ʾ | ' |
| ة | -ah / -at | -a |
| و (long) | ū | u |
| ي (long) | ī | i |

### 5.3 Honorific Standards
- Allāh → always followed by ﷻ (jalla jalāluh)
- Prophet → ﷺ (ṣallallāhu ʿalayhi wa sallam)
- Companions → raḍiyallāhu ʿanhu/ʿanhā
- Scholars → raḥimahullāh

---

## 6. Content Per Halaqah — Checklist

For each of the 25 halaqāt, produce:

```
☐ title          — Indonesian, from source heading (5–12 words)
☐ summary        — Indonesian, condensed (80–150 words)  
☐ body           — Indonesian, full cleaned text (150–600 words)
☐ dalils[]       — Arabic + Indonesian pairs (1–5 per halaqah)
☐ keywords[]     — 3–6 blur-target terms
☐ keyTakeaway    — 1 sentence, max 30 words
☐ quiz[]         — 2–4 questions with 4 options each
☐ relatedTerms[] — links to glossary entries
```

**Total expected output:**
- 25 summaries (~2,500 words total)
- 25 bodies (~8,000 words total)
- ~75 dalil cards
- ~75 quiz questions
- 25 key takeaways
- 30+ glossary entries

---

## 7. File Output Format

Produce a single `course-data-tauhid.ts` file structured as:

```ts
// src/lib/courses/tauhid.ts

import type { Lesson, GlossaryEntry } from "../types";

export const courseMetadata = {
  id: "tauhid",
  title: "Belajar Tauhid",
  subtitle: "Silsilah 25 Halaqah bersama Ustadz Dr. Abdullah Roy",
  description: "...",
  totalLessons: 25,
  sourceUrl: "https://ilmiyyah.com/halaqah-silsilah-ilmiyah/belajar-tauhid",
  arcs: [
    { label: "Fondasi", range: "01–08", description: "Dasar-dasar Tauhid dan bahaya syirik" },
    { label: "Jenis-jenis Syirik", range: "09–17", description: "Syirik dalam ibadah, ruqyah, dukun, dll." },
    { label: "Amalan Hati", range: "18–25", description: "Cinta, takut, harap, ridha kepada Allāh" },
  ],
};

export const lessons: Lesson[] = [ /* 25 entries */ ];
export const glossary: GlossaryEntry[] = [ /* 30+ entries */ ];
```

---

## 8. UI Label Translations

Current English UI labels → Indonesian:

| Current (English) | Target (Indonesian) |
|---|---|
| "The Index · MMXXVI" | "Daftar Isi · MMXXVI" |
| "A Library of Silsilahs" | "Perpustakaan Silsilah" |
| "Hover to focus · Click to enter" | "Arahkan untuk fokus · Klik untuk masuk" |
| "· forthcoming" | "· segera hadir" |
| "Search topics, dalil…" | "Cari topik, dalil…" |
| "Study Mode" | "Mode Belajar" |
| "§ II — Mental Model" | "§ II — Peta Pikiran" |
| "How the course breathes." | "Alur perjalanan silsilah." |
| "§ III — Revision Workspace" | "§ III — Ruang Revisi" |
| "The halaqāt, in sequence." | "Halaqah, berurutan." |
| "Expand all · Cheat sheet" | "Buka semua · Ringkasan" |
| "§ IV — Testing Ground" | "§ IV — Ujian" |
| "Glossary, then proof." | "Glosarium, lalu buktikan." |
| "Practice Exam" | "Latihan Ujian" |
| "Previous" / "Next" | "Sebelumnya" / "Selanjutnya" |
| "tap to flip" | "ketuk untuk balik" |
| "Translation" | "Terjemahan" |
| "click to flip · spring physics" | "klik untuk balik" |
| "Progress" | "Progres" |
| "Offline · v1.0" | "Luring · v1.0" |
| "Try again" | "Coba lagi" |
| "No results." | "Tidak ada hasil." |
| "Page not found" | "Halaman tidak ditemukan" |
| "Go home" | "Ke beranda" |

---

## 9. Second Silsilah — Pengagungan Terhadap Ilmu

`source/Pengagungan terhadap ilmu.md` contains 5 halaqāt (not separated by `---`). 

**Differences from Belajar Tauhid:**
- No `# LESSON ID:` headers — halaqāt separated by repeated metadata blocks
- 20 numbered points spread across 5 halaqāt
- Fewer dalils (mostly hadith, fewer Qur'an verses)
- Content is a muqaddimah (introduction), not a standalone course

**Recommended approach:** Parse as a separate course with `id: "adab-ilmu"`, same data model, but mark as a shorter 5-halaqah series. Handle the different delimiter pattern in the parser.

---

## 10. Validation Checklist

Before merging parsed content, verify:

```
☐ Every dalil has non-empty arabic + translation + source
☐ Every quiz has exactly 4 options
☐ Every quiz correct index is 0–3
☐ No summary exceeds 200 words
☐ No keyTakeaway exceeds 30 words  
☐ Keywords are lowercase
☐ No leftover greeting/closing text in body
☐ Arabic text renders correctly (RTL direction)
☐ Source references follow format "QS. {Surah}: {Ayat}" or "HR. {Perawi}"
☐ All 25 halaqāt are present and in order
```
