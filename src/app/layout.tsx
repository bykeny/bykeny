import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { MotionProvider } from "@/components/MotionProvider";
import { portfolio } from "@/data/portfolio";

const themeInitScript = `
(function() {
  try {
    var t = localStorage.getItem('theme');
    if (t === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
    var m = localStorage.getItem('portfolio-motion');
    var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (m === 'paused' || (m !== 'enabled' && rm)) {
      document.documentElement.classList.add('motion-paused');
      document.documentElement.classList.remove('motion-enabled');
    } else {
      document.documentElement.classList.remove('motion-paused');
      document.documentElement.classList.add('motion-enabled');
    }
  } catch (e) {}
})();
`;

export const metadata: Metadata = {
  metadataBase: new URL(portfolio.siteUrl),
  title: `${portfolio.name} - ${portfolio.role} (.NET & TypeScript)`,
  description: portfolio.seoDescription,
  keywords: portfolio.seoKeywords,
  authors: [{ name: portfolio.name, url: portfolio.github }],
  creator: portfolio.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: portfolio.siteUrl,
    title: `${portfolio.name} - ${portfolio.role} (.NET & TypeScript)`,
    description: portfolio.seoDescription,
    siteName: `${portfolio.name} Portfolio`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${portfolio.name} - ${portfolio.role} · ${portfolio.roleEmphasis} · University of Tartu · Estonia`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolio.name} - ${portfolio.role} (.NET & TypeScript)`,
    description: portfolio.seoDescription,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolio.name,
  alternateName: portfolio.handle,
  jobTitle: portfolio.role,
  description: portfolio.seoDescription,
  url: portfolio.siteUrl,
  email: `mailto:${portfolio.email}`,
  sameAs: [portfolio.github, portfolio.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Tartu",
    addressCountry: "EE",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "University of Tartu",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Academy of Public Administration",
    },
  ],
  knowsAbout: [
    "C#",
    ".NET",
    "ASP.NET Core",
    "Entity Framework Core",
    "PostgreSQL",
    "SQL Server",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "SignalR",
    "Docker",
    "GitHub Actions",
    "Azure",
    "Terraform",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
        >
          Skip to content
        </a>
        <ThemeProvider>
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
