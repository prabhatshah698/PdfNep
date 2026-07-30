"use client";

import { Download } from "lucide-react";

import UploadBox from "@/components/upload/UploadBox";
import SingleFileCard from "@/components/upload/SingleFileCard";
import ProgressBar from "@/components/upload/ProgressBar";
import ConvertButton from "@/components/upload/ConvertButton";

import SplitPdfSettings from "@/components/settings/SplitPdfSettings";

import useSplitPdf from "@/hooks/useSplitPdf";

export default function SplitPdfPage() {
  const {
    file,
    addFile,
    removeFile,

    mode,
    setMode,

    ranges,
    setRanges,

    pages,
    setPages,

    interval,
    setInterval,

    loading,
    progress,

    convert,

    downloadUrl,
  } = useSplitPdf();

  return (
    <main className="min-h-screen bg-gray-100">
      <section className="max-w-6xl mx-auto px-6 py-14">

        <h1 className="text-5xl font-bold text-center">
          Split PDF
        </h1>

        <p className="text-center text-gray-500 mt-4">
          Split one PDF into multiple PDF documents.
        </p>

        <div className="mt-10">

          <UploadBox
            onFilesSelected={addFile}
            accept=".pdf,application/pdf"
            title="Select PDF"
            description="or drag & drop a PDF here"
            buttonText="Choose PDF"
          />

        </div>

        {file && (
          <>

            <div className="mt-8">

              <SingleFileCard
                fileName={file.name}
                size={file.size}
                onDelete={removeFile}
              />

            </div>

            <div className="mt-8">

              <SplitPdfSettings
                mode={mode}
                setMode={setMode}

                ranges={ranges}
                setRanges={setRanges}

                pages={pages}
                setPages={setPages}

                interval={interval}
                setInterval={setInterval}
              />

            </div>

            {loading && (
              <div className="mt-8">
                <ProgressBar progress={progress} />
              </div>
            )}

            <div className="mt-8">

              <ConvertButton
                loading={loading}
                disabled={!file || loading}
                onClick={convert}
                buttonText="Split PDF"
                loadingText="Splitting PDF..."
              />

            </div>

            {downloadUrl && !loading && (

              <div className="mt-8 flex justify-center">

                <a
                  href={downloadUrl}
                  download={
                    file
                      ? `${file.name.replace(
                          /\.[^/.]+$/,
                          ""
                        )}_PdfNep.zip`
                      : "split.zip"
                  }
                  className="
                    inline-flex
                    items-center
                    gap-3
                    rounded-xl
                    bg-gradient-to-r
                    from-cyan-600
                    to-sky-600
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
                    hover:from-cyan-700
                    hover:to-sky-700
                    active:scale-95
                  "
                >

                  <Download size={20} />

                  Download Split ZIP

                </a>

              </div>

            )}

          </>
        )}

      </section>
    </main>
  );
}