import { useEffect } from "react";

/**
 * What a reader wants on their clipboard: only the commands of a shell session,
 * without its output and comments, or the whole block for anything else.
 */
const textToCopy = (code) => {
  const commands = [...code.querySelectorAll(".terminal__command")];

  return commands.length > 0
    ? commands.map((command) => command.textContent).join("\n")
    : code.textContent.trimEnd();
};

/**
 * Adds a copy button to the title bar of every terminal window inside
 * `containerRef`. The windows are built by plugins/gatsby-remark-terminal.
 *
 * This replaced a global `onRouteUpdate` hook that appended a button to every
 * `<pre>` on the page, unconditionally, on every navigation — so going back and
 * forth stacked duplicate buttons on the same block. Here the work is scoped to
 * one article, and the buttons are removed again on cleanup.
 */
export default function useCodeCopy(containerRef, contentKey) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof navigator === "undefined") return undefined;

    const buttons = [];

    container.querySelectorAll(".terminal").forEach((terminal) => {
      const bar = terminal.querySelector(".terminal__bar");
      const code = terminal.querySelector("pre code");
      if (!bar || !code) return;

      const button = document.createElement("button");
      button.type = "button";
      button.className = "code-copy";
      button.textContent = "Copy";
      // Announces "Copied" to screen readers.
      button.setAttribute("aria-live", "polite");

      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(textToCopy(code));
          button.textContent = "Copied";
        } catch (error) {
          // Clipboard access needs HTTPS and a user gesture; select the code so
          // the reader can copy it by hand instead of failing silently.
          window.getSelection()?.selectAllChildren(code);
          button.textContent = "Press Ctrl+C";
        }

        window.setTimeout(() => {
          button.textContent = "Copy";
        }, 2000);
      });

      bar.appendChild(button);
      buttons.push(button);
    });

    return () => buttons.forEach((button) => button.remove());
  }, [containerRef, contentKey]);
}
