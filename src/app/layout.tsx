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
  title: {
    default: "Policy Mart",
    template:
      "%s | AV Technosys : Top Website And Mobile App Development Company",
  },
  description:
    "AV Technosys is a mobile app development and web development company, builds world-class high-performing mobile applications and web apps.",
  alternates: {
    canonical: "https://www.avtechnosys.com",
  },
  robots: {
    index: true,
    follow: true,
  },
  // openGraph: {
  //   title: "AV Technosys : Top Website And Mobile App Development Company",
  //   description:
  //     "AV Technosys is a mobile app development and web development company, builds world-class high-performing mobile applications and web apps.",
  //   url: "https://www.avtechnosys.com",
  //   siteName: "AV Technosys",
  //   images: [
  //     {
  //       url: "https://av-blog-web.s3.ap-south-1.amazonaws.com/av-only-logo.png",
  //       width: 512,
  //       height: 512,
  //       alt: "AV Technosys Logo",
  //     },
  //   ],
  //   type: "website",
  // },
  // twitter: {
  //   card: "summary_large_image",
  //   title: "AV Technosys : Top Website And Mobile App Development Company",
  //   description:
  //     "AV Technosys builds world-class mobile and web apps. Experience top-tier tech with us.",
  //   images: [
  //     "https://av-blog-web.s3.ap-south-1.amazonaws.com/av-only-logo.png",
  //   ],
  // },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <link rel="icon" href="/favicon.ico" sizes="any" />
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
