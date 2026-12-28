/**
 * Site configuration.
 *
 * This file is CommonJS because `gatsby-config.js` and `gatsby-node.js` both
 * `require` it at build time; browser bundles import it through webpack's
 * default interop.
 *
 * Anything about the site's identity — title, nav links, social profiles,
 * comment provider — belongs here rather than hard-coded in a component.
 */
const config = {
  siteTitle: "MD. SHAHNAWAZ HOSSAN",
  /**
   * Used as the hero's lede and as the default meta description, so it has to
   * read well in a search result too — keep it under about 150 characters.
   */
  siteDescription:
    "8+ years building software, 2+ of them in Germany — now doing security research at TU Darmstadt's System Security Lab.",
  siteUrl: "https://shahnawaz-pabon.github.io",
  siteLanguage: "en",

  // The site is served from the domain root, so no path prefix is needed.
  pathPrefix: "/",

  author: "MD. SHAHNAWAZ HOSSAN",
  /**
   * The one-line professional identity: used in the hero, footer, page titles
   * and JSON-LD `jobTitle`. Kept broad on purpose, so it does not narrow the
   * work to one stack; the current role itself lives in `experience.js`.
   */
  authorRole: "Software & AI Engineer",
  /*
   * Deliberately no `email` here. It used to be in this file, printed on
   * /contact/ and emitted in the home page's JSON-LD, which put it in front of
   * every address harvester that reads either. Contact now runs through the
   * social profiles below, all of which have a messaging or issue route.
   */

  menuLinks: [
    { name: "Home", link: "/" },
    { name: "Posts", link: "/posts/" },
    { name: "Projects", link: "/projects/" },
    { name: "Experience", link: "/experience/" },
    { name: "About", link: "/about/" },
    { name: "Contact", link: "/contact/" },
  ],

  /**
   * Shown in the hero and footer, and as `sameAs` in the site's JSON-LD.
   * `note` says what each one is for, on the contact page.
   */
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/shahnawaz-pabon",
      icon: "github",
      note: "Browse my code, or open an issue if you spot a bug.",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/backtoschool/",
      icon: "linkedin",
      note: "The best place for a direct message.",
    },
    {
      name: "Stack Overflow",
      url: "https://stackoverflow.com/users/6174271/shahnawaz-hossan?tab=profile",
      icon: "stackoverflow",
      note: "My questions and answers on programming.",
    },
    {
      name: "Programming Blog (Bengali)",
      url: "https://shahnawaz-pabon.blogspot.com/",
      icon: "blogger",
      note: "Algorithms and problem solving, written in Bengali.",
    },
  ],

  /**
   * Cycled by the hero typewriter. Each line is a concrete, checkable thing —
   * a recruiter skimming the hero should come away with the current role, the
   * degree, and the breadth of the stack, not just adjectives.
   */
  roles: [
    "Security research at TU Darmstadt",
    "Building platforms for security challenges",
    "Turning AI bug data into dashboards",
    "Backends that push millions of notifications",
    "GIS platforms for national education data",
    "Studying at Frankfurt University of Applied Sciences",
  ],

  /**
   * Comments are powered by giscus (https://giscus.app), which keeps threads
   * in GitHub Discussions.
   *
   * One-time setup per repository:
   *   1. Make the repository public and enable Discussions in its settings.
   *   2. Install the giscus app: https://github.com/apps/giscus
   *   3. Open https://giscus.app, enter the repo, and copy the generated
   *      `data-repo-id` / `data-category-id` values into `repoId` and
   *      `categoryId` below.
   *
   * Configured below: the category is the repository's "Comments" category.
   * giscus works best with a category of the *announcement* type, where only
   * maintainers can open new discussions — visitors add replies to the thread
   * giscus creates for each page rather than starting their own.
   *
   * While `repoId` is empty the comments section renders a short placeholder
   * instead of an iframe, so the site never shows a half-loaded widget.
   */
  giscus: {
    repo: "shahnawaz-pabon/shahnawaz-pabon.github.io",
    repoId: "MDEwOlJlcG9zaXRvcnkyMjk0MTQ3MzA=",
    category: "Comments",
    categoryId: "DIC_kwDODayXSs4DHVt5",
    mapping: "pathname",
    reactionsEnabled: "1",
    inputPosition: "top",
    lang: "en",
  },
};

// Normalise pathPrefix: "/" means "no prefix at all".
if (config.pathPrefix === "/") {
  config.pathPrefix = "";
} else {
  config.pathPrefix = `/${config.pathPrefix.replace(/^\/|\/$/g, "")}`;
}

module.exports = config;
