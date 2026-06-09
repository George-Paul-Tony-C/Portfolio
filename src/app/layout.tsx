import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "George Paul Tony C | Full Stack Software Engineer",
  description: "Portfolio of George Paul Tony C, a Full Stack Software Engineer specializing in backend architectures, Spring Boot, React, and AI-powered applications. Currently an Associate Product Engineer Intern at DeltaX.",
  keywords: [
    "George Paul Tony C",
    "Full Stack Software Engineer",
    "Backend Developer",
    "Spring Boot",
    "React",
    "AI Applications",
    "DeltaX",
    "Chennai Developer"
  ],
  authors: [{ name: "George Paul Tony C" }],
  openGraph: {
    title: "George Paul Tony C | Full Stack Software Engineer",
    description: "Backend Specialist | Spring Boot | React | AI Applications",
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
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}