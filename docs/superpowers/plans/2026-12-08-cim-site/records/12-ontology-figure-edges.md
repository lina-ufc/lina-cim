# Ontology figure — edge list traced from the thesis

Source: Moreira (2018), fig. 04, p. 67 (PDF page 34, embedded raster 2009 × 2571 px), redrawn
from Beirão (2012, p. 93, fig. 9). Traced 2026-12-10 from the raster: magenta pixel networks,
box contacts, arrowheads, then each crossing checked by eye on zoomed tiles.

Solid line = primary relation, dashed = secondary (caption of fig. 04). `[01]`… = a line that ends
on a system band, not on a class. "Merge" = several sources join one line into one arrowhead.

## Primary (solid)

- CIDADE → AN, UU, RP, ZO, TO, FP; CIDADE → NF (separate line, enters NF from the west)
- AN → SN, AN → TN (one branch); AN → NO (loop on the west)
- SN → SD, TN → SD (merge)
- NO → CR; SD → SC
- UU → BL; BL → BD
- BL ↔ [01] redes (two heads, ends on the band edge)
- BL ↔ BLP (two heads)
- SD → BLP
- ZO → RP; RP → UP; ZO → UP; UP → BLP; BLP → BP
- Bus: BL (stub), UP, BLP, ZO, BD join one line; heads at LU and at UU
- TO → TM; NF → TM; TM → SM; FP → LM
- SC → ST; SC → UF; SC → MA; CR → MA
- BD → FC, with a branch BD → BU
- BP → BU; LU → BU
- SQ → SQm, SQ → SQs (branch); SQm → PSU, SQs → PSU (merge)
- UF → MA; FC → MA

## Secondary (dashed)

- FP → AN
- AN → UU; AN → UP
- ZO → UU; RP → UU; UP → UU; NF → UU
- TO → ZO; TO → FP; SM → ZO
- [01] redes → TM
- BL, BLP and LM → SQ (merge; BL and BLP join with a rounded T)
- UP → PA; SM → PA; SM → LU
- LM → UF (round the outside, under [08])
- [01] redes → ST
- ST → SQ; SQ → PA
- ST, SQ, PA → PSU (merge)
- ST, SQ → FC (merge)
- PSU → MA, PSU → UF (branch)
- BU → FC
- [06] → [07]; [06] → [08] (band to band, on the east)

## Layout decision (owner, 2026-12-10)

Option E5 chosen: circular ring, systems as panels in thesis order 01–08, no CIDADE node (the ring is
the city), bus expanded to node-to-node links, one port per class (side facing the centre, radial
arrival, heads overlap), cross-system links as clamped cubic B-splines through system hubs
(bundling 0.85), system-level links routed outside the ring through the gaps, line colour = source
system from the lina palette. Scratch script: `circular4.py` (mode `spline`) in the session scratchpad.
