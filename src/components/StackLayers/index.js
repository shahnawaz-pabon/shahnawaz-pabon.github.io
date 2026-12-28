import React from "react";

import LottieAnimation from "../LottieAnimation";
import animation from "./animation.json";
import "./stack-layers.css";

/**
 * The layers of a tech stack, breathing gently while small dots of data rise
 * through them. It plays twice whenever it scrolls into view, then rests.
 */
export default function StackLayers() {
  return (
    <LottieAnimation
      animationData={animation}
      loop={1}
      playInView
      stillFrame={0}
      media="(min-width: 760px)"
      className="stack-layers"
    />
  );
}
