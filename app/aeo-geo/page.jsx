import Link from "next/link";
import PageHeader from "@/components/page-header";
import FaqSection from "@/components/faq-section";
import CtaSection from "@/components/cta-section";

export const metadata = {
  title: "AEO & GEO Services | Answer & Generative Engine Optimization",
  description:
    "Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) to improve how AI tools understand and reference your brand.",
  alternates: { canonical: "https://www.whytechdigital.com/aeo-geo/" },
  openGraph: {
    title: "AEO & GEO Services | Answer & Generative Engine Optimization",
    description:
      "Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) to improve how AI tools understand and reference your brand.",
    type: "website",
    url: "https://www.whytechdigital.com/aeo-geo/",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.whytechdigital.com/" },
    { "@type": "ListItem", position: 2, name: "AEO / GEO", item: "https://www.whytechdigital.com/aeo-geo/" },
  ],
};

const whatWeDo = [
  "Question and intent research for your market",
  "FAQ, how-to and comparison content built for direct answers",
  "FAQ and other relevant schema markup",
  "Brand and entity consistency across your website and profiles",
  "Authority and mention-building guidance",
  "Review of how AI tools currently describe your business",
];

const related = [
  { label: "Website Design", href: "/website-design" },
  { label: "Website Development", href: "/website-development" },
  { label: "WordPress Development", href: "/wordpress-development" },
  { label: "Shopify Development", href: "/shopify-development" },
  { label: "SEO Services", href: "/seo-services" },
  { label: "Local SEO", href: "/local-seo" },
];

const faqs = [
  {
    q: "What is the difference between AEO and GEO?",
    a: "AEO targets direct answers in search features and assistants. GEO targets how generative AI describes and cites your brand.",
  },
  {
    q: "Do I need AEO and GEO if I do SEO?",
    a: "They build on SEO. They are most useful when customers research with AI tools.",
  },
];

function Eyebrow({ children }) {
  return (
    <div className="mb-[18px] flex items-center gap-2.5 text-[12px] font-semibold uppercase leading-none tracking-[0.14em] text-cyan-ink">
      <span className="h-[2px] w-[22px] bg-cyan" />
      {children}
    </div>
  );
}

export default function AeoGeoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHeader
        crumb="AEO / GEO"
        title="Be the answer. Be the source."
        description="Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO)."
      />

      <section className="bg-soft py-12 md:py-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <Eyebrow>AEO / GEO</Eyebrow>
          <h2 className="text-[26px] font-semibold text-ink md:text-[32px]">What is AEO?</h2>
          <div className="max-w-[760px]">
            <p className="mt-3.5 text-[17px] text-muted">
              Answer Engine Optimization structures your content so search engines and assistants can take it as a direct answer. It focuses on clear questions, concise answers and supporting detail.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <Eyebrow>AEO / GEO</Eyebrow>
          <h2 className="text-[26px] font-semibold text-ink md:text-[32px]">What is GEO?</h2>
          <div className="max-w-[760px]">
            <p className="mt-3.5 text-[17px] text-muted">
              Generative Engine Optimization focuses on how generative AI tools understand, summarise and reference your brand. It strengthens the signals that make your business a credible source.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-soft py-12 md:py-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <Eyebrow>AEO / GEO</Eyebrow>
          <h2 className="text-[26px] font-semibold text-ink md:text-[32px]">What we do</h2>
          <div className="mt-8 grid gap-[18px] md:grid-cols-3">
            {whatWeDo.map((item) => (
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

      <section className="py-12 md:py-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <Eyebrow>AEO / GEO</Eyebrow>
          <h2 className="text-[26px] font-semibold text-ink md:text-[32px]">
            A note on expectations
          </h2>
          <div className="max-w-[760px]">
            <p className="mt-3.5 text-[17px] text-muted">
              AI systems change frequently and no agency controls them. We improve the quality, clarity and credibility of your information, and we report honestly on what we observe.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <Eyebrow>Related services</Eyebrow>
          <h2 className="text-[26px] font-semibold text-ink md:text-[32px]">Explore more.</h2>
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
        title="Make your brand easier to find and trust"
        description="Start with a simple audit of how your business appears today."
      />
    </>
  );
}