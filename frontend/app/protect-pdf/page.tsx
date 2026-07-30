import type { Metadata } from "next";
import ProtectPdfClient from "./ProtectPdfClient";

export const metadata: Metadata = {
  title: "Protect PDF with Password Online | PdfNep",

  description:
    "Protect PDF files with a password online for free using PdfNep. Encrypt your PDF documents with strong password protection to keep sensitive information secure.",

  keywords: [
    "PdfNep",
    "Protect PDF",
    "Password Protect PDF",
    "Encrypt PDF",
    "Secure PDF",
    "Lock PDF",
    "PDF Password Protection",
    "Protect PDF Online",
    "Free PDF Protection",
    "PDF Encryption",
  ],

  alternates: {
    canonical: "/protect-pdf",
  },

  openGraph: {
    title: "Protect PDF with Password | PdfNep",

    description:
      "Encrypt and password-protect PDF files online for free using PdfNep.",

    url: "https://pdf-nep.vercel.app/protect-pdf",

    siteName: "PdfNep",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Protect PDF with Password | PdfNep",

    description:
      "Secure your PDF files with password protection online using PdfNep.",
  },
};

export default function Page() {
  return <ProtectPdfClient />;
}