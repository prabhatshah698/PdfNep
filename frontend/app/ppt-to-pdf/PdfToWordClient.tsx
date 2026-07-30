"use client";

import UploadBox from "@/components/upload/UploadBox";
import ProgressBar from "@/components/upload/ProgressBar";
import ConvertButton from "@/components/upload/ConvertButton";
import SingleFileCard from "@/components/upload/SingleFileCard";

import usePptToPdf from "@/hooks/usePptToPdf";

export default function PptToPdfPage() {
  const {
  file,
  addFile,
  removeFile,
  convert,
  loading,
  progress,
  downloadUrl,
} = usePptToPdf();

  return (
    <main className="min-h-screen bg-gray-100">

      <section className="max-w-6xl mx-auto px-6 py-14">

        <h1 className="text-5xl font-bold text-center">
          PPT to PDF
        </h1>

        <p className="text-center text-gray-500 mt-4">
          Convert PowerPoint presentations into professional PDF documents.
        </p>

        <div className="mt-10">

          <UploadBox
            onFilesSelected={addFile}
            accept=".ppt,.pptx"
            title="Select PowerPoint"
            description="or drag & drop a PPT/PPTX file here"
            buttonText="Choose Presentation"
          />

        </div>

        {file && (
          <>

            <div className="mt-10">

              <SingleFileCard
                fileName={file.name}
                size={file.size}
                onDelete={removeFile}
              />

            </div>

            {loading && (
              <ProgressBar progress={progress} />
            )}

            <ConvertButton
              loading={loading}
              disabled={!file || loading}
              onClick={convert}
              buttonText="Convert to PDF"
              loadingText="Converting..."
            />

            {downloadUrl && !loading && (
  <div className="mt-8 flex justify-center">
    <a
      href={downloadUrl}
      download={`${file?.name.replace(/\.[^/.]+$/, "")}.pdf`}
      className="
        inline-flex
        items-center
        gap-3
        rounded-xl
        bg-gradient-to-r
        from-red-600
        to-orange-500
        px-8
        py-3.5
        text-base
        font-semibold
        text-white
        shadow-lg
        transition-all
        duration-300
        hover:-translate-y-0.5
        hover:shadow-xl
        hover:from-red-700
        hover:to-orange-600
        active:scale-95
      "
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 4v10m0 0l-4-4m4 4l4-4M5 20h14"
        />
      </svg>

      Download PDF
    </a>
  </div>
)}

          </>
        )}

      </section>

    </main>
  );
}