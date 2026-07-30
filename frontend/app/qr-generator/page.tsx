import type { Metadata } from "next";
import QrGeneratorClient from "./QrGeneratorClient";

export const metadata: Metadata = {
  title: "Free QR Code Generator | PdfNep",

  description:
    "Generate QR codes online for free with PdfNep. Create QR codes for URLs, text, phone numbers, email addresses, Wi-Fi, and more. Fast, secure, and easy to use.",

  keywords: [
    "PdfNep",
    "QR Code Generator",
    "Free QR Code Generator",
    "Create QR Code",
    "Generate QR Code",
    "Online QR Generator",
    "QR Code Maker",
    "URL QR Code",
    "WiFi QR Code",
    "QR Code Creator",
  ],

  alternates: {
    canonical: "/qr-generator",
  },

  openGraph: {
    title: "Free QR Code Generator | PdfNep",

    description:
      "Create custom QR codes for websites, text, email, phone numbers, and Wi-Fi instantly with PdfNep.",

    url: "https://pdf-nep.vercel.app/qr-generator",

    siteName: "PdfNep",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Free QR Code Generator | PdfNep",

    description:
      "Generate custom QR codes online for free using PdfNep.",
  },
};

export default function Page() {
  return <QrGeneratorClient />;
}