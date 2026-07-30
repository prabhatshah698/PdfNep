"use client";

import { useState } from "react";
import axios from "axios";
import { arrayMove } from "@dnd-kit/sortable";

import API_URL from "@/lib/api";

export interface PdfFile {
  id: string;
  file: File;
  size: number;
}

export default function useMergePdf() {
  const [files, setFiles] = useState<PdfFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const [downloadUrl, setDownloadUrl] =
    useState<string | null>(null);

  // ==========================
  // Add PDFs
  // ==========================

  const addFiles = (
    selectedFiles: FileList | File[]
  ) => {
    const fileArray = Array.from(selectedFiles);

    const pdfs = fileArray.filter(
      (file) =>
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf")
    );

    const newFiles: PdfFile[] = pdfs.map(
      (file) => ({
        id:
          crypto.randomUUID?.() ??
          Math.random()
            .toString(36)
            .substring(2, 11),
        file,
        size: file.size,
      })
    );

    setFiles((prev) => [
      ...prev,
      ...newFiles,
    ]);

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
    }

    setDownloadUrl(null);
  };

  // ==========================
  // Remove PDF
  // ==========================

  const removeFile = (id: string) => {
    setFiles((prev) =>
      prev.filter(
        (file) => file.id !== id
      )
    );

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }
  };

  // ==========================
  // Remove All
  // ==========================

  const removeAll = () => {
    setFiles([]);

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
    }

    setDownloadUrl(null);
  };

  // ==========================
  // Reorder PDFs
  // ==========================

  const reorderFiles = (
    activeId: string,
    overId: string
  ) => {
    setFiles((items) => {
      const oldIndex =
        items.findIndex(
          (item) => item.id === activeId
        );

      const newIndex =
        items.findIndex(
          (item) => item.id === overId
        );

      return arrayMove(
        items,
        oldIndex,
        newIndex
      );
    });
  };

  // ==========================
  // Merge PDFs
  // ==========================

  const convert = async () => {
    if (files.length < 2) {
      alert(
        "Please select at least 2 PDF files."
      );
      return;
    }

    try {
      setLoading(true);
      setProgress(0);

      const formData = new FormData();

      files.forEach((item) => {
        formData.append(
          "files",
          item.file
        );
      });

      const response =
        await axios.post(
          `${API_URL}/merge-pdf`,
          formData,
          {
            responseType: "blob",

            onUploadProgress: (
              event
            ) => {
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
          type: "application/pdf",
        }
      );

      if (downloadUrl) {
        URL.revokeObjectURL(downloadUrl);
      }

      const url =
        URL.createObjectURL(blob);

      setDownloadUrl(url);

    } catch (err) {
      console.error(err);
      alert("Failed to merge PDFs.");
    } finally {
      setLoading(false);
      setProgress(0);
    }
  };

  return {
    files,

    addFiles,
    removeFile,
    removeAll,

    reorderFiles,

    loading,
    progress,

    convert,

    downloadUrl,
  };
}