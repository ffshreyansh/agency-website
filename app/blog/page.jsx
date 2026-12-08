import PageHeader from "@/components/page-header";
import CtaSection from "@/components/cta-section";

export const metadata = {
  title: "Blog | Whytech Digital Solutions",
  description:
    "No articles have been published yet. Contact Whytech Digital Solutions about website, SEO and AI search projects.",
  alternates: { canonical: "https://www.whytechdigital.com/blog/" },
  openGraph: {
    title: "Blog | Whytech Digital Solutions",
    description:
      "No articles have been published yet. Contact Whytech Digital Solutions about website, SEO and AI search projects.",
    type: "website",
    url: "https://www.whytechdigital.com/blog/",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.whytechdigital.com/" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.whytechdigital.com/blog/" },
  ],
};

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHeader
        crumb="Blog"
        title="The Whytech blog."
        description="No articles have been published yet."
      />
      <section className="py-12 md:py-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <p className="max-w-[680px] text-[17px] leading-relaxed text-muted">
            No articles are published yet. For advice about your website or
            search visibility, get in touch with our team.
          </p>
        </div>
      </section>
      <CtaSection
        title="Need help with your project?"
        description="Talk to us about your website or SEO."
      />
    </>
  );
}