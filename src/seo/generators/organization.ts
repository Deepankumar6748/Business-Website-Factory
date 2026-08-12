import type { JSONLDObject } from '../types';

export interface BusinessEntityFactModel {
  legalName: string;
  tradingName: string;
  displayName: string;
  description: string;
  tagline?: string;
  businessType: string;
  verificationStatus: 'verified' | 'provided-unverified' | 'derived' | 'missing';
  contact: {
    phone: string;
    whatsapp?: string;
    email: string;
    address: {
      street: string;
      city: string;
      state: string;
      postalCode: string;
      country: string;
    };
    geo?: {
      latitude: number;
      longitude: number;
    };
    serviceArea: string[];
  };
  hours: Array<{
    dayOfWeek: string;
    opens: string;
    closes: string;
  }>;
  social: {
    website?: string;
    googleBusinessProfile?: string;
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    twitter?: string;
  };
  trustSignals: {
    foundedYear?: number;
    certifications?: string[];
    awards?: string[];
  };
}

/**
 * Generates Organization or LocalBusiness JSON-LD schema dynamically.
 * Emits LocalBusiness ONLY when physical address & contact info are verified.
 * Otherwise falls back to Organization schema.
 */
export function generateOrganizationSchema(
  business: BusinessEntityFactModel,
  siteUrl: string
): JSONLDObject {
  const isVerified = business.verificationStatus === 'verified';
  const hasValidAddress =
    business.contact.address.street &&
    business.contact.address.city &&
    business.contact.address.state &&
    business.contact.address.postalCode;

  const orgId = `${siteUrl}/#organization`;

  // Filter social profile URLs
  const sameAs: string[] = [];
  if (business.social.linkedin) sameAs.push(business.social.linkedin);
  if (business.social.googleBusinessProfile) sameAs.push(business.social.googleBusinessProfile);
  if (business.social.facebook) sameAs.push(business.social.facebook);
  if (business.social.instagram) sameAs.push(business.social.instagram);
  if (business.social.twitter) sameAs.push(business.social.twitter);

  // If verified and has valid physical address, emit LocalBusiness or specific subtype
  if (isVerified && hasValidAddress) {
    const schemaType = business.businessType || 'LocalBusiness';
    const localBusinessSchema: JSONLDObject = {
      '@context': 'https://schema.org',
      '@type': schemaType,
      '@id': orgId,
      name: business.displayName,
      legalName: business.legalName,
      description: business.description,
      url: siteUrl,
      telephone: business.contact.phone,
      email: business.contact.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: business.contact.address.street,
        addressLocality: business.contact.address.city,
        addressRegion: business.contact.address.state,
        postalCode: business.contact.address.postalCode,
        addressCountry: business.contact.address.country,
      },
    };

    if (sameAs.length > 0) {
      localBusinessSchema.sameAs = sameAs;
    }

    // Include geo coordinates ONLY if latitude and longitude exist
    if (business.contact.geo?.latitude && business.contact.geo?.longitude) {
      localBusinessSchema.geo = {
        '@type': 'GeoCoordinates',
        latitude: business.contact.geo.latitude,
        longitude: business.contact.geo.longitude,
      };
    }

    // Include opening hours ONLY if verified hours array exists
    if (business.hours && business.hours.length > 0) {
      localBusinessSchema.openingHoursSpecification = business.hours.map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${h.dayOfWeek}`,
        opens: h.opens,
        closes: h.closes,
      }));
    }

    // Include service area if provided
    if (business.contact.serviceArea && business.contact.serviceArea.length > 0) {
      localBusinessSchema.areaServed = business.contact.serviceArea;
    }

    // Include founding year ONLY if verified
    if (business.trustSignals.foundedYear) {
      localBusinessSchema.foundingDate = `${business.trustSignals.foundedYear}`;
    }

    return localBusinessSchema;
  }

  // Fallback to Organization schema for non-local or unverified address models
  const organizationSchema: JSONLDObject = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId,
    name: business.displayName,
    legalName: business.legalName,
    description: business.description,
    url: siteUrl,
    telephone: business.contact.phone,
    email: business.contact.email,
  };

  if (sameAs.length > 0) {
    organizationSchema.sameAs = sameAs;
  }

  return organizationSchema;
}
