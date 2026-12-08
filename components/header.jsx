"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const serviceGroups = [
  {
    label: "Website",
    links: [
      { name: "Website Design", href: "/website-design" },
      { name: "Website Development", href: "/website-development" },
      { name: "WordPress Development", href: "/wordpress-development" },
      { name: "Shopify Development", href: "/shopify-development" },
    ],
  },
  {
    label: "Search",
    links: [
      { name: "SEO Services", href: "/seo-services" },
      { name: "Local SEO", href: "/local-seo" },
      { name: "Technical SEO", href: "/technical-seo" },
      { name: "AI SEO", href: "/ai-seo" },
      { name: "AEO / GEO", href: "/aeo-geo" },
    ],
  },
  {
    label: "Social",
    links: [
      { name: "Social Media Management", href: "/social-media-management" },
    ],
  },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = (href) =>
    `transition-colors hover:text-ink ${
      pathname === href ? "text-ink font-semibold" : "text-ink-2"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:h-[76px] md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/img/logo-symbol-onwhite.png"
            alt="Whytech Digital logo"
            className="h-9 w-auto md:h-[42px]"
          />
          <div className="font-heading text-base tracking-[-0.02em] md:text-[19px]">
            <b className="font-bold text-ink">Whytech</b>{" "}
            <span className="font-normal text-muted">Digital</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-[30px] text-[14.5px] font-medium md:flex">
          <Link href="/" className={linkClass("/")}>
            Home
          </Link>
          <Link href="/about" className={linkClass("/about")}>
            About
          </Link>

          {/* Services Dropdown */}
          <div className="group relative">
            <Link
              href="/seo-services"
              className="inline-flex items-center py-6 text-ink-2 transition-colors hover:text-ink"
            >
              Services
              <span className="ml-2 inline-block h-1.5 w-1.5 -translate-y-0.5 rotate-45 border-r-[1.5px] border-b-[1.5px] border-current" />
            </Link>
            <div className="invisible absolute -left-5 top-[70px] grid w-[300px] gap-0.5 rounded-[14px] border border-line bg-white p-3.5 opacity-0 shadow-[0_24px_48px_-24px_rgba(10,12,16,0.3)] transition-all group-hover:visible group-hover:opacity-100">
              {serviceGroups.map((group) => (
                <div key={group.label} className="grid gap-0.5">
                  <small className="block px-3 pb-0.5 pt-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                    {group.label}
                  </small>
                  {group.links.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-lg px-3 py-2 text-[14px] text-ink-2 transition-colors hover:bg-soft hover:text-ink"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <Link href="/portfolio" className={linkClass("/portfolio")}>
            Portfolio
          </Link>
          <Link href="/pricing" className={linkClass("/pricing")}>
            Pricing
          </Link>
          <Link href="/blog" className={linkClass("/blog")}>
            Blog
          </Link>
          <Link href="/contact" className={linkClass("/contact")}>
            Contact
          </Link>
        </nav>

        <div className="hidden md:block">
          <Link
            href="/contact"
            className="inline-flex h-[42px] items-center gap-2.5 rounded-full bg-brand-red px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#e02300]"
          >
            Get a Free Enquiry
          </Link>
        </div>

        {/* Mobile Burger */}
        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-[42px] w-[42px] flex-col items-center justify-center gap-[5px] rounded-[10px] border-[1.5px] border-line md:hidden"
        >
          <span className="block h-[2px] w-[18px] bg-ink" />
          <span className="block h-[2px] w-[18px] bg-ink" />
          <span className="block h-[2px] w-[18px] bg-ink" />
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-line bg-white px-5 py-6 md:hidden">
          <div className="grid gap-3 text-[15px] font-medium">
            <Link href="/" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link href="/about" onClick={() => setMobileOpen(false)}>About</Link>
            {serviceGroups.map((group) => (
              <div key={group.label} className="grid gap-2 border-t border-line pt-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                  {group.label}
                </span>
                {group.links.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="pl-2 text-[14px] text-ink-2"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            ))}
            <div className="grid gap-3 border-t border-line pt-3">
              <Link href="/portfolio" onClick={() => setMobileOpen(false)}>Portfolio</Link>
              <Link href="/pricing" onClick={() => setMobileOpen(false)}>Pricing</Link>
              <Link href="/blog" onClick={() => setMobileOpen(false)}>Blog</Link>
              <Link href="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
            </div>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex h-[46px] items-center justify-center rounded-full bg-brand-red px-5 text-[14px] font-semibold text-white"
            >
              Get a Free Enquiry
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}