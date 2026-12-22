# Map to the existing runtime

- Web and Electron: use native buttons, labeled ranges and focus-visible. Gate hover by hover capability and fine pointer. On hybrid devices ignore synthetic touch hover. Cancel WAAPI handles or reverse CSS transitions.
- Mobile web: expose preview information inline. Use active press contrast and single-tap activation. Keep native pan and zoom.
- Desktop: in Qt Quick use FocusScope and HoverHandler with an independent painted Rectangle. Verify Tab, Enter, Escape and DPI scaling.
- Android: use Compose InteractionSource for press and focus, drawBehind for corners and cancellable Animatable for decoration. Respect system motion settings and use 48 dp touch targets.
- Game UI: route pointer and controller focus through the existing navigation system. In Unity use EventSystem, a local mask and CanvasGroup for dimming. Use unscaled time for paused menus. Verify directional return and cancel.

Treat these as mappings, never as dependencies.
