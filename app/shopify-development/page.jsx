import ServicePage from "@/components/service-page";

export const metadata = {
  title: "Shopify & E-commerce Development | Whytech Digital Solutions",
  description:
    "Shopify and e-commerce development for brands selling in India, the UK, USA, UAE and Europe. Store setup, theme customisation and SEO.",
  alternates: { canonical: "https://www.whytechdigital.com/shopify-development/" },
  openGraph: {
    title: "Shopify & E-commerce Development | Whytech Digital Solutions",
    description:
      "Shopify and e-commerce development for brands selling in India, the UK, USA, UAE and Europe. Store setup, theme customisation and SEO.",
    type: "website",
    url: "https://www.whytechdigital.com/shopify-development/",
  },
};

export default function ShopifyDevelopmentPage() {
  return (
    <ServicePage
      name="Shopify Development"
      slug="shopify-development"
      title="Online stores designed to sell."
      description="Shopify and e-commerce development with a focus on clear shopping journeys."
      overview={[
        "We build and customise online stores that are easy to browse and simple to buy from. From product structure to checkout experience, we focus on removing friction.",
      ]}
      included={[
        "Shopify store setup and theme customisation",
        "Product, collection and navigation structure",
        "Payment, shipping and tax configuration",
        "Product page and collection page SEO",
        "Speed optimisation",
        "Analytics and conversion tracking",
        "Support for selling in multiple markets",
      ]}
      whyItMatters={[
        "An organised store helps customers find products faster, and clear product content helps search engines understand what you sell.",
      ]}
      steps={[
        "Plan catalogue and store structure",
        "Design and customise the theme",
        "Configure payments, shipping and apps",
        "Test the full purchase journey and launch",
      ]}
      related={[
        { label: "Website Design", href: "/website-design" },
        { label: "Website Development", href: "/website-development" },
        { label: "WordPress Development", href: "/wordpress-development" },
        { label: "SEO Services", href: "/seo-services" },
        { label: "Local SEO", href: "/local-seo" },
        { label: "Technical SEO", href: "/technical-seo" },
      ]}
      faqs={[
        {
          q: "Do you work with products from other platforms?",
          a: "Yes. We can migrate products from other platforms.",
        },
        {
          q: "Can the store sell in several countries?",
          a: "Yes. We help configure currencies, shipping and regional content.",
        },
        {
          q: "Do you offer e-commerce SEO?",
          a: "Yes. Product and collection SEO is part of our SEO services.",
        },
      ]}
    />
  );
}