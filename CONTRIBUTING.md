# Contributing to Glassify

Start with a [reproducible example](https://github.com/YuanyuanMa03/glassify-skill/issues/new/choose) or a small pull request. A plain HTML page with one control is ideal for browser adapter issues. Include the browser and OS, whether WebGL2 is available and whether reduced motion is enabled. Please remove private URLs, keys and user data.

## Run the playground

The repository includes the browser bundle. Open [index.html](index.html) in a browser or serve this folder with `python3 -m http.server 8000 --bind 127.0.0.1` and visit [localhost](http://127.0.0.1:8000/). Use `?lang=zh` for Chinese or `?lang=en` for English.

## Build and test

Use Node 24 to match CI. Run these commands in the repository root.

```sh
npm ci --ignore-scripts
npm test
npm run build
npx playwright install chromium
npm run test:browser
```

With a locally installed Chrome, skip the browser download and run `BROWSER_CHANNEL=chrome npm run test:browser`. The build emits `dist/Glassify.html`. The browser test opens this file offline, exercises the lens with the keyboard and checks the component picker and mobile layouts.

| Change | Source |
| --- | --- |
| Browser adapter | [src/browser.jsx](src/browser.jsx) and [default CSS](skills/glassify/assets/browser/glassify.css) |
| Playground and quick start | [index.html](index.html) and [site/](site/) |
| Standalone scene | [examples/](examples/) |
| Component selection and dependency resolution | [add-react.mjs](skills/glassify/scripts/add-react.mjs) and [tests/](tests/) |
| Instructions for agents | [SKILL.md](skills/glassify/SKILL.md) |

After an adapter change, include the rebuilt `skills/glassify/assets/browser/glassify.js` and any updated notices. CI compares the rebuilt bundle with the committed file. Leave `dist/` out of commits.

Keep the [upstream React kit](skills/glassify/assets/liquid-glass) and its MIT license intact. For a change to the glass engine itself, see [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass).

## Review a visual change

Show the same state before and after the change. Try a narrow viewport, arrow keys, reduced motion, a bright background and a dark one. Check that switching **Glass** off preserves selection, legible text and usable controls. Update the [English](README.md) and [Chinese](README.zh-CN.md) instructions when a public command changes.
