import React from "react";

import LottieAnimation from "../LottieAnimation";
import animation from "./animation.json";
import "./pencil-writing.css";

/**
 * A pencil that writes a short page, for the posts archive. Plays once.
 */
export default function PencilWriting() {
  return (
    <LottieAnimation
      animationData={animation}
      loop={false}
      stillFrame={animation.op - 1}
      media="(min-width: 640px)"
      className="pencil-writing"
    />
  );
}
