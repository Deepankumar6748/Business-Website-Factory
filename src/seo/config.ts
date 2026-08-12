/**
 * SEO Engine Configuration & URL Resolver — Phase 16.8
 */

/** Get the configured site base URL safely with production safety check */
export function getSiteUrl(astroSite?: URL): string {
  const envUrl = process.env.PUBLIC_SITE_URL;
  if (envUrl) {
    return envUrl.replace(/\/$/, '');
  }

  const isProd = process.env.NODE_ENV === 'production';
  if (isProd && process.env.STRICT_PROD_SEO === 'true') {
    throw new Error(
      '[SEO Safety Guard] Missing PUBLIC_SITE_URL environment variable in production build.'
    );
  }

  if (astroSite) {
    return astroSite.href.replace(/\/$/, '');
  }

  return 'http://localhost:4321';
}

/** Resolve clean absolute canonical URL for a given pathname */
export function resolveCanonicalUrl(pathname: string, astroSite?: URL): string {
  const baseUrl = getSiteUrl(astroSite);
  // Normalize path: lowercase, strip trailing slash except root '/'
  let cleanPath = pathname.toLowerCase();
  if (cleanPath.length > 1 && cleanPath.endsWith('/')) {
    cleanPath = cleanPath.slice(0, -1);
  }
  return `${baseUrl}${cleanPath}`;
}

/** Resolve absolute asset URL for images/media */
export function resolveAssetUrl(assetPath: string, astroSite?: URL): string {
  if (
    assetPath.startsWith('http://') ||
    assetPath.startsWith('https://') ||
    assetPath.startsWith('data:')
  ) {
    return assetPath;
  }
  const baseUrl = getSiteUrl(astroSite);
  const cleanPath = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  return `${baseUrl}${cleanPath}`;
}
