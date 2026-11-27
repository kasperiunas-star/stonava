# Motion specification

4.5 seconds, no audio, continuous camera-locked layered scene.

| Time | Behavior |
|---|---|
| 0–0.5 | Dark stone background, usable header, individual pieces start entering. |
| 0.5–1.8 | Four registered layers travel from different directions. Subtle perspective, shadow, projected edge depth. |
| 1.8–2.3 | Heavy pieces ease into exact same registered coordinates, side depth becomes occluded. |
| 2.22–2.85 | Brief bronze highlight. |
| 2.48–3.05 | Wordmark and divider reveal, camera-like scale transitions from symbol center to entire logo center. |
| 3.02–4.10 | Complete lockup moves and scales into its responsive large HERO anchor. Building fades in. |
| 3.60–4.44 | Supporting HTML copy and CTA reveal. |
| 4.50 | Remove transforms and active state, cancel RAF, preserve same four faces, divider and wordmark. |

Every layer is full canvas 740×255, alpha-registered. Do not crop files independently without adjusting transforms and positions. `source/layer-masks.json` contains exact front mask polygons. The shaded moving-side layers are approximations, not physically calculated geometry; they disappear as the approved final silhouette assembles.

The intro uses a bounded image readiness window (700 ms), respects reduced-motion, skips on navigation interaction/focus, supports explicit skip and records playback in sessionStorage when completed/skipped. An unavailable or slow asset falls back to the static state. Browser visibility change finalizes an active intro. Direct origin/session verification is needed in the actual app.

The rendered MP4/WebM files are review material only, with the same browser-rendered timeline and a final 1-second hold. No need to stream video to visitors.
