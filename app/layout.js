import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://ayushshukla45.github.io"),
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
  authors: [{ name: "Ayush Shukla", url: "https://ayushshukla45.github.io" }],
  alternates: {
    canonical: "https://ayushshukla45.github.io/",
  },
  openGraph: {
    type: "website",
    url: "https://ayushshukla45.github.io/",
    title: "Ayush Shukla | Software Developer & CS Undergraduate",
    description:
      "Full-stack web engineering, applied machine learning, and software projects by Ayush Shukla (SRM University, AP).",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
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
  "@type": "Person",
  name: "Ayush Shukla",
  url: "https://ayushshukla45.github.io/",
  jobTitle: "Software Developer & Computer Science Undergraduate",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "SRM University, Andhra Pradesh",
  },
  email: "mailto:urayushshukla@gmail.com",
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
  sameAs: [
    "https://github.com/ayushshukla45",
    "https://www.linkedin.com/in/urayushshukla/",
    "https://leetcode.com/u/Ayushshukla67/",
    "https://www.codechef.com/users/ayush_shukla9",
  ],
  description:
    "Computer Science and Engineering undergraduate at SRM University, Andhra Pradesh focused on full-stack development and applied machine learning.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link
          href="https://cdn.jsdelivr.net/npm/remixicon@3.5.0/fonts/remixicon.css"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700;800&family=Space+Grotesk:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="text-neo-black font-display antialiased selection:bg-neo-black selection:text-neo-yellow">
        {children}
      </body>
    </html>
  );
}
