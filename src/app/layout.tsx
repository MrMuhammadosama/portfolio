import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Osama Khan | Software Engineer & E-commerce Specialist",
  description:
    "Osama Khan is a software developer and e-commerce professional specializing in backend development, web technologies, and practical digital products.",
  openGraph: {
    title: "Osama Khan | Software Engineer & E-commerce Specialist",
    description:
      "Software development, backend engineering, and e-commerce experience.",
    type: "website",
    locale: "en_US",
    siteName: "Osama Khan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Osama Khan | Software Engineer & E-commerce Specialist",
    description:
      "Software development, backend engineering, and e-commerce experience.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
