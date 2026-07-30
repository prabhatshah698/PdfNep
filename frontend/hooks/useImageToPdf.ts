"use client";

import { useState } from "react";
import axios from "axios";
import { arrayMove } from "@dnd-kit/sortable";

import API_URL from "@/lib/api";
import { UploadFileType } from "@/types/file";

export default function useImageToPdf() {
  const [files, setFiles] = useState<UploadFileType[]>([]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const [pageSize, setPageSize] = useState<
    "Original" | "A4" | "A3" | "Letter" | "Legal"
  >("Original");

  const [orientation, setOrientation] = useState<
    "Portrait" | "Landscape" | "Auto"
  >("Portrait");

  const [margin, setMargin] = useState<
    "None" | "Small" | "Medium" | "Large"
  >("Medium");

  const [quality, setQuality] = useState(90);

  const [downloadUrl, setDownloadUrl] =
    useState<string | null>(null);

  // ==========================
  // Reorder Images
  // ==========================

  const reorderFiles = (
    activeId: string,
    overId: string
  ) => {
    setFiles((items) => {
      const oldIndex = items.findIndex(
        (item) => item.id === activeId
      );

      const newIndex = items.findIndex(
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
  // Add Images
  // ==========================

  const addFiles = (
    selected: FileList | File[]
  ) => {
    const newFiles: UploadFileType[] =
      Array.from(selected).map((file) => ({
        id: crypto.randomUUID(),
        file,
        preview: URL.createObjectURL(file),
        size: file.size,
      }));

    setFiles((prev) => [...prev, ...newFiles]);

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
    }

    setDownloadUrl(null);
  };

  // ==========================
  // Remove Image
  // ==========================

  const removeFile = (id: string) => {
    setFiles((prev) => {
      const file = prev.find((f) => f.id === id);

      if (file) {
        URL.revokeObjectURL(file.preview);
      }

      return prev.filter(
        (file) => file.id !== id
      );
    });

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }
  };

  // ==========================
  // Remove All
  // ==========================

  const removeAll = () => {
    files.forEach((file) =>
      URL.revokeObjectURL(file.preview)
    );

    setFiles([]);

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
    }

    setDownloadUrl(null);
  };

  // ==========================
  // Convert
  // ==========================

  const convert = async () => {
    if (files.length === 0) return;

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

      formData.append(
        "page_size",
        pageSize
      );

      formData.append(
        "orientation",
        orientation
      );

      formData.append(
        "margin",
        margin
      );

      formData.append(
        "quality",
        quality.toString()
      );

      const response = await axios.post(
        `${API_URL}/image-to-pdf`,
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
      alert("Conversion failed.");
    } finally {
      setLoading(false);
      setProgress(100);
    }
  };

  return {
    files,

    pageSize,
    setPageSize,

    orientation,
    setOrientation,

    margin,
    setMargin,

    quality,
    setQuality,

    addFiles,
    removeFile,
    removeAll,
    reorderFiles,

    convert,

    loading,
    progress,

    downloadUrl,
  };
}