/**
 * Template system — add or edit templates here.
 * Each template defines a label and its own set of categories.
 */
export const templates = {
  news: {
    label: 'News',
    accentColor: '#c41e3a',
    categories: ['Politics', 'Economy', 'World', 'Technology'],
  },
  feature: {
    label: 'Feature',
    accentColor: '#1a4a7a',
    categories: ['Culture', 'Science', 'Health', 'Environment'],
  },
  review: {
    label: 'Review',
    accentColor: '#2d6a4f',
    categories: ['Books', 'Film', 'Music', 'Art'],
  },
} as const;

export type TemplateKey = keyof typeof templates;

/** All categories across all templates, deduplicated. */
export function getAllCategories(): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const t of Object.values(templates)) {
    for (const cat of t.categories) {
      if (!seen.has(cat)) {
        seen.add(cat);
        result.push(cat);
      }
    }
  }
  return result;
}

/** Categories available for a specific template. */
export function getCategoriesForTemplate(template: TemplateKey): readonly string[] {
  return templates[template].categories;
}

/** Accent color for a given template. */
export function getAccentColor(template: TemplateKey): string {
  return templates[template].accentColor;
}
