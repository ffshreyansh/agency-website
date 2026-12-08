import Link from "next/link";

export default function CtaSection({ title, description }) {
  return (
    <section className="pb-14 pt-16 md:pb-24 md:pt-24">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="relative grid items-center gap-10 overflow-hidden rounded-[28px] bg-dark px-[26px] py-10 md:grid-cols-[1.2fr_0.8fr] md:gap-12 md:p-[72px]">
          <img
            src="/img/logo-symbol.png"
            alt=""
            className="pointer-events-none absolute -bottom-[110px] -right-[70px] w-[380px] opacity-[0.07]"
          />
          <div className="relative">
            <h2 className="text-[30px] font-semibold text-white md:text-[42px]">
              {title}
            </h2>
            <p className="mt-4 max-w-[520px] text-[17px] text-[#a6adb8]">
              {description}
            </p>
          </div>
          <div className="relative grid justify-items-start gap-3.5">
            <Link
              href="/contact"
              className="inline-flex h-[50px] items-center gap-2.5 rounded-full bg-brand-red px-[26px] text-[15px] font-semibold text-white transition-colors hover:bg-[#e02300]"
            >
              Get a Free Enquiry →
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
  );
}