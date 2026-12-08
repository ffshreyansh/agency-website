import ServicePage from "@/components/service-page";

export const metadata = {
  title: "Website Design Services | Whytech Digital Solutions",
  description:
    "Professional website design for businesses in India, UK, USA, UAE and Europe. Clean, conversion-focused, mobile-first design.",
  alternates: { canonical: "https://www.whytechdigital.com/website-design/" },
  openGraph: {
    title: "Website Design Services | Whytech Digital Solutions",
    description:
      "Professional website design for businesses in India, UK, USA, UAE and Europe. Clean, conversion-focused, mobile-first design.",
    type: "website",
    url: "https://www.whytechdigital.com/website-design/",
  },
};

export default function WebsiteDesignPage() {
  return (
    <ServicePage
      name="Website Design"
      slug="website-design"
      title="Website design that builds trust and drives enquiries."
      description="Clean, modern layouts designed around your customers and your goals."
      overview={[
        "Your website is often the first impression of your business. We design websites that communicate clearly, look professional on every device and guide visitors toward contacting you.",
        "Every design starts with your audience, your offer and your competitors, not with a template.",
      ]}
      included={[
        "Discovery and goal setting",
        "Sitemap and page structure planning",
        "Wireframes and desktop and mobile layouts",
        "Brand-aligned typography, colour and imagery",
        "Conversion-focused calls to action and forms",
        "Design handover ready for development",
      ]}
      whyItMatters={[
        "A clear design helps visitors understand what you do within seconds. Good structure also supports SEO, because search engines and users both favour well-organised pages.",
      ]}
      steps={[
        "Discover your business and audience",
        "Plan the sitemap and content",
        "Design key pages for your approval",
        "Refine based on your feedback",
        "Hand over to development",
      ]}
      related={[
        { label: "Website Development", href: "/website-development" },
        { label: "WordPress Development", href: "/wordpress-development" },
        { label: "Shopify Development", href: "/shopify-development" },
        { label: "SEO Services", href: "/seo-services" },
        { label: "Local SEO", href: "/local-seo" },
        { label: "Technical SEO", href: "/technical-seo" },
      ]}
      faqs={[
        { q: "Do I get mobile designs?", a: "Yes. Desktop and mobile layouts are designed together." },
        { q: "Can you redesign my existing website?", a: "Yes. We review what works, keep what should stay and redesign the rest." },
        { q: "Do you design from my brand guidelines?", a: "Yes. We follow your existing logo, colours and fonts." },
      ]}
    />
  );
}