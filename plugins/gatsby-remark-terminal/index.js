const highlight = require("gatsby-remark-prismjs");

/**
 * Renders every fenced code block as a terminal window, highlighted by Prism.
 *
 * In a shell block, a line starting with `$ ` is a command, `#` starts a
 * comment and everything else is output. Commands are wrapped in
 * `.terminal__command`, which is all that `useCodeCopy` copies, so a pasted
 * block runs as it is. The `$` itself is drawn by CSS and is never in the text,
 * so selecting a command by hand works too.
 *
 * A shell block without any `$ ` line is copied whole.
 *
 * It calls gatsby-remark-prismjs itself, so that plugin must not also be listed
 * in gatsby-config.js.
 */
const SHELLS = ["bash", "sh", "shell", "zsh"];
const PROMPT = "$ ";
const LABELS = {
  bash: "Terminal",
  sh: "Terminal",
  shell: "Terminal",
  zsh: "Terminal",
  powershell: "PowerShell",
  javascript: "JavaScript",
  json: "JSON",
};

const escapeHtml = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Prism's markup for one piece of code: `<div><pre><code>…`. */
const toBlock = (node) => {
  const copy = {
    type: "code",
    lang: node.lang,
    meta: node.meta,
    value: node.value,
  };
  highlight({ markdownAST: copy }, { noInlineHighlight: true });
  return copy.value;
};

const toInline = (value) =>
  toBlock({ lang: "bash", value }).replace(
    /^[\s\S]*?<code[^>]*>([\s\S]*)<\/code>[\s\S]*$/,
    "$1",
  );

/** Splits a shell session into commands, comments and output. */
const parseSession = (value) => {
  const parts = [];

  value.split("\n").forEach((line) => {
    const last = parts[parts.length - 1];

    if (last?.type === "command" && last.text.endsWith("\\")) {
      last.text += `\n${line}`;
    } else if (line.startsWith(PROMPT)) {
      parts.push({
        type: "command",
        text: line.slice(PROMPT.length).trimEnd(),
      });
    } else {
      parts.push({
        type: line.startsWith("#") ? "comment" : "output",
        text: line,
      });
    }
  });

  return parts;
};

const renderPart = ({ type, text }) =>
  `<span class="terminal__${type}">${
    type === "command" ? toInline(text) : escapeHtml(text)
  }</span>`;

const render = (node) => {
  const language = (node.lang || "text").replace(/\{.*$/, "").toLowerCase();
  const isSession =
    SHELLS.includes(language) &&
    node.value.split("\n").some((line) => line.startsWith(PROMPT));

  const block = isSession
    ? `<div class="gatsby-highlight" data-language="bash"><pre class="language-bash"><code class="language-bash">${parseSession(
        node.value,
      )
        .map(renderPart)
        .join("\n")}</code></pre></div>`
    : toBlock(node);
  const label = LABELS[language] || language;

  // The label is drawn from the attribute, which keeps it out of excerpts.
  return (
    `<div class="terminal" role="group" aria-label="${escapeHtml(label)}">` +
    `<div class="terminal__bar" data-label="${escapeHtml(label)}">` +
    `<span class="terminal__dots" aria-hidden="true"><i></i><i></i><i></i></span>` +
    `</div>` +
    // Focusable, so that long lines can be scrolled with the keyboard.
    `${block.replace("<pre", '<pre tabindex="0"')}</div>`
  );
};

const transform = (node) => {
  if (node.type === "code") {
    node.value = render(node);
    node.type = "html";
  }

  if (Array.isArray(node.children)) node.children.forEach(transform);
};

module.exports = ({ markdownAST }) => {
  transform(markdownAST);
  return markdownAST;
};
