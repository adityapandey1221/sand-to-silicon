# Fade performance evidence

- `desktop-direction-comparison.json` compares eight before and after samples at the entrance, midpoint (forward and reverse), and exit of two circuit fades. The four PNGs show both midpoint directions at the first fade.
- `desktop-locks/comparison.json` compares eight before and after samples around four circuit fades. The four PNGs show the first fade at 212.35 seconds and its settled scene at 214 seconds.
- `desktop-locks/before-trace.json` and `desktop-locks/after-trace.json` record per-sample copy, allocation, readback, finish, and draw counts at 965 × 555. `native-size-after.json` records the after trace at 2940 × 1666.
