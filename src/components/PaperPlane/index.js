import React from "react";

import LottieAnimation from "../LottieAnimation";
import animation from "./animation.json";
import "./paper-plane.css";

/**
 * A paper plane that flies in with a message, for the contact page. Plays once
 * and ends on a complete picture.
 */
export default function PaperPlane() {
  return (
    <LottieAnimation
      animationData={animation}
      loop={false}
      stillFrame={animation.op - 1}
      media="(min-width: 760px)"
      className="paper-plane"
    />
  );
}
