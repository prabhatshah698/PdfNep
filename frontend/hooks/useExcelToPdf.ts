"use client";

import { useState } from "react";
import axios from "axios";

import API_URL from "@/lib/api";

export default function useExcelToPdf() {
  const [file, setFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);

  const [progress, setProgress] = useState(0);

  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  // ==========================
  // Add Excel File
  // ==========================

  const addFile = (selectedFiles: FileList | File[]) => {
    const files = Array.from(selectedFiles);

    const excelFile = files.find((file) =>
      /\.(xlsx|xls)$/i.test(file.name)
    );

    if (!excelFile) {
      alert("Please select a valid Excel file.");
      return;
    }

    setFile(excelFile);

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
  // Convert
  // ==========================

  const convert = async () => {
    if (!file) {
      alert("Please select an Excel file.");
      return;
    }

    try {
      setLoading(true);
      setProgress(0);

      const formData = new FormData();

      formData.append("file", file);

      const response = await axios.post(
        `${API_URL}/excel-to-pdf`,
        formData,
        {
          responseType: "blob",

          onUploadProgress: (event) => {
            if (!event.total) return;

            setProgress(
              Math.round(
                (event.loaded * 100) / event.total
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
    } catch (error) {
      console.error(error);

      alert("Failed to convert Excel to PDF.");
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