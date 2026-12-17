# Fastest CSV Dedupe Sprint in Node

[![make.fun](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/emasinves0-commits/csv-dedupe-sprint-23c99a96/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/emasinves0-commits/csv-dedupe-sprint-23c99a96/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Entry for the [Fastest CSV Dedupe Sprint in Node](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96) bounty on make.fun: one short Node program, `main.mjs`, that reads `/input/<id>.in` and writes the deduplicated CSV to `/output/<id>.out`.

## The program

`main.ts` writes the entry program to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), validating the sealed 1–1000 character gate. The program itself:

- Discovers the `.in` file in `/input`, derives `<id>`, writes `/output/<id>.out`.
- One read, one `Set` pass, one write — no dependencies, no streaming machinery, no per-line callbacks, no manual scanning loop.
- Rows compared as whole lines, byte for byte: nothing is trimmed, parsed or rewritten, so the header stays byte-identical. The header is row 0 of an insertion-ordered `Set`, so it prints once, unchanged, and any later copy of it is a duplicate.
- Exactly one trailing newline is dropped (it terminates the last row, it is not an extra empty row), while a real empty row is kept once. First occurrence wins, original order preserved, every output line ends with a newline.

## Verification

Correctness: 10 cases (duplicates, header-only, missing trailing newline, trailing empty line, interior empty row, CRLF preserved, unicode, header repeated as data, quoted commas) pass under both Node and Bun; the entry writer's output is byte-identical to the program text under both runtimes.

Benchmark (1M rows, 28.3 MB, 50% duplicates, median of 7, Node): the `[...new Set(split)]` core runs ~615 ms vs ~731 ms for the naive `split` + `has`/`add` baseline and ~705 ms for a hand-rolled `indexOf` scan; a Buffer/latin1 byte-scan variant measured ~1302 ms and was rejected. Deterministic output on every run.
