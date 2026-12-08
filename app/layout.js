import { Inter, Sora } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import SmoothScroll from "@/components/smooth-scroll";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-sora",
});

export const metadata = {
  title: "Whytech Digital Solutions | Website, SEO & AI Search Agency",
  description:
    "Whytech Digital Solutions builds websites and improves search and AI visibility for businesses in India, the UK, USA, UAE and Europe. 3 years of experience.",
  alternates: {
    canonical: "https://www.whytechdigital.com/",
  },
  openGraph: {
    title: "Whytech Digital Solutions | Website, SEO & AI Search Agency",
    description:
      "Whytech Digital Solutions builds websites and improves search and AI visibility for businesses in India, the UK, USA, UAE and Europe. 3 years of experience.",
    type: "website",
    url: "https://www.whytechdigital.com/",
  },
  icons: {
    icon: "/img/logo-symbol.png",
  },
};

export const viewport = {
  themeColor: "#0a0c10",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Whytech Digital Solutions",
  url: "https://www.whytechdigital.com/",
  logo: "https://www.whytechdigital.com/img/logo-symbol.png",
  areaServed: [
    "India",
    "United Kingdom",
    "United States",
    "United Arab Emirates",
    "Europe",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Header />
        <main>
          <SmoothScroll>{children}</SmoothScroll>
        </main>
        <Footer />
      </body>
    </html>
  );
}