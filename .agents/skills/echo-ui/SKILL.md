---
name: echo-ui
description: Apply expressive typography, geometric state cues and interruptible motion to original web, desktop, Android or game interfaces when explicitly asked for Echo UI.
metadata:
  version: "0.1.0"
---
# Echo UI

## Required boundaries

Change only presentation and interaction feedback. Preserve behavior, navigation contracts, data, backend, APIs, authentication, business logic, architecture and audio. Use original compositions and authorized assets. Never reproduce a reference game's distinctive layout, branding or characters.

## Choose a treatment

Inspect the product type, primary task, repetition rate, existing components and stack, viewport, active inputs, graphics capacity and accessibility settings. State the chosen level and why. Respect an explicit choice within accessibility limits. Otherwise choose per surface:

- **Subtle** for frequent work, editing or sustained reading. Use expressive section titles, a persistent rule and immediate press contrast. Skip trails.
- **Balanced** for general sites, libraries, AI and creative tools. Add a settling corner or preview reveal to deliberate selections.
- **Expressive** for story discovery, art portfolios and game menus. Allow a brief departing mark after dwell and retain an illustrated anchor through scene changes. Drop to Subtle within dense or repeated tasks.

When uncertain start Balanced. Reduce secondary effects first on weak hardware. Reduced motion overrides every level with static equivalents.

## Apply

1. Establish a readable static state. For composition and palette read [design language](references/design-language.md), for text and localization read [typography](references/typography.md). Map [design defaults](assets/design-tokens.json) onto existing product roles as needed.
2. Separate persistent selection from current input using [interaction patterns](references/interaction-patterns.md). For transitions consult [motion design](references/motion-design.md) and optional [timing defaults](assets/motion-tokens.json).
3. For viewport changes use [responsive design](references/responsive-design.md). For runtime-specific choices use [platform adaptation](references/platform-adaptation.md). Keep the host framework.
4. Verify focus, contrast, cancellation and static feedback with [accessibility checks](references/accessibility.md). Report what ran and what remains unverified. For changed motion include a compact event table with before/after state, layer/property, timing, delay, easing, interruption, reduced alternative and test. Distinguish observations from inferred intent and proposed values.
