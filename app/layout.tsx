import type { Metadata, Viewport } from "next";
import "./globals.css";
import { inter, manrope } from "./fonts";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import { site } from "@/lib/site";
import { jsonLd } from "@/lib/json-ld";

const title = "Izentova Solutions | Engineering the Intelligent Future";
const description =
  "Izentova Solutions engineers intelligent, secure and connected technology systems across telecommunications, artificial intelligence, IT infrastructure and cybersecurity.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Izentova Solutions" },
  description,
  keywords: [
    "Izentova Solutions",
    "Telecommunications Solutions",
    "AI Solutions",
    "Enterprise AI",
    "IT Solutions",
    "Cybersecurity Solutions",
    "Technology Consulting",
    "Digital Transformation",
    "Enterprise Technology",
    "Telecom Consulting",
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: site.name,
              url: site.url,
              logo: `${site.url}/icon-512.png`,
              description,
              email: site.email,
              telephone: site.phone.replaceAll(" ", ""),
              address: {
                "@type": "PostalAddress",
                streetAddress: "201, Omer bin Abdulaziz, Al Zehra Dist.",
                addressLocality: "Riyadh",
                postalCode: "12211",
                addressCountry: "SA",
              },
              ...(site.linkedin ? { sameAs: [site.linkedin] } : {}),
            }),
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
      </body>
    </html>
  );
}
