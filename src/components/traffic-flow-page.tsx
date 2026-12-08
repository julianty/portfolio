import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { IconBrandGithub, IconFileText } from "@tabler/icons-react";
import { projectData } from "@/project-data";
import { cn } from "@/lib/utils";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import pipelineDemo from "@/assets/traffic-flow/pipeline-demo.gif";
import pipelineDiagram from "@/assets/traffic-flow/pipeline-diagram-thumbs.png";
import clipsMontage from "@/assets/traffic-flow/clips-montage.png";
import groupingBeforeAfter from "@/assets/traffic-flow/grouping-before-after.png";
import timingStacked from "@/assets/traffic-flow/timing-stacked.png";
import bfsGrid from "@/assets/traffic-flow/bfs-grid.png";
import nmsBoxes from "@/assets/traffic-flow/nms-boxes.png";
import groupingBoxes from "@/assets/traffic-flow/grouping-boxes.png";
import morphologyGrid from "@/assets/traffic-flow/morphology-grid.png";
import splitCarFrame from "@/assets/traffic-flow/incoming-1209-split-car-nogroup.png";
import urbanMerged from "@/assets/traffic-flow/urban-178-merged.png";
import urbanGrouped from "@/assets/traffic-flow/urban-471-grouped.png";
import outgoingSpecks from "@/assets/traffic-flow/outgoing-326-specks.png";

const PAGE_URL = "https://alexanderjulianty.com/projects/TrafficFlowEstimator";
const PAGE_TITLE = "Traffic Flow Estimator — Alexander Julian Ty";
const PAGE_DESCRIPTION =
  "A vehicle counter built with classical computer vision in C++17, with hand-written BFS labeling, heap-based NMS and union-find grouping, graded against footage I shot and counted by hand.";
const REPO_URL = "https://github.com/julianty/traffic-flow-estimator";
const REPORT_URL =
  "https://github.com/julianty/traffic-flow-estimator/blob/main/reports/report.md";

const mono = { fontFamily: "var(--font-mono)" };
const display = {
  fontFamily: "var(--font-display)",
  color: "hsl(var(--primary))",
};

// ── Helpers ───────────────────────────────────────────────────────────────────

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 80;
  window.scrollTo({ top, behavior: "smooth" });
}

// ── Shared primitives (copied from barbell-cv-page.tsx) ───────────────────────

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="mb-5 block text-[11px] font-medium uppercase tracking-[0.14em] text-accent"
      style={mono}
    >
      {children}
    </span>
  );
}

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[13px] leading-[1.7] text-muted-foreground" style={mono}>
      {children}
    </p>
  );
}

function Prose({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`text-[13px] leading-[1.7] text-muted-foreground ${className}`}
      style={mono}
    >
      {children}
    </p>
  );
}

function Strong({ children }: { children: React.ReactNode }) {
  return <strong className="text-foreground">{children}</strong>;
}

type BadgeVariant = "ok" | "warn" | "fail";
const badgeStyles: Record<BadgeVariant, string> = {
  ok: "border-green-200 text-green-700 bg-green-50 dark:border-green-800 dark:text-green-400 dark:bg-green-950/40",
  warn: "border-amber-200 text-amber-700 bg-amber-50 dark:border-amber-800 dark:text-amber-400 dark:bg-amber-950/40",
  fail: "border-red-200 text-red-700 bg-red-50 dark:border-red-800 dark:text-red-400 dark:bg-red-950/40",
};

function StatusBadge({
  variant,
  children,
}: {
  variant: BadgeVariant;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium tracking-[0.015em] ${badgeStyles[variant]}`}
      style={mono}
    >
      {children}
    </span>
  );
}

function Expander({
  summary,
  children,
}: {
  summary: string;
  children: React.ReactNode;
}) {
  return (
    <details className="overflow-hidden rounded-lg border border-border">
      <summary
        className="flex cursor-pointer select-none list-none items-center gap-2 px-4 py-2.5 text-[12px] text-muted-foreground transition-colors hover:bg-accent/5 hover:text-accent [&::-webkit-details-marker]:hidden"
        style={mono}
      >
        <span className="inline-flex h-4 w-4 flex-shrink-0 items-center justify-center text-[9px] leading-none transition-transform [[open]_&]:rotate-90">
          ▶
        </span>
        {summary}
      </summary>
      <div
        className="border-t border-border bg-card p-4 text-[12px] leading-[1.7] text-muted-foreground"
        style={mono}
      >
        {children}
      </div>
    </details>
  );
}

function Figure({
  src,
  alt,
  caption,
  className = "",
}: {
  src: string;
  alt: string;
  caption?: React.ReactNode;
  className?: string;
}) {
  return (
    <figure className={className}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full rounded-lg border border-border"
      />
      {caption && (
        <figcaption className="mt-2">
          <Caption>{caption}</Caption>
        </figcaption>
      )}
    </figure>
  );
}

function DataTable({
  head,
  rows,
  className = "",
}: {
  head: string[];
  rows: React.ReactNode[][];
  className?: string;
}) {
  return (
    <div
      className={`overflow-x-auto rounded-lg border border-border ${className}`}
    >
      <table
        className="w-full border-collapse text-left text-[12px] text-muted-foreground"
        style={mono}
      >
        <thead className="bg-card">
          <tr>
            {head.map((h) => (
              <th
                key={h}
                className="whitespace-nowrap border-b border-border px-3 py-2 text-[10px] font-medium uppercase tracking-[0.08em] text-muted-foreground/80"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-border last:border-b-0">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={cn(
                    "px-3 py-2",
                    j === 0 && "whitespace-nowrap text-foreground"
                  )}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ArrowList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-none">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex items-baseline gap-3 border-b border-border py-2.5 text-[13px] leading-[1.6] text-muted-foreground before:flex-shrink-0 before:font-bold before:text-accent before:content-['→']"
          style={mono}
        >
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

// ── Pipeline card ─────────────────────────────────────────────────────────────

const pipelineStages = [
  { num: "01", cat: "Detect", name: "MOG2", mine: false },
  { num: "02", cat: "Clean", name: "Morphology", mine: false },
  { num: "03", cat: "Label", name: "BFS", mine: true },
  { num: "04", cat: "Filter", name: "Heap NMS", mine: true },
  { num: "05", cat: "Group", name: "Union-find", mine: true },
  { num: "06", cat: "Count", name: "Tracker", mine: true },
];

function PipelineCard() {
  return (
    <div className="mb-5 overflow-hidden rounded-xl border border-border bg-card px-7 pb-5 pt-6">
      <div
        className="mb-4 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.1em] text-muted-foreground/70 after:h-px after:flex-1 after:bg-border after:content-['']"
        style={mono}
      >
        The pipeline — highlighted stages are mine, click to jump
      </div>
      <div className="flex items-start overflow-x-auto pb-1 [scrollbar-width:none] max-sm:flex-col max-sm:overflow-x-visible max-sm:pb-0 [&::-webkit-scrollbar]:hidden">
        {pipelineStages.map((stage, i) => (
          <div
            key={stage.num}
            className="flex items-start max-sm:w-full max-sm:flex-col"
          >
            <button
              onClick={() => scrollToSection("stage-2")}
              className="group flex w-[96px] flex-shrink-0 flex-col items-center gap-2 border-none bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 max-sm:w-full max-sm:flex-row max-sm:items-center max-sm:gap-3 max-sm:py-1"
            >
              <div
                className={cn(
                  "flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full border-2 bg-background transition-all duration-200 group-hover:border-accent group-hover:bg-accent/5 max-sm:h-12 max-sm:w-12",
                  stage.mine ? "border-accent bg-accent/5" : "border-border"
                )}
              >
                <span
                  className={cn(
                    "text-[17px] font-bold leading-none transition-colors duration-200 group-hover:text-accent max-sm:text-[14px]",
                    stage.mine ? "text-accent" : "text-muted-foreground"
                  )}
                  style={mono}
                >
                  {stage.num}
                </span>
              </div>
              <div className="flex flex-col items-center gap-1 max-sm:items-start max-sm:gap-0.5">
                <span
                  className="text-[9px] uppercase tracking-[0.1em] text-muted-foreground/70"
                  style={mono}
                >
                  {stage.cat}
                </span>
                <span
                  className="whitespace-nowrap text-[11px] font-medium text-muted-foreground"
                  style={mono}
                >
                  {stage.name}
                </span>
              </div>
            </button>
            {i < pipelineStages.length - 1 && (
              <>
                <div className="flex min-w-3 flex-1 items-start pt-8 max-sm:hidden">
                  <div className="h-0 w-full border-t-2 border-dashed border-border" />
                </div>
                <div className="hidden max-sm:flex max-sm:w-12 max-sm:flex-shrink-0 max-sm:justify-center max-sm:py-1">
                  <div className="h-5 border-l-2 border-dashed border-border" />
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Stage section wrapper ─────────────────────────────────────────────────────

function StageSection({
  id,
  n,
  chip,
  title,
  children,
}: {
  id: string;
  n: string;
  chip: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="border-t border-border py-[88px] [scroll-margin-top:80px] max-sm:py-[60px]"
    >
      <div className="mx-auto max-w-[860px] px-9 max-sm:px-5">
        <div className="mb-3.5 flex items-center gap-2.5">
          <span
            className="text-[11px] tracking-[0.04em] text-muted-foreground/60"
            style={mono}
          >
            {n} / 05
          </span>
          <span
            className="rounded border border-accent/20 bg-accent/5 px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-accent"
            style={mono}
          >
            {chip}
          </span>
        </div>
        <h2
          className="mb-7 max-w-[22ch] text-[clamp(28px,3.8vw,42px)] font-bold leading-[1.05] tracking-[-0.025em]"
          style={display}
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="mb-4 text-[20px] font-bold tracking-[-0.015em]"
      style={display}
    >
      {children}
    </h3>
  );
}

const primaryButton =
  "inline-flex items-center gap-1.5 rounded-lg bg-primary px-5 py-2.5 text-[12px] font-medium tracking-[0.025em] text-primary-foreground transition-colors duration-150 hover:bg-accent";
const secondaryButton =
  "inline-flex items-center gap-1.5 rounded-lg border border-border bg-transparent px-5 py-2.5 text-[12px] font-medium tracking-[0.025em] text-foreground transition-all duration-150 hover:border-foreground hover:bg-foreground/5";

// ── Page ──────────────────────────────────────────────────────────────────────

export default function TrafficFlowPage() {
  return (
    <>
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
        <meta name="twitter:card" content="summary" />
      </Helmet>

      {/* ── Hero ──────────────────────────────────────────────────────────────── */}
      <section
        id="hero"
        className="pb-[88px] pt-20 max-sm:pb-[60px] max-sm:pt-[52px]"
      >
        <div className="mx-auto max-w-[860px] px-9 max-sm:px-5">
          <Eyebrow>Computer Vision · C++17 · Fall 2026</Eyebrow>

          <h1
            className="mb-2 text-[clamp(48px,7vw,76px)] font-extrabold leading-[0.96] tracking-[-0.035em]"
            style={display}
          >
            Traffic Flow Estimator
          </h1>

          <p
            className="mb-6 text-[clamp(20px,2.8vw,28px)] font-semibold leading-[1.1] tracking-[-0.018em] text-muted-foreground"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Counting Cars with Classical Computer Vision
          </p>

          <Prose className="mb-4">
            A vehicle counter for fixed-camera video, built with classical
            computer vision and no deep learning. OpenCV finds the moving
            pixels. I wrote the rest in C++17: connected-components labeling
            with BFS, heap-based non-max suppression, union-find to merge
            fragments of one vehicle, and a tracker that counts a vehicle when
            it crosses a line.
          </Prose>
          <Prose className="mb-12">
            It was an honors contract for a data structures course, so the goal
            was to build real data structures and measure them. To grade it, I
            shot footage from an I-5 overpass and counted every vehicle by hand,
            frame by frame.
          </Prose>

          <p
            className="mb-12 text-[11px] leading-[1.7] text-muted-foreground/60"
            style={mono}
          >
            AI was used in the development of this project.{" "}
            <a
              href="#disclosures"
              className="underline underline-offset-2 transition-colors hover:text-muted-foreground"
            >
              See Disclosures.
            </a>
          </p>

          <PipelineCard />

          <div className="mb-9 flex flex-wrap items-center gap-2 rounded-lg border border-border bg-card px-4 py-3.5">
            <span
              className="mr-1 flex-shrink-0 text-[10px] uppercase tracking-[0.08em] text-muted-foreground/60"
              style={mono}
            >
              Results
            </span>
            <StatusBadge variant="ok">✓ 65/65 — validation</StatusBadge>
            <StatusBadge variant="ok">
              ✓ 98/98, 1 false count — validation
            </StatusBadge>
            <StatusBadge variant="warn">⚠ 23 vs 26 — failure case</StatusBadge>
          </div>

          <div className="mb-12 flex flex-wrap gap-2.5">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className={primaryButton}
              style={mono}
            >
              <IconBrandGithub size={14} />
              View on GitHub
            </a>
            <a
              href={REPORT_URL}
              target="_blank"
              rel="noreferrer"
              className={secondaryButton}
              style={mono}
            >
              <IconFileText size={14} />
              Full report
            </a>
            <button
              onClick={() => scrollToSection("stage-1")}
              className={secondaryButton}
              style={mono}
            >
              Read the write-up ↓
            </button>
          </div>

          <Figure
            src={pipelineDemo}
            alt="The pipeline running on I-5 footage: video with bounding boxes, track IDs and a red count line beside the cleaned foreground mask"
            caption="The pipeline on I-5 footage. Left: the video with boxes, track IDs and the red count line. Right: the cleaned foreground mask."
          />
        </div>
      </section>

      {/* ── 01 · Results ──────────────────────────────────────────────────────── */}
      <StageSection id="stage-1" n="01" chip="Results" title="Results">
        <Prose className="mb-6">
          I graded the pipeline against my hand counts. A crossing counts as
          matched if the pipeline records it within 15 frames (250 ms at 60 fps)
          of the frame I marked. I tuned the parameters on{" "}
          <Strong>ucsd-i5-incoming</Strong>, then ran the other two I-5 clips
          with no re-tuning. <Strong>urban-road</Strong> is a deliberately hard
          clip.
        </Prose>

        <DataTable
          className="mb-8"
          head={["Clip", "Role", "Pipeline", "Ground truth", "False counts", "Misses"]}
          rows={[
            ["ucsd-i5-incoming", "main (tuned on)", "71", "71", "0", "0"],
            ["ucsd-i5-incoming-2", "validation", "65", "65", "0", "0"],
            ["ucsd-i5-outgoing", "validation", "99", "98", "1", "0"],
            ["urban-road", "failure case", "23", "26", "1", "4"],
          ]}
        />

        <SubHeading>What these numbers don't show</SubHeading>
        <ArrowList
          items={[
            <>
              <Strong>The main clip's perfect score is a fit.</Strong> I tuned
              the parameters on it. The two validation clips, run without
              re-tuning, are the meaningful results.
            </>,
            <>
              <Strong>It doesn't show the pipeline generalizes.</Strong> All
              three I-5 clips were shot the same day from the same spot, so
              time of day, lighting, shadows and traffic don't vary.
            </>,
            <>
              <Strong>The ground truth is one person's count.</Strong> While
              stepping through errors early on, I found two mistakes in my own
              counts (a car I'd missed and a row for a car that wasn't there)
              and corrected them.
            </>,
            <>
              <Strong>It's built for this setup.</Strong> The pipeline assumes
              traffic moves mostly vertically in the frame, uses a count line
              chosen per clip, and its grouping rule is calibrated for
              half-scale processing. It's a course project pipeline, not a
              general product.
            </>,
          ]}
        />

        <Figure
          className="mt-10"
          src={clipsMontage}
          alt="One frame from each of the four clips with its count line in red"
          caption="One frame from each clip with its count line in red. The I-5 clips have clear lanes and well-separated vehicles. In the urban-road frame, two cars overlap at the line."
        />
      </StageSection>

      {/* ── 02 · How it works ─────────────────────────────────────────────────── */}
      <StageSection id="stage-2" n="02" chip="Pipeline" title="How It Works">
        <Prose className="mb-6">
          OpenCV's MOG2 background subtractor marks pixels that differ from the
          background it has learned, and two morphology passes clean the mask:
          a 3x3 open removes specks and a 7x7 close fills cracks. From there
          it's my code. BFS labels each connected blob, an area filter drops
          blobs under 200 pixels, heap-based NMS removes overlapping boxes,
          union-find merges fragments of one vehicle, and a greedy
          nearest-first tracker matches blobs to tracks and counts a vehicle
          when its centroid crosses the line.
        </Prose>

        <Figure
          className="mb-10"
          src={pipelineDiagram}
          alt="Pipeline diagram showing one real frame after each stage, from source video to counted crossings"
          caption="Each stage on one real frame. The silver car on the right splits into two components at labeling and is merged back into one by grouping."
        />

        <SubHeading>What I built vs. what I used</SubHeading>
        <div className="mb-10 grid grid-cols-2 gap-6 max-sm:grid-cols-1">
          <div>
            <Eyebrow>Written by hand · C++17</Eyebrow>
            <ArrowList
              items={[
                "Main loop and data flow",
                "BFS connected-components labeling (queue)",
                "Max-heap and heap-based NMS",
                "Union-find fragment grouping",
                "Nearest-first tracker and line-crossing counter",
                "Brute-force counterparts: label propagation and selection-scan NMS",
              ]}
            />
          </div>
          <div>
            <Eyebrow>Used · OpenCV 5.0</Eyebrow>
            <ArrowList
              items={[
                "Video I/O and resizing",
                "MOG2 background subtraction",
                "Thresholding and morphology",
              ]}
            />
            <div className="mt-6">
              <Eyebrow>AI-assisted</Eyebrow>
              <ArrowList
                items={[
                  <>
                    Correctness checks, benchmark harnesses, grading and plotting
                    scripts.{" "}
                    <a
                      href="#disclosures"
                      className="text-accent underline underline-offset-2 transition-opacity hover:opacity-75"
                    >
                      See Disclosures
                    </a>
                  </>,
                ]}
              />
            </div>
          </div>
        </div>

        <div className="space-y-3 border-t border-border pt-6">
          <Expander summary="Technical details: how each stage works">
            <div className="space-y-8">
              <Figure
                src={morphologyGrid}
                alt="Morphology on a small example mask: open removes specks, close fills a crack"
                caption="Morphology. The 3x3 open removes specks smaller than the kernel; the 7x7 close fills a crack narrower than it. A 9x9 close started merging neighbouring cars, so I stayed at 7x7."
              />
              <Figure
                src={bfsGrid}
                alt="BFS connected-components labeling on a small example mask"
                caption="BFS labeling. The scan finds an unlabeled foreground pixel and floods out from it with a queue, recording area, bounding box and centroid. Each pixel enters the queue once, so it's O(P). It matched OpenCV's connectedComponentsWithStats frame by frame with 0 mismatches."
              />
              <Figure
                src={nmsBoxes}
                alt="Heap-based non-max suppression on four example boxes"
                caption="Heap-based NMS. Boxes pop largest first; a box is kept only if its IoU with every kept box is at most 0.5. Here B overlaps A with IoU 0.57 and is dropped."
              />
              <Figure
                src={groupingBoxes}
                alt="Union-find fragment grouping on four example blobs"
                caption="Fragment grouping. Two blobs are united when their x-extents overlap by at least half the narrower box and the vertical gap is at most 10 px. Union-find uses path compression and union by rank; each group becomes one blob."
              />
            </div>
          </Expander>
        </div>
      </StageSection>

      {/* ── 03 · Measure, then fix ────────────────────────────────────────────── */}
      <StageSection
        id="stage-3"
        n="03"
        chip="Error analysis"
        title="Measure First, Then Fix"
      >
        <div className="mb-8 space-y-4">
          <Prose>
            My original plan had no grouping step. I graded the first working
            pipeline against my hand counts and stepped through every error
            frame by frame. Apart from one false count I couldn't explain,
            every error on the I-5 clips was the same thing:{" "}
            <Strong>one vehicle split into two blobs</Strong>, each with its own
            track, so it was counted twice: a silver car, a truck's ladder
            rack, an SUV's roof rack. Merged
            vehicles and tracking failures didn't show up.
          </Prose>
          <Prose>
            That evidence is what led me to add union-find grouping: merge
            blobs that sit directly above one another, with little vertical
            gap between them, before they reach the tracker.
          </Prose>
        </div>

        <Tabs defaultValue="side-by-side" className="mb-8" style={mono}>
          <TabsList className="w-full">
            <TabsTrigger value="side-by-side" className="flex-1">
              Before vs. after
            </TabsTrigger>
            <TabsTrigger value="mask" className="flex-1">
              Mask view
            </TabsTrigger>
          </TabsList>
          <TabsContent value="side-by-side">
            <Figure
              src={groupingBeforeAfter}
              alt="The same frame without grouping (silver car split into two tracked boxes) and with grouping (one box)"
              caption="The same frame without grouping (left) and with it (right). Without grouping, the silver car on the right is two boxes with two tracks."
            />
          </TabsContent>
          <TabsContent value="mask">
            <Figure
              src={splitCarFrame}
              alt="ucsd-i5-incoming frame 1209 with grouping off: the car at the right is split into two components in the mask"
              caption="ucsd-i5-incoming, frame 1209, grouping off. In the mask (right) the car at the right edge is two components, so two tracks cross the line and it's counted twice."
            />
          </TabsContent>
        </Tabs>

        <DataTable
          className="mb-4"
          head={["Clip", "False counts before → after", "Misses before → after"]}
          rows={[
            ["ucsd-i5-incoming", "2 → 0", "0 → 0"],
            ["ucsd-i5-incoming-2", "1 → 0", "0 → 0"],
            ["ucsd-i5-outgoing", "2 → 1", "0 → 0"],
            ["urban-road", "13 → 1", "2 → 4"],
          ]}
        />
        <Caption>
          Grouping removed every split-vehicle false count. It has a cost on
          urban-road, where it merged two cars in adjacent lanes (see 05).
        </Caption>

        <div className="mt-10 border-t border-border pt-8">
          <SubHeading>What I didn't build, and why</SubHeading>
          <Prose>
            The plan had two stretch goals: a ring buffer of recent positions
            per track, for velocity, and a KD-tree for matching blobs to
            tracks. With limited time, I let the error analysis decide what to
            build, and it found no tracking errors for either one to fix. With
            under 10 blobs per frame, a KD-tree wouldn't speed up matching
            either. So I built grouping, which fixed the errors I could see,
            and left those two unbuilt.
          </Prose>
        </div>
      </StageSection>

      {/* ── 04 · Benchmarks ───────────────────────────────────────────────────── */}
      <StageSection
        id="stage-4"
        n="04"
        chip="Benchmarks"
        title="Benchmarks, Including a Null Result"
      >
        <Prose className="mb-8">
          For the honors contract, I compared my labeling and NMS against
          brute-force counterparts on the same frames, and checked that the
          outputs matched exactly.
        </Prose>

        <div className="mb-8 grid grid-cols-2 gap-6 max-sm:grid-cols-1">
          <div className="rounded-lg border border-border bg-card p-5">
            <StatusBadge variant="ok">BFS vs. label propagation</StatusBadge>
            <Prose className="mt-4">
              Propagation sweeps labels across the whole image until nothing
              changes, so a label that has to travel up or left needs extra
              full passes. BFS visits each foreground pixel once. Across three
              clips, <Strong>BFS was 8 to 104 times faster</Strong>, with
              identical output on every frame.
            </Prose>
          </div>
          <div className="rounded-lg border border-border bg-card p-5">
            <StatusBadge variant="warn">Heap NMS vs. selection scan</StatusBadge>
            <Prose className="mt-4">
              <Strong>The heap was no faster.</Strong> With 1.7 to 8.8 blobs
              per frame on average (at most 18), the scan's O(n²) is a handful
              of comparisons and the heap's bookkeeping isn't repaid. The scan
              was as fast or slightly faster on every clip.
            </Prose>
          </div>
        </div>

        <div className="mb-10 space-y-4">
          <Prose>
            NMS itself barely matters here. It changed the result on{" "}
            <Strong>2 of 23,454 frames</Strong>, most likely because the 7x7
            close fuses fragments before NMS sees them. On synthetic inputs the
            heap does win, from about 100 boxes up, so the O(n log n) vs. O(n²)
            difference is real, just not at this scale. NMS stays in as a cheap
            safeguard. The heap is a data-structure exercise on this problem,
            not a gain, and I'd rather report that than inflate it.
          </Prose>
        </div>

        <SubHeading>Whole-pipeline speed</SubHeading>
        <Prose className="mb-6">
          At half resolution on the 1080p60 I-5 clips, the pipeline takes about
          5 ms per frame with an <Strong>-O2</Strong> build, roughly 3 times
          real time. MOG2 is 58% of that and my BFS labeling about 15%; NMS,
          grouping and tracking together take about 0.01 ms. The 4K urban clip
          takes about 22 ms per frame, below real time for 60 fps. All timings
          come from one Windows laptop.
        </Prose>
        <Figure
          className="mb-10"
          src={timingStacked}
          alt="Stacked bar chart of time per frame by pipeline stage for three clips"
          caption="Time per frame by stage (-O2, half resolution). Blue stages are OpenCV's, orange are mine. The dashed line is the 16.7 ms budget at 60 fps."
        />

        <div className="space-y-3 border-t border-border pt-6">
          <Expander summary="Full numbers">
            <p className="mb-3">
              Labeling, mean ms per frame over every post-warm-up frame, half
              resolution, -O2.
            </p>
            <DataTable
              className="mb-3"
              head={["Clip", "Mask", "BFS (4-conn)", "Propagation (4-conn)", "Speedup 4-conn", "Speedup 8-conn"]}
              rows={[
                ["ucsd-i5-incoming", "960x540", "0.97", "21.4", "21.9×", "10.4×"],
                ["ucsd-i5-outgoing", "960x540", "0.88", "15.5", "17.5×", "8.4×"],
                ["urban-road", "1920x1080", "5.34", "557", "104×", "63×"],
              ]}
            />
            <p className="mb-6">
              urban-road is 4K, so its masks are 4 times the pixels of the
              others, and its cars are close to the camera. Rerun at quarter
              scale so its masks match the others in size, the speedup halves
              (104× to 51×) but stays above the I-5 clips.
            </p>
            <p className="mb-3">
              Heap vs. selection-scan NMS on synthetic boxes, dense 300x300
              canvas, µs per call.
            </p>
            <DataTable
              className="mb-3"
              head={["Boxes", "Kept", "Heap", "Scan", "Scan / heap"]}
              rows={[
                ["10", "10", "0.35", "0.26", "0.76×"],
                ["100", "94", "6.6", "10.1", "1.52×"],
                ["1,000", "732", "1,273", "1,782", "1.40×"],
                ["10,000", "3,310", "40,575", "104,269", "2.57×"],
              ]}
            />
            <p>
              Above 1 means the heap is faster. When most boxes survive (a
              sparse canvas), the shared keep check dominates and the gap
              narrows to about 1.3×. A real frame sits in the range where the
              scan is as fast or faster.
            </p>
          </Expander>
        </div>
      </StageSection>

      {/* ── 05 · Where it breaks ──────────────────────────────────────────────── */}
      <StageSection
        id="stage-5"
        n="05"
        chip="Limits"
        title="Where It Breaks"
      >
        <div className="mb-8 space-y-4">
          <Prose>
            <Strong>urban-road</Strong> is a 4K clip of a city street, with
            cars close to the camera and overlapping in the frame. It's there
            on purpose to show the limit of connected components: when two
            vehicles touch in the mask, they become one blob, one track and one
            count. The pipeline counted 23 against 26, with 4 misses and 1
            false count.
          </Prose>
          <Prose>
            Three of the four misses happen before grouping runs. A smaller
            close kernel might separate some of them but would split more
            vehicles, so it's a trade-off, not a fix. The fourth is the cost of
            my grouping rule, which was sized for vertical traffic.
          </Prose>
        </div>

        <Tabs defaultValue="mask" style={mono}>
          <TabsList className="w-full">
            <TabsTrigger value="mask" className="flex-1">
              Merged in mask
            </TabsTrigger>
            <TabsTrigger value="grouping" className="flex-1">
              Merged by grouping
            </TabsTrigger>
            <TabsTrigger value="ghost" className="flex-1">
              Ghost track
            </TabsTrigger>
          </TabsList>
          <TabsContent value="mask">
            <Figure
              src={urbanMerged}
              alt="urban-road frame 178: a white SUV and a grey car behind it form one connected region in the mask"
              caption="urban-road, frame 178. The white SUV and the grey car behind it are one connected region in the mask, so they get one box and one count. It looks the same with grouping off."
            />
          </TabsContent>
          <TabsContent value="grouping">
            <Figure
              src={urbanGrouped}
              alt="urban-road frame 471: two cars in adjacent lanes united into one box by grouping"
              caption="urban-road, frame 471. With grouping off, these two cars are separate boxes. With it on, their boxes overlap in x by about 0.53 of the narrower width (the rule is 0.5) and are a few pixels apart vertically, so they're united and the crossing is missed."
            />
          </TabsContent>
          <TabsContent value="ghost">
            <Figure
              src={outgoingSpecks}
              alt="ucsd-i5-outgoing frame 326: a cloud of mask specks above the count line becomes a small track"
              caption="ucsd-i5-outgoing, frame 326. A cloud of mask specks on empty pavement becomes a small track that crosses the line: the one false count on this clip. Cause not identified. The urban-road false count is similar: no car on the road, only thin edges in the mask, possibly a small camera shift, not confirmed."
            />
          </TabsContent>
        </Tabs>
      </StageSection>

      {/* ── Disclosures ───────────────────────────────────────────────────────── */}
      {(() => {
        const project = projectData.find(
          (p) => p.pageLink === "TrafficFlowEstimator"
        );
        const disclosures = project?.additionalSections?.find(
          (s) => s.title === "Disclosures"
        );
        if (!disclosures) return null;

        const [intro, ...items] = disclosures.text
          .split(/\n\n/)
          .map((s) => s.trim())
          .filter(Boolean);

        return (
          <section
            id="disclosures"
            className="border-t border-border py-[88px] [scroll-margin-top:80px] max-sm:py-[60px]"
          >
            <div className="mx-auto max-w-[860px] px-9 max-sm:px-5">
              <Eyebrow>Disclosures</Eyebrow>
              <h2
                className="mb-7 text-[clamp(28px,3.8vw,42px)] font-bold leading-[1.05] tracking-[-0.025em]"
                style={display}
              >
                AI Use & Personal Contributions
              </h2>
              <Prose className="mb-8">{intro}</Prose>
              <ul className="list-none">
                {items.map((item) => {
                  const dashIdx = item.indexOf(" — ");
                  const label = dashIdx !== -1 ? item.slice(0, dashIdx) : null;
                  const body = dashIdx !== -1 ? item.slice(dashIdx + 3) : item;
                  return (
                    <li
                      key={label ?? body}
                      className="flex items-baseline gap-3 border-b border-border py-4 text-[13px] leading-[1.7] text-muted-foreground before:flex-shrink-0 before:font-bold before:text-accent before:content-['→']"
                      style={mono}
                    >
                      <span>
                        {label && (
                          <strong className="text-foreground">{label} — </strong>
                        )}
                        {body}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        );
      })()}

      {/* ── Footer ────────────────────────────────────────────────────────────── */}
      <footer className="border-t border-border pb-[88px] pt-16">
        <div className="mx-auto max-w-[860px] px-9 max-sm:px-5">
          <Eyebrow>Summary</Eyebrow>
          <h3
            className="mb-5 text-[28px] font-bold tracking-[-0.018em]"
            style={display}
          >
            What Was Built
          </h3>
          <div className="mb-9">
            <ArrowList
              items={[
                "A C++17 counting pipeline: OpenCV's MOG2 and morphology feeding hand-written BFS labeling, heap NMS, union-find grouping and a nearest-first tracker",
                "Hand-counted ground truth for three I-5 clips I shot myself, plus a deliberate failure case",
                "Brute-force counterparts and benchmarks: BFS 8 to 104 times faster than label propagation; heap NMS no faster at real input sizes",
                "A frame-by-frame error analysis that led to fragment grouping",
              ]}
            />
          </div>
          <Eyebrow>What's next</Eyebrow>
          <h3
            className="mb-5 text-[28px] font-bold tracking-[-0.018em]"
            style={display}
          >
            What I'd Do Next
          </h3>
          <div className="mb-9">
            <ArrowList
              items={[
                "Split merged blobs, with watershed or a track-seeded multi-source BFS, measured against the same ground truth",
                "Make the grouping rule direction-aware and independent of processing scale",
                "Add a per-track ring buffer for velocity, and per-lane counts",
                "Widen the evaluation: a second human counter, other sites and times of day, full resolution",
              ]}
            />
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className={primaryButton}
              style={mono}
            >
              <IconBrandGithub size={14} />
              GitHub
            </a>
            <a
              href={REPORT_URL}
              target="_blank"
              rel="noreferrer"
              className={secondaryButton}
              style={mono}
            >
              <IconFileText size={14} />
              Full report
            </a>
            <Link to="/#projects" className={secondaryButton} style={mono}>
              ← All projects
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
