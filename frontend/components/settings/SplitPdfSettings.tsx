"use client";

import {
  Scissors,
  Layers3,
  FileStack,
  Grid2X2,
} from "lucide-react";

interface Props {
  mode: string;
  setMode: (value: string) => void;

  ranges: string;
  setRanges: (value: string) => void;

  pages: string;
  setPages: (value: string) => void;

  interval: number;
  setInterval: (value: number) => void;
}

export default function SplitPdfSettings({
  mode,
  setMode,

  ranges,
  setRanges,

  pages,
  setPages,

  interval,
  setInterval,
}: Props) {
  const options = [
    {
      id: "every-page",
      title: "Every Page",
      description: "Create one PDF for every page",
      icon: Scissors,
    },
    {
      id: "range",
      title: "Page Range",
      description: "Split using custom ranges",
      icon: Layers3,
    },
    {
      id: "specific",
      title: "Specific Pages",
      description: "Extract selected pages",
      icon: FileStack,
    },
    {
      id: "interval",
      title: "Every N Pages",
      description: "Split after every N pages",
      icon: Grid2X2,
    },
  ];

  return (
    <div className="mt-10">

      <h2 className="text-2xl font-bold mb-6">
        Split Settings
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {options.map((item) => {

          const Icon = item.icon;

          const active = mode === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={`
                text-left
                rounded-2xl
                border
                p-5
                transition-all
                shadow-sm

                ${
                  active
                    ? "border-red-500 bg-red-50 shadow-md"
                    : "border-gray-200 bg-white hover:border-red-300 hover:shadow"
                }
              `}
            >
              <div className="flex items-center gap-4">

                <div
                  className={`
                    h-12
                    w-12
                    rounded-xl
                    flex
                    items-center
                    justify-center

                    ${
                      active
                        ? "bg-red-500 text-white"
                        : "bg-gray-100 text-gray-600"
                    }
                  `}
                >
                  <Icon size={24} />
                </div>

                <div>

                  <h3 className="font-semibold text-lg">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {item.description}
                  </p>

                </div>

              </div>
            </button>
          );
        })}

      </div>

      {mode === "range" && (

        <div className="mt-8">

          <label className="block font-semibold mb-2">
            Enter Page Ranges
          </label>

          <input
            value={ranges}
            onChange={(e) =>
              setRanges(e.target.value)
            }
            placeholder="Example: 1-5,6-10,11-15"
            className="
              w-full
              rounded-xl
              border
              p-4
              outline-none
              focus:border-red-500
            "
          />

          <p className="text-sm text-gray-500 mt-2">
            Separate multiple ranges with commas.
          </p>

        </div>

      )}

      {mode === "specific" && (

        <div className="mt-8">

          <label className="block font-semibold mb-2">
            Pages to Extract
          </label>

          <input
            value={pages}
            onChange={(e) =>
              setPages(e.target.value)
            }
            placeholder="Example: 1,3,5,8"
            className="
              w-full
              rounded-xl
              border
              p-4
              outline-none
              focus:border-red-500
            "
          />

          <p className="text-sm text-gray-500 mt-2">
            Separate page numbers with commas.
          </p>

        </div>

      )}

      {mode === "interval" && (

        <div className="mt-8">

          <label className="block font-semibold mb-2">
            Pages Per PDF
          </label>

          <input
            type="number"
            min={1}
            value={interval}
            onChange={(e) =>
              setInterval(Number(e.target.value))
            }
            className="
              w-full
              rounded-xl
              border
              p-4
              outline-none
              focus:border-red-500
            "
          />

          <p className="text-sm text-gray-500 mt-2">
            Example: 2 creates PDFs with 2 pages each.
          </p>

        </div>

      )}

    </div>
  );
}