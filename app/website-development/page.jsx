import ServicePage from "@/components/service-page";

export const metadata = {
  title: "Website Development Services | Whytech Digital Solutions",
  description:
    "Custom website development that is fast, secure and search-ready. WordPress, Shopify and custom builds for global businesses.",
  alternates: { canonical: "https://www.whytechdigital.com/website-development/" },
  openGraph: {
    title: "Website Development Services | Whytech Digital Solutions",
    description:
      "Custom website development that is fast, secure and search-ready. WordPress, Shopify and custom builds for global businesses.",
    type: "website",
    url: "https://www.whytechdigital.com/website-development/",
  },
};

export default function WebsiteDevelopmentPage() {
  return (
    <ServicePage
      name="Website Development"
      slug="website-development"
      title="Fast, secure websites built to perform."
      description="Lightweight development with SEO and speed built in."
      overview={[
        "We turn approved designs into fast, accessible, responsive websites. Our builds use clean code, optimised images and semantic HTML so pages load quickly and are easy for search engines to read.",
      ]}
      included={[
        "Responsive front-end development",
        "WordPress, Shopify or custom builds",
        "Semantic HTML and accessible markup",
        "Page speed and Core Web Vitals optimisation",
        "Contact forms, analytics and tracking setup",
        "Testing across browsers and devices",
        "XML sitemap, robots.txt, canonical tags and schema",
      ]}
      whyItMatters={[
        "Speed and structure affect both user experience and search visibility. Building these correctly from the start is far more effective than fixing them later.",
      ]}
      steps={[
        "Technical planning and platform selection",
        "Development in a staging environment",
        "Quality testing and speed checks",
        "Launch and post-launch monitoring",
      ]}
      related={[
        { label: "Website Design", href: "/website-design" },
        { label: "WordPress Development", href: "/wordpress-development" },
        { label: "Shopify Development", href: "/shopify-development" },
        { label: "SEO Services", href: "/seo-services" },
        { label: "Local SEO", href: "/local-seo" },
        { label: "Technical SEO", href: "/technical-seo" },
      ]}
      faqs={[
        {
          q: "Which platform should I choose?",
          a: "We recommend WordPress for content-led sites and Shopify for online stores. We explain the trade-offs for your case.",
        },
        {
          q: "Is the site mobile friendly?",
          a: "Yes. Every site is built mobile-first and tested on real devices.",
        },
        {
          q: "Will you set up SEO basics?",
          a: "Yes. Metadata, sitemap, schema and clean URLs are part of the build.",
        },
      ]}
    />
  );
}