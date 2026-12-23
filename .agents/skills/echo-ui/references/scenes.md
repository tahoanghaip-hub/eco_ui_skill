# Layers and route decisions

Order from back to front. (1) Persistent background owns the current scene and focal crop. (2) Decorative stars, contours or grain share its coordinate space. (3) Primary interface owns the current task. (4) Dim/blur plane separates depths. (5) Secondary panel owns its controls. (6) Modal adds its own scrim and a single decision above that panel. (7) Scene transition cover spans the viewport during world changes. Decorative and transition paint ignores input and the accessibility tree. Dismiss overlays before changing worlds.

| Intent | What stays | Sequence |
|---|---|---|
| Open Settings | same art node, crop, route and scroll | remember opener, make parent inert, dim, optionally blur, lift panel and stagger rows, focus inside |
| Close panel | parent and committed values | dismiss topmost depth, reverse panel and scrim, release inert state, restore scroll and focus |
| Switch tab | panel, artwork and tab strip | anchor new rule immediately, reveal sibling in navigation direction |
| Same-background page | art and masthead | change task, mask in new plane and stagger actions, focus heading |
| Different-background page | navigation shell where useful | prepare art, sweep a vertical cover or horizontal bars, swap once at full coverage, reveal and retire cover |
| Open dialog | live underlying panel | dim locally, bring decision into focus, contain Tab and Escape, return to invoking control on dismissal |

Use the same depth rule for gallery detail. Keep filters, selected tab, thumbnail and scroll position. Restore focus without forcing the viewport to the top. If a control disappears, use its nearest surviving logical neighbor. When effects are disabled or motion is reduced, finish the same state and focus transaction synchronously.
