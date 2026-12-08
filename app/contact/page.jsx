import PageHeader from "@/components/page-header";
import ContactForm from "@/components/contact-form";
import CtaSection from "@/components/cta-section";

export const metadata = {
  title: "Contact Whytech Digital Solutions | Get a Free Enquiry",
  description:
    "Contact Whytech Digital Solutions to discuss your website, SEO, AI search or social media project.",
  alternates: { canonical: "https://www.whytechdigital.com/contact/" },
  openGraph: {
    title: "Contact Whytech Digital Solutions | Get a Free Enquiry",
    description:
      "Contact Whytech Digital Solutions to discuss your website, SEO, AI search or social media project.",
    type: "website",
    url: "https://www.whytechdigital.com/contact/",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.whytechdigital.com/" },
    { "@type": "ListItem", position: 2, name: "Contact", item: "https://www.whytechdigital.com/contact/" },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHeader
        crumb="Contact"
        title="Let's discuss your project."
        description="Tell us about your business and goals. We reply to every enquiry."
      />

      <section className="py-12 md:py-[72px]">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-5 md:grid-cols-[1.2fr_0.8fr] md:gap-14 md:px-8">
          <ContactForm />

          <div className="grid content-start gap-[18px]">
            <div className="border-t-2 border-ink pt-3">
              <b className="mb-1 block font-heading text-[14px] font-semibold text-ink">
                What happens next
              </b>
              <span className="text-[15px] text-muted">
                1. We review your enquiry
                <br />
                2. We reply with questions or a call invite
                <br />
                3. We send a clear proposal
              </span>
            </div>
            <div className="border-t-2 border-ink pt-3">
              <b className="mb-1 block font-heading text-[14px] font-semibold text-ink">Email</b>
              <a
                href="mailto:info@whytechdigital.com"
                className="text-[15px] text-muted hover:text-ink"
              >
                info@whytechdigital.com
              </a>
            </div>
            <div className="border-t-2 border-ink pt-3">
              <b className="mb-1 block font-heading text-[14px] font-semibold text-ink">
                Phone / WhatsApp
              </b>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[15px]">
                <a href="tel:+918766224694" className="text-muted hover:text-ink">
                  +91 8766224694
                </a>
                <a
                  href="https://wa.me/918766224694"
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted hover:text-ink"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>
            <div className="border-t-2 border-ink pt-3">
              <b className="mb-1 block font-heading text-[14px] font-semibold text-ink">
                Markets served
              </b>
              <span className="text-[15px] text-muted">
                India · United Kingdom · United States · UAE · Europe
              </span>
            </div>
          </div>
        </div>
      </section>

      <CtaSection title="Ready when you are" description="Send your enquiry today." />
    </>
  );
}