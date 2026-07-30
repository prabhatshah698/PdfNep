"use client";

import { useState } from "react";
import {
  RotateCw,
  Copy,
  Trash2,
  FileText,
  GripVertical,
} from "lucide-react";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface Props {
  id: string;
  pageNumber: number;
  thumbnail: string;
  rotation: number;
  rotatePage: (id: string) => void;
  duplicatePage: (id: string) => void;
  deletePage: (id: string) => void;
}

export default function PdfPageCard({
  id,
  pageNumber,
  thumbnail,
  rotation,
  rotatePage,
  duplicatePage,
  deletePage,
}: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    id,
  });

  const [imageError, setImageError] = useState(false);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="
        bg-white
        rounded-2xl
        border
        shadow-sm
        hover:shadow-lg
        transition
        overflow-hidden
      "
    >
      {/* Draggable Area */}
      <div
        {...attributes}
        {...listeners}
        className="
          relative
          h-72
          bg-gray-100
          flex
          items-center
          justify-center
          cursor-grab
          active:cursor-grabbing
          overflow-hidden
        "
      >
        <div
          className="
            absolute
            top-3
            right-3
            bg-white/90
            rounded-lg
            p-2
            shadow
          "
        >
          <GripVertical size={18} />
        </div>

        {!thumbnail || imageError ? (
          <div className="flex flex-col items-center text-gray-400">
            <FileText size={70} />
            <p className="mt-3 text-sm">
              Preview unavailable
            </p>
          </div>
        ) : (
          <img
            src={thumbnail}
            alt={`Page ${pageNumber}`}
            onError={() => setImageError(true)}
            className="
              w-full
              h-full
              object-contain
              transition-transform
              duration-300
              pointer-events-none
            "
            style={{
              transform: `rotate(${rotation}deg)`,
            }}
          />
        )}
      </div>

      {/* Bottom Section */}
      <div className="p-4">
        <h3 className="font-semibold text-lg">
          Page {pageNumber}
        </h3>

        <div className="flex justify-between mt-4">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              rotatePage(id);
            }}
            className="
              h-10
              w-10
              rounded-lg
              hover:bg-gray-100
              flex
              items-center
              justify-center
            "
          >
            <RotateCw size={18} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              duplicatePage(id);
            }}
            className="
              h-10
              w-10
              rounded-lg
              hover:bg-gray-100
              flex
              items-center
              justify-center
            "
          >
            <Copy size={18} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              deletePage(id);
            }}
            className="
              h-10
              w-10
              rounded-lg
              text-red-500
              hover:bg-red-50
              flex
              items-center
              justify-center
            "
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}