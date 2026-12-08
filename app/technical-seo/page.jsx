import ServicePage from "@/components/service-page";

export const metadata = {
  title: "Technical SEO Services | Whytech Digital Solutions",
  description:
    "Technical SEO audits and fixes for crawlability, speed, structured data and Core Web Vitals. Make your website easy for search engines to understand.",
  alternates: { canonical: "https://www.whytechdigital.com/technical-seo/" },
  openGraph: {
    title: "Technical SEO Services | Whytech Digital Solutions",
    description:
      "Technical SEO audits and fixes for crawlability, speed, structured data and Core Web Vitals. Make your website easy for search engines to understand.",
    type: "website",
    url: "https://www.whytechdigital.com/technical-seo/",
  },
};

export default function TechnicalSeoPage() {
  return (
    <ServicePage
      name="Technical SEO"
      slug="technical-seo"
      title="A technically sound website is easier to rank."
      description="Crawlability, speed, structure and schema, fixed properly."
      overview={[
        "Technical SEO makes sure search engines can find, crawl, understand and index your pages. It is the foundation every other SEO activity depends on.",
      ]}
      included={[
        "Crawl and indexation audit",
        "XML sitemap and robots.txt setup",
        "Canonical tags and duplicate content fixes",
        "Site structure, URLs and breadcrumbs",
        "Core Web Vitals and mobile performance",
        "Structured data (schema) implementation",
        "Redirect mapping and migration support",
        "Image optimisation",
      ]}
      whyItMatters={[
        "Technical problems can quietly limit visibility. Fixing them lets your content and links work harder.",
      ]}
      steps={[
        "Audit with Search Console and crawl tools",
        "Prioritise issues by impact",
        "Implement or brief developers",
        "Re-test and monitor",
      ]}
      related={[
        { label: "Website Design", href: "/website-design" },
        { label: "Website Development", href: "/website-development" },
        { label: "WordPress Development", href: "/wordpress-development" },
        { label: "Shopify Development", href: "/shopify-development" },
        { label: "SEO Services", href: "/seo-services" },
        { label: "Local SEO", href: "/local-seo" },
      ]}
      faqs={[
        {
          q: "Do I need a technical audit?",
          a: "If your pages are not indexed, load slowly or you are planning a redesign, yes.",
        },
        {
          q: "Can you fix issues directly?",
          a: "Yes, on WordPress and Shopify we can implement most fixes.",
        },
        {
          q: "What is Core Web Vitals?",
          a: "Google's measures of loading speed, responsiveness and visual stability.",
        },
      ]}
    />
  );
}