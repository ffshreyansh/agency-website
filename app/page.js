import Link from "next/link";
import portfolioProjects from "@/public/portfolio.json";
import FaqSection from "@/components/faq-section";

const faqs = [
  {
    q: "What is the difference between SEO, AEO and GEO?",
    a: "SEO improves visibility in search engine results. AEO structures content so it can be chosen as a direct answer. GEO helps generative AI tools understand and reference your brand.",
  },
  {
    q: "Do you build on WordPress and Shopify?",
    a: "Yes. We build custom lightweight WordPress themes with Gutenberg, and Shopify stores for e-commerce businesses.",
  },
  {
    q: "How long does a website project take?",
    a: "It depends on the number of pages and features. We confirm a timeline after the discovery call.",
  },
  {
    q: "Can you guarantee Google rankings?",
    a: "No agency honestly can. We focus on proven foundations and report transparently on progress.",
  },
  {
    q: "Which countries do you work with?",
    a: "We work with clients in India, the UK, the USA, the UAE and Europe.",
  },
  {
    q: "Do you offer ongoing support?",
    a: "Yes. We offer maintenance, SEO and social media management on a monthly basis.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const whyItems = [
  [
    "01",
    "Strategy before design",
    "We start with your audience, offer and goals, so every page has a purpose.",
  ],
  [
    "02",
    "Built search-ready",
    "Semantic markup, clean URLs, schema and fast pages are part of the build, not an add-on.",
  ],
  [
    "03",
    "Lightweight WordPress",
    "Custom, lean themes you can edit easily with Gutenberg, without heavy page builders.",
  ],
  [
    "04",
    "Web, SEO & social in one place",
    "One team handling your website, visibility and content keeps your message consistent.",
  ],
  [
    "05",
    "Made for global markets",
    "Experience writing and structuring content for audiences in India, the UK, USA, UAE and Europe.",
  ],
  [
    "06",
    "Honest reporting",
    "We share what we do and what it changes. We do not promise rankings.",
  ],
];

const industries = [
  "Healthcare & Clinics",
  "Cleaning & Facility",
  "Real Estate",
  "Professional Services",
  "E-commerce & Retail",
  "Education",
  "Hospitality",
  "Software & Technology",
];

const processSteps = [
  ["01", "Discover", "Goals, audience, competitors and current site audit."],
  ["02", "Strategy", "Sitemap, keyword and content plan."],
  ["03", "Design", "Desktop and mobile layouts for your approval."],
  ["04", "Build", "Lightweight development with SEO foundations."],
  ["05", "Launch", "Testing, speed checks and go-live."],
  ["06", "Grow", "Ongoing SEO, content and optimisation."],
];

function Eyebrow({ children, dark = false }) {
  return (
    <div
      className={`mb-[18px] flex items-center gap-2.5 text-[12px] font-semibold uppercase leading-none tracking-[0.14em] ${
        dark ? "text-cyan" : "text-cyan-ink"
      }`}
    >
      <span className="h-[2px] w-[22px] bg-cyan" />
      {children}
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1 HERO */}
      <section
        id="s-hero"
        className="bg-linear-to-b from-white to-soft py-11 md:pb-24 md:pt-22"
      >
        <div className="mx-auto grid max-w-300 items-center gap-10 px-5 md:grid-cols-[1.05fr_1fr] md:gap-16 md:px-8">
          <div className="min-w-0">
            <h1 className="text-[38px] font-bold tracking-[-0.035em] text-ink md:text-[60px]">
              <em className="relative z-10 block w-fit not-italic text-ink after:absolute after:bottom-1 after:left-0 after:-z-10 after:h-2.5 after:w-full after:bg-cyan/45 after:content-['']">
                Your Digital Presence. Our Growth Strategy.
              </em>
            </h1>
            <p className="mb-9 mt-[26px] max-w-[520px] text-[17px] text-muted md:text-[19px]">
              Whytech Digital Solutions designs, builds and optimises websites
              that get found on Google and in AI answers, and turn visitors into
              enquiries.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Link
                href="/contact"
                className="inline-flex h-12.5 items-center gap-2.5 rounded-full bg-brand-red px-6.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#e02300]"
              >
                Get a Free Enquiry <ArrowIcon />
              </Link>
              <a
                href="#s-services"
                className="inline-flex h-12.5 items-center gap-2.5 rounded-full border-[1.5px] border-ink px-6.5 text-[15px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
              >
                Explore Services
              </a>
            </div>
            <div className="mt-12 flex flex-col gap-4 border-t border-line pt-7 md:flex-row md:gap-[34px]">
              <div>
                <b className="block font-heading text-[15px] font-semibold text-ink">
                  3 years
                </b>
                <span className="text-[13.5px] text-muted">
                  of hands-on experience
                </span>
              </div>
              <div>
                <b className="block font-heading text-[15px] font-semibold text-ink">
                  11 services
                </b>
                <span className="text-[13.5px] text-muted">
                  across web, search &amp; social
                </span>
              </div>
              <div>
                <b className="block font-heading text-[15px] font-semibold text-ink">
                  5 regions
                </b>
                <span className="text-[13.5px] text-muted">
                  India · UK · USA · UAE · Europe
                </span>
              </div>
            </div>
          </div>

          {/* Browser Mockup */}
          <div className="relative min-w-0">
            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_60px_-28px_rgba(10,12,16,0.28)]">
              <div className="flex h-9 items-center gap-1.5 border-b border-line bg-soft px-3.5">
                <i className="h-[9px] w-[9px] rounded-full bg-[#d3d7dd]" />
                <i className="h-[9px] w-[9px] rounded-full bg-[#d3d7dd]" />
                <i className="h-[9px] w-[9px] rounded-full bg-[#d3d7dd]" />
                <span className="ml-3.5 h-[18px] flex-1 rounded-full border border-line bg-white" />
              </div>
              <div className="grid gap-3 p-5">
                <div className="flex items-center justify-between">
                  <span className="h-2 w-[70px] rounded bg-ink" />
                  <div className="flex gap-2">
                    <span className="h-1.5 w-7 rounded bg-[#d9dde3]" />
                    <span className="h-1.5 w-7 rounded bg-[#d9dde3]" />
                    <span className="h-1.5 w-7 rounded bg-[#d9dde3]" />
                  </div>
                </div>
                <div className="grid gap-2.5 rounded-[10px] bg-dark p-[22px]">
                  <span className="h-[11px] w-[70%] rounded bg-white" />
                  <span className="h-[11px] w-[48%] rounded bg-white" />
                  <span className="mt-1.5 h-5 w-[70px] rounded-[10px] bg-brand-red" />
                </div>
                {[0, 1].map((row) => (
                  <div key={row} className="grid grid-cols-3 gap-2.5">
                    {[0, 1, 2].map((col) => (
                      <div
                        key={col}
                        className="relative h-16 rounded-lg border border-line bg-soft before:absolute before:left-2.5 before:top-3 before:h-[18px] before:w-[18px] before:rounded-[5px] before:bg-cyan after:absolute after:bottom-3 after:left-2.5 after:h-1.5 after:w-[60%] after:rounded after:bg-[#cfd4db]"
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Floating card 1 */}
            <div className="absolute -bottom-[22px] left-2 flex cursor-default items-center gap-3 rounded-[14px] border border-line bg-white px-4 py-3.5 text-[13px] font-semibold text-ink shadow-[0_18px_40px_-20px_rgba(10,12,16,0.35)] animate-[float_4s_ease-in-out_infinite] transition-[scale,box-shadow] duration-300 ease-out hover:scale-105 hover:shadow-[0_24px_48px_-20px_rgba(10,12,16,0.45)] md:-left-[34px] md:bottom-[46px]">
              <span className="grid h-[34px] w-[34px] place-items-center rounded-[10px] bg-ink">
                <svg
                  className="h-[18px] w-[18px] fill-none stroke-cyan stroke-2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-4-4" />
                </svg>
              </span>
              <div>
                Search-ready build
                <small className="block text-[12px] font-normal text-muted">
                  Clean code &amp; structured data
                </small>
              </div>
            </div>

            {/* Floating card 2 */}
            <div className="absolute -top-[18px] right-2 flex cursor-default items-center gap-3 rounded-[14px] border border-line bg-white px-4 py-3.5 text-[13px] font-semibold text-ink shadow-[0_18px_40px_-20px_rgba(10,12,16,0.35)] animate-[float_4s_ease-in-out_2s_infinite] transition-[scale,box-shadow] duration-300 ease-out hover:scale-105 hover:shadow-[0_24px_48px_-20px_rgba(10,12,16,0.45)] md:-right-[18px] md:top-[46px]">
              <span className="grid h-[34px] w-[34px] place-items-center rounded-[10px] bg-ink">
                <svg
                  className="h-[18px] w-[18px] fill-none stroke-cyan stroke-2"
                  viewBox="0 0 24 24"
                >
                  <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                </svg>
              </span>
              <div>
                Fast on mobile
                <small className="block text-[12px] font-normal text-muted">
                  Core Web Vitals focus
                </small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 INTRO */}
      <section id="s-intro" className="py-16 md:py-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 md:grid-cols-[1fr_1.1fr] md:gap-20 md:px-8">
          <div className="min-w-0">
            <Eyebrow>About Whytech</Eyebrow>
            <h2 className="max-w-[720px] text-[30px] font-semibold text-ink md:text-[40px]">
              A focused digital agency for businesses that want to be found.
            </h2>
            <p className="mt-[18px] text-[17px] text-muted">
              Whytech Digital Solutions is a digital agency with three years of
              experience in web development, search optimisation and social
              media. We work with businesses across India, the UK, the USA, the
              UAE and Europe.
            </p>
            <p className="mt-[18px] text-[17px] text-muted">
              We keep the process simple: understand your business, build a fast
              and clear website, and improve how you appear in search engines
              and AI-generated answers.
            </p>
            <div className="mt-[34px] grid grid-cols-3 gap-4">
              <div className="border-t-2 border-ink pt-3.5">
                <b className="block font-heading text-[17px] font-semibold text-ink md:text-[20px]">
                  3 years
                </b>
                <span className="text-[13.5px] text-muted">Experience</span>
              </div>
              <div className="border-t-2 border-ink pt-3.5">
                <b className="block font-heading text-[17px] font-semibold text-ink md:text-[20px]">
                  5 regions
                </b>
                <span className="text-[13.5px] text-muted">Markets served</span>
              </div>
              <div className="border-t-2 border-ink pt-3.5">
                <b className="block font-heading text-[17px] font-semibold text-ink md:text-[20px]">
                  11
                </b>
                <span className="text-[13.5px] text-muted">
                  Specialist services
                </span>
              </div>
            </div>
          </div>
          <div className="grid place-items-center rounded-[24px] border border-line bg-soft p-8 md:p-12">
            <img
              src="/img/logo-symbol.png"
              alt="Whytech Digital symbol"
              className="w-[230px]"
            />
          </div>
        </div>
      </section>

      {/* 3 SERVICES */}
      <section id="s-services" className="bg-soft py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="mb-9 md:mb-14">
            <Eyebrow>Our Services</Eyebrow>
            <h2 className="max-w-[720px] text-[30px] font-semibold text-ink md:text-[40px]">
              Three ways we help your business grow online.
            </h2>
            <p className="mt-4 max-w-[640px] text-[16px] text-muted md:text-[18px]">
              From the website itself to the search engines and platforms that
              bring people to it.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "Website & E-commerce",
                desc: "Websites designed to look credible and built to convert.",
                items: [
                  "Website Design",
                  "Website Development",
                  "WordPress Development",
                  "Shopify & E-commerce",
                ],
                href: "/website-development",
                cta: "View web services →",
                icon: (
                  <>
                    <rect x="3" y="4" width="18" height="14" rx="2" />
                    <path d="M8 21h8M12 18v3" />
                  </>
                ),
              },
              {
                num: "02",
                title: "SEO & AI Search",
                desc: "Visibility in Google and in AI answer engines.",
                items: [
                  "SEO, Local SEO & Technical SEO",
                  "AI SEO",
                  "Answer Engine Optimization (AEO)",
                  "Generative Engine Optimization (GEO)",
                ],
                href: "/seo-services",
                cta: "View search services →",
                icon: (
                  <>
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-4-4" />
                  </>
                ),
              },
              {
                num: "03",
                title: "Social Media Management",
                desc: "Consistent, on-brand presence across your key platforms.",
                items: [
                  "Content planning & calendars",
                  "Post design & publishing",
                  "Community management",
                  "Reporting",
                ],
                href: "/social-media-management",
                cta: "View social services →",
                icon: (
                  <>
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" />
                  </>
                ),
              },
            ].map((cat) => (
              <div
                key={cat.num}
                className="flex flex-col rounded-[20px] border border-line bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(10,12,16,0.3)] md:p-9"
              >
                <div className="mb-[26px] font-heading text-[13px] font-semibold text-muted">
                  {cat.num}
                </div>
                <div className="mb-6 grid h-[52px] w-[52px] place-items-center rounded-[14px] bg-dark">
                  <svg
                    className="h-6 w-6 fill-none stroke-cyan stroke-[1.8]"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    {cat.icon}
                  </svg>
                </div>
                <h3 className="mb-3 text-[23px] font-semibold text-ink">
                  {cat.title}
                </h3>
                <p className="mb-[22px] text-[15px] text-muted">{cat.desc}</p>
                <ul className="mb-7 grid gap-2.5 text-[14.5px] text-ink-2">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 flex-none rounded-full bg-cyan" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={cat.href}
                  className="mt-auto inline-flex w-fit items-center gap-2 border-b-[1.5px] border-brand-red pb-[3px] text-[14.5px] font-semibold text-ink"
                >
                  {cat.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 WHY */}
      <section id="s-why" className="py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="mb-9 md:mb-14">
            <Eyebrow>Why Whytech</Eyebrow>
            <h2 className="max-w-[720px] text-[30px] font-semibold text-ink md:text-[40px]">
              Practical expertise, clear communication, no inflated promises.
            </h2>
          </div>
          <div className="grid border-l border-t border-line md:grid-cols-3">
            {whyItems.map(([num, title, desc]) => (
              <div
                key={num}
                className="border-b border-r border-line p-[26px] md:p-9"
              >
                <b className="font-heading text-[12px] font-semibold tracking-[0.1em] text-cyan-ink">
                  {num}
                </b>
                <h3 className="mb-2.5 mt-3.5 text-[19px] font-semibold text-ink">
                  {title}
                </h3>
                <p className="text-[14.5px] text-muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 PORTFOLIO */}
      <section id="s-portfolio" className="bg-soft py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="mb-9 md:mb-14">
            <Eyebrow>Website Development</Eyebrow>
            <h2 className="max-w-[720px] text-[30px] font-semibold text-ink md:text-[40px]">
              Selected digital projects.
            </h2>
            <p className="mt-4 max-w-[640px] text-[16px] text-muted md:text-[18px]">
              Websites, products and search work built around client needs.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {portfolioProjects.slice(0, 3).map((project) => (
              <article
                key={project.slug}
                className="flex flex-col items-start rounded-2xl border border-line bg-white p-6"
              >
                <p className="text-sm font-medium text-cyan-ink">
                  {project.category}
                </p>
                <h3 className="mb-2 mt-4 text-[19px] font-semibold text-ink">
                  {project.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-muted">
                  {project.tagline}
                </p>
                <a
                  href={project.meta.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto pt-6 text-sm font-semibold text-ink underline underline-offset-4 hover:text-cyan-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  Visit live project
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7 SEO / AI */}
      <section id="s-seo" className="bg-dark py-16 text-[#c8ced8] md:py-24">
        <div className="mx-auto grid max-w-[1200px] items-start gap-10 px-5 md:grid-cols-[1fr_1.1fr] md:gap-[72px] md:px-8">
          <div className="min-w-0">
            <Eyebrow dark>SEO &amp; AI Search</Eyebrow>
            <h2 className="max-w-[720px] text-[30px] font-semibold text-white md:text-[40px]">
              Be the answer, whether people search or ask.
            </h2>
            <p className="mt-4 max-w-[640px] text-[16px] text-[#a6adb8] md:text-[18px]">
              People now find businesses through Google, maps and AI assistants.
              We optimise for all of them.
            </p>
            <div className="mt-9 grid gap-3.5">
              {[
                [
                  "SEO",
                  "Search Engine Optimisation",
                  "Local, technical and on-page SEO to improve visibility in Google.",
                ],
                [
                  "AEO",
                  "Answer Engine Optimization",
                  "Content structured to be selected as direct answers.",
                ],
                [
                  "GEO",
                  "Generative Engine Optimization",
                  "Helping your brand be understood and cited by generative AI tools.",
                ],
              ].map(([k, title, desc]) => (
                <div
                  key={k}
                  className="flex gap-[18px] rounded-[14px] border border-[#232a35] bg-dark-2 px-[22px] py-5"
                >
                  <span className="grid h-[34px] min-w-[58px] place-items-center rounded-lg bg-cyan px-2 font-heading text-[13px] font-bold text-ink">
                    {k}
                  </span>
                  <div>
                    <h4 className="mb-1 font-heading text-[16px] font-semibold text-white">
                      {title}
                    </h4>
                    <p className="text-[14px] text-[#98a1ae]">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[20px] border border-[#232a35] bg-dark-2 p-[34px]">
            <h4 className="mb-[22px] font-heading text-[15px] font-semibold text-white">
              How modern discovery works
            </h4>
            <div className="flex items-center gap-3 rounded-xl border border-[#2a313c] bg-dark px-[18px] py-3.5 text-[14.5px] text-[#cfd5de]">
              <svg
                className="h-[18px] w-[18px] fill-none stroke-cyan stroke-2"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" />
              </svg>
              “Best provider near me for …”
            </div>
            <div className="my-[18px] grid grid-cols-3 gap-3">
              {[
                ["Google", "SEO · Local"],
                ["AI answers", "AEO · GEO"],
                ["Maps", "Local SEO"],
              ].map(([name, sub]) => (
                <div
                  key={name}
                  className="rounded-xl border border-[#2a313c] px-3 py-4 text-center font-heading text-[13px] font-semibold text-white"
                >
                  {name}
                  <small className="mt-1 block font-sans text-[12px] font-normal text-[#8b94a1]">
                    {sub}
                  </small>
                </div>
              ))}
            </div>
            <div className="rounded-xl border-[1.5px] border-cyan bg-cyan/[0.07] px-[18px] py-4 text-[14px] text-[#e8fbfd]">
              <b className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-cyan">
                Your business
              </b>
              A clear, trusted, well-structured source that search engines and
              AI tools can understand and recommend.
            </div>
          </div>
        </div>
      </section>

      {/* 8 SOCIAL */}
      <section id="s-social" className="py-16 md:py-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 md:grid-cols-[1fr_1.15fr] md:gap-[72px] md:px-8">
          <div className="grid grid-cols-3 gap-3">
            {[
              ["Educational", "Tips that build trust", "bg-dark text-white"],
              ["Brand", "Consistent identity", "bg-cyan text-ink"],
              ["Offer", "Clear call to action", "bg-white text-ink"],
              ["Story", "Behind the scenes", "bg-white text-ink"],
              ["Promo", "Campaign creative", "bg-brand-red text-white"],
              ["Proof", "Client updates", "bg-soft text-ink"],
            ].map(([tag, text, style]) => (
              <div
                key={tag}
                className={`flex aspect-square flex-col justify-between overflow-hidden rounded-[14px] border border-line p-4 font-heading text-[13px] font-semibold ${style}`}
              >
                <small className="font-sans text-[10.5px] font-medium uppercase tracking-[0.1em] opacity-70">
                  {tag}
                </small>
                {text}
              </div>
            ))}
          </div>
          <div className="min-w-0">
            <Eyebrow>Social Media Management</Eyebrow>
            <h2 className="max-w-[720px] text-[30px] font-semibold text-ink md:text-[40px]">
              A consistent social presence, without the daily effort.
            </h2>
            <ul className="mb-[34px] mt-[30px] grid gap-3.5 text-[16px]">
              {[
                "Monthly content plan aligned to your goals",
                "On-brand post and carousel design",
                "Scheduling and publishing across platforms",
                "Simple monthly reporting",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3.5">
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
                </li>
              ))}
            </ul>
            <Link
              href="/social-media-management"
              className="inline-flex h-[50px] items-center gap-2.5 rounded-full border-[1.5px] border-ink px-[26px] text-[15px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
            >
              Explore Social Media Management
            </Link>
          </div>
        </div>
      </section>

      {/* 9 INDUSTRIES */}
      <section id="s-industries" className="bg-soft py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="mb-9 md:mb-14">
            <Eyebrow>Industries</Eyebrow>
            <h2 className="max-w-[720px] text-[30px] font-semibold text-ink md:text-[40px]">
              Experience across service and product businesses.
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {industries.map((ind) => (
              <div
                key={ind}
                className="flex items-center justify-between rounded-[14px] border border-line bg-white px-4 py-[18px] font-heading text-[14px] font-semibold text-ink md:p-6 md:text-[15.5px]"
              >
                <span>{ind}</span>
                <span className="hidden font-sans text-base font-normal text-muted md:inline">
                  →
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10 PROCESS */}
      <section id="s-process" className="bg-dark py-16 text-[#c8ced8] md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="mb-9 md:mb-14">
            <Eyebrow dark>Our Process</Eyebrow>
            <h2 className="max-w-[720px] text-[30px] font-semibold text-white md:text-[40px]">
              A clear path from first call to ongoing growth.
            </h2>
          </div>
          <div className="relative grid gap-[26px] md:grid-cols-6 md:gap-5 md:before:absolute md:before:left-0 md:before:right-0 md:before:top-[21px] md:before:h-[1.5px] md:before:bg-[#2a313c]">
            {processSteps.map(([num, title, desc]) => (
              <div
                key={num}
                className="relative grid grid-cols-[44px_1fr] gap-x-4 md:block"
              >
                <div className="row-span-2 grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-cyan bg-dark font-heading text-[14px] font-semibold text-cyan md:mb-[22px]">
                  {num}
                </div>
                <h3 className="mb-2 text-[17px] font-semibold text-white">
                  {title}
                </h3>
                <p className="text-[13.5px] text-[#98a1ae]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11 FAQ */}
      <section id="s-faq" className="bg-soft py-0 md:py-0">
        <FaqSection faqs={faqs} />
      </section>

      {/* 12 CTA */}
      <section id="s-cta" className="pb-14 pt-16 md:pb-24 md:pt-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="relative grid items-center gap-10 overflow-hidden rounded-[28px] bg-dark px-[26px] py-10 md:grid-cols-[1.2fr_0.8fr] md:gap-12 md:p-[72px]">
            <img
              src="/img/logo-symbol.png"
              alt=""
              className="pointer-events-none absolute -bottom-[110px] -right-[70px] w-[380px] opacity-[0.07]"
            />
            <div className="relative">
              <h2 className="text-[30px] font-semibold text-white md:text-[42px]">
                Ready to grow your digital presence?
              </h2>
              <p className="mt-4 max-w-[520px] text-[17px] text-[#a6adb8]">
                Tell us about your business and goals. We’ll respond with a
                clear, honest recommendation.
              </p>
            </div>
            <div className="relative grid justify-items-start gap-3.5">
              <Link
                href="/contact"
                className="inline-flex h-[50px] items-center gap-2.5 rounded-full bg-brand-red px-[26px] text-[15px] font-semibold text-white transition-colors hover:bg-[#e02300]"
              >
                Get a Free Enquiry <ArrowIcon />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex h-[50px] items-center gap-2.5 rounded-full border-[1.5px] border-[#3a414d] px-[26px] text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-ink"
              >
                View Pricing
              </Link>
              <small className="text-[13.5px] text-[#8b94a1]">
                We reply to every enquiry.
              </small>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
