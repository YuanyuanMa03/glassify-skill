#!/usr/bin/env node
import {
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, parse, posix, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const source = fileURLToPath(
  new URL("../assets/liquid-glass/", import.meta.url),
);
const usage =
  "node add-react.mjs <component-directory> (GlassButton [GlassTabs ...] | --all) [--dry-run]";

// The bundled snapshot uses named function exports and extensionless, relative TS imports.
// Its index.ts exports only a subset of the UI, so discover and import each file directly.
const files = new Map();
const components = new Map();
for (const path of readdirSync(source, { recursive: true }).sort()) {
  const file = join(source, path);
  if (lstatSync(file).isSymbolicLink())
    throw Error(`Unexpected symlink in kit: ${file}`);
  if (!/\.tsx?$/.test(path) && path !== "LICENSE") continue;
  const name = path.split(sep).join("/");
  const text = readFileSync(file, "utf8");
  files.set(name, text);
  for (const match of text.matchAll(
    /^export function (Glass\w+|Switch|RangeSlider|Checkbox|sweepPage)\b/gm,
  )) {
    components.set(match[1], name);
  }
}

function include(name, selected) {
  if (selected.has(name)) return;
  selected.add(name);
  // Include type-only references and lazy imports such as import('./runtime').
  const imports = /\b(?:from\s+|import\s*(?:\(\s*)?)['"](\.[^'"]+)['"]/g;
  for (const [, spec] of files.get(name).matchAll(imports)) {
    const base = posix.join(posix.dirname(name), spec);
    const dependency = [".ts", ".tsx"]
      .map((ext) => base + ext)
      .find((file) => files.has(file));
    if (!dependency) throw Error(`Missing dependency ${spec} in ${name}`);
    include(dependency, selected);
  }
}

function checkDirectory(directory) {
  let current = parse(directory).root;
  for (const part of directory.slice(current.length).split(sep)) {
    current = join(current, part);
    const entry = lstatSync(current, { throwIfNoEntry: false });
    if (!entry) break;
    if (!entry.isDirectory())
      throw Error(`Expected a directory, not a symlink or file: ${current}`);
  }
}

function main(args) {
  if (args.includes("--help")) {
    console.log(usage, "\n\n" + [...components.keys()].sort().join(" "));
    return;
  }
  const dry = args.includes("--dry-run");
  const [directory, ...names] = args.filter((arg) => arg !== "--dry-run");
  if (!directory || directory.startsWith("-") || !names.length)
    throw Error(usage);
  const all = names.length === 1 && names[0] === "--all";
  const selected = new Set(all ? files.keys() : ["LICENSE"]);
  if (!files.has("LICENSE")) throw Error("Missing kit LICENSE");
  if (!all) {
    for (const name of names) {
      if (!components.has(name))
        throw Error(`Unknown component ${name}. See --help.`);
      include(components.get(name), selected);
    }
  }

  // Check the full plan before creating anything. Exclusive writes protect existing files.
  const target = resolve(directory);
  const pending = [];
  for (const name of selected) {
    const file = join(target, name);
    checkDirectory(dirname(file));
    const entry = lstatSync(file, { throwIfNoEntry: false });
    if (!entry) pending.push(name);
    else if (
      !entry.isFile() ||
      !readFileSync(file).equals(Buffer.from(files.get(name)))
    ) {
      throw Error(`Refusing to replace ${file}`);
    }
  }
  for (const name of pending) {
    const file = join(target, name);
    console.log(`${dry ? "Would add" : "Adding"} ${file}`);
    if (dry) continue;
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, files.get(name), { flag: "wx" });
  }
  console.log(
    `${pending.length} new, ${selected.size - pending.length} unchanged. Requires React 19 and Tailwind CSS v4.`,
  );
  if ([...selected].some((name) => /['"]@ui-sdk\//.test(files.get(name)))) {
    console.log(
      "Required packages (npm example)\nnpm install --save-exact @ui-sdk/core@0.1.0-beta.13 @ui-sdk/react@0.1.0-beta.13",
    );
  }
  console.log("Example imports from a file in your current working directory");
  for (const name of new Set(
    all ? ["GlassButton", "GlassTabs", "Switch"] : names,
  )) {
    const path = relative(process.cwd(), join(target, components.get(name)))
      .split(sep)
      .join("/")
      .replace(/\.tsx?$/, "");
    const spec = path.startsWith("../") ? path : "./" + path;
    console.log(`import { ${name} } from ${JSON.stringify(spec)}`);
  }
}

try {
  main(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
