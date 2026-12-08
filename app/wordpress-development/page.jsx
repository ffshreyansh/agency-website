import ServicePage from "@/components/service-page";

export const metadata = {
  title: "WordPress Development Services | Whytech Digital Solutions",
  description:
    "Custom WordPress websites with lightweight themes and Gutenberg. Easy to edit, fast to load and built for SEO.",
  alternates: { canonical: "https://www.whytechdigital.com/wordpress-development/" },
  openGraph: {
    title: "WordPress Development Services | Whytech Digital Solutions",
    description:
      "Custom WordPress websites with lightweight themes and Gutenberg. Easy to edit, fast to load and built for SEO.",
    type: "website",
    url: "https://www.whytechdigital.com/wordpress-development/",
  },
};

export default function WordpressDevelopmentPage() {
  return (
    <ServicePage
      name="WordPress Development"
      slug="wordpress-development"
      title="Custom WordPress websites you can actually manage."
      description="Lightweight themes, Gutenberg editing and a strong SEO foundation."
      overview={[
        "WordPress powers a large share of the web because it is flexible and easy to manage. We build custom, lightweight themes instead of loading heavy page builders, so your site stays fast and easy to maintain.",
      ]}
      included={[
        "Custom lightweight theme development",
        "Gutenberg blocks and reusable patterns",
        "Custom post types for services, projects and blog",
        "Plugin selection, kept to what is necessary",
        "Security hardening and backup setup",
        "Training so your team can update content",
        "Migration from an existing site",
      ]}
      whyItMatters={[
        "A leaner theme means faster pages, fewer security risks and lower maintenance effort. Editing in Gutenberg lets your team update content without developer help.",
      ]}
      steps={[
        "Plan structure and content types",
        "Build the theme and templates",
        "Set up SEO, security and backups",
        "Train your team and launch",
      ]}
      related={[
        { label: "Website Design", href: "/website-design" },
        { label: "Website Development", href: "/website-development" },
        { label: "Shopify Development", href: "/shopify-development" },
        { label: "SEO Services", href: "/seo-services" },
        { label: "Local SEO", href: "/local-seo" },
        { label: "Technical SEO", href: "/technical-seo" },
      ]}
      faqs={[
        {
          q: "Do you use page builders?",
          a: "We prefer custom themes with Gutenberg for speed and maintainability.",
        },
        {
          q: "Can I edit the site myself?",
          a: "Yes. We structure content so your team can update it easily.",
        },
        {
          q: "Can you migrate my current WordPress site?",
          a: "Yes, including redirects to protect existing SEO.",
        },
      ]}
    />
  );
}