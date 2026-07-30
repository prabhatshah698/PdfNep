"use client";

interface ProgressBarProps {
  progress: number;
}

export default function ProgressBar({
  progress,
}: ProgressBarProps) {
  return (
    <div className="mt-6">

      <div className="flex justify-between text-sm mb-2">

        <span>Uploading...</span>

        <span>{progress}%</span>

      </div>

      <div className="h-3 rounded-full bg-gray-200 overflow-hidden">

        <div
          className="
          h-full
          bg-red-500
          transition-all
          duration-300"
          style={{
            width: `${progress}%`,
          }}
        />

      </div>

    </div>
  );
}