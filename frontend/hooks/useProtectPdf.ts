"use client";

import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

import API_URL from "@/lib/api";

export default function useProtectPdf() {
  const [file, setFile] = useState<File | null>(null);

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] =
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

    setConfirmPassword("");

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
    }

    setDownloadUrl(null);
  };

  // ==========================
  // Protect PDF
  // ==========================

  const convert = async () => {
    if (!file) {
      // alert("Please upload a PDF.");
      toast.error("Incorrect password.");
      return;
    }

    if (!password) {
      toast.error("Password is required.");
      return;
    }

    if (password.length < 4) {
      toast.error("Password must be at least 4 characters.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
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
        `${API_URL}/protect-pdf`,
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

    } catch (err) {
      console.error(err);

      alert("Failed to protect PDF.");
    } finally {
      setLoading(false);

      setProgress(0);
    }
  };

  return {
    file,

    password,
    setPassword,

    confirmPassword,
    setConfirmPassword,

    loading,
    progress,

    downloadUrl,

    addFile,
    removeFile,

    convert,
  };
}