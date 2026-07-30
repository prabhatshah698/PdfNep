"use client";

import { Download } from "lucide-react";

import UploadBox from "@/components/upload/UploadBox";
import ProgressBar from "@/components/upload/ProgressBar";
import ConvertButton from "@/components/upload/ConvertButton";

import useCompressPdf from "@/hooks/useCompressPdf";
import SortablePdf from "@/components/upload/SortablePdf";

export default function CompressPdf() {
  const {
    files,
    addFiles,
    removeFile,

    loading,
    progress,

    convert,

    downloadUrl,
  } = useCompressPdf();

  const totalSize = files.reduce(
    (sum, item) => sum + item.size,
    0
  );

  return (
    <main className="min-h-screen bg-gray-100">
      <section className="max-w-7xl mx-auto px-6 py-14">

        <h1 className="text-5xl font-bold text-center">
          Compress PDF
        </h1>

        <p className="text-center text-gray-500 mt-4">
          Reduce PDF file size while maintaining the best possible quality.
        </p>

        <div className="mt-10">

          <UploadBox
            onFilesSelected={addFiles}
            accept=".pdf,application/pdf"
            title="Select PDF"
            description="Upload a PDF to compress"
            buttonText="Choose PDF"
          />

        </div>

        {files.length > 0 && (
          <>

            <div className="mt-10 flex justify-between">

              <div>

                <h2 className="text-xl font-bold">
                  Selected PDF
                </h2>

                <p className="text-gray-500">
                  {files.length} File
                </p>

              </div>

              <div className="text-right">

                <h2 className="font-bold">
                  Total Size
                </h2>

                <p className="text-gray-500">
                  {(totalSize / 1024 / 1024).toFixed(2)} MB
                </p>

              </div>

            </div>

            <div className="mt-6">

              {files.map((file) => (
                <SortablePdf
                  key={file.id}
                  id={file.id}
                  fileName={file.file.name}
                  size={file.size}
                  onDelete={() => removeFile(file.id)}
                />
              ))}

            </div>

            {loading && (
              <div className="mt-8">
                <ProgressBar progress={progress} />
              </div>
            )}

            <div className="mt-8">

              <ConvertButton
                loading={loading}
                disabled={loading || files.length === 0}
                onClick={convert}
                buttonText="Compress PDF"
                loadingText="Compressing PDF..."
              />

            </div>

            {downloadUrl && !loading && (

              <div className="mt-8 flex justify-center">

                <a
                  href={downloadUrl}
                  download={
                    files.length
                      ? `${files[0].file.name.replace(
                          /\.[^/.]+$/,
                          ""
                        )}_PdfNep.pdf`
                      : "compressed.pdf"
                  }
                  className="
                    inline-flex
                    items-center
                    gap-3
                    rounded-xl
                    bg-gradient-to-r
                    from-emerald-600
                    to-green-600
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
                    hover:from-emerald-700
                    hover:to-green-700
                    active:scale-95
                  "
                >
                  <Download size={20} />

                  Download Compressed PDF

                </a>

              </div>

            )}

          </>
        )}

      </section>
    </main>
  );
}