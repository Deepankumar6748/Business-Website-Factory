import type { JSONLDObject } from '../types';

export interface BreadcrumbItem {
  label: string;
  href: string;
}

/**
 * Generates BreadcrumbList JSON-LD schema from actual page navigation items.
 * Does NOT emit schema for root homepage '/'.
 */
export function generateBreadcrumbSchema(
  items: BreadcrumbItem[],
  siteUrl: string
): JSONLDObject | null {
  if (!items || items.length <= 1) {
    return null; // Skip homepage-only or empty breadcrumbs
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      const isAbsolute = item.href.startsWith('http://') || item.href.startsWith('https://');
      const itemUrl = isAbsolute
        ? item.href
        : `${siteUrl}${item.href.startsWith('/') ? item.href : `/${item.href}`}`;

      return {
        '@type': 'ListItem',
        position: index + 1,
        name: item.label,
        item: itemUrl,
      };
    }),
  };
}
