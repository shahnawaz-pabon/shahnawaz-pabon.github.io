/**
 * A short, stable, commit-style id for a timeline entry (FNV-1a, 7 hex digits).
 *
 * Purely decorative: it is derived from the entry's own text, so the server and
 * the browser always agree on it, and it is hidden from assistive technology.
 */
export default function commitHash(...parts) {
  let hash = 0x811c9dc5;
  for (const character of parts.join("|")) {
    hash = Math.imul(hash ^ character.codePointAt(0), 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0").slice(0, 7);
}
