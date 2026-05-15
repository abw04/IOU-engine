# 🔍 Dew-Scribe (HSI Revision Engine) — Full Audit

**Date:** 15 May 2026  
**Auditor:** Antigravity AI  
**Scope:** Architecture, functionality, design, code quality, content, deployment

---

## 1. Project Overview

| Aspect | Detail |
|---|---|
| **Purpose** | An Islamic studies revision app for the "Belajar Tauhid" (Foundations of Tawḥīd) Silsilah — 25 halaqāt with flashcards, quizzes, glossary, and a mind map |
| **Stack** | React 19 + TanStack Start + TanStack Router + Tailwind CSS v4 + Framer Motion + Vite 7 + Cloudflare Workers |
| **UI Library** | shadcn/ui (new-york style) — 46 UI primitives installed |
| **Builder** | Lovable.dev (generated scaffold, `tanstack_start_ts_2026-05-12` template) |
| **Source Content** | `source/Belajar Tauhid.md` (937 lines, 25 halaqāt in Indonesian) + `source/Pengagungan terhadap ilmu.md` (248 lines, 5 halaqāt) |

---

## 2. What Works Well ✅

### Architecture & Tooling
- **SSR-ready stack** — TanStack Start + Cloudflare Workers is a solid, modern edge-first setup.
- **Robust error handling** — Custom `server.ts` catches h3-swallowed SSR errors and renders a branded error page. `error-capture.ts` records unhandled rejections with a TTL. This is impressively thorough.
- **Scroll restoration** enabled via TanStack Router config.
- **Clean path aliases** — `@/*` mapped to `src/*` in both TS and Vite.

### Design & UX
- **Stunning visual identity** — Paper-like warm `oklch` color palette, `Instrument Serif` + `Inter` + `Amiri` (Arabic) + `JetBrains Mono` — the typography stack is excellent and intentional.
- **Dark mode ready** — `.dark` class with fully inverted CSS variables.
- **Smooth animations** — Framer Motion is used consistently with a unified easing curve `[0.2, 0.8, 0.2, 1]` across all components. Entry animations feel cohesive.
- **Index "foyer" page** — The silsilah list with focus-blur-dim effect on hover is beautiful and editorial.
- **Flashcard 3D flip** — spring physics, perspective, backface-hidden — works correctly.
- **Command palette** (⌘K) — functional search across halaqāt and glossary.
- **Study Mode** — Blurs keywords for active recall. Clever feature.
- **Mind map** — SVG-based course structure visualization with animated path drawing.
- **Smooth scroll** via Lenis library.

### Code Quality
- **TypeScript strict mode** enabled.
- **ESLint + Prettier** configured and consistent.
- **Component decomposition** is reasonable — Header, Hero, MindMap, Workspace, TestingGround, Flashcard, Footer, CommandPalette, SmoothScroll.

---

## 3. What's Broken or Not Working ❌

### 3.1 Content Is Placeholder — The Biggest Issue

> **⚠️ CRITICAL:** The app has **937 lines of real Indonesian content** sitting unused in `source/Belajar Tauhid.md`, but the UI shows **generic English placeholder text** for all 25 halaqāt.

- Every lesson summary is an auto-generated template string:
  ```ts
  summary: `This halaqah examines the **${title.toLowerCase()}** through the lens
  of the early scholars...`
  ```
- All 25 lessons share the **same 4 dalil (proof) cards**, just alternating between 3 and 4 per lesson.
- The real source material has unique Arabic verses, hadith, Indonesian translations, and detailed explanations per halaqah — **none of this is used**.
- The lesson titles are in **English** while the actual content is in **Indonesian** — there's a language mismatch.

### 3.2 No Data Persistence

- Progress (completed halaqāt) lives in React `useState` — **resets on every page load**.
- Active lesson selection is not persisted.
- Study mode preference is not saved.
- No `localStorage`, no cookies, no database — nothing survives a refresh.

### 3.3 Route Parameter Is Ignored

```tsx
// course.$courseId.tsx
function CoursePage() {
  // courseId param is NEVER read or used
  const [active, setActive] = useState(1);
  // Always shows the same "tawhid" course regardless of URL
}
```
- Navigating to `/course/fiqh` shows the exact same page as `/course/tawhid`.
- The index page lists 6 silsilahs but only 1 is marked `available: true` — the routing doesn't actually distinguish between them.

### 3.4 Hardcoded Course Metadata

- The `head()` meta in `course.$courseId.tsx` always says "Foundations of Tawḥīd" regardless of `courseId`.
- The Header always shows "Tawḥīd I" — not dynamic.

### 3.5 Only 4 Practice Questions

- The "Practice Exam" section has only **4 questions** hardcoded. For 25 halaqāt, this is minimal.
- Questions don't relate to specific halaqāt — no way to test per-lesson knowledge.

### 3.6 ⌘K Shows Only on macOS

- The keyboard shortcut display `⌘K` in the Header is Mac-only. Windows users see `⌘` which is meaningless.
- The actual handler correctly checks for both `metaKey` and `ctrlKey`, but the UI doesn't reflect `Ctrl+K` for Windows.

### 3.7 The "Cheat Sheet" Button Is Hidden on Mobile

```tsx
<button className="hidden md:flex ...">
  {cheatSheet ? "Collapse all" : "Expand all · Cheat sheet"}
</button>
```
- Mobile users can never access the cheat sheet / expand-all view.

---

## 4. What's Missing — Feature Gaps 🕳️

### Must-Have (P0)

| Feature | Why |
|---|---|
| **Parse real source content** | The entire reason this app exists. `source/Belajar Tauhid.md` should feed the lesson summaries, Arabic dalils, and translations |
| **localStorage persistence** | Completed halaqāt, active lesson, study mode preference, and quiz scores must survive page refreshes |
| **Dynamic route handling** | `courseId` param should load different course data |
| **Keyboard navigation** | Arrow keys to navigate halaqāt, Enter to flip flashcards |

### Should-Have (P1)

| Feature | Why |
|---|---|
| **Per-halaqah quiz** | Each lesson should have its own quiz based on that lesson's content |
| **Spaced repetition** | Track which dalils / flashcards are mastered vs. need review |
| **Notes / annotations** | Let students jot notes per halaqah |
| **Offline / PWA** | The footer says "Offline" but there's no service worker, no manifest, no offline capability |
| **Mobile bottom navigation** | The current layout is desktop-first; mobile has no easy navigation |
| **Dark mode toggle** | The CSS supports `.dark` but there's no UI toggle to switch modes |

### Nice-to-Have (P2)

| Feature | Why |
|---|---|
| **Audio playback** | Source material references audio by Ustadz Dr. Abdullah Roy — integrate audio player per halaqah |
| **PDF / print export** | Students studying offline may want to print study sheets |
| **Multi-language** | Support both Indonesian (original) and English (translated) UI |
| **Progress sync** | Cloud sync for progress across devices (Cloudflare D1 / KV) |
| **Second silsilah** | `source/Pengagungan terhadap ilmu.md` exists — support multiple courses |

---

## 5. Code Quality Issues ⚠️

### 5.1 Massive Unused Dependencies

46 shadcn/ui components installed but **zero are used** in the app. The app uses entirely custom components:

```
accordion, alert-dialog, alert, aspect-ratio, avatar, badge,
breadcrumb, button, calendar, card, carousel, chart, checkbox,
collapsible, command, context-menu, dialog, drawer, dropdown-menu,
form, hover-card, input-otp, input, label, menubar, navigation-menu,
pagination, popover, progress, radio-group, resizable, scroll-area,
select, separator, sheet, sidebar, skeleton, slider, sonner, switch,
table, tabs, textarea, toggle-group, toggle, tooltip
```

Also unused npm packages:
- `@hookform/resolvers`, `react-hook-form`, `zod` — no forms exist
- `cmdk` — command palette is custom-built, not using cmdk
- `react-day-picker`, `date-fns` — no date features
- `embla-carousel-react` — no carousel
- `recharts` — no charts
- `react-resizable-panels` — no resizable panels
- `input-otp` — no OTP input
- `vaul` — no drawers
- `sonner` — no toast notifications
- `lenis` — only used in one component, adds ~25KB

> **Warning:** These unused dependencies inflate `bun.lock` to **187KB** and will significantly bloat the production bundle unless tree-shaken properly.

### 5.2 `useIsMobile` Hook Unused

`src/hooks/use-mobile.tsx` exists but is never imported anywhere.

### 5.3 `cn()` Utility Unused

`src/lib/utils.ts` exports `cn()` (clsx + tailwind-merge) but no component uses it — they all use raw className strings.

### 5.4 React Query Setup But Never Used

`QueryClient` and `QueryClientProvider` are configured in the root, but zero queries exist. No `useQuery`, no `useMutation` — completely unused.

### 5.5 Missing `index.html`

The app uses TanStack Start's SSR shell (`RootShell`), but there's no fallback `index.html` — this is fine for SSR but means no static fallback.

### 5.6 No Loading States

When navigating from the index to a course page, there's an 850ms `setTimeout` delay with no skeleton/loading indicator — just a title reveal animation that could feel sluggish on slow connections.

---

## 6. Design & UX Observations 🎨

### Strengths
- The paper-like aesthetic with `oklch` colors is genuinely beautiful.
- Typography hierarchy (Instrument Serif for headings, Inter for body, Amiri for Arabic, JetBrains Mono for metadata) is professional.
- The blur-on-hover keyword study mode is a clever pedagogical feature.
- Custom `hairline` utility for 0.5px borders adds refinement.
- `underline-grow` hover animation is subtle and elegant.

### Concerns
- **The mind map SVG is not responsive** — On narrow screens, text labels overlap and become unreadable.
- **No breadcrumb / back button** — Once inside a course, the only way back to the index is through the logo (which currently does nothing since it's just a `<button>` with no handler).
- **Long sidebar scroll** — 25 halaqāt in a sidebar list creates a very long scrollable area. Consider grouping by arc (1-8, 9-17, 18-25) with collapsible sections.
- **Footer is thin** — Just brand + version. Could include quick links, contact, or attribution to the original ilmiyyah.com source.
- **No empty state** — The "forthcoming" courses on the index don't explain what they'll contain or when they'll be available.

---

## 7. SEO & Accessibility 🔍♿

### SEO
- ✅ Proper `<title>` and `<meta description>` per route
- ✅ Open Graph tags present
- ❌ Title/description in `__root.tsx` still says "Lovable App" / "Lovable Generated Project" — **not overridden globally**
- ❌ No `robots.txt` or `sitemap.xml`
- ❌ No canonical URLs
- ❌ No structured data (JSON-LD for educational content would be valuable)
- ❌ `<html lang="en">` but much content will be in Arabic/Indonesian — needs `lang` attributes on mixed-language sections

### Accessibility
- ❌ No ARIA labels on interactive elements (flashcard flip, study mode toggle)
- ❌ Flashcards use `<button>` (good) but no `aria-pressed` for flip state
- ❌ Command palette input has no `aria-label`
- ❌ Color contrast of `ink-faint` on `paper` may fail WCAG AA for small text
- ❌ No focus ring styles — keyboard navigation is effectively invisible
- ❌ The blur-keyword study mode feature is entirely visual — no screen reader alternative
- ❌ Mind map SVG has no `role` or `aria-label` — invisible to screen readers

---

## 8. Performance Notes ⚡

- **Google Fonts loaded per-route** — Both `index.tsx` and `course.$courseId.tsx` add the same Google Fonts link. Should be in root.
- **Lenis smooth scroll** adds JS overhead for a CSS-achievable effect (`scroll-behavior: smooth`).
- **Framer Motion** is the heaviest dependency (~150KB). Used extensively and justifiably, but `LazyMotion` could reduce initial bundle.
- **No code splitting** beyond route-based splits. The `course-data.ts` module loads all 25 lessons at once.
- **No image optimization** — No images are used currently, but if added, there's no next/image or equivalent.

---

## 9. Deployment & Infrastructure 🚀

- **Cloudflare Workers** — Config exists (`wrangler.jsonc`) but `name` is generic `tanstack-start-app`.
- **No environment variables** — No `.env` example, no documented config.
- **No CI/CD** — No GitHub Actions, no deployment pipeline.
- **No tests** — Zero test files. No unit tests, no integration tests, no E2E tests.

---

## 10. Prioritized Roadmap 🗺️

### Phase 1: Foundation (Week 1-2)
1. **Parse and integrate `source/Belajar Tauhid.md`** — Build a parser to extract per-halaqah content (Arabic text, Indonesian summaries, dalils with sources)
2. **Add `localStorage` persistence** — Save completed halaqāt, active lesson, quiz scores
3. **Fix route params** — Make `courseId` functional, load correct course data
4. **Remove unused dependencies** — Trim 40+ unused packages from `package.json`
5. **Add dark mode toggle** — The CSS is already there; just needs a button

### Phase 2: Content & Usability (Week 3-4)
6. **Generate per-halaqah quizzes** — Create questions from the actual source material
7. **Add keyboard navigation** — Arrow keys for lessons, Enter for flashcards
8. **Fix mobile experience** — Bottom nav, responsive mind map, accessible cheat sheet
9. **Add back navigation** — Logo links to index, breadcrumbs on course page
10. **Fix Google Fonts** — Move to root layout, load once

### Phase 3: Polish (Week 5-6)
11. **PWA support** — Service worker, manifest, true offline capability
12. **Accessibility pass** — ARIA labels, focus rings, screen reader support
13. **SEO fixes** — Remove Lovable branding from meta, add structured data
14. **Spaced repetition** — Track flashcard mastery with SM-2 algorithm
15. **Audio integration** — Per-halaqah audio player

### Phase 4: Scale (Future)
16. **Second silsilah** — Integrate "Pengagungan terhadap ilmu" content
17. **Cloud sync** — Cloudflare D1/KV for cross-device progress
18. **Multi-language** — Indonesian + English UI toggle
19. **Testing** — Vitest unit tests + Playwright E2E
20. **CI/CD** — GitHub Actions → Cloudflare Pages deploy

---

## 11. Summary Scorecard

| Category | Score | Notes |
|---|:---:|---|
| **Architecture** | 8/10 | Excellent stack choice, solid SSR error handling |
| **Design** | 9/10 | Genuinely beautiful, cohesive, editorial aesthetic |
| **Content Integration** | 2/10 | Real content exists but is completely unused |
| **Functionality** | 4/10 | Core features work but nothing persists, routes broken |
| **Code Quality** | 5/10 | Clean TS, but massive unused dependency bloat |
| **Accessibility** | 2/10 | Almost no a11y considerations |
| **Performance** | 6/10 | SSR is good, but unnecessary bundle weight |
| **Mobile** | 5/10 | Responsive layout exists but key features hidden |
| **SEO** | 4/10 | Basic meta tags, but Lovable defaults remain |
| **Testing** | 0/10 | Zero tests |
| **Overall** | **4.5/10** | Beautiful shell, but the core purpose (studying real content) isn't fulfilled |

---

> **Bottom Line:** The app has a **world-class design shell** but is essentially a beautiful demo. The single most impactful thing you can do is **connect the real source content** from `source/Belajar Tauhid.md` into the course data model. That alone would transform this from a demo into a usable study tool.
