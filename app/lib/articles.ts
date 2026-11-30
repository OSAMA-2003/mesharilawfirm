/**
 * Scalable schema & helper scaffold for a future legal knowledge center / articles section.
 * Intentionally contains no fabricated or placeholder articles.
 */
export interface LegalArticle {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  updatedAt?: string;
  authorName: string;
  relatedServiceSlug?: string;
  keywords: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const LEGAL_ARTICLES: LegalArticle[] = [];

export function getLegalArticleBySlug(slug: string): LegalArticle | undefined {
  return LEGAL_ARTICLES.find((article) => article.slug === slug);
}
