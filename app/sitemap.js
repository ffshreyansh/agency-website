const siteUrl = "https://www.whytechdigital.com";

const routes = [
  "/",
  "/about/",
  "/aeo-geo/",
  "/ai-seo/",
  "/blog/",
  "/contact/",
  "/local-seo/",
  "/portfolio/",
  "/pricing/",
  "/seo-services/",
  "/shopify-development/",
  "/social-media-management/",
  "/technical-seo/",
  "/website-design/",
  "/website-development/",
  "/wordpress-development/",
];

export default function sitemap() {
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
  }));
}
