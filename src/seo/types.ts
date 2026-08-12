/**
 * SEO Engine Type Contracts — Phase 16.8
 * Strict, type-safe interfaces for metadata, Open Graph, Twitter cards,
 * canonical URLs, robots directives, and JSON-LD schema graphs.
 */

export type JSONLDPrimitive = string | number | boolean | null | undefined;
export type JSONLDValue = JSONLDPrimitive | JSONLDObject | JSONLDValue[];

export interface JSONLDObject {
  '@context'?: 'https://schema.org';
  '@type': string;
  '@id'?: string;
  [key: string]: JSONLDValue;
}

export type JSONLDGraph = JSONLDObject[];

export interface OpenGraphMetadata {
  title?: string;
  description?: string;
  url?: string;
  siteName?: string;
  type?: 'website' | 'article' | 'business';
  image?: string;
  imageAlt?: string;
  locale?: string;
}

export interface TwitterMetadata {
  card?: 'summary' | 'summary_large_image';
  title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  creator?: string;
}

export interface PageSEOMetadata {
  /** Page title tag content */
  title: string;
  /** Meta description tag content */
  description: string;
  /** Absolute canonical URL */
  canonicalUrl: string;
  /** Prevent search engine indexing */
  noindex?: boolean;
  /** Open Graph metadata */
  openGraph?: OpenGraphMetadata;
  /** Twitter/X metadata */
  twitter?: TwitterMetadata;
  /** Structured Data JSON-LD graph array */
  structuredData?: JSONLDGraph;
}
