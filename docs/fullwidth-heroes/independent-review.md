## verdict

- **F1 — resolved.** Re-opened the eight replacement desktop/mobile first-viewport captures at the original `round2/home-*` and `round2/slide-{1,2,3}-*` paths, plus all four supplied `*-mobile-full-hero.png` captures. The mobile navigation and playback button occupy two centered rows; the full “Продолжить” capsule is visible inside the hero with comfortable side clearance and no collision with copy. Desktop controls retain their original arrangement. The fixed mobile hero is taller than the 844px first viewport, so its playback row is reached by normal scrolling; the supplemental captures show that complete region. Supplied `controls.json` records 24 passing Chromium/WebKit cases at widths 320, 360, 390, 430, 768, and 1440 in paused and playing states, with button bounds and targets checked. Those browser tests were inspected, not independently executed by the reviewer.
- **F2 — resolved.** Inspected the updated DESIGN.md against the final hero CSS and carousel behavior: full-width desktop scenes, unbounded-width mobile 4:3 media, two centered mobile control rows, reserved control space, 8-second rotation, temporary mouse hover pause, persistent focus/touch/manual pause, explicit resume, and visible-height suspension now match the implementation. The update stays within the changed surface.
- No material regression was identified in the supplied fix evidence. This verdict scores F1 and F2; it is not a fresh whole-site audit. The original review opened all 30 required captures across 12 routes and three carousel states and identified these two material fixes.

## remaining

Clear for the two listed fixes. Preserve the full-width photographic scenes, complete equipment silhouettes, protected monochrome reading regions, existing factual copy and accessory caveats, shared route coverage, and tested explicit playback behavior. The supplied original playback reports contain 17 passing Chromium scenarios and 16 passing WebKit scenarios. Source-image dimensions remain 1942 × 809 and 1448 × 1086; native 4K-source quality was not claimed or assessed.

disposition: ship
