# Traffic Flow Estimator Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a `/projects/TrafficFlowEstimator` page in the Barbell CV style, pin it on the home page in place of Pomodoro Timer.

**Architecture:** A standalone page component (`src/components/traffic-flow-page.tsx`) with Barbell's local primitives copied in (not extracted — that's deferred). Project metadata and the Disclosures text live in `src/project-data.tsx`; the page reads Disclosures from there like Barbell does. Route registered in `app.tsx` and `scripts/prerender.js`.

**Tech Stack:** React 18, TypeScript, Tailwind v4, react-helmet-async, Radix Tabs (`@/components/ui/tabs`), Vite SSG prerender.

**Spec:** `docs/superpowers/specs/2026-12-08-traffic-flow-estimator-page-design.md` — read it in full first; it holds the decided copy, calls, page structure and anti-goals.

**Source material (read-only):** `C:\Users\alexa\repos\26-fall-classes\traffic-flow-estimator\reports\report.md` (all numbers come from here) and `...\reports\portfolio-handoff.md`.

## Global Constraints

- Every number on the page must appear in `report.md`. No invented metrics.
- Never write "100%", "99%", or "accuracy" as a headline claim. Main clip is labeled "tuned on".
- Never imply ring buffer, KD-tree, velocity/speed or per-lane counts exist.
- Unexplained errors: outgoing false count = "cause not identified"; urban-road 2223 = "possibly a small camera shift, not confirmed".
- No mention of grades, professor, advisor; no local paths, emails, dev log; no Pexels footage.
- Voice: first person, plain, no em-dash-heavy marketing prose.
- Clips named by ID, no DSLR/phone labels.
- Slug `TrafficFlowEstimator`; repo `https://github.com/julianty/traffic-flow-estimator`; report `https://github.com/julianty/traffic-flow-estimator/blob/main/reports/report.md`.

## Review Focus

There is no unit-test harness for components (Jest runs in Node with no asset mapper), so verification is the prerendered HTML plus a visual pass. Most likely to bite:

1. **Mobile width (<640px):** pipeline card with 6 stages and the 5-column results table must not overflow the viewport — table wraps in `overflow-x-auto`; card uses Barbell's `max-sm:flex-col` pattern. Checked in Task 4.
2. **Dark mode:** report PNGs have white backgrounds; they should sit in bordered frames and stay legible. Checked in Task 4.
3. **SSR/hydration:** anything using `window`/`document` must run only in handlers (as Barbell's `scrollToSection` does) or `npm run build`'s prerender fails. Checked by build in every task.
4. **Home grid:** exactly three pinned cards after the swap; Pomodoro appears only after "Show all". Checked in Task 4.
5. **Anti-goal copy:** banned phrases absent from the rendered HTML. Grep in Task 3.

---

### Task 1: Assets, data entry, route wiring, stub page

**Files:**
- Create: `src/assets/traffic-flow/` (13 files copied from `traffic-flow-estimator/docs/media/`, `errors/*` flattened into the same folder with their names)
- Create: `src/components/traffic-flow-page.tsx` (stub)
- Modify: `src/project-data.tsx` (new entry after Barbell; remove `pinned: true` from Pomodoro Timer)
- Modify: `src/app.tsx` (route), `scripts/prerender.js` (route)

**Interfaces:**
- Produces: `export default function TrafficFlowPage(): JSX.Element` in `traffic-flow-page.tsx`; `projectData` entry with `pageLink: "TrafficFlowEstimator"` and `additionalSections[0].title === "Disclosures"`.

- [ ] **Step 1: Create branch** `git checkout -b traffic-flow-page`
- [ ] **Step 2: Copy assets** — pipeline-demo.gif, pipeline-diagram-thumbs.png, clips-montage.png, grouping-before-after.png, timing-stacked.png, bfs-grid.png, nms-boxes.png, grouping-boxes.png, morphology-grid.png, incoming-1209-split-car-nogroup.png, urban-178-merged.png, urban-471-grouped.png, outgoing-326-specks.png.
- [ ] **Step 3: Add the data entry** — `title: "Traffic Flow Estimator"`, `pinned: true`, `description`: one sentence (classical-CV vehicle counter in C++17 with hand-written BFS labeling, heap NMS, union-find grouping; graded against hand-counted footage), `image`: pipeline-diagram-thumbs.png, `skills`/`technologies`: `["C++17", "OpenCV", "Computer Vision", "Data Structures", "Python"]`, `link: { github: <repo>, live: "" }`, `additionalSections: [{ title: "Disclosures", text }]` where `text` is the spec's Disclosures block verbatim, paragraphs separated by blank lines, each item formatted `Label — body` (the page splits on `" — "`).
- [ ] **Step 4: Stub page** with `<Helmet>` (title `Traffic Flow Estimator — Alexander Julian Ty`, description = data description, canonical/og:url `https://alexanderjulianty.com/projects/TrafficFlowEstimator`, og/twitter tags like Barbell) and an `<h1>`.
- [ ] **Step 5: Register route** `/projects/TrafficFlowEstimator` in `app.tsx` and `prerender.js`.
- [ ] **Step 6: Verify** — `npm run build` succeeds; `grep -c "Traffic Flow Estimator" dist/projects/TrafficFlowEstimator/index.html` ≥ 1; `grep TrafficFlowEstimator dist/sitemap.xml` matches.
- [ ] **Step 7: Commit** `feat: scaffold Traffic Flow Estimator page, assets and route; pin in place of Pomodoro`

### Task 2: Primitives, hero, sections 01–02

**Files:** Modify `src/components/traffic-flow-page.tsx`

**Interfaces:**
- Produces (local to file): `Eyebrow`, `Caption`, `Prose`, `StatusBadge({variant: "ok"|"warn"|"fail"})`, `Expander({summary})`, `PipelineCard`, `StageSection({id, n, chip, title})` — copied from `barbell-cv-page.tsx`, with `StageSection`'s `/ 05` total kept (five sections). `PipelineCard` gains a per-stage `mine: boolean` that renders the circle with accent border/text when true.

- [ ] **Step 1: Copy primitives** from Barbell. Pipeline stages: `MOG2` (Detect, OpenCV), `Morphology` (Clean, OpenCV), `BFS` (Label, mine), `Heap NMS` (Filter, mine), `Union-find` (Group, mine), `Tracker` (Count, mine); all jump to `stage-2`. Card heading: "The pipeline — highlighted stages are mine, click to jump".
- [ ] **Step 2: Hero** per spec: eyebrow, h1, subtitle, 2–3 sentence summary, AI disclosure line linking `#disclosures`, PipelineCard, results row (`ok` "✓ 65/65 — validation", `ok` "✓ 98/98, 1 false count — validation", `warn` "⚠ 23 vs 26 — failure case"), buttons [View on GitHub] [Full report] [Read the write-up ↓ → stage-1], then pipeline-demo.gif with a Caption.
- [ ] **Step 3: 01 Results** (`stage-1`, chip "Results", title "Results"): table columns Clip / Role / Pipeline / Ground truth / False counts / Misses with rows 71/71/0/0 (main, tuned on), 65/65/0/0, 99/98/1/0, 23/26/1/4; wrap in `overflow-x-auto`, mono font, border styling consistent with Barbell cards. Three caveat bullets (spec §01). clips-montage.png with caption.
- [ ] **Step 4: 02 How it works** (`stage-2`): pipeline-diagram-thumbs.png + caption; "Built vs. used" two-column grid (spec lists); Expander "Technical details" with the four teaching diagrams, one-line caption each (morphology 3x3 open / 7x7 close; BFS O(P), matched OpenCV with 0 mismatches; heap NMS IoU 0.5; grouping x-overlap ≥ 0.5, y-gap ≤ 10 px).
- [ ] **Step 5: Verify** `npm run build` and `npm run lint` pass.
- [ ] **Step 6: Commit** `feat: traffic flow page hero, results and pipeline sections`

### Task 3: Sections 03–05, Disclosures, footer

**Files:** Modify `src/components/traffic-flow-page.tsx`

- [ ] **Step 1: 03 Measure, then fix** (`stage-3`): prose per spec; Tabs "Before grouping" (incoming-1209-split-car-nogroup.png) / "After grouping" (grouping-before-after.png); grouping table (clip, false counts before→after, misses before→after: 2→0/0→0, 1→0/0→0, 2→1/0→0, 13→1/2→4); stretch-goal paragraph with both reasons.
- [ ] **Step 2: 04 Benchmarks** (`stage-4`): BFS 8–104× faster than label propagation, identical output; heap NMS no faster than selection scan under ~10 blobs/frame, NMS changed result on 2 of 23,454 frames; ~5 ms/frame at half resolution, ~3× real time with `-O2`, MOG2 58%, BFS ~15%, 4K clip ~22 ms/frame; timing-stacked.png. Expander "Full numbers": BFS table (4-conn ms/frame and speedup per clip from report §3.3) and synthetic heap-vs-scan (heap faster from ~100 boxes, 2.57× at 10,000 dense).
- [ ] **Step 3: 05 Where it breaks** (`stage-5`): urban-road undercount explanation; Tabs "Merged in mask" (urban-178) / "Merged by grouping" (urban-471) / "Ghost track" (outgoing-326, "cause not identified").
- [ ] **Step 4: Disclosures** — copy Barbell's block, looking up `pageLink === "TrafficFlowEstimator"`.
- [ ] **Step 5: Footer** — "What Was Built" list; "What I'd Do Next" list (spec's four items); [GitHub] [← All projects].
- [ ] **Step 6: Verify** — `npm run build`, `npm run lint` pass; `grep -E "100%|99%|accuracy|KD-tree" dist/projects/TrafficFlowEstimator/index.html` — any `KD-tree` hit must be in "not built"/"next" context only, and no `100%`/`99%`/headline `accuracy`.
- [ ] **Step 7: Commit** `feat: traffic flow page analysis sections, disclosures and footer`

### Task 4: Visual check

- [ ] **Step 1:** `npm run dev`; open `/projects/TrafficFlowEstimator` in light and dark at desktop and 375px width. Confirm: no horizontal overflow, tabs and expanders work, pipeline card jumps, `#disclosures` link scrolls, images legible.
- [ ] **Step 2:** Open `/`; confirm three pinned cards (Corpore Sano, Barbell CV, Traffic Flow Estimator) and Pomodoro only under "Show all".
- [ ] **Step 3:** Fix anything found; rebuild; commit `fix: traffic flow page layout polish` if changes were made.
- [ ] **Step 4:** Report to the user: copied asset list, any claim the builder was unsure of.
