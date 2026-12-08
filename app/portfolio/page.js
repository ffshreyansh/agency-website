import PageHeader from "@/components/page-header";
import PortfolioGrid from "@/components/portfolio-grid";
import CtaSection from "@/components/cta-section";

export const metadata = {
  title: "Portfolio | Whytech Digital Solutions",
  description: "Explore web, product and search projects by Whytech Digital Solutions.",
  alternates: { canonical: "https://www.whytechdigital.com/portfolio/" },
  openGraph: {
    title: "Portfolio | Whytech Digital Solutions",
    description: "Explore web, product and search projects by Whytech Digital Solutions.",
    type: "website",
    url: "https://www.whytechdigital.com/portfolio/",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.whytechdigital.com/" },
    { "@type": "ListItem", position: 2, name: "Portfolio", item: "https://www.whytechdigital.com/portfolio/" },
  ],
};

export default function PortfolioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHeader
        crumb="Portfolio"
        title="Selected work."
        description="Websites, products and search work delivered for clients."
      />
      <section className="py-12 md:py-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <PortfolioGrid />
        </div>
      </section>
      <CtaSection
        title="Want results like these for your business?"
        description="Tell us about your project."
      />
    </>
  );
}