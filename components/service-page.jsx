import Link from "next/link";
import PageHeader from "@/components/page-header";
import FaqSection from "@/components/faq-section";
import CtaSection from "@/components/cta-section";

function Eyebrow({ children }) {
  return (
    <div className="mb-[18px] flex items-center gap-2.5 text-[12px] font-semibold uppercase leading-none tracking-[0.14em] text-cyan-ink">
      <span className="h-[2px] w-[22px] bg-cyan" />
      {children}
    </div>
  );
}

export default function ServicePage({
  name,
  slug,
  title,
  description,
  overview = [],
  included = [],
  whyItMatters = [],
  steps = [],
  stepsTitle = "How we work",
  related = [],
  faqs = [],
  ctaTitle = "Ready to get started?",
  ctaDescription = "Tell us about your project and we'll reply with a clear recommendation.",
}) {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.whytechdigital.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: `https://www.whytechdigital.com/${slug}/`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHeader crumb={name} title={title} description={description} />

      {/* Overview */}
      <section className="bg-soft py-12 md:py-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <Eyebrow>{name}</Eyebrow>
          <h2 className="text-[26px] font-semibold text-ink md:text-[32px]">
            Overview
          </h2>
          <div className="max-w-[760px]">
            {overview.map((text, i) => (
              <p key={i} className="mt-3.5 text-[17px] text-muted">
                {text}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-12 md:py-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <Eyebrow>{name}</Eyebrow>
          <h2 className="text-[26px] font-semibold text-ink md:text-[32px]">
            What&apos;s included
          </h2>
          <div className="mt-8 grid gap-[18px] md:grid-cols-3">
            {included.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3.5 rounded-2xl border border-line bg-white p-6 text-[15px] text-ink-2"
              >
                <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-ink">
                  <svg
                    className="h-3 w-3 stroke-cyan"
                    viewBox="0 0 20 20"
                    fill="none"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 10.5l3 3 7-7" />
                  </svg>
                </span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why It Matters */}
      {whyItMatters.length > 0 && (
        <section className="bg-soft py-12 md:py-[72px]">
          <div className="mx-auto max-w-[1200px] px-5 md:px-8">
            <Eyebrow>{name}</Eyebrow>
            <h2 className="text-[26px] font-semibold text-ink md:text-[32px]">
              Why it matters
            </h2>
            <div className="max-w-[760px]">
              {whyItMatters.map((text, i) => (
                <p key={i} className="mt-3.5 text-[17px] text-muted">
                  {text}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How We Work */}
      <section className="py-12 md:py-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <Eyebrow>{name}</Eyebrow>
          <h2 className="text-[26px] font-semibold text-ink md:text-[32px]">
            How we work
          </h2>
          <div className="mt-8 grid gap-[18px] [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
            {steps.map((step, i) => (
              <div
                key={step}
                className="border-t-2 border-ink pt-[18px] text-[15.5px] text-ink-2"
              >
                <span className="mb-2.5 block font-heading text-[13px] font-semibold text-cyan-ink">
                  0{i + 1}
                </span>
                {step}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-12 md:py-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <Eyebrow>Related services</Eyebrow>
          <h2 className="text-[26px] font-semibold text-ink md:text-[32px]">
            Explore more.
          </h2>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {related.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-line bg-white px-[18px] py-[9px] text-[14px] font-medium text-ink-2 transition-colors hover:bg-ink hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} />
      <CtaSection
        title="Ready to get started?"
        description="Tell us about your project and we'll reply with a clear recommendation."
      />
    </>
  );
}
