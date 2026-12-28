import React from "react";

import LottieAnimation from "../LottieAnimation";
import animation from "./animation.json";
import "./commit-graph.css";

/**
 * A small commit graph that draws itself once: a branch leaves the main line
 * and is merged back. It introduces the timeline on /experience/.
 */
export default function CommitGraph() {
  return (
    <LottieAnimation
      animationData={animation}
      loop={false}
      stillFrame={animation.op - 1}
      className="commit-graph"
    />
  );
}
