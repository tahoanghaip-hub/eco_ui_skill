---
name: echo-ui
description: Refine the visual hierarchy, control states and motion of original web, desktop, Android, mobile and game interfaces only when the user explicitly requests Echo UI.
metadata:
  version: "2.0.0"
---
# Echo UI

Change only presentation and interaction feedback. Preserve navigation contracts, behavior, data, APIs, backend, authentication, business logic, architecture and audio. Use original compositions and authorized assets. Never reproduce a reference game's distinctive layout, branding or characters.

## Choose per surface

Inspect the primary task, frequency, viewport, inputs, host components, graphics budget and accessibility settings. State the treatment and why. Honor a requested level within accessibility limits. Otherwise use Balanced when uncertain.

- **Minimal** for editing, long reading and frequent operations. Use a strong title, static selection rule and immediate press contrast. Keep motion local.
- **Balanced** for libraries, sites and creative tools. Settle a geometric marker and reveal previews inside fixed bounds.
- **Expressive** for menus and discovery. Give signature actions visible spatial movement. Coordinate corner growth, a passing light band and a small label shift. Resolve departures and entrances separately. A color change alone fails. Reduce the treatment inside repeated work.
- System **reduced motion** overrides every preset, including replay. Cancel in flight, show the intended final state immediately and keep static cues.

## Apply and verify

Resolve every link relative to the file containing it. The installed skill is self-contained. Use the host project's components and assets. The optional Playground is independent of this workflow.

Use the control matrix to choose what information to convey. Filter its motion through the selected preset in [motion tokens](assets/motion-tokens.json), then the device budget and system preferences. When a layer is omitted, preserve the static state, activation, focus and selected value. For example, a Minimal tab has an immediate selection rule even with no indicator animation.

1. Set the axis, contrast and illustration crop with [design language](references/design-language.md), [typography](references/typography.md) and [design defaults](assets/design-tokens.json). Keep the host stack and preserve product identity.
2. Assign each control a row in [interaction patterns](references/interaction-patterns.md). Separate focus, target, press and commitment before animating.
3. Pick the correct depth and route in [layers and scenes](references/scenes.md). Compose effects using [motion design](references/motion-design.md) and [timing defaults](assets/motion-tokens.json). All settings here are proposals. Separate observed frames, inferred intent, proposed parameters and unknowns in any reference analysis.
4. Adapt with [responsive design](references/responsive-design.md) and [platform mappings](references/platform-adaptation.md). Check [accessibility](references/accessibility.md) and inspect real intermediate frames at 0/25/50/75/100%, including localized accents. Interrupt transitions with input, focus changes and motion preference changes.
5. Report tests run, remaining limits and a compact event table for changed motion covering before/after, layer/property, duration, delay, easing, cancellation, static alternative and probe.
