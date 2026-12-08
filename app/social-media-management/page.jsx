import ServicePage from "@/components/service-page";

export const metadata = {
  title: "Social Media Management | Whytech Digital Solutions",
  description:
    "Social media management for businesses: content planning, post design, publishing and reporting. Consistent, on-brand presence.",
  alternates: { canonical: "https://www.whytechdigital.com/social-media-management/" },
  openGraph: {
    title: "Social Media Management | Whytech Digital Solutions",
    description:
      "Social media management for businesses: content planning, post design, publishing and reporting. Consistent, on-brand presence.",
    type: "website",
    url: "https://www.whytechdigital.com/social-media-management/",
  },
};

export default function SocialMediaManagementPage() {
  return (
    <ServicePage
      name="Social Media Management"
      slug="social-media-management"
      title="A consistent social presence, without the daily effort."
      description="Planning, design, publishing and reporting handled for you."
      overview={[
        "Regular, on-brand social media builds familiarity and trust. We manage the planning, creative and publishing so you can stay focused on your business.",
      ]}
      included={[
        "Platform and audience review",
        "Monthly content calendar",
        "Post, carousel and story design",
        "Captions and hashtag research",
        "Scheduling and publishing",
        "Community management guidance",
        "Monthly reporting",
      ]}
      stepsTitle="How it works"
      steps={[
        "Onboarding: goals, brand voice and platforms",
        "Planning: monthly themes and calendar for approval",
        "Creation: designs and captions",
        "Publishing and reporting",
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
          q: "Which platforms do you manage?",
          a: "Typically Instagram, Facebook, LinkedIn and others depending on your audience.",
        },
        {
          q: "Do I approve posts?",
          a: "Yes. You review the monthly calendar before publishing.",
        },
        {
          q: "Do you run paid ads?",
          a: "Please ask us. We will confirm what is available for your project.",
        },
      ]}
      ctaTitle="Ready to grow your digital presence?"
      ctaDescription="Tell us about your business and goals."
    />
  );
}