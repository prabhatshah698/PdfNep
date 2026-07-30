"use client";

import { useState } from "react";
import axios from "axios";

import API_URL from "@/lib/api";
import toast from "react-hot-toast";

export default function useUnlockPdf() {
  const [file, setFile] = useState<File | null>(null);

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [progress, setProgress] =
    useState(0);

  const [downloadUrl, setDownloadUrl] =
    useState<string | null>(null);

  // ==========================
  // Upload PDF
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

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }

    setFile(pdf);
  };

  // ==========================
  // Remove PDF
  // ==========================

  const removeFile = () => {
    setFile(null);

    setPassword("");

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
    }

    setDownloadUrl(null);
  };

  // ==========================
  // Unlock PDF
  // ==========================

  const convert = async () => {
    if (!file) {
      toast.error("Please upload a PDF.");
      return;
    }

    if (!password) {
      // alert("");
      toast.error("Incorrect password.");
      return;
    }

    try {
      setLoading(true);

      setProgress(0);

      if (downloadUrl) {
        URL.revokeObjectURL(downloadUrl);
        setDownloadUrl(null);
      }

      const formData = new FormData();

      formData.append("file", file);

      formData.append(
        "password",
        password
      );

      const response = await axios.post(
        `${API_URL}/unlock-pdf`,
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

      const url =
        URL.createObjectURL(blob);

      setDownloadUrl(url);

    } catch (error) {
      console.error(error);

      toast.error("Incorrect password.");
    } finally {
      setLoading(false);

      setProgress(0);
    }
  };

  return {
    file,

    password,
    setPassword,

    loading,
    progress,

    downloadUrl,

    addFile,
    removeFile,

    convert,
  };
}