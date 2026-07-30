"use client";

import { useState } from "react";
import axios from "axios";

import API_URL from "@/lib/api";

export interface PdfFile {
  id: string;
  file: File;
  size: number;
}

export default function useCompressPdf() {
  const [files, setFiles] = useState<PdfFile[]>([]);

  const [loading, setLoading] = useState(false);

  const [progress, setProgress] = useState(0);

  const [targetSize, setTargetSize] =
    useState("");

  const [downloadUrl, setDownloadUrl] =
    useState<string | null>(null);

  // ==========================
  // Add PDF
  // ==========================

  const addFiles = (
    selectedFiles: FileList | File[]
  ) => {

    const list = Array.from(selectedFiles);

    const pdf = list.find(
      file =>
        file.type === "application/pdf" ||
        file.name
          .toLowerCase()
          .endsWith(".pdf")
    );

    if (!pdf) {
      alert("Please select a PDF file.");
      return;
    }

    setFiles([
      {
        id:
          crypto.randomUUID?.() ??
          Math.random()
            .toString(36)
            .substring(2),

        file: pdf,

        size: pdf.size,
      },
    ]);

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
    }

    setDownloadUrl(null);

  };

  // ==========================
  // Remove File
  // ==========================

  const removeFile = (
    id: string
  ) => {

    setFiles(prev =>
      prev.filter(
        file => file.id !== id
      )
    );

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
    }

    setDownloadUrl(null);

  };

  // ==========================
  // Compress PDF
  // ==========================

  const convert = async () => {

    if (files.length === 0) {
      alert("Please select a PDF.");
      return;
    }

    try {

      setLoading(true);

      setProgress(0);

      const formData =
        new FormData();

      formData.append(
        "file",
        files[0].file
      );

      if (targetSize) {
        formData.append(
          "target_size",
          targetSize
        );
      }

      const response =
        await axios.post(
          `${API_URL}/pdf-compressor`,
          formData,
          {
            responseType: "blob",

            onUploadProgress: (
              event
            ) => {

              if (!event.total)
                return;

              setProgress(
                Math.round(
                  (event.loaded *
                    100) /
                    event.total
                )
              );

            },
          }
        );

      const blob = new Blob(
        [response.data],
        {
          type: "application/pdf",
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

      alert(
        "Failed to compress PDF."
      );

    } finally {

      setLoading(false);

      setProgress(0);

    }

  };

  return {

    files,

    addFiles,

    removeFile,

    loading,

    progress,

    convert,

    targetSize,

    setTargetSize,

    downloadUrl,

  };
}