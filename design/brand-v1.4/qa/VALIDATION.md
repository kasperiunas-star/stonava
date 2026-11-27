# QA scope and findings

Verified in Chromium using the actual supplied HTML/CSS/motion JS with local assets embedded as data URLs. Direct browser navigation to localhost was blocked by the environment's administrator policy, so the actual origin/sessionStorage persistence and integration into the owner's React app are not verified. The Node preview server itself responded via curl. This is a prototype and integration package, not the owner's deployed website.

- Desktop stable final transform = none, same 4 DOM piece wrappers throughout, no desktop horizontal overflow at 1672×941.
- Accessible desktop and 390×844 mobile screenshots rendered. No mobile horizontal overflow; mobile menu opens; skip restores the assembled state.
- Reduced-motion preference skips the intro. Normal animation finishes and removes transforms. No JS page errors in the embedded test.
- MP4 1280×720, 24 fps, 5.5 seconds; WebM also encoded. Actual browser frames captured, not a separate invented video.
- All four optional relief solids passed watertight geometry verification before material separation; combined GLB reloaded with eight meshes. These are approximate camera-locked reliefs, not an approved 360-degree model. Blender unavailable, so importer script not executed and no `.blend` file validated.
- Visual checks: original reference logo texture retained; header and CTA readable; intro side-depth approximation is not true 3D; large central symbol is enlarged from reference-native resolution. The reference and accessible background differ; owner should choose in actual site.
- Remaining integration checks: TypeScript/build in actual owner repo, live locale lengths, real links, session storage on served origin, performance/Lighthouse, mobile browser variants and actual site visual review. No claims of passing these.
