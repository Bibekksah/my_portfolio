export const productionOrigin = "https://bibekkumarsah0.com.np";

export function getSiteUrl(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (configured) {
    try {
      const url = new URL(configured);
      if (
        url.protocol === "https:" &&
        url.pathname === "/" &&
        !url.search && !url.hash && !url.username && !url.password &&
        /\.[a-z]{2,}$/i.test(url.hostname) && !/\.(local|localhost|test|invalid)$/i.test(url.hostname)
      ) {
        return new URL(url.origin);
      }
    } catch {
      // Fall back to the public portfolio when the build variable is malformed.
    }
  }

  return new URL(productionOrigin);
}

export function siteUrl(path: string): string {
  return new URL(path, getSiteUrl()).href;
}
