"use client";

import { Download } from "lucide-react";

import UploadBox from "@/components/upload/UploadBox";
import ProgressBar from "@/components/upload/ProgressBar";
import ConvertButton from "@/components/upload/ConvertButton";
import UploadingOverlay from "@/components/upload/UploadingOverlay";

import PdfToolbar from "@/components/organize/PdfToolbar";
import PageGrid from "@/components/organize/PageGrid";

import useOrganizePdf from "@/hooks/useOrganizePdf";

export default function OrganizePdfPage() {
  const {
    file,
    pages,

    loading,
    progress,

    uploading,
    uploadProgress,

    downloadUrl,

    addFile,
    removeFile,

    reorderPages,
    rotatePage,
    deletePage,
    duplicatePage,

    convert,
  } = useOrganizePdf();

  return (
    <>
      {uploading && (
        <UploadingOverlay
          progress={uploadProgress}
        />
      )}

      <main className="min-h-screen bg-gray-100">
        <section className="max-w-7xl mx-auto px-6 py-14">
          <h1 className="text-5xl font-bold text-center">
            Organize PDF
          </h1>

          <p className="text-center text-gray-500 mt-4">
            Rearrange, rotate, duplicate and delete pages.
          </p>

          {!file && (
            <div className="mt-10">
              <UploadBox
                onFilesSelected={addFile}
                accept=".pdf"
                title="Select PDF"
                description="or drag & drop PDF here"
                buttonText="Choose PDF"
              />
            </div>
          )}

          {file && (
            <>
              <PdfToolbar
                totalPages={pages.length}
                onRemove={removeFile}
              />

              <PageGrid
                pages={pages}
                reorderPages={reorderPages}
                rotatePage={rotatePage}
                deletePage={deletePage}
                duplicatePage={duplicatePage}
              />

              {loading && (
                <ProgressBar progress={progress} />
              )}

              <ConvertButton
                loading={loading}
                disabled={loading || pages.length === 0}
                onClick={convert}
                buttonText="Save PDF"
                loadingText="Organizing..."
              />

              {downloadUrl && !loading && (
                <div className="mt-8 flex justify-center">
                  <a
                    href={downloadUrl}
                    download="PdfNep.pdf"
                    className="
                      inline-flex
                      items-center
                      gap-3
                      rounded-xl
                      bg-emerald-600
                      px-8
                      py-3.5
                      text-white
                      font-semibold
                      shadow-md
                      transition-all
                      duration-200
                      hover:bg-emerald-700
                      hover:shadow-lg
                      active:scale-95
                    "
                  >
                    <Download size={20} />
                    Download Organized PDF
                  </a>
                </div>
              )}
            </>
          )}
        </section>
      </main>
    </>
  );
}