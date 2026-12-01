// Pure helpers for the publications list, kept free of Astro imports so
// scripts/bib.test.mjs can test them with plain Node.

export interface Name {
  given?: string;
  family?: string;
}

// Citation.js drops fields it doesn't know, so read "code" straight from the BibTeX.
export function codeLinks(bib: string) {
  const links = new Map<string, string>();
  for (const [, key, body] of bib.matchAll(/@\w+\s*\{\s*([^,\s]+)\s*,([\s\S]*?)\n\}/g)) {
    const code = body.match(/\bcode\s*=\s*\{([^}]+)\}/i)?.[1];
    if (code) links.set(key, code.trim());
  }
  return links;
}

const words = (text: string) =>
  text
    .toLowerCase()
    .replace(/^dr\.\s*/, '')
    .split(/\s+/)
    .filter(Boolean);

/** Returns a test for "is this author a lab member?", from the team's display names. */
export function memberMatcher(teamNames: string[]) {
  const members = teamNames.map((name) => {
    const parts = words(name);
    return { first: parts[0], last: parts.at(-1) };
  });
  // Same surname, and the same first name or its initial ("M." or "M" for "Mohamed").
  // shortcut: two members with the same surname and initial would both match; add an
  // alias field to the team schema if that ever happens.
  return ({ given = '', family = '' }: Name) => {
    const first = words(given)[0] ?? '';
    const initial = first.replace(/\.$/, '');
    return members.some(
      (m) =>
        m.last === family.toLowerCase() &&
        (m.first === first || (initial.length === 1 && m.first?.startsWith(initial))),
    );
  };
}
