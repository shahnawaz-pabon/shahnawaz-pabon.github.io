import React from "react";

import Icon from "../Icon";
import "./social-links.css";

/** Maps the `icon` names in src/data/config.js to icons in the local set. */
export const ICON_NAMES = {
  github: "github",
  linkedin: "linkedin",
  stackoverflow: "stack-overflow",
  blogger: "blogger",
};

/**
 * Used in the footer, the hero, the About page and the mobile menu. `rel="me"` marks these as
 * profiles belonging to the same person, which is what IndieAuth and several
 * search engines read.
 */
export default function SocialLinks({ socials }) {
  return (
    <ul className="social-links">
      {socials.map((social) => (
        <li key={social.name}>
          <a
            href={social.url}
            target="_blank"
            rel="me noopener noreferrer"
            title={social.name}
          >
            <Icon name={ICON_NAMES[social.icon] || "github"} />
            <span className="visually-hidden">{social.name}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
