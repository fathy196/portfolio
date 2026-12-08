import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Public_Sans } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import { experience, ogImages, site } from "@/lib/data";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display", display: "swap" });
const body = Public_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(`${site.url}/`),
  title: {
    default: `${site.name} — ${site.role} | PHP & Laravel`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: site.name, url: `${site.url}/` }],
  creator: site.name,
  alternates: { canonical: "./" },
  openGraph: {
    type: "profile",
    siteName: site.name,
    locale: "en_US",
    url: "./",
    title: `${site.name} — ${site.role}`,
    description: site.description,
    firstName: "Fathy",
    lastName: "Abdelkader",
    images: ogImages,
  },
  twitter: { card: "summary_large_image", title: `${site.name} — ${site.role}`, description: site.description, images: ogImages },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F3F5F7",
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: `${site.url}/`,
  email: `mailto:${site.email}`,
  worksFor: { "@type": "Organization", name: experience[0].company },
  address: { "@type": "PostalAddress", addressCountry: "EG" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Mansoura University" },
  knowsAbout: ["PHP", "Laravel", "MySQL", "REST APIs", "Microservices", "Payment Gateway Integration"],
  sameAs: [site.github, site.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <footer className="wrap site-footer">
          <span>
            © {new Date().getFullYear()} {site.name}, backend developer
          </span>
          <span>{site.location}, open to remote work</span>
        </footer>
      </body>
    </html>
  );
}
