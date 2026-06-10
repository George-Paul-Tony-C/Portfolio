import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "George Paul Tony C | Full Stack Software Engineer",
  description: "Portfolio of George Paul Tony C, a Full Stack Software Engineer specializing in backend architectures, Spring Boot, React, and AI-powered applications. Currently an Associate Product Engineer Intern at DeltaX.",
  keywords: [
    "George Paul Tony C",
    "George Paul Tony",
    "georgepaultony.in",
    "Full Stack Software Engineer",
    "Backend Developer Chennai",
    "Spring Boot Developer",
    "DeltaX Intern",
    "Saveetha Engineering College"
  ],
  authors: [{ name: "George Paul Tony C" }],
  openGraph: {
    title: "George Paul Tony C | Full Stack Software Engineer",
    description: "Building Scalable Backend Systems & AI Applications",
    url: "https://georgepaultony.in",
    siteName: "George Paul Tony C Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD Structured Data for Google Bot
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "George Paul Tony C",
    "url": "https://georgepaultony.in",
    "jobTitle": "Full Stack Software Engineer",
    "worksFor": {
      "@type": "Organization",
      "name": "DeltaX"
    },
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "Saveetha Engineering College"
    },
    "sameAs": [
      "https://linkedin.com/in/your-linkedin-id", // Replace with actual links
      "https://github.com/your-github-id"
    ]
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} bg-[#0a0a0a] text-white antialiased overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}