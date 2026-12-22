# Separate input from commitment

Track selected id, focused id, hovered id and pressed pointer independently. A group rule can stay on the chosen collection while an outline identifies the focused item. Keep focus visible when the mouse moves elsewhere. Hover previews must leave selection unchanged.

Use native activation once. Press gives immediate contrast. Release inside confirms, scroll or pointer cancellation clears press. Avoid binding both touchend and click to activation. Provide a visible action for each swipe and keep scrolling available.

For continuous controls bind the painted position and readable value directly to input without tweening. Preserve existing commit semantics. For overlays record the opener and scroll position, respect existing dismissal behavior and restore focus to the opener or nearest surviving logical control.
