# Interruptible choreography

Observed in sampled frames: a new accent, growing corners, split colors on a previous label and artwork returning to brightness. Orientation and visual memory are interpretations. Input latency, exact curves, renderer and trigger boundaries are unknown.

Everything below is proposed. Read timings as duration / delay in ms. E = cubic-bezier(.2,.8,.2,1). The [tokens](../assets/motion-tokens.json) give preset membership and the same curves. A stagger delay is per item. Scene and bars timings include both halves. Use each half's easing separately.

| Effect / trigger | Initial → sequence → final | ms / curve | Cancel or retarget | Reduced | Use / avoid |
|---|---|---|---|---|---|
| Horizontal light sweep / deliberate target | band left outside → cross under ink → outside right | 340/0 linear | remove on leave or activation | solid contrast | backed menu or Return / prose |
| Corner marker / enter | opposing 4 px tips → expand from outside corners → 14 px arms | 260/30 E | clear on exit, resample on reversal | full corners | primary targets / cramped cells |
| Rectangular indicator / commit | scaleX 0 → extend from leading edge → full rule | 200/0 E | snap old off, retarget latest | full rule | tab, radio, checked / momentary navigation |
| RGB separation / leave | clean → opposing cyan and red offsets 3 px → swap 2 px → 1 px → clean | 160/0 steps(4,end) | kill previous trace on next exit or reentry | clean ink | expressive labels / errors, reading, numbers |
| Text displacement / enter | 0 → 6 px inline → hold until exit | 210/0 E | restore at leave, never move hitbox | fixed ink | short titles / paragraphs |
| Press feedback / down | rest → .96 scale → hold until release | 100/0 E | restore on up, cancel or blur | contrast | discrete actions / range track |
| Staggered entrance / mount | each row +16 px down and transparent → rise + fade → aligned | 310/45 × index E | cancel batch on unmount, finish focused item | all visible | first 5 actions / long lists |
| Directional reveal / tab | 18 px toward incoming side → translate + fade → rest | 270/0 E | discard old panel, reverse direction for back | swap | sibling content / deep routes |
| Mask transition / same-scene page | clipped at leading edge → expose across → fully open | 360/0 E | drop old mask on new intent | swap | whole content plane / focused input |
| Background dimming / modal open | transparent → dark scrim at .62 → hold, reverse on close | 220/0 ease-out | continue from visible opacity | fixed scrim | retained parent / primary text |
| Background blur / dense overlay | sharp → 5 px filtered backdrop → hold, reverse on close | 240/0 ease-out | release filter on teardown | dim only | busy art / low GPU budget |
| Panel entrance / show | +32 px down, transparent → rise → solid | 330/0 E | reverse from current position | show | settings or detail / tab |
| Panel exit / dismiss | visible → drop 20 px → transparent, remove | 190/0 ease-in | coalesce repeat close, settle before reopening | hide | overlay / inline edits |
| Scene transition / replace art | vertical cover above → opaque at half, swap once → below | 640/0 ease-in-out | settle latest destination and discard old completion | immediate swap | new world / opening settings |
| Horizontal bars / route variant | staggered-width stripes off left → cover at half → off right | 480/0 ease-in-out | discard prior cover, keep latest route | immediate swap | wide stage / repeated tabs |

## Coordinate by role

For an Expressive menu paint the target immediately, then run sweep underneath, move the label and grow the corners. Keep stable geometry after the light passes. On exit clear the marker first and allow one brief departing trace per group. Cap offsets to available padding. Keep decorative copies hidden from assistive technology. On activation cancel hover paint and dispatch once without waiting for the flourish.

Own one handle per property and use child layers when effects need the same property. Cancel on teardown and on preference changes. Guard completions with a generation or identity check. Never let an animation set selection. Count a change of target during an incomplete wipe as new intent. Preserve contrast at quarter frames. Measure frame gaps and paint bounds on target hardware before retaining blur or long masks.
