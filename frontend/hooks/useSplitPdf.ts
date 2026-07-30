"use client";

import { useState } from "react";
import axios from "axios";

import API_URL from "@/lib/api";

export default function useSplitPdf() {
  const [file, setFile] = useState<File | null>(null);

  const [mode, setMode] = useState("every-page");

  const [ranges, setRanges] = useState("");

  const [pages, setPages] = useState("");

  const [interval, setInterval] = useState(2);

  const [loading, setLoading] = useState(false);

  const [progress, setProgress] = useState(0);

  const [downloadUrl, setDownloadUrl] =
    useState<string | null>(null);

  // ==========================
  // Add File
  // ==========================

  const addFile = (
    selectedFiles: FileList | File[]
  ) => {

    const files = Array.from(selectedFiles);

    const pdf = files.find(
      (file) =>
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf")
    );

    if (!pdf) {
      alert("Please select a PDF.");
      return;
    }

    setFile(pdf);

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
    }

    setDownloadUrl(null);
  };

  // ==========================
  // Remove File
  // ==========================

  const removeFile = () => {

    setFile(null);

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
    }

    setDownloadUrl(null);

  };

  // ==========================
  // Split PDF
  // ==========================

  const convert = async () => {

    if (!file) {
      alert("Please select a PDF.");
      return;
    }

    try {

      setLoading(true);

      setProgress(0);

      const formData = new FormData();

      formData.append("file", file);

      formData.append("mode", mode);

      if (mode === "range") {
        formData.append("ranges", ranges);
      }

      if (mode === "specific") {
        formData.append("pages", pages);
      }

      if (mode === "interval") {
        formData.append(
          "interval",
          interval.toString()
        );
      }

      const response = await axios.post(
        `${API_URL}/split-pdf`,
        formData,
        {
          responseType: "blob",

          onUploadProgress: (event) => {

            if (!event.total) return;

            setProgress(
              Math.round(
                (event.loaded * 100) /
                  event.total
              )
            );

          },
        }
      );

      const blob = new Blob(
        [response.data],
        {
          type: "application/zip",
        }
      );

      if (downloadUrl) {
        URL.revokeObjectURL(downloadUrl);
      }

      const url =
        URL.createObjectURL(blob);

      setDownloadUrl(url);

    } catch (error) {

      console.error(error);

      alert("Failed to split PDF.");

    } finally {

      setLoading(false);

      setProgress(0);

    }

  };

  return {

    file,

    addFile,

    removeFile,

    mode,
    setMode,

    ranges,
    setRanges,

    pages,
    setPages,

    interval,
    setInterval,

    loading,

    progress,

    convert,

    downloadUrl,

  };
}