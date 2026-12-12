import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(
  new URL("../skills/glassify/scripts/add-react.mjs", import.meta.url),
);
const kit = fileURLToPath(
  new URL("../skills/glassify/assets/liquid-glass/", import.meta.url),
);

function project(t) {
  const cwd = realpathSync(mkdtempSync(join(tmpdir(), "glassify-react-")));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const run = (...args) =>
    spawnSync(process.execPath, [script, ...args], { cwd, encoding: "utf8" });
  const install = (...args) => {
    const result = run("ui", ...args);
    assert.equal(result.status, 0, result.stderr);
    return result.stdout;
  };
  return { cwd, dest: join(cwd, "ui"), run, install };
}

test("requires explicit choices and previews them without touching the project", (t) => {
  const { run, install, cwd } = project(t);
  for (const args of [
    [],
    ["ui"],
    ["ui", "Unknown"],
    ["ui", "--all", "GlassButton"],
  ]) {
    assert.equal(run(...args).status, 1);
  }
  const preview = install("GlassTabs", "GlassButton", "Switch", "--dry-run");
  assert.match(
    preview,
    /@ui-sdk\/core@0\.1\.0-beta\.13 @ui-sdk\/react@0\.1\.0-beta\.13/,
  );
  assert.match(preview, /import \{ Switch \} from "\.\/ui\/controls\/Switch"/);
  assert.deepEqual(readdirSync(cwd), []);
});

test("copies only the requested components, license and transitive imports, including lazy modules", (t) => {
  const { install, dest } = project(t);
  assert.doesNotMatch(install("GlassCard"), /@ui-sdk/);
  assert.deepEqual(readdirSync(dest).sort(), [
    "LICENSE",
    "dom-snapshot.ts",
    "engine.ts",
    "glass-card.tsx",
    "glass-layer.tsx",
  ]);
  install("GlassTabs", "Switch");
  for (const file of [
    "glass-tabs.tsx",
    "glass-lens.tsx",
    "controls/glass/runtime.ts",
    "controls/glass/tokens.ts",
  ]) {
    assert.deepEqual(
      readFileSync(join(dest, file)),
      readFileSync(join(kit, file)),
    );
  }
  assert.equal(existsSync(join(dest, "controls/RangeSlider.tsx")), false);
  assert.match(install("GlassCard", "GlassTabs", "Switch"), /^0 new,/);
});

test("installs the entire kit unchanged", (t) => {
  const { dest, install } = project(t);
  install("--all");
  for (const path of readdirSync(kit, { recursive: true })) {
    const source = join(kit, path);
    if (statSync(source).isFile())
      assert.deepEqual(readFileSync(join(dest, path)), readFileSync(source));
  }
});

test("conflicts are detected before copying any other file", (t) => {
  const { dest, run } = project(t);
  mkdirSync(dest);
  writeFileSync(join(dest, "engine.ts"), "local changes");
  assert.equal(run("ui", "GlassButton").status, 1);
  assert.deepEqual(readdirSync(dest), ["engine.ts"]);
  assert.equal(readFileSync(join(dest, "engine.ts"), "utf8"), "local changes");
});

test(
  "rejects links in parent directories and at the destination",
  { skip: process.platform === "win32" },
  (t) => {
    const { cwd, dest, run } = project(t);
    const other = join(cwd, "other");
    mkdirSync(other);
    mkdirSync(dest);
    symlinkSync(other, join(dest, "controls"));
    assert.equal(run("ui", "Switch").status, 1);
    assert.deepEqual(readdirSync(other), []);
    symlinkSync(join(kit, "engine.ts"), join(dest, "engine.ts"));
    assert.equal(run("ui", "GlassCard").status, 1);
    assert.equal(existsSync(join(dest, "LICENSE")), false);
  },
);
