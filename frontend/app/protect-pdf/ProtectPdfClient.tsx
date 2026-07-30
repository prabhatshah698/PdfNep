"use client";

import { Download } from "lucide-react";

import UploadBox from "@/components/upload/UploadBox";
import SingleFileCard from "@/components/upload/SingleFileCard";
import ProgressBar from "@/components/upload/ProgressBar";
import ConvertButton from "@/components/upload/ConvertButton";

import PasswordInput from "@/components/protect/PasswordInput";

import useProtectPdf from "@/hooks/useProtectPdf";

export default function ProtectPdfPage() {
  const {
    file,

    password,
    setPassword,

    confirmPassword,
    setConfirmPassword,

    loading,
    progress,

    downloadUrl,

    addFile,
    removeFile,

    convert,
  } = useProtectPdf();

  return (
    <main className="min-h-screen bg-gray-100">
      <section className="max-w-6xl mx-auto px-6 py-14">

        <h1 className="text-5xl font-bold text-center">
          Protect PDF
        </h1>

        <p className="text-center text-gray-500 mt-4">
          Encrypt your PDF with a password to keep it secure and private.
        </p>

        {!file && (
          <div className="mt-10">
            <UploadBox
              onFilesSelected={addFile}
              accept=".pdf,application/pdf"
              title="Select PDF File"
              description="or drag & drop a PDF here"
              buttonText="Choose PDF"
            />
          </div>
        )}

        {file && (
          <>
            <div className="mt-10">
              <SingleFileCard
                fileName={file.name}
                size={file.size}
                onDelete={removeFile}
              />
            </div>

            <PasswordInput
              password={password}
              confirmPassword={confirmPassword}
              setPassword={setPassword}
              setConfirmPassword={setConfirmPassword}
            />

            {loading && (
              <div className="mt-8">
                <ProgressBar progress={progress} />
              </div>
            )}

            <ConvertButton
              loading={loading}
              disabled={
                loading ||
                !password ||
                !confirmPassword ||
                password !== confirmPassword
              }
              onClick={convert}
              buttonText="Protect PDF"
              loadingText="Encrypting PDF..."
            />

            {downloadUrl && !loading && (
              <div className="mt-8 flex justify-center">
                <a
                  href={downloadUrl}
                  download="protected_PdfNep.pdf"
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
                  Download Protected PDF
                </a>
              </div>
            )}
          </>
        )}

      </section>
    </main>
  );
}