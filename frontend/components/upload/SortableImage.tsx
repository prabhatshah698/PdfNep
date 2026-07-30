"use client";

import Image from "next/image";
import { Trash2, GripVertical } from "lucide-react";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface Props {
  id: string;
  preview: string;
  fileName: string;
  size: number;
  onDelete: () => void;
}

export default function SortableImage({
  id,
  preview,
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
      className="rounded-xl border bg-white shadow"
    >
      <div className="relative h-40">

        <Image
          src={preview}
          alt={fileName}
          fill
          className="object-cover rounded-t-xl"
        />

      </div>

      <div className="p-4">

        <div className="flex justify-between items-center">

          <div>

            <h3 className="font-semibold truncate">
              {fileName}
            </h3>

            <p className="text-sm text-gray-500">
              {(size / 1024 / 1024).toFixed(2)} MB
            </p>

          </div>

          <button
            {...attributes}
            {...listeners}
          >
            <GripVertical />
          </button>

        </div>

        <button
          onClick={onDelete}
          className="
          mt-4
          w-full
          bg-red-500
          text-white
          py-2
          rounded-lg
          flex
          justify-center
          gap-2"
        >
          <Trash2 size={18} />
          Remove
        </button>

      </div>

    </div>
  );
}