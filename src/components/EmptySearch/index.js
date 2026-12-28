import React from "react";

import LottieAnimation from "../LottieAnimation";
import animation from "./animation.json";
import "./empty-search.css";

/**
 * Shown when no post matches the search: a magnifying glass that looks over an
 * empty page twice, then rests.
 */
export default function EmptySearch({ message }) {
  return (
    <div className="empty-search">
      <LottieAnimation
        animationData={animation}
        loop={1}
        className="empty-search__animation"
      />
      <p className="empty-search__message">{message}</p>
    </div>
  );
}
