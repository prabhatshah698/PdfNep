"use client";

import UploadBox from "@/components/upload/UploadBox";
import SingleFileCard from "@/components/upload/SingleFileCard";
import ProgressBar from "@/components/upload/ProgressBar";
import ConvertButton from "@/components/upload/ConvertButton";

import PasswordInput from "@/components/unlock/PasswordInput";

import useUnlockPdf from "@/hooks/useUnlockPdf";

export default function UnlockPdfPage() {
  const {
    file,

    password,
    setPassword,

    loading,
    progress,

    downloadUrl,

    addFile,
    removeFile,

    convert,
  } = useUnlockPdf();

  return (
    <main className="min-h-screen bg-gray-100">
      <section className="max-w-6xl mx-auto px-6 py-14">

        <h1 className="text-5xl font-bold text-center">
          Unlock PDF
        </h1>

        <p className="text-center text-gray-500 mt-4">
          Remove the password from your PDF document.
        </p>

        {!file && (
          <div className="mt-10">
            <UploadBox
              onFilesSelected={addFile}
              accept=".pdf,application/pdf"
              title="Select Protected PDF"
              description="or drag & drop PDF here"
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
              setPassword={setPassword}
            />

            {loading && (
              <div className="mt-8">
                <ProgressBar progress={progress} />
              </div>
            )}

            <ConvertButton
              loading={loading}
              disabled={loading || !password}
              onClick={convert}
              buttonText="Unlock PDF"
              loadingText="Unlocking PDF..."
            />

            {downloadUrl && !loading && (
              <div className="mt-8 flex justify-center">
                <a
                  href={downloadUrl}
                  download="unlocked.pdf"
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
                    hover:bg-emerald-700
                    hover:shadow-lg
                    transition-all
                    duration-200
                    active:scale-95
                  "
                >
                  Download Unlocked PDF
                </a>
              </div>
            )}
          </>
        )}

      </section>
    </main>
  );
}