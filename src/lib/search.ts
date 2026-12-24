import type { Category, Possibility } from "../data";

export interface DiscoverySearchOptions {
  query?: string;
  category?: Category;
  savedOnly?: boolean;
  savedIds?: ReadonlySet<string>;
}

export interface RankedPossibility {
  item: Possibility;
  score: number;
}

const tokenize = (value: string) =>
  value
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 1);

const searchableText = (item: Possibility) => ({
  title: tokenize(item.title),
  category: tokenize(item.category),
  tags: tokenize(item.tags.join(" ")),
  body: tokenize([item.subtitle, item.description].join(" ")),
});

const overlap = (needles: string[], haystack: string[]) =>
  needles.reduce(
    (score, needle) => score + (haystack.includes(needle) ? 1 : 0),
    0,
  );

/** Rank local catalogue records without inventing a result or calling a model. */
export function searchPossibilities(
  possibilities: readonly Possibility[],
  options: DiscoverySearchOptions = {},
): RankedPossibility[] {
  const queryTokens = tokenize(options.query ?? "");
  const savedIds = options.savedIds ?? new Set<string>();

  return possibilities
    .filter(
      (item) =>
        options.category === undefined ||
        options.category === "All" ||
        item.category === options.category,
    )
    .filter((item) => !options.savedOnly || savedIds.has(item.id))
    .map((item) => {
      const text = searchableText(item);
      const score =
        queryTokens.length === 0
          ? 0
          : overlap(queryTokens, text.title) * 8 +
            overlap(queryTokens, text.tags) * 5 +
            overlap(queryTokens, text.category) * 3 +
            overlap(queryTokens, text.body);
      return { item, score };
    })
    .filter(({ score }) => queryTokens.length === 0 || score > 0)
    .sort(
      (left, right) =>
        right.score - left.score ||
        left.item.title.localeCompare(right.item.title),
    );
}
