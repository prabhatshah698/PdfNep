"use client";

import { useState } from "react";
import axios from "axios";

import API_URL from "@/lib/api";

export default function usePptToPdf() {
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

    if (downloadUrl) {
  URL.revokeObjectURL(downloadUrl);
}

setDownloadUrl(null);
    
    const files = Array.from(selected);

    const ppt = files.find(
      (file) =>
        file.name.toLowerCase().endsWith(".ppt") ||
        file.name.toLowerCase().endsWith(".pptx")
    );

    if (!ppt) {

      alert("Please select a PowerPoint file.");

      return;
    }

    setFile(ppt);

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

        `${API_URL}/ppt-to-pdf/`,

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

const url = URL.createObjectURL(blob);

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