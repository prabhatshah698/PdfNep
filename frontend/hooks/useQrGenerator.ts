"use client";

import { useState } from "react";
import * as QRCode from "qrcode";

export default function useQrGenerator() {
  const [text, setText] = useState("");

  const [size, setSize] = useState(300);

  const [foreground, setForeground] = useState("#000000");

  const [background, setBackground] = useState("#FFFFFF");

  const [margin, setMargin] = useState(2);

  const [imageUrl, setImageUrl] = useState("");

  const [loading, setLoading] = useState(false);

  // =========================
  // Generate QR
  // =========================

  const generate = async () => {
    if (!text.trim()) {
      alert("Please enter text or URL.");
      return;
    }

    try {
      setLoading(true);

      const url = await QRCode.toDataURL(text, {
        width: size,
        margin,
        color: {
          dark: foreground,
          light: background,
        },
      });

      setImageUrl(url);
    } catch (error) {
      console.error(error);
      alert("Failed to generate QR Code.");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Download PNG
  // =========================

  const download = () => {
    if (!imageUrl) return;

    const link = document.createElement("a");

    link.href = imageUrl;

    link.download = "qr-code.png";

    document.body.appendChild(link);

    link.click();

    link.remove();
  };

  // =========================
  // Reset
  // =========================

  const reset = () => {
    setText("");
    setImageUrl("");
    setForeground("#000000");
    setBackground("#FFFFFF");
    setSize(300);
    setMargin(2);
  };

  return {
    text,
    setText,

    size,
    setSize,

    foreground,
    setForeground,

    background,
    setBackground,

    margin,
    setMargin,

    imageUrl,

    loading,

    generate,

    download,

    reset,
  };
}