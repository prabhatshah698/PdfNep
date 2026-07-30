import type { Metadata } from "next";
import PdfCompressorClient from "./PdfCompressorClient";

export const metadata: Metadata = {
  title: "Compress PDF Online for Free | PdfNep",

  description:
    "Compress PDF files online for free with PdfNep. Reduce PDF file size while maintaining excellent document quality. Fast, secure, and no registration required.",

  keywords: [
    "PdfNep",
    "Compress PDF",
    "PDF Compressor",
    "Reduce PDF Size",
    "Shrink PDF",
    "Optimize PDF",
    "Compress PDF Online",
    "Free PDF Compressor",
    "Reduce PDF File Size",
    "PDF Size Reducer",
  ],

  alternates: {
    canonical: "/pdf-compressor",
  },

  openGraph: {
    title: "Compress PDF Online | PdfNep",

    description:
      "Reduce PDF file size quickly without losing quality using PdfNep's free online PDF compressor.",

    url: "https://pdf-nep.vercel.app/pdf-compressor",

    siteName: "PdfNep",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Compress PDF Online | PdfNep",

    description:
      "Compress PDF files and reduce their size online for free with PdfNep.",
  },
};

export default function Page() {
  return <PdfCompressorClient />;
}