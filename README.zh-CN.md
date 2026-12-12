<div align="center">

# Glassify · 液态玻璃

**给现有的按钮、卡片和标签栏加上真实折射与弹性动效。**

[在线试用](https://yuanyuanma03.github.io/glassify-skill/?lang=zh) · [下载单文件演示](https://github.com/YuanyuanMa03/glassify-skill/releases/download/v1.1.0/Glassify.html) · [English](README.md)

[![拖动透镜，切换晨曦、白昼和极光，开关玻璃效果](site/demo.gif)](https://yuanyuanma03.github.io/glassify-skill/?lang=zh)

</div>

在[壁纸演示](https://yuanyuanma03.github.io/glassify-skill/examples/?lang=zh)里，把「晨曦」拖到「夜晚」，然后关闭右上角的「玻璃」开关，比较同一组控件的变化。下载上面的 HTML 后，断网也能打开和操作。

## 用编程助手安装

在项目目录运行以下命令，选择 Codex、Claude Code 或其他支持 Skill 的编程助手。[skills 命令行](https://github.com/vercel-labs/skills#install-a-skill)需要 Node.js 22.20 或更高版本。

```sh
npx skills add YuanyuanMa03/glassify-skill --skill glassify
```

安装后可以直接发给编程助手。

> 用 Glassify 改造本项目的搜索框和分类切换。保留原来的事件、选中状态和方向键操作，让当前筛选项像玻璃透镜一样滑动。检查 390 像素宽的手机布局，再打开系统的减少动态效果设置复测。

[查看 Skill 内容](skills/glassify/SKILL.md) · [下载 Skill 压缩包](https://github.com/YuanyuanMa03/glassify-skill/releases/download/v1.1.0/glassify-skill-v1.1.0.zip) · [灵感集线上实例](https://ai-creative-atlas.yym290552.workers.dev/?lang=zh)

## 普通网页

把下面的代码存为 `index.html`，打开后按住按钮，向侧面拖动。

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script defer src="https://cdn.jsdelivr.net/gh/YuanyuanMa03/glassify-skill@v1.1.0/skills/glassify/assets/browser/glassify.js"></script>
<body style="display:grid;place-items:center;min-height:100vh;margin:0;background:linear-gradient(120deg,#88b8ff,#ffd2ac)">
  <button data-glassify="button" style="padding:16px 32px;font:600 18px system-ui">
    拖动我
  </button>
</body>
```

浏览器脚本已包含默认样式和 React 运行时。想在自己的服务器上托管，可以把[网页压缩包](https://github.com/YuanyuanMa03/glassify-skill/releases/download/v1.1.0/glassify-browser-v1.1.0.zip)解压到静态资源目录，将脚本地址改为 `./glassify/glassify.js`。

| 属性 | 用在哪 | 效果 |
|---|---|---|
| `data-glassify="button"` | 按钮或链接 | 按下、拉伸、松开回弹 |
| `data-glassify="tinted"` | 有纯色背景的主按钮 | 保留原有底色 |
| `data-glassify="surface"` | 卡片或输入框的外层容器 | 磨砂和边缘折射 |
| `data-glassify="lens"` | 单选组或标签栏 | 可拖动的选中透镜 |

[壁纸示例](examples/index.html)同时用了这四种属性。[交互代码](examples/demo.js)展示了选中状态、焦点和键盘操作怎样配合。

## React 项目

适用于 React 19 和 Tailwind CSS 4。下面的命令将 Skill 安装到当前项目的 Codex 目录，再选装一个玻璃卡片。请让 Tailwind 扫描组件所在目录。

```sh
npx skills add YuanyuanMa03/glassify-skill --skill glassify -a codex --copy -y
node .agents/skills/glassify/scripts/add-react.mjs src/components/liquid-glass GlassCard
```

在 `src/App.tsx` 里使用组件。

```tsx
import { GlassCard } from "./components/liquid-glass/glass-card"

export default function App() {
  return (
    <main className="grid min-h-screen place-items-center bg-linear-to-tr from-sky-300 to-pink-200">
      <GlassCard className="p-8">山间光影</GlassCard>
    </main>
  )
}
```

[从 21 个组件和动效中选择并生成命令](https://yuanyuanma03.github.io/glassify-skill/?lang=zh#kit)。选装脚本会带上本地依赖和许可证，跳过内容相同的文件，发现冲突时停止。使用 `--dry-run` 预览，`--help` 查看名称，或用 `--all` 替代组件名安装全套。若终端打印了 UI SDK 依赖，按提示安装相同版本的两个包。

## 实际接入时

- 输入框请在外层容器上添加属性。修改按钮文字时更新内部的 `span`，保留画布。增删整个控件后调用 `Glassify.refresh()`。
- 给大图列表或敏感表单区域加 `data-glass-skip`，将它们排除在背景采样之外。部分跨域图片能显示在网页上，但无法用于折射。
- 折射使用 WebGL2。关闭 WebGL2 或开启减少动态效果后，网页仍保留 CSS 样式和原交互。可用 `--glassify-foreground` 指定透明玻璃上的文字颜色。
- 普通网页使用脚本版，React 管理的区域推荐用组件版。[构建和测试](CONTRIBUTING.md) · [反馈问题](https://github.com/YuanyuanMa03/glassify-skill/issues/new/choose)

## 作者与许可

HTML 适配、离线选装器、Skill 指令、插画和演示站由 Glassify 提供，采用 [MIT](LICENSE) 许可。WebGL 引擎、着色器、物理动效和 React 组件来自 **Bilal Abdullah Gürşen** 的 [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass)。[组件源码](skills/glassify/assets/liquid-glass)与[固定版本](https://github.com/YuanyuanMa03/liquid-glass/tree/bd3f6213581817b8f376e4183882c1b5e5683b1c/src/components/liquid-glass)保持一致，保留[原始许可证](skills/glassify/assets/liquid-glass/LICENSE)。上游另有 [React Skill](https://github.com/bilalgursen/liquid-glass/tree/main/skills/liquid-glass)。分发时请保留[第三方声明](skills/glassify/assets/browser/NOTICE.txt)。GitHub 图标来自 [Simple Icons](https://simpleicons.org/)，采用 CC0。
