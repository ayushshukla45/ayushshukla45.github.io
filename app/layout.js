import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { PROFILE } from "./data/portfolio";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

const SITE_CANONICAL = `${PROFILE.siteUrl}/`;

export const metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: "Ayush Shukla | Software Developer & CS Undergraduate",
  description:
    "Portfolio of Ayush Shukla — Computer Science and Engineering student at SRM University, Andhra Pradesh. Full-stack React/TypeScript development, MERN applications, and applied machine learning projects.",
  keywords: [
    "Ayush Shukla",
    "Software Developer",
    "Computer Science Student",
    "SRM University Andhra Pradesh",
    "React Developer",
    "TypeScript",
    "Machine Learning",
    "Applied AI",
    "Full Stack Developer",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.siteUrl }],
  creator: PROFILE.name,
  alternates: {
    canonical: SITE_CANONICAL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ayush Shukla — Developer Portfolio",
    url: SITE_CANONICAL,
    title: "Ayush Shukla | Software Developer & CS Undergraduate",
    description:
      "Full-stack web engineering, applied machine learning, and software projects by Ayush Shukla (SRM University, AP).",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Ayush Shukla — Software Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayush Shukla | Software Developer & CS Undergraduate",
    description:
      "Full-stack web engineering, applied machine learning, and software projects by Ayush Shukla.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport = {
  themeColor: "#121212",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_CANONICAL}#person`,
      name: PROFILE.name,
      url: SITE_CANONICAL,
      jobTitle: "Software Developer & Computer Science Undergraduate",
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: PROFILE.university,
      },
      email: `mailto:${PROFILE.email}`,
      image: `${PROFILE.siteUrl}${PROFILE.portraitPath}`,
      knowsAbout: [
        "React",
        "TypeScript",
        "JavaScript",
        "Python",
        "Machine Learning",
        "Scikit-learn",
        "MERN Stack",
        "Data Science",
      ],
      sameAs: PROFILE.socials
        .map((social) => social.url)
        .filter((url) => url.startsWith("https://")),
      description:
        "Computer Science and Engineering undergraduate at SRM University, Andhra Pradesh focused on full-stack development and applied machine learning.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CANONICAL}#website`,
      url: SITE_CANONICAL,
      name: "Ayush Shukla — Developer Portfolio",
      inLanguage: "en-US",
      publisher: {
        "@id": `${SITE_CANONICAL}#person`,
      },
      description:
        "Portfolio of Ayush Shukla showcasing full-stack software engineering, applied machine learning projects, experience, and developer profiles.",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link
          rel="preload"
          as="image"
          href={PROFILE.portraitPath}
        />
        <link
          rel="preconnect"
          href="https://cdn.jsdelivr.net"
          crossOrigin="anonymous"
        />
        <link
          href="https://cdn.jsdelivr.net/npm/remixicon@3.5.0/fonts/remixicon.css"
          rel="stylesheet"
        />
      </head>
      <body className="text-neo-black font-display antialiased selection:bg-neo-black selection:text-neo-yellow">
        {children}
      </body>
    </html>
  );
}
