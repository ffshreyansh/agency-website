import ServicePage from "@/components/service-page";

export const metadata = {
  title: "SEO Services | Whytech Digital Solutions",
  description:
    "SEO services to improve visibility in Google for businesses in India, UK, USA, UAE and Europe. Honest strategy and transparent reporting.",
  alternates: { canonical: "https://www.whytechdigital.com/seo-services/" },
  openGraph: {
    title: "SEO Services | Whytech Digital Solutions",
    description:
      "SEO services to improve visibility in Google for businesses in India, UK, USA, UAE and Europe. Honest strategy and transparent reporting.",
    type: "website",
    url: "https://www.whytechdigital.com/seo-services/",
  },
};

export default function SeoServicesPage() {
  return (
    <ServicePage
      name="SEO Services"
      slug="seo-services"
      title="SEO that focuses on visibility you can build on."
      description="Search engine optimisation grounded in strategy, content and technical quality."
      overview={[
        "Search engine optimisation helps the right customers find your business when they search. We combine technical health, relevant content and authority building into a practical plan.",
      ]}
      included={[
        "SEO audit and competitor review",
        "Keyword research and search-intent mapping",
        "On-page optimisation of titles, headings and content",
        "Content planning and optimisation",
        "Internal linking improvements",
        "Technical fixes and Core Web Vitals review",
        "Monthly reporting in plain language",
      ]}
      whyItMatters={[
        "Organic visibility is a long-term asset. Rankings take time and depend on many factors, so we focus on steady improvements and honest reporting, never guarantees.",
      ]}
      steps={[
        "Audit and goal setting",
        "Strategy and keyword plan",
        "Implementation",
        "Monthly review and refinement",
      ]}
      related={[
        { label: "Website Design", href: "/website-design" },
        { label: "Website Development", href: "/website-development" },
        { label: "WordPress Development", href: "/wordpress-development" },
        { label: "Shopify Development", href: "/shopify-development" },
        { label: "Local SEO", href: "/local-seo" },
        { label: "Technical SEO", href: "/technical-seo" },
      ]}
      faqs={[
        {
          q: "How long does SEO take?",
          a: "Results depend on competition, site history and effort. We set realistic expectations after the audit.",
        },
        {
          q: "Do you guarantee first-page rankings?",
          a: "No. Nobody can ethically guarantee rankings.",
        },
        {
          q: "Do you need access to my website?",
          a: "Yes, for implementing changes. We also set up Search Console and Analytics.",
        },
      ]}
    />
  );
}