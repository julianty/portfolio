# Traffic Flow Estimator — portfolio page design

**Date:** 2026-12-08
**Sources:** `traffic-flow-estimator/reports/portfolio-handoff.md` (audience, story, caveats, assets) and `report.pdf` / `report.md` (all numbers). Where they disagree on a number, the report wins.

## Intent

Add a project page for the Traffic Flow Estimator: a vehicle-counting pipeline in C++17 that uses classical computer vision. It was an Honors Contract for a data structures course. The readers are hiring managers and engineers skimming a portfolio. The page should take about 2 minutes to read, with optional depth in collapsible panels. It tells four things:
1. You shot the footage and built the ground truth yourself (I-5 overpass, counted by hand frame by frame).
2. You measured first and then fixed: error analysis showed every real error was a split vehicle, which led to union-find grouping.
3. The benchmarking is honest, including a result where the heap made no difference.
4. One clip fails on purpose (urban-road, merged vehicles).

## Goals / non-goals / anti-goals

- **Goals:** match the Barbell CV page's look and structure. Link the public repo and the full report on GitHub. Keep every caveat listed in the handoff.
- **Non-goals:** pulling the Barbell page's building blocks into a shared template. That's deferred until after the content is done. Updating the stale project list in `index.html`'s `<noscript>`. An `og:image`.
- **Anti-goals (a failure even if the page works):**
  - "100% / 99% accurate" headlines.
  - Implying the ring buffer, KD-tree, velocity or per-lane counts exist.
  - Inventing causes for the two unexplained errors.
  - Claiming the pipeline beats modern detectors.
  - Calling it production software or research.
  - Mentioning grades, the professor, or the advisor.
  - Local paths or emails.
  - Raw Pexels footage.
  - Prose heavy with em-dashes or marketing tone.

## Approaches considered

1. **The shared `ProjectPage` template, fed from `project-data.tsx`.** It's the quickest, but it has no tables, captions or collapsible panels, so the results table and the before/after image lose their form.
2. **A new standalone page modeled on `barbell-cv-page.tsx`. Chosen.** It's the same genre (a computer-vision investigation) and fits the shape the handoff asks for. The Barbell building blocks (Eyebrow, Prose, Caption, StatusBadge, Expander, PipelineCard, StageSection) are local to that file, so they get **copied** into the new page for now.
3. Pulling those blocks into a shared module first. Rejected for now: you want the content finished before the template is improved.

## Decisions made with you

- **Style:** option 2 above.
- **Disclosures section:** yes, same format as Barbell (an intro paragraph, then a "→ **Label** — text" list, stored in `additionalSections` in `project-data.tsx`). Text:
  > Claude was used to write most of the supporting code in this project: the tests, benchmarks, grading scripts and figures. I wrote the main loop, data structures, and data flow by hand to develop my understanding of C++ and data structures.
  >
  > Data structures — BFS connected-components labeling, a max-heap for non-max suppression, union-find with path compression and union by rank for fragment grouping, and a nearest-first tracker, all in C++17.
  >
  > Architecture — I planned the pipeline with Claude: which stages it has, what each one is compared against, and what to leave out.
  >
  > Footage & ground truth — I shot the I-5 clips from the overpass, stabilized them, and counted every crossing by hand, frame by frame.
  >
  > AI-assisted — Claude wrote the correctness checks, the brute-force benchmark counterparts, the timing harness, the Python grading and plotting scripts, and helped draft the report and its figures.
- **Why the ring buffer and KD-tree weren't built:** give both reasons. They were scoped as stretch goals, time was limited, and the error analysis found nothing they would fix.
- **Pinning:** pin the Traffic Flow Estimator and unpin Pomodoro Timer, so the home page keeps three pinned projects.

## Calls I made (you can correct these)

- **Slug, route and file:** `/projects/TrafficFlowEstimator`, `src/components/traffic-flow-page.tsx`, assets in `src/assets/traffic-flow/`.
- **Hero text:** eyebrow `Computer Vision · C++17 · Fall 2026`, title "Traffic Flow Estimator", subtitle "Counting Cars with Classical Computer Vision".
- **Results badge row** (in the style of Barbell's status row): `✓ 65/65 — validation`, `✓ 98/98, 1 false count — validation`, `⚠ 23 vs 26 — failure case`. The main clip (71/71) is left out of the badges because the parameters were tuned on it. It does appear in the table, labeled "tuned on".
- **Pipeline card:** MOG2 → Morphology → BFS labeling → NMS (heap) → Grouping (union-find) → Tracker. The stages you built are highlighted with the accent color. Clicking a stage jumps to section 02.
- **Unexplained errors:** the `ucsd-i5-outgoing` false count is "cause not identified". The `urban-road` false count is "possibly a small camera shift, not confirmed".
- **Clip naming:** clips are named, with no DSLR/phone labels, because the report doesn't say which clip came from which camera.
- **Speed:** "about 5 ms/frame at half resolution, roughly 3× real time with an `-O2` build"; the 4K clip takes about 22 ms/frame. Stage shares: MOG2 58%, BFS labeling about 15%.
- **Home-page card image:** `pipeline-diagram-thumbs.png`.
- **Links:** GitHub repo `https://github.com/julianty/traffic-flow-estimator`, and the full report at `.../blob/main/reports/report.md`. The PDF isn't committed, so the link goes to the markdown.

## Page structure

```
HERO      eyebrow · title · subtitle · 2–3 sentence summary · "AI was used… See Disclosures"
          pipeline card · results badge row · [GitHub] [Full report] · pipeline-demo.gif
01 RESULTS           4-clip table (pipeline / ground truth / false counts / misses, role per clip)
                     + caveats: tuned on main clip; same day & spot; one person's count
                     (two ground-truth fixes found while stepping through errors); vertical
                     flow, per-clip count line, half-scale grouping rule. clips-montage.png.
02 HOW IT WORKS      pipeline-diagram-thumbs.png; "Built vs. used" two-column list
                     (mine: BFS labeling, heap NMS, union-find grouping, tracker, main loop;
                     OpenCV: video I/O, MOG2, morphology, resize).
                     ▶ Technical details: bfs-grid, nms-boxes, grouping-boxes, morphology-grid
                     with one-line captions.
03 MEASURE, THEN FIX Graded against hand counts; every real error = one vehicle split in two;
                     added union-find grouping (not in the original plan). Tabs: before / after
                     (grouping-before-after.png, errors/incoming-1209-split-car-nogroup.png).
                     Grouping table (false counts 2→0, 1→0, 2→1; urban 13→1 with misses 2→4).
                     Ring buffer / KD-tree: both reasons, as decided above.
04 BENCHMARKS        BFS vs label propagation: 8–104× faster, identical output.
                     Heap NMS vs selection scan: no faster at <10 blobs/frame; NMS changed the
                     result on 2 of 23,454 frames. Kept in as a safeguard and an exercise.
                     timing-stacked.png. ▶ Full numbers (BFS table; synthetic heap-vs-scan
                     where the heap wins from ~100 boxes, 2.57× at 10,000 dense).
05 WHERE IT BREAKS   urban-road: merged vehicles become one blob and get undercounted.
                     Tabs: merged in mask (urban-178) / merged by grouping (urban-471) /
                     ghost track (outgoing-326, cause not identified).
DISCLOSURES          as above
FOOTER               What was built · What I'd do next (split merged blobs; direction-aware
                     grouping; ring buffer/velocity/per-lane counts; wider evaluation) ·
                     [GitHub] [← All projects]
```

## Wiring

- `src/project-data.tsx`: a new entry (title, description, image, skills/technologies `C++17, OpenCV, Computer Vision, Data Structures, Python`, `pageLink: "TrafficFlowEstimator"`, links, `pinned: true`, Disclosures in `additionalSections`). Remove `pinned` from Pomodoro Timer.
- `src/app.tsx`: add the route. `scripts/prerender.js`: add the route, which also puts it in the sitemap.
- The chatbox context picks the project up from `projectData` automatically.
- **Assets** are copied from `traffic-flow-estimator/docs/media/` (not hotlinked): pipeline-demo.gif, pipeline-diagram-thumbs.png, clips-montage.png, grouping-before-after.png, timing-stacked.png, bfs-grid.png, nms-boxes.png, grouping-boxes.png, morphology-grid.png, errors/incoming-1209-split-car-nogroup.png, errors/urban-178-merged.png, errors/urban-471-grouped.png, errors/outgoing-326-specks.png. grade-incoming-timeline.png is optional; leave it out unless section 01 feels thin.

## Left to the builder

The exact prose, written within the claims above, using only numbers from the report. Image alt text. Responsive details, following Barbell's `max-sm:` patterns. **Verification:** `npm run build` (type-check plus prerender), `npm run lint`, and a visual check in light and dark mode.

## Report back to you when done

The list of copied assets, and any claim the builder wasn't sure about.
