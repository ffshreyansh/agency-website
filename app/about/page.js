import PageHeader from "@/components/page-header";
import FaqSection from "@/components/faq-section";
import CtaSection from "@/components/cta-section";

export const metadata = {
  title: "About Whytech Digital Solutions | Digital Agency",
  description:
    "Learn about Whytech Digital Solutions, a digital agency with 3 years of experience in web development, SEO, AI search and social media.",
  alternates: { canonical: "https://www.whytechdigital.com/about/" },
  openGraph: {
    title: "About Whytech Digital Solutions | Digital Agency",
    description:
      "Learn about Whytech Digital Solutions, a digital agency with 3 years of experience in web development, SEO, AI search and social media.",
    type: "website",
    url: "https://www.whytechdigital.com/about/",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.whytechdigital.com/" },
    { "@type": "ListItem", position: 2, name: "About", item: "https://www.whytechdigital.com/about/" },
  ],
};

const aboutFaqs = [
  {
    q: "How long has Whytech been operating?",
    a: "Whytech Digital Solutions has three years of experience in web development, SEO and social media.",
  },
  {
    q: "Where are your clients based?",
    a: "We work with businesses in India, the UK, the USA, the UAE and Europe.",
  },
];

const workSteps = [
  "Clear scope and plain-language communication",
  "Strategy first, design second, development third",
  "Lightweight code and mobile-first layouts",
  "Transparent reporting, with no inflated promises",
];

const values = [
  "Honesty: we explain what we can and cannot influence.",
  "Quality: clean, maintainable work.",
  "Partnership: we treat your business goals as ours.",
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHeader
        crumb="About"
        title="A digital agency built around clarity and results."
        description="Three years of experience helping businesses build a stronger online presence."
      />

      <section className="bg-soft py-12 md:py-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="mb-[18px] flex items-center gap-2.5 text-[12px] font-semibold uppercase leading-none tracking-[0.14em] text-cyan-ink">
            <span className="h-[2px] w-[22px] bg-cyan" />
            About
          </div>
          <h2 className="text-[26px] font-semibold text-ink md:text-[32px]">Who we are</h2>
          <div className="max-w-[760px]">
            <p className="mt-3.5 text-[17px] text-muted">
              Whytech Digital Solutions is a digital agency focused on website design and development, search engine optimisation, AI search optimisation and social media management. We have three years of experience and work with clients across India, the UK, the USA, the UAE and Europe.
            </p>
            <p className="mt-3.5 text-[17px] text-muted">
              We believe a website should do three things well: look credible, load quickly and make it easy for the right customer to get in touch.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="mb-[18px] flex items-center gap-2.5 text-[12px] font-semibold uppercase leading-none tracking-[0.14em] text-cyan-ink">
            <span className="h-[2px] w-[22px] bg-cyan" />
            About
          </div>
          <h2 className="text-[26px] font-semibold text-ink md:text-[32px]">What we do</h2>
          <div className="max-w-[760px]">
            <p className="mt-3.5 text-[17px] text-muted">
              We combine web development and search expertise under one roof, so your website is built to be found from day one. Our services cover website design, development, WordPress, Shopify, SEO, Local SEO, Technical SEO, AI SEO, AEO, GEO and social media management.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-soft py-12 md:py-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="mb-[18px] flex items-center gap-2.5 text-[12px] font-semibold uppercase leading-none tracking-[0.14em] text-cyan-ink">
            <span className="h-[2px] w-[22px] bg-cyan" />
            About
          </div>
          <h2 className="text-[26px] font-semibold text-ink md:text-[32px]">How we work</h2>
          <div className="mt-8 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {workSteps.map((step, i) => (
              <div key={step} className="border-t-2 border-ink pt-[18px] text-[15.5px] text-ink-2">
                <span className="mb-2.5 block font-heading text-[13px] font-semibold text-cyan-ink">
                  0{i + 1}
                </span>
                {step}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="mb-[18px] flex items-center gap-2.5 text-[12px] font-semibold uppercase leading-none tracking-[0.14em] text-cyan-ink">
            <span className="h-[2px] w-[22px] bg-cyan" />
            About
          </div>
          <h2 className="text-[26px] font-semibold text-ink md:text-[32px]">Our values</h2>
          <div className="mt-8 grid gap-[18px] md:grid-cols-3">
            {values.map((val) => (
              <div
                key={val}
                className="flex items-start gap-3.5 rounded-2xl border border-line bg-white p-6 text-[15px] text-ink-2"
              >
                <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-ink">
                  <svg className="h-3 w-3 stroke-cyan" viewBox="0 0 20 20" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 10.5l3 3 7-7" />
                  </svg>
                </span>
                {val}
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={aboutFaqs} />
      <CtaSection
        title="Let's talk about your goals"
        description="Share your project and we'll suggest a practical next step."
      />
    </>
  );
}