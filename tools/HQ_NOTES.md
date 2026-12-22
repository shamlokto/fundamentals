# HQ notes (state at pause, 22 November 2026)

Running notes for whoever picks up as HQ. Read with `tools/IMMUNOLOGY.md`, `tools/AUTHORING.md`,
`tools/STYLE.md`, `tools/IMAGES.md` and `tools/RUNPOD.md`.

## Team (Claude Code cloud sessions)

| Role | Session | Branch | Notes |
|---|---|---|---|
| HQ | session_014vzmVSCS42yLCQ96hw56u3 | claude/clever-rubin-c58tq9 | merges to main after vetting |
| Scientist A (builds, polishes) | session_01LUUiQrM5JLDAqu33AzggVF | claude/scientist-a | |
| Scientist B (vets; may build) | session_01LUUiQrKx5WLGphSSQXPb3B | its own | sends findings to the author |
| Artwork | session_01LUUiQnnSAtmy7H6gQGkFUy | claude/sleepy-mccarthy-ja28nj | Grok and Runpod; asks the owner in its own session before spending |
| Software | session_01LUUiQrd4UuY7qAbVtgXPFJ | claude/epic-turing-qv54qj | |
| Historian | session_01LUUiQnwXNN5aDC4tPztY7t | | cannot edit (blocked by its permission checks) |

Scientists 1 and 2 (the original pair) were archived after safety stops on 16 November.

## Rules the owner has set

* Publish each primer only after Scientist B passes it; immunology primers stay out of `tools/access.json`.
* Course codes live in `tools/access.json` (LSM3232, LSM3225, MDG5246); they are a convenience, not security.
* Runpod: one pod at a time, hard kill timer, terminate (delete, not stop) when done, report pod ID and cost.
* Usage: the owner watches the meters; pause when told.

## Immunology series

Pass 1 (textbook level, own words; the owner's Janeway PDF is used only to check facts and must never be
committed or published).

| # | Primer | Slug | State |
|---|---|---|---|
| 1 | Innate instructs adaptive | immuno-innate-adaptive | live, passed |
| 2 | Antigen receptors and genes | immuno-antigen-receptors | live, passed |
| 3 | Antigen presentation | immuno-antigen-presentation | live, passed |
| 4 | Lymphocyte development | immuno-lymphocyte-development | live, passed |
| 5 | T helper subsets | immuno-th-subsets | live, passed |
| 6 | The germinal centre | immuno-germinal-centre | live, passed |
| 7 | Class switching and effector functions | immuno-class-switching | live, passed |
| 8 | Memory and vaccines | immuno-memory-vaccines | live, passed |
| 9 | How IgA is made | immuno-iga-production | passed; new plates being re-vetted |
| 10 | What IgA does | immuno-iga-function | passed; new plates being re-vetted |
| 11 | Antibodies to carbohydrates | immuno-carbohydrate-antibodies | passed; new plates being re-vetted |
| 12 | Gut immunity | immuno-gut-immunity | passed; new plates being re-vetted |
| 13 | Oral vaccines | immuno-oral-vaccines | passed; new plates being re-vetted |
| 14 | The paradigms | immuno-paradigms | passed; new plates being re-vetted |

Primers 9–14 were drafted by HQ on 22 December on the owner's instruction (textbook level only; stop if a
safety check stops a step). No stop occurred. Hub entries are on the branch; publish to main when B passes the new plates (e1a97e1). Pass 2 (research depth) is not started:
the owner asked to stay at textbook level.


Safety: the earlier scientist sessions and one HQ attempt (a paradigms primer and a fungi/protists brief)
were stopped by safeguards. Primers 2–4, written plainly at textbook level, went through. If a step is
stopped, simplify that passage; do not reword the same detail. Support was emailed from the owner's
Gmail (thread with support@anthropic.com, 16 November).

## Final pass (22 November)

Primers 1–8 are live and passed; Scientist B read all eight together for consistency (passed), Scientist A
polished layout on all eight, and Artwork added card and cover pictures for primers 3, 4, 5, 6 and 8 (7 keeps its
emblem by design). (The Th-subsets cover was replaced on 21 December.)
(The germinal-centre label nit was fixed in the polish hour.)

## Polish hour (22 November, 05:50–06:50 UTC)

Owner asked for one more polish of the whole site. Done and vetted by Scientist B:
- Meta description and Open Graph tags on the 28 hand-built decks (tools/meta.py --write). The protected
  shell still shows only "Fundamentals" with noindex, by design.
- Copy-edits: British spellings (organisation, programme), curly apostrophes and quotation marks in plate text
  (straight quotes render back to front in the plate font), hub Immunology line now ends "memory and vaccines"
  (primers 9–14 are not written), prokaryotic-gene blurb, a double space.
- Scientist A: germinal-centre test/return labels on their arrows; PHG colour moved off reserved red in 7
  hand-built decks; modelling plate 2 comparison curve in muted ink; deck runtime (phone controls on their own
  rows, chip keeps focus, link focus ring, modified arrows ignored, Home/End).
- Scientist B round 2: macromolecules writhe label and graded permeability key; motility tumbles in gold.
- By-eye caption-vs-plate checks passed: immunity, antimicrobials, pathogenesis, macromolecules, energy-redox,
  envelope, motility, growth. Not yet read by eye this way: central-metabolism, respiration,
  microscopy-structure, lab-methods, applied-microbiology, microbial-ecology, autotrophy-cycles, pasteur, koch,
  winogradsky.
- The 02:08 publish run failed on a GitHub artifact glitch; the 06:15 run published everything.

Later: hand-built decks carry their own copy of the deck chrome, so the runtime improvements above reach only
generated decks; syncing them is a Software job.

## Open small items


* `tools/base_helpers.js` prediction-table wrap width could be narrowed for all decks.
* Software's new audit checks (text outside its box; labels touching) are merged; the two findings they raised
  (respiration plate 2, stress-biofilms plate 2) are fixed.
* Evolution plate 10 r/m values are banded; exact values need Vos & Didelot 2009, Table 1.

## RUNPOD RETIRED (6 December)

The owner has stopped using Runpod: the Qwen/Wan image and video models lack safeguards. Do not start any pods
or jobs. Future artwork uses mainstream, legitimate tools only, with the owner's approval. The Runpod notes below
and in tools/RUNPOD.md are kept for history only.

Update 7 December: a replacement, "Pod B Studio", is being built. It uses official Qwen-Image and Wan 2.2 only,
pinned by SHA-256, screens every output with a fail-closed safety classifier, keeps outputs in RAM only, logs
everything, caps the budget and auto-stops; Pod A is retired. It is NOT live: start nothing until the owner says it
is ready. Old scripts calling rest.runpod.io/v1 no longer work (v1 retired 16 November). Voices stay on hosted
xAI/Gemini.

## Runpod toolkit update (3 December; retired 6 December)

For the next artwork job only; ask the owner before spending and never leave pods running. The toolkit is
toolkit-2026-12-03.tar.gz in the Drive folder "Runpod ComfyUI toolkit" (README "New on 2026-12-03"; podA/AGENTS.md
§5b, §5d). New, optional, all via Pod A: anatomy check (anatomy.py; FAIL-ANAT in loop/vet), in-place repair of
hands/feet/faces, one image-size setting (or "exact_size": true), drafts mode, and clip chaining (scene.py chain mode,
2–4 clips best), which would allow longer clips. Note: the owner rejected earlier clips for inaccuracy (flagella must
rotate), so any video still needs a scientist check of the motion.

## Covers via Pod B Studio (21 December)

Owner approved $5 for Fundamentals art through the "AI tools development 2.0" session (Pod B Studio, live and
owner-approved). Two covers were made for about $0.15: Th subsets (one naive cell made neutral grey by HQ, five
subsets) and Molecular Cloning (insert spans the gap; right-handed per Scientist B). Candidates are on branch
art/fundamentals-covers. Scientist B passed both; published. About $4.85 of that budget is unused.

## Round-3 science fixes (21 December)
- 1472db8 applies all of Scientist B's round-3 list. fdf87d8 sets evolution r/m from Vos & Didelot 2009 Table 1 (resolved).
- Merged and awaiting vet: Software d86c71c (phone dots, hand-built decks) and Scientist A feadcc4 (17-char wrap).
- PUBLISHED 21 Dec at 6593eb9. A passed fdf87d8. B passed the whole batch after two fixes (12D label on two lines right of the 12D line; Pasteur wide caption says "heating"). Checks and Publish both succeeded.
- Kept: Dehalogenimonas "described 2023" (IJSEM May 2023); thaumarchaeal 3HP/4HB cost stays "fewer" (6 ATP unverified).
- Open, optional: "~" renders like a macron in the italic plate font; consider "≈" in plate strings.
- 22 Dec: the owner's Janeway PDF in Drive is an empty file (0 bytes). Chapter numbers in the footers of primers 9–14 were
  matched to a library contents list, not to the book.
