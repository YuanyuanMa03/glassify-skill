---
name: glassify
description: Add liquid glass UI and WebGL refraction to existing HTML or React interfaces. Use for glass controls, lens tabs, frosted toolbars, or a liquid glass redesign. 支持给普通网页和 React 项目加液态玻璃、折射按钮与滑动透镜。
---

# Glassify

Read the target's UI and build files. Keep its state, navigation, accessible names and focus behavior. Choose one integration per control. The paths below are relative to this skill folder. Run commands from the target project, setting `SKILL` to this folder's absolute path.

## Existing HTML and static sites

Copy [assets/browser](assets/browser) into an unused public directory, including NOTICE.txt. No client build or CDN is required. For a project that serves the current directory, use the following example.

```sh
test ! -e glassify && cp -R "$SKILL/assets/browser" ./glassify
```

Load the deferred script once. Default styles are built in. For deployments with a strict style policy, place a link to the included `glassify.css` before the app's styles instead of relying on the injected defaults. Use URLs relative to the served page. Apply attributes to existing hosts.

```html
<script defer src="./glassify/glassify.js"></script>
<label data-glassify="surface">Search <input type="search"></label>
<button type="button" data-glassify="button">Preview</button>
<button type="submit" data-glassify="tinted">Save</button>
```

- `surface` is still frosted glass. Use it on a positioned wrapper around a field, or on a compact panel. Give it the app's padding and corner radius. Inputs and images cannot host the canvas.
- `button` reacts to a press and a pull. `tinted` samples the host's solid background color. Set a readable foreground and a visible keyboard focus ring. Set `--glassify-foreground` if a clear material needs a fixed text color on a known backdrop.
- `lens` belongs on a segmented control with one selected descendant. Use `role="radio"` with `aria-checked` or `role="tab"` with `aria-selected`. Keep keyboard navigation and selection in the app. Set `--glassify-selection` for the pill color. Give the checked state its own CSS when the highlight is absent, including reduced motion.
- Keep host elements stable. Write changing button text into a child span so the canvas survives. After inserting or removing hosts, call `window.Glassify?.refresh()`. Before replacing a host's entire contents remove its attribute and refresh, or replace the host as a unit. Prefer native components inside React-owned trees.
- The bundle contains React and the renderer. Use only a few lenses at once. Mark remote image grids, sensitive fields and unrelated subtrees `data-glass-skip` to keep them out of backdrop sampling. A remote image may render normally yet be unavailable to the shader.

For a radio group with a light track, give the selected option its resting background only when the lens supplies no highlight.

```css
[data-glassify="lens"] [aria-checked="true"]:not(:has([data-glass-highlight])) {
  background: white;
  color: #24176a;
}
```

## React 19 and Tailwind CSS 4

Choose a real directory inside the project's Tailwind scan paths. Node 22+ is recommended. Preview the import closure before copying. The helper reads local files, refuses collisions and prints dependency and import hints. It does not install npm packages.

```sh
node "$SKILL/scripts/add-react.mjs" --help
node "$SKILL/scripts/add-react.mjs" src/components/liquid-glass GlassButton GlassTabs --dry-run
node "$SKILL/scripts/add-react.mjs" src/components/liquid-glass GlassButton GlassTabs
```

Import directly from the copied files. Use the repository's package manager for any printed dependencies. Keep the UI SDK packages at the same pinned version. Leave the shipped engine intact and keep its MIT notice. Read the types and examples at the top of the selected file in [the kit](assets/liquid-glass).

| Intent | Export |
| --- | --- |
| Press, submit, show pending state | GlassButton, GlassActionButton |
| Change view or toggle | GlassTabs, Switch, Checkbox |
| Search, select, type | GlassSearch, GlassSelect, GlassInput |
| Card, dialog, notification | GlassCard, GlassDialog, GlassToaster |
| Menu, toolbar, disclosure | GlassMenu, GlassButtonGroup, GlassAccordion |
| Drag, confirm, pick dates | RangeSlider, GlassSlideToConfirm, GlassDateReel |

## Check the result

Inspect an actual touch-width layout and a desktop layout. Use a local image or color behind clear controls to make refraction visible. Check labels on both dark and light parts, keyboard activation and reduced motion. In a WebGL2 browser check for `data-glass-ready` on a visible surface and `data-glass-moving` during a pointer selection. Verify the UI remains usable without WebGL. Describe which parts use real refraction and which rely on CSS.
