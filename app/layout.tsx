import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Hardik Singla — AI Engineer & Backend Systems Developer",
  description:
    "Portfolio of Hardik Singla — Software Engineer specializing in AI Agents, Backend Systems, and Cloud Infrastructure. AWS Certified. Currently @ Swiffy Labs.",
  keywords: [
    "Hardik Singla",
    "AI Engineer",
    "Backend Developer",
    "Spring Boot",
    "Java",
    "AWS",
    "Portfolio",
  ],
  authors: [{ name: "Hardik Singla" }],
  openGraph: {
    title: "Hardik Singla — AI Engineer & Backend Systems Developer",
    description:
      "Building production AI Agents, Backend Systems, and Cloud Infrastructure.",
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
