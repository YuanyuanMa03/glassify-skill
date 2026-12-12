const get = (id) => document.getElementById(id);
const zh = (
  new URLSearchParams(location.search).get("lang") || navigator.language
).startsWith("zh");
document.documentElement.lang = zh ? "zh-CN" : "en";
const names = zh
  ? ["桃色晨光", "湖畔晴空", "极光之夜"]
  : ["Peach Horizon", "Glacier Blue", "Northern Lights"];
const radio = Array.from(document.querySelectorAll("[data-time]"));
const layers = Array.from(
  document.querySelectorAll("[data-glassify]"),
  (node) => [node, node.dataset.glassify],
);
const files = ["dawn", "day", "night"];
const landscape = get("landscape");
const ready = () => {
  layers.forEach(([host]) => host.dispatchEvent(new Event("glass-measure")));
};
let active = 0;
function choose(index) {
  active = index;
  for (const [i, button] of radio.entries()) {
    button.tabIndex = index === i ? 0 : -1;
    button.setAttribute("aria-checked", String(index === i));
  }
  const image = files[index];
  const src = window.wallpapers?.[image] || "../site/art/" + image + ".webp";
  get("download").href = src;
  get("download").download = "glassify-" + image + ".webp";
  landscape.src = src;
  get("name").textContent = names[index];
}
landscape.onload = ready;
radio.forEach((button, i) => {
  button.onclick = () => choose(i);
  button.onkeydown = (e) => {
    const next = {
      ArrowRight: i + 1,
      ArrowDown: i + 1,
      ArrowLeft: i - 1,
      ArrowUp: i - 1,
      Home: 0,
      End: 2,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    choose((next + 3) % 3);
    radio[active].focus();
  };
});
get("next").onclick = () => choose((active + 1) % 3);
get("toggle").onclick = () => {
  const plain = get("wall").classList.toggle("plain");
  get("toggle").setAttribute("aria-checked", String(!plain));
  for (const [host, mode] of layers) {
    if (plain) host.removeAttribute("data-glassify");
    else host.dataset.glassify = mode;
  }
  window.Glassify?.refresh();
};
if (zh) {
  radio.forEach(
    (item, i) =>
      (item.querySelector("span").textContent = ["晨曦", "白昼", "夜晚"][i]),
  );
  get("toggle").querySelector("span").textContent = "玻璃";
  get("wall").setAttribute("aria-label", "壁纸演示");
  get("times").setAttribute("aria-label", "选择时段");
  get("download").title = "下载壁纸";
  get("download").setAttribute("aria-label", "下载壁纸");
  get("next").setAttribute("aria-label", "下一张壁纸");
  document.querySelector(".caption small").textContent = "山间光影";
}
choose(0);
