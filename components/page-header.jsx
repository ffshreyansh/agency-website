import Link from "next/link";

export default function PageHeader({ crumb, title, description }) {
  return (
    <section className="bg-gradient-to-b from-white to-soft py-10 md:pb-[72px] md:pt-16">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="mb-[22px] text-[13px] text-muted">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span className="mx-2">/</span>
          {crumb}
        </div>
        <h1 className="max-w-[860px] text-[34px] font-bold tracking-[-0.035em] text-ink md:text-[52px]">
          {title}
        </h1>
        <p className="mb-[30px] mt-5 max-w-[640px] text-[16px] text-muted md:text-[19px]">
          {description}
        </p>
        <div className="flex flex-wrap gap-3.5">
          <Link
            href="/contact"
            className="inline-flex h-[50px] items-center gap-2.5 rounded-full bg-brand-red px-[26px] text-[15px] font-semibold text-white transition-colors hover:bg-[#e02300]"
          >
            Get a Free Enquiry →
          </Link>
          <Link
            href="/pricing"
            className="inline-flex h-[50px] items-center gap-2.5 rounded-full border-[1.5px] border-ink px-[26px] text-[15px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
          >
            View Pricing
          </Link>
        </div>
      </div>
    </section>
  );
}