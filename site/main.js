const $ = (s) => document.querySelector(s);
const url = new URL(location.href);
const zh = (url.searchParams.get("lang") || navigator.language)
  .toLowerCase()
  .startsWith("zh");
const text = (english, chinese) => (zh ? chinese : english);
const repo = "https://github.com/YuanyuanMa03/glassify-skill";
const scriptURL =
  "https://cdn.jsdelivr.net/gh/YuanyuanMa03/glassify-skill@v1.1.0/skills/glassify/assets/browser/glassify.js";
const install = $(".install code").textContent.trim();
if (zh) {
  document.documentElement.lang = "zh-CN";
  document.title = "Glassify · 给 HTML 和 React 加上液态玻璃";
  document
    .querySelectorAll("[data-zh]")
    .forEach((el) => (el.textContent = el.dataset.zh));
  $("iframe").title = $("iframe").dataset.zhTitle;
  $("#lang").textContent = "English";
  $("#lang").lang = "en";
}
const modeInfo = {
  skill: [
    text("Give the skill to your agent", "让编程助手使用 Glassify"),
    text(
      "Run this in your project with Node 22.20+ and select your agent. Then ask it to add glass to your existing controls, keep keyboard shortcuts and check the mobile layout.",
      "在项目根目录使用 Node 22.20 以上版本运行命令，选择你的编程助手。安装后直接让它为现有界面添加玻璃效果，保留快捷键并测试手机布局。",
    ),
    text("Prompt examples ↗", "查看示例提示词 ↗"),
    repo + (zh ? "/blob/main/README.zh-CN.md" : "#try-a-prompt"),
    "Terminal",
    install + " --skill glassify",
  ],
  html: [
    text("Keep your HTML and handlers", "保留原有 HTML 和事件"),
    text(
      "Add the script once, then mark a button, link or panel. The script includes its own styles. For offline use download the browser bundle and use a local path.",
      "引入一次脚本，给按钮、链接或面板添加属性。脚本自带样式。需要离线使用时，下载网页版并改为本地路径。",
    ),
    text("Download browser files ↓", "下载网页版 ↓"),
    repo + "/releases/download/v1.1.0/glassify-browser-v1.1.0.zip",
    "index.html",
    '<script defer src="' +
      scriptURL +
      '"></script>\n\n<button data-glassify="button" style="padding:12px 22px">\n  ' +
      text("Preview", "预览") +
      "\n</button>",
  ],
  react: [
    text("Copy only the source you need", "只复制需要的源码"),
    text(
      "Install Glassify in your project, then run the component installer. It copies dependencies between components and prints the exact imports. Choose additional controls below.",
      "先在项目内安装 Skill，再执行组件安装器。它会复制组件之间的本地依赖，并打印导入语句。下方可以选择更多组件。",
    ),
    text("Select components ↓", "选择组件 ↓"),
    "#kit",
    "Terminal",
    install +
      " -a codex --copy -y\nnode .agents/skills/glassify/scripts/add-react.mjs src/components/liquid-glass GlassCard",
  ],
};
function show(mode) {
  const [title, explain, more, href, filename, code] = modeInfo[mode];
  $("#how").textContent = title;
  $("#explain").textContent = explain;
  $("#more").textContent = more;
  $("#more").href = href;
  $("#filename").textContent = filename;
  $("#snippet").textContent = code;
  document
    .querySelectorAll("[data-mode]")
    .forEach((button) =>
      button.setAttribute("aria-pressed", button.dataset.mode === mode),
    );
}
function linkLanguage() {
  const next = new URL(location.href);
  next.searchParams.set("lang", zh ? "en" : "zh");
  $("#lang").href = next.href;
}
function navigate() {
  const hash = location.hash.slice(1);
  if (Object.hasOwn(modeInfo, hash)) {
    show(hash);
    $("#start").scrollIntoView();
  } else if (!hash || hash === "start") show("skill");
  linkLanguage();
}
document.querySelectorAll("[data-mode]").forEach(
  (button) =>
    (button.onclick = () => {
      const mode = button.dataset.mode;
      history.replaceState(null, "", "#" + mode);
      show(mode);
      linkLanguage();
    }),
);
$(".sub").onclick = () => {
  if (location.hash === "#html") navigate();
};
const example = "examples/index.html?lang=" + (zh ? "zh" : "en");
$("iframe").src = example;
$("figcaption a").href = example;
show("skill");
navigate();
window.addEventListener("hashchange", navigate);
const groups = [
  [
    text("Actions", "操作"),
    "GlassButton",
    "GlassActionButton",
    "GlassButtonGroup",
    "GlassSlideToConfirm",
  ],
  [
    text("Navigation", "导航"),
    "GlassTabs",
    "GlassSelect",
    "GlassMenu",
    "GlassDropdownMenu",
    "GlassPopover",
  ],
  [
    text("Inputs", "输入"),
    "GlassInput",
    "GlassSearch",
    "Switch",
    "Checkbox",
    "RangeSlider",
    "GlassDateReel",
  ],
  [
    text("Surfaces", "界面"),
    "GlassCard",
    "GlassBadge",
    "GlassDialog",
    "GlassAccordion",
    "GlassToaster",
    "sweepPage",
  ],
];
const picked = new Set(["GlassButton", "GlassTabs", "Switch"]);
function plan() {
  const list = [...picked];
  $("#planned").textContent = text(
    list.length + (list.length === 1 ? " component" : " components"),
    "已选 " + list.length + " 个组件",
  );
  $("#command").textContent = list.length
    ? install +
      " --skill glassify -a codex --copy -y\nnode .agents/skills/glassify/scripts/add-react.mjs src/components/liquid-glass " +
      list.join(" ")
    : text("Select a component above.", "请选择组件。");
  $("[data-copy=command]").disabled = !list.length;
}
for (const [label, ...names] of groups) {
  const group = document.createElement("div");
  const title = document.createElement("strong");
  title.textContent = label;
  group.append(title);
  names.forEach((name) => {
    const button = document.createElement("button");
    button.textContent = name;
    button.setAttribute("aria-label", name);
    button.setAttribute("aria-pressed", picked.has(name));
    button.onclick = () => {
      if (picked.has(name)) picked.delete(name);
      else picked.add(name);
      button.setAttribute("aria-pressed", picked.has(name));
      plan();
    };
    group.append(button);
  });
  $("#options").append(group);
}
plan();
let timer;
document.querySelectorAll("[data-copy]").forEach(
  (button) =>
    (button.onclick = async () => {
      const copy = button.dataset.copy;
      const content = copy === "install" ? install : $("#" + copy).textContent;
      try {
        await navigator.clipboard.writeText(content);
        clearTimeout(timer);
        $("#notice").textContent = text(
          "Copied to clipboard",
          "已复制到剪贴板",
        );
        timer = setTimeout(() => ($("#notice").textContent = ""), 1800);
      } catch {
        $("#manual").value = content;
        $("dialog").showModal();
        $("#manual").select();
      }
    }),
);
$(".install").setAttribute(
  "aria-label",
  text("Copy install command", "复制安装命令"),
);
