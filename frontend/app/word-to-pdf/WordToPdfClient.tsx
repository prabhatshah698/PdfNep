"use client";

import { Download } from "lucide-react";

import UploadBox from "@/components/upload/UploadBox";
import ProgressBar from "@/components/upload/ProgressBar";
import ConvertButton from "@/components/upload/ConvertButton";
import SingleFileCard from "@/components/upload/SingleFileCard";

import useWordToPdf from "@/hooks/useWordToPdf";

export default function WordToPdfPage() {
  const {
  file,
  addFile,
  removeFile,
  convert,
  loading,
  progress,
  downloadUrl,
} = useWordToPdf();

  return (
    <main className="min-h-screen bg-gray-100">

      <section className="max-w-6xl mx-auto px-6 py-14">

        <h1 className="text-5xl font-bold text-center">
          Word to PDF
        </h1>

        <p className="text-center text-gray-500 mt-4">
          Convert DOC and DOCX documents into high-quality PDF files.
        </p>

        <div className="mt-10">

          <UploadBox
            onFilesSelected={addFile}
            accept=".doc,.docx"
            title="Select Word Document"
            description="or drag & drop a DOC/DOCX file here"
            buttonText="Choose Word File"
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
        group
        inline-flex
        items-center
        gap-3
        rounded-full
        bg-green-600
        px-10
        py-4
        text-lg
        font-semibold
        text-white
        shadow-lg
        transition-all
        duration-300
        hover:bg-green-700
        hover:shadow-2xl
        active:scale-95
      "
    >
      <Download
        size={22}
        className="transition-transform duration-300 group-hover:translate-y-0.5"
      />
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