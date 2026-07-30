import type { Metadata } from "next";
import OrganizePdfClient from "./OrganizePdfClient";

export const metadata: Metadata = {
  title: "Organize PDF Pages Online for Free | PdfNep",

  description:
    "Organize PDF pages online with PdfNep. Reorder, rotate, delete, and arrange PDF pages quickly, securely, and for free without installing any software.",

  keywords: [
    "PdfNep",
    "Organize PDF",
    "Reorder PDF Pages",
    "Arrange PDF",
    "Rotate PDF Pages",
    "Delete PDF Pages",
    "Manage PDF Pages",
    "PDF Organizer",
    "Organize PDF Online",
    "Free PDF Organizer",
  ],

  alternates: {
    canonical: "/organize-pdf",
  },

  openGraph: {
    title: "Organize PDF Pages Online | PdfNep",

    description:
      "Reorder, rotate, remove, and organize PDF pages online with PdfNep.",

    url: "https://pdf-nep.vercel.app/organize-pdf",

    siteName: "PdfNep",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Organize PDF Pages Online | PdfNep",

    description:
      "Arrange, reorder, rotate, and organize PDF pages online for free using PdfNep.",
  },
};

export default function Page() {
  return <OrganizePdfClient />;
}