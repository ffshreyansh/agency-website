import ServicePage from "@/components/service-page";

export const metadata = {
  title: "AI SEO Services | Whytech Digital Solutions",
  description:
    "AI SEO to help your business appear in AI-powered search experiences. Strategy, structured content and entity clarity.",
  alternates: { canonical: "https://www.whytechdigital.com/ai-seo/" },
  openGraph: {
    title: "AI SEO Services | Whytech Digital Solutions",
    description:
      "AI SEO to help your business appear in AI-powered search experiences. Strategy, structured content and entity clarity.",
    type: "website",
    url: "https://www.whytechdigital.com/ai-seo/",
  },
};

export default function AiSeoPage() {
  return (
    <ServicePage
      name="AI SEO"
      slug="ai-seo"
      title="SEO for a world where people search with AI."
      description="Prepare your website and brand for AI-powered search."
      overview={[
        "Search is changing. People now use AI assistants and AI-generated summaries alongside traditional results. AI SEO adapts your content and website so they are clear, credible and easy for these systems to use.",
      ]}
      included={[
        "AI search readiness audit",
        "Entity and brand clarity review",
        "Content restructured for clear, quotable answers",
        "Structured data and schema improvements",
        "Authority and citation-building guidance",
        "Topic and question research",
        "Ongoing monitoring of how your brand is described",
      ]}
      whyItMatters={[
        "AI tools favour clear, trustworthy and well-structured information. Strong fundamentals support both classic SEO and AI visibility. No one can guarantee inclusion in AI answers, so we focus on what can be improved.",
      ]}
      steps={[
        "Audit current visibility",
        "Plan topics and questions",
        "Optimise content and structure",
        "Monitor and refine",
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
          q: "Is AI SEO different from SEO?",
          a: "It builds on SEO with extra focus on clarity, structure and brand entities.",
        },
        {
          q: "Can you guarantee mentions in AI tools?",
          a: "No. These systems change, and no one controls them.",
        },
      ]}
    />
  );
}