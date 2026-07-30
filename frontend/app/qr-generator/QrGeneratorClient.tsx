"use client";

import UploadBox from "@/components/upload/UploadBox";
import useQrGenerator from "@/hooks/useQrGenerator";

import {
  QrCode,
  Download,
  RotateCcw,
  Loader2,
} from "lucide-react";

export default function QrCodeGeneratorPage() {
  const {
    text,
    setText,

    size,
    setSize,

    foreground,
    setForeground,

    background,
    setBackground,

    margin,
    setMargin,

    imageUrl,

    loading,

    generate,
    download,
    reset,
  } = useQrGenerator();

  return (
    <main className="min-h-screen bg-gray-100">

      <section className="max-w-7xl mx-auto px-6 py-14">

        <h1 className="text-5xl font-bold text-center">
          QR Code Generator
        </h1>

        <p className="text-center text-gray-500 mt-4">
          Generate high-quality QR Codes for URLs, Text, Email,
          Phone Numbers, WiFi, UPI and more.
        </p>

        <div className="grid lg:grid-cols-2 gap-10 mt-12">

          {/* Left */}

          <div className="bg-white rounded-2xl shadow p-8">

            <h2 className="text-2xl font-semibold mb-6">
              QR Code Settings
            </h2>

            <label className="font-medium">
              Text / URL
            </label>

            <textarea
              value={text}
              onChange={(e) =>
                setText(e.target.value)
              }
              rows={5}
              placeholder="https://pdf-nep.vercel.app"
              className="
              mt-2
              w-full
              rounded-xl
              border
              p-4
              outline-none
              focus:ring-2
              focus:ring-red-500
              "
            />

            <div className="grid grid-cols-2 gap-6 mt-6">

              <div>

                <label className="font-medium">
                  Size
                </label>

                <input
                  type="range"
                  min={150}
                  max={600}
                  value={size}
                  onChange={(e) =>
                    setSize(Number(e.target.value))
                  }
                  className="w-full mt-3"
                />

                <p className="text-sm text-gray-500">
                  {size}px
                </p>

              </div>

              <div>

                <label className="font-medium">
                  Margin
                </label>

                <input
                  type="range"
                  min={0}
                  max={10}
                  value={margin}
                  onChange={(e) =>
                    setMargin(Number(e.target.value))
                  }
                  className="w-full mt-3"
                />

                <p className="text-sm text-gray-500">
                  {margin}
                </p>

              </div>

            </div>

            <div className="grid grid-cols-2 gap-6 mt-8">

              <div>

                <label className="font-medium">
                  Foreground
                </label>

                <input
                  type="color"
                  value={foreground}
                  onChange={(e) =>
                    setForeground(e.target.value)
                  }
                  className="mt-3 w-full h-14"
                />

              </div>

              <div>

                <label className="font-medium">
                  Background
                </label>

                <input
                  type="color"
                  value={background}
                  onChange={(e) =>
                    setBackground(e.target.value)
                  }
                  className="mt-3 w-full h-14"
                />

              </div>

            </div>

            <div className="flex gap-4 mt-10">

              <button
                onClick={generate}
                className="
                flex-1
                bg-red-600
                hover:bg-red-700
                text-white
                py-4
                rounded-xl
                font-semibold
                flex
                items-center
                justify-center
                gap-3
                "
              >

                {loading ? (
                  <>
                    <Loader2
                      className="animate-spin"
                    />
                    Generating...
                  </>
                ) : (
                  <>
                    <QrCode />
                    Generate
                  </>
                )}

              </button>

              <button
                onClick={reset}
                className="
                bg-gray-200
                hover:bg-gray-300
                rounded-xl
                px-6
                "
              >
                <RotateCcw />
              </button>

            </div>

          </div>

          {/* Right */}

          <div className="bg-white rounded-2xl shadow p-8 flex flex-col items-center justify-center">

            <h2 className="text-2xl font-semibold mb-8">
              Preview
            </h2>

            {imageUrl ? (

              <>
                <img
                  src={imageUrl}
                  alt="QR Code"
                  className="rounded-xl border"
                />

                <button
                  onClick={download}
                  className="
                  mt-8
                  bg-red-600
                  hover:bg-red-700
                  text-white
                  px-8
                  py-4
                  rounded-xl
                  flex
                  items-center
                  gap-3
                  "
                >
                  <Download size={20} />
                  Download PNG
                </button>
              </>

            ) : (

              <div
                className="
                h-80
                w-full
                border-2
                border-dashed
                rounded-xl
                flex
                items-center
                justify-center
                text-gray-400
                "
              >

                QR Preview

              </div>

            )}

          </div>

        </div>

      </section>

    </main>
  );
}