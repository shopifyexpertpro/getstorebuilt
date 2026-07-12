import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Two collections, mirroring the Excel blueprint:
 *  - hubs     = Tier 2 pages  (src/content/hubs/<hub-slug>.md)
 *  - articles = Tier 3 + Tier 4 pages (src/content/articles/<hub>/<page>.md)
 *
 * Frontmatter fields map 1:1 to the Master Topic List columns,
 * so you can copy values straight from the workbook.
 */

const seoFields = {
  title: z.string(),                      // Page / Topic column
  metaTitle: z.string().optional(),       // override <title> if needed
  description: z.string(),               // meta description (write per page!)
  keyword: z.string(),                    // Primary Keyword column
  blueprintId: z.string(),                // ID column (H2, H2.1, H2.1.1 ...)
  priority: z.enum(['P1', 'P2', 'P3']).default('P2'),
  draft: z.boolean().default(false),      // draft: true = excluded from build
  updated: z.coerce.date().optional(),
};

const hubs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/hubs' }),
  schema: z.object({
    ...seoFields,
    heroHook: z.string(),                 // one-line hook used on homepage card
    navLabel: z.string(),                 // short label for the header menu
    order: z.number().default(99),        // menu order
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    ...seoFields,
    tier: z.union([z.literal(3), z.literal(4)]),
    hub: z.string(),                      // parent hub slug, e.g. "shopify-migration"
    faq: z.array(z.object({               // optional: auto-generates FAQPage schema
      q: z.string(),
      a: z.string(),
    })).optional(),
  }),
});

export const collections = { hubs, articles };
