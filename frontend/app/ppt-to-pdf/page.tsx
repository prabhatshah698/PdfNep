import type { Metadata } from "next";
import PdfToWordClient from "./PdfToWordClient";

export const metadata: Metadata = {
  title: "PDF to Word Converter",

  description:
    "Convert PDF files to editable Word (DOCX) documents online for free with PdfNep. Fast, accurate, secure, and no registration required.",

  keywords: [
    "PdfNep",
    "PDF to Word",
    "PDF to DOCX",
    "Convert PDF to Word",
    "Free PDF to Word Converter",
    "Online PDF to Word",
    "Editable Word Document",
  ],

  alternates: {
    canonical: "/pdf-to-word",
  },

  openGraph: {
    title: "PDF to Word Converter | PdfNep",

    description:
      "Convert PDF documents into editable Word files quickly and securely using PdfNep.",

    url: "https://pdf-nep.vercel.app/pdf-to-word",

    siteName: "PdfNep",

    type: "website",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PDF to Word Converter",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "PDF to Word Converter | PdfNep",

    description:
      "Convert PDF files into editable Word documents online for free.",

    images: ["/og-image.png"],
  },
};

export default function Page() {
  return <PdfToWordClient />;
}