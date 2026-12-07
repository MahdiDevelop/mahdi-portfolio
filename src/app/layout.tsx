
import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

// Fonts
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

// Website configuration
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const baseUrl = siteUrl ? new URL(siteUrl) : undefined;

const siteTitle = `${profile.name} | Full-Stack Developer & ERP Systems Engineer`;

const siteDescription = profile.heroSubtitle;

// Viewport configuration
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050816",
};

// SEO Metadata
export const metadata: Metadata = {
  metadataBase: baseUrl,

  title: {
    default: siteTitle,
    template: `%s | ${profile.name}`,
  },

  description: siteDescription,

  applicationName: `${profile.name} Portfolio`,

  keywords: [
    profile.name,
    "Software Engineer",
    "Full-Stack Developer",
    "ERP Systems Engineer",
    "System Architect",
    "Laravel Developer",
    "React Developer",
    "Next.js Developer",
    "React Native Developer",
    "PHP Developer",
    "JavaScript Developer",
    "MySQL",
    "REST API",
    "Afghanistan",
  ],

  authors: [
    {
      name: profile.name,
    },
  ],

  creator: profile.name,

  publisher: profile.name,

  category: "technology",

  alternates: {
    canonical: siteUrl || undefined,
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${profile.name} Portfolio`,
    title: siteTitle,
    description: siteDescription,

    images: [
      {
        url: profile.photo,
        width: 1200,
        height: 630,
        alt: `${profile.name} - Software Engineer`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [profile.photo],
    creator: profile.socials.find((s) =>
      s.href.includes("twitter.com") ||
      s.href.includes("x.com")
    )?.href,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

// Structured Data (JSON-LD)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",

  name: profile.name,

  url: siteUrl,

  image: profile.photo,

  jobTitle: "Full-Stack Developer",

  description: siteDescription,

  email: `mailto:${profile.email}`,

  sameAs: profile.socials.map((social) => social.href),

  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Avicenna University",
  },

  knowsAbout: [
    "Software Engineering",
    "Full-Stack Development",
    "ERP Systems",
    "System Architecture",
    "Laravel",
    "React.js",
    "React Native",
    "Next.js",
    "PHP",
    "JavaScript",
    "MySQL",
    "REST APIs",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        {children}
      </body>
    </html>
  );
}
