"use client";

import { Loader2, FileOutput } from "lucide-react";

interface Props {
  loading: boolean;
  disabled: boolean;
  onClick: () => void;

  buttonText?: string;
  loadingText?: string;
}

export default function ConvertButton({
  loading,
  disabled,
  onClick,
  buttonText = "Convert",
  loadingText = "Converting...",
}: Props) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className="
        mt-8
        w-full
        rounded-xl
        bg-red-600
        py-4
        text-lg
        font-semibold
        text-white
        hover:bg-red-700
        disabled:opacity-50
        disabled:cursor-not-allowed
        flex
        justify-center
        items-center
        gap-3
        transition
      "
    >
      {loading ? (
        <>
          <Loader2 className="animate-spin h-5 w-5" />
          {loadingText}
        </>
      ) : (
        <>
          <FileOutput className="h-5 w-5" />
          {buttonText}
        </>
      )}
    </button>
  );
}