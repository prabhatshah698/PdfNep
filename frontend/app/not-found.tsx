"use client";

import Link from "next/link";
import { Home, ArrowLeft, FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-6">
      <div className="max-w-xl w-full text-center">

        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-red-100">
          <FileQuestion className="h-12 w-12 text-red-600" />
        </div>

        <h1 className="mt-8 text-7xl font-extrabold text-gray-900">
          404
        </h1>

        <h2 className="mt-4 text-3xl font-bold text-gray-800">
          Page Not Found
        </h2>

        <p className="mt-4 text-gray-500">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <Link
            href="/"
            className="
              inline-flex
              items-center
              gap-2
              rounded-xl
              bg-red-600
              px-6
              py-3
              font-semibold
              text-white
              shadow-md
              transition
              hover:bg-red-700
            "
          >
            <Home size={18} />
            Go Home
          </Link>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="
              inline-flex
              items-center
              gap-2
              rounded-xl
              border
              border-gray-300
              bg-white
              px-6
              py-3
              font-semibold
              text-gray-700
              shadow-sm
              transition
              hover:bg-gray-100
            "
          >
            <ArrowLeft size={18} />
            Go Back
          </button>

        </div>

      </div>
    </main>
  );
}