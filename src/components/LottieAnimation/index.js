import React, { useEffect, useRef } from "react";

import "./lottie.css";

/**
 * Wrapper around a Lottie animation.
 *
 * `lottie-web` touches `document` the moment it is imported, which is what
 * broke `gatsby build`: the module was pulled into the server-side render
 * bundle, so rendering the 404 page threw
 * `ReferenceError: document is not defined` and no HTML was ever produced.
 *
 * Loading it through a dynamic `import()` inside an effect keeps it in a
 * client-only chunk that the server never evaluates.
 *
 * `media` is an optional media query. When it does not match, the library is
 * never fetched — for an animation that CSS hides on small screens, so phones
 * do not download a player for something they will not show.
 *
 * `loop` takes `false`, `true`, or the number of repeats. `stillFrame` is the
 * frame shown with reduced motion; set it when the first frame is empty, as in
 * an animation that draws itself.
 *
 * `playInView` waits until the animation is on screen, and plays it again each
 * time it comes back into view. Use it below the fold.
 *
 * Animations made for this site give their layers `lottie-*` classes, which
 * lottie.css colours from the design tokens so they follow the theme.
 */
export default function LottieAnimation({
  animationData,
  loop = true,
  className = "",
  label,
  media,
  stillFrame = 0,
  playInView = false,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    if (media && !window.matchMedia(media).matches) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation = null;
    let observer = null;
    let isCancelled = false;

    import("lottie-web")
      .then(({ default: lottie }) => {
        // The effect may have been cleaned up while the chunk was loading.
        if (isCancelled) return;

        animation = lottie.loadAnimation({
          container,
          renderer: "svg",
          loop,
          autoplay: !playInView && !reducedMotion.matches,
          animationData,
        });

        if (reducedMotion.matches) {
          animation.addEventListener("DOMLoaded", () => {
            animation.goToAndStop(stillFrame, true);
          });
        } else if (playInView) {
          observer = new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) {
                // `stop` also resets the loop count, so it replays in full.
                animation.stop();
                animation.play();
              } else {
                animation.pause();
              }
            },
            { threshold: 0.4 },
          );
          observer.observe(container);
        }
      })
      .catch(() => {
        // A missing animation is cosmetic; leave the container empty.
      });

    return () => {
      isCancelled = true;
      if (observer) observer.disconnect();
      if (animation) animation.destroy();
    };
  }, [animationData, loop, media, stillFrame, playInView]);

  return (
    <div
      ref={containerRef}
      className={`lottie ${className}`.trim()}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
    />
  );
}
