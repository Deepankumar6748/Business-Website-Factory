import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Business Entity Content Collection Schema — Phase 16.5
 * Canonical typed source of truth for business facts, contact information,
 * operating hours, locations, social links, and trust signals.
 */
const business = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/business' }),
  schema: z.object({
    legalName: z.string(),
    tradingName: z.string(),
    displayName: z.string(),
    description: z.string(),
    tagline: z.string().optional(),
    businessType: z.string(), // Schema.org type e.g. LocalBusiness, Organization, GeneralContractor
    verificationStatus: z.enum(['verified', 'provided-unverified', 'derived', 'missing']),
    contact: z.object({
      phone: z.string(),
      whatsapp: z.string().optional(),
      email: z.string().email(),
      address: z.object({
        street: z.string(),
        city: z.string(),
        state: z.string(),
        postalCode: z.string(),
        country: z.string(),
      }),
      geo: z
        .object({
          latitude: z.number(),
          longitude: z.number(),
        })
        .optional(),
      serviceArea: z.array(z.string()),
    }),
    hours: z.array(
      z.object({
        dayOfWeek: z.enum([
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ]),
        opens: z.string(),
        closes: z.string(),
      })
    ),
    social: z.object({
      website: z.string().url().optional(),
      googleBusinessProfile: z.string().url().optional(),
      facebook: z.string().url().optional(),
      instagram: z.string().url().optional(),
      linkedin: z.string().url().optional(),
      twitter: z.string().url().optional(),
    }),
    trustSignals: z.object({
      foundedYear: z.number().optional(),
      certifications: z.array(z.string()).default([]),
      awards: z.array(z.string()).default([]),
    }),
  }),
});

/**
 * Services / Offerings Content Collection Schema
 * Typed model for business services, features, categories, and target audiences.
 */
const services = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    description: z.string(),
    category: z.string(),
    iconName: z.string().optional(),
    featured: z.boolean().default(false),
    features: z.array(z.string()),
    targetAudience: z.array(z.string()),
    verificationStatus: z.enum(['verified', 'provided-unverified', 'derived', 'missing']),
  }),
});

/**
 * FAQs Content Collection Schema
 * Typed model for frequently asked questions and answers.
 */
const faqs = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/faqs' }),
  schema: z.object({
    question: z.string(),
    answer: z.string(),
    category: z.string().default('General'),
    order: z.number().default(0),
  }),
});

/**
 * Testimonials Content Collection Schema
 * Typed model for verified client reviews and feedback.
 */
const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/testimonials' }),
  schema: z.object({
    authorName: z.string(),
    authorRole: z.string(),
    companyName: z.string().optional(),
    content: z.string(),
    rating: z.number().min(1).max(5).default(5),
    verificationStatus: z.enum(['verified', 'provided-unverified', 'derived', 'missing']),
  }),
});

export const collections = {
  business,
  services,
  faqs,
  testimonials,
};
