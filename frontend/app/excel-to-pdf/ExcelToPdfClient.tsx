"use client";

import { Download } from "lucide-react";

import UploadBox from "@/components/upload/UploadBox";
import ProgressBar from "@/components/upload/ProgressBar";
import ConvertButton from "@/components/upload/ConvertButton";
import SingleFileCard from "@/components/upload/SingleFileCard";

import useExcelToPdf from "@/hooks/useExcelToPdf";

export default function ExcelToPdfPage() {
  const {
    file,
    addFile,
    removeFile,
    convert,
    loading,
    progress,
    downloadUrl,
  } = useExcelToPdf();

  return (
    <main className="min-h-screen bg-gray-100">

      <section className="max-w-6xl mx-auto px-6 py-14">

        <h1 className="text-5xl font-bold text-center">
          Excel to PDF
        </h1>

        <p className="text-center text-gray-500 mt-4">
          Convert XLS and XLSX spreadsheets into high-quality PDF files while preserving formatting.
        </p>

        <div className="mt-10">

          <UploadBox
            onFilesSelected={addFile}
            accept=".xls,.xlsx"
            title="Select Excel Spreadsheet"
            description="or drag & drop an XLS/XLSX file here"
            buttonText="Choose Excel File"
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
              loadingText="Converting Excel..."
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
        from-green-600
        to-emerald-600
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
        hover:from-green-700
        hover:to-emerald-700
        active:scale-95
      "
                >
                  <Download size={20} />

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