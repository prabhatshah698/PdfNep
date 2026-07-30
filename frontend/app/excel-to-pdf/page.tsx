import type { Metadata } from "next";
import ExcelToPdfClient from "./ExcelToPdfClient";

export const metadata: Metadata = {
  title: "Excel to PDF Converter",

  description:
    "Convert Excel spreadsheets (XLS and XLSX) to high-quality PDF files online for free with PdfNep. Preserve tables, formatting, charts, and layouts without installing any software.",

  keywords: [
    "PdfNep",
    "Excel to PDF",
    "XLS to PDF",
    "XLSX to PDF",
    "Convert Excel to PDF",
    "Spreadsheet to PDF",
    "Online Excel to PDF",
    "Free Excel to PDF Converter",
    "Excel PDF Converter",
  ],

  alternates: {
    canonical: "/excel-to-pdf",
  },

  openGraph: {
    title: "Excel to PDF Converter | PdfNep",

    description:
      "Convert Excel spreadsheets into PDF documents online quickly, securely, and for free using PdfNep.",

    url: "https://pdf-nep.vercel.app/excel-to-pdf",

    siteName: "PdfNep",

    type: "website",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Excel to PDF Converter | PdfNep",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Excel to PDF Converter | PdfNep",

    description:
      "Convert Excel spreadsheets (XLS/XLSX) to PDF online for free with PdfNep.",

    images: ["/og-image.png"],
  },
};

export default function Page() {
  return <ExcelToPdfClient />;
}