"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 transition-transform hover:scale-105"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-red-700 text-white shadow-lg">
            <span className="text-sm font-black">PN</span>
          </div>

          <div className="leading-tight">
            <h1 className="text-xl font-black tracking-tight text-gray-900">
              Pdf<span className="text-red-600">Nep</span>
            </h1>
            <p className="text-[10px] font-medium text-gray-500">
              Convert • Compress • Manage
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-8 md:flex">

          <Link
            href="/"
            className="
      group relative
      text-sm 
      font-semibold 
      text-gray-600
      transition-all
      duration-300
      hover:-translate-y-0.5
      hover:text-red-600
    "
          >
            Home
            <span className="
      absolute
      -bottom-2
      left-0
      h-0.5
      w-0
      bg-red-600
      transition-all
      duration-300
      group-hover:w-full
    "/>
          </Link>


          <Link
            href="#tools"
            className="
      group relative
      text-sm 
      font-semibold 
      text-gray-600
      transition-all
      duration-300
      hover:-translate-y-0.5
      hover:text-red-600
    "
          >
            Tools
            <span className="
      absolute
      -bottom-2
      left-0
      h-0.5
      w-0
      bg-red-600
      transition-all
      duration-300
      group-hover:w-full
    "/>
          </Link>


          <Link
            href="/qr-generator"
            className="
      group relative
      text-sm 
      font-semibold 
      text-gray-600
      transition-all
      duration-300
      hover:-translate-y-0.5
      hover:text-red-600
    "
          >
            QR Generator
            <span className="
      absolute
      -bottom-2
      left-0
      h-0.5
      w-0
      bg-red-600
      transition-all
      duration-300
      group-hover:w-full
    "/>
          </Link>


          <Link
            href="/pdf-compressor"
            className="
      group relative
      text-sm 
      font-semibold 
      text-gray-600
      transition-all
      duration-300
      hover:-translate-y-0.5
      hover:text-red-600
    "
          >
            Compress PDF
            <span className="
      absolute
      -bottom-2
      left-0
      h-0.5
      w-0
      bg-red-600
      transition-all
      duration-300
      group-hover:w-full
    "/>
          </Link>

        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            href="#tools"
            className="
      inline-flex
      items-center
      rounded-xl
      bg-gradient-to-r
      from-red-500
      to-red-700
      px-5
      py-2.5
      text-sm
      font-bold
      text-white
      shadow-lg
      transition-all
      duration-300
      hover:scale-105
      hover:shadow-xl
    "
          >
            Start Converting
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 transition hover:bg-gray-100 md:hidden"
        >
          {open ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-gray-200 bg-white md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5">

            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="
          rounded-xl 
          px-4 
          py-3 
          text-center 
          font-medium 
          text-gray-700
          transition-all
          hover:bg-gray-100
          hover:text-red-600
        "
            >
              Home
            </Link>

            <Link
              href="#tools"
              onClick={() => setOpen(false)}
              className="
          rounded-xl 
          px-4 
          py-3 
          text-center 
          font-medium 
          text-gray-700
          transition-all
          hover:bg-gray-100
          hover:text-red-600
        "
            >
              Tools
            </Link>

            <Link
              href="/qr-generator"
              onClick={() => setOpen(false)}
              className="
          rounded-xl 
          px-4 
          py-3 
          text-center 
          font-medium 
          text-gray-700
          transition-all
          hover:bg-gray-100
          hover:text-red-600
        "
            >
              QR Generator
            </Link>

            <Link
              href="/pdf-compressor"
              onClick={() => setOpen(false)}
              className="
          rounded-xl 
          px-4 
          py-3 
          text-center 
          font-medium 
          text-gray-700
          transition-all
          hover:bg-gray-100
          hover:text-red-600
        "
            >
              Compress PDF
            </Link>

            <Link
              href="#tools"
              onClick={() => setOpen(false)}
              className="
          mt-3
          rounded-xl
          bg-gradient-to-r
          from-red-500
          to-red-700
          px-5
          py-3
          text-center
          font-bold
          text-white
          shadow-lg
          transition-all
          duration-300
          hover:scale-[1.02]
          hover:shadow-xl
        "
            >
              Start Converting
            </Link>

          </div>
        </div>
      )}
    </header>
  );
}