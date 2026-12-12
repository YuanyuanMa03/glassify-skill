import { build } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";

const dest = "skills/glassify/assets/browser";
const read = (path) => readFileSync(path, "utf8");
const licenses = [
  "Glassify • https://github.com/YuanyuanMa03/glassify",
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
  minify: true,
  jsx: "automatic",
  target: "es2022",
  format: "iife",
  banner: {
    js: "/*! Glassify + Liquid Glass UI + React | MIT | see NOTICE.txt */",
  },
});
