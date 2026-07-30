import type { Metadata } from "next";
import SplitPdfClient from "./SplitPdfClient";

export const metadata: Metadata = {
  title: "Split PDF Files Online for Free",

  description:
    "Split PDF files into separate pages or extract selected pages online for free with PdfNep. Fast, secure, and no registration required.",

  keywords: [
    "PdfNep",
    "Split PDF",
    "Extract PDF Pages",
    "Separate PDF",
    "PDF Splitter",
    "Split PDF Online",
    "Free PDF Splitter",
    "Extract Pages from PDF",
    "Divide PDF",
    "PDF Page Extractor",
  ],

  alternates: {
    canonical: "/split-pdf",
  },

  openGraph: {
    title: "Split PDF Files Online | PdfNep",

    description:
      "Split PDF documents into separate files or extract selected pages online using PdfNep.",

    url: "https://pdf-nep.vercel.app/split-pdf",

    siteName: "PdfNep",

    type: "website",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Split PDF | PdfNep",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Split PDF Files Online | PdfNep",

    description:
      "Extract or split PDF pages online for free using PdfNep.",

    images: ["/og-image.png"],
  },
};

export default function Page() {
  return <SplitPdfClient />;
}