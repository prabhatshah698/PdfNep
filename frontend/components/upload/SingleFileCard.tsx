"use client";

import {
  FileText,
  Trash2,
} from "lucide-react";

interface SingleFileCardProps {
  fileName: string;
  size: number;
  onDelete: () => void;
}

export default function SingleFileCard({
  fileName,
  size,
  onDelete,
}: SingleFileCardProps) {
  return (
    <div
      className="
      bg-white
      rounded-2xl
      shadow-md
      border
      p-5
      flex
      items-center
      justify-between
      hover:shadow-lg
      transition
    "
    >
      <div className="flex items-center gap-4">

        <div
          className="
          w-14
          h-14
          rounded-xl
          bg-red-100
          flex
          items-center
          justify-center
        "
        >
          <FileText
            className="text-red-600"
            size={28}
          />
        </div>

        <div>

          <h3
            className="
            font-semibold
            text-gray-900
            break-all
          "
          >
            {fileName}
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            {(size / 1024 / 1024).toFixed(2)} MB
          </p>

        </div>

      </div>

      <button
        onClick={onDelete}
        className="
        p-3
        rounded-xl
        bg-red-100
        hover:bg-red-200
        transition
      "
      >
        <Trash2
          className="text-red-600"
          size={20}
        />
      </button>
    </div>
  );
}