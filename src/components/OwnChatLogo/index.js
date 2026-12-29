import React from "react";

import LottieAnimation from "../LottieAnimation";
import animation from "./animation.json";
import "./own-chat-logo.css";

/** The frame where the mascot sits upright with its eyes open. */
const UPRIGHT_FRAME = 60;

/**
 * The name "Own Chat" with its animated logo as the "O": a speech bubble that
 * floats, blinks and looks around while small balls circle it. It loops for as
 * long as it is on screen.
 *
 * The data is `hello` from `src/features/motion/animations.ts` in the own-chat
 * repo. It keeps that project's brand colours in both themes on purpose, so its
 * layers have no `lottie-*` classes.
 *
 * The still picture is that repo's `src/app/icon.svg`, placed where the
 * animation starts. It keeps the "O" in the name until the player arrives, and
 * CSS hides it from then on.
 */
export default function OwnChatLogo() {
  return (
    <span className="own-chat-logo">
      <span className="visually-hidden">Own Chat</span>
      <span className="own-chat-logo__mark" aria-hidden="true">
        <LottieAnimation
          animationData={animation}
          stillFrame={UPRIGHT_FRAME}
          playInView
          className="own-chat-logo__player"
        />
        <svg className="own-chat-logo__still" viewBox="0 0 240 240">
          <defs>
            <linearGradient
              id="own-chat-logo-gradient"
              x1="6"
              y1="8"
              x2="58"
              y2="56"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#ec62b8" />
              <stop offset="0.5" stopColor="#b52fc0" />
              <stop offset="1" stopColor="#6d28d9" />
            </linearGradient>
          </defs>
          <g transform="translate(120 122) rotate(-3) scale(2.63) translate(-32 -30.5)">
            <path
              fill="url(#own-chat-logo-gradient)"
              d="M26 6h12a21 21 0 0 1 21 21v3a21 21 0 0 1-21 21H29L18.5 59.6c-1.6 1.3-3.9.1-3.8-1.9l.5-9.7A21 21 0 0 1 5 30v-3A21 21 0 0 1 26 6Z"
            />
            <rect x="21" y="21" width="7" height="15" rx="3.5" fill="#fff" />
            <rect x="36" y="21" width="7" height="15" rx="3.5" fill="#fff" />
          </g>
        </svg>
      </span>
      <span className="own-chat-logo__text" aria-hidden="true">
        wn Chat
      </span>
    </span>
  );
}
