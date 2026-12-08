import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#1d232c] bg-dark pb-8 pt-[72px] text-[#9aa2ae]">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid grid-cols-2 gap-9 md:grid-cols-[1.5fr_1fr_1fr_1fr] md:gap-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <img
                src="/img/logo-symbol.png"
                alt="Whytech Digital logo"
                className="h-9 w-auto md:h-[42px]"
              />
              <div className="font-heading text-base tracking-[-0.02em] md:text-[19px]">
                <b className="font-bold text-white">Whytech</b>{" "}
                <span className="font-normal text-[#8b94a1]">Digital</span>
              </div>
            </Link>
            <p className="mt-[18px] max-w-[320px] text-[14px] leading-relaxed">
              Whytech Digital Solutions. Website, SEO, AI search and social
              media for growing businesses. Three years of experience.
            </p>
            <div className="mt-4 grid justify-items-start gap-2 text-[14px]">
              <a href="mailto:info@whytechdigital.com" className="hover:text-white">
                info@whytechdigital.com
              </a>
              <a
                href="https://wa.me/918766224694"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-[18px] font-heading text-[13px] font-semibold uppercase tracking-[0.08em] text-white">
              Services
            </h4>
            <ul className="grid gap-[11px] text-[14px]">
              <li><Link href="/website-design" className="hover:text-white">Website Design</Link></li>
              <li><Link href="/website-development" className="hover:text-white">Website Development</Link></li>
              <li><Link href="/wordpress-development" className="hover:text-white">WordPress Development</Link></li>
              <li><Link href="/shopify-development" className="hover:text-white">Shopify Development</Link></li>
              <li><Link href="/social-media-management" className="hover:text-white">Social Media Management</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-[18px] font-heading text-[13px] font-semibold uppercase tracking-[0.08em] text-white">
              Search
            </h4>
            <ul className="grid gap-[11px] text-[14px]">
              <li><Link href="/seo-services" className="hover:text-white">SEO Services</Link></li>
              <li><Link href="/local-seo" className="hover:text-white">Local SEO</Link></li>
              <li><Link href="/technical-seo" className="hover:text-white">Technical SEO</Link></li>
              <li><Link href="/ai-seo" className="hover:text-white">AI SEO</Link></li>
              <li><Link href="/aeo-geo" className="hover:text-white">AEO / GEO</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-[18px] font-heading text-[13px] font-semibold uppercase tracking-[0.08em] text-white">
              Company
            </h4>
            <ul className="grid gap-[11px] text-[14px]">
              <li><Link href="/about" className="hover:text-white">About</Link></li>
              <li><Link href="/portfolio" className="hover:text-white">Portfolio</Link></li>
              <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
              <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-5 border-t border-[#1d232c] pt-6 text-[13px] md:flex-row">
          <span>© 2026 Whytech Digital Solutions. All rights reserved.</span>
          <span>India · UK · USA · UAE · Europe</span>
        </div>
      </div>
    </footer>
  );
}