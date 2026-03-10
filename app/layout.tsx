// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Hassani Khadidja — Portfolio",
    template: "%s | Khadidja",
  },
  description:
    "Full-Stack Developer crafting beautiful web experiences. Specialising in React, Next.js, and TypeScript.",
  keywords: ["Next.js", "React", "TypeScript", "Portfolio", "Full-Stack", "Developer"],
  authors: [{ name: "Hassani Khadidja" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: "Hassani Khadidja",
    title: "Hassani Khadidja — Portfolio",
    description:
      "Full-Stack Developer crafting beautiful web experiences with React, Next.js & TypeScript.",
    images: [
      {
        url: "./image",
        width: 1200,
        height: 630,
        alt: "Hassani Khadidja Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hassani Khadidja — Portfolio",
    description: "Full-Stack Developer crafting beautiful web experiences.",
    images: ["@/public/pic1.png"],
  },
  icons: {
    icon: "/icon.png",
    
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}