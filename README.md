<div align="center">

# Glassify

**Give your existing buttons, panels and tabs real liquid glass.**

[Try the playground](https://yuanyuanma03.github.io/glassify-skill/?lang=en) · [Download the offline demo](https://github.com/YuanyuanMa03/glassify-skill/releases/download/v1.1.0/Glassify.html) · [简体中文](README.zh-CN.md)

[![Drag the glass lens across a mountain lake, change the light and toggle the effect](site/demo.gif)](https://yuanyuanma03.github.io/glassify-skill/?lang=en)

[![Browser and installer tests](https://github.com/YuanyuanMa03/glassify-skill/actions/workflows/check.yml/badge.svg)](https://github.com/YuanyuanMa03/glassify-skill/actions/workflows/check.yml)
[![Latest release](https://img.shields.io/github/v/release/YuanyuanMa03/glassify-skill?color=5846ce)](https://github.com/YuanyuanMa03/glassify-skill/releases/latest)
[![MIT license](https://img.shields.io/badge/license-MIT-23664a)](LICENSE)

</div>

Drag from **Dawn** to **Night** in the [live demo](https://yuanyuanma03.github.io/glassify-skill/examples/?lang=en). Switch **Glass** off to compare the same controls. The [single HTML download](https://github.com/YuanyuanMa03/glassify-skill/releases/download/v1.1.0/Glassify.html) includes the artwork, JavaScript and CSS. Open it offline.

## Install the skill

Run this in your project with [Node 22.20+ and the skills CLI](https://github.com/vercel-labs/skills#install-a-skill). Choose Codex, Claude Code or your preferred agent.

```sh
npx skills add YuanyuanMa03/glassify-skill --skill glassify
```

### Try a prompt

> Use Glassify on the search bar and category filters in this project. Keep my existing handlers, selected state and keyboard navigation. Make the active filter slide like a glass lens. Check the result at 390px and with reduced motion.

| If you want to… | Start here |
| --- | --- |
| Add glass to an existing HTML page | [Paste one script](#use-in-html) |
| Use TypeScript components in React | [Pick components and copy the install commands](https://yuanyuanma03.github.io/glassify-skill/?lang=en#kit) |
| Inspect the skill or install it manually | [SKILL.md](skills/glassify/SKILL.md) · [Skill ZIP](https://github.com/YuanyuanMa03/glassify-skill/releases/download/v1.1.0/glassify-skill-v1.1.0.zip) |
| See a real application | [Awesome AI Showcase](https://ai-creative-atlas.yym290552.workers.dev/?lang=en) · [Source](https://github.com/YuanyuanMa03/awesome-ai-showcase) |

## Use in HTML

Save this as `index.html` and open it. Press the button and pull it sideways.

```html
<!doctype html>
<meta name="viewport" content="width=device-width, initial-scale=1">
<script defer src="https://cdn.jsdelivr.net/gh/YuanyuanMa03/glassify-skill@v1.1.0/skills/glassify/assets/browser/glassify.js"></script>
<body style="display:grid;place-items:center;min-height:100vh;margin:0;background:linear-gradient(120deg,#88b8ff,#ffd2ac)">
  <button data-glassify="button" style="padding:16px 32px;font:600 18px system-ui">
    Pull me
  </button>
</body>
```

The browser bundle includes React and its default CSS. It mounts a canvas inside each opted-in element and preserves your listeners. For self-hosting, unzip the [browser files](https://github.com/YuanyuanMa03/glassify-skill/releases/download/v1.1.0/glassify-browser-v1.1.0.zip) into your public directory and change the script URL to `./glassify/glassify.js`.

| Attribute | Host | What happens |
| --- | --- | --- |
| `data-glassify="button"` | Button or link | Press, pull, release |
| `data-glassify="tinted"` | Action with a solid background | Refraction picks up your brand color |
| `data-glassify="surface"` | Small panel or field wrapper | Frosted body with a refracting rim |
| `data-glassify="lens"` | Radio group or tab list | A draggable lens follows the selection |

The [wallpaper example](examples/index.html) uses all four modes. Its [event handlers](examples/demo.js) keep the checked state, tab order and arrow keys in sync.

## Use in React

For React 19 and Tailwind CSS 4, install the skill in your project and copy just the sources you use. These commands target the project-local Codex directory. Choose an output folder scanned by Tailwind.

```sh
npx skills add YuanyuanMa03/glassify-skill --skill glassify -a codex --copy -y
node .agents/skills/glassify/scripts/add-react.mjs src/components/liquid-glass GlassCard
```

In `src/App.tsx` you can now import the card directly.

```tsx
import { GlassCard } from "./components/liquid-glass/glass-card"

export default function App() {
  return (
    <main className="grid min-h-screen place-items-center bg-linear-to-tr from-sky-300 to-pink-200">
      <GlassCard className="p-8">Alpine light</GlassCard>
    </main>
  )
}
```

[Select from 21 controls and effects](https://yuanyuanma03.github.io/glassify-skill/?lang=en#kit). The helper follows local imports, copies the MIT notice, skips identical files and stops on a conflict. Add `--dry-run` to preview, `--help` to see exports, or use `--all` in place of component names. When the helper prints UI SDK packages, install the exact pair shown with your package manager.

## Integration notes

- Use a wrapper for inputs. Update a child `span` when changing a button label so you keep its canvas. Call `Glassify.refresh()` after adding or removing whole hosts.
- Put `data-glass-skip` on unrelated galleries and sensitive form areas to exclude them from DOM sampling. Cross-origin images can be visible on the page but absent from refraction.
- WebGL2 renders the glass. With reduced motion the HTML adapter keeps the CSS appearance. With WebGL2 unavailable, preserve a readable checked state, focus ring and action color. You can set `--glassify-foreground` on a clear surface to control its text.
- Use the adapter for HTML you control. For React-managed UI, use the copied components. [Read the agent guide](skills/glassify/SKILL.md) for details.

[Report an integration problem](https://github.com/YuanyuanMa03/glassify-skill/issues/new/choose) · [Build and test](CONTRIBUTING.md)

## Credit

Glassify provides the HTML adapter, offline component installer, agent instructions, artwork and playground under [MIT](LICENSE). The WebGL renderer, shaders, springs and React components are [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) by **Bilal Abdullah Gürşen**. The [vendored files](skills/glassify/assets/liquid-glass) match [this snapshot](https://github.com/YuanyuanMa03/liquid-glass/tree/bd3f6213581817b8f376e4183882c1b5e5683b1c/src/components/liquid-glass) and retain the [original license](skills/glassify/assets/liquid-glass/LICENSE). Upstream also maintains a [React skill](https://github.com/bilalgursen/liquid-glass/tree/main/skills/liquid-glass). Keep the [third-party notices](skills/glassify/assets/browser/NOTICE.txt) with redistributions. The GitHub icon is from [Simple Icons](https://simpleicons.org/) (CC0).
