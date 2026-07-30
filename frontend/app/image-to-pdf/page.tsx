import type { Metadata } from "next";
import ImageToPdfClient from "./ImageToPdfClient";

export const metadata: Metadata = {
  title: "Image to PDF Converter",

  description:
    "Convert JPG, JPEG, PNG, WEBP and other image files into high-quality PDF documents online for free with PdfNep. Fast, secure, and no registration required.",

  keywords: [
    "PdfNep",
    "Image to PDF",
    "JPG to PDF",
    "JPEG to PDF",
    "PNG to PDF",
    "WEBP to PDF",
    "Photo to PDF",
    "Picture to PDF",
    "Convert Image to PDF",
    "Free Image to PDF Converter",
    "Online Image to PDF",
  ],

  alternates: {
    canonical: "/image-to-pdf",
  },

  openGraph: {
    title: "Image to PDF Converter | PdfNep",

    description:
      "Convert JPG, PNG, JPEG and WEBP images into PDF files online for free using PdfNep.",

    url: "https://pdf-nep.vercel.app/image-to-pdf",

    siteName: "PdfNep",

    type: "website",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Image to PDF Converter | PdfNep",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Image to PDF Converter | PdfNep",

    description:
      "Convert images into PDF documents online quickly and securely.",

    images: ["/og-image.png"],
  },
};

export default function Page() {
  return <ImageToPdfClient />;
}