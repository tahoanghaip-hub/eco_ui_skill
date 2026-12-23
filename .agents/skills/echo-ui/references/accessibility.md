# Acceptance checks

- Check text contrast on actual backdrops including mid-transition. Aim for at least 4.5:1 for normal text and 3:1 for large text and essential indicators. Pair color with shape or text. Keep a visible focus outline clear of clipping.
- Navigate with Tab and reverse Tab, activate with native keys and dismiss where applicable. Check reading order and accessible names. Exclude decorative layers from hit testing and accessibility trees.
- With reduced motion enabled at startup and toggled during motion, cancel active effects, remove delays, sweeps, displacement, trails and flashing. Show stable final states immediately. Avoid flashing at every level.
- Try touch without hover, cancel by scrolling, then tap once. Aim for 44 CSS px web targets. Test 320 CSS px width and 200% text with Vietnamese accents. Verify selection and focus remain distinct under forced colors.
- Sweep and reverse rapidly, then activate mid-transition. Expect one action, no stale marker or duplicated text. Record environment and distinguish emulation from device tests.
