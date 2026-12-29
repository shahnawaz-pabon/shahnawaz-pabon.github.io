import React from "react";

import LottieAnimation from "../LottieAnimation";
import animation from "./animation.json";
import "./own-chat-logo.css";

/** The frame where the mascot sits upright with its eyes open. */
const UPRIGHT_FRAME = 60;

/**
 * Own Chat's animated logo: a speech bubble that floats, blinks and looks
 * around. Plays one cycle each time it comes into view.
 *
 * The data is exported from `src/features/motion/animations.ts` in the own-chat
 * repo. It keeps that project's brand colours in both themes on purpose, so its
 * layers have no `lottie-*` classes.
 */
export default function OwnChatLogo() {
  return (
    <LottieAnimation
      animationData={animation}
      loop={false}
      stillFrame={UPRIGHT_FRAME}
      playInView
      className="own-chat-logo"
    />
  );
}
