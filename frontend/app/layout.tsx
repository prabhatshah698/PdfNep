import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Toaster } from "react-hot-toast";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pdf-nep.vercel.app"),

  title: {
    default: "PdfNep – Free Online PDF Tools",
    template: "%s | PdfNep",
  },

  description:
    "PdfNep is a free online PDF toolkit to convert, compress, merge, split, organize, protect, unlock, and edit PDF files quickly and securely. No installation required.",

  verification: {
  google: "tZHnvI13wUubxPIoQ-CzxdOHzZ9ozwzoO-lxnd3D8tM",
},

  keywords: [
    "PdfNep",
    "PDF tools",
    "PDF converter",
    "Compress PDF",
    "Merge PDF",
    "Split PDF",
    "Organize PDF",
    "Edit PDF",
    "Protect PDF",
    "Unlock PDF",
    "Word to PDF",
    "PDF to Word",
    "PPT to PDF",
    "PDF compressor",
    "PDF merger",
    "Online PDF editor",
    "Free PDF tools",
    "Document converter",
  ],

  authors: [
    {
      name: "Prabhat Shah",
    },
  ],

  creator: "Prabhat Shah",

  publisher: "PdfNep",

  applicationName: "PdfNep",

  category: "Document Tools",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",

    locale: "en_US",

    url: "https://pdf-nep.vercel.app",

    siteName: "PdfNep",

    title:
      "PdfNep – Free Online PDF Tools",

    description:
      "Convert, compress, merge, split, organize, protect, unlock, and edit PDF files online for free with PdfNep.",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PdfNep",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "PdfNep – Free Online PDF Tools",

    description:
      "Fast, secure and free online PDF tools for everyone.",

    images: ["/og-image.png"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />

        <main className="flex-1">
          {children}

          <Toaster
            position="top-center"
            reverseOrder={false}
            toastOptions={{
              duration: 3000,
              style: {
                borderRadius: "12px",
                background: "#1f2937",
                color: "#fff",
              },
            }}
          />
        </main>

        <Footer />
      </body>
    </html>
  );
}