# Production performance audit

12 December 2026 · Next.js 16.2.6 · Baseline `0e3814a` compared with the revision introducing this report. Both builds ran locally with the same lockfile.

The first editable photo took **1.88 s**, down from **3.64 s**. A toolbar graphic was the browser’s largest paint candidate at 660 ms on both builds. That metric alone missed the delay in getting pixels onto the canvas.

## Cold visits

Each phone result is the median of three fresh Chromium contexts. The transfer totals include the document, scripts, styles, fonts, media and other completed same-origin requests. The last column is a separate, single Lighthouse 13.3.0 simulated mobile run per build.

| Page | Phone KiB | JS KiB | Measured LCP in ms | Lighthouse LCP in s |
| --- | ---: | ---: | ---: | ---: |
| Overview | 742 → 677 | 397 → 394 | 720 → 732 | 5.4 → 5.0 |
| Screens | 1,627 → 719 | 311 → 308 | 1,508 → 1,024 | 7.5 → 4.9 |
| Photo library | 1,567 → 749 | 407 → 340 | 660 → 660 | 4.5 → 4.2 |
| Examples | 779 → 739 | 439 → 439 | 808 → 812 | 5.7 → 5.6 |
| Button | 451 → 448 | 313 → 311 | 684 → 688 | 3.9 → 3.9 |
| Agent issues | 607 → 480 | 407 → 336 | 656 → 668 | 4.4 → 4.1 |
| Kit | 1,223 → 661 | 393 → 309 | 740 → 696 | 7.7 → 5.0 |
| Framework docs | 603 → 459 | 407 → 318 | 664 → 676 | 4.4 → 3.8 |

The desktop sweep used one fresh context per page across 89 demos, 10 screens, Overview, Examples and Screens. Five pages exceeded 1 MiB before the changes. None exceeded it afterward. The largest remained Photos, down from 3,612 to 981 KiB. Files went from 1,399 to 855 KiB and Lightbox from 1,131 to 588 KiB. The median across routes barely changed. Most of the savings were concentrated in image-heavy pages.

Short-window layout shift was zero. Delaying media separately exposed a subpixel change on Lightbox when the browser learned the resized thumbnails’ rounded dimensions. Reserving space with the thumbnail dimensions fixed it. The Avatar demo intentionally requests a missing file to exercise its fallback.

## What changed and what it costs

- The photo strip uses thumbnails. Three built-in photos use 1,200 px working copies. Export fetches their original 2,560 px files and can be retried without losing edits. This moves network cost to the first export. A cold export needs connectivity and preview pixels can differ slightly from the original. Local imports remain local.
- The gallery lets the browser skip hidden artwork and inactive themes. The kit loads alternate prints when the user opens Segments. Switching themes or choosing a print can start a request.
- Screen views have separate client bundles and still render on the server. Screens no longer automatically request the gallery in the background. In three throttled trips from the gallery, median time to the first photo fell from 2,694 to 1,096 ms. Revisiting it in the same session took 292 ms versus 331 ms. Moving from Photos to Issues took **271 ms versus 162 ms**. Returning to Screens took **226 ms versus 72 ms**. These are costs of fetching on demand. Revisit prefetching if real sessions show frequent sequential browsing.
- Source text and Copy remain available immediately. The open dialog requests build-time syntax markup pinned by SHA-256. A missing or mismatched response leaves plain source readable. Examples dropped from 2,119,020 to 1,252,203 decoded HTML bytes, a smaller 40 KiB difference on the wire. Opening photo code fell from 232 to 72 ms in median Event Timing. Applying the colors can still occupy the main thread for 95 ms afterward.
- After three laps through all ten images the editor kept two decoded bitmaps. The highest observed total including in-flight decodes fell from 13.13 to 4.33 megapixels. The longest animation frame interval during a 30-key Exposure burst went from 50.1 to 33.4 ms in a single run. These samples do not establish sustained frame rate or exclude leaks.
- One sequential local pass verified 93 registry items and 92 source files. Item bodies took 2.5 ms at the median and 5.2 ms at p95. All ten screen sources and 39 syntax digests matched. No CDN, concurrency or internet latency is represented.

## Remaining risks

All eight simulated mobile LCP results exceed the [good threshold of 2.5 seconds](https://web.dev/articles/vitals). Examples still ships 439 KiB of JS and showed 161 ms of measured post-paint blocking work. Its simulated Lighthouse TBT was 40 ms. The sampling windows differ. Shared render-blocking CSS and hydration of below-fold examples are the next profiling targets. Preserve server-rendered controls, early clicks and stable dimensions when experimenting.

The [Lighthouse scores](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring) ranged from 78 to 89 after the changes. Button fell from 88 to 86 with a slower simulated first paint. One run does not establish a trend. Automated accessibility scores were 100 on all eight routes. Field LCP, INP and CLS at the 75th percentile, physical-device thermals and production cache behavior remain unknown.

## Repeat the checks

Use a clean worktree per revision with the same Node, Bun, browser and lockfile. Install dependencies and build with Bun. Start each build on a separate loopback port. Run timings serially. The regression suite uses the production build and checks requests, source fidelity, fallback behavior, export retries and decoded HTML budgets.

```sh
bun install --frozen-lockfile
bun run build
bun run start --hostname 127.0.0.1 --port 3232

# In another terminal
export TEST_BASE_URL=http://127.0.0.1:3232
bun run test:ui tests/performance.spec.ts tests/mobile-shell.spec.ts tests/reference-screens.spec.ts --browser all
bun run test:ui
lighthouse "$TEST_BASE_URL/screens/photos" --only-categories=performance,accessibility --chrome-flags="--headless --disable-extensions" --output=json --output-path=photos.json --save-assets
```

Use 1366 × 900 unthrottled for desktop. For the phone use 390 × 844, touch, DPR 2, CDP 4× CPU slowdown, 75 ms latency, 500,000 B/s down and 125,000 B/s up. Read navigation and resource transferSize 300 ms after load on desktop and 700 ms on mobile, waiting first for the editor canvas to draw. Sample the next animation frame after its backing width exceeds 300 px. Sum long-task time beyond 50 ms for tasks starting after FCP. Use separate local-network touch runs at 4× CPU for Event Timing and record the maximum interaction duration over each action plus 720 ms. Lighthouse uses its own slower model with 150 ms RTT, 1,638 Kbps and 4× CPU. Compare like profiles only.
