import Link from "next/link";
import PageHeader from "@/components/page-header";
import FaqSection from "@/components/faq-section";
import CtaSection from "@/components/cta-section";

export const metadata = {
  title: "Pricing | Whytech Digital Solutions",
  description:
    "Transparent pricing approach for website, SEO and social media services from Whytech Digital Solutions.",
  alternates: { canonical: "https://www.whytechdigital.com/pricing/" },
  openGraph: {
    title: "Pricing | Whytech Digital Solutions",
    description:
      "Transparent pricing approach for website, SEO and social media services from Whytech Digital Solutions.",
    type: "website",
    url: "https://www.whytechdigital.com/pricing/",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.whytechdigital.com/" },
    { "@type": "ListItem", position: 2, name: "Pricing", item: "https://www.whytechdigital.com/pricing/" },
  ],
};

const websitePlans = [
  {
    name: "Starter website",
    price: "Custom pricing",
    features: ["Responsive design", "Basic on-page SEO", "Contact form"],
  },
  {
    name: "Business website",
    price: "Custom pricing",
    featured: true,
    features: ["Custom WordPress theme", "Technical SEO setup", "Analytics & tracking"],
  },
  {
    name: "E-commerce store",
    price: "Custom pricing",
    features: ["Shopify setup & theme", "Payments & shipping", "Product SEO"],
  },
];

const seoPlans = [
  {
    name: "Foundation SEO",
    price: "Custom pricing",
    features: ["Audit & keyword plan", "On-page optimisation", "Monthly report"],
  },
  {
    name: "Growth SEO",
    price: "Custom pricing",
    featured: true,
    features: ["Content planning", "Technical & Local SEO", "AEO / GEO guidance"],
  },
  {
    name: "Local SEO",
    price: "Custom pricing",
    features: ["Google Business Profile", "Citations (NAP)", "Local reporting"],
  },
];

const socialPlans = [
  {
    name: "Essential social",
    price: "Custom pricing",
    features: ["Content calendar", "Monthly report"],
  },
  {
    name: "Growth social",
    price: "Custom pricing",
    featured: true,
    features: ["Post & carousel design", "Community guidance"],
  },
];

const pricingFaqs = [
  {
    q: "Do you offer custom quotes?",
    a: "Yes. Every project is quoted after a short discovery call.",
  },
  {
    q: "Are there hidden costs?",
    a: "No. We list scope and any third-party costs (hosting, plugins, domain) clearly.",
  },
  {
    q: "Can I pay monthly?",
    a: "For SEO and social media, yes. Website payment terms are agreed in the proposal.",
  },
];

function PlanGrid({ plans }) {
  return (
    <div className="mt-[26px] grid gap-[22px] md:grid-cols-3">
      {plans.map((plan) => (
        <div
          key={plan.name}
          className={`flex flex-col gap-3 rounded-[20px] border p-[30px] ${
            plan.featured
              ? "border-dark bg-dark text-[#c8ced8]"
              : "border-line bg-white text-ink-2"
          }`}
        >
          <h3 className={`text-[20px] font-semibold ${plan.featured ? "text-white" : "text-ink"}`}>
            {plan.name}
          </h3>
          <div
            className={`w-fit rounded-[10px] border px-3.5 py-2.5 font-heading text-[15px] font-semibold ${
              plan.featured
                ? "border-[#3a414d] text-cyan"
                : "border-line text-muted"
            }`}
          >
            {plan.price}
          </div>
          <ul className="my-2 grid gap-[9px] text-[14.5px]">
            {plan.features.map((f) => (
              <li key={f} className="flex gap-2">
                <span className={`font-bold ${plan.featured ? "text-cyan" : "text-cyan-ink"}`}>✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className={`mt-auto inline-flex h-[42px] items-center justify-center rounded-full px-5 text-[14px] font-semibold transition-colors ${
              plan.featured
                ? "bg-brand-red text-white hover:bg-[#e02300]"
                : "border-[1.5px] border-ink text-ink hover:bg-ink hover:text-white"
            }`}
          >
            Discuss this package
          </Link>
        </div>
      ))}
    </div>
  );
}

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHeader
        crumb="Pricing"
        title="Clear pricing for every stage of growth."
        description="Every project is different. Here is how we structure our packages."
      />

      <section className="py-12 md:py-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="mb-[18px] flex items-center gap-2.5 text-[12px] font-semibold uppercase leading-none tracking-[0.14em] text-cyan-ink">
            <span className="h-[2px] w-[22px] bg-cyan" />
            Website packages
          </div>
          <h2 className="text-[26px] font-semibold text-ink md:text-[32px]">Websites</h2>
          <PlanGrid plans={websitePlans} />
        </div>
      </section>

      <section className="bg-soft py-12 md:py-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="mb-[18px] flex items-center gap-2.5 text-[12px] font-semibold uppercase leading-none tracking-[0.14em] text-cyan-ink">
            <span className="h-[2px] w-[22px] bg-cyan" />
            Monthly
          </div>
          <h2 className="text-[26px] font-semibold text-ink md:text-[32px]">SEO packages</h2>
          <PlanGrid plans={seoPlans} />
        </div>
      </section>

      <section className="py-12 md:py-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="mb-[18px] flex items-center gap-2.5 text-[12px] font-semibold uppercase leading-none tracking-[0.14em] text-cyan-ink">
            <span className="h-[2px] w-[22px] bg-cyan" />
            Monthly
          </div>
          <h2 className="text-[26px] font-semibold text-ink md:text-[32px]">Social media packages</h2>
          <PlanGrid plans={socialPlans} />
        </div>
      </section>

      <FaqSection faqs={pricingFaqs} />
      <CtaSection
        title="Not sure which package fits?"
        description="Tell us your goals and we'll recommend one."
      />
    </>
  );
}