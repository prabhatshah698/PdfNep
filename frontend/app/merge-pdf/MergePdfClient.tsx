"use client";

import { Download } from "lucide-react";

import UploadBox from "@/components/upload/UploadBox";
import ProgressBar from "@/components/upload/ProgressBar";
import ConvertButton from "@/components/upload/ConvertButton";
import SortablePdf from "@/components/upload/SortablePdf";

import useMergePdf from "@/hooks/useMergePdf";

import {
    DndContext,
    closestCenter,
} from "@dnd-kit/core";

import {
    SortableContext,
    rectSortingStrategy,
} from "@dnd-kit/sortable";

export default function MergePdfPage() {
    const {
        files,
        addFiles,
        removeFile,
        removeAll,
        reorderFiles,

        loading,
        progress,

        convert,

        downloadUrl,
    } = useMergePdf();

    const totalSize = files.reduce(
        (sum, item) => sum + item.size,
        0
    );

    return (
        <main className="min-h-screen bg-gray-100">
            <section className="max-w-7xl mx-auto px-6 py-14">

                <h1 className="text-5xl font-bold text-center">
                    Merge PDF Files
                </h1>

                <p className="text-center text-gray-500 mt-4">
                    Merge multiple PDF files into one document while preserving page order.
                </p>

                <div className="mt-10">
                    <UploadBox
                        onFilesSelected={addFiles}
                        accept=".pdf,application/pdf"
                        multiple
                        title="Select PDF Files"
                        description="or drag & drop PDF files here"
                        buttonText="Choose PDFs"
                    />
                </div>

                {files.length > 0 && (
                    <>

                        <div className="mt-10 flex items-center justify-between">

                            <div>

                                <h2 className="text-2xl font-bold">
                                    Selected PDF Files
                                </h2>

                                <p className="text-gray-500 mt-1">
                                    {files.length} PDF
                                    {files.length > 1 && "s"}
                                </p>

                            </div>

                            <div className="flex items-center gap-6">

                                <div className="text-right">

                                    <h3 className="font-semibold">
                                        Total Size
                                    </h3>

                                    <p className="text-gray-500">

                                        {totalSize < 1024 * 1024
                                            ? `${(totalSize / 1024).toFixed(1)} KB`
                                            : `${(totalSize / 1024 / 1024).toFixed(2)} MB`}

                                    </p>

                                </div>

                                <button
                                    onClick={removeAll}
                                    className="
                    px-5
                    py-2.5
                    rounded-lg
                    bg-red-500
                    text-white
                    font-medium
                    hover:bg-red-600
                    transition
                  "
                                >
                                    Remove All
                                </button>

                            </div>

                        </div>

                        <div className="mt-8">

                            <DndContext
                                collisionDetection={closestCenter}
                                onDragEnd={({ active, over }) => {

                                    if (!over) return;

                                    if (active.id !== over.id) {

                                        reorderFiles(
                                            active.id.toString(),
                                            over.id.toString()
                                        );

                                    }

                                }}
                            >

                                <SortableContext
                                    items={files.map(file => file.id)}
                                    strategy={rectSortingStrategy}
                                >

                                    <div
                                        className="
                      grid
                      grid-cols-1
                      sm:grid-cols-2
                      md:grid-cols-3
                      lg:grid-cols-4
                      xl:grid-cols-5
                      gap-6
                    "
                                    >

                                        {files.map(file => (

                                            <SortablePdf
                                                key={file.id}
                                                id={file.id}
                                                fileName={file.file.name}
                                                size={file.size}
                                                onDelete={() =>
                                                    removeFile(file.id)
                                                }
                                            />

                                        ))}

                                    </div>

                                </SortableContext>

                            </DndContext>

                        </div>

                        {loading && (
                            <div className="mt-10">
                                <ProgressBar
                                    progress={progress}
                                />
                            </div>
                        )}

                        <div className="mt-10">

                            <ConvertButton
                                loading={loading}
                                disabled={loading || files.length < 2}
                                onClick={convert}
                                buttonText="Merge PDFs"
                                loadingText="Merging PDFs..."
                            />

                        </div>

                        {downloadUrl && !loading && (

                            <div className="mt-8 flex justify-center">

                                <a
                                    href={downloadUrl}
                                    download="merged_PdfNep.pdf"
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
                    shadow-lg
                    hover:bg-emerald-700
                    hover:shadow-xl
                    hover:scale-105
                    transition-all
                    duration-200
                  "
                                >
                                    <Download size={20} />

                                    Download Merged PDF

                                </a>

                            </div>

                        )}

                    </>
                )}

            </section>
        </main>
    );
}