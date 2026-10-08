import React from "react";

import ICONS from "./icons";
import "./icon.css";

/**
 * A single inline SVG icon.
 *
 * This replaces `@fortawesome/react-fontawesome`. Font Awesome pulled in
 * `fontawesome-svg-core` (~90 KB of JavaScript) plus its own ~55 KB
 * stylesheet, which Gatsby inlined into every page, in order to draw the
 * sixteen glyphs below — the rest of its CSS was unused. The glyphs live in
 * `icons.js` as path data, so an icon is now part of the page's own HTML: no
 * dependency, no runtime, and nothing to keep in sync.
 *
 * Icons here are always decorative. Every one sits next to a visible label or
 * inside a control that is labelled some other way (`aria-label`), so the SVG
 * is hidden from assistive tech rather than announced twice. Adding an icon
 * that *is* the only label means giving it a `title` or wrapping it — do not
 * make it the sole accessible name.
 */
export default function Icon({ name, className = "", ...rest }) {
  const icon = ICONS[name];

  if (!icon) return null;

  return (
    <svg
      className={`icon ${className}`.trim()}
      viewBox={icon.viewBox}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path d={icon.d} />
    </svg>
  );
}
