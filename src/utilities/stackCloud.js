const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Everything a visitor can read about one role, as a single string. */
const roleText = (job) =>
  [
    job.summary,
    ...(job.highlights ?? []),
    ...(job.projects ?? []).flatMap((project) => [
      project.name,
      ...project.points,
    ]),
    job.also,
    ...(job.stack ?? []),
  ].join("\n");

const projectText = (project) =>
  [project.title, project.description, ...(project.tags ?? [])].join("\n");

/**
 * Builds the word cloud's data: every technology once, with the areas it
 * belongs to and a `size` from 1 to 4.
 *
 * The size is the number of roles and projects that mention the technology,
 * capped at 4. It is counted from the site's own data rather than set by hand,
 * so the cloud never implies a skill level nobody stated.
 *
 * Longer names are matched first and then removed from the text; otherwise
 * "React Native" would also count as "React". Matching is case-sensitive so
 * that "Go" is not found in ordinary words.
 */
export default function stackCloud(groups, work, projects) {
  const areas = new Map();
  groups.forEach((group) => {
    group.items.forEach((item) => {
      areas.set(item, [...(areas.get(item) ?? []), group.title]);
    });
  });

  const counts = new Map();
  const longestFirst = [...areas.keys()].sort((a, b) => b.length - a.length);

  [...work.map(roleText), ...projects.map(projectText)].forEach((entry) => {
    let text = entry;
    longestFirst.forEach((name) => {
      const pattern = new RegExp(
        `(^|[^\\w.])${escapeRegExp(name)}(?!\\w)`,
        "g",
      );
      const rest = text.replace(pattern, "$1\n");
      if (rest !== text) counts.set(name, (counts.get(name) ?? 0) + 1);
      text = rest;
    });
  });

  const words = [...areas].map(([name, wordAreas]) => ({
    name,
    areas: wordAreas,
    size: Math.min(4, Math.max(1, counts.get(name) ?? 0)),
  }));

  // Largest in the middle: deal the sorted words to alternate ends.
  const sorted = [...words].sort((a, b) => a.size - b.size);
  const start = sorted.filter((_, index) => index % 2 === 0);
  const end = sorted.filter((_, index) => index % 2 === 1).reverse();
  return [...start, ...end];
}
