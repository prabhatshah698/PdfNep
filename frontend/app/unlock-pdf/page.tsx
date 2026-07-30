import type { Metadata } from "next";
import UnlockPdfClient from "./UnlockPdfClient";

export const metadata: Metadata = {
  title: "Unlock PDF Online for Free | PdfNep",

  description:
    "Remove passwords and unlock PDF files online for free with PdfNep. Access your protected PDF documents securely, quickly, and without installing any software.",

  keywords: [
    "PdfNep",
    "Unlock PDF",
    "Remove PDF Password",
    "Decrypt PDF",
    "Unprotect PDF",
    "Remove Password from PDF",
    "Unlock PDF Online",
    "Free PDF Unlocker",
    "PDF Password Remover",
    "PDF Unlock Tool",
  ],

  alternates: {
    canonical: "/unlock-pdf",
  },

  openGraph: {
    title: "Unlock PDF Online | PdfNep",

    description:
      "Remove passwords from PDF files securely and access your documents with PdfNep.",

    url: "https://pdf-nep.vercel.app/unlock-pdf",

    siteName: "PdfNep",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Unlock PDF Online | PdfNep",

    description:
      "Remove PDF passwords and unlock PDF files online for free using PdfNep.",
  },
};

export default function Page() {
  return <UnlockPdfClient />;
}