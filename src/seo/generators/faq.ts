import type { JSONLDObject } from '../types';

export interface FAQFactItem {
  question: string;
  answer: string;
  category?: string;
}

/**
 * Generates FAQPage JSON-LD schema ONLY when visible business-authored FAQ items exist.
 */
export function generateFAQPageSchema(faqs: FAQFactItem[]): JSONLDObject | null {
  if (!faqs || faqs.length === 0) {
    return null;
  }

  const validFaqs = faqs.filter((f) => f.question && f.answer);
  if (validFaqs.length === 0) {
    return null;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: validFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
