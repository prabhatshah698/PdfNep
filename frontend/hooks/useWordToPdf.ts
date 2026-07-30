"use client";

import { useState } from "react";
import axios from "axios";

import API_URL from "@/lib/api";

export default function useWordToPdf() {
  const [file, setFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);

  const [progress, setProgress] = useState(0);

  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  // ==========================
  // Add File
  // ==========================

  const addFile = (
    selected: FileList | File[]
  ) => {

    const files = Array.from(selected);

    const doc = files.find(
      (file) =>
        file.name.toLowerCase().endsWith(".doc") ||
        file.name.toLowerCase().endsWith(".docx")
    );

    if (!doc) {

      alert("Please select a Word document.");

      return;
    }

    setFile(doc);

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
  // Convert
  // ==========================

  const convert = async () => {

    if (!file) return;

    try {

      setLoading(true);

      setProgress(0);

      const formData = new FormData();

      formData.append("file", file);

      const response = await axios.post(

        `${API_URL}/word-to-pdf/`,

        formData,

        {

          responseType: "blob",

          onUploadProgress(event) {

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

      const blob = new Blob([response.data], {
  type: "application/pdf",
});

const url = window.URL.createObjectURL(blob);

setDownloadUrl(url);

    } catch (err) {

      console.error(err);

      alert("Conversion failed.");

    } finally {

      setLoading(false);

      setProgress(0);

    }

  };

  return {
  file,
  addFile,
  removeFile,
  convert,
  loading,
  progress,
  downloadUrl,
};

}