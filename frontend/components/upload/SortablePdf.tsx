"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FileText, Trash2, GripVertical } from "lucide-react";

interface Props {
  id: string;
  fileName: string;
  size: number;
  onDelete: () => void;
}

export default function SortablePdf({
  id,
  fileName,
  size,
  onDelete,
}: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white rounded-xl shadow border p-4"
    >
      <div className="flex justify-between items-start">

        <div
          {...attributes}
          {...listeners}
          className="cursor-grab"
        >
          <GripVertical size={20} />
        </div>

        <button
          onClick={onDelete}
          className="text-red-500 hover:text-red-700"
        >
          <Trash2 size={18} />
        </button>

      </div>

      <div className="flex justify-center mt-5">
        <FileText
          size={70}
          className="text-red-600"
        />
      </div>

      <div className="mt-4">

        <p className="font-medium break-all text-center">
          {fileName}
        </p>

        <p className="text-sm text-gray-500 text-center mt-2">
          {(size / 1024 / 1024).toFixed(2)} MB
        </p>

      </div>

    </div>
  );
}