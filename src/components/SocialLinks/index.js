import React from "react";

import Icon from "../Icon";
import "./social-links.css";

/** Maps the `icon` names in src/data/config.js to icons in the local set. */
const ICON_NAMES = {
  github: "github",
  linkedin: "linkedin",
  stackoverflow: "stack-overflow",
  blogger: "blogger",
};

/**
 * Used in the footer and on the contact page. `rel="me"` marks these as
 * profiles belonging to the same person, which is what IndieAuth and several
 * search engines read.
 */
export default function SocialLinks({ socials, withLabels = false }) {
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
            {withLabels ? (
              <span className="social-links__label">{social.name}</span>
            ) : (
              <span className="visually-hidden">{social.name}</span>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
