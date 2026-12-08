import Link from "next/link";

export const metadata = {
  title: "Page Not Found | Whytech Digital Solutions",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <section className="bg-gradient-to-b from-white to-soft py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <p className="mb-4 text-sm font-semibold text-cyan-ink">404 · Page not found</p>
        <h1 className="max-w-[720px] text-[36px] font-bold tracking-[-0.035em] text-ink md:text-[52px]">
          This page isn’t here.
        </h1>
        <p className="mt-5 max-w-[560px] text-base text-muted md:text-lg">
          The link may be outdated, or the page may have moved. Head back home or
          get in touch and we’ll help you find what you need.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex h-[50px] items-center rounded-full bg-brand-red px-[26px] text-[15px] font-semibold text-white transition-colors hover:bg-[#e02300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Go to homepage
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-[50px] items-center rounded-full border-[1.5px] border-ink px-[26px] text-[15px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
