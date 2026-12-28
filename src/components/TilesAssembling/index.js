import React from "react";

import LottieAnimation from "../LottieAnimation";
import animation from "./animation.json";
import "./tiles-assembling.css";

/**
 * Tiles that assemble into a small bento grid with a featured one, like the
 * projects page itself. Plays once.
 */
export default function TilesAssembling() {
  return (
    <LottieAnimation
      animationData={animation}
      loop={false}
      stillFrame={animation.op - 1}
      media="(min-width: 640px)"
      className="tiles-assembling"
    />
  );
}
