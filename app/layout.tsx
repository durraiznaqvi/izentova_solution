import type { Metadata, Viewport } from "next";
import "./globals.css";
import { inter, manrope } from "./fonts";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import { site } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";
import Analytics from "@/components/analytics/Analytics";
import { solutions } from "@/data/solutions";

const title = "Izentova Solutions | Engineering the Intelligent Future";
const description =
  "Izentova Solutions engineers intelligent, secure and connected technology systems across telecommunications, artificial intelligence, IT infrastructure and cybersecurity.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // set these on the host after adding the property in Search Console or Bing Webmaster Tools
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : {},
  },
  title: { default: title, template: "%s | Izentova Solutions" },
  description,
  openGraph: { title, description, url: site.url, siteName: site.name, locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image", title, description },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-64.png", sizes: "64x64", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = { themeColor: "#165d31" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-screen flex-col">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": `${site.url}/#organization`,
                name: site.name,
                url: site.url,
                logo: `${site.url}/icon-512.png`,
                description,
                email: site.email,
                telephone: site.phone.replaceAll(" ", ""),
                address: { "@type": "PostalAddress", ...site.postalAddress },
                contactPoint: {
                  "@type": "ContactPoint",
                  contactType: "sales",
                  email: site.email,
                  telephone: site.phone.replaceAll(" ", ""),
                },
                knowsAbout: solutions.map((x) => x.name),
                ...(site.linkedin ? { sameAs: [site.linkedin] } : {}),
              },
              {
                "@type": "WebSite",
                "@id": `${site.url}/#website`,
                name: site.name,
                url: site.url,
                inLanguage: "en",
                publisher: { "@id": `${site.url}/#organization` },
              },
            ],
          }}
        />
        <a
          href="#main-content"
          className="btn btn-primary sr-only focus:not-sr-only focus:!fixed focus:left-4 focus:top-4 focus:z-[200]"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <BackToTop />
        <Analytics />
      </body>
    </html>
  );
}
