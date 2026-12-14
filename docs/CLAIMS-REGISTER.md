# Claims register

Every factual claim on the site, where it came from, and whether it is confirmed for publication.

| Claim | Where used | Source | Status |
|---|---|---|---|
| Carbon Project Australia Pty Ltd, ABN 26 638 618 943 | Footer, Company, schema | FY25 R&D registration information form; ASCA pitch submission | Confirmed |
| Registered office 1510 Stumpy Gully Road, Moorooduc VIC 3933 | Footer, schema | ASCA pitch submission | Confirmed |
| Registered with ASIC 2020 | schema foundingDate | FY25 R&D registration information form (21/01/2020) | Confirmed |
| ACES full name "Advanced Computational Engineering Systems" | Hero, footer | Aaron, 11 Dec 2026 | Confirmed |
| Fast models rank, validated solvers sign at full double precision; evidence ledger | ACES Design, MP-X | ACES white paper, Nov 2026, sections 8 and 9 | Confirmed |
| Graded gyroid lattices, level-set material removal, branching manifolds | MP-X | ACES white paper, section 8 | Confirmed as ACES method; MP-X-specific use to confirm |
| MP-X designed from a clean sheet by one operator in 28 days | MP-X, Home | ACES pitch deck plan, 3 Dec 2026 | Owner statement; rig record to attach |
| MP-X scope: airframe, 19–20 kN class engine, FADEC, wiring, auxiliaries | MP-X | ACES pitch deck plan, 3 Dec 2026 | Owner statement |
| MP-X US$5M unit-cost target | MP-X | ACES pitch deck plan, 3 Dec 2026 | Owner statement |
| MP-X linked to large-format printed moulds, AFP layups, printed engine cases | MP-X | ACES pitch deck plan, 3 Dec 2026 | Owner statement |
| MP-X not built or flown; evolving design; conceived weeks before publication | MP-X | Aaron, 11 Dec 2026 | Confirmed |
| MP-X unmanned variant first, possible single-seat private jet later | MP-X | Aaron, 11 Dec 2026 | Confirmed |
| MP-X cleared for publication | MP-X | Aaron, 11 Dec 2026 | Confirmed |
| Tezzelate as first ACES Make product line | ACES Make, Home | Aaron, 11 Dec 2026 | Confirmed |

## /technology/ (added 11 Dec 2026)
- Geometry kernel: ACES's own kernel, written in C, began from LEAP 71's open-source PicoGK and extends it to a broader range of manufactured components. Source: Aaron, 11 Dec 2026. GPU-optimised version stated as in development, not shipped.
- PicoGK credited as Apache-2.0 open source from LEAP 71. Word "proprietary" not used for the kernel.
- OCCT for exact solids: ACES white paper, Nov 2026.
- Gyroid cells characterised in validated flow simulation: white paper, Nov 2026 (rig CFD). No figures published.
- Gallery uses MP-X renders only (cleared by Aaron). Rocket engine renders not added.
- No partner names in the progress log; none confirmed.
- ACES described as a computational engineering model, not a language model: deterministic (same brief, same part), physics solvers sign off, maths not words. Source: Aaron, 11 Dec 2026. No competitor model (e.g. Noyron) or AI vendor named. Kernel wording matches the deck: "Built on open source. The engineering on top is ours." No implied LEAP 71 endorsement.

## Engine videos (added 12 Dec 2026)
- D2 aerospike turntable (home hero), D2 aerospike sectioned (Technology), TJ8 turbojet quarter-section orbit (home, ACES Design). Source: Aaron's ACES project, website-hero/videos, generated 11 Dec 2026; captions from its captions.json. Aaron sent them for the website on 11 Dec, taken as clearance for rocket engine visuals.
- MP-X flow video (M 0.98, 11,000 m ISA, SU2 3-D Euler; figures burned into the video) on /case-studies/mp-x/. Source: Aaron's ACES project, mpx-sf/cfd-video, 11 Dec 2026. Aaron said to add it on 14 Dec 2026.

## Large Physics Model (added 14 Dec 2026)
- ACES runs on a proprietary Large Physics Model: neural operators and physics-informed algorithms trained on data from hundreds of orchestrated open-source solvers; enforces conservation laws, boundary conditions and multi-scale coupling; process physics in the generative loop; predicts multiphysics orders of magnitude faster than conventional solvers. Source: Aaron's executive summary, 14 Dec 2026.
- Process modelling on ACES Make: LPBF/DED melt pool, residual stress, distortion; ceramic lithography curing, shrinkage, sintering; robotic extrusion flow, adhesion, cooling; AFP layup paths, steering, defects. Source: same.
- Not used on the site: "without sacrificing engineering-grade accuracy", "zero-shot generalization across unseen geometries", "every output immediately ready for production", "eliminate build failures", "weeks to seconds". Kept the white paper's rule that validated solvers sign off.
- Six machine classes (ACESGK-M, -H, -T, -S, -K, -R) and 12 proprietary design formulas, mostly closed form. Source: Aaron, 14 Dec 2026, in the raise thread. Solve internals and rocket-wall method left off the site.
