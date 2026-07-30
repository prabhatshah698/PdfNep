"use client";

import Image from "next/image";
import { Trash2 } from "lucide-react";

interface Props {
  preview: string;
  fileName: string;
  size: number;
  onDelete: () => void;
}

export default function FileCard({
  preview,
  fileName,
  size,
  onDelete,
}: Props) {
  return (
    <div className="rounded-xl border bg-white shadow hover:shadow-lg transition">

      <div className="relative h-40 w-full">

        <Image
          src={preview}
          alt={fileName}
          fill
          className="object-cover rounded-t-xl"
        />

      </div>

      <div className="p-4">

        <h3
          className="font-medium truncate"
          title={fileName}
        >
          {fileName}
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          {(size / 1024 / 1024).toFixed(2)} MB
        </p>

        <button
          onClick={onDelete}
          className="
          mt-4
          w-full
          flex
          justify-center
          items-center
          gap-2
          rounded-lg
          bg-red-500
          py-2
          text-white
          hover:bg-red-600"
        >
          <Trash2 size={18} />
          Remove
        </button>

      </div>

    </div>
  );
}