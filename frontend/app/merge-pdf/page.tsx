import type { Metadata } from "next";
import MergePdfClient from "./MergePdfClient";

export const metadata: Metadata = {
  title: "Merge PDF Files Online for Free",

  description:
    "Merge multiple PDF files into a single PDF document online for free with PdfNep. Combine PDFs quickly, securely, and without losing quality. No registration or software required.",

  keywords: [
    "PdfNep",
    "Merge PDF",
    "Combine PDF",
    "Join PDF",
    "Merge PDF Files",
    "Combine PDF Files",
    "Online PDF Merger",
    "Free PDF Merger",
    "PDF Combiner",
    "Merge Documents",
  ],

  alternates: {
    canonical: "/merge-pdf",
  },

  openGraph: {
    title: "Merge PDF Files Online | PdfNep",

    description:
      "Combine multiple PDF documents into one PDF online with PdfNep. Fast, secure, and free.",

    url: "https://pdf-nep.vercel.app/merge-pdf",

    siteName: "PdfNep",

    type: "website",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Merge PDF - PdfNep",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Merge PDF Files Online | PdfNep",

    description:
      "Merge multiple PDF files into one document online for free using PdfNep.",

    images: ["/og-image.png"],
  },
};

export default function Page() {
  return <MergePdfClient />;
}