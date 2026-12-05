import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const text = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm",
  display: "swap",
});

const description =
  "Software engineer building AI tools, backend systems and web interfaces. SDE-1 at Neurality Health, based in Lucknow, India.";

export const metadata: Metadata = {
  title: "Unmukt Shukla — Software Engineer",
  description,
  authors: [{ name: "Unmukt Shukla", url: "https://github.com/UnmuktShukla" }],
  openGraph: {
    title: "Unmukt Shukla — Software Engineer",
    description,
    type: "website",
    locale: "en_IN",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Unmukt Shukla",
  jobTitle: "Software Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Neurality Health",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lucknow",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "VIT Chennai",
  },
  email: "unmukt2003shukla@gmail.com",
  sameAs: [
    "https://github.com/UnmuktShukla",
    "https://www.linkedin.com/in/unmukt-shukla-216841217",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${text.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full font-text">
        {/* Turn on entrance motion before first paint, unless the visitor
            asked for less. If the page script never arrives, take it back so
            nothing stays hidden. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("motion");setTimeout(function(){if(!d.dataset.revealReady)d.classList.remove("motion")},3500)})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
