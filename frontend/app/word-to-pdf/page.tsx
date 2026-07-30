import type { Metadata } from "next";
import WordToPdfClient from "./WordToPdfClient";

export const metadata: Metadata = {
  title: "Word to PDF Converter",
  description:
    "Convert Word documents to PDF online for free with PdfNep.",
};

export default function Page() {
  return <WordToPdfClient />;
}