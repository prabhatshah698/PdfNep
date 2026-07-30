import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "Free Online PDF Tools",

  description:
    "PdfNep is a free online PDF toolkit that lets you convert, compress, merge, split, organize, protect, unlock, and manage PDF files quickly and securely.",

  keywords: [
    "PdfNep",
    "PDF tools",
    "PDF converter",
    "Compress PDF",
    "Merge PDF",
    "Split PDF",
    "Protect PDF",
    "Unlock PDF",
    "Word to PDF",
    "PDF to Word",
    "PPT to PDF",
    "QR Code Generator",
    "Free PDF Tools",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "PdfNep – Free Online PDF Tools",

    description:
      "Convert, compress, merge, split, organize, protect and unlock PDF files online for free.",

    url: "https://pdf-nep.vercel.app",

    siteName: "PdfNep",

    type: "website",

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

    title: "PdfNep – Free Online PDF Tools",

    description:
      "Fast, secure and free online PDF tools.",

    images: ["/og-image.png"],
  },
};

export default function Page() {
  return <HomeClient />;
}