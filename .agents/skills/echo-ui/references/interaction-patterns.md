# Control states

Keep committed id/value, focused id, hover target and pressed pointer independent. The columns below describe visual output. "Clear" removes only temporary paint. "Ring" means an outward focus-visible outline independent of hover. Disabled controls ignore pointer and key activation, suppress effects and retain committed information in legible muted ink. Use native semantics or the host's equivalent.

| Control | Idle | Hover enter | Hover stable | Pressed | Activated | Selected | Hover exit | Focus | Disabled |
|---|---|---|---|---|---|---|---|---|---|
| Main menu | backed label | grow corners + sweep | frame, offset label | compress face | start route once | none | clear + brief RGB | ring + frame | mute plate |
| Navigation | plain link | slide rule in | underline | deepen rule | follow route | no hover latch, separate current-page cue | clear | ring | remove action |
| Secondary | quiet label | sweep | small corners | darken face | perform once | none | clear | ring | mute ink |
| Back | arrow + label | pull arrow toward origin | offset arrow | compress | pop one level | none | reset arrow | ring | mute arrow |
| Toggle | track + on/off | outline track | halo | compress thumb | invert once | thumb at endpoint + state | clear halo | ring on track | keep endpoint |
| Radio | empty circle | outline row | target corners | inset | commit one id | dot + rectangle | clear corners | ring on option | keep dot |
| Checkbox | empty box | emphasize edge | edge | inset | flip checked | tick + rectangle | clear edge | ring on box | keep tick |
| Tab | label | raise rule | temporary corners | deepen ink | reveal related panel | anchored rectangle | clear corners | ring independent of rule | keep current rule |
| Slider | thumb + fill + value | halo thumb | halo | capture drag | track input, release per host | current value always visible | clear halo, keep drag | ring + arrow keys | freeze position + value |
| Image button | cropped art + caption | reveal crop | bright rim | inset image | open detail | none unless a picker | restore crop | ring on tile | mute rim + label |

Use one activation path. Give touch-down and Space/Enter immediate feedback. Release inside confirms through native activation. Clear press on scroll, pointer cancellation, lost capture, blur or teardown. Ignore synthetic touch hover. Provide a visible action for each swipe and keep scrolling available. Never activate on both touchend and click.

Use roving focus for tabs, arrow keys to move and Home/End for boundaries. Associate tabs with panels. Commit immediately for local instant panels, otherwise wait for Enter or Space. A hover preview cannot move the committed rectangle. Bind slider position and readable value directly to input without tweening. Preserve the host's commit semantics.
