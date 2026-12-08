const words = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .match(/[a-z0-9]+/g) || [];
const generic = new Set(
  "what how does the his her has from with about who experience work product he joan did for and its team have you your are can any this his some that".split(
    " ",
  ),
);

export function findCases(query, projects) {
  const terms = [...new Set(words(query).filter((w) => !generic.has(w)))];
  if (
    !terms.length ||
    /confidential|private document|password|home address|internal spreadsheet/i.test(
      query,
    )
  )
    return [];
  const matches = projects
    .map((item) => {
      const aliases = new Set(
        words([item.id, item.company, ...item.keywords].join(" ")),
      );
      const topics = new Set(words([item.name, ...item.tags].join(" ")));
      let score = 0;
      for (const term of terms)
        score += aliases.has(term) ? 4 : topics.has(term) ? 2 : 0;
      return { item, score };
    })
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score);
  return matches.slice(0, 3).map((match) => match.item);
}
