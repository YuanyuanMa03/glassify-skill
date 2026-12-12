import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const dest = "skills/glassify/assets/browser";
const read = (path) => readFileSync(path, "utf8");
const licenses = [
  "Glassify • https://github.com/YuanyuanMa03/glassify-skill",
  read("LICENSE"),
  "Liquid Glass UI • https://github.com/bilalgursen/liquid-glass",
  read("skills/glassify/assets/liquid-glass/LICENSE"),
  ...["react", "react-dom", "scheduler"].map(
    (name) => name + "\n" + read("node_modules/" + name + "/LICENSE"),
  ),
];
writeFileSync(dest + "/NOTICE.txt", licenses.join("\n"));
await build({
  entryPoints: ["src/browser.jsx"],
  outfile: dest + "/glassify.js",
  globalName: "Glassify",
  bundle: true,
  loader: { ".css": "text" },
  minify: true,
  jsx: "automatic",
  target: "es2022",
  format: "iife",
  banner: {
    js: "/*!\n" + licenses.join("\n") + "\n*/",
  },
});

// Produce a self-contained file for the release. All sources come from this repository.
const data = (filename, type) =>
  "data:" + type + ";base64," + readFileSync(filename).toString("base64");
const themes = Object.fromEntries(
  ["dawn", "day", "night"].map((name) => [
    name,
    data("site/art/" + name + ".webp", "image/webp"),
  ]),
);
const standalone = read("examples/index.html")
  .replace("../site/drop.svg", data("site/drop.svg", "image/svg+xml"))
  .replace("../site/art/dawn.webp", themes.dawn)
  .replace(
    'href="demo.css"',
    'href="' + data("examples/demo.css", "text/css") + '"',
  )
  .replace(
    "../skills/glassify/assets/browser/glassify.js",
    data(dest + "/glassify.js", "text/javascript"),
  )
  .replace(
    'src="demo.js"',
    'src="' + data("examples/demo.js", "text/javascript") + '"',
  )
  .replace(
    "</head>",
    "<script>window.wallpapers=" + JSON.stringify(themes) + "</script></head>",
  )
  .replace('href="../site/art/dawn.webp"', 'href="#"');
mkdirSync("dist", { recursive: true });
writeFileSync("dist/Glassify.html", standalone);
