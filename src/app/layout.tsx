import type { Metadata } from "next";
import { SITE_URL } from "@/data/content";
import "./globals.css";

const description =
  "Portfolio of Abdallah Anwar, a full-stack developer working with React, Next.js and Node.js. Projects, skills, and contact details, in English and Arabic.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Abdallah Anwar | Full-Stack Developer",
    template: "%s | Abdallah Anwar",
  },
  description,
  authors: [{ name: "Abdallah Anwar", url: SITE_URL }],
  creator: "Abdallah Anwar",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Abdallah Anwar",
    locale: "en_US",
    alternateLocale: ["ar_EG"],
    title: "Abdallah Anwar | Full-Stack Developer",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdallah Anwar | Full-Stack Developer",
    description,
  },
  verification: { google: "P-f_x8BLcCcRjhLX8l4v1hi7V4D69cefLkAdftyVi9Q" },
};

// Runs before first paint: saved language (or Arabic for Arabic browsers), saved theme (dark by default),
// and the `js` class that turns on scroll reveals (skipped for reduced motion).
const initScript = `try{var d=document.documentElement;var s=localStorage.getItem("lang");var l=s||((navigator.language||"").toLowerCase().indexOf("ar")===0?"ar":"en");if(l==="ar"){d.lang="ar";d.dir="rtl"}d.dataset.theme=localStorage.getItem("theme")==="light"?"light":"dark";if("IntersectionObserver"in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("js")}}catch(e){document.documentElement.dataset.theme="dark"}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body> before React loads. */}
      <body className="min-h-screen" suppressHydrationWarning>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Abdallah Anwar",
              alternateName: "عبدالله أنور",
              jobTitle: "Full-Stack Developer",
              description: "Full-stack developer building Arabic-first web apps with React, Next.js and Node.js.",
              url: "https://portfolio-abdallah-anwar.vercel.app",
              image: "https://portfolio-abdallah-anwar.vercel.app/opengraph-image.png",
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Zagazig University"
              },
              knowsAbout: ["React", "Next.js", "Node.js", "JavaScript", "TypeScript", "MongoDB", "Supabase"],
              sameAs: [
                "https://github.com/Abdallah-Anwar3",
                "https://linkedin.com/in/abdallah-anwar0",
                "https://www.kaggle.com/abdallahanwar0",
                "https://dev.to/abdallah_anwar",
                "https://wuzzuf.net/me/abdallah-anwar-3b342a8b21",
                "https://mostaql.com/u/Abdallah_Anwar0",
                "https://x.com/AbdallahAnwar0"
              ]
            }),
          }}
        />
      </body>
    </html>
  );
}
