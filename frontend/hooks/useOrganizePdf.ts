"use client";

import { useState } from "react";
import axios from "axios";
import { arrayMove } from "@dnd-kit/sortable";

import API_URL from "@/lib/api";

export interface PdfPage {
  id: string;
  pageNumber: number;
  rotation: number;
  thumbnail: string;
}

export default function useOrganizePdf() {
  const [file, setFile] = useState<File | null>(null);

  const [pages, setPages] = useState<PdfPage[]>([]);

  const [loading, setLoading] = useState(false);

  const [progress, setProgress] = useState(0);

  const [uploading, setUploading] = useState(false);

  const [uploadProgress, setUploadProgress] = useState(0);

  const [downloadUrl, setDownloadUrl] =
    useState<string | null>(null);

  // ==========================
  // Upload PDF
  // ==========================

  const addFile = async (
    selectedFiles: FileList | File[]
  ) => {

    const files = Array.from(selectedFiles);

    const pdf = files.find(
      (f) =>
        f.type === "application/pdf" ||
        f.name.toLowerCase().endsWith(".pdf")
    );

    if (!pdf) {
      alert("Please select a PDF.");
      return;
    }

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }

    setUploading(true);
    setUploadProgress(0);

    try {

      const formData = new FormData();

      formData.append("file", pdf);

      const response = await axios.post(
        `${API_URL}/organize-pdf/preview`,
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },

          onUploadProgress: (event) => {

            if (!event.total) return;

            setUploadProgress(
              Math.round(
                (event.loaded * 100) /
                  event.total
              )
            );
          },
        }
      );

      setUploadProgress(100);

      setFile(pdf);

      setPages(response.data.pages);

    } catch (error) {

      console.error(error);

      alert("Unable to load PDF.");

    } finally {

      setUploading(false);

    }
  };

  // ==========================
  // Remove PDF
  // ==========================

  const removeFile = () => {
    setFile(null);

    setPages([]);

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
    }

    setDownloadUrl(null);
  };

  // ==========================
  // Reorder Pages
  // ==========================

  const reorderPages = (
    activeId: string,
    overId: string
  ) => {
    setPages((items) => {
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

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }
  };

  // ==========================
  // Rotate Page
  // ==========================

  const rotatePage = (id: string) => {
    setPages((prev) =>
      prev.map((page) =>
        page.id === id
          ? {
              ...page,
              rotation:
                (page.rotation + 90) % 360,
            }
          : page
      )
    );

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }
  };

  // ==========================
  // Delete Page
  // ==========================

  const deletePage = (id: string) => {

    setPages((prev) =>
      prev.filter(
        (page) => page.id !== id
      )
    );

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }
  };

  // ==========================
  // Duplicate Page
  // ==========================

  const duplicatePage = (
    id: string
  ) => {

    setPages((prev) => {

      const index = prev.findIndex(
        (p) => p.id === id
      );

      if (index === -1) return prev;

      const copy = {
        ...prev[index],
        id: crypto.randomUUID(),
      };

      const updated = [...prev];

      updated.splice(
        index + 1,
        0,
        copy
      );

      return updated;
    });

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }
  };

  // ==========================
  // Save Organized PDF
  // ==========================

  const convert = async () => {

    if (!file) return;

    try {

      setLoading(true);

      setProgress(0);

      if (downloadUrl) {
        URL.revokeObjectURL(downloadUrl);
        setDownloadUrl(null);
      }

      const formData =
        new FormData();

      formData.append(
        "file",
        file
      );

      formData.append(
        "order",
        JSON.stringify(
          pages.map(
            (p) => p.pageNumber
          )
        )
      );

      formData.append(
        "rotation",
        JSON.stringify(
          Object.fromEntries(
            pages.map((p) => [
              p.pageNumber,
              p.rotation,
            ])
          )
        )
      );

      const response =
        await axios.post(
          `${API_URL}/organize-pdf`,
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

      const url =
        URL.createObjectURL(blob);

      setDownloadUrl(url);

    } catch (error) {

      console.error(error);

      alert(
        "Failed to organize PDF."
      );

    } finally {

      setLoading(false);

      setProgress(0);
    }
  };

  return {
    file,

    pages,
    setPages,

    loading,
    progress,

    uploading,
    uploadProgress,

    downloadUrl,

    addFile,

    removeFile,

    reorderPages,

    rotatePage,

    deletePage,

    duplicatePage,

    convert,
  };
}