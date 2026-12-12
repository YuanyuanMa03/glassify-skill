// A single detached React root owns only the extra glass layers. Inputs, event
// listeners, keyboard semantics and the application's state stay in the DOM.
import { useEffect, useLayoutEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { createPortal } from "react-dom";
import { GlassLayer } from "../skills/glassify/assets/liquid-glass/glass-layer";
import { GlassLens } from "../skills/glassify/assets/liquid-glass/glass-lens";

import defaults from "../skills/glassify/assets/browser/glassify.css";

// The standalone build also works on pages with no build step or CSS import.
// Keep an explicitly linked stylesheet authoritative for users of v1.0.
if (
  !document.querySelector(
    'link[rel="stylesheet"][href$="glassify.css"], style[data-glassify-defaults]',
  )
) {
  const style = document.createElement("style");
  style.setAttribute("data-glassify-defaults", "");
  if (document.currentScript?.nonce) style.nonce = document.currentScript.nonce;
  style.textContent = defaults;
  document.head.prepend(style);
}

const root = createRoot(document.createDocumentFragment());
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const keys = new WeakMap();
let next = 0;
function keyFor(element) {
  if (!keys.has(element)) keys.set(element, ++next);
  return keys.get(element);
}

function Lens({ host }) {
  const selected = () =>
    host.querySelector(
      '[role="radio"][aria-checked="true"],[role="tab"][aria-selected="true"]',
    );
  const [active, setActive] = useState(selected);
  useEffect(() => {
    const observer = new MutationObserver(() => setActive(selected()));
    observer.observe(host, {
      subtree: true,
      childList: true,
      attributeFilter: ["aria-checked", "aria-selected"],
    });
    setActive(selected());
    return () => observer.disconnect();
  }, [host]);
  return (
    <>
      <GlassLens
        value={active && keyFor(active)}
        orientation={host.getAttribute("aria-orientation") || "horizontal"}
      />
      {active &&
        createPortal(
          <span aria-hidden="true" data-glass-highlight="" />,
          active,
        )}
    </>
  );
}

function Layer({ host, mode }) {
  useLayoutEffect(() => {
    const owned = !host.hasAttribute("data-glass-host");
    host.setAttribute("data-glass-host", "");
    // Both upstream layers expect their own canvas first in the host.
    const canvas = host.lastElementChild;
    if (canvas instanceof HTMLCanvasElement) host.prepend(canvas);
    return () => {
      if (owned) host.removeAttribute("data-glass-host");
    };
  }, [host, mode]);
  const surface = mode === "surface";
  return createPortal(
    mode === "lens" ? (
      <Lens host={host} />
    ) : (
      <GlassLayer
        material={mode === "tinted" ? "tinted" : "clear"}
        swell={!surface}
        pull={!surface}
        tint={surface ? 0.44 : 0.52}
        blur={surface ? 12 : 2}
      />
    ),
    host,
  );
}

export function refresh() {
  const nodes = motion.matches
    ? []
    : [...document.querySelectorAll("[data-glassify]")];
  for (const node of nodes) {
    if (node.hasAttribute("data-glass-host"))
      node.dispatchEvent(new Event("glass-measure"));
  }
  root.render(
    nodes
      .filter(
        (el) =>
          ["button", "surface", "lens", "tinted"].includes(
            el.dataset.glassify,
          ) && !el.matches("input,textarea,select,img,canvas,svg,video"),
      )
      .map((host) => {
        return (
          <Layer key={keyFor(host)} host={host} mode={host.dataset.glassify} />
        );
      }),
  );
}
motion.addEventListener("change", refresh);
if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", refresh, { once: true });
else refresh();
