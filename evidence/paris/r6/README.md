# Paris R6 review evidence

- `locks/` contains 48 desktop frames at the same story times and 1200 × 750 viewport as R5b. `locks.json` records the capture settings and `locks-sheet-1.jpg` through `locks-sheet-6.jpg` collect them into contact sheets.
- `locks-comparison.json` records paired RGB differences against R5b. Of 48 frames, 42 are pixel-identical. The mean absolute channel difference across all 48 frames is 0.000423 on a 0–255 scale. The largest tile mean is 0.006868 at 142 seconds, with the strongest localized change on the resistance slider thumb. The other five differences are localized to the phone’s typing cursor or animated reply dots. The near-black pixel fraction matches R5b for all 48 frames.
- `landing.jpg`, `electric.jpg`, `bits.jpg`, `mobile.jpg`, and `quartz.jpg` are public review stills. `stills.json` records the four main still poses and viewport sizes.
- `slice.mp4` is the 10 fps public review clip. `clip.json` records its scene times, transitions, and scripted controls.
- `cloud.json` contains the three-chapter software-rendered benchmark with eight samples per chapter at 0.25 render scale.
- `fades/` contains before and after circuit fade samples, RGB comparisons, and browser instrumentation traces.
- `review-accuracy.json`, `review-clarity.json`, and `review-visual.json` record the three independent capture reviews.
