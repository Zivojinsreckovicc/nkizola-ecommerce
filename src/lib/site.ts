/**
 * The store's one public address. Canonicals, hreflang, structured data and
 * the sitemap must all name it whatever host a build runs on, so it lives in
 * code: deriving it from the deployment is how the `*.vercel.app` address
 * ended up in search results.
 */
export const SITE_URL = "https://www.forzaizolashop.com";

/** Vercel's own hostname for the project; `next.config.ts` redirects it. */
export const VERCEL_HOST = "nkizola-ecommerce.vercel.app";
