import ServicePage from "@/components/service-page";

export const metadata = {
  title: "Local SEO Services | Whytech Digital Solutions",
  description:
    "Local SEO and Google Business Profile optimisation to help nearby customers find your business. Serving clients in India, UK, USA, UAE and Europe.",
  alternates: { canonical: "https://www.whytechdigital.com/local-seo/" },
  openGraph: {
    title: "Local SEO Services | Whytech Digital Solutions",
    description:
      "Local SEO and Google Business Profile optimisation to help nearby customers find your business. Serving clients in India, UK, USA, UAE and Europe.",
    type: "website",
    url: "https://www.whytechdigital.com/local-seo/",
  },
};

export default function LocalSeoPage() {
  return (
    <ServicePage
      name="Local SEO"
      slug="local-seo"
      title="Be found by customers in your area."
      description="Local SEO and Google Business Profile optimisation for location-based businesses."
      overview={[
        "If your customers search for services near them, local visibility matters. We optimise how your business appears in Google Maps and local search results.",
      ]}
      included={[
        "Google Business Profile setup and optimisation",
        "Local keyword research",
        "Location and service page optimisation",
        "Citation and directory consistency (NAP)",
        "Review strategy and response guidance",
        "Local schema markup",
        "Local performance reporting",
      ]}
      whyItMatters={[
        "Local searches often come from people ready to contact or visit a business. A complete, consistent and well-reviewed profile builds trust and visibility.",
      ]}
      steps={[
        "Audit your profile and local listings",
        "Fix inconsistencies and optimise",
        "Build location content",
        "Monitor and report",
      ]}
      related={[
        { label: "Website Design", href: "/website-design" },
        { label: "Website Development", href: "/website-development" },
        { label: "WordPress Development", href: "/wordpress-development" },
        { label: "Shopify Development", href: "/shopify-development" },
        { label: "SEO Services", href: "/seo-services" },
        { label: "Technical SEO", href: "/technical-seo" },
      ]}
      faqs={[
        {
          q: "Is Local SEO only for shops?",
          a: "No. Service businesses, clinics, agencies and franchises with local customers all benefit.",
        },
        {
          q: "Do you manage reviews?",
          a: "We guide your review strategy. Reviews must always be genuine.",
        },
        {
          q: "Can you handle several locations?",
          a: "Yes. Each location needs its own profile and page.",
        },
      ]}
    />
  );
}