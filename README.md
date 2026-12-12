# Glassify

[![Glassify. Liquid glass for HTML and React.](examples/preview.jpg)](https://ai-creative-atlas.yym290552.workers.dev/)

**Turn existing controls into liquid glass.** Add one attribute to a button, drag a glass lens across a tab bar, or copy just the React components your project needs.

[Live gallery](https://ai-creative-atlas.yym290552.workers.dev/) · [Agent instructions](skills/glassify/SKILL.md) · [中文说明](#中文说明) · [Upstream components](https://liquidglass.onemorethink.dev)

## Install the skill

```sh
npx skills add YuanyuanMa03/glassify --skill glassify
```

Try this in Codex or another agent that reads SKILL.md.

> Use $glassify on my existing search bar and filters. Keep the URLs, saved items and keyboard shortcuts. Test the moving lens on desktop and the fallback on mobile.

Glassify includes the browser bundle and a local copy of the React kit. After installation the agent can inspect and copy both without fetching a registry. React projects may still need npm dependencies.

## Start with HTML

Copy [the browser directory](skills/glassify/assets/browser) to a public folder named `glassify`, including `NOTICE.txt`. Load the CSS before your own stylesheet. Keep your handlers on the original elements.

```html
<link rel="stylesheet" href="./glassify/glassify.css">
<script defer src="./glassify/glassify.js"></script>
<button type="button" data-glassify="button" style="padding:12px 24px">
  Preview
</button>
```

| Attribute value | Use on | Interaction |
| --- | --- | --- |
| `button` | Button or link | Press, pull and release |
| `tinted` | Main action with a solid background | Glass with the host's color |
| `surface` | Search wrapper or small panel | A refractive edge around a still surface |
| `lens` | Accessible radio group or tab list | Follow the selected option and drag across the choices |

See [examples/index.html](examples/index.html) for a working lens. Open that file locally after cloning this repo. It includes keyboard selection, theme changes and a copy button.

The drop-in bundle embeds React and the Liquid Glass UI renderer. It adds a canvas inside each opted-in host. Preserve that canvas when changing labels. Use `Glassify.refresh()` after replacing whole controls. WebGL2 supplies the refraction. Static CSS keeps controls usable with reduced motion or unavailable WebGL2. The renderer samples nearby DOM, so put `data-glass-skip` on private inputs and remote image grids. Cross-origin images may be excluded from refraction.

## Start with React

Use React 19, Tailwind CSS 4 and a recent Node.js version. Run this from the target project with `SKILL` pointing at the installed `skills/glassify` folder.

```sh
node "$SKILL/scripts/add-react.mjs" src/components/liquid-glass GlassTabs GlassButton Switch --dry-run
node "$SKILL/scripts/add-react.mjs" src/components/liquid-glass GlassTabs GlassButton Switch
```

The helper prints direct imports and any pinned UI SDK packages needed. It copies transitive local imports and their license, skips identical files and stops on conflicts. Use `--help` to list names or replace the names with `--all` to copy the entire kit.

## 中文说明

Glassify 是给现有网页加液态玻璃交互的开源 Skill。安装后可以直接对编程助手说下面这句话。

> 用 $glassify 改造当前网站。搜索框加磨砂玻璃，分类切换用滑动透镜，主按钮保留品牌色。保留原来的点击逻辑和键盘操作，检查手机布局和关闭 WebGL 后的效果。

普通网页可直接使用打包好的 JS 和 CSS。React 项目可以按组件名称离线选装，脚本会列出要复制的文件和需要安装的依赖。点击[灵感集](https://ai-creative-atlas.yym290552.workers.dev/)体验线上效果。

## Rebuild and test

```sh
npm ci
npm run build
npm test
```

The wrapper lives in [src/browser.jsx](src/browser.jsx). The build regenerates the checked-in script and notices in [assets/browser](skills/glassify/assets/browser). The HTML example works without a development server.

## Credits and license

Glassify's browser integration, component installer, examples and instructions are [MIT licensed](LICENSE). The WebGL engine, shaders, motion and React components are **Liquid Glass UI by Bilal Abdullah Gürşen**, distributed under [its original MIT license](skills/glassify/assets/liquid-glass/LICENSE). This release vendors the [unmodified component tree](https://github.com/YuanyuanMa03/liquid-glass/tree/bd3f6213581817b8f376e4183882c1b5e5683b1c/src/components/liquid-glass) from a fork of [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass). Upstream also publishes a [React skill](https://github.com/bilalgursen/liquid-glass/tree/main/skills/liquid-glass). Keep the [browser notices](skills/glassify/assets/browser/NOTICE.txt) when redistributing the bundle.
