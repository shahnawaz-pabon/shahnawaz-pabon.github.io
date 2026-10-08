import React from "react";

/**
 * Self-hosted webfonts. Previously these came from a Google Fonts `@import`,
 * which blocked the first paint on a third-party request and left the offline
 * service worker with nothing to cache. Only the latin subset is pulled in.
 */
import "@fontsource/ubuntu/latin-400.css";
import "@fontsource/ubuntu/latin-400-italic.css";
import "@fontsource/ubuntu/latin-500.css";
import "@fontsource/ubuntu/latin-700.css";
import "@fontsource/ubuntu-mono/latin-400.css";
import "@fontsource/ubuntu-mono/latin-700.css";

import { ThemeProvider } from "./src/components/ThemeContext";
import Layout from "./src/layout";
import "./src/styles/tokens.css";
import "./src/styles/global.css";
import "./src/styles/syntax-highlighter.css";

export const wrapRootElement = ({ element }) => (
  <ThemeProvider>{element}</ThemeProvider>
);

/**
 * The layout wraps every page from here rather than being imported by each one,
 * so pages stay focused on their own content.
 */
export const wrapPageElement = ({ element, props }) => (
  <Layout {...props}>{element}</Layout>
);
