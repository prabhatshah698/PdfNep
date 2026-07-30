"use client";

import { Trash2, FileText } from "lucide-react";

interface Props {
  totalPages: number;
  onRemove: () => void;
}

export default function PdfToolbar({
  totalPages,
  onRemove,
}: Props) {
  return (
    <div
      className="
        mt-10
        bg-white
        rounded-2xl
        shadow-sm
        border
        p-6
        flex
        flex-col
        md:flex-row
        md:items-center
        md:justify-between
        gap-6
      "
    >
      <div className="flex items-center gap-4">

        <div
          className="
            h-14
            w-14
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

          <h2 className="text-xl font-bold">
            PDF Loaded
          </h2>

          <p className="text-gray-500">
            {totalPages} Pages
          </p>

        </div>

      </div>

      <button
        onClick={onRemove}
        className="
          flex
          items-center
          gap-2
          bg-red-600
          hover:bg-red-700
          text-white
          px-5
          py-3
          rounded-xl
          transition
        "
      >
        <Trash2 size={18} />

        Remove PDF

      </button>
    </div>
  );
}