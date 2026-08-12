import type { JSONLDObject } from '../types';

export interface ServiceFactModel {
  title: string;
  tagline: string;
  description: string;
  category: string;
  featured?: boolean;
  features: string[];
  targetAudience: string[];
  verificationStatus: 'verified' | 'provided-unverified' | 'derived' | 'missing';
}

/**
 * Generates Service JSON-LD schema linking to Organization/LocalBusiness provider @id.
 */
export function generateServiceSchema(
  service: ServiceFactModel,
  siteUrl: string,
  serviceUrl?: string
): JSONLDObject | null {
  // Only emit Service schema if verificationStatus is verified
  if (service.verificationStatus !== 'verified') {
    return null;
  }

  const providerId = `${siteUrl}/#organization`;
  const canonicalServiceUrl = serviceUrl || siteUrl;

  const schema: JSONLDObject = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${canonicalServiceUrl}/#service`,
    name: service.title,
    description: service.description,
    category: service.category,
    provider: {
      '@type': 'Organization',
      '@id': providerId,
    },
  };

  if (service.targetAudience && service.targetAudience.length > 0) {
    schema.audience = service.targetAudience.map((aud) => ({
      '@type': 'Audience',
      audienceType: aud,
    }));
  }

  return schema;
}
